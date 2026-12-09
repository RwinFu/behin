/* Run with the static site served locally. See docs/engineer-feedback.md. */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { chromium } = require("@playwright/test");
(async () => {
  const sandbox = { window: {} };
  for (const file of ["data", "datasets"])
    vm.runInNewContext(
      fs.readFileSync(
        path.join(__dirname, "../behinteck/js", file + ".js"),
        "utf8",
      ),
      sandbox,
    );
  const products = sandbox.window.BEHINTECK.products;
  const output = path.join(__dirname, "../behinteck/downloads");
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const page = await browser.newPage();
  await page.route(/https:\/\//, (route) => route.abort());
  const base = process.env.BASE_URL || "http://127.0.0.1:8080";
  for (const lang of ["fa", "en"]) {
    await page.goto(base + "/catalog.html");
    await page.evaluate((lang) => localStorage.setItem("bh-lang", lang), lang);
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
