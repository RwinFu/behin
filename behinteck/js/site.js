/* ==========================================================================
   BEHINTECK — site behaviour: i18n, menu, RFQ draft, weight calculator
   ========================================================================== */
(function () {
  "use strict";

  var D = window.BEHINTECK;
  var lang = localStorage.getItem("bh-lang") || "fa";

  /* ---------- i18n dictionaries ---------- */
  var T = {
    fa: {
      products: "محصولات", standards: "استانداردها", grades: "گریدها", industries: "صنایع",
      suppliers: "تامین‌کنندگان", documents: "مدرک‌خانه", articles: "مقالات فنی", rfq: "استعلام قیمت",
      about: "درباره ما", contact: "تماس با ما", home: "خانه",
      getQuote: "درخواست استعلام", requestQuote: "ثبت درخواست استعلام",
      viewDetail: "مشاهده جزئیات", backToList: "بازگشت به لیست", readMore: "خواندن ادامه مقاله",
      addToQuote: "افزودن به استعلام", addedToQuote: "به درخواست استعلام اضافه شد",
      density: "چگالی", tensile: "کشش نهایی", yield: "حداکثر تناسل", elongation: "شکست‌پذیری",
      grade: "گرید", composition: "ترکیب شیمیایی", applications: "کاربردها",
      typicalGrades: "گریدهای معمول", governingStandard: "استاندارد مرجع", dimensions: "مشخصات معمول",
      category: "دسته", search: "جستجو…", all: "همه", viewAll: "مشاهده همه",
      overview: "دیدگاه کلی", technicalData: "داده‌های فنی", specifications: "مشخصات",
      sourcingStatus: "وضعیت عرضه", available: "قابل ارائه", confirm: "باتکان تأیید",
      pending: "در انتظار تأیید", requestNow: "همین‌اکنون درخواست کنید",
      rfqTitle: "فرم درخواست استعلام قیمت", rfqNote: "بررسی تمام درخواست‌ها ظرف ۲۴ ساعت کاری پاسخ داده می‌شود. با ارائه MTC 3.1 و تست PMI/XRF هر سفارش، اعتماد کامل ایجاد می‌کنیم.",
      weightCalc: "ماشین‌حساب وزن و برآورد قیمت", selectGrade: "انتخاب آلیاژ و گرید",
      selectForm: "شکل مقطع", selectSize: "ابعاد (میلی‌متر)", selectQty: "عدد / کیلوگرم",
      totalWeight: "وزن کل", estPrice: "بازه تخمینی بازار", addToQuoteCalc: "افزودن به درخواست استعلام",
      draftEmpty: "هنوز هیچ آیتم‌ی در درخواست استعلام شما نیست.",
      name: "نام کامل", email: "ایمیل", phone: "تلفن / واتساپ", company: " شرکت", country: "کشور",
      message: "پیام", submitRfq: "ارسال درخواست", rfqSent: "درخواست شما با موفقیت ثبت شد. تیم فنی در اسرع وقت با شما تماس می‌گیرد.",
      noResults: "موردی یافت نشد. لطفاً فیلترها را تغییر دهید.",
      related: "مربوط", exploreIndustries: "کاوش در صنایع", documentsLibrary: "مدرک‌خانه",
      readDocument: "خواندن / دانلود", aboutShort: "BEHINTECK پلتفرم تخصصی تیتانیوم و آلیاژهای خاص برای صنعتی، پتروشیمی و پزشکی."
    },
    en: {
      products: "Products", standards: "Standards", grades: "Grades", industries: "Industries",
      suppliers: "Suppliers", documents: "Documents", articles: "Articles", rfq: "RFQ",
      about: "About", contact: "Contact", home: "Home",
      getQuote: "Get a Quote", requestQuote: "Request a Quote",
      viewDetail: "View details", backToList: "Back to list", readMore: "Read article",
      addToQuote: "Add to quote", addedToQuote: "Added to your quote request",
      density: "Density", tensile: "Ultimate tensile", yield: "Yield strength", elongation: "Elongation",
      grade: "Grade", composition: "Composition", applications: "Applications",
      typicalGrades: "Typical grades", governingStandard: "Governing standard", dimensions: "Typical dimensions",
      category: "Category", search: "Search…", all: "All", viewAll: "View all",
      overview: "Overview", technicalData: "Technical data", specifications: "Specifications",
      sourcingStatus: "Sourcing status", available: "Available for sourcing", confirm: "Subject to confirmation",
      pending: "Pending verification", requestNow: "Request now",
      rfqTitle: "Request for Quotation", rfqNote: "All requests are answered within 24 working hours. Every order ships with MTC 3.1 certification and PMI/XRF verification for full confidence.",
      weightCalc: "Weight & cost estimator", selectGrade: "Select alloy & grade",
      selectForm: "Cross-section", selectSize: "Dimensions (mm)", selectQty: "Pieces / kg",
      totalWeight: "Total weight", estPrice: "Estimated market range", addToQuoteCalc: "Add to quote request",
      draftEmpty: "Your quote request is still empty.",
      name: "Full name", email: "Email", phone: "Phone / WhatsApp", company: "Company", country: "Country",
      message: "Message", submitRfq: "Submit request", rfqSent: "Your request was submitted. Our technical team will contact you shortly.",
      noResults: "No results found. Please adjust the filters.",
      related: "Related", exploreIndustries: "Explore industries", documentsLibrary: "Document library",
      readDocument: "Read / download", aboutShort: "BEHINTECK — a specialty titanium & alloys platform for industrial, petrochemical and medical sourcing."
    }
  };

  function t(key) { return (T[lang] && T[lang][key]) || (T.en[key] || key); }
  window.BEHINTECK_I18N = { t: t, lang: function () { return lang; } };

  /* ---------- header ---------- */
  var navItems = [
    { href: "index.html", key: "home" },
    { href: "products.html", key: "products" },
    { href: "grades.html", key: "grades" },
    { href: "standards.html", key: "standards" },
    { href: "industries.html", key: "industries" },
    { href: "suppliers.html", key: "suppliers" },
    { href: "documents.html", key: "documents" },
    { href: "articles.html", key: "articles" },
    { href: "about.html", key: "about" },
    { href: "contact.html", key: "contact" }
  ];

  function headerHTML() {
    var path = location.pathname.split("/").pop() || "index.html";
    var links = navItems.map(function (n) {
      return '<a href="' + n.href + '"' + (path === n.href ? ' class="active"' : "") + '>' + t(n.key) + "</a>";
    }).join("");
    var next = lang === "fa" ? "EN" : "فارسی";
    return '<header class="site-header"><div class="wrap header-inner">' +
      '<a class="brand" href="index.html"><span class="brand-mark"><span>Ti</span></span>' +
      '<span class="brand-text"><span class="brand-name">BEHINTECK</span><span class="brand-sub" data-i18n="brandSub">تیتانیوم و آلیاژهای خاص</span></span></a>' +
      '<nav class="main-nav">' + links + "</nav>" +
      '<div class="header-tools">' +
      '<a class="btn btn-gold btn-sm" href="rfq.html">' + t("getQuote") + "</a>" +
      '<button class="lang-toggle" id="langToggle" type="button">' +
      '<span class="lt-arrow">⇄</span>' + next + "</button>" +
      '<button class="menu-btn" id="menuBtn" type="button" aria-label="Menu"><span></span></button>' +
      "</div></div></header>";
  }

  function footerHTML() {
    var yr = new Date().getFullYear();
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark"><span>Ti</span></span>' +
      '<span class="brand-text"><span class="brand-name">BEHINTECK</span><span class="brand-sub" data-i18n="brandSub">تیتانیوم و آلیاژهای خاص</span></span></a>' +
      '<p>' + t("aboutShort") + '</p></div>' +
      '<div class="footer-col"><h5>' + t("products") + '</h5>' +
      '<a href="products.html">' + t("products") + '</a>' +
      '<a href="grades.html">' + t("grades") + '</a>' +
      '<a href="standards.html">' + t("standards") + '</a>' +
      '<a href="suppliers.html">' + t("suppliers") + '</a></div>' +
      '<div class="footer-col"><h5>' + t("industries") + '</h5>' +
      '<a href="industries.html">' + t("industries") + '</a>' +
      '<a href="documents.html">' + t("documents") + '</a>' +
      '<a href="articles.html">' + t("articles") + '</a>' +
      '<a href="rfq.html">' + t("rfq") + '</a></div>' +
      '<div class="footer-col"><h5>' + t("contact") + '</h5>' +
      '<a href="contact.html">' + t("contact") + '</a>' +
      '<a href="about.html">' + t("about") + '</a>' +
      '<a href="mailto:rfq@behinteck.com">rfq@behinteck.com</a>' +
      '<a href="tel:+982100000000">+98 21 0000 0000</a></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>BEHINTECK · تیتانیوم و آلیاژهای خاص · Reference catalogue © ' + yr + '</span>' +
      '<span>Industrial Navy #173454 · Titanium Silver #AEB8C2</span></div>' +
      '</div></footer>';
  }

  function injectLayout() {
    var headSlot = document.getElementById("header-slot");
    var footSlot = document.getElementById("footer-slot");
    if (headSlot) headSlot.outerHTML = headerHTML();
    if (footSlot) footSlot.outerHTML = footerHTML();

    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.addEventListener("click", function () {
      lang = lang === "fa" ? "en" : "fa";
      localStorage.setItem("bh-lang", lang);
      applyLang();
      location.reload();
    });
    var menuBtn = document.getElementById("menuBtn");
    if (menuBtn) menuBtn.addEventListener("click", function () {
      document.body.classList.toggle("menu-open");
    });
    var navLinks = document.querySelectorAll(".main-nav a");
    navLinks.forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); });
    });
  }

  function applyLang() {
    document.documentElement.lang = lang === "fa" ? "fa" : "en";
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", lang === "fa");
    var tEls = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < tEls.length; i++) {
      tEls[i].textContent = t(tEls[i].getAttribute("data-i18n"));
    }
    var phEls = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < phEls.length; j++) {
      phEls[j].setAttribute("placeholder", t(phEls[j].getAttribute("data-i18n-ph")));
    }
  }

  /* ---------- helpers ---------- */
  function find(kind, id) {
    var arr = D[kind] || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  window.BEHINTECK_HELP = { find: find, t: t };

  function gradeById(id) { return find("grades", id); }
  function stdByCode(code) {
    var st = (D.standards || []).filter(function (s) { return s.code === code; })[0];
    return st ? ("standards.html#" + st.id) : "#";
  }

  /* ---------- RFQ draft (localStorage) ---------- */
  var DRAFT_KEY = "bh-rfq-draft";
  function getDraft() { try { return JSON.parse(localStorage.getItem(DRAFT_KEY)) || []; } catch (e) { return []; } }
  function setDraft(items) { localStorage.setItem(DRAFT_KEY, JSON.stringify(items)); }
  window.BEHINTECK_RFQ = {
    add: function (item) {
      var items = getDraft();
      var key = item.id || (item.name + "|" + item.spec);
      for (var i = 0; i < items.length; i++) if (items[i].key === key) { items[i].qty = (items[i].qty || 1) + (item.qty || 1); setDraft(items); return; }
      items.push(Object.assign({ key: key, qty: item.qty || 1 }, item));
      setDraft(items);
    },
    items: getDraft,
    clear: function () { setDraft([]); },
    remove: function (key) { setDraft(getDraft().filter(function (i) { return i.key !== key; })); }
  };

  /* ---------- weight calculator ---------- */
  var calcDensity = 4.51;
  /* formulas compute weight in kg using cm units:
     round: π(d/2)²·len cm³ × g/cm³ ÷ 1000  |  sheet: 100×200cm × (d/10)cm × len sheets
     tube: π(R²−r²)·len with 1mm wall            */
  var FORMS = {
    round: { fa: "میلگرد (Round Bar)", en: "Round Bar", formula: function (d, len) { return Math.PI * (d / 20) * (d / 20) * (len / 10) * calcDensity / 1000; } },
    sheet: { fa: "ورق / صفحه (Sheet/Plate)", en: "Sheet / Plate", formula: function (d, len) { return 100 * 200 * (d / 10) * calcDensity * len / 1000; } },
    tube: { fa: "لوله (Pipe / Tube)", en: "Pipe / Tube", formula: function (d, len) { return Math.PI * (Math.pow(d / 20, 2) - Math.pow((d - 2) / 20, 2)) * (len / 10) * calcDensity / 1000; } }
  };
  function calcWeight() {
    var sel = document.getElementById("calcForm");
    var gSel = document.getElementById("calcGrade");
    var dIn = document.getElementById("calcD");
    var lIn = document.getElementById("calcL");
    var outW = document.getElementById("calcWeightOut");
    var outP = document.getElementById("calcPriceOut");
    var btn = document.getElementById("calcAdd");
    if (!sel || !gSel) return;
    var form = FORMS[sel.value];
    var g = gradeById(gSel.value);
    function run() {
      g = gradeById(gSel.value);
      if (!g || !form) return;
      calcDensity = parseFloat(g.density) || 4.51;
      var d = parseFloat(dIn.value) || 0, l = parseFloat(lIn.value) || 0;
      if (d <= 0 || l <= 0) return;
      var w = form.formula(d, l) || 0;
      var p = g.price ? g.price.replace(/[^\d–-]/g, "") : null;
      var pTxt = "";
      if (p) {
        var parts = p.split("–");
        var lo = parseFloat(parts[0]) || 0, hi = parseFloat(parts[1]) || lo * 1.4;
        pTxt = "$" + (w * lo).toFixed(0) + " – $" + (w * hi).toFixed(0) + " (" + w.toFixed(2) + " kg)";
      } else {
        pTxt = w.toFixed(2) + " kg";
      }
      outW.textContent = w.toFixed(2) + " kg";
      outP.textContent = pTxt;
      if (btn) btn.disabled = false;
    }
    sel.addEventListener("change", run); gSel.addEventListener("change", run);
    dIn.addEventListener("input", run); lIn.addEventListener("input", run);
    if (btn) btn.addEventListener("click", function () {
      var spec = (dIn.value || "—") + " × " + (lIn.value || "—") + " mm · " + g.code + " · " + form.en;
      window.BEHINTECK_RFQ.add({ id: "calc-" + g.id + "-" + Date.now(), name: g.code + " — " + form.en, spec: spec, qty: 1 });
      flash(btn, t("addedToQuote"));
    });
  }

  function flash(el, msg) {
    var old = el.textContent;
    el.textContent = msg;
    el.style.opacity = 0.6;
    setTimeout(function () { el.textContent = old; el.style.opacity = 1; }, 1800);
  }
  window.BEHINTECK_FLASH = flash;

  /* ---------- RFQ draft renderer ---------- */
  function renderDraft() {
    var box = document.getElementById("rfqDraft");
    if (!box) return;
    var items = window.BEHINTECK_RFQ.items();
    if (!items.length) {
      box.innerHTML = '<p class="rfq-empty">' + t("draftEmpty") + "</p>";
      return;
    }
    var html = '<h4>' + t("rfq") + ' — ' + items.length + '</h4>';
    items.forEach(function (it) {
      html += '<div class="rfq-line"><div><span class="rfq-name">' + it.name + "</span>" +
        '<div class="rfq-spec">' + (it.spec || "") + "</div></div>" +
        '<div style="display:flex;gap:14px;align-items:center"><span class="rfq-spec">×' + it.qty + "</span>" +
        '<button type="button" data-remove="' + it.key + '" aria-label="remove">✕</button></div></div>';
    });
    box.innerHTML = html;
    var btns = box.querySelectorAll("[data-remove]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        window.BEHINTECK_RFQ.remove(this.getAttribute("data-remove"));
        renderDraft();
      });
    }
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    injectLayout();
    applyLang();
    renderDraft();
    calcWeight();
    var sendBtn = document.getElementById("rfqSend");
    if (sendBtn) sendBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var note = document.getElementById("rfqResult");
      if (note) note.textContent = t("rfqSent");
      note && note.classList.add("show");
      window.BEHINTECK_RFQ.clear();
      renderDraft();
    });
    var clearBtn = document.getElementById("rfqClear");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      window.BEHINTECK_RFQ.clear(); renderDraft();
    });
  });
})();
