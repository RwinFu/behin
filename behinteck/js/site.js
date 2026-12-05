/* ==========================================================================
   BEHINTECK — site behaviour: i18n, menu, RFQ draft, weight calculator
   ========================================================================== */
(function () {
  "use strict";

  var D = window.BEHINTECK;
  var lang = localStorage.getItem("bh-lang") || "fa";
  var theme = localStorage.getItem("bh-theme") || "dark";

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
      readDocument: "خواندن / دانلود", aboutShort: "BEHINTECK پلتفرم تخصصی تیتانیوم و آلیاژهای خاص برای صنعتی، پتروشیمی و پزشکی.",
      homeTitle: "BEHINTECK — تیتانیوم و آلیاژهای خاص | Titanium & Specialty Alloys",
      homeDesc: "BEHINTECK پلتفرم تخصصی B2B برای تیتانیوم و آلیاژهای خاص — محصولات، گریدها، استانداردها، تأمین‌کنندگان و استعلام قیمت با گواهي MTC 3.1.",
      productsTitle: "محصولات تیتانیوم | BEHINTECK — Titanium Products",
      gradesTitle: "گریدهای تیتانیوم | BEHINTECK — Titanium Grades",
      standardsTitle: "استانداردهای ASTM | BEHINTECK — Standards",
      industriesTitle: "صنایع و کاربردها | BEHINTECK — Industries",
      suppliersTitle: "دیتابیس تأمین‌کنندگان | BEHINTECK — Suppliers",
      documentsTitle: "مدرک‌خانه | BEHINTECK — Document Library",
      articlesTitle: "مقالات فنی | BEHINTECK — Technical Articles",
      contactTitle: "تماس با ما | BEHINTECK",
      rfqPageTitle: "درخواست استعلام قیمت | BEHINTECK — RFQ",
      aboutTitle: "درباره ما | BEHINTECK",
      gradeTitle: "گرید | BEHINTECK — Titanium Grade",
      standardTitle: "استاندارد | BEHINTECK — ASTM Standard",
      industryTitle: "صنعت | BEHINTECK — Industry",
      productTitle: "محصول | BEHINTECK — Titanium Product",
      articleTitle: "مقاله فنی | BEHINTECK — Technical Article",
      heroH1: "مواد پیشرفته،<br><em>عرضه‌ی مهندسی‌شده.</em>",
      heroLead: "اتصال هوش فنی مواد با زنجیره‌ی تأمین صنایع و الزامات مهندسی — از مشخصه فنی تا تحویل با گواهی MTC 3.1 و بازرسی PMI/XRF.",
      heroExplore: "کاوش در مواد <span class=\"arrow\">→</span>",
      heroSubmit: "ارسال استعلام",
      trust1t: "هوش مواد",
      trust1p: "پایگاه جامع داده فنی گریدها، استانداردها و محصولات",
      trust2t: "تخصص مهندسی",
      trust2p: "پشتیبانی فنی تخصصی از انتخاب ماده تا مشخصه سفارش",
      trust3t: "تأمین جهانی",
      trust3p: "شبکه‌ی شرکای قابل اعتماد در ۱۹ کشور دنیا",
      trust4t: "تضمین کیفیت",
      trust4p: "منابع راستی‌آزمایی‌شده با گواهی MTC 3.1 و PMI/XRF",
      matHead: "مواد فلزی پرمیوم برای صنایع پیشرفته",
      matViewAll: "مشاهده همه مواد <span class=\"arrow\">→</span>",
      matTi: "تیتانیوم",
      matTiSub: "سبکی · استحکام",
      matAl: "آلومینیوم",
      matAlSub: "تنوع · عملکرد",
      matNi: "آلیاژهای نیکل",
      matNiSub: "مقاومت خوردگی",
      matSs: "فولاد ضدزنگ",
      matSsSub: "دوپایگی · قابلیت اطمینان",
      matCu: "مس",
      matCuSub: "هدایت · کارایی",
      engHead: "فراتر از محدودیت‌های مهندسی",
      engLead: "از انتخاب ماده و مهندسی ساخت تا بازرسی و آزمون — پلتفرم BEHINTECK در تمام مسیر نوآوری صنعتی شما همراهیتان می‌کند.",
      engMore: "بیشتر درباره ما <span class=\"arrow\">→</span>",
      el1: "<i>01</i> طراحی و مهندسی",
      el2: "<i>02</i> ساخت و تولید",
      el3: "<i>03</i> بازرسی و آزمون",
      el4: "<i>04</i> پشتیبانی فنی",
      indHomeHead: "مواد در صنایع کلیدی",
      indViewAll: "مشاهده همه صنایع <span class=\"arrow\">→</span>",
      indAero: "هوافضا",
      indOil: "نفت و گاز",
      indChem: "پتروشیمی",
      indMed: "پزشکی",
      indEnergy: "انرژی",
      ctaHead: "مسیر تأمین صنعتی شما<br>اینجا آغاز می‌شود",
      ctaLead: "مواد مناسب را انتخاب کنید، استعلام را ارسال کنید — پاسخ در ۲۴ ساعت کاری با بازه قیمت شفاف و گواهی‌های معتبر.",
      ctaStart: "شروع استعلام <span class=\"arrow\">→</span>",
      ctaContact: "تماس با تیم فنی",
      prodH1: "کاتالوگ محصولات تیتانیوم",
      prodLead: "۱۳ شکل محصول با ساختار فنی مرجع — فیلتر بر اساس دسته، گرید، استاندارد و وضعیت عرضه. هر محصول با استاندارد غالب، گریدهای معمول و مشخصات فنی تکمیل شده است.",
      resultsPrefix: "نتایج: ",
      resultsSuffix: " محصول",
      supSuffix: " تأمین‌کننده",
      grH1: "گریدهای تیتانیوم",
      grLead: "۹ گرید مرجع تیتانیوم — ترکیب شیمیایی، خواص مکانیکی، کاربرد و استانداردهای مرتبط. داده‌های فنی مبتنی بر مراجع استاندارد ASTM است.",
      priceSecH2: "جدول مرجع قیمت گریدهای تیتانیوم (۲۰۲۶)",
      priceSecLead: "بازه‌های قیمتی مرجع با واکس FOB چین برای سال ۲۰۲۶ — شاخص‌ها برای راهنمایی هستند، نه پیشنهاد قیمت.",
      priceSecNote: "منبع: تحلیل بازار ۲۰۲۶ — شاخص مرجع، نه پیشنهاد فروش.",
      specSecH2: "آلیاژهای ویژه و آلیاژهای هوافضایی / پزشکی",
      specSecLead: "به‌علاوه‌ی ۹ گرید مرجع اصلی، خانواده‌ی وسیعی از آلیاژهای ویژه وجود دارد که کاربردهای خاص (هوافضا، پزشکی) را پوشش می‌دهد.",
      thGrade: "گرید / آلیاژ",
      thTechName: "نام فنی",
      thMainApp: "کاربرد اصلی",
      thRange: "بازه مرجع ۲۰۲۶",
      thStd: "استاندارد پرکاربرد",
      stdH1: "استانداردهای ASTM مرجع",
      stdLead: "۸ استاندارد فنی ASTM که تولید و بازرسی محصولات تیتانیوم را حکم‌رانی می‌کنند — با حیطه ارائه، نسخه و محصولات مرتبط.",
      indH1: "صنایع و کاربردهای تیتانیوم",
      indLead: "۸ صنعت کلیدی که در آن‌ها تیتانیوم و آلیاژهای آن نقش حیاتی ایفا می‌کند — با گریدهای متداول، استانداردها و کاربردها.",
      supH1: "دیتابیس کامل ۱۰۸ تأمین‌کننده تیتانیوم",
      supLead: "دیتابیس راستی‌آزمایی‌شده تأمین‌کنندگان، انبارداران و فروشندگان تیتانیوم در ۱۹ کشور — با کشور، نقش زنجیره، تلفن، ایمیل و وب‌سایت.",
      hsSupp: "تامین‌کننده تأییدشده",
      hsCnt: "کشور در دیتابیس",
      hsIr: "تامین‌کننده ایران",
      hsEu: "انباردار اروپا",
      supLabelRegion: "منطقه",
      supLabelCountry: "کشور",
      supLabelSpec: "تخصص محصول",
      supFormNote: "تغییر فیلترها، دیتابیس را به‌صورت لحظه‌ای فیلتر می‌کند.",
      supThCity: "کشور / شهر",
      supThName: "نام تأمین‌کننده",
      supThRole: "نقش در زنجیره",
      supThPhone: "تلفن",
      supThEmail: "ایمیل",
      supThWeb: "وب‌سایت",
      supThProducts: "محصولات / گریدهای تیتانیوم",
      docH1: "مدرک‌خانه فنی",
      docLead: "دیتاشیتها، کاتالوگ‌ها، چک‌لیست‌های کیفیت، نمونه‌نامه‌های استعلام و بروشورهای صنایع — هویت مدرک‌خانه فنی پلتفرم.",
      docNote: "<strong>نکته:</strong> مدرک‌های فنی این پلتفرم بر اساس داده‌های مرجع استانداردهای ASTM و بازار ۲۰۲۶ تهیه شده‌اند.",
      artH1: "مقالات فنی تیتانیوم",
      artLead: "راهنماهای مهندسی، بررسی استانداردها، راهنماهای کیفیت و تحلیل بازار — مطالب مبتنی بر داده‌های مرجع فنی.",
      ctLead: "برای استعلام قیمت، راهنمای فنی یا همکاری در زنجیره تأمین، با تیم فنی BEHINTECK در تماس باشید. پاسخ به تمام درخواست‌ها ظرف ۲۴ ساعت کاری.",
      ctFormTitle: "فرم تماس",
      ctSubject: "موضوع",
      ctOpt1: "استعلام قیمت و خرید",
      ctOpt2: "راهنمای فنی / انتخاب گرید",
      ctOpt3: "همکاری در زنجیره تأمین",
      ctOpt4: "پشتیبانی فنی و بازرسی",
      ctOpt5: "سایر",
      ctSent: "پیام شما با موفقیت ثبت شد. در اسرع وقت با شما تماس برقرار می‌شود.",
      ctSentShort: " پیام ارسال شد ✓",
      ctTel: "تلفن",
      ctHours: "شنبه تا چهارشنبه · ۹:۰۰ تا ۱۸:۰۰",
      ctEmailL: "ایمیل",
      ctResp: "پاسخ ۲۴ ساعته",
      ctWaL: "واتساپ",
      ctWa: "پشتیبانی فنی زنده",
      ctAddrL: "آدرس",
      ctAddr: "تهران، منطقه صنعتی<br><span style=\"font-weight:400;font-size:.85rem;color:var(--txt-mute);\">دفتر فنی BEHINTECK</span>",
      ctPrefer: "<strong>ترجیح می‌دهید استعلام بدهید؟</strong> به‌جای پیام عمومی، از فرم متمرکز درخواست استعلام استفاده کنید تا درخواست شما با بررسی فنی تخصصی تطابق داده شود.",
      ctGo: "رفتن به فرم استعلام <span class=\"arrow\">→</span>",
      rfqFormTag: "استعلام · فرم",
      rfqSelectPh: "— انتخاب کنید —",
      rfqFraud: "<strong>احتمال تقلب را دورى کنید:</strong> در شرح درخواست، حتماً استاندارد مرجع (ASTM/AMS)، گرید، ابعاد و سطح گواهی را دقیق بنویسید. هر درخواست باهای شفاف و مدرک‌های معتبر پاسخ داده می‌شود.",
      rfqClearBtn: "پاک کردن درخواست",
      rfqQuick: "افزودن سریع · برآورد وزن",
      rfqOptRound: "میلگرد (Round Bar)",
      rfqOptSheet: "ورق / صفحه (Sheet/Plate)",
      rfqOptTube: "لوله (Pipe / Tube)",
      rfqLen: "طول / تعداد",
      rfqCheck: "چک‌لیست",
      rfqCheckPh: "پیش از استعلام",
      rfqChk1: " استاندارد مرجع و گرید را دقیق مشخص کنید (ASTM B265/B348/B338...)",
      rfqChk2: " ابعاد، طول و مقدار درخواستی (MOQ) را درج کنید",
      rfqChk3: " پیش‌پرداخت، تسویه و گزینه بازرسی (SGS/BV/PMI) را بپرسید",
      rfqChk4: " گواهی MTC 3.1 و تست XRF را الزامی کنید",
      abH1: "BEHINTECK، پلتفرم تخصصی<br><em>تیتانیوم و آلیاژهای خاص</em>",
      abLead: "ما پلتفرم B2B مستقلی هستیم که تخصص متالورژی، توازن بين أفضل مبدأها در سراسر زنجیره تیتانیوم و شفافیت کامل خرید صنعتی را ترکیب می‌کنیم.",
      abRoleH2: "نقش ما در زنجیره تیتانیوم",
      abRoleLead: "BEHINTECK در نقطه اتصالِ میانه‌ی زنجیره قرار دارد — یعنی نقطه‌ی ارتباط بین تولیدکنندگان بالادستی (اسفنچ، شمش، فورج) و مشتریان صنایع پایین‌دستی (پتروشیمی، هوافضا، پزشکی، نیروگاه). تمرکز ما بر روی <strong>داده‌های فنی دقیق</strong>، <strong>شبکه تأمین راستی‌آزمایی‌شده</strong> و <strong>فرآیند استعلام شفاف</strong> است.",
      abFs1t: "کاتالوگ فنی مرجع",
      abFs1p: "۱۳ شکل محصول، ۹ گرید، ۸ استاندارد ASTM و ۸ صنعت کلیدی با داده‌های فنی مبتنی بر استاندارد.",
      abFs2t: "شبکه تأمین",
      abFs2p: "دیتابیس کامل ۱۰۸ تأمین‌کننده راستی‌آزمایی‌شده در ۱۹ کشور — تولیدکنندگان، انبارداران و بازرگانان.",
      abFs3t: "فرآیند اعتماد",
      abFs3p: "گواهی MTC 3.1، تست PMI/XRF، بازه قیمتی شفاف و پاسخ ۲۴ ساعته به استعلام‌ها.",
      abPrinH2: "چهار اصل اصلی ما",
      abPr1t: "دقت فنی",
      abPr1p: "هر داده‌ی فنی مبتنی بر مرجع استاندارد و منبع قابل راستی‌آزمایی است.",
      abPr2t: "شفافیت قیمت",
      abPr2p: "بازه‌های قیمتی شاخص‌ساز با ذکر مبدأ (FOB/CIF) و شرایط عرضه.",
      abPr3t: "اعتبارسنجی",
      abPr3p: "MTC 3.1 الزامی، تست غیرمخرب PMI/XRF، و بازرسی ثالث در اختیار شماست.",
      abPr4t: "پاسخگویی",
      abPr4p: "استعلام‌ها ظرف ۲۴ ساعت کاری با پیشنهادهای فنی و تجاری پاسخ داده می‌شوند.",
      abWhyH2: "چرا تیتانیوم، و چرا الان؟",
      abWhyLead: "بازار جهانی تیتانیوم در ۲۰۲۶ حدود ۲۹.۸ میلیارد دلار ارزش‌گذاری شده و با نرخ ۶.۱٪ تا ۲۰۳۰ رشد می‌کند. تقاضای جهانی فلز ۲۰۲۶ بالغ بر ۲۳۸.۸ هزار تن است که ۶۹.۴٪ آن آلیاژها را در بر می‌گیرد. با وجود معدن ایلمنیت در منطقه، أكثر مقاطع تیتانیوم از طریق کردورهای چین، دبی و استانبول تأمین می‌شوند — که سبب ایجاد فرصت‌های بزرگ در نوسازی زنجیره و پلتفرم‌های خرید شفاف می‌شود.",
      abBtn: "شروع درخواست استعلام <span class=\"arrow\">→</span>",
      abRegionH2: "تحليل زنجیره تأمین بر اساس منطقه",
      abRegionLead: "هر منطقه در زنجیره تیتانیوم نقش، مزیت و شرایط راستی‌آزمایی خاص خود را دارد. این تحلیل بر اساس داده‌های ماست‌ری دیتابیس برآورد شده است.",
      abRoadH2: "جدول پلانِ اجرایی ۱۸‌ماهه (سناریو R&D)",
      abRoadLead: "فازهای اجرایی با بازه زمانی، اقدامات کلیدی و بودجه‌بندی دو سناریو (استارتاپ چابک و مرکز R&D صنعتی).",
      abActH2: "برنامه عملی ۹۰ روز اول",
      abDataH2: "منابع مرجع و نکات کنترل کیفیت",
      abDataLead: "هر داده فنی در این پلتفرم به یک منبع مرجع مرتبط مربوط می‌شود و وضعیت راستی‌آزمایی آن ضبط شده است. مقادیر غیرقابل‌تأیید هرگز به‌عنوان قطعی نشان داده نمی‌شوند.",
      abSrcH2: "منابع مرجع (Sources)",
      abQaH2: "نکات کنترل کیفیت (QA Notes)",
      abCtaH2: "بيایید پروژه تیتانیوم شما را با دقت فنی پیش ببریم",
      abCtaLead: "از استعلام قیمت تا تأمین با گواهی — یک هم‌تیمی صنعتی در کنار شما.",
      abCtaBtn: "درخواست استعلام <span class=\"arrow\">→</span>",
      abCtaContact: "تماس با ما",
      thFaz: "فاز",
      thPeriod: "بازه زمانی",
      thActions: "اقدامات کلیدی",
      thBudgetA: "بودجه سناریو A",
      thBudgetB: "بودجه سناریو B",
      thSource: "منبع",
      thType: "نوع",
      thReview: "بررسی",
      roleLabel: "نقش: ",
      keyCenters: "مراکز کلیدی:",
      outputChip: "خروجی",
      notFound: "موردی یافت نشد",
      artNotFound: "مقاله یافت نشد",
      backToCatalog: "بازگشت به کاتالوگ",
      backToGrades: "بازگشت به لیست گریدها",
      backToStdList: "بازگشت به لیست استانداردها",
      backToIndustries: "بازگشت به صنایع",
      backToArticles: "بازگشت به مقالات",
      refEyebrow: "مرجع فنی",
      alertRef: "<strong>فهرست مرجع فنی:</strong> این صفحه جزء کاتالوگ مرجع فنی است و بیان‌کننده موجودی یا تضمین تأمین نیست. وضعیت عرضه پس از تأیید نهایی اعلام می‌شود.",
      gradesUnit: "گرید",
      policyTag: "سياست",
      linksTag: "لینک‌ها",
      special: "خاص",
      priceTag: "شاخص قیمت · ۲۰۲۶",
      fobTag: "چین FOB",
      refRange: "بازه مرجع",
      priceAlert: "قیمت مرجع برای این گرید در گزارش منابع درج نشده است — برای استعلام دقیق با تیم فنی در تماس باشید.",
      mechTitle: "داده‌های مکانیکی",
      heatKey: "فرآیند حرارتی",
      chemTitle: "ترکیب شیمیایی",
      typeKey: "نوع",
      dataTitle: "وضعیت داده‌ها",
      dataNote: "مقادیر مرجع منتشره استاندارد (حداقل/معمول). این صفحه تضمین مواد یا موجودی نیست؛ برای تعهد قطعی با تیم فنی تماس بگیرید.",
      stdDataTitle: "داده‌های استاندارد",
      keyCode: "کد",
      keyPub: "ناشر",
      keyEd: "نسخه",
      keyScope: "حیطه",
      notesTitle: "نکات",
      keyNote: "نكته مرجع",
      keyFull: "متن کامل",
      keySrc: "منبع",
      noProds: "این استاندارد عمدتاً برای اتصالات و قطعات جوش تیتانیوم اعمال می‌شود.",
      relatedTitle: "استانداردهای مرتبط",
      nextTag: "بعدی",
      docsTag: "مدرک",
      stdRfqNote: "برای درخواست محصولات زیر این استاندارد، فرم استعلام را پر کنید و این استاندارد را در شرح مراجعه کنید.",
      indRfqNote: "برای تأمین مواد تیتانیوم در این صنعت، درخواست استعلام خود را با اشاره به کاربرد و استانداردهای مورد نیاز ارسال کنید.",
      indDocsNote: "برای مطالعه عمیق‌تر، brochur و دیتاشیتها مرتبط را از مدرک‌خانه دانلود کنید.",
      artRfqNote: "برای درخواست مواد مطابق با این مقاله، استعلام فنی خود را ارسال کنید.",
      productInvalid: "كد محصول معتبر نیست.",
      verificationTag: "تاییدسازی",
      sourceLink: "منبع ↗",
      brandSub: "تیتانیوم و آلیاژهای خاص",
      status: "وضعیت",
      abEyeRegion: "Region Strategy · strategi منطقه",
      abEyeRoad: "R&D Roadmap · پروپوزال پژوهشی",
      abEyeAct: "90-Day Action Plan · برنامه ۹۰‌روزها",
      abEyeData: "Data Integrity · اعتبارسنجی دیتابیس",
      grEyeMarket: "Market 2026 · نرخ مرجع بازار",
      grEyeSpecial: "Specialty Alloys · آلیاژهای ویژه"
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
      readDocument: "Read / download", aboutShort: "BEHINTECK — a specialty titanium & alloys platform for industrial, petrochemical and medical sourcing.",
      homeTitle: "BEHINTECK — Titanium & Specialty Alloys",
      homeDesc: "BEHINTECK is a specialized B2B platform for titanium and specialty alloys — products, grades, standards, suppliers and RFQ with MTC 3.1 certification.",
      productsTitle: "Titanium Products | BEHINTECK",
      gradesTitle: "Titanium Grades | BEHINTECK",
      standardsTitle: "ASTM Standards | BEHINTECK",
      industriesTitle: "Industries | BEHINTECK",
      suppliersTitle: "Supplier Database | BEHINTECK",
      documentsTitle: "Document Library | BEHINTECK",
      articlesTitle: "Technical Articles | BEHINTECK",
      contactTitle: "Contact Us | BEHINTECK",
      rfqPageTitle: "Request for Quotation | BEHINTECK",
      aboutTitle: "About Us | BEHINTECK",
      gradeTitle: "Grade | BEHINTECK — Titanium Grade",
      standardTitle: "Standard | BEHINTECK — ASTM Standard",
      industryTitle: "Industry | BEHINTECK",
      productTitle: "Product | BEHINTECK — Titanium Product",
      articleTitle: "Technical Article | BEHINTECK",
      heroH1: "Advanced Materials.<br><em>Engineered Supply.</em>",
      heroLead: "Connecting technical material intelligence with industrial sourcing and engineering requirements — from specification to delivery with MTC 3.1 certification and PMI/XRF testing.",
      heroExplore: "Explore Materials <span class=\"arrow\">→</span>",
      heroSubmit: "Submit RFQ",
      trust1t: "Material Intelligence",
      trust1p: "Comprehensive database of grades, standards and products",
      trust2t: "Technical Expertise",
      trust2p: "Engineering support from material selection to specification",
      trust3t: "Global Supply",
      trust3p: "Trusted partner network across 19 countries",
      trust4t: "Quality Assurance",
      trust4p: "Verified sources with MTC 3.1 certification and PMI/XRF",
      matHead: "Premium metal materials for advanced industries",
      matViewAll: "View All Materials <span class=\"arrow\">→</span>",
      matTi: "Titanium",
      matTiSub: "Strength. Lightweight.",
      matAl: "Aluminum",
      matAlSub: "Versatility. Performance.",
      matNi: "Nickel Alloys",
      matNiSub: "Corrosion resistance",
      matSs: "Stainless Steel",
      matSsSub: "Durability. Reliability.",
      matCu: "Copper Alloys",
      matCuSub: "Conductivity. Efficiency.",
      engHead: "Engineering Beyond Limits",
      engLead: "From material selection and manufacturing engineering to inspection and testing — the BEHINTECK platform supports your industrial innovation journey.",
      engMore: "Learn More <span class=\"arrow\">→</span>",
      el1: "<i>01</i> Design & Engineering",
      el2: "<i>02</i> Manufacturing",
      el3: "<i>03</i> Inspection & Testing",
      el4: "<i>04</i> Technical Support",
      indHomeHead: "Materials Across Industries",
      indViewAll: "View Industries <span class=\"arrow\">→</span>",
      indAero: "Aerospace",
      indOil: "Oil & Gas",
      indChem: "Chemical",
      indMed: "Medical",
      indEnergy: "Energy",
      ctaHead: "Your Industrial Sourcing Starts Here",
      ctaLead: "Pick the right materials, send your request — answered within 24 working hours with transparent pricing and valid certificates.",
      ctaStart: "Start RFQ <span class=\"arrow\">→</span>",
      ctaContact: "Contact Engineering",
      prodH1: "Titanium Products Catalogue",
      prodLead: "13 reference product forms with a technical structure — filter by category, grade, standard and sourcing status. Every product carries its governing standard, typical grades and technical details.",
      resultsPrefix: "Results: ",
      resultsSuffix: " products",
      supSuffix: " suppliers",
      grH1: "Titanium Grades",
      grLead: "9 reference titanium grades — chemical composition, mechanical properties, applications and related standards. All technical values are published ASTM reference data.",
      priceSecH2: "Titanium Grade Price Reference Table (2026)",
      priceSecLead: "Reference price ranges with China FOB markers for 2026 — indicators for guidance, not offers.",
      priceSecNote: "Source: 2026 market analysis — reference indicators, not an offer to sell.",
      specSecH2: "Specialty Alloys — Aerospace / Medical",
      specSecLead: "Beyond the 9 core reference grades, a wide family of specialty alloys covers demanding applications in aerospace and medical fields.",
      thGrade: "Grade / Alloy",
      thTechName: "Technical name",
      thMainApp: "Main application",
      thRange: "2026 reference range",
      thStd: "Common standard",
      stdH1: "Reference ASTM Standards",
      stdLead: "8 technical ASTM standards governing titanium product manufacturing and inspection — with scope, edition and applicable products.",
      indH1: "Titanium Industries & Applications",
      indLead: "8 key industries where titanium and its alloys play a critical role — with typical grades, standards and applications.",
      supH1: "Complete Database of 108 Titanium Suppliers",
      supLead: "Verified database of titanium suppliers, stockists and traders across 19 countries — with country, supply-chain role, phone, email and website.",
      hsSupp: "Verified suppliers",
      hsCnt: "Countries in database",
      hsIr: "Iran-based suppliers",
      hsEu: "EU stockists",
      supLabelRegion: "Region",
      supLabelCountry: "Country",
      supLabelSpec: "Product specialty",
      supFormNote: "Filters update the database in real time.",
      supThCity: "Country / City",
      supThName: "Supplier name",
      supThRole: "Chain role",
      supThPhone: "Phone",
      supThEmail: "Email",
      supThWeb: "Website",
      supThProducts: "Products / titanium grades",
      docH1: "Technical Document Library",
      docLead: "Datasheets, catalogues, quality checklists, RFQ templates and industry brochures — the platform's technical document hub.",
      docNote: "<strong>Note:</strong> Technical documents are prepared from ASTM reference data and the 2026 market report.",
      artH1: "Titanium Technical Articles",
      artLead: "Engineering guides, standard reviews, quality handbooks and market analysis — data-driven content.",
      ctLead: "For RFQs, technical guidance or supply-chain collaboration, get in touch with the BEHINTECK technical team. All requests answered within 24 working hours.",
      ctFormTitle: "Contact Form",
      ctSubject: "Subject",
      ctOpt1: "Price inquiry & purchase",
      ctOpt2: "Technical guidance / grade selection",
      ctOpt3: "Supply-chain collaboration",
      ctOpt4: "Technical support & inspection",
      ctOpt5: "Other",
      ctSent: "Your message was submitted successfully. We will contact you shortly.",
      ctSentShort: " Message sent ✓",
      ctTel: "Phone",
      ctHours: "Saturday–Thursday · 9:00–18:00",
      ctEmailL: "Email",
      ctResp: "24-hour response",
      ctWaL: "WhatsApp",
      ctWa: "Live technical support",
      ctAddrL: "Address",
      ctAddr: "Tehran, industrial district<br><span style=\"font-weight:400;font-size:.85rem;color:var(--txt-mute);\">BEHINTECK technical office</span>",
      ctPrefer: "<strong>Prefer a formal quote?</strong> Use the dedicated RFQ form instead of a general message so your request gets a specialized technical review.",
      ctGo: "Go to RFQ form <span class=\"arrow\">→</span>",
      rfqFormTag: "RFQ · Form",
      rfqSelectPh: "— Select —",
      rfqFraud: "<strong>Avoid fraud:</strong> always state the governing standard (ASTM/AMS), grade, dimensions and certification level precisely. Every request gets a transparent answer with valid documents.",
      rfqClearBtn: "Clear request",
      rfqQuick: "Quick add · Weight estimate",
      rfqOptRound: "Round Bar",
      rfqOptSheet: "Sheet / Plate",
      rfqOptTube: "Pipe / Tube",
      rfqLen: "Length / qty",
      rfqCheck: "Checklist",
      rfqCheckPh: "Before you send",
      rfqChk1: " State the governing standard and grade precisely (ASTM B265/B348/B338...)",
      rfqChk2: " Include dimensions, length and requested quantity (MOQ)",
      rfqChk3: " Ask about prepayment, settlement and inspection options (SGS/BV/PMI)",
      rfqChk4: " Require MTC 3.1 certification and XRF testing",
      abH1: "BEHINTECK — the specialty platform for<br><em>Titanium & Specialty Alloys</em>",
      abLead: "We are an independent B2B platform combining metallurgical expertise, balanced sourcing across the titanium chain and full industrial-purchasing transparency.",
      abRoleH2: "Our Role in the Titanium Chain",
      abRoleLead: "BEHINTECK sits at the mid-chain junction — connecting upstream producers (sponge, billet, forgings) with downstream industrial customers (petrochemical, aerospace, medical, power). Our focus is <strong>accurate technical data</strong>, a <strong>verified supply network</strong> and a <strong>transparent RFQ process</strong>.",
      abFs1t: "Reference technical catalogue",
      abFs1p: "13 product forms, 9 grades, 8 ASTM standards and 8 key industries with standard-based technical data.",
      abFs2t: "Supply network",
      abFs2p: "Complete database of 108 verified suppliers across 19 countries — producers, stockists and traders.",
      abFs3t: "Trust process",
      abFs3p: "MTC 3.1 certification, PMI/XRF testing, transparent price ranges and 24-hour RFQ responses.",
      abPrinH2: "Our Four Core Principles",
      abPr1t: "Technical Accuracy",
      abPr1p: "Every technical value is based on a standard reference and a verifiable source.",
      abPr2t: "Price Transparency",
      abPr2p: "Indicator price ranges with origin (FOB/CIF) and supply terms stated.",
      abPr3t: "Validation",
      abPr3p: "MTC 3.1 mandatory, non-destructive PMI/XRF testing and third-party inspection available.",
      abPr4t: "Responsiveness",
      abPr4p: "RFQs answered within 24 working hours with technical and commercial proposals.",
      abWhyH2: "Why Titanium, and Why Now?",
      abWhyLead: "The global titanium market is valued at around USD 29.8 billion in 2026 and growing at 6.1% through 2030. Global metal demand in 2026 exceeds 238.8 kt, of which 69.4% is alloys. Despite local ilmenite deposits, most titanium sections are sourced through China, Dubai and Istanbul corridors — creating major opportunities in chain renewal and transparent buying platforms.",
      abBtn: "Start an RFQ <span class=\"arrow\">→</span>",
      abRegionH2: "Regional Supply-Chain Analysis",
      abRegionLead: "Each region in the titanium chain has its own role, advantages and verification conditions. This analysis is estimated from the master database.",
      abRoadH2: "18-Month Execution Plan (R&D Scenario)",
      abRoadLead: "Execution phases with timelines, key actions and budgeting for two scenarios (lean startup and industrial R&D center).",
      abActH2: "First 90-Day Action Plan",
      abDataH2: "Reference Sources & QA Notes",
      abDataLead: "Every technical value on this platform is tied to a reference source with its verification status recorded. Unverifiable values are never shown as confirmed.",
      abSrcH2: "Reference Sources",
      abQaH2: "QA Notes",
      abCtaH2: "Let's Advance Your Titanium Project with Engineering Precision",
      abCtaLead: "From RFQ to certified supply — an industrial teammate beside you.",
      abCtaBtn: "Request a Quote <span class=\"arrow\">→</span>",
      abCtaContact: "Contact Us",
      thFaz: "Phase",
      thPeriod: "Timeline",
      thActions: "Key actions",
      thBudgetA: "Scenario A budget",
      thBudgetB: "Scenario B budget",
      thSource: "Source",
      thType: "Type",
      thReview: "Review",
      roleLabel: "Role: ",
      keyCenters: "Key locations:",
      outputChip: "Output",
      notFound: "Item not found",
      artNotFound: "Article not found",
      backToCatalog: "Back to catalogue",
      backToGrades: "Back to grade list",
      backToStdList: "Back to standards list",
      backToIndustries: "Back to industries",
      backToArticles: "Back to articles",
      refEyebrow: "Technical reference",
      alertRef: "<strong>Technical reference list:</strong> this page is part of the reference catalogue and does not represent stock or a supply guarantee. Sourcing status is announced after final confirmation.",
      gradesUnit: "grades",
      policyTag: "Policy",
      linksTag: "Links",
      special: "Special",
      priceTag: "Price index · 2026",
      fobTag: "China FOB",
      refRange: "Reference range",
      priceAlert: "No reference price for this grade in the sources report — contact our technical team for an exact quote.",
      mechTitle: "Mechanical data",
      heatKey: "Heat condition",
      chemTitle: "Chemical composition",
      typeKey: "Type",
      dataTitle: "Data status",
      dataNote: "Published standard reference values (minimum/typical). This page is not a material or stock guarantee; contact our technical team for a firm commitment.",
      stdDataTitle: "Standard data",
      keyCode: "Code",
      keyPub: "Publisher",
      keyEd: "Edition",
      keyScope: "Scope",
      notesTitle: "Notes",
      keyNote: "Reference note",
      keyFull: "Full text",
      keySrc: "Source",
      noProds: "This standard applies mainly to titanium fittings and welded parts.",
      relatedTitle: "Related standards",
      nextTag: "Next",
      docsTag: "Docs",
      stdRfqNote: "To request products under this standard, fill in the RFQ form and reference this standard in the description.",
      indRfqNote: "To source titanium materials for this industry, send your RFQ mentioning the application and required standards.",
      indDocsNote: "For deeper reading, download related brochures and datasheets from the document library.",
      artRfqNote: "To request materials covered by this article, send your technical RFQ.",
      productInvalid: "Invalid product code.",
      verificationTag: "Verification",
      sourceLink: "Source ↗",
      brandSub: "Titanium & Specialty Alloys",
      status: "Status",
      abEyeRegion: "Region Strategy",
      abEyeRoad: "R&D Roadmap",
      abEyeAct: "90-Day Action Plan",
      abEyeData: "Data Integrity",
      grEyeMarket: "Market 2026",
      grEyeSpecial: "Specialty Alloys"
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
      '<a class="brand" href="index.html"><span class="brand-mark"><span>B</span></span>' +
      '<span class="brand-text"><span class="brand-name">BEHINTECK</span><span class="brand-sub" data-i18n="brandSub">تیتانیوم و آلیاژهای خاص</span></span></a>' +
      '<nav class="main-nav">' + links + "</nav>" +
      '<div class="header-tools">' +
      '<a class="btn btn-gold btn-sm btn-rfq" href="rfq.html">RFQ</a>' +
      '<button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle theme">' + (theme === "dark" ? SUN : MOON) + '</button>' +
      '<button class="lang-toggle" id="langToggle" type="button">' +
      '<span class="lt-arrow">⇄</span>' + next + "</button>" +
      '<button class="menu-btn" id="menuBtn" type="button" aria-label="Menu"><span></span></button>' +
      "</div></div></header>";
  }

  function footerHTML() {
    var yr = new Date().getFullYear();
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark"><span>B</span></span>' +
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
      '<span>Dark Navy #0B111C · Signal Red #E84032</span></div>' +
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
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      localStorage.setItem("bh-theme", theme);
      applyTheme();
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
    var hEls = document.querySelectorAll("[data-i18n-html]");
    for (var k = 0; k < hEls.length; k++) {
      hEls[k].innerHTML = t(hEls[k].getAttribute("data-i18n-html"));
    }
    var ti = document.querySelector("title[data-i18n-title]");
    if (ti) ti.textContent = t(ti.getAttribute("data-i18n-title"));
    var md = document.querySelector('meta[name="description"][data-i18n-content]');
    if (md) md.setAttribute("content", t(md.getAttribute("data-i18n-content")));
  }

  /* ---------- theme (day / night) ---------- */
  var SUN = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4A8.6 8.6 0 1 1 10.6 3.4a7 7 0 0 0 10 10z"/></svg>';
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggle");
    if (btn) btn.innerHTML = theme === "dark" ? SUN : MOON;
  }
  window.BEHINTECK_THEME = {
    get: function () { return theme; },
    set: function (v) { theme = v; localStorage.setItem("bh-theme", theme); applyTheme(); },
    apply: applyTheme
  };

  /* ---------- helpers ---------- */
  function find(kind, id) {
    var arr = (D && D[kind]) || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  window.BEHINTECK_HELP = { find: find, t: t };

  function gradeById(id) { return find("grades", id); }
  function stdByCode(code) {
    var st = ((D && D.standards) || []).filter(function (s) { return s.code === code; })[0];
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
    applyTheme();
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
