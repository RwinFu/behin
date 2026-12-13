import { load } from "cheerio";

export type Language = "fa" | "en";
export const pages = [
  "index",
  "about",
  "calculator",
  "careers",
  "catalog",
  "company",
  "compare",
  "contact",
  "datasheet",
  "disclaimer",
  "grade",
  "grades-standards",
  "grades",
  "industries",
  "industry",
  "manufacturing",
  "material-titanium",
  "materials",
  "privacy",
  "product",
  "products",
  "quality",
  "rfq",
  "sitemap",
  "standard",
  "standards",
  "terms",
  "thank-you",
];
export const collections: Record<string, string> = {
  product: "products",
  grade: "grades",
  standard: "standards",
  industry: "industries",
};
const defaults: Record<string, string> = {
  product: "PRD-001",
  grade: "GRD-005",
  standard: "STD-001",
  industry: "IND-006",
};
const excluded = new Set([
  "compare",
  "thank-you",
  "datasheet",
  "catalog",
  "company",
]);
const copy: Record<string, [string, string, string, string]> = {
  index: [
    "تیتانیوم و آلیاژهای خاص",
    "Titanium & Specialty Alloys",
    "کاتالوگ تیتانیوم و آلیاژهای خاص؛ بررسی اشکال عرضه، گریدهای مرجع، استانداردها و مشخصات فنی برای انتخاب آلیاژ و استعلام تأمین.",
    "Explore titanium and specialty alloys, supply forms, reference grades and technical standards. Compare products and submit a sourcing enquiry.",
  ],
  products: [
    "محصولات و اشکال عرضه تیتانیوم",
    "Titanium Products & Supply Forms",
    "میلگرد، ورق، لوله، سیم و قطعات تیتانیوم را با گرید و استاندارد مرجع بررسی و مقایسه کنید؛ مشخصات نهایی طبق سفارش تأیید می‌شوند.",
    "Browse titanium bar, sheet, plate, tube, wire and components. Filter by supply form or reference grade and review order-specific specifications.",
  ],
  grades: [
    "گریدهای تیتانیوم و خواص مرجع",
    "Titanium Grades & Reference Properties",
    "مقایسه گریدهای تیتانیوم، ترکیب شیمیایی، چگالی و خواص مکانیکی مرجع؛ انتخاب نهایی نیازمند بررسی الزامات کاربرد است.",
    "Compare titanium grades, composition, density and reference mechanical properties. Verify final grade selection against application requirements.",
  ],
  standards: [
    "استانداردهای مرجع آلیاژ و تیتانیوم",
    "Titanium & Alloy Reference Standards",
    "دامنه کاربرد و ویرایش استانداردهای مرجع تیتانیوم و ارتباط آن‌ها با محصولات را بررسی کنید؛ متن استاندارد جایگزین نمی‌شود.",
    "Review reference titanium specifications, their scope, editions and related products. Summaries do not replace the licensed standard text.",
  ],
  "grades-standards": [
    "راهنمای گریدها و استانداردهای آلیاژ",
    "Alloy Grades & Standards Guide",
    "دسترسی به گریدهای مرجع، خواص و استانداردهای مرتبط برای بررسی مشخصات و آماده‌سازی استعلام آلیاژ.",
    "Find reference alloy grades, properties and related specifications to support material selection and a clearly defined sourcing enquiry.",
  ],
  calculator: [
    "ماشین‌حساب سه‌بعدی وزن تیتانیوم و آلیاژ",
    "3D Titanium & Alloy Weight Calculator",
    "وزن تقریبی میلگرد، ورق و لوله را با چگالی آلیاژ و ابعاد محاسبه کنید؛ نمایش سه‌بعدی و خروجی وزن برای بررسی اولیه سفارش.",
    "Estimate bar, sheet and tube weight from alloy density and dimensions with a live 3D preview. Calculations support preliminary order planning.",
  ],
  about: [
    "درباره BEHINTECH و توانمندی‌ها",
    "About BEHINTECH & Our Capabilities",
    "با رویکرد BEHINTECH در اطلاعات فنی آلیاژ، بررسی مشخصات سفارش و هماهنگی تأمین تیتانیوم و آلیاژهای خاص آشنا شوید.",
    "Learn about BEHINTECH's approach to alloy information, order specification review and coordination of titanium and specialty alloy sourcing.",
  ],
  materials: [
    "خانواده‌های آلیاژ و مشخصات مرجع",
    "Alloy Families & Material Reference",
    "تیتانیوم، آلومینیوم، نیکل، مس و فولاد زنگ‌نزن؛ آشنایی با خانواده‌های آلیاژ و مسیر بررسی محصول و گرید مناسب.",
    "Explore titanium, aluminium, nickel, copper and stainless steel families, then review relevant supply forms, products and reference grades.",
  ],
  "material-titanium": [
    "آلیاژ تیتانیوم؛ گریدها و اشکال عرضه",
    "Titanium Alloys, Grades & Supply Forms",
    "راهنمای تیتانیوم و آلیاژهای آن، گریدهای مرجع و اشکال عرضه برای بررسی نیاز ساخت قطعات و تجهیزات عمومی.",
    "Explore titanium and its alloys, reference grades and available supply forms for general component manufacturing and equipment enquiries.",
  ],
  industries: [
    "کاربردهای آلیاژ در قطعات و تجهیزات",
    "Alloy Applications & Industries",
    "کاربردهای مرجع آلیاژ در تجهیزات پزشکی و آزمایشگاهی، آب و ساخت قطعات عمومی؛ تناسب هر کاربرد باید مستقل تأیید شود.",
    "Explore reference alloy applications in medical and laboratory equipment, water systems and general components. Suitability requires independent verification.",
  ],
  manufacturing: [
    "فرآیند تولید و بررسی سفارش آلیاژ",
    "Alloy Manufacturing & Order Review",
    "مروری بر فرآیندهای ساخت و بررسی مشخصات آلیاژ، فرم عرضه و الزامات سفارش پیش از تأمین قطعات و تجهیزات.",
    "Review alloy manufacturing processes, supply forms and order specifications before sourcing components and equipment.",
  ],
  quality: [
    "مستندات کیفیت و بررسی مشخصات آلیاژ",
    "Alloy Quality Documentation & Verification",
    "آشنایی با بررسی مشخصات فنی و مدارک سفارش، گواهی مواد و بازرسی موردنیاز؛ مستندات هر سفارش باید جداگانه تأیید شوند.",
    "Understand order-specific technical documentation, material certificates and inspection requirements. Documentation must be verified for each order.",
  ],
  contact: [
    "تماس با BEHINTECH",
    "Contact BEHINTECH",
    "برای پرسش درباره مشخصات فنی، انتخاب آلیاژ و هماهنگی استعلام با BEHINTECH تماس بگیرید یا پیام خود را ثبت کنید.",
    "Contact BEHINTECH with questions about alloy specifications, product selection or sourcing enquiries using the contact form.",
  ],
  rfq: [
    "درخواست استعلام تأمین آلیاژ",
    "Request an Alloy Sourcing Quote",
    "نیاز آلیاژ، گرید، مقدار و مدارک فنی سفارش خود را برای بررسی و استعلام تأمین ثبت کنید؛ پیوست‌ها خصوصی نگهداری می‌شوند.",
    "Submit alloy, grade, quantity and technical requirements for a sourcing review. Enquiry attachments are stored privately.",
  ],
  careers: [
    "فرصت‌های همکاری با BEHINTECH",
    "Work with BEHINTECH",
    "اطلاعات همکاری با BEHINTECH و راه ارتباط برای معرفی تجربه و تخصص مرتبط با آلیاژ و توسعه پلتفرم.",
    "Learn about working with BEHINTECH and how to introduce relevant experience in alloys, sourcing or platform development.",
  ],
  privacy: [
    "حریم خصوصی و نگهداری داده",
    "Privacy & Data Handling",
    "نحوه ثبت اطلاعات فرم‌ها، پیوست‌های خصوصی و درخواست خبرنامه و مسئولیت‌های مرتبط با نگهداری و حذف داده را بخوانید.",
    "Read how form submissions, private attachments and newsletter requests are recorded, with information about data handling and deletion.",
  ],
  terms: [
    "شرایط استفاده از وب‌سایت",
    "Website Terms of Use",
    "شرایط استفاده از کاتالوگ، اطلاعات مرجع و ابزارهای BEHINTECH و محدودیت‌های بررسی فنی و استعلام سفارش.",
    "Read the terms for using BEHINTECH's catalog, reference information and tools, including technical review and sourcing enquiry limitations.",
  ],
  disclaimer: [
    "محدودیت اطلاعات فنی و مسئولیت",
    "Technical Information Disclaimer",
    "محدودیت داده‌های مرجع، محاسبات وزن و مشخصات کاتالوگ؛ اطلاعات سایت جایگزین بررسی فنی و تأیید کاربرد یا انطباق نیست.",
    "Understand the limits of reference data, weight estimates and catalog specifications. Site information does not replace technical or conformity verification.",
  ],
  sitemap: [
    "نقشه سایت BEHINTECH",
    "BEHINTECH Sitemap",
    "دسترسی به محصولات، گریدها، استانداردها، ماشین‌حساب وزن و بخش‌های اطلاعاتی و ارتباطی سایت BEHINTECH.",
    "Navigate BEHINTECH products, reference grades, standards, the weight calculator and company information pages.",
  ],
};
export function siteBase(value: string) {
  const url = new URL(value);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw new Error(
      "SITE_URL must be an absolute HTTP(S) site base without credentials, query or fragment",
    );
  url.pathname = url.pathname.replace(/\/*$/, "/");
  return url.href;
}
export function routePath(page: string, lang: Language, id?: string) {
  if (collections[page] && id)
    return `${lang}/${page}/${encodeURIComponent(id)}/`;
  return `${lang}/${page === "index" ? "" : page + ".html"}`;
}
export function recordFor(catalog: any, page: string, id?: string) {
  return (catalog[collections[page]] || []).find(
    (r: any) => r.id === (id || defaults[page]),
  );
}
export function routes(catalog: any) {
  const result: { page: string; id?: string; lang: Language }[] = [];
  for (const lang of ["fa", "en"] as Language[]) {
    for (const page of pages.filter((p) => !collections[p] && !excluded.has(p)))
      result.push({ page, lang });
    for (const [page, collection] of Object.entries(collections))
      for (const r of catalog[collection] || [])
        result.push({ page, lang, id: r.id });
  }
  return result;
}
const esc = (v: unknown) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
const text = (v: unknown) =>
  load("<div>" + String(v ?? "") + "</div>")("div")
    .first()
    .text()
    .replace(/\s+/g, " ")
    .trim();
const json = (v: unknown) =>
  JSON.stringify(v)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
export interface SeoInput {
  page: string;
  lang: Language;
  id?: string;
  catalog: any;
  content: any;
  siteUrl: string;
  localized?: boolean;
}
export function renderSeo(template: string, input: SeoInput) {
  const { page, lang, catalog, content } = input;
  const base = siteBase(input.siteUrl),
    fa = lang === "fa",
    $ = load(template);
  const record = collections[page]
    ? recordFor(catalog, page, input.id)
    : undefined;
  const missing = !!collections[page] && !record;
  const id = record?.id;
  const canonicalPage = page === "company" ? "about" : page;
  const urlFor = (language: Language) =>
    new URL(routePath(canonicalPage, language, id), base).href;
  const dictionary = content[lang] || {};
  $("[data-i18n]").each((_, el) => {
    const key = $(el).attr("data-i18n")!;
    if (typeof dictionary[key] === "string") $(el).text(dictionary[key]);
  });
  $("[data-i18n-html]").each((_, el) => {
    const key = $(el).attr("data-i18n-html")!;
    if (typeof dictionary[key] === "string") $(el).html(dictionary[key]);
  });
  $("[data-i18n-ph]").each((_, el) => {
    const value = dictionary[$(el).attr("data-i18n-ph")!];
    if (typeof value === "string") $(el).attr("placeholder", value);
  });
  const titleKey = $("title").attr("data-i18n-title");
  const descriptionKey = $('meta[name="description"]').attr(
    "data-i18n-content",
  );
  function metadata(language: Language) {
    const f = language === "fa",
      r = record;
    let title =
      (titleKey && content[language]?.[titleKey]) ||
      copy[page]?.[f ? 0 : 1] ||
      text(
        content[language]?.[$("title").attr("data-i18n-title") || ""] ||
          $("title").text(),
      ).replace(/\s*[|—].*$/, "");
    let description =
      (descriptionKey &&
        !/Title$/.test(descriptionKey) &&
        content[language]?.[descriptionKey]) ||
      copy[page]?.[f ? 2 : 3] ||
      (f
        ? "اطلاعات مرجع، ابزارها و مسیرهای بررسی سفارش در BEHINTECH."
        : "Reference information, practical tools and order review at BEHINTECH.");
    if (r) {
      title =
        page === "product"
          ? f
            ? r.fa
            : r.name
          : page === "grade"
            ? `${f ? r.fa : r.code} — ${r.designation}`
            : page === "standard"
              ? `${r.code} — ${r.title}`
              : f
                ? r.fa
                : r.name;
      description =
        page === "product"
          ? `${f ? r.desc_fa : r.desc_en} ${r.dims}. ${r.std}.`
          : page === "grade"
            ? `${r.code}, ${r.uns}. ${f ? r.apps_fa : r.apps_en}`
            : page === "standard"
              ? `${r.scope}. ${r.edition}. ${f ? "خلاصه مرجع؛ ویرایش و الزامات سفارش را تأیید کنید." : "Reference summary; verify the edition and order requirements."}`
              : f
                ? r.desc_fa || r.fa
                : r.desc_en ||
                  [r.name, r.forms, r.factors, r.caution]
                    .filter(Boolean)
                    .join(". ");
    }
    if (missing) {
      title = f ? "صفحه یافت نشد" : "Page not found";
      description = f
        ? "این رکورد در کاتالوگ منتشرشده وجود ندارد."
        : "This record is not in the published catalog.";
    }
    return {
      title:
        text(title) + (text(title).includes("BEHINTECH") ? "" : " | BEHINTECH"),
      description: text(description).slice(0, 230),
      canonical: urlFor(language),
    };
  }
  const meta = metadata(lang),
    noindex = missing || excluded.has(page);
  const image = new URL(
    "images/" +
      (record && page === "product" ? record.img : "hero-titanium-studio.jpg"),
    base,
  ).href;
  $("html").attr({
    lang,
    dir: fa ? "rtl" : "ltr",
    "data-seo-root": new URL(base).pathname,
    "data-seo-page": page + ".html",
    "data-seo-record": id || "",
  });
  if (input.localized) $("html").attr("data-seo-lang", lang);
  $(
    'head base, head link[rel="canonical"], head link[hreflang], head meta[name="description"], head meta[name="robots"], head meta[property^="og:"], head meta[name^="twitter:"], head script[type="application/ld+json"]',
  ).remove();
  $("title").text(meta.title).removeAttr("data-i18n-title");
  $("head").prepend(`<base href="${esc(new URL(base).pathname)}">`);
  $("head").append(
    `<meta name="description" content="${esc(meta.description)}"><meta name="robots" content="${noindex ? "noindex,follow" : "index,follow,max-image-preview:large"}"><link rel="canonical" href="${esc(meta.canonical)}">`,
  );
  if (!noindex)
    for (const language of ["fa", "en", "x-default"])
      $("head").append(
        `<link rel="alternate" hreflang="${language}" href="${esc(urlFor(language === "en" ? "en" : "fa"))}">`,
      );
  for (const [property, value] of Object.entries({
    "og:type": "website",
    "og:site_name": "BEHINTECH",
    "og:title": meta.title,
    "og:description": meta.description,
    "og:url": meta.canonical,
    "og:image": image,
    "og:image:alt":
      page === "product" && record
        ? fa
          ? record.fa
          : record.name
        : "BEHINTECH — Titanium & Specialty Alloys",
    "og:locale": fa ? "fa_IR" : "en_US",
    "og:locale:alternate": fa ? "en_US" : "fa_IR",
  }))
    $("head").append(`<meta property="${property}" content="${esc(value)}">`);
  $("head").append(
    `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(meta.title)}"><meta name="twitter:description" content="${esc(meta.description)}"><meta name="twitter:image" content="${esc(image)}">`,
  );
  const home = new URL(routePath("index", lang), base).href;
  const graph: any[] = [
    {
      "@type": "Organization",
      "@id": base + "#organization",
      name: "BEHINTECH",
      url: base,
    },
    {
      "@type": "WebSite",
      "@id": base + "#website",
      name: "BEHINTECH",
      url: base,
      inLanguage: ["fa", "en"],
      publisher: { "@id": base + "#organization" },
    },
    {
      "@type": "WebPage",
      "@id": meta.canonical + "#webpage",
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      inLanguage: lang,
      isPartOf: { "@id": base + "#website" },
    },
  ];
  if (!missing && record && page === "product")
    graph.push({
      "@type": "Product",
      "@id": meta.canonical + "#product",
      name: fa ? record.fa : record.name,
      description: meta.description,
      image: [image],
      sku: record.id,
      category: fa ? record.cat_fa : record.cat,
      url: meta.canonical,
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: fa ? "استاندارد مرجع" : "Reference specification",
          value: record.std,
        },
        {
          "@type": "PropertyValue",
          name: fa ? "مشخصات معمول" : "Typical dimensions",
          value: record.dims,
        },
      ],
    });
  if (!missing && page !== "index")
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: fa ? "خانه" : "Home",
          item: home,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: meta.title.replace(" | BEHINTECH", ""),
          item: meta.canonical,
        },
      ],
    });
  if (page === "products")
    graph.push({
      "@type": "ItemList",
      itemListElement: (catalog.products || []).map((p: any, i: number) => ({
        "@type": "ListItem",
        position: i + 1,
        name: fa ? p.fa : p.name,
        url: new URL(routePath("product", lang, p.id), base).href,
      })),
    });
  $("head").append(
    `<script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": graph })}</script>`,
  );
  $("head").append(
    `<script type="application/json" id="seo-config">${json({ page, record: id || "", root: new URL(base).pathname, localized: !!input.localized, meta: { fa: metadata("fa"), en: metadata("en") } })}</script>`,
  );
  // Semantic server/build-rendered content is visible to all visitors, not hidden crawler text.
  const link = (p: string, label: string, recordId?: string) =>
    `<a href="${esc(new URL(routePath(p, lang, recordId), base).pathname)}">${esc(label)}</a>`;
  const navigation = `<header class="site-header"><nav class="wrap" aria-label="${fa ? "ناوبری اصلی" : "Main navigation"}">${["index", "products", "grades", "standards", "calculator", "contact"].map((p) => link(p, copy[p]?.[fa ? 0 : 1] || p)).join(" · ")} · ${link(page, fa ? "English" : "فارسی", id).replace("/" + lang + "/", "/" + (fa ? "en" : "fa") + "/")}</nav></header>`;
  $("#header-slot").html(navigation);
  if (collections[page]) {
    let body: string;
    if (missing)
      body = `<h1>${esc(meta.title)}</h1><p>${esc(meta.description)}</p>`;
    else {
      const pairs =
        page === "product"
          ? [
              [fa ? "شناسه" : "ID", id],
              [fa ? "مشخصات" : "Dimensions", record.dims],
              [fa ? "استاندارد مرجع" : "Reference standard", record.std],
            ]
          : page === "grade"
            ? [
                ["UNS", record.uns],
                [fa ? "چگالی (g/cm³)" : "Density (g/cm³)", record.density],
                [
                  fa ? "ترکیب مرجع" : "Reference composition",
                  record.composition,
                ],
              ]
            : page === "standard"
              ? [
                  [fa ? "ویرایش" : "Edition", record.edition],
                  [fa ? "دامنه" : "Scope", record.scope],
                ]
              : [];
      body = `<h1>${esc(meta.title.replace(" | BEHINTECH", ""))}</h1><p class="lead">${esc(meta.description)}</p>${page === "product" ? `<img src="images/${esc(record.img)}" alt="${esc(fa ? record.fa : record.name)}" width="480" height="360">` : ""}<dl>${pairs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p>${link("products", copy.products[fa ? 0 : 1])} · ${link("rfq", copy.rfq[fa ? 0 : 1])}</p>`;
    }
    $("#app").html(
      `<section class="section"><div class="wrap">${body}</div></section>`,
    );
  }
  const listKinds: Record<string, string> = {
    products: "product",
    grades: "grade",
    standards: "standard",
    industries: "industry",
  };
  const kind = listKinds[page];
  if (kind) {
    const cards = (catalog[page] || [])
      .map(
        (r: any) =>
          `<article class="card"><div class="card-body"><h2>${link(kind, fa ? r.fa || r.code : r.name || r.code, r.id)}</h2><p>${esc(fa ? r.desc_fa || r.designation || r.scope : r.desc_en || r.designation || r.scope)}</p></div></article>`,
      )
      .join("");
    const selector: Record<string, string> = {
      products: "#productGrid",
      grades: "#gradeGrid",
      standards: "#stdGrid",
      industries: "#indGrid",
    };
    if ($(selector[page]).length) $(selector[page]).html(cards);
  }
  if (input.localized)
    $("a[href]").each((_, el) => {
      const a = $(el),
        href = a.attr("href")!;
      if (a.is("[download]")) return;
      if (href.startsWith("#")) {
        a.attr(
          "href",
          new URL(routePath(page, lang, id), base).pathname + href,
        );
        return;
      }
      let url: URL;
      try {
        url = new URL(href, base);
      } catch {
        return;
      }
      if (
        url.origin !== new URL(base).origin ||
        !url.pathname.startsWith(new URL(base).pathname)
      )
        return;
      const file = url.pathname.slice(new URL(base).pathname.length);
      const name = file.replace(/\.html$/, "");
      if (!pages.includes(name) || !file.endsWith(".html")) return;
      url.pathname = new URL(
        routePath(name, lang, url.searchParams.get("id") || undefined),
        base,
      ).pathname;
      if (collections[name]) url.searchParams.delete("id");
      url.searchParams.delete("lang");
      a.attr("href", url.pathname + url.search + url.hash);
    });
  // Prevent offline/JS-disabled visitors from losing content to animation styles.
  $("head").append(
    "<noscript><style>[data-aos],.reveal{opacity:1!important;transform:none!important;visibility:visible!important}</style></noscript>",
  );
  return { html: $.html(), missing, noindex, canonical: meta.canonical };
}
export function sitemap(catalog: any, siteUrl: string) {
  const base = siteBase(siteUrl);
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    routes(catalog)
      .map(
        (r) =>
          "<url><loc>" +
          esc(new URL(routePath(r.page, r.lang, r.id), base).href) +
          "</loc>" +
          (["fa", "en", "x-default"] as const)
            .map(
              (lang) =>
                `<xhtml:link rel="alternate" hreflang="${lang}" href="${esc(new URL(routePath(r.page, lang === "en" ? "en" : "fa", r.id), base).href)}"/>`,
            )
            .join("") +
          "</url>",
      )
      .join("\n") +
    "\n</urlset>\n"
  );
}
export function robots(siteUrl: string) {
  const base = siteBase(siteUrl);
  // noindex pages stay crawlable so crawlers can actually see their directives.
  return `User-agent: *\nAllow: /\nDisallow: ${new URL(base).pathname}admin/\nDisallow: ${new URL(base).pathname}api/\nSitemap: ${new URL("sitemap.xml", base).href}\n`;
}
