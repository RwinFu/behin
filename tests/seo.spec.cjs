const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("@playwright/test");
const { load } = require("cheerio");
const BASE = (
  process.env.SEO_BASE_URL || "http://127.0.0.1:8080/behin"
).replace(/\/$/, "");
let browser;
before(async () => {
  browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
});
after(async () => browser?.close());
async function open(options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
    ...options,
  });
  await context.route(/https:\/\/(fonts|cdn|cdnjs)/, (r) => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  return { context, page, errors };
}

test("every XML sitemap entry is real, self-canonical, translated and indexable without JavaScript", async () => {
  const { context, page } = await open({ javaScriptEnabled: false });
  try {
    const xml = await page.request.get(BASE + "/sitemap.xml");
    assert.equal(xml.status(), 200);
    const urls = load(await xml.text(), { xml: true })("loc")
      .toArray()
      .map((el) => el.children[0].data);
    assert.equal(urls.length, 168);
    assert.equal(new Set(urls).size, urls.length);
    for (const url of urls) {
      const response = await page.request.get(url);
      assert.equal(response.status(), 200, url);
      const $ = load(await response.text());
      assert.equal($("link[rel=canonical]").attr("href"), url);
      assert.ok(
        !$("meta[name=robots]").attr("content").includes("noindex"),
        url,
      );
      const lang = url.includes("/en/") ? "en" : "fa";
      assert.equal($("html").attr("lang"), lang);
      assert.equal($("link[hreflang]").length, 3);
      assert.ok($("h1").text().trim(), url);
      assert.ok(
        ($("meta[name=description]").attr("content") || "").length > 20,
        url,
      );
      const image = await page.request.get(
        $('meta[property="og:image"]').attr("content"),
      );
      assert.equal(image.status(), 200, url);
      JSON.parse($('script[type="application/ld+json"]').text());
    }
    await page.goto(BASE + "/en/product/TI-SHEET-001/");
    assert.match(await page.locator("#app").innerText(), /Titanium|Sheet/);
    assert.equal(await page.locator("#app h1").count(), 1);
    await page.goto(BASE + "/en/products.html");
    assert.equal(await page.locator("#productGrid a").count(), 42);
  } finally {
    await context.close();
  }
});

test("localized detail routes hydrate once, preserve IDs and language, and retain all catalog interactions", async () => {
  const { context, page, errors } = await open();
  try {
    await context.addInitScript(() => localStorage.setItem("bh-lang", "fa"));
    await page.goto(BASE + "/en/product/TI-WIRE-001/");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.equal(await page.locator("h1").count(), 1);
    assert.match(await page.locator("h1").innerText(), /Wire/);
    assert.match(await page.title(), /Wire/);
    assert.equal(
      await page.locator("#product-downloads a[download]").count(),
      2,
    );
    await page
      .locator('.section-navigation a[href$="#product-grades"]')
      .click();
    assert.ok(page.url().includes("/en/product/TI-WIRE-001/#product-grades"));
    await page.locator("#langToggle").click();
    await page.waitForURL("**/fa/product/TI-WIRE-001/**");
    assert.equal(await page.locator("html").getAttribute("lang"), "fa");
    assert.match(await page.locator("h1").innerText(), /سیم/);
    const canonical = await page
      .locator("link[rel=canonical]")
      .getAttribute("href");
    assert.ok(canonical.endsWith("/fa/product/TI-WIRE-001/"));
    await page.goto(BASE + "/en/products.html");
    assert.equal(await page.locator(".compare-select").count(), 42);
    await page.locator(".compare-select").first().click();
    assert.equal(await page.locator("#compareCount").innerText(), "1");
    const link = page.locator(".range-card h2 a").first();
    assert.ok((await link.getAttribute("href")).includes("/en/product/"));
    await link.click();
    assert.equal(await page.locator("h1").count(), 1);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

test("legacy record query URLs update metadata for their actual record and unknown IDs are noindex", async () => {
  const { context, page, errors } = await open();
  try {
    await page.goto(BASE + "/product.html?id=TI-WIRE-001&lang=en");
    assert.match(await page.title(), /Wire/);
    assert.ok(
      (await page.locator("link[rel=canonical]").getAttribute("href")).endsWith(
        "/en/product/TI-WIRE-001/",
      ),
    );
    assert.match(
      await page.locator("meta[name=description]").getAttribute("content"),
      /ASTM B863/,
    );
    await page.goto(BASE + "/product.html?id=DOES-NOT-EXIST&lang=en");
    assert.match(
      await page.locator("meta[name=robots]").getAttribute("content"),
      /noindex/,
    );
    for (const name of [
      "thank-you",
      "compare",
      "datasheet",
      "catalog",
      "company",
    ]) {
      const response = await page.request.get(
        BASE + "/en/" + name + ".html?ref=PRIVATE-REFERENCE",
      );
      const $ = load(await response.text());
      assert.match($("meta[name=robots]").attr("content"), /noindex,follow/);
      assert.ok(
        !$("link[rel=canonical]").attr("href").includes("PRIVATE-REFERENCE"),
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

test("metadata and local assets work under the project subdirectory on mobile", async () => {
  const { context, page, errors } = await open({
    viewport: { width: 390, height: 950 },
  });
  try {
    for (const path of [
      "/fa/",
      "/en/",
      "/fa/product/PRD-001/",
      "/en/calculator.html",
    ]) {
      await page.goto(BASE + path);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        path,
      );
      assert.equal(await page.locator("link[rel=canonical]").count(), 1);
      assert.equal(await page.locator('meta[property="og:title"]').count(), 1);
      assert.ok(await page.locator(".site-header").isVisible());
      await page.locator("img").evaluateAll((images) =>
        Promise.all(
          images.map((i) => {
            i.loading = "eager";
            return i.decode().catch(() => {});
          }),
        ),
      );
      assert.deepEqual(
        await page
          .locator("img")
          .evaluateAll((images) =>
            images.filter((i) => !i.naturalWidth).map((i) => i.src),
          ),
        [],
        path,
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});
