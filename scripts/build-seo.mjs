#!/usr/bin/env node
// Production HTML, metadata and crawlable records for static GitHub Pages.
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import {
  pages,
  collections,
  renderSeo,
  routes,
  routePath,
  sitemap,
  robots,
  siteBase,
} from "../backend/dist/seo.js";
import { publicSafe } from "../backend/dist/security.js";
const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const output = path.resolve(
  root,
  process.env.SEO_OUTPUT_DIR || "build/seo-site",
);
// Refuse writes over source, the repository, or arbitrary external directories.
if (
  !output.startsWith(root + path.sep) ||
  output === path.join(root, "behinteck") ||
  !output.startsWith(path.join(root, "build") + path.sep)
)
  throw new Error("SEO_OUTPUT_DIR must be a directory under build/");
const base = siteBase(
  process.env.SITE_URL || "https://rwinfu.github.io/behin/",
);
const context = vm.createContext({ window: {} });
for (const file of ["data", "datasets"])
  vm.runInContext(
    await readFile(path.join(root, "behinteck/js/" + file + ".js"), "utf8"),
    context,
  );
const source = await readFile(path.join(root, "behinteck/js/site.js"), "utf8");
const start = source.indexOf("  var T = ") + 10,
  end = source.indexOf("\n\n  function t(", start);
if (start < 10 || end < 0)
  throw new Error("Public translation markers missing");
const catalog = publicSafe(context.window.BEHINTECK),
  content = publicSafe(
    JSON.parse(source.slice(start, end).trim().replace(/;$/, "")),
  );
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(root, "behinteck"), output, { recursive: true });
const templates = Object.fromEntries(
  await Promise.all(
    pages.map(async (page) => [
      page,
      await readFile(path.join(root, "behinteck", page + ".html"), "utf8"),
    ]),
  ),
);
async function emit(relative, page, lang, id, localized) {
  const result = renderSeo(templates[page], {
    page,
    lang,
    id,
    localized,
    catalog,
    content,
    siteUrl: base,
  });
  const destination = path.join(output, relative);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, result.html);
}
// Original URLs remain backwards-compatible, with canonicals pointing to stable language URLs.
for (const page of pages)
  await emit(page + ".html", page, "fa", undefined, false);
for (const lang of ["fa", "en"])
  for (const page of pages)
    await emit(lang + "/" + page + ".html", page, lang, undefined, true);
for (const r of routes(catalog)) {
  const route = routePath(r.page, r.lang, r.id);
  await emit(
    route.endsWith("/") ? route + "index.html" : route,
    r.page,
    r.lang,
    r.id,
    true,
  );
}
await writeFile(path.join(output, "sitemap.xml"), sitemap(catalog, base));
await writeFile(path.join(output, "robots.txt"), robots(base));
await writeFile(path.join(output, ".nojekyll"), "");
await writeFile(
  path.join(output, "404.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Page not found | BEHINTECH</title></head><body><main><h1>404 — Page not found / صفحه یافت نشد</h1><p><a href="${new URL("fa/", base).pathname}">خانه</a> · <a href="${new URL("en/", base).pathname}">Home</a></p></main></body></html>`,
);
console.log(
  `SEO build complete: ${routes(catalog).length} indexable URLs, fa/en HTML and legacy entry points in ${path.relative(root, output)}. Site: ${base}`,
);
