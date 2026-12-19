/* Regression coverage for the visual/interaction audit. No external CDN required. */
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
const BASE = process.env.BASE_URL || "http://127.0.0.1:8080";
const SITE = path.join(__dirname, "../behinteck");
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
async function open(lang = "fa", width = 390) {
  const context = await browser.newContext({
    viewport: { width, height: 1000 },
    reducedMotion: "reduce",
  });
  await context.route(/https:\/\/(fonts|cdn|cdnjs)/, (route) => route.abort());
  await context.addInitScript(
    (lang) => localStorage.setItem("bh-lang", lang),
    lang,
  );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  return { context, page, errors };
}
for (const lang of ["fa", "en"])
  for (const width of [390, 1440]) {
    test(`all public pages: contrast, labels, images and layout (${lang}, ${width}px)`, async () => {
      const { context, page, errors } = await open(lang, width);
      try {
        for (const file of fs
          .readdirSync(SITE)
          .filter((f) => f.endsWith(".html"))) {
          const response = await page.goto(`${BASE}/${file}`);
          assert.equal(response.status(), 200, file);
          assert.equal(
            await page.locator("html").getAttribute("lang"),
            lang,
            file,
          );
          assert.equal(
            await page.evaluate(
              () => document.documentElement.scrollWidth > innerWidth,
            ),
            false,
            file,
          );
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
                images
                  .filter((i) => i.complete && !i.naturalWidth)
                  .map((i) => i.getAttribute("src")),
              ),
            [],
            file,
          );
          const result = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze();
          assert.deepEqual(
            result.violations.map((v) => ({
              id: v.id,
              targets: v.nodes.map((n) => n.target),
            })),
            [],
            file,
          );
        }
        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    });
  }

test("mobile navigation owns its state, closes submenu first, and is not covered by shortcuts", async () => {
  const { context, page } = await open();
  try {
    await page.goto(BASE + "/products.html");
    await page.locator(".compare-select").first().click();
    await page.locator("#menuBtn").click();
    assert.equal(
      await page.locator("#menuBtn").getAttribute("aria-expanded"),
      "true",
    );
    for (const selector of [
      ".floating-calculator",
      ".compare-tray",
      ".mobile-rfq",
    ])
      assert.equal(await page.locator(selector).isVisible(), false, selector);
    await page.locator(".downloads-nav > summary").click();
    await page.keyboard.press("Escape");
    assert.equal(
      await page.locator(".downloads-nav").getAttribute("open"),
      null,
    );
    assert.equal(
      await page.locator("#menuBtn").getAttribute("aria-expanded"),
      "true",
    );
    await page.keyboard.press("Escape");
    assert.equal(
      await page.locator("#menuBtn").getAttribute("aria-expanded"),
      "false",
    );
    assert.equal(
      await page
        .locator("#menuBtn")
        .evaluate((el) => el === document.activeElement),
      true,
    );
    await page.locator("#menuBtn").click();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.waitForFunction(
      () => !document.body.classList.contains("menu-open"),
    );
    assert.equal(
      await page.locator("#menuBtn").getAttribute("aria-expanded"),
      "false",
    );
  } finally {
    await context.close();
  }
});

test("comparison shortcut is absent until there is a selection and disappears on clear", async () => {
  const { context, page } = await open();
  try {
    await page.goto(BASE + "/products.html");
    assert.equal(await page.locator(".compare-tray").isVisible(), false);
    await page.locator(".compare-select").first().click();
    assert.equal(await page.locator(".compare-tray").isVisible(), true);
    await page.locator(".compare-tray button").click();
    assert.equal(await page.locator(".compare-tray").isVisible(), false);
  } finally {
    await context.close();
  }
});

test("creator dialog contains keyboard focus, returns focus on close and fits short screens", async () => {
  const { context, page } = await open();
  try {
    await page.goto(BASE + "/index.html");
    await page.setViewportSize({ width: 390, height: 480 });
    await page.locator("#creatorBtn").click();
    const close = page.locator(".cm-close"),
      last = page.locator(".cm-links a").last();
    assert.equal(
      await close.evaluate((e) => e === document.activeElement),
      true,
    );
    await page.keyboard.press("Shift+Tab");
    assert.equal(
      await last.evaluate((e) => e === document.activeElement),
      true,
    );
    await page.keyboard.press("Tab");
    assert.equal(
      await close.evaluate((e) => e === document.activeElement),
      true,
    );
    const box = await page.locator(".cm-card").boundingBox();
    assert.ok(box.y >= 0 && box.y + box.height <= 480);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      result.violations.map((v) => v.id),
      [],
    );
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#creatorModal").isVisible(), false);
    assert.equal(
      await page
        .locator("#creatorBtn")
        .evaluate((e) => e === document.activeElement),
      true,
    );
  } finally {
    await context.close();
  }
});

test("catalog still renders when a representative product is removed by the CMS", async () => {
  const { context, page, errors } = await open("en");
  try {
    await page.route("**/js/data.js", async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        body:
          (await response.text()) +
          '\nwindow.BEHINTECK.products = window.BEHINTECK.products.filter(p => p.id !== "PRD-001");',
      });
    });
    await page.goto(BASE + "/products.html");
    assert.equal(await page.locator(".range-card").count(), 41);
    await page.locator("#fSearch").fill("Titanium");
    assert.ok((await page.locator(".range-card:visible").count()) > 0);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

test("related product cards use the selected language on grade, industry and standard pages", async () => {
  for (const lang of ["fa", "en"]) {
    const { context, page } = await open(lang);
    try {
      for (const file of ["grade.html", "industry.html", "standard.html"]) {
        await page.goto(BASE + "/" + file);
        const cards = await page
          .locator('a.card[href^="product.html"]')
          .evaluateAll((cards) =>
            cards.map((card) => {
              const p = window.BEHINTECK.products.find(
                (p) => p.id === new URL(card.href).searchParams.get("id"),
              );
              const fa = document.documentElement.lang === "fa";
              return {
                name: card.querySelector("h3").textContent,
                desc: card.querySelector("p").textContent,
                expectedName: fa ? p.fa : p.name,
                expectedDesc: fa ? p.desc_fa : p.desc_en,
              };
            }),
          );
        assert.ok(cards.length, file);
        for (const card of cards) {
          assert.equal(card.name, card.expectedName, file);
          assert.equal(card.desc, card.expectedDesc, file);
        }
      }
    } finally {
      await context.close();
    }
  }
});

test("capabilities links land on the actual section, with no fake social account links", async () => {
  const { context, page } = await open();
  try {
    await page.goto(BASE + "/index.html");
    assert.equal(await page.locator('.site-footer a[href="#"]').count(), 0);
    await page
      .locator('.site-footer a[href="about.html#capabilities"]')
      .click();
    await page.waitForURL("**/about.html#capabilities");
    await page.waitForFunction(
      () =>
        document.querySelector("#capabilities").getBoundingClientRect().top <
        innerHeight,
    );
    assert.equal(await page.locator("#capabilities .fs-list").count(), 1);
  } finally {
    await context.close();
  }
});

test("navy bands keep inverse branding and a distinct light primary action", async () => {
  const { context, page } = await open("fa", 1440);
  try {
    await page.goto(BASE + "/about.html");
    const style = (selector) =>
      page
        .locator(selector)
        .evaluate((el) => ({
          color: getComputedStyle(el).color,
          bg: getComputedStyle(el).backgroundColor,
        }));
    assert.equal(
      (await style(".site-footer .brand-name")).color,
      "rgb(255, 255, 255)",
    );
    assert.equal(
      (await style(".site-header .brand-name")).color,
      "rgb(18, 23, 31)",
    );
    assert.deepEqual(await style(".section.navy .btn-gold"), {
      color: "rgb(23, 52, 84)",
      bg: "rgb(255, 255, 255)",
    });
    await page.locator(".section.navy .btn-gold").hover();
    assert.equal(
      (await style(".section.navy .btn-gold")).color,
      "rgb(23, 52, 84)",
    );
  } finally {
    await context.close();
  }
});

test("newsletter needs a receipt and keeps the address on incomplete responses", async () => {
  const { context, page } = await open("en");
  try {
    let confirmed = false;
    await page.route("**/api/newsletter", route => route.fulfill({
      json: confirmed ? { ok: true, status: "request_recorded" } : {},
    }));
    await page.goto(BASE + "/index.html");
    const form = page.locator("#nlForm");
    const email = form.locator("input[type=email]");
    await email.fill("demo@example.test");
    await form.locator("[name=consent]").check();
    await form.evaluate(el => el.requestSubmit());
    await form.locator(".api-error").waitFor();
    assert.equal(await email.inputValue(), "demo@example.test");
    confirmed = true;
    await form.evaluate(el => el.requestSubmit());
    await form.locator(".api-status:not(.api-error)").waitFor();
  } finally { await context.close(); }
});

test("industry viewer preserves the industry links and resets zoom on mobile", async () => {
  const { context, page, errors } = await open("fa");
  try {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type, ...args) {
        return type.startsWith("webgl") ? null : original.call(this, type, ...args);
      };
    });
    await page.goto(BASE + "/index.html");
    const dialog = page.locator("#industry-player");
    for (const card of await page.locator("#industriesHome .fam-card").all()) {
      await card.click();
      await dialog.locator("img").evaluate(el => el.decode());
      assert.equal(await dialog.locator("a").evaluate(el => el.href), await card.evaluate(el => el.href));
      const zoom = dialog.locator(".ip-zoom button");
      assert.equal(await zoom.nth(1).innerText(), "1×");
      await zoom.last().click();
      assert.equal(await zoom.nth(1).innerText(), "1.25×");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});
