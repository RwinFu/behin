const { test, before, after } = require("node:test");
const assert = require("node:assert/strict"),
  fs = require("node:fs");
const { chromium } = require("@playwright/test");
const BASE = process.env.BACKEND_URL || "http://127.0.0.1:3000";
let browser;
before(async () => {
  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ["--no-sandbox"],
  });
});
after(async () => {
  await browser?.close();
});
async function open() {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  await page.route(/https:\/\/(fonts|cdn|cdnjs)/, (r) => r.abort());
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + "/products.html");
  await page.evaluate(() => localStorage.setItem("bh-lang", "en"));
  await page.reload();
  return { page, errors };
}
test("contact only acknowledges stored API response and preserves input on failure", async () => {
  const { page, errors } = await open();
  try {
    await page.goto(BASE + "/contact.html");
    for (const [key, value] of Object.entries({
      name: "Integration User",
      email: "contact-test@example.test",
      phone: "123456789",
      message: "Integration contact message",
    }))
      await page.fill("#contactForm [name=" + key + "]", value);
    await page.check("#contactForm [name=consent]");
    await page.route("**/api/contact", (r) =>
      r.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ error: "Unavailable" }),
      }),
    );
    await page.click("#contactForm button[type=submit]");
    await page.waitForSelector("#contactForm .api-status.api-error");
    assert.equal(
      await page.inputValue("#contactForm [name=message]"),
      "Integration contact message",
    );
    assert.ok(
      !(await page.locator("#contactForm .api-status").innerText()).includes(
        "MSG-",
      ),
    );
    await page.unroute("**/api/contact");
    await page.click("#contactForm button[type=submit]");
    await page.waitForFunction(() =>
      document
        .querySelector("#contactForm .api-status")
        .textContent.includes("MSG-"),
    );
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});
test("RFQ uploads a PDF, redirects only after persistence, and displays the real receipt", async () => {
  const { page, errors } = await open();
  try {
    await page.goto(BASE + "/rfq.html");
    for (const [id, value] of Object.entries({
      rfqName: "RFQ Integration",
      rfqEmail: "rfq-test@example.test",
      rfqPhone: "123456789",
      rfqQty: "10",
      rfqGrade: "Grade 2",
      rfqDetails: "Test drawing inquiry",
    }))
      await page.fill("#" + id, value);
    await page.selectOption("#rfqCategory", "ti");
    await page.check("#rfqForm [name=consent]");
    await page.setInputFiles("#rfqFiles", {
      name: "drawing.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.7\nTest drawing"),
    });
    await page.click("#btnContinue");
    await page.waitForSelector("#step2:visible");
    await page.route("**/api/rfqs", (r) =>
      r.fulfill({
        status: 503,
        contentType: "application/json",
        body: '{"error":"Unavailable"}',
      }),
    );
    await page.click("#btnSubmit");
    await page.waitForSelector("#step2 .api-status.api-error");
    assert.ok(page.url().includes("rfq.html"));
    await page.unroute("**/api/rfqs");
    await page.click("#btnSubmit");
    await page.waitForURL("**/thank-you.html?ref=*");
    assert.match(
      await page.locator("#refCode").innerText(),
      /^RFQ-[A-F0-9]{20}$/,
    );
    assert.ok(
      (await page.locator(".lead").innerText()).includes("No automatic email"),
    );
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});
test("thank-you page does not fabricate receipt, newsletter requires consent and server response", async () => {
  const { page, errors } = await open();
  try {
    await page.goto(BASE + "/thank-you.html?ref=RFQ-FAKE");
    assert.equal(await page.locator(".ty-ref").isVisible(), false);
    assert.ok(
      (await page.locator("h1").innerText()).includes("No saved submission"),
    );
    await page.goto(BASE + "/index.html");
    await page.fill(
      "#nlForm input[type=email]",
      "newsletter-test@example.test",
    );
    await page.check("#nlForm [name=consent]");
    await page.click("#nlForm button[type=submit]");
    await page.waitForFunction(() =>
      document
        .querySelector("#nlForm .api-status")
        ?.textContent.includes("recorded"),
    );
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});
test(
  "admin can edit draft, publish, edit again, and see new text on the public site",
  { skip: !process.env.BACKEND_ADMIN_PASSWORD_FILE },
  async () => {
    const { page, errors } = await open();
    try {
      await page.goto(BASE + "/admin/");
      await page.fill(
        "#email",
        process.env.BACKEND_ADMIN_EMAIL || "preview@example.test",
      );
      await page.fill(
        "#password",
        fs.readFileSync(process.env.BACKEND_ADMIN_PASSWORD_FILE, "utf8").trim(),
      );
      await page.click("#loginForm button[type=submit]");
      await page.waitForSelector("#workspace:visible");
      await page.click("[data-tab=content]");
      const search = page.locator("#sidebar input");
      await search.fill("aboutTitle");
      await page
        .locator("#sidebar button")
        .filter({ hasText: /^aboutTitle$/ })
        .click();
      page.on("dialog", (d) => d.accept());
      for (const value of [
        "Backend edited | BEHINTECH",
        "Backend revised again | BEHINTECH",
      ]) {
        await page.locator("#detail textarea").nth(1).fill(value);
        await page.click("#saveDraft");
        await page.waitForFunction(
          () =>
            document.querySelector("#revision").textContent.includes("saved") ||
            document.querySelector("#revision").textContent.includes("ذخیره"),
        );
        await page.click("#publish");
        await page.waitForFunction(() =>
          /Published:|منتشرشده:/.test(
            document.querySelector("#revision").textContent,
          ),
        );
        const response = await page.request.get(BASE + "/api/catalog");
        assert.equal((await response.json()).content.en.aboutTitle, value);
      }
      await page.goto(BASE + "/about.html");
      assert.equal(await page.title(), "Backend revised again | BEHINTECH");
      await page.goto(BASE + "/admin/");
      await page.click("#logout");
      await page.waitForSelector("#login:visible");
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  },
);

test(
  "catalog editor saves a product field and restores it without changing other records",
  { skip: !process.env.BACKEND_ADMIN_PASSWORD_FILE },
  async () => {
    const { page, errors } = await open();
    try {
      await page.goto(BASE + "/admin/");
      await page.fill(
        "#email",
        process.env.BACKEND_ADMIN_EMAIL || "preview@example.test",
      );
      await page.fill(
        "#password",
        fs.readFileSync(process.env.BACKEND_ADMIN_PASSWORD_FILE, "utf8").trim(),
      );
      await page.click("#loginForm button[type=submit]");
      await page.waitForSelector("#workspace:visible");
      page.on("dialog", (dialog) => dialog.accept());
      await page.click("[data-tab=catalog]");
      await page.locator("#sidebar > div button").first().click();
      const field = page.getByLabel("fa", { exact: true });
      const original = await field.inputValue();
      for (const value of ["محصول آزمایشی مدیریت", original]) {
        await field.fill(value);
        await page.click("#saveDraft");
        await page.waitForFunction(
          () =>
            document.querySelector("#revision").textContent.includes("saved") ||
            document.querySelector("#revision").textContent.includes("ذخیره"),
        );
        await page.click("#publish");
        await page.waitForFunction(() =>
          /Published:|منتشرشده:/.test(
            document.querySelector("#revision").textContent,
          ),
        );
        const catalog = await (
          await page.request.get(BASE + "/api/catalog")
        ).json();
        assert.equal(catalog.catalog.products.length, 42);
        assert.equal(catalog.catalog.products[0].fa, value);
      }
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          ),
          false,
        );
      }
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  },
);
test(
  "admin uploads an approved photo through the actual public media controls",
  { skip: !process.env.BACKEND_ADMIN_PASSWORD_FILE },
  async () => {
    const { page, errors } = await open();
    try {
      await page.goto(BASE + "/admin/");
      await page.fill(
        "#email",
        process.env.BACKEND_ADMIN_EMAIL || "preview@example.test",
      );
      await page.fill(
        "#password",
        fs.readFileSync(process.env.BACKEND_ADMIN_PASSWORD_FILE, "utf8").trim(),
      );
      await page.click("#loginForm button[type=submit]");
      await page.waitForSelector("#workspace:visible");
      await page.click("[data-tab=catalog]");
      page.on("dialog", (dialog) => dialog.accept());
      await page.setInputFiles(
        "#mediaFile",
        require("node:path").join(
          __dirname,
          "../behinteck/images/products/prd-001.jpg",
        ),
      );
      await page.click("#uploadMedia");
      await page.waitForFunction(() =>
        document.querySelector("#notice").textContent.includes("uploads/"),
      );
      const path = (await page.locator("#notice").innerText()).match(
        /uploads\/[a-f0-9-]+\.jpg/,
      )[0];
      const image = await page.request.get(BASE + "/images/" + path);
      assert.equal(image.status(), 200);
      assert.ok(image.headers()["content-type"].startsWith("image/jpeg"));
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  },
);
