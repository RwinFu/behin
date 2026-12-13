import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";
import { root } from "../src/db.js";
import {
  renderSeo,
  routes,
  routePath,
  sitemap,
  robots,
  siteBase,
} from "../src/seo.js";
const seed = JSON.parse(
  await readFile(root + "backend/seed/public.json", "utf8"),
);
const base = "https://example.test/behin/";

test("SEO emits translated source HTML and unique reciprocal canonical metadata for every published route", async () => {
  const canonicals = new Set<string>();
  for (const route of routes(seed.catalog)) {
    const html = await readFile(
      root + "behinteck/" + route.page + ".html",
      "utf8",
    );
    const result = renderSeo(html, {
      ...route,
      ...seed,
      siteUrl: base,
      localized: true,
    });
    const $ = load(result.html);
    assert.equal(result.missing, false, route.page);
    assert.equal($("html").attr("lang"), route.lang);
    assert.equal($("html").attr("dir"), route.lang === "fa" ? "rtl" : "ltr");
    assert.equal($("link[rel=canonical]").length, 1);
    assert.equal(
      $("link[rel=canonical]").attr("href"),
      new URL(routePath(route.page, route.lang, route.id), base).href,
    );
    assert.ok(!canonicals.has(result.canonical), result.canonical);
    canonicals.add(result.canonical);
    assert.ok($("title").text().includes("BEHINTECH"));
    assert.ok(($("meta[name=description]").attr("content") || "").length > 20);
    assert.equal(
      $('meta[property="og:url"]').attr("content"),
      result.canonical,
    );
    assert.equal($("link[hreflang]").length, 3);
    for (const lang of ["fa", "en"])
      assert.equal(
        $(`link[hreflang=${lang}]`).attr("href"),
        new URL(routePath(route.page, lang as "fa" | "en", route.id), base)
          .href,
      );
    const schema = JSON.parse($('script[type="application/ld+json"]').text());
    assert.ok(schema["@graph"].find((s: any) => s["@type"] === "WebPage"));
    if (route.page === "product") {
      const record = seed.catalog.products.find((r: any) => r.id === route.id);
      assert.ok(
        $("#app")
          .text()
          .includes(route.lang === "fa" ? record.fa : record.name),
      );
      assert.ok($("#app").text().includes(record.std));
      const product = schema["@graph"].find(
        (s: any) => s["@type"] === "Product",
      );
      assert.equal(product.sku, record.id);
      for (const field of [
        "offers",
        "aggregateRating",
        "review",
        "brand",
        "award",
      ])
        assert.equal(product[field], undefined);
    }
    if (route.page === "products")
      assert.equal($("#productGrid a").length, seed.catalog.products.length);
  }
  assert.equal(canonicals.size, 168);
});

test("sitemap has published-only URLs, reciprocal languages and no invented modification dates", () => {
  const $ = load(sitemap(seed.catalog, base), { xml: true });
  assert.equal($("url").length, 168);
  assert.equal($("lastmod").length, 0);
  for (const loc of $("loc")
    .toArray()
    .map((el) => $(el).text())) {
    assert.ok(loc.startsWith(base));
    assert.ok(
      !/admin|api\/|thank-you|compare|datasheet|catalog\.html|company\.html|[?]/.test(
        loc,
      ),
    );
  }
  const catalog = structuredClone(seed.catalog);
  catalog.products.shift();
  assert.ok(!sitemap(catalog, base).includes("/product/PRD-001/"));
  assert.match(
    robots(base),
    /Sitemap: https:\/\/example.test\/behin\/sitemap.xml/,
  );
  assert.match(robots(base), /Disallow: \/behin\/admin\//);
  assert.ok(!robots(base).includes("Disallow: /behin/thank-you"));
});

test("missing records and private/duplicate utility pages do not become search landing pages", async () => {
  for (const page of [
    "product",
    "thank-you",
    "compare",
    "datasheet",
    "catalog",
    "company",
  ]) {
    const result = renderSeo(
      await readFile(root + "behinteck/" + page + ".html", "utf8"),
      { ...seed, page, lang: "en", id: "UNKNOWN", siteUrl: base },
    );
    const $ = load(result.html);
    assert.match($("meta[name=robots]").attr("content")!, /noindex,follow/);
    assert.equal($("link[hreflang]").length, 0);
    assert.equal(result.missing, page === "product");
    if (page === "product")
      assert.equal(
        JSON.parse($('script[type="application/ld+json"]').text())[
          "@graph"
        ].some((s: any) => s["@type"] === "Product"),
        false,
      );
  }
});

test("metadata and JSON-LD escape record text instead of executing markup", async () => {
  const catalog = structuredClone(seed.catalog);
  catalog.products[0].name = 'Alloy </script><script>alert(1)</script> "bar"';
  const result = renderSeo(
    await readFile(root + "behinteck/product.html", "utf8"),
    {
      catalog,
      content: seed.content,
      page: "product",
      lang: "en",
      siteUrl: base,
    },
  );
  const $ = load(result.html);
  assert.equal(
    $("script")
      .toArray()
      .some((el) => $(el).text() === "alert(1)"),
    false,
  );
  assert.doesNotThrow(() =>
    JSON.parse($('script[type="application/ld+json"]').text()),
  );
  assert.equal($("#app script").length, 0);
  for (const url of [
    "javascript:alert(1)",
    "https://example.test/?token=x",
    "https://name:pass@example.test/",
  ])
    assert.throws(() => siteBase(url));
});
