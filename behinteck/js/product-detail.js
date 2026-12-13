/* Ordered product sections: specifications → grade → forms → standards → matrix → downloads. */
(function () {
  "use strict";
  var D = window.BEHINTECK,
    I = window.BEHINTECK_I18N,
    S = window.BEHINTECK_SECTIONS,
    e = S.escape,
    l = S.label;
  var fa = I.lang() === "fa",
    app = document.getElementById("app");
  var id = new URLSearchParams(location.search).get("id") || document.documentElement.dataset.seoRecord || "PRD-001";
  var p = D.products.find(function (p) {
    return p.id === id;
  });
  if (!p) {
    app.innerHTML =
      '<section class="section"><div class="wrap"><h1>' +
      e(I.t("notFound")) +
      '</h1><a href="products.html">' +
      e(I.t("backToList")) +
      "</a></div></section>";
    return;
  }
  document.title = S.name(p) + " | BEHINTECH";
  function row(key, value) {
    return "<div><dt>" + e(key) + "</dt><dd>" + value + "</dd></div>";
  }
  function plainRow(key, value) {
    return row(key, "<bdi>" + e(value) + "</bdi>");
  }
  function section(id, title, index, body, note) {
    return (
      '<section class="detail-section" id="' +
      id +
      '"><div class="wrap">' +
      S.heading(index, title, note) +
      body +
      "</div></section>"
    );
  }
  var sections = [
    ["product-specs", l("مشخصات محصول", "Product details")],
    ["product-grades", l("اطلاعات گرید", "Grade information")],
    ["product-forms", l("اشکال عرضه", "Supply forms")],
    ["product-standards", l("استانداردها", "Standards")],
    ["specification-matrix", l("جدول مشخصات", "Specification matrix")],
    ["product-downloads", l("دانلودها", "Downloads")],
  ];
  var productGrades = p.grades
    .map(function (id) {
      return D.grades.find(function (g) {
        return g.id === id;
      });
    })
    .filter(Boolean);
  var knownStandards = D.standards.filter(function (s) {
    return s.code === p.std;
  });
  var technical =
    '<div class="technical-panel"><div class="technical-copy"><h3>' +
    l("مشخصات فنی", "Technical specifications") +
    '</h3><dl class="section-specs">' +
    plainRow(
      l("فرم عرضه", "Supply form"),
      fa ? p.form_fa || p.cat_fa : p.form || p.cat,
    ) +
    plainRow(
      l("مشخصات معمول / سفارش", "Typical / order specifications"),
      p.dims,
    ) +
    plainRow(l("گرید مرجع", "Reference grades"), S.grades(p)) +
    plainRow(l("استاندارد مرجع", "Reference specification"), p.std) +
    plainRow(
      l("وضعیت تأمین", "Sourcing status"),
      l("طبق استعلام و تأیید فنی", "Subject to RFQ and technical confirmation"),
    ) +
    '</dl><div class="section-actions"><a class="btn btn-primary" href="rfq.html">' +
    l("درخواست استعلام", "Request a quote") +
    '</a><a class="btn btn-outline" href="#product-downloads">' +
    l("دریافت دیتاشیت", "Get datasheet") +
    '</a></div></div><figure class="technical-photo"><img src="images/' +
    e(p.img) +
    '" alt="' +
    e(S.name(p)) +
    '" width="900" height="672" fetchpriority="high" decoding="async"><figcaption>' +
    e(p.id) +
    " · " +
    e(fa ? p.cat_fa : p.cat) +
    '</figcaption></figure></div><p class="section-disclaimer">' +
    e(I.t("toolReference")) +
    "</p>";
  var gradePicker = productGrades.length
    ? '<div class="grade-picker"><label for="detailGrade">' +
      l(
        "انتخاب گرید مرجع این محصول",
        "Select a reference grade for this product",
      ) +
      '</label><select id="detailGrade">' +
      productGrades
        .map(function (g) {
          return (
            '<option value="' +
            e(g.id) +
            '">' +
            e(fa ? g.fa : g.code) +
            " · " +
            e(g.designation) +
            "</option>"
          );
        })
        .join("") +
      "</select></div>"
    : "";
  var forms =
    '<div class="detail-form-grid">' +
    D.families
      .map(function (f) {
        return (
          '<a class="detail-form-card" href="products.html?category=' +
          encodeURIComponent(f.name) +
          '"><img src="images/' +
          e(f.image) +
          '" alt="" width="900" height="672" loading="lazy" decoding="async"><span>' +
          e(fa ? f.fa : f.name) +
          ' <span aria-hidden="true">↗</span></span></a>'
        );
      })
      .join("") +
    "</div>";
  var standards =
    '<div class="reference-panel"><p><strong>' +
    l("مرجع ذکرشده برای این محصول: ", "Stated reference for this product: ") +
    "</strong><bdi>" +
    e(p.std) +
    '</bdi></p><p class="section-disclaimer">' +
    l(
      "دامنه و ویرایش استاندارد در هر سفارش بررسی می‌شود. وجود چند مرجع در سایت به معنی معادل بودن آن‌ها نیست.",
      "Scope and edition must be verified per order. Multiple references on this site do not imply equivalence.",
    ) +
    "</p></div>";
  if (knownStandards.length)
    standards +=
      '<div class="matrix-scroll"><table class="section-table standard-reference-table"><caption>' +
      l("اطلاعات استاندارد مرجع", "Reference standard information") +
      '</caption><thead><tr><th scope="col">' +
      l("استاندارد", "Standard") +
      '</th><th scope="col">' +
      l("عنوان و دامنه ثبت‌شده", "Recorded title and scope") +
      '</th><th scope="col">' +
      l("ویرایش مرجع", "Reference edition") +
      "</th></tr></thead><tbody>" +
      knownStandards
        .map(function (s) {
          return (
            '<tr><th scope="row"><a href="standard.html?id=' +
            encodeURIComponent(s.id) +
            '">' +
            e(s.code) +
            "</a></th><td>" +
            e(s.title) +
            "<p>" +
            e(s.scope) +
            "</p></td><td>" +
            e(s.edition || I.t("toolMissing")) +
            "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table></div>";
  else
    standards +=
      '<p class="section-disclaimer">' +
      l(
        "جزئیات استاندارد یا نقشه و معیار پذیرش باید در استعلام مشخص شود؛ معادل تأییدشده‌ای در این صفحه ارائه نمی‌شود.",
        "Specify the standard, drawing and acceptance criteria in the RFQ; no verified equivalent is asserted here.",
      ) +
      "</p>";
  app.innerHTML =
    '<section class="page-head"><div class="wrap"><div class="breadcrumb"><a href="index.html">' +
    e(I.t("home")) +
    '</a><span>/</span><a href="products.html">' +
    e(I.t("products")) +
    "</a><span>/</span><span>" +
    e(p.id) +
    "</span></div><h1>" +
    e(S.name(p)) +
    '</h1><p class="lead">' +
    e(fa ? p.desc_fa : p.desc_en) +
    "</p></div></section>" +
    S.nav(sections) +
    section(
      "product-specs",
      l("مشخصات محصول", "Product detail") + " — " + S.name(p),
      "01",
      technical,
    ) +
    section(
      "product-grades",
      l("اطلاعات گرید تیتانیوم", "Titanium grade information"),
      "02",
      gradePicker + '<div id="gradeDetail"></div>',
      l(
        "مقادیر مرجع‌اند؛ فرم محصول، شرایط تحویل و الزامات سفارش باید جداگانه تأیید شوند.",
        "Reference values only; product form, delivery condition and order requirements require separate confirmation.",
      ),
    ) +
    section(
      "product-forms",
      l("اشکال عرضه", "Supply forms"),
      "03",
      forms,
      l(
        "مرور خانواده‌های کاتالوگ؛ عرضه هر ترکیب فرم و گرید در استعلام تأیید می‌شود.",
        "Browse catalog families; availability of each form/grade combination is confirmed at quotation.",
      ),
    ) +
    section(
      "product-standards",
      l("استانداردها و دامنه مرجع", "Standards and reference scope"),
      "04",
      standards,
    ) +
    section(
      "specification-matrix",
      l(
        "جدول مشخصات — تمام محصولات",
        "Specification matrix — full product list",
      ),
      "05",
      S.matrix(),
    ) +
    section(
      "product-downloads",
      l("دانلود مدارک", "Download documents"),
      "06",
      S.downloads(p),
    );
  function renderGrade() {
    var picker = document.getElementById("detailGrade"),
      g =
        picker &&
        productGrades.find(function (g) {
          return g.id === picker.value;
        });
    var out = document.getElementById("gradeDetail");
    if (!g) {
      out.innerHTML =
        '<div class="reference-panel"><h3>' +
        l("گرید طبق مشخصات سفارش", "Grade to order specification") +
        "</h3><p>" +
        e(S.grades(p)) +
        '</p><p class="section-disclaimer">' +
        l(
          "داده تأییدشده‌ای برای ترکیب شیمیایی و خواص این گرید در کاتالوگ ثبت نشده است؛ از جایگزین کردن مقادیر گریدهای دیگر خودداری شده است.",
          "No verified composition or mechanical values for this grade are recorded in this catalog; values from other grades have not been substituted.",
        ) +
        "</p></div>";
      return;
    }
    var related = productGrades.filter(function (v) {
      return v.id !== g.id;
    });
    out.innerHTML =
      '<div class="selected-grade-title"><h3>' +
      e(fa ? g.fa : g.code) +
      " <span>" +
      e(g.designation) +
      '</span></h3><a href="grade.html?id=' +
      encodeURIComponent(g.id) +
      '">' +
      l("صفحه گرید ↗", "Grade page ↗") +
      '</a></div><div class="grade-information-grid">' +
      '<article class="reference-panel"><h4>' +
      l("ترکیب شیمیایی", "Chemical composition") +
      '</h4><dl class="section-specs">' +
      plainRow(l("ترکیب مرجع", "Reference composition"), g.composition) +
      plainRow("UNS", g.uns) +
      plainRow(l("ساختار", "Type"), g.type) +
      "</dl></article>" +
      '<article class="reference-panel"><h4>' +
      l("خواص کلیدی", "Key properties") +
      '</h4><dl class="section-specs">' +
      plainRow(l("کشش نهایی", "Tensile strength"), g.uts + " MPa") +
      plainRow(l("تنش تسلیم", "Yield strength"), g.ys + " MPa") +
      plainRow(l("چگالی", "Density"), g.density + " g/cm³") +
      plainRow(l("ازدیاد طول", "Elongation"), g.elong + " %") +
      "</dl></article>" +
      '<article class="reference-panel"><h4>' +
      l("کاربردهای مرجع", "Reference applications") +
      "</h4><p>" +
      e(fa ? g.apps_fa : g.apps_en) +
      '</p></article></div><div class="grade-overview-grid"><article class="reference-panel"><h4>' +
      l("شرایط و مراجع", "Condition and references") +
      '</h4><dl class="section-specs">' +
      plainRow(l("وضعیت مرجع", "Reference condition"), g.heat) +
      plainRow(
        l("مراجع ثبت‌شده", "Recorded specifications"),
        g.stds.join(" · "),
      ) +
      '</dl></article><article class="reference-panel"><h4>' +
      l("گریدهای دیگر همین محصول", "Other grades listed for this product") +
      '</h4><div class="related-grade-links">' +
      (related.length
        ? related
            .map(function (v) {
              return (
                '<a href="grade.html?id=' +
                encodeURIComponent(v.id) +
                '">' +
                e(fa ? v.fa : v.code) +
                " <span>" +
                e(v.designation) +
                "</span></a>"
              );
            })
            .join("")
        : "<p>" +
          l("گرید دیگری ثبت نشده است.", "No other grade is listed.") +
          "</p>") +
      "</div></article></div>";
  }
  renderGrade();
  var picker = document.getElementById("detailGrade");
  if (picker) picker.addEventListener("change", renderGrade);
  S.trackNav();
})();
