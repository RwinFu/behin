/* Shared in-page navigation, reference matrix and real download links. */
(function () {
  "use strict";
  var D = window.BEHINTECK,
    I = window.BEHINTECK_I18N,
    fa = I.lang() === "fa";
  function e(s) {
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
  function l(a, b) {
    return fa ? a : b;
  }
  function name(p) {
    return fa ? p.fa : p.name;
  }
  function grades(p) {
    return p.grades
      .map(function (id) {
        var g = D.grades.find(function (g) {
          return g.id === id;
        });
        return g ? (fa ? g.fa : g.code) : id;
      })
      .join(" · ");
  }
  function heading(number, title, note) {
    return (
      '<div class="section-heading"><span class="section-index">' +
      e(number) +
      "</span><div><h2>" +
      e(title) +
      "</h2>" +
      (note ? "<p>" + e(note) + "</p>" : "") +
      "</div></div>"
    );
  }
  function nav(items) {
    return (
      '<nav class="section-navigation" aria-label="' +
      l("بخش‌های صفحه", "On this page") +
      '"><div class="wrap section-navigation-links">' +
      items
        .map(function (item) {
          return '<a href="#' + e(item[0]) + '">' + e(item[1]) + "</a>";
        })
        .join("") +
      "</div></nav>"
    );
  }
  function matrix() {
    return (
      '<p class="section-disclaimer">' +
      l(
        "مشخصات مرجع برای انتخاب اولیه؛ هر ردیف به محصول و شرایط همان سفارش مربوط است. این جدول، معادل‌سازی استانداردها یا گواهی انطباق نیست.",
        "Selection references only. Each row refers to its own product and order requirements; this is not a standards-equivalence table or conformity certificate.",
      ) +
      '</p><div class="matrix-scroll" role="region" tabindex="0" aria-label="' +
      l("جدول مشخصات تمام محصولات", "Full product specification matrix") +
      '"><table class="section-table full-spec-matrix"><caption>' +
      l("فهرست مشخصات مرجع محصولات", "Product reference specification matrix") +
      '</caption><thead><tr><th scope="col">' +
      l("محصول", "Product") +
      '</th><th scope="col">' +
      l("خانواده / فرم عرضه", "Family / supply form") +
      '</th><th scope="col">' +
      l("گرید مرجع", "Reference grades") +
      '</th><th scope="col">' +
      l("استاندارد / الزامات مرجع", "Reference specification") +
      "</th></tr></thead><tbody>" +
      D.products
        .map(function (p) {
          return (
            '<tr><th scope="row"><a href="product.html?id=' +
            encodeURIComponent(p.id) +
            '">' +
            e(name(p)) +
            "</a><small>" +
            e(p.id) +
            "</small></th><td>" +
            e(fa ? p.cat_fa : p.cat) +
            "</td><td>" +
            e(grades(p)) +
            "</td><td><bdi>" +
            e(p.std) +
            "</bdi></td></tr>"
          );
        })
        .join("") +
      "</tbody></table></div>"
    );
  }
  function downloads(p) {
    var suffix = fa ? "" : "-en";
    return (
      '<div class="download-panel"><div><h3>' +
      l("دریافت مدارک مرجع", "Download reference documents") +
      "</h3><p>" +
      l(
        "دیتاشیت و کاتالوگ برای انتخاب و استعلام‌اند؛ گواهی محصول نیستند.",
        "Datasheets and catalogs support selection and RFQ, not product certification.",
      ) +
      '</p></div><div class="download-panel-actions">' +
      (p
        ? '<a class="btn btn-primary" download href="downloads/' +
          encodeURIComponent(p.id) +
          suffix +
          '.pdf">' +
          l("دانلود دیتاشیت محصول", "Download product datasheet") +
          "</a>"
        : "") +
      '<a class="btn btn-outline" download href="downloads/BEHINTECK-Catalog' +
      suffix +
      '.pdf">' +
      l("دانلود کاتالوگ جامع", "Download complete catalog") +
      '</a><a class="text-link" href="catalog.html">' +
      l("مشاهده آنلاین کاتالوگ", "View catalog online") +
      "</a></div></div>"
    );
  }
  function trackNav() {
    var links = Array.from(document.querySelectorAll(".section-navigation a"));
    function mark(id) {
      links.forEach(function (a) {
        if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    if (links.length) mark(links[0].hash.slice(1));
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) mark(entry.target.id);
          });
        },
        { rootMargin: "-140px 0px -50% 0px", threshold: 0 },
      );
      links.forEach(function (a) {
        var target = document.getElementById(a.hash.slice(1));
        if (target) observer.observe(target);
      });
    }
    links.forEach(function (a) {
      a.addEventListener("click", function () {
        mark(a.hash.slice(1));
      });
    });
  }
  window.BEHINTECK_SECTIONS = {
    escape: e,
    label: l,
    name: name,
    grades: grades,
    heading: heading,
    nav: nav,
    matrix: matrix,
    downloads: downloads,
    trackNav: trackNav,
  };
})();
