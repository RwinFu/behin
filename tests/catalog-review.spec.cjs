const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path");
const { chromium } = require("@playwright/test");
let browser;
const BASE = process.env.BASE_URL || "http://127.0.0.1:8080";
before(async () => {
  browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
});
after(async () => {
  await browser?.close();
});
async function open(options = {}) {
  const ctx = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 1000 },
    ...options,
  });
  await ctx.route(/https:\/\/(fonts|cdn|cdnjs)/, (r) => r.abort());
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  return { ctx, page, errors };
}
async function language(page, lang) {
  await page.goto(BASE + "/products.html");
  await page.evaluate((v) => localStorage.setItem("bh-lang", v), lang);
  await page.reload();
  await page.waitForSelector(".compare-select");
}

test("all remaining routes run in fa/en with no sensitive content, retired links, or public supplier data", async () => {
  const { ctx, page, errors } = await open();
  const files = fs
    .readdirSync(path.join(__dirname, "../behinteck"))
    .filter((x) => x.endsWith(".html"));
  const bad =
    /aerospace|aviation|military|nuclear|هوافضا|هوانوردی|نظامی|نفت و گاز|پتروشیمی/i;
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const file of files) {
      await page.goto(
        BASE + "/" + file + (file === "datasheet.html" ? "?id=PRD-001" : ""),
      );
      assert.equal(await page.locator("html").getAttribute("lang"), lang);
      assert.ok(!bad.test(await page.locator("body").innerText()), file);
      assert.equal(
        await page
          .locator(
            'a[href*="engineering.html"],a[href*="resources.html"],a[href*="suppliers.html"],a[href*="supplier-profile.html"]',
          )
          .count(),
        0,
        file,
      );
    }
  }
  for (const retired of [
    "engineering.html",
    "resources.html",
    "documents.html",
    "articles.html",
    "article.html",
    "suppliers.html",
    "supplier-profile.html",
    "data/suppliers_108.json",
    "data/report_fulltext.txt",
  ])
    assert.equal(
      (await page.request.get(BASE + "/" + retired)).status(),
      404,
      retired,
    );
  await page.goto(BASE + "/products.html");
  assert.equal(
    await page.evaluate(() => Object.hasOwn(window.BEHINTECK, "suppliers")),
    false,
  );
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("42 products, eight supply families, no standard filter, legacy category links and grade filtering", async () => {
  const { ctx, page, errors } = await open();
  await language(page, "fa");
  assert.equal(await page.locator("#productGrid article").count(), 42);
  assert.equal(await page.locator("#fStd").count(), 0);
  assert.equal(await page.locator("#fCat option").count(), 9);
  for (const category of [
    "Bar / Billet",
    "Sheet / Plate",
    "Pipe / Tube",
    "Special Forms",
  ]) {
    await page.goto(
      BASE + "/products.html?category=" + encodeURIComponent(category),
    );
    assert.equal(await page.locator("#fCat").inputValue(), category);
    const shown = await page.locator("#productGrid article").count();
    const expected = await page.evaluate(
      (c) => window.BEHINTECK.products.filter((p) => p.legacy_cat === c).length,
      category,
    );
    assert.equal(shown, expected);
  }
  await page.goto(BASE + "/products.html");
  await page.selectOption("#fGrade", "GRD-005");
  assert.ok((await page.locator("#productGrid article").count()) > 0);
  await page.fill("#fSearch", "impossible-no-product");
  assert.equal(await page.locator("#productGrid article").count(), 0);
  assert.equal(await page.locator("#noResults").isVisible(), true);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("popular grades no longer show application column; forms lead the page; no marketing statistics", async () => {
  const { ctx, page, errors } = await open();
  await page.goto(BASE + "/material-titanium.html");
  assert.equal(await page.locator(".ttable th").count(), 2);
  assert.equal(await page.locator(".supply-feature a").count(), 8);
  assert.ok(
    (await page.locator(".supply-feature").boundingBox()).y <
      (await page.locator(".ttable").boundingBox()).y,
  );
  for (const file of ["index.html", "company.html", "about.html"]) {
    await page.goto(BASE + "/" + file);
    assert.equal(
      await page
        .locator(".stat-band,#regionGrid,#roadmapBody,#sourcesBody")
        .count(),
      0,
    );
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("compare persists, caps at four, safely renders, removes and clears", async () => {
  const { ctx, page, errors } = await open();
  await language(page, "en");
  for (let i = 0; i < 4; i++)
    await page.locator(".compare-select").nth(i).click();
  assert.equal(await page.locator("#compareCount").innerText(), "4");
  await page.locator(".compare-select").nth(4).click();
  assert.match(await page.locator(".tool-toast").innerText(), /up to 4/);
  assert.equal(await page.locator("#compareCount").innerText(), "4");
  await page.goto(BASE + "/compare.html");
  assert.equal(await page.locator(".comparison-table thead th").count(), 5);
  await page.locator("#comparisonApp .compare-select").first().click();
  assert.equal(await page.locator(".comparison-table thead th").count(), 4);
  await page.reload();
  assert.equal(await page.locator("#compareCount").innerText(), "3");
  await page.locator(".compare-tray button").click();
  assert.match(await page.locator("#comparisonApp").innerText(), /two to four/);
  await page.evaluate(() =>
    localStorage.setItem(
      "bh-compare",
      JSON.stringify(["<img src=x onerror=alert(1)>", "PRD-001", "PRD-001"]),
    ),
  );
  await page.reload();
  assert.equal(await page.locator("#compareCount").innerText(), "1");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("optional calculator validates dimensions and computes bar, sheet and tube mass", async () => {
  const { ctx, page, errors } = await open();
  await language(page, "en");
  const calc = page.locator(".optional-calculator");
  assert.equal(await calc.getAttribute("open"), null);
  await calc.locator("summary").click();
  async function value(id, v) {
    await page.locator("#weight" + id).fill(String(v));
  }
  await value("Diameter", 20);
  await value("Length", 1000);
  await value("Density", 4.51);
  await value("Quantity", 1);
  assert.match(await page.locator("#weightResult").innerText(), /1\.417/);
  await page.selectOption("#weightShape", "sheet");
  await value("Width", 100);
  await value("Thickness", 1);
  assert.match(await page.locator("#weightResult").innerText(), /0\.451/);
  await page.selectOption("#weightShape", "tube");
  await value("Diameter", 20);
  await value("Thickness", 1);
  assert.match(await page.locator("#weightResult").innerText(), /0\.269/);
  await value("Thickness", 10);
  assert.match(
    await page.locator("#weightResult").innerText(),
    /positive dimensions/,
  );
  await value("Thickness", 1);
  await value("Quantity", 1.5);
  assert.match(
    await page.locator("#weightResult").innerText(),
    /positive dimensions/,
  );
  await value("Quantity", 2);
  await value("Length", -1);
  assert.match(
    await page.locator("#weightResult").innerText(),
    /positive dimensions/,
  );
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("every product has an actual bilingual PDF and datasheet; complete catalogs contain 42 products", async () => {
  const { ctx, page, errors } = await open();
  await language(page, "en");
  const ids = await page.evaluate(() =>
    window.BEHINTECK.products.map((p) => p.id),
  );
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const id of ids) {
      await page.goto(BASE + "/datasheet.html?id=" + id);
      assert.equal(await page.locator(".sheet-page").count(), 1);
      assert.equal(await page.locator(".sheet-page").getAttribute("id"), id);
      const href = await page.locator("#downloadPDF").getAttribute("href");
      assert.equal(
        href,
        "downloads/" + id + (lang === "en" ? "-en" : "") + ".pdf",
      );
      const response = await page.request.get(BASE + "/" + href);
      assert.equal(response.status(), 200);
      assert.equal((await response.body()).subarray(0, 4).toString(), "%PDF");
    }
    await page.goto(BASE + "/catalog.html");
    assert.equal(await page.locator(".sheet-page").count(), 42);
    assert.ok((await page.locator(".sheet-note").count()) === 42);
  }
  await page.goto(BASE + "/datasheet.html?id=INVALID");
  assert.equal(await page.locator(".sheet-page").count(), 0);
  assert.equal(await page.locator("#downloadPDF").isVisible(), false);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("mobile and tablet layouts in both directions have visible catalog cards and no page overflow", async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const width of [320, 390, 760, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const file of [
        "index.html",
        "products.html",
        "material-titanium.html",
        "compare.html",
        "datasheet.html?id=PRD-001",
        "catalog.html",
      ]) {
        await page.goto(BASE + "/" + file);
        await page.waitForTimeout(50);
        const dimensions = await page.evaluate(() => [
          document.documentElement.clientWidth,
          document.documentElement.scrollWidth,
        ]);
        assert.ok(
          dimensions[1] <= dimensions[0] + 1,
          file + " " + lang + " " + width + " " + dimensions.join("/"),
        );
        if (file === "products.html") {
          await page
            .locator("#productGrid article")
            .first()
            .scrollIntoViewIfNeeded();
          assert.equal(
            await page
              .locator("#productGrid article")
              .first()
              .evaluate((el) => Number(getComputedStyle(el).opacity)),
            1,
          );
        }
      }
    }
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("all technical product and application details render without broken IDs", async () => {
  const { ctx, page, errors } = await open();
  await page.goto(BASE + "/products.html");
  const data = await page.evaluate(() => ({
    products: window.BEHINTECK.products.map((p) => p.id),
    industries: window.BEHINTECK.industries.map((p) => p.id),
  }));
  for (const id of data.products) {
    await page.goto(BASE + "/product.html?id=" + id);
    assert.equal(await page.locator("[data-compare]").count(), 1);
    assert.ok(
      (await page.locator('a[href="datasheet.html?id=' + id + '"]').count()) >
        0,
    );
  }
  for (const id of data.industries) {
    await page.goto(BASE + "/industry.html?id=" + id);
    assert.ok((await page.locator("h1").innerText()).length > 0);
  }
  for (const id of ["IND-005", "IND-010"]) {
    await page.goto(BASE + "/industry.html?id=" + id);
    assert.equal(
      await page.locator('#app a[href="industries.html"]').count(),
      1,
    );
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("exclusive homepage hero loads with separate, padded text on mobile and both language directions", async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const width of [320, 390, 760, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(BASE + "/index.html");
      const photo = page.locator(".ti-object img");
      assert.equal(
        await photo.getAttribute("src"),
        "images/ti-render.png?v=journey1",
      );
      await photo.evaluate((im) => im.decode());
      const box = await page.locator(".ti-copy").boundingBox();
      assert.ok(
        box.x >= 17 && box.x + box.width <= width - 17,
        `${lang} ${width}: text margins`,
      );
      if (width <= 850) {
        const image = await page.locator(".ti-view").boundingBox();
        assert.ok(
          box.y + box.height <= image.y + 1,
          `${lang} ${width}: model below text`,
        );
      }
      assert.equal(await page.locator(".hero-media.parallax").count(), 0);
      assert.equal(await photo.evaluate((im) => im.naturalWidth), 960);
    }
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("titanium journey follows scroll in both directions and keeps every product accessible without WebGL", async () => {
  const { ctx, page, errors } = await open({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, options) {
      return type === "webgl2" ? null : original.call(this, type, options);
    };
  });
  await page.goto(BASE + "/index.html");
  const controls = page.locator(".ti-steps button");
  assert.equal(await controls.count(), 6);
  const ids = [
    ["INGOT-001"], ["BAR-001"], ["SHEET-001", "PLATE-001"],
    ["PIPE-001", "TUBE-001"], ["WIRE-001"], ["FORG-001", "FORG-002"],
  ];
  for (const i of [0, 1, 2, 3, 4, 5, 2, 0]) {
    await page.locator(".ti-pin").evaluate((pin, index) => {
      const stage = pin.parentElement;
      const start = stage.offsetTop - parseFloat(getComputedStyle(pin).top);
      const travel = stage.clientHeight - pin.offsetHeight;
      scrollTo({ top: start + travel * index / 5, behavior: "instant" });
    }, i);
    await page.waitForFunction(
      (index) => document.querySelectorAll(".ti-steps button")[index].ariaPressed === "true",
      i,
    );
    const photo = page.locator(".ti-object img");
    await photo.evaluate((img) => img.decode());
    assert.ok(await photo.isVisible());
    assert.deepEqual(
      await page.locator(".ti-caption a").evaluateAll((links) => links.map((a) => a.search)),
      ids[i].map((id) => "?id=TI-" + id),
    );
    const nav = await page.locator(".ti-nav").boundingBox();
    assert.ok(nav.y > 0 && nav.y + nav.height <= 844);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => {
    const pin = document.querySelector(".ti-pin");
    return pin.parentElement.clientHeight === pin.offsetHeight &&
      document.querySelector(".ti-foot span").hidden;
  });
  const beforeClick = await page.evaluate(() => scrollY);
  await controls.nth(4).click();
  await page.waitForSelector('.ti-caption a[href$="TI-WIRE-001"]');
  assert.equal(await page.evaluate(() => scrollY), beforeClick);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("application assemblies work in both languages with motion and WebGL unavailable", async () => {
  const { ctx, page, errors } = await open({ viewport: { width: 390, height: 844 } });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type === "webgl2" ? null : original.call(this, type, ...args);
    };
  });
  try {
    for (const lang of ["fa", "en"]) {
      await page.goto(BASE + "/index.html");
      await page.evaluate((v) => localStorage.setItem("bh-lang", v), lang);
      await page.reload();
      const tabs = page.locator(".app-options button");
      const photo = page.locator(".app-stage img");
      const product = page.locator(".app-info a");
      assert.equal(await tabs.count(), 3);
      assert.equal(await page.locator("#app-title").innerText(),
        lang === "fa" ? "تیتانیوم در عمل" : "Titanium in action");
      for (const [i, id] of ["FORG-002", "POW-001", "FAST-001"].entries()) {
        await tabs.nth(i).click();
        assert.equal(await product.getAttribute("href"), "product.html?id=TI-" + id);
        for (const [step,state] of [1, 0, 1].entries()) {
          if (step) await page.locator(".app-toggle").click();
          await photo.evaluate((img) => img.decode());
          assert.equal(await photo.getAttribute("src"), `images/action-${i}-${state}.webp`);
          assert.equal(await page.locator(".app-pins").isVisible(), Boolean(state));
        }
        const descriptions = new Set();
        for (let k=0; k<3; k++) {
          await page.locator(".app-pins button").nth(k).click();
          assert.equal(await page.locator(".app-parts button").nth(k).getAttribute("aria-pressed"), "true");
          descriptions.add(await page.locator(".app-info p").innerText());
        }
        assert.equal(descriptions.size, 3);
      }
      assert.equal(await product.getAttribute("href"), "product.html?id=TI-FAST-002");
    }
    assert.deepEqual(errors, []);
  } finally {
    await ctx.close();
  }
});

test("daylight application images and CTA photos load without retired imagery or dark placeholders", async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    await page.goto(BASE + "/industries.html");
    assert.equal(await page.locator("#indGrid .card-media img").count(), 5);
    assert.equal(await page.locator("#indGrid .card-media[style]").count(), 0);
    for (const image of await page.locator("#indGrid img").all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((im) => im.decode());
      assert.ok(
        !/ind-oilgas|engineering|ind-marine|ind-energy/.test(
          await image.getAttribute("src"),
        ),
      );
    }
    await page.goto(BASE + "/index.html");
    assert.equal(
      await page.locator('img[src="images/water-treatment-day.jpg"]').count(),
      1,
    );
    assert.equal(
      await page.locator(".ti-object img").getAttribute("src"),
      "images/ti-render.png?v=journey1",
    );
    for (const file of [
      "index.html",
      "materials.html",
      "company.html",
      "quality.html",
      "manufacturing.html",
    ]) {
      await page.goto(BASE + "/" + file);
      const photo = page.locator(".cta-banner > img");
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((im) => im.decode());
      assert.equal(
        await photo.evaluate((im) => getComputedStyle(im).opacity),
        "1",
      );
      assert.equal(
        await page
          .locator(".cta-banner h2")
          .evaluate((el) => getComputedStyle(el).color),
        "rgb(23, 52, 84)",
      );
    }
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("navy replaces turquoise accents while page surfaces and photography stay light", async () => {
  const { ctx, page, errors } = await open();
  const navy = "rgb(23, 52, 84)";
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(BASE + "/index.html");
      assert.equal(
        await page.locator("html").getAttribute("data-theme"),
        "light",
      );
      assert.equal(
        await page
          .locator(".brand-mark")
          .first()
          .evaluate((el) => getComputedStyle(el).backgroundColor),
        navy,
      );
      assert.equal(
        await page
          .locator(".ti-copy h1 em")
          .evaluate((el) => getComputedStyle(el).color),
        "rgb(20, 91, 206)",
      );
      assert.equal(
        await page
          .locator(".cta-banner .btn-primary")
          .evaluate((el) => getComputedStyle(el).backgroundColor),
        navy,
      );
      assert.equal(
        await page
          .locator(".supply-feature")
          .evaluate((el) => getComputedStyle(el).backgroundColor),
        "rgb(241, 244, 248)",
      );
      assert.equal(
        await page.locator(".ti-object img").getAttribute("src"),
        "images/ti-render.png?v=journey1",
      );
      assert.equal(
        await page
          .locator(".cta-banner > img")
          .evaluate((el) => getComputedStyle(el).opacity),
        "1",
      );
    }
    await page.goto(BASE + "/datasheet.html?id=PRD-001");
    assert.equal(
      await page
        .locator(".sheet-top")
        .evaluate((el) => getComputedStyle(el).borderBottomColor),
      navy,
    );
    assert.equal(
      await page
        .locator(".sheet-page")
        .evaluate((el) => getComputedStyle(el).backgroundColor),
      "rgb(255, 255, 255)",
    );
  }
  for (const file of ["style.css", "catalog-tools.css"]) {
    const css = fs.readFileSync(
      path.join(__dirname, "../behinteck/css", file),
      "utf8",
    );
    assert.ok(!/#126d78|#0e5963|rgba\(18,\s*109,\s*120/i.test(css), file);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("header downloads works with keyboard/touch and product actions appear above specifications", async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    const suffix = lang === "en" ? "-en" : "";
    for (const width of [390, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(BASE + "/product.html?id=TI-WIRE-001");
      const actions = page.locator(".detail-tools");
      assert.equal(await actions.locator("[data-compare]").count(), 1);
      assert.equal(
        await page.locator("#app > .page-head + .detail-tools").count(),
        1,
      );
      const headBox = await page.locator("#app > .page-head").boundingBox();
      const actionBox = await actions.boundingBox();
      assert.ok(
        actionBox.y >= headBox.y + headBox.height - 1 && actionBox.y < 700,
      );
      if (width <= 1180) await page.locator("#menuBtn").click();
      const summary = page.locator(".downloads-nav > summary");
      await summary.focus();
      await page.keyboard.press("Enter");
      assert.equal(
        await page.locator(".downloads-nav").getAttribute("open"),
        "",
      );
      const menu = page.locator(".downloads-nav .nav-drop");
      await menu.waitFor({ state: "visible" });
      assert.equal(await menu.locator('a[href="catalog.html"]').count(), 1);
      assert.equal(
        await menu.locator('a[href="products.html#productGrid"]').count(),
        1,
      );
      assert.equal(await menu.locator('a[href="compare.html"]').count(), 1);
      assert.equal(
        await menu
          .locator(
            `a[download][href="downloads/BEHINTECH-Catalog${suffix}.pdf"]`,
          )
          .count(),
        1,
      );
      assert.equal(
        await menu
          .locator(`a[download][href="downloads/TI-WIRE-001${suffix}.pdf"]`)
          .count(),
        1,
      );
      const menuBox = await menu.boundingBox();
      assert.ok(
        menuBox.x >= 0 && menuBox.x + menuBox.width <= width,
        `${lang} ${width}: dropdown fits`,
      );
      await page.keyboard.press("Escape");
      assert.equal(
        await page.locator(".downloads-nav").getAttribute("open"),
        null,
      );
      if (
        width <= 1180 &&
        !(await page
          .locator("body")
          .evaluate((el) => el.classList.contains("menu-open")))
      )
        await page.locator("#menuBtn").click();
      await summary.click();
      assert.equal(
        await page.locator(".downloads-nav").getAttribute("open"),
        "",
      );
      await menu.locator('a[href="compare.html"]').click();
      await page.waitForURL("**/compare.html");
      assert.equal(await page.locator("body.menu-open").count(), 0);
    }
    await page.goto(BASE + "/product.html?id=INVALID");
    assert.equal(await page.locator(".downloads-nav a[download]").count(), 1);
    assert.equal(await page.locator(".detail-tools").count(), 0);
    await page.goto(BASE + "/index.html");
    assert.equal(await page.locator(".downloads-nav").count(), 1);
    assert.equal(await page.locator(".downloads-nav a[download]").count(), 1);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("reference-style range has eight complete families, honest spec cards and functional category pills", async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    const families = await page.evaluate(() => window.BEHINTECK.families);
    assert.equal(families.length, 8);
    assert.equal(new Set(families.flatMap((f) => f.products)).size, 42);
    assert.equal(families.flatMap((f) => f.products).length, 42);
    assert.equal(await page.locator("#familyFilters button").count(), 9);
    assert.equal(await page.locator("#productGrid .range-footer").count(), 42);
    const first = await page
      .locator("#productGrid article")
      .evaluateAll((els) => els.slice(0, 8).map((el) => el.dataset.family));
    assert.deepEqual(
      first,
      families.map((f) => f.id),
    );
    assert.ok(
      (
        await page.locator("#productGrid .range-specs").first().innerText()
      ).includes("3–300 mm"),
    );
    assert.ok(
      !/EN 10204|AMS 4928|3\.1 \/ 3\.2/.test(
        await page.locator("#productGrid").innerText(),
      ),
    );
    assert.equal(
      await page.locator(".range-card .range-standards").first().innerText(),
      "ASTM B348",
    );
    for (const f of families) {
      await page
        .locator("#familyFilters button")
        .filter({
          hasText:
            lang === "fa"
              ? f.fa
              : {
                  "bar-billet": "Bar & Billet",
                  "sheet-plate": "Sheet & Plate",
                  tube: "Tube",
                  pipe: "Pipe",
                  wire: "Wire",
                  forging: "Forging & Cast",
                  components: "Fittings & Parts",
                  specialty: "Specialty",
                }[f.id],
        })
        .click();
      assert.equal(await page.locator("#fCat").inputValue(), f.name);
      assert.equal(
        await page.locator("#productGrid article").count(),
        f.products.length,
      );
      assert.ok(
        (
          await page
            .locator("#productGrid article")
            .evaluateAll((els) => els.map((el) => el.dataset.family))
        ).every((id) => id === f.id),
      );
      assert.equal(
        await page
          .locator('#familyFilters button[aria-pressed="true"]')
          .count(),
        1,
      );
    }
    await page.selectOption("#fCat", "all");
    assert.equal(await page.locator("#productGrid article").count(), 42);
    await page.fill("#fSearch", "TI-MESH-001");
    assert.equal(await page.locator("#productGrid article").count(), 1);
    assert.equal(
      await page.locator("#productGrid article").getAttribute("data-family"),
      "specialty",
    );
    await page.fill("#fSearch", "nothing-matches-this");
    await page.locator("#resetFilters").click();
    assert.equal(await page.locator("#productGrid article").count(), 42);
    for (const f of families) {
      await page.goto(
        BASE + "/products.html?category=" + encodeURIComponent(f.name),
      );
      assert.equal(
        await page.locator("#productGrid article").count(),
        f.products.length,
      );
    }
    await page.goto(BASE + "/index.html");
    assert.equal(
      await page.locator(".supply-feature .family-links a").count(),
      8,
    );
    assert.equal(
      await page.locator(".supply-feature .family-links img").count(),
      8,
    );
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("ordered product sections, grade selection, matrix and download anchors work in both languages", async () => {
  const { ctx, page, errors } = await open();
  const ids = [
    "product-specs",
    "product-grades",
    "product-forms",
    "product-standards",
    "specification-matrix",
    "product-downloads",
  ];
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const width of [320, 390, 760, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(BASE + "/product.html?id=PRD-001");
      assert.deepEqual(
        await page
          .locator("#app > .detail-section")
          .evaluateAll((els) => els.map((el) => el.id)),
        ids,
      );
      assert.equal(await page.locator(".section-navigation a").count(), 6);
      assert.equal(
        await page.locator(".full-spec-matrix tbody tr").count(),
        42,
      );
      assert.equal(await page.locator(".detail-form-grid a").count(), 8);
      assert.equal(
        await page.locator("body > .floating-calculator").count(),
        1,
      );
      await page.selectOption("#detailGrade", "GRD-005");
      assert.ok(
        (await page.locator("#gradeDetail").innerText()).includes("Ti-6Al-4V"),
      );
      assert.ok(
        (await page.locator("#gradeDetail").innerText()).includes("895 MPa"),
      );
      assert.equal(
        await page.locator(".standard-reference-table tbody tr").count(),
        1,
      );
      const suffix = lang === "en" ? "-en" : "";
      assert.equal(
        await page
          .locator(
            `#product-downloads a[download][href="downloads/PRD-001${suffix}.pdf"]`,
          )
          .count(),
        1,
      );
      await page
        .locator('.section-navigation a[href="#product-standards"]')
        .click();
      await page.waitForFunction(() => location.hash === "#product-standards");
      assert.ok(
        (await page.locator("#product-standards").boundingBox()).y >= 73,
      );
      assert.ok(
        await page
          .locator("#product-standards")
          .evaluate((el) => el.getBoundingClientRect().top < innerHeight - 100),
      );
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      );
    }
    await page.goto(BASE + "/product.html?id=TI-MESH-001");
    assert.equal(await page.locator("#detailGrade").count(), 0);
    assert.ok(
      !/895 MPa|Ti-6Al-4V/.test(await page.locator("#gradeDetail").innerText()),
    );
    assert.equal(await page.locator(".standard-reference-table").count(), 0);
    await page.goto(BASE + "/products.html");
    assert.deepEqual(
      await page
        .locator(".section-navigation a")
        .evaluateAll((els) => els.map((el) => el.hash)),
      ["#range-products", "#range-matrix", "#range-downloads"],
    );
    assert.equal(await page.locator("#range-matrix tbody tr").count(), 42);
    assert.equal(await page.locator("#range-downloads a[download]").count(), 1);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("reference prices are removed; alloy wording, bold type and navy headings are readable", async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    await page.goto(BASE + "/grades.html");
    assert.equal(await page.locator("#priceTable").count(), 0);
    assert.equal(
      await page.locator("#gradeReferenceTable thead th").count(),
      4,
    );
    assert.equal(
      await page.locator("#gradeReferenceTable tbody tr").count(),
      6,
    );
    const heading = page.locator(".grade-reference-section h2");
    assert.equal(
      await heading.evaluate((el) => getComputedStyle(el).color),
      "rgb(244, 247, 252)",
    );
    assert.ok(
      await heading.evaluate(
        (el) => parseInt(getComputedStyle(el).fontWeight) >= 700,
      ),
    );
    assert.ok(
      await page
        .locator("#gradeReferenceTable th")
        .first()
        .evaluate((el) => parseInt(getComputedStyle(el).fontWeight) >= 700),
    );
    assert.ok(
      await page.evaluate(
        () =>
          !Object.hasOwn(window.BEHINTECK, "grade_pricing") &&
          window.BEHINTECK.grades.every((g) => !Object.hasOwn(g, "price")),
      ),
    );
    for (const id of ["GRD-001", "GRD-005", "GRD-009"]) {
      await page.goto(BASE + "/grade.html?id=" + id);
      assert.ok(
        !/USD\/kg|China FOB|PRICE|INDICATOR|دلار\/کیلو|شاخص قیمت|مرجع قیمت/.test(
          await page.locator("body").innerText(),
        ),
      );
    }
    await page.goto(BASE + "/materials.html");
    const title = await page.locator("h1").innerText();
    assert.ok(lang === "fa" ? title.includes("آلیاژ") : /Alloy/i.test(title));
    assert.ok(!/مواد/.test(await page.locator("body").innerText()));
    await page.evaluate(() => document.fonts.ready);
    if (lang === "fa")
      assert.ok(
        await page.evaluate(() => document.fonts.check("700 16px Vazirmatn")),
      );
    assert.ok(
      await page
        .locator(".brand-sub")
        .first()
        .evaluate((el) => parseInt(getComputedStyle(el).fontWeight) >= 700),
    );
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("calculator floats after scrolling, closes accessibly, and fits mobile without covering RFQ", async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const width of [320, 390, 760, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(BASE + "/product.html?id=PRD-001");
      const calc = page.locator("#floatingCalculator"),
        summary = calc.locator("summary");
      assert.equal(
        await calc.evaluate((el) => getComputedStyle(el).position),
        "fixed",
      );
      const before = await calc.boundingBox();
      await page.evaluate(() => scrollTo(0, 1200));
      const after = await calc.boundingBox();
      assert.ok(Math.abs(before.y - after.y) < 2);
      await summary.click();
      assert.equal(await calc.getAttribute("open"), "");
      const open = await calc.boundingBox();
      assert.ok(
        open.x >= 0 && open.x + open.width <= width && open.y >= 73,
        `${lang} ${width}: floating panel bounds`,
      );
      if (width <= 640) {
        const rfq = await page.locator(".mobile-rfq").boundingBox();
        assert.ok(open.y + open.height < rfq.y);
      }
      await page.fill("#weightDiameter", "20");
      await calc.locator(".calculator-close").click();
      assert.equal(await calc.getAttribute("open"), null);
      await summary.focus();
      await page.keyboard.press("Enter");
      assert.equal(await calc.getAttribute("open"), "");
      await page.keyboard.press("Escape");
      assert.equal(await calc.getAttribute("open"), null);
      assert.ok(await summary.evaluate((el) => document.activeElement === el));
      await summary.click();
      await page.mouse.click(5, 82);
      assert.equal(await calc.getAttribute("open"), null);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      );
    }
    for (const route of ["index.html", "grades.html", "materials.html"]) {
      await page.goto(BASE + "/" + route);
      assert.equal(await page.locator("#floatingCalculator").count(), 1);
    }
    await page.goto(BASE + "/catalog.html");
    assert.equal(await page.locator("#floatingCalculator").count(), 0);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("BEHINTECH spelling appears consistently in visible branding and canonical downloads", async () => {
  const { ctx, page, errors } = await open();
  const routes = fs
    .readdirSync(path.join(__dirname, "../behinteck"))
    .filter((x) => x.endsWith(".html"));
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const route of routes) {
      await page.goto(
        BASE + "/" + route + (route === "datasheet.html" ? "?id=PRD-001" : ""),
      );
      assert.ok((await page.title()).includes("BEHINTECH"), route);
      assert.ok(
        (await page.locator(".brand-name").allTextContents()).every(
          (s) => s === "BEHINTECH",
        ),
        route,
      );
      assert.ok(
        !/BEHINTECK/.test(await page.locator("body").innerText()),
        route,
      );
    }
    await page.goto(BASE + "/catalog.html");
    const href =
      "downloads/BEHINTECH-Catalog" + (lang === "en" ? "-en" : "") + ".pdf";
    assert.equal(await page.locator("#downloadPDF").getAttribute("href"), href);
    const pdf = await page.request.get(BASE + "/" + href);
    assert.equal(pdf.status(), 200);
    assert.equal((await pdf.body()).subarray(0, 4).toString(), "%PDF");
    const legacy = await page.request.get(
      BASE + "/" + href.replace("BEHINTECH", "BEHINTECK"),
    );
    assert.equal(legacy.status(), 200);
    assert.ok((await pdf.body()).equals(await legacy.body()));
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("principle cards retain readable contrast inside the navy band in fa/en", async () => {
  const { ctx, page, errors } = await open();
  const luminance = (rgb) => rgb.map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (fg, bg) => {
    const a = luminance(fg), b = luminance(bg);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  };
  for (const lang of ["fa", "en"]) {
    await language(page, lang);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(BASE + "/about.html");
      const section = page.locator(".principles-section");
      await section.scrollIntoViewIfNeeded();
      assert.equal(await section.locator(".plate").count(), 4);
      const colors = await section.evaluate(el => {
        const rgb = (e, property) => getComputedStyle(e)[property].match(/[\d.]+/g).map(Number);
        return {
          band: rgb(el, "backgroundColor"),
          heading: rgb(el.querySelector("h2"), "color"),
          cards: [...el.querySelectorAll(".plate")].map(card => ({
            background: rgb(card, "backgroundColor"),
            text: [...card.querySelectorAll("h3,p,.fs-num")].map(e => rgb(e, "color")),
          })),
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      assert.ok(contrast(colors.heading, colors.band) >= 4.5);
      for (const card of colors.cards) {
        assert.deepEqual(card.background, [255, 255, 255]);
        for (const color of card.text) assert.ok(contrast(color, card.background) >= 4.5, `${lang}/${width}: ${color}`);
      }
      assert.equal(colors.overflow, false);
    }
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('3D weight workspace computes live masses, validates geometry and is linked from existing tools', async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ['fa', 'en']) {
    await language(page, lang);
    await page.goto(BASE + '/calculator.html');
    await page.waitForFunction(() => document.querySelector('#modelTotal').textContent !== '—');
    assert.equal(await page.locator('.floating-calculator').count(), 0);
    assert.ok((await page.title()).includes('BEHINTECH'));
    assert.ok(await page.locator('h1').innerText() === (lang === 'fa' ? 'ماشین‌حساب سه‌بعدی وزن' : '3D weight calculator'));
    assert.equal(await page.locator('#modelWidth').isVisible(), false);
    assert.equal(await page.locator('#modelThickness').isVisible(), false);
    const mass = () => page.locator('#modelTotal').innerText();
    const initial = await mass();
    await page.fill('#modelQuantity', '2');
    assert.notEqual(await mass(), initial);
    await page.selectOption('#modelShape', 'sheet');
    assert.equal(await page.locator('#modelDiameter').isVisible(), false);
    assert.equal(await page.locator('#modelWidth').isVisible(), true);
    assert.equal(await page.locator('#modelThickness').isVisible(), true);
    await page.selectOption('#modelShape', 'tube');
    await page.fill('#modelThickness', '10');
    assert.equal(await mass(), '—');
    assert.equal(await page.locator('#modelThickness').getAttribute('aria-invalid'), 'true');
    assert.ok((await page.locator('#modelError').innerText()).length > 10);
    await page.fill('#modelThickness', '2');
    assert.notEqual(await mass(), '—');
    await page.fill('#modelQuantity', '1.5');
    assert.equal(await mass(), '—');
    await page.locator('#modelForm button[type=reset]').click();
    await page.waitForFunction(() => document.querySelector('#modelQuantity').value === '1');
    await page.waitForFunction(expected => document.querySelector('#modelTotal').textContent === expected, initial);
    assert.equal(await mass(), initial);
    await page.selectOption('#modelAlloy', '7.85');
    assert.equal(await page.inputValue('#modelDensity'), '7.85');
    assert.notEqual(await mass(), initial);
    await page.fill('#modelDensity', '8');
    assert.equal(await page.inputValue('#modelAlloy'), 'custom');
    for (const width of [320, 390, 760, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, lang + '/' + width);
    }
    await page.goto(BASE + '/products.html');
    await page.locator('#floatingCalculator > summary').click();
    assert.equal(await page.locator('#floatingCalculator a[href="calculator.html"]').count(), 1);
    await page.locator('#floatingCalculator a[href="calculator.html"]').click();
    await page.waitForURL('**/calculator.html');
    assert.equal(await page.locator('.site-footer a[href="calculator.html"]').count(), 1);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('3D renderer supports real shape geometry, keyboard/pointer orbit, zoom and reset', async () => {
  // Exercise WebGL explicitly using a software renderer in headless CI.
  const webgl = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await webgl.newPage({ viewport: { width: 1200, height: 1000 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(BASE + '/calculator.html');
  await page.waitForFunction(() => document.querySelector('#modelViewport').dataset.rendered === 'webgl');
  const view = page.locator('#modelViewport');
  assert.equal(await view.locator('canvas').count(), 1);
  const image = async () => view.screenshot();
  const original = await image();
  await view.focus(); await page.keyboard.press('ArrowRight');
  assert.ok(!(await image()).equals(original));
  await page.locator('#modelResetView').click();
  const box = await view.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down(); await page.mouse.move(box.x + box.width / 2 + 80, box.y + box.height / 2 + 30); await page.mouse.up();
  assert.ok(!(await image()).equals(original));
  await page.locator('#modelZoomIn').click();
  await page.locator('#modelZoomOut').click();
  for (const shape of ['tube', 'sheet', 'round']) {
    await page.selectOption('#modelShape', shape);
    assert.equal(await view.getAttribute('data-shape'), shape);
  }
  await page.setViewportSize({ width: 390, height: 950 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  assert.deepEqual(errors, []); await webgl.close();
});

test('weight calculation remains usable without WebGL', async () => {
  const { ctx, page, errors } = await open();
  await ctx.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return /webgl/i.test(type) ? null : get.call(this, type, ...args);
    };
  });
  await page.goto(BASE + '/calculator.html');
  await page.waitForFunction(() => document.querySelector('#modelViewport').dataset.rendered === 'fallback');
  assert.equal(await page.locator('#modelFallback').isVisible(), true);
  assert.equal(await page.locator('#modelRotate').isDisabled(), true);
  const original = await page.locator('#modelTotal').innerText();
  await page.fill('#modelLength', '2');
  assert.notEqual(await page.locator('#modelTotal').innerText(), original);
  assert.deepEqual(errors, []); await ctx.close();
});

test('Precision Lab synchronizes shape cards, camera presets, dimensions, wireframe and PNG export', async () => {
  const webgl = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await webgl.newPage({ viewport: { width: 1440, height: 1100 }, reducedMotion: 'reduce' });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  try {
    for (const lang of ['fa', 'en']) {
      await language(page, lang);
      await page.goto(BASE + '/calculator.html');
      await page.waitForFunction(() => document.querySelector('#modelViewport').dataset.rendered === 'webgl');
      await page.fill('#modelQuantity', '3');
      await page.fill('#modelDensity', '4.43');
      for (const shape of ['tube', 'sheet', 'round']) {
        await page.locator('.weight-shape-strip [data-shape="' + shape + '"]').click();
        assert.equal(await page.inputValue('#modelShape'), shape);
        assert.equal(await page.inputValue('#modelQuantity'), '3');
        assert.equal(await page.inputValue('#modelDensity'), '4.43');
        assert.equal(await page.locator('.weight-shape-strip [aria-pressed="true"]').count(), 1);
        const expected = shape === 'round' ? 2 : 3;
        assert.equal(await page.locator('#modelAnnotations span').count(), expected);
      }
      const total = await page.locator('#modelTotal').innerText();
      await page.locator('#modelDimensionsToggle').click();
      assert.equal(await page.locator('#modelDimensionsToggle').getAttribute('aria-pressed'), 'false');
      assert.equal(await page.locator('#modelAnnotations').isVisible(), false);
      await page.locator('#modelDimensionsToggle').click();
      assert.equal(await page.locator('#modelAnnotations').isVisible(), true);
      await page.locator('#modelWireframe').click();
      assert.equal(await page.locator('#modelWireframe').getAttribute('aria-pressed'), 'true');
      await page.locator('#modelWireframe').click();
      for (const view of ['end', 'top', 'iso']) {
        await page.locator('[data-view="' + view + '"]').click();
        assert.equal(await page.locator('[data-view="' + view + '"]').getAttribute('aria-pressed'), 'true');
        assert.equal(await page.locator('.weight-view-presets [aria-pressed="true"]').count(), 1);
      }
      await page.locator('#modelZoomIn').click();
      assert.equal(await page.locator('#modelZoomLevel').innerText(), '115%');
      await page.locator('#modelResetView').click();
      assert.equal(await page.locator('#modelZoomLevel').innerText(), '100%');
      assert.equal(await page.locator('#modelTotal').innerText(), total);
      const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#modelSnapshot').click()]);
      assert.equal(download.suggestedFilename(), 'BEHINTECH-round-calculation.png');
      const data = fs.readFileSync(await download.path());
      assert.equal(data.subarray(1, 4).toString(), 'PNG');
      assert.equal(data.readUInt32BE(16), 1600);
      assert.equal(data.readUInt32BE(20), 1120);
      assert.ok(data.length > 10000);
      assert.ok((await page.locator('#modelSnapshotStatus').innerText()).length > 5);
      await page.fill('#modelLength', '0');
      await page.locator('#modelSnapshot').click();
      assert.ok((await page.locator('#modelSnapshotStatus').innerText()).length > 5);
      assert.equal(await page.locator('#modelAnnotations span').count(), 0);
      await page.fill('#modelLength', '2');
      for (const width of [320, 390, 760, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, lang + '/' + width);
        await page.locator('#modelZoomIn').click();
        const bounds = await page.locator('#modelAnnotations').evaluate(el => {
          const parent = el.getBoundingClientRect();
          return [...el.children].filter(node => !node.hidden).every(node => {
            const r = node.getBoundingClientRect();
            return r.left >= parent.left - 1 && r.right <= parent.right + 1 && r.top >= parent.top - 1 && r.bottom <= parent.bottom + 1;
          });
        });
        assert.equal(bounds, true, 'dimension callouts remain inside viewport');
      }
    }
    assert.deepEqual(errors, []);
  } finally { await webgl.close(); }
});

test('regression: dimension edits change the rendered mesh, not only text labels', async () => {
  const webgl = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await webgl.newPage({ viewport: { width: 1440, height: 1100 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(BASE + '/calculator.html');
    await page.waitForFunction(() => document.querySelector('#modelViewport').dataset.rendered === 'webgl');
    await page.locator('#modelDimensionsToggle').click();
    // Hide every DOM overlay so a label-only change cannot make this pass.
    await page.addStyleTag({ content: '#modelAnnotations,.weight-axis,#header-slot{visibility:hidden!important}' });
    const canvas = page.locator('#modelViewport canvas');
    for (const [shape, input, value] of [
      ['round', '#modelDiameter', '40'], ['round', '#modelLength', '2'],
      ['sheet', '#modelWidth', '200'], ['sheet', '#modelThickness', '4'],
      ['tube', '#modelDiameter', '40'], ['tube', '#modelThickness', '4'],
    ]) {
      await page.selectOption('#modelShape', shape);
      const before = await canvas.screenshot();
      const oldValue = await page.inputValue(input);
      await page.fill(input, value);
      assert.ok(!before.equals(await canvas.screenshot()), shape + '/' + input + ' must alter mesh pixels');
      await page.fill(input, oldValue);
    }
    const before = await canvas.screenshot();
    await page.fill('#modelQuantity', '5');
    await page.fill('#modelDensity', '7.85');
    assert.ok(before.equals(await canvas.screenshot()), 'mass-only inputs must not alter mesh');
    assert.deepEqual(errors, []);
  } finally { await webgl.close(); }
});

test('3D calculator entry is navy with white text in both languages and on mobile', async () => {
  const { ctx, page, errors } = await open();
  for (const lang of ['fa', 'en']) {
    await language(page, lang);
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(BASE + '/products.html');
      await page.locator('#floatingCalculator > summary').click();
      const link = page.locator('#floatingCalculator .calculator-open-3d');
      const colors = () => link.evaluate(el => {
        const s = getComputedStyle(el);
        return [s.backgroundColor, s.color, s.borderTopColor];
      });
      await page.mouse.move(1, 1);
      assert.deepEqual(await colors(), ['rgb(23, 52, 84)', 'rgb(255, 255, 255)', 'rgb(23, 52, 84)']);
      await link.hover();
      await page.waitForFunction(() => getComputedStyle(document.querySelector('.calculator-open-3d')).backgroundColor === 'rgb(15, 36, 56)');
      assert.deepEqual(await colors(), ['rgb(15, 36, 56)', 'rgb(255, 255, 255)', 'rgb(15, 36, 56)']);
      await link.click();
      await page.waitForURL('**/calculator.html');
    }
  }
  assert.deepEqual(errors, []); await ctx.close();
});

test('quick estimate carries dimensions through unit changes, order CSV and RFQ draft', async () => {
  const { ctx, page, errors } = await open({viewport:{width:390,height:900}});
  try {
    await ctx.addInitScript(() => {
      const original=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args) {
        return type.includes("webgl") ? null : original.call(this,type,...args);
      };
      localStorage.setItem("bh-lang","fa");
    });
    await page.goto(BASE + '/products.html');
    await page.click('#floatingCalculator summary');
    await page.selectOption('#weightShape','tube');
    await page.selectOption('#weightAlloy','4.43');
    await page.fill('#weightLength','2500');
    await page.fill('#weightQuantity','4');
    await page.click('.calculator-open-3d');
    await page.waitForSelector('#modelFallback svg');
    assert.equal(await page.inputValue('#modelAlloy'),'4.43');
    assert.equal(await page.inputValue('#modelLength'),'2.5');
    const total = await page.innerText('#modelTotal');
    await page.selectOption('#lengthUnit','mm');
    assert.equal(await page.inputValue('#modelLength'),'2500');
    assert.equal(await page.innerText('#modelTotal'),total);
    await page.click('#addLine');
    await page.click('[data-shape="box"]');
    await page.fill('#modelWidth','50');
    await page.fill('#modelThickness','25');
    assert.ok(await page.isDisabled('#addLine'));
    assert.ok(await page.isHidden('#pieceQuote'));
    await page.fill('#modelThickness','4');
    await page.click('#addLine');
    await page.reload();
    await page.waitForSelector('#orderRows li');
    assert.equal(await page.locator('#orderRows li').count(),2);
    const [download] = await Promise.all([page.waitForEvent('download'),page.click('#orderExport')]);
    const csv=fs.readFileSync(await download.path(),'utf8').trim().split(/\r?\n/);
    assert.equal(csv.length,4);
    assert.match(csv[1],/L = 2.5 m/);
    const kg=Number(csv[3].split(',').pop().replaceAll('"',''));
    assert.ok(Math.abs(kg-(Math.PI*19+736)*4.43*10/1000)<1e-8);
    await page.click('#orderQuote');
    await page.waitForFunction(()=>document.querySelector('#rfqQty')?.value==='8');
    assert.equal(await page.inputValue('#rfqCategory'),'ti');
    assert.equal(await page.inputValue('#rfqGrade'),'Ti-6Al-4V');
    assert.match(await page.inputValue('#rfqDetails'),/W = 50 mm/);
    await page.goBack();
    await page.locator('#orderRows button').last().click();
    assert.equal(await page.locator('#orderRows li').count(),1);
    assert.deepEqual(errors,[]);
  } finally { await ctx.close(); }
});

test("alloy samples compare equal-size plates and retain family links without WebGL", async () => {
  const { ctx, page, errors } = await open({
    viewport: { width: 390, height: 844 },
  });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.includes("webgl") ? null : original.call(this, type, ...args);
    };
  });
  const links = [
    "material-titanium.html",
    "materials.html#aluminium",
    "materials.html#nickel",
    "materials.html#stainless",
  ];
  try {
    for (const lang of ["fa", "en"]) {
      await page.goto(BASE + "/index.html#materials");
      await page.evaluate(
        (value) => localStorage.setItem("bh-lang", value),
        lang,
      );
      await page.reload();
      const keys = page.locator(".alloy-keys button");
      await page.waitForSelector(".alloy-proofs > div.picked");
      assert.equal(await keys.count(), 4);
      assert.equal(
        await page.locator(".alloy-head a").getAttribute("href"),
        "materials.html",
      );
      for (const [i, href] of links.entries()) {
        await keys.nth(i).click();
        assert.equal(
          await page.locator(".alloy-detail").getAttribute("href"),
          href,
        );
        assert.equal(await keys.nth(i).getAttribute("aria-pressed"), "true");
        assert.equal(
          await page.locator(".alloy-profile h3").innerText(),
          await keys.nth(i).locator("span").innerText(),
        );
      }
      await page.keyboard.press(lang === "fa" ? "ArrowLeft" : "ArrowRight");
      assert.equal(await keys.nth(0).getAttribute("aria-pressed"), "true");
      await page.locator("#alloy-thickness").press("End");
      if (lang === "en")
        assert.deepEqual(await keys.locator("b").allInnerTexts(), [
          "398.7 g",
          "243 g",
          "801 g",
          "718.2 g",
        ]);
      await keys.nth(2).click();
      for (const width of [320, 390, 840, 1440]) {
        await page.setViewportSize({ width, height: 844 });
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          ),
          false,
        );
      }
      await page.locator(".alloy-calc").click();
      await page.waitForSelector("#modelFallback svg");
      assert.equal(await page.inputValue("#modelShape"), "sheet");
      assert.equal(await page.inputValue("#modelWidth"), "50");
      assert.equal(await page.inputValue("#modelThickness"), "18");
      assert.equal(await page.inputValue("#modelLength"), "0.1");
      assert.equal(await page.inputValue("#modelDensity"), "8.9");
      if (lang === "en")
        assert.equal(await page.innerText("#modelTotal"), "0.801");
    }
    assert.deepEqual(errors, []);
  } finally {
    await ctx.close();
  }
});
