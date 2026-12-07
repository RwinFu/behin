/* Run against a local static server; see tests/README.md. No production deps. */
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const BASE = process.env.BASE_URL || "http://127.0.0.1:8080";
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
after(async () => {
  await browser?.close();
});
async function open(options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    ...options,
  });
  // Animation and functionality must work with third-party font/CDN requests blocked.
  await context.route(/https:\/\/(fonts\.|cdn\.|cdnjs\.)/, (route) =>
    route.abort(),
  );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(BASE + "/");
  await page.waitForFunction(
    () => document.querySelectorAll(".al-card").length === 13,
  );
  return { context, page, errors };
}
async function lang(page, value) {
  await page.evaluate((value) => localStorage.setItem("bh-lang", value), value);
  await page.reload();
  await page.waitForFunction(
    () => document.querySelectorAll(".al-card").length === 13,
  );
}
async function jump(page, id) {
  await page.evaluate((id) => {
    document
      .getElementById(id)
      .scrollIntoView({ behavior: "instant", block: "start" });
  }, id);
  await page.waitForTimeout(100);
}

test("local resources, unique IDs, real catalog and bilingual key parity", async () => {
  const { context, page, errors } = await open();
  const result = await page.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
    const keys = [
      ...document.querySelectorAll(
        "[data-i18n],[data-i18n-html],[data-i18n-aria]",
      ),
    ].map(
      (el) => el.dataset.i18n || el.dataset.i18nHtml || el.dataset.i18nAria,
    );
    return {
      unique: new Set(ids).size === ids.length,
      keys,
      unresolved: keys.filter((key) => window.BEHINTECK_HELP.t(key) === key),
      paths: [
        ...document.querySelectorAll(
          "a[href],img[src],script[src],link[rel=stylesheet]",
        ),
      ]
        .map((el) => el.getAttribute("href") || el.getAttribute("src"))
        .filter(
          (p) => p && !p.startsWith("#") && !/^(https?:|mailto:|tel:)/.test(p),
        ),
    };
  });
  assert.equal(result.unique, true);
  assert.deepEqual(result.unresolved, []);
  for (const resource of result.paths)
    assert.ok(
      fs.existsSync(
        path.join(__dirname, "../behinteck", resource.split(/[?#]/)[0]),
      ),
      resource,
    );
  const script = fs.readFileSync(
    path.join(__dirname, "../behinteck/js/site.js"),
    "utf8",
  );
  const source = script.slice(
    script.indexOf("  var T = ") + "  var T = ".length,
    script.indexOf("\n\n  function t(key)"),
  );
  const T = vm.runInNewContext("(" + source.trim().replace(/;$/, "") + ")");
  for (const key of result.keys) {
    assert.ok(T.fa[key], "fa: " + key);
    assert.ok(T.en[key], "en: " + key);
  }
  assert.deepEqual(errors, []);
  await context.close();
});

test("language switch, RTL/LTR and reduced-motion keyboard/dot controls", async () => {
  const { context, page, errors } = await open({ reducedMotion: "reduce" });
  assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
  await page.locator("#langToggle").click();
  await page.waitForFunction(
    () =>
      document.documentElement.lang === "en" &&
      document
        .querySelector("#heroProductName")
        .textContent.includes("Round Bar"),
  );
  assert.equal(await page.locator("html").getAttribute("dir"), "ltr");
  assert.match(await page.locator("h1").innerText(), /Engineering/);
  await page.locator("#materialDial").focus();
  await page.keyboard.press("End");
  assert.equal(
    await page.locator("#heroProductName").innerText(),
    "Titanium Wire",
  );
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await page.locator("#heroProductName").innerText(),
    "Titanium Sheet",
  );
  await page.locator("#dialDots button").nth(4).click();
  assert.equal(
    await page.locator("#heroProductName").innerText(),
    "Titanium Forging",
  );
  assert.deepEqual(errors, []);
  await context.close();
});

test("native pinned scroll, dragging, snap dots, and exit without scroll trapping", async () => {
  const { context, page, errors } = await open();
  await lang(page, "en");
  const metrics = await page.locator("#explorer").evaluate((el) => ({
    start: el.offsetTop - 74,
    travel: el.offsetHeight - el.firstElementChild.offsetHeight,
  }));
  for (let i = 1; i < 6; i++) {
    await page.evaluate(
      ({ metrics, i }) =>
        window.scrollTo({
          top: metrics.start + (metrics.travel * i) / 5,
          behavior: "instant",
        }),
      { metrics, i },
    );
    await page.waitForFunction(
      (i) =>
        document.querySelector("#productIndex").textContent ===
        String(i + 1).padStart(2, "0"),
      i,
    );
    const top = await page
      .locator(".al-pin")
      .evaluate((el) => el.getBoundingClientRect().top);
    assert.ok(Math.abs(top - 74) < 3, "hero remains pinned");
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(150);
  const dial = await page.locator("#materialDial").boundingBox();
  await page.mouse.move(dial.x + dial.width * 0.7, dial.y + dial.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(dial.x + dial.width * 0.2, dial.y + dial.height * 0.5, {
    steps: 10,
  });
  await page.mouse.up();
  assert.ok(Number(await page.locator("#productIndex").innerText()) > 1);
  await jump(page, "bench");
  assert.ok((await page.locator(".al-pin").boundingBox()).y < 0);
  const frames = await page.evaluate(async () => {
    let count = 0;
    const canvas = document.querySelector("#ringCanvas").getContext("2d"),
      original = canvas.clearRect;
    canvas.clearRect = function (...args) {
      count++;
      return original.apply(this, args);
    };
    await new Promise((r) => setTimeout(r, 400));
    return count;
  });
  assert.equal(frames, 0, "offscreen ring is idle");
  assert.deepEqual(errors, []);
  await context.close();
});

test("drawer, supported grade, nested lightbox, focus restoration and persistent RFQ handoff", async () => {
  const { context, page, errors } = await open({ reducedMotion: "reduce" });
  await lang(page, "en");
  await page.locator("#heroDetails").click();
  assert.equal(
    await page.locator("#productDrawer").evaluate((el) => el.open),
    true,
  );
  assert.equal(await page.locator("#drawerGrade option").count(), 8);
  await page.locator("#detailImageButton").click();
  assert.equal(
    await page.locator("#productLightbox").evaluate((el) => el.open),
    true,
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await page.locator("#productLightbox").evaluate((el) => el.open),
    false,
  );
  assert.equal(
    await page.locator("#productDrawer").evaluate((el) => el.open),
    true,
  );
  assert.equal(
    await page.evaluate(() => document.body.style.overflow),
    "hidden",
  );
  await page.locator("#drawerGrade").selectOption("GRD-005");
  await page.locator("#drawerInspection").check();
  await page.locator("#drawerAdd").click();
  await page.waitForFunction(
    () => !document.querySelector("#productDrawer").open,
  );
  assert.equal(
    await page
      .locator("#heroDetails")
      .evaluate((el) => el === document.activeElement),
    true,
  );
  await page.waitForFunction(() => document.body.style.overflow === "");
  assert.equal(await page.locator("#quoteCount").innerText(), "1");
  await page.reload();
  await page.locator("#quoteToggle").click();
  assert.match(
    await page.locator("#quoteItems").innerText(),
    /Grade 5.*PMI\/XRF requested/s,
  );
  await page.locator("#quoteDropdown a").click();
  await page.waitForURL("**/rfq.html");
  assert.match(
    await page.locator("#rfqDetails").inputValue(),
    /ASTM B348.*PMI\/XRF requested/,
  );
  assert.equal(await page.locator("#rfqGrade").inputValue(), "Grade 5");
  assert.deepEqual(errors, []);
  await context.close();
});

test("all 13 cards open the correct data, category filters and quote removal", async () => {
  const { context, page, errors } = await open({ reducedMotion: "reduce" });
  await lang(page, "en");
  await jump(page, "catalog");
  const names = await page.evaluate(() =>
    window.BEHINTECK.products.map((p) => p.name),
  );
  for (let i = 0; i < 13; i++) {
    await page.locator(".al-card-image").nth(i).click();
    assert.equal(await page.locator("#drawerTitle").innerText(), names[i]);
    assert.ok((await page.locator("#drawerGrade option").count()) > 0);
    await page.keyboard.press("Escape");
  }
  for (const [group, count] of [
    ["solid", 3],
    ["flat", 2],
    ["hollow", 4],
    ["special", 4],
    ["all", 13],
  ]) {
    await page.locator(`[data-filter="${group}"]`).click();
    assert.equal(await page.locator(".al-card").count(), count);
  }
  await page.locator(".al-card-add").first().click();
  await page.locator("#drawerAdd").click();
  await page.locator("#quoteToggle").click();
  await page.locator(".al-quote-line button").click();
  assert.equal(await page.locator("#quoteCount").innerText(), "0");
  assert.equal(await page.locator(".al-quote-line").count(), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test("nine iris blades and catalog-derived stats", async () => {
  const { context, page, errors } = await open();
  await lang(page, "en");
  assert.equal(await page.locator("#irisBlades path").count(), 9);
  await jump(page, "bench");
  const a = await page
    .locator("#irisBlades path")
    .first()
    .getAttribute("transform");
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(150);
  const b = await page
    .locator("#irisBlades path")
    .first()
    .getAttribute("transform");
  assert.notEqual(a, b);
  await page.locator(".al-stats").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1300);
  assert.deepEqual(await page.locator(".al-stat").allTextContents(), [
    "9",
    "13",
    "8",
    "9",
  ]);
  assert.deepEqual(errors, []);
  await context.close();
});

test("consultation validates, stores an honest local brief, and hands it to RFQ", async () => {
  const { context, page, errors } = await open({ reducedMotion: "reduce" });
  await lang(page, "en");
  await jump(page, "consult");
  assert.equal(
    await page.locator("#consultForm").evaluate((el) => el.checkValidity()),
    false,
  );
  await page.locator("#consultName").fill("Test Engineer");
  await page.locator("#consultEmail").fill("engineer@example.test");
  await page.locator("#consultBrief").fill("Grade 5 tube for a prototype.");
  await page.locator("#consultForm button").click();
  assert.equal(
    await page.locator("#consultSuccess").evaluate((el) => el.open),
    true,
  );
  assert.match(
    await page.locator("#consultSuccess").innerText(),
    /Nothing has been sent yet/,
  );
  await page.locator("#consultSuccess a").click();
  await page.waitForURL("**/rfq.html");
  assert.match(
    await page.locator("#rfqDetails").inputValue(),
    /Test Engineer.*engineer@example.test.*Grade 5 tube/,
  );
  assert.deepEqual(errors, []);
  await context.close();
});

test("mobile layouts, controls, menu, quote popup and form at 320–760px, both languages", async () => {
  const { context, page, errors } = await open();
  for (const language of ["fa", "en"]) {
    await lang(page, language);
    for (const [width, height] of [
      [320, 568],
      [375, 667],
      [390, 844],
      [760, 1024],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(400);
      const box = await page.locator(".al-pin").evaluate((el) => ({
        w: document.documentElement.clientWidth,
        sw: document.documentElement.scrollWidth,
        h: el.clientHeight,
        sh: el.scrollHeight,
      }));
      assert.ok(box.sw <= box.w + 1, `${language} ${width}: no page overflow`);
      assert.ok(
        box.sh <= box.h + 1,
        `${language} ${width}: hero fits (${box.h}/${box.sh})`,
      );
      const overlap = await page.evaluate(() => {
        const q = document
            .querySelector("#quoteToggle")
            .getBoundingClientRect(),
          d = document
            .querySelector(".al-dial-controls")
            .getBoundingClientRect();
        return (
          q.left < d.right &&
          q.right > d.left &&
          q.top < d.bottom &&
          q.bottom > d.top
        );
      });
      assert.equal(
        overlap,
        false,
        "quote widget does not obstruct dial controls",
      );
    }
    await page.locator("#menuBtn").click();
    assert.equal(
      await page
        .locator("body")
        .evaluate((el) => el.classList.contains("menu-open")),
      true,
    );
    await page.locator("#menuBtn").click();
    await page.locator("#quoteToggle").click();
    assert.equal(await page.locator("#quoteDropdown").isVisible(), true);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#quoteDropdown").isVisible(), false);
    await jump(page, "consult");
    assert.equal(await page.locator("#consultEmail").isVisible(), true);
  }
  assert.deepEqual(errors, []);
  await context.close();
});

test("homepage remains navigable without JavaScript", async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.route(/https:\/\/(fonts\.|cdn\.|cdnjs\.)/, (route) =>
    route.abort(),
  );
  await page.goto(BASE + "/");
  assert.match(await page.locator("h1").innerText(), /مهندسی/);
  assert.equal(
    await page.locator("noscript a").getAttribute("href"),
    "products.html",
  );
  await context.close();
});

test("tablet and laptop navigation does not overflow in either language", async () => {
  const { context, page, errors } = await open();
  for (const language of ["fa", "en"]) {
    await lang(page, language);
    for (const [width, height] of [
      [820, 1180],
      [900, 768],
      [1024, 768],
      [1280, 720],
      [1440, 900],
      [1920, 1080],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(350);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        true,
        language + " " + width,
      );
    }
  }
  assert.deepEqual(errors, []);
  await context.close();
});

test("light theme covers page, dialogs, quote, form and footer in both languages", async () => {
  const { context, page, errors } = await open({ reducedMotion: "reduce" });
  for (const language of ["fa", "en"]) {
    await lang(page, language);
    assert.equal(
      await page.locator("html").getAttribute("data-theme"),
      "light",
    );
    for (const selector of [
      "body",
      ".site-header",
      ".al-bench",
      ".al-consult",
      ".site-footer",
      "#consultEmail",
      "#quoteToggle",
    ]) {
      const colors = await page.locator(selector).evaluate((el) => {
        const c = getComputedStyle(el);
        return { bg: c.backgroundColor, ink: c.color, scheme: c.colorScheme };
      });
      const rgb = colors.bg
        .match(/[\d.]+/g)
        .slice(0, 3)
        .map(Number);
      assert.ok(
        Math.min(...rgb) >= 220,
        `${selector}: light surface ${colors.bg}`,
      );
      assert.ok(
        Math.max(
          ...colors.ink
            .match(/[\d.]+/g)
            .slice(0, 3)
            .map(Number),
        ) < 150,
        `${selector}: readable dark ink`,
      );
      if (selector === "#consultEmail") assert.equal(colors.scheme, "light");
    }
    await page.locator("#heroDetails").click();
    assert.equal(
      await page
        .locator("#productDrawer")
        .evaluate((el) => getComputedStyle(el).backgroundColor),
      "rgb(255, 255, 255)",
    );
    await page.keyboard.press("Escape");
  }
  assert.deepEqual(errors, []);
  await context.close();
});
