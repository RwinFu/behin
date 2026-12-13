/* Crawlable language URLs; legacy query URLs remain usable. No tracking. */
(function () {
  "use strict";
  var html = document.documentElement;
  function config() {
    var node = document.getElementById("seo-config");
    try {
      return node ? JSON.parse(node.textContent) : null;
    } catch (_) {
      return null;
    }
  }
  function pathFor(page, language, id) {
    var root = html.dataset.seoRoot || new URL(".", location.href).pathname;
    var name = page.replace(/\.html$/, "");
    var record = /^(product|grade|standard|industry)$/.test(name) && id;
    return (
      root +
      language +
      "/" +
      (record
        ? name + "/" + encodeURIComponent(id) + "/"
        : name === "index"
          ? ""
          : name + ".html")
    );
  }
  window.BEHINTECH_SEO = {
    languageUrl: function (language) {
      var c = config();
      if (c) {
        var url = new URL(
          pathFor(
            c.page + ".html",
            language,
            new URLSearchParams(location.search).get("id") || c.record,
          ),
          location.origin,
        );
        var query = new URLSearchParams(location.search);
        query.delete("id");
        query.delete("lang");
        url.search = query.toString();
        url.hash = location.hash;
        return url.pathname + url.search + url.hash;
      }
      var current = new URL(location.href);
      current.searchParams.set("lang", language);
      return current.pathname + current.search + current.hash;
    },
  };
  function rewriteLink(a, c, language) {
    var value = a.getAttribute("href");
    if (!value || a.hasAttribute("download") || a.id === "langToggle") return;
    if (value[0] === "#") {
      a.setAttribute("href", location.pathname + location.search + value);
      return;
    }
    if (!c.localized) return;
    var url;
    try {
      url = new URL(value, document.baseURI);
    } catch (_) {
      return;
    }
    if (url.origin !== location.origin || !url.pathname.startsWith(c.root))
      return;
    var relative = url.pathname.slice(c.root.length);
    if (!/^[a-z-]+\.html$/.test(relative)) return;
    var id = url.searchParams.get("id");
    url.pathname = pathFor(relative, language, id);
    if (/^(product|grade|standard|industry)\.html$/.test(relative))
      url.searchParams.delete("id");
    url.searchParams.delete("lang");
    var next = url.pathname + url.search + url.hash;
    if (next !== value) a.setAttribute("href", next);
  }
  document.addEventListener("DOMContentLoaded", function () {
    var c = config();
    if (!c) return;
    var language = window.BEHINTECK_I18N
      ? window.BEHINTECK_I18N.lang()
      : html.lang;
    var meta = c.meta[language] || c.meta.fa;
    var collection = {
      product: "products",
      grade: "grades",
      industry: "industries",
      standard: "standards",
    }[c.page];
    var requested = new URLSearchParams(location.search).get("id") || c.record;
    var record =
      collection &&
      window.BEHINTECK &&
      window.BEHINTECK[collection].find(function (r) {
        return r.id === requested;
      });
    if (record && requested !== c.record) {
      var fa = language === "fa";
      var title =
        c.page === "product"
          ? fa
            ? record.fa
            : record.name
          : c.page === "grade"
            ? (fa ? record.fa : record.code) + " — " + record.designation
            : c.page === "standard"
              ? record.code + " — " + record.title
              : fa
                ? record.fa
                : record.name;
      var description =
        c.page === "product"
          ? (fa ? record.desc_fa : record.desc_en) +
            " " +
            record.dims +
            ". " +
            record.std +
            "."
          : c.page === "grade"
            ? record.code +
              ", " +
              record.uns +
              ". " +
              (fa ? record.apps_fa : record.apps_en)
            : c.page === "standard"
              ? record.scope + ". " + record.edition + "."
              : fa
                ? record.desc_fa
                : record.desc_en;
      meta = {
        title: title + " | BEHINTECH",
        description: description.slice(0, 230),
        canonical: new URL(
          pathFor(c.page + ".html", language, requested),
          c.meta.fa.canonical,
        ).href,
      };
      document.querySelectorAll("link[hreflang]").forEach(function (a) {
        a.href = new URL(
          pathFor(
            c.page + ".html",
            a.hreflang === "en" ? "en" : "fa",
            requested,
          ),
          meta.canonical,
        ).href;
      });
      var schema = document.querySelector('script[type="application/ld+json"]');
      if (schema) {
        var data = JSON.parse(schema.textContent);
        data["@graph"] = data["@graph"].filter(function (item) {
          return item["@type"] !== "Product";
        });
        data["@graph"].forEach(function (item) {
          if (item["@type"] === "WebPage") {
            item["@id"] = meta.canonical + "#webpage";
            item.url = meta.canonical;
            item.name = meta.title;
            item.description = meta.description;
          }
          if (item["@type"] === "BreadcrumbList") {
            var last = item.itemListElement[item.itemListElement.length - 1];
            last.item = meta.canonical;
            last.name = title;
          }
        });
        schema.textContent = JSON.stringify(data);
      }
    }
    if (record && c.page === "product") {
      var image = new URL("images/" + record.img, document.baseURI).href;
      ['meta[property="og:image"]', 'meta[name="twitter:image"]'].forEach(
        function (selector) {
          var el = document.querySelector(selector);
          if (el) el.content = image;
        },
      );
    }
    // On legacy URLs the stored language can differ from the initial HTML language.
    document.title = meta.title;
    [
      ["meta[name=description]", "content", meta.description],
      ["link[rel=canonical]", "href", meta.canonical],
      ['meta[property="og:title"]', "content", meta.title],
      ['meta[property="og:description"]', "content", meta.description],
      ['meta[property="og:url"]', "content", meta.canonical],
      ['meta[name="twitter:title"]', "content", meta.title],
      ['meta[name="twitter:description"]', "content", meta.description],
    ].forEach(function (item) {
      var el = document.querySelector(item[0]);
      if (el) el.setAttribute(item[1], item[2]);
    });
    function scan(node) {
      if (node.nodeType !== 1) return;
      if (node.matches("a[href]")) rewriteLink(node, c, language);
      node.querySelectorAll("a[href]").forEach(function (a) {
        rewriteLink(a, c, language);
      });
    }
    scan(document.body);
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === "attributes") scan(r.target);
        else r.addedNodes.forEach(scan);
      });
    }).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
    });
    // Invalid legacy IDs must not become indexable soft-404 pages on static hosting.
    if (
      collection &&
      requested &&
      window.BEHINTECK &&
      !window.BEHINTECK[collection].some(function (r) {
        return r.id === requested;
      })
    ) {
      var robots = document.querySelector("meta[name=robots]");
      if (robots) robots.content = "noindex,follow";
      document.title =
        (language === "fa" ? "صفحه یافت نشد" : "Page not found") +
        " | BEHINTECH";
      var schema = document.querySelector('script[type="application/ld+json"]');
      if (schema) schema.remove();
    }
  });
})();
