/* Reference-inspired product range. No certification or dimensional scope inferred. */
(function () {
  "use strict";
  var D = window.BEHINTECK,
    I = window.BEHINTECK_I18N,
    t = I.t;
  var fa = I.lang() === "fa",
    families = D.families;
  var grid = document.getElementById("productGrid");
  var category = document.getElementById("fCat"),
    grade = document.getElementById("fGrade");
  var search = document.getElementById("fSearch"),
    filters = document.getElementById("familyFilters");
  var representatives = [
    "PRD-001",
    "PRD-004",
    "PRD-006",
    "PRD-008",
    "PRD-012",
    "TI-FORG-002",
    "TI-FIT-001",
    "TI-MESH-001",
  ];
  var ordered = representatives
    .map(function (id) {
      return D.products.find(function (p) {
        return p.id === id;
      });
    })
    .filter(Boolean)
    .concat(
      D.products
        .filter(function (p) {
          return representatives.indexOf(p.id) < 0;
        })
        .sort(function (a, b) {
          return (
            families.findIndex(function (f) {
              return f.id === a.family;
            }) -
            families.findIndex(function (f) {
              return f.id === b.family;
            })
          );
        }),
    );
  var shortNames = {
    "bar-billet": "Bar & Billet",
    "sheet-plate": "Sheet & Plate",
    tube: "Tube",
    pipe: "Pipe",
    wire: "Wire",
    forging: "Forging & Cast",
    components: "Fittings & Parts",
    specialty: "Specialty",
  };
  search.setAttribute("aria-label", t("search"));
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function familyOf(p) {
    return families.find(function (f) {
      return f.id === p.family;
    });
  }
  function option(value, label) {
    var o = document.createElement("option");
    o.value = value;
    o.textContent = label;
    return o;
  }
  families.forEach(function (f) {
    category.appendChild(option(f.name, fa ? f.fa : f.name));
  });
  D.grades.forEach(function (g) {
    grade.appendChild(option(g.id, fa ? g.fa : g.code));
  });
  filters.setAttribute(
    "aria-label",
    fa ? "فیلتر خانواده محصول" : "Filter product family",
  );
  [{ name: "all", fa: "همه محصولات", label: "All products" }]
    .concat(families)
    .forEach(function (f) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "family-pill";
      b.dataset.family = f.name;
      b.textContent = fa ? f.fa : f.label || shortNames[f.id] || f.name;
      b.setAttribute("aria-controls", "productGrid");
      b.addEventListener("click", function () {
        category.value = f.name;
        render();
      });
      filters.appendChild(b);
    });
  // Existing four-form bookmarks remain useful after the more precise taxonomy.
  var initial = new URLSearchParams(location.search).get("category");
  if (
    initial &&
    !families.some(function (f) {
      return f.name === initial;
    })
  ) {
    var legacy = D.products.find(function (p) {
      return p.legacy_cat === initial;
    });
    if (legacy)
      category.appendChild(
        option(
          initial,
          fa
            ? {
                "Bar / Billet": "میلگرد و شمش — دسته‌بندی قبلی",
                "Sheet / Plate": "ورق و صفحه — دسته‌بندی قبلی",
                "Pipe / Tube": "لوله و اتصالات — دسته‌بندی قبلی",
                "Special Forms": "فرم‌های ویژه — دسته‌بندی قبلی",
              }[initial]
            : initial,
        ),
      );
  }
  if (
    Array.from(category.options).some(function (o) {
      return o.value === initial;
    })
  )
    category.value = initial;
  var text = {
    diameter: ["قطر", "Diameter"],
    length: ["طول", "Length"],
    section: ["مقطع", "Section"],
    thickness: ["ضخامت", "Thickness"],
    size: ["ابعاد", "Size"],
    od: ["قطر بیرونی", "Outside diameter"],
    wall: ["ضخامت جداره", "Wall thickness"],
    schedule: ["رده", "Schedule"],
    drawing: ["نقشه", "Drawing"],
    supply: ["شرایط عرضه", "Supply"],
    specification: ["مشخصات", "Specification"],
    width: ["عرض", "Width"],
    condition: ["وضعیت", "Condition"],
    form: ["فرم عرضه", "Supply form"],
    lot: ["بچ / ذوب", "Lot / heat"],
    tolerance: ["تلرانس", "Tolerance"],
    quantity: ["تعداد / مقدار", "Quantity"],
    grade: ["گرید / ترکیب", "Grade / composition"],
  };
  // Only dimensions already stated in the catalog; never use ranges from a sample UI.
  var numeric = {
    "PRD-001": [
      ["diameter", "3–300 mm"],
      ["length", "3–6 m"],
    ],
    "PRD-002": [["section", "10–200 mm"]],
    "PRD-003": [
      ["thickness", "3–100 mm"],
      ["length", "≤ 6 m"],
    ],
    "PRD-004": [
      ["thickness", "0.3–8 mm"],
      ["size", "1000 × 2000 mm"],
    ],
    "PRD-005": [["thickness", "6–100 mm"]],
    "PRD-006": [
      ["od", "4–60 mm"],
      ["wall", "0.5–10 mm"],
    ],
    "PRD-007": [["od", "10–100 mm"]],
    "PRD-008": [
      ["size", "DN 1/2″–24″"],
      ["schedule", "10S–80S"],
    ],
    "PRD-009": [["size", "DN 2″–60″"]],
    "PRD-010": [["supply", fa ? "ساخت طبق سفارش" : "Made to order"]],
    "PRD-011": [["drawing", fa ? "طبق نقشه مشتری" : "Customer drawing"]],
    "PRD-012": [["diameter", "0.5–6 mm"]],
    "PRD-013": [["specification", "DIN 912 / DIN 933"]],
  };
  var fields = {
    "bar-billet": ["section", "length", "condition"],
    "sheet-plate": ["thickness", "width", "length"],
    tube: ["od", "wall", "length"],
    pipe: ["size", "wall", "length"],
    wire: ["diameter", "form", "lot"],
    forging: ["drawing", "size", "condition"],
    components: ["drawing", "tolerance", "quantity"],
    specialty: ["specification", "grade", "quantity"],
  };
  function specs(p) {
    var rows =
      numeric[p.id] ||
      fields[p.family].map(function (key) {
        return [key, fa ? "طبق استعلام" : "To RFQ"];
      });
    return (
      '<dl class="range-specs">' +
      rows
        .map(function (row) {
          return (
            "<div><dt>" +
            esc(text[row[0]][fa ? 0 : 1]) +
            "</dt><dd><bdi>" +
            esc(row[1]) +
            "</bdi></dd></div>"
          );
        })
        .join("") +
      "</dl>"
    );
  }
  function card(p, index) {
    var f = familyOf(p),
      name = fa ? p.fa : p.name;
    var grades = p.grades
      .map(function (id) {
        return D.grades.find(function (g) {
          return g.id === id;
        });
      })
      .filter(Boolean);
    return (
      '<article class="card range-card" data-family="' +
      esc(p.family) +
      '">' +
      '<div class="card-media"><img src="images/' +
      esc(p.img) +
      '" alt="' +
      esc(name) +
      '" loading="lazy" decoding="async" width="900" height="672">' +
      '<span class="range-number" aria-hidden="true">' +
      String(index + 1).padStart(2, "0") +
      '</span><span class="card-badge">' +
      esc(f.tag) +
      "</span></div>" +
      '<div class="card-body"><h2 class="card-title"><a href="product.html?id=' +
      encodeURIComponent(p.id) +
      '">' +
      esc(name) +
      "</a></h2>" +
      '<p class="range-subtitle">' +
      esc(fa ? p.form_fa || f.fa : p.form || f.name) +
      " <span>· " +
      esc(p.id) +
      "</span></p>" +
      specs(p) +
      '<div class="range-standards" aria-label="' +
      esc(t("standard")) +
      '"><span>' +
      esc(p.std) +
      "</span></div>" +
      (grades.length
        ? '<p class="range-grades">' +
          esc(t("grade")) +
          ": " +
          grades
            .slice(0, 4)
            .map(function (g) {
              return "<bdi>" + esc(fa ? g.fa : g.code) + "</bdi>";
            })
            .join(" · ") +
          (grades.length > 4 ? " +" : "") +
          "</p>"
        : "") +
      '<p class="range-note">' +
      (fa
        ? "مشخصات و مدارک طبق سفارش تأیید می‌شوند."
        : "Specifications and documents confirmed per order.") +
      "</p></div>" +
      '<div class="range-footer"><a href="datasheet.html?id=' +
      encodeURIComponent(p.id) +
      '">' +
      esc(t("toolSheet")) +
      '</a><a href="product.html?id=' +
      encodeURIComponent(p.id) +
      '">' +
      esc(t("viewDetail")) +
      ' <span aria-hidden="true">↗</span></a></div></article>'
    );
  }
  function render() {
    var q = search.value.trim().toLowerCase(),
      c = category.value,
      g = grade.value;
    var list = D.products.filter(function (p) {
      return (
        (!q ||
          [p.name, p.fa, p.desc_en, p.desc_fa, p.id, p.std, p.cat, p.cat_fa]
            .join(" ")
            .toLowerCase()
            .includes(q)) &&
        (c === "all" || p.cat === c || p.legacy_cat === c) &&
        (g === "all" || p.grades.includes(g))
      );
    });
    list.sort(function (a, b) {
      return ordered.indexOf(a) - ordered.indexOf(b);
    });
    grid.innerHTML = list
      .map(function (p) {
        return card(p, ordered.indexOf(p));
      })
      .join("");
    filters.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.family === c));
    });
    document.getElementById("resultCount").textContent =
      t("resultsPrefix") +
      list.length +
      " / " +
      D.products.length +
      t("resultsSuffix");
    document.getElementById("noResults").style.display = list.length
      ? "none"
      : "block";
    grid.style.display = list.length ? "grid" : "none";
  }
  [search, category, grade].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });
  var reset = document.createElement("button");
  reset.type = "button";
  reset.id = "resetFilters";
  reset.className = "btn btn-outline btn-sm";
  reset.textContent = fa ? "بازنشانی فیلترها" : "Reset filters";
  reset.addEventListener("click", function () {
    search.value = "";
    category.value = "all";
    grade.value = "all";
    render();
    search.focus();
  });
  document.getElementById("noResults").appendChild(reset);
  render();
  var S = window.BEHINTECK_SECTIONS;
  if (S) {
    document.querySelector(".page-head").insertAdjacentHTML(
      "afterend",
      S.nav([
        [
          "range-products",
          S.label("محصولات و دسته‌ها", "Products and families"),
        ],
        ["range-matrix", S.label("جدول مشخصات", "Specification matrix")],
        ["range-downloads", S.label("دانلودها", "Downloads")],
      ]),
    );
    document
      .getElementById("range-products")
      .insertAdjacentHTML(
        "afterend",
        '<section class="detail-section" id="range-matrix"><div class="wrap">' +
          S.heading(
            "02",
            S.label(
              "جدول مشخصات — تمام محصولات",
              "Specification matrix — full product list",
            ),
          ) +
          S.matrix() +
          '</div></section><section class="detail-section" id="range-downloads"><div class="wrap">' +
          S.heading("03", S.label("دانلود مدارک", "Download documents")) +
          S.downloads() +
          "</div></section>",
      );
    S.trackNav();
  }
})();
