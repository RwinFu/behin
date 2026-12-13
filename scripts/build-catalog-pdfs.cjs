/* Run with the static site served locally. See docs/engineer-feedback.md. */
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("@playwright/test");
(async () => {
  const output =
    process.env.PDF_OUTPUT_DIR ||
    path.join(__dirname, "../behinteck/downloads");
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const page = await browser.newPage();
  const base = process.env.BASE_URL || "http://127.0.0.1:8080";
  await page.route(/https?:\/\//, (route) =>
    new URL(route.request().url()).origin === new URL(base).origin
      ? route.continue()
      : route.abort(),
  );
  for (const lang of ["fa", "en"]) {
    await page.goto(base + "/catalog.html");
    await page.evaluate((lang) => localStorage.setItem("bh-lang", lang), lang);
    const products = await page.evaluate(() =>
      window.BEHINTECK.products.map((p) => ({ id: p.id })),
    );
    if (!products.length) throw new Error("The served catalog has no products");
    for (const p of [...products, null]) {
      const url = p
        ? "/datasheet.html?id=" + encodeURIComponent(p.id)
        : "/catalog.html";
      await page.goto(base + url);
      await page.waitForFunction(
        () => document.querySelectorAll(".sheet-page").length > 0,
      );
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.querySelectorAll("#documentApp img")).map((im) =>
            im.decode(),
          ),
        );
      });
      const filename =
        (p ? p.id : "BEHINTECH-Catalog") +
        (lang === "en" ? "-en" : "") +
        ".pdf";
      await page.pdf({
        path: path.join(output, filename),
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
        tagged: true,
      });
      // Retain previously shared catalog URLs, with the corrected branding inside.
      if (!p)
        fs.copyFileSync(
          path.join(output, filename),
          path.join(
            output,
            "BEHINTECK-Catalog" + (lang === "en" ? "-en" : "") + ".pdf",
          ),
        );
      console.log(filename);
    }
  }
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
