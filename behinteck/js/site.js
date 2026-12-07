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
      /* Material Explorer homepage */
      alMenu: "فهرست ناوبری",
      alSkip: "رفتن به کاتالوگ",
      alEdition: "تیتانیوم · مجموعه صنعتی",
      alSourcing: "تأمین مهندسی‌شده",
      alHeroEyebrow: "سبک‌تر. مقاوم‌تر. دقیق‌تر.",
      alHeroTitle: "مهندسی،<br>از <em>ماده</em><br>آغاز می‌شود.",
      alHeroLead: "تیتانیوم و آلیاژهای خاص برای ایده‌هایی که باید در سخت‌ترین شرایط دوام بیاورند. شکل را انتخاب کنید؛ مسیر تأمین را با هم می‌سازیم.",
      alExploreAll: "کاوش در تمام محصولات",
      alHeroNote: "نسبت استحکام به وزن بالا. امکان‌هایی فراتر از انتظار.",
      alDensityNote: "g/cm³ · چگالی اسمی Ti خالص",
      alTrace: "ردیابی و مستندات",
      alInspect: "بررسی مشخصات",
      alScrollHint: "اسکرول برای کاوش · بکشید تا بچرخد",
      alPrev: "محصول قبلی",
      alNext: "محصول بعدی",
      alSkipExplorer: "رفتن به بخش کیفیت ↘",
      alBenchEyebrow: "دقت، قبل از تحویل",
      alBenchLabel: "فراتر از یک گواهی.",
      alBenchTitle: "اعتماد،<br>لایه به لایه.",
      alBenchLead: "از انتخاب گرید و تطبیق استاندارد تا بررسی مستندات و الزامات بازرسی؛ هر درخواست، یک مسئله مهندسی است. نه فقط یک ردیف در فهرست خرید.",
      alQuality1: "انتخاب گرید متناسب با کاربرد",
      alQuality2: "تطبیق مشخصات ASTM و الزامات پروژه",
      alQuality3: "هماهنگی گواهی MTC و بازرسی PMI/XRF",
      alQualityLink: "رویکرد ما به کیفیت",
      alStatGrades: "گرید تیتانیوم در کاتالوگ",
      alStatProducts: "فرم محصول",
      alStatIndustries: "حوزه صنعتی",
      alStatStandards: "استاندارد مرجع",
      alCatalogEyebrow: "فرم‌های متفاوت. یک استاندارد دقت.",
      alCatalogLabel: "انتخاب بعدی شما",
      alCatalogTitle: "ماده، به شکل ایده شما.",
      alFullCatalog: "کاتالوگ فنی کامل",
      alAvailability: "نمایش محصول به معنی موجودی قطعی نیست. گرید، ابعاد، گواهی و زمان تحویل در استعلام نهایی تأیید می‌شوند.",
      alConsultEyebrow: "از مشخصات تا راه‌حل",
      alConsultLabel: "یک گفت‌وگوی فنی، یک شروع دقیق.",
      alConsultTitle: "پروژه بعدی،<br>از اینجا.",
      alConsultLead: "کاربرد، ماده یا چالش خود را بگویید. خلاصه‌ی نیاز شما را برای ادامه در فرم استعلام آماده می‌کنیم.",
      alContactTeam: "ارتباط با تیم BEHINTECK",
      alName: "نام و نام خانوادگی",
      alEmail: "ایمیل کاری",
      alTopic: "موضوع گفت‌وگو",
      alTopicMaterial: "انتخاب ماده و گرید",
      alTopicSourcing: "تأمین و استعلام محصول",
      alTopicQuality: "استاندارد و بازرسی",
      alPreferredDate: "تاریخ پیشنهادی (اختیاری)",
      alBrief: "کمی درباره پروژه",
      alLocalNote: "این مرحله فقط پیش‌نویس محلی می‌سازد؛ جلسه یا درخواستی هنوز ارسال و تأیید نمی‌شود.",
      alPrepare: "آماده‌سازی درخواست",
      alBackTop: "بازگشت به بالا ↑",
      alQuoteDraft: "پیش‌نویس استعلام",
      alReviewQuote: "بازبینی و ادامه استعلام",
      alClose: "بستن",
      alZoom: "بزرگ‌نمایی تصویر",
      alStandard: "استاندارد",
      alDimensions: "بازه ابعاد",
      alSelectGrade: "گرید موردنیاز",
      alExtraInspection: "درخواست بازرسی تکمیلی PMI/XRF",
      alDrawerNote: "قیمت و شرایط تأمین پس از بررسی فنی اعلام می‌شود. الزامات گواهی در استعلام تأیید خواهند شد.",
      alProductPage: "صفحه فنی محصول",
      alSuccessTitle: "پیش‌نویس شما آماده است.",
      alSuccessLead: "خلاصه پروژه روی همین دستگاه ذخیره شد. برای بازبینی و تکمیل درخواست به فرم استعلام بروید. هنوز درخواستی ارسال نشده است.",
      alDialAria: "کاوشگر محصولات؛ کلیدهای جهت برای انتخاب محصول",
      alProductsAria: "انتخاب محصول",
      alCategoriesAria: "دسته‌های محصولات",
      alPhotoAria: "تصویر بزرگ محصول",
      alFilterAll: "همه محصولات",
      alFilterSolid: "میلگرد",
      alFilterFlat: "ورق و صفحه",
      alFilterHollow: "لوله",
      alFilterSpecial: "بیلت، فورج و بیشتر",
      alConfigure: "انتخاب گرید و افزودن به استعلام",
      alGradesUnit: "گرید",
      alQuoteEmpty: "هنوز محصولی انتخاب نکرده‌اید.",
      alRemove: "حذف",
      alStorageError: "ذخیره پیش‌نویس ممکن نیست. دسترسی ذخیره‌سازی مرورگر را بررسی کنید.",
      alConsultDraftName: "خلاصه درخواست مشاوره فنی",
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
      matHead: "خانواده‌های مواد",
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
      engHead: "مهندسی",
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
      grEyeSpecial: "Specialty Alloys · آلیاژهای ویژه",
      navMaterials: "مواد",
      navGradesStd: "گریدها و استانداردها",
      navSearch: "جستجوی پیشرفته",
      navEngineering: "مهندسی",
      navManufacturing: "فرآیند تولید",
      navQuality: "کیفیت و آزمون",
      navResources: "منابع",
      navCompany: "شرکت",
      navCapabilities: "توانمندی‌ها",
      navCareers: "فرصت‌های شغلی",
      ftCompany: "شرکت",
      ftMaterialsProducts: "مواد و محصولات",
      ftResources: "منابع",
      ftNewsletter: "مشترک خبرنامه شوید",
      ftEmailPh: "ایمیل شما",
      ftSubscribed: "عضویت شما ثبت شد ✓",
      ftPrivacy: "حریم خصوصی",
      ftTerms: "شرایط و ضوابط",
      ftDisclaimer: "سلب مسئولیت",
      ftRights: "تمامی حقوق محفوظ است.",
      ftArticles: "مقالات فنی",
      ftDatasheets: "دیتاشیتها",
      ftStandardsLib: "کتابخانه استانداردها",
      ftCatalogues: "کاتالوگ‌ها",
      ftGuides: "راهنماها",
      statYears: "سال تجربه",
      statProducts: "محصول و گرید",
      statCountries: "کشور",
      tiHead: "هوش فنی",
      tiLead: "داده‌های عمیق مواد، استانداردها، خواص و بینش‌های مهندسی برای انتخاب و کاربرد مطمئن.",
      tiBtn: "کاوش در هوش فنی",
      ctaBandHead: "مواد یا نیاز تأمین دارید؟",
      ctaBandLead: "از تیم ما پشتیبانی تخصصی، تأمین رقابتی و پاسخ سریع بگیرید.",
      ctaBandBtn: "ارسال استعلام شما",
      famHead: "خانواده‌های مواد",
      famLead: "دسته‌های مواد پرمیوم ما را برای کاربردهای صنعتی کاوش کنید.",
      indAuto: "خودرو",
      rfqStep1: "مشخصات",
      rfqStep2: "بازبینی",
      rfqStep3: "ارسال",
      rfqCatLabel: "دسته محصول",
      rfqCatPh: "انتخاب کنید…",
      rfqCatTi: "تیتانیوم",
      rfqCatAl: "آلومینیوم",
      rfqCatNi: "آلیاژ نیکل",
      rfqCatSs: "فولاد ضدزنگ",
      rfqCatCu: "مس و برنز",
      rfqCatOther: "سایر",
      rfqGradeLabel: "گرید / ماده",
      rfqQtyLabel: "تعداد / مقدار",
      rfqDetailsLabel: "جزئیات",
      rfqAttach: "پیوست فایل",
      rfqDrop: "درگ فایل‌ها یا برای انتخاب کلیک کنید",
      rfqDropHint: "PDF، JPG، PNG — حداکثر ۱۰ مگابایت هر فایل",
      rfqNote: "فایل‌ها فقط در مرورگر شما بررسی می‌شوند و چیزی آپلود نمی‌شود.",
      rfqContinue: "ادامه: بازبینی",
      rfqBack: "بازگشت",
      rfqErrCat: "دسته محصول را انتخاب کنید.",
      rfqErrQty: "مقدار را وارد کنید.",
      rfqDraftNote: "استعلام ذخیره‌شده از صفحه محصولات بازیابی شد.",
      tyTitle: "استعلام دریافت شد | BEHINTECK",
      tyHead: "استعلام شما دریافت شد!",
      tyLead: "از ارسال استعلام شما متشکریم. کارشناسان ما ظرف ۲۴ ساعت کاری با شما تماس خواهند گرفت.",
      tyRef: "شماره پیگیری",
      tyCopy: "برای کپی روی شماره کلیک کنید.",
      tyNew: "ارسال استعلام جدید",
      tyHome: "بازگشت به خانه",
      navMatEng: "مهندسی مواد",
      navAudit: "ممیزی زنجیره تأمین",
      navDocs: "مستندات فنی",
      matCuDesc: "مس و برنزهای صنعتی با رسانایی بالا برای الکتروتکنیک و تجهیزات.",
      mtiFormsP: "میلگرد • ورق و صفحه • لوله و تیوب • سیم • فورج • پودر",
      mtiAppsP: "هوافضا (ساختار و موتور)، پزشکی (ایمپلنت و ابزار جراحی)، شیمیایی و پتروشیمی، نفت و گاز، تجهیزات ورزشی و دریایی.",
      engDocsH: "مستندات فنی",
      engDocsP: "MTC 3.1، گزارش PMI/XRF، گزارش NDT، دیتاشیت‌ها و بسته‌های مستندات تحویل برای هر سفارش.",
      resCatP: "کاتالوگ‌های محصولات و بروشورهای فنی BEHINTECK برای دانلود.",
      spVal1: "۱۹ کشور — شبکه تأمین آسیا، اروپا و خاورمیانه",
      spVal2: "اسفنج و بلوم تیتانیوم، ورق و میلگرد آلیاژهای خاص",
      spVal3: "ISO 9001، AS9100، PED، MTC 3.1",
      spVal4: "۲۵+ سال — ۱۰۰۰+ سفارش موفق",
      matPageTitle: "خانواده‌های مواد | BEHINTECK",
      mtiPageTitle: "تیتانیوم | BEHINTECK",
      gsPageTitle: "گریدها و استانداردها | BEHINTECK",
      engPageTitle: "مهندسی | BEHINTECK",
      resPageTitle: "منابع | BEHINTECK",
      coPageTitle: "درباره ما | BEHINTECK",
      carPageTitle: "فرصت‌های شغلی | BEHINTECK",
      manPageTitle: "زنجیره تأمین و تولید | BEHINTECK",
      qPageTitle: "کیفیت و گواهی | BEHINTECK",
      spPageTitle: "نمایه تأمین‌کننده | BEHINTECK",
      termsPageTitle: "شرایط استفاده | BEHINTECK",
      privacyPageTitle: "حریم خصوصی | BEHINTECK",
      discPageTitle: "سلب مسئولیت | BEHINTECK",
      smPageTitle: "نقشه سایت | BEHINTECK",
      rfqHead: "ارسال استعلام",
      rfqLead: "مشخصات مواد و نیازمندی‌های خود را ارسال کنید؛ کارشناسان ما با بهترین قیمت و زمان تحویل پاسخ می‌دهند.",
      rfqSubmit: "ارسال استعلام",
      rfqDesc: "ارسال استعلام خرید مواد در سه مرحله: مشخصات، بازبینی و ارسال — با پیوست فایل فنی.",
      rfqDetailsPh: "شکل محصول، ابعاد، استاندارد، گواهی‌ها، زمان تحویل و…",
      navSuppliers: "نمایه تأمین‌کننده",
      matLead: "چهار خانواده اصلی مواد BEHINTECK با پوشش کامل اشکال، گریدها و استانداردهای بین‌المللی.",
      matTiDesc: "تیتانیوم خالص و آلیاژهای آن برای هوافضا، پزشکی و صنایع شیمیایی — با MTC 3.1 و PMI.",
      matAlDesc: "آلیاژهای آلومینیوم ۶xxx و ۷xxx با استحکام بالا برای ساختار و حمل‌ونقل.",
      matNiDesc: "اینکانل، هاستلی و مونل برای محیط‌های خورنده و دمای بالا.",
      matSsDesc: "فولادهای ضدزنگ آستنیتی، فریتی و دوپلکس برای فرآیند، غذا و دریا.",
      mtiHead: "تیتانیوم",
      mtiLead: "میلگرد، ورق، لوله، سیم و فورج تیتانیوم از گریدهای CP تا Ti-6Al-4V — تأمین با گواهی و بازرسی.",
      mtiGradesHead: "گریدهای پرکاربرد",
      mtiThGrade: "گرید",
      mtiThUns: "UNS",
      mtiThUse: "کاربرد شاخص",
      mtiUse1: "مهندسی عمومی و خورندگی",
      mtiUse2: "شیمیایی و دریایی",
      mtiUse3: "هوافضا و ساختار",
      mtiUse4: "پزشکی (ایمپلنت)",
      mtiUse5: "نفت و گاز",
      mtiFormsHead: "اشکال عرضه",
      mtiAppsHead: "کاربردها",
      mtiCta: "درخواست قیمت تیتانیوم",
      gsHead: "گریدها و استانداردها",
      gsLead: "جستجوی گرید، مشاهده خواص و دسترسی به استانداردهای مرتبط ASTM، EN و ISO.",
      gsSearchPh: "جستجوی گرید… مثلاً Gr.2، 316، Inconel 625",
      gsNoRes: "موردی یافت نشد.",
      gsStdHead: "استانداردهای مرجع",
      engLead: "پشتیبانی فنی BEHINTECK در انتخاب ماده، انطباق استاندارد و راستی‌آزمایی زنجیره تأمین.",
      engC1t: "انتخاب ماده",
      engC1p: "مقایسه گریدها بر اساس خواص، دما، خوردگی و بودجه.",
      engC2t: "انطباق استاندارد",
      engC2p: "تأیید ASTM، EN، ISO و دامنه‌های اجرایی قبل از سفارش.",
      engC3t: "تحلیل شکست",
      engC3p: "بررسی علت شکست قطعات و پیشنهاد جایگزین.",
      engC4t: "ممیزی تأمین",
      engC4p: "ارزیابی تأمین‌کنندگان و شفافیت زنجیره مواد.",
      resHead: "منابع",
      resLead: "مقالات، دیتاشیت‌ها، کتابخانه استانداردها و راهنماهای فنی BEHINTECK.",
      resC1t: "مقالات فنی",
      resC1p: "تحلیل‌های تخصصی مواد و صنایع.",
      resC2t: "دیتاشیت‌ها",
      resC2p: "خواص، ابعاد و مشخصات فنی گریدها.",
      resC3t: "کتابخانه استانداردها",
      resC3p: "استانداردهای ASTM، EN و ISO مواد.",
      coHead: "درباره ما",
      coLead: "BEHINTECK پلتفرم تخصصی مواد پیشرفته و آلیاژهای خاص است؛ متصل‌کننده هوش فنی مواد به زنجیره تأمین صنایع.",
      coStory: "با بیش از ۲۵ سال تجربه در تأمین تیتانیوم و آلیاژهای خاص، به شرکای صنعتی در ۵۰+ کشور کمک می‌کنیم تا ماده درست را با گواهی معتبر و زمان تحویل قابل اتکا تهیه کنند.",
      coStatsHead: "در یک نگاه",
      carHead: "فرصت‌های شغلی",
      carLead: "به تیم BEHINTECK بپیوندید و در صنعت مواد پیشرفته اثر بگذارید.",
      carNoOpen: "فعلاً موقعیت شغلی خالی نداریم؛ رزومه خود را برای همکاری آینده بفرستید.",
      carMail: "ارسال رزومه",
      manHead: "زنجیره تأمین و تولید",
      manLead: "از کارخانه تا تحویل: شبکه تولید و تأمین BEHINTECK با کنترل کیفی در هر مرحله.",
      manP1t: "ذوب و نورد",
      manP1p: "تأمین از کارخانه‌های دارای گواهی ISO با کنترل ترکیب شیمیایی.",
      manP2t: "فورج و آنیل",
      manP2p: "شکل‌دهی و عملیات حرارتی بر اساس مشخصه سفارش.",
      manP3t: "ماشین‌کاری",
      manP3p: "برش، تراش و سوراخکاری قطعات نیمه‌ساخته.",
      manP4t: "پوشش و پرداخت",
      manP4p: "پولیش، پسیو و پوشش‌های محافظ برای کاربردهای خاص.",
      manP5t: "بازرسی",
      manP5p: "PMI، اولتراسونیک، مایع‌نافذ و صدور MTC 3.1.",
      qHead: "کیفیت و گواهی",
      qLead: "کیفیت BEHINTECK مستند، قابل ردیابی و مطابق استانداردهای بین‌المللی است.",
      qC1t: "ISO 9001",
      qC1p: "سیستم مدیریت کیفیت در تمام فرآیندها.",
      qC2t: "گواهی MTC 3.1",
      qC2p: "گواهی آزمون مطابق EN 10204 برای هر بار تحویل.",
      qC3t: "بازرسی PMI/XRF",
      qC3p: "تأیید ترکیب شیمیایی در انبار و محل پروژه.",
      qC4t: "NDT",
      qC4p: "آزمون‌های غیرمخرب اولتراسونیک و مایع‌نافذ.",
      spHead: "نمایه تأمین‌کننده",
      spLead: "پروفایل تأمین‌کنندگان راستی‌آزمایی‌شده با سوابق عملکرد، ظرفیت و گواهی‌ها.",
      spVerified: "تأمین‌کننده راستی‌آزمایی‌شده",
      spCat1: "کشور و حوزه فعالیت",
      spCat2: "محصولات کلیدی",
      spCat3: "گواهی‌ها",
      spCat4: "سابقه عملکرد",
      smHead: "نقشه سایت",
      smLead: "همه صفحات BEHINTECK در یک نگاه.",
      smProducts: "محصولات",
      smTechnical: "فنی",
      smCompanyCol: "شرکت",
      smLegal: "قانونی",
      termsHead: "شرایط استفاده",
      termsLead: "آخرین به‌روزرسانی: دسامبر ۲۰۲۵",
      termsS1h: "پذیرش شرایط",
      termsS1p: "با استفاده از وب‌سایت BEHINTECK این شرایط را می‌پذیرید. در صورت موافق نبود، لطفاً از وب‌سایت استفاده نکنید.",
      termsS2h: "محتوای فنی",
      termsS2p: "اطلاعات گریدها و استانداردها جنبه عمومی دارد و جایگزین مشخصه فنی رسمی یا مشاوره مهندسی نیست؛ تصمیم نهایی با خریدار است.",
      termsS3h: "سفارش‌ها",
      termsS3p: "استعلام‌ها غیرالزام‌آورند؛ قرارداد پس از تأیید پیش‌فاکتور و شرایط پرداخت منعقد می‌شود.",
      privacyHead: "حریم خصوصی",
      privacyLead: "آخرین به‌روزرسانی: دسامبر ۲۰۲۵",
      privacyS1h: "داده‌های جمع‌آوری‌شده",
      privacyS1p: "فقط اطلاعاتی را که خودتان در فرم استعلام وارد می‌کنید (نام، تماس، جزئیات سفارش) نگه می‌داریم. فایل‌های پیوست آپلود نمی‌شوند.",
      privacyS2h: "استفاده از داده‌ها",
      privacyS2p: "داده‌های شما صرفاً برای پاسخ به استعلام و بهبود خدمات استفاده می‌شود و در اختیار اشخاص ثالث فروخته نمی‌شود.",
      privacyS3h: "حقوق شما",
      privacyS3p: "می‌توانید درخواست دسترسی، اصلاح یا حذف داده‌های خود را از طریق صفحه تماس ثبت کنید.",
      discHead: "سلب مسئولیت",
      discLead: "آخرین به‌روزرسانی: دسامبر ۲۰۲۵",
      discS1p: "محتوای این وب‌سایت «به‌صورت همانند» ارائه می‌شود؛ BEHINTECK دقت، کامل بودن یا به‌روز بودن آن را تضمین نمی‌کند.",
      discS2p: "لینک‌های خارجی برای راحتی شماست؛ مسئولیت محتوای سایت‌های ثالث بر عهده صاحبان آن‌هاست.",
      discS3p: "استفاده از اطلاعات فنی این سایت به مسئولیت خودتان است؛ برای تصمیمات حیاتی از مشاوره مهندسی تخصصی کمک بگیرید.",
      ftMadeBy: "ساخته شده توسط",
      crRole: "سازنده و توسعه‌دهنده پلتفرم BEHINTECK",
      crBio: "طراح و توسعه‌دهنده وب‌سایت‌های صنعتی B2B با تمرکز بر تجربه کاربری، داده‌های فنی و زنجیره تأمین مواد.",
      crSk1: "توسعه وب",
      crSk2: "طراحی رابط کاربری",
      crSk3: "مهندسی نرم‌افزار",
      crSk4: "داده‌های فنی",
      crMail: "ایمیل",
      crWa: "واتساپ"
    },
    en: {
      /* Material Explorer homepage */
      alMenu: "Navigation menu",
      alSkip: "Skip to catalog",
      alEdition: "TITANIUM · INDUSTRIAL COLLECTION",
      alSourcing: "ENGINEERED SOURCING",
      alHeroEyebrow: "LIGHTER. STRONGER. MORE PRECISE.",
      alHeroTitle: "Engineering<br>begins with<br><em>the material.</em>",
      alHeroLead: "Titanium and specialty alloys for ideas built to withstand the extraordinary. Choose the form. We’ll engineer the sourcing journey.",
      alExploreAll: "Explore the collection",
      alHeroNote: "Exceptional strength-to-weight. Possibilities beyond convention.",
      alDensityNote: "g/cm³ · nominal pure Ti density",
      alTrace: "TRACEABILITY & DOCUMENTATION",
      alInspect: "Inspect material",
      alScrollHint: "SCROLL TO EXPLORE · DRAG TO ROTATE",
      alPrev: "Previous product",
      alNext: "Next product",
      alSkipExplorer: "SKIP TO THE STANDARD ↘",
      alBenchEyebrow: "PRECISION, BEFORE DELIVERY",
      alBenchLabel: "MORE THAN A CERTIFICATE.",
      alBenchTitle: "Confidence.<br>Layer by layer.",
      alBenchLead: "From grade selection and standards alignment to documentation and inspection requirements. Every request is an engineering challenge. Not just a line on a purchase order.",
      alQuality1: "Application-led grade selection",
      alQuality2: "ASTM & project specification alignment",
      alQuality3: "MTC documentation & PMI/XRF coordination",
      alQualityLink: "Our approach to quality",
      alStatGrades: "TITANIUM GRADES IN THE CATALOG",
      alStatProducts: "PRODUCT FORMS",
      alStatIndustries: "INDUSTRIES SERVED",
      alStatStandards: "REFERENCE STANDARDS",
      alCatalogEyebrow: "DIFFERENT FORMS. ONE STANDARD.",
      alCatalogLabel: "YOUR NEXT MATERIAL",
      alCatalogTitle: "Material. In the shape of your idea.",
      alFullCatalog: "Full technical catalog",
      alAvailability: "Catalog inclusion does not imply confirmed stock. Grade, dimensions, certification and lead time are confirmed during quotation.",
      alConsultEyebrow: "FROM SPECIFICATION TO SOLUTION",
      alConsultLabel: "A TECHNICAL CONVERSATION. A PRECISE START.",
      alConsultTitle: "Your next project.<br>Starts here.",
      alConsultLead: "Tell us about the application, the material, or the challenge. We’ll prepare your brief to continue in the quotation form.",
      alContactTeam: "Contact the BEHINTECK team",
      alName: "Full name",
      alEmail: "Work email",
      alTopic: "Conversation topic",
      alTopicMaterial: "Material & grade selection",
      alTopicSourcing: "Product sourcing & quotation",
      alTopicQuality: "Standards & inspection",
      alPreferredDate: "Preferred date (optional)",
      alBrief: "A little about your project",
      alLocalNote: "This step creates a local draft only. No request is sent and no meeting is booked or confirmed.",
      alPrepare: "Prepare your request",
      alBackTop: "BACK TO TOP ↑",
      alQuoteDraft: "Quote draft",
      alReviewQuote: "Review & continue to RFQ",
      alClose: "Close",
      alZoom: "Enlarge product photo",
      alStandard: "STANDARD",
      alDimensions: "DIMENSIONS",
      alSelectGrade: "Required grade",
      alExtraInspection: "Request additional PMI/XRF inspection",
      alDrawerNote: "Pricing and sourcing terms follow technical review. Certification requirements are confirmed in the quotation.",
      alProductPage: "Technical product page",
      alSuccessTitle: "Your brief is ready.",
      alSuccessLead: "Your project brief is saved on this device. Continue to the RFQ form to review and complete it. Nothing has been sent yet.",
      alDialAria: "Material explorer; use arrow keys to select a product",
      alProductsAria: "Select product",
      alCategoriesAria: "Product categories",
      alPhotoAria: "Enlarged product photo",
      alFilterAll: "All materials",
      alFilterSolid: "Bar & rod",
      alFilterFlat: "Sheet & plate",
      alFilterHollow: "Pipe & tube",
      alFilterSpecial: "Billet, forging & more",
      alConfigure: "Select grade & add to quote",
      alGradesUnit: "GRADES",
      alQuoteEmpty: "No materials selected yet.",
      alRemove: "Remove",
      alStorageError: "Unable to save your draft. Check your browser storage settings.",
      alConsultDraftName: "Technical consultation brief",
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
      matHead: "Material Families",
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
      engHead: "Engineering",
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
      grEyeSpecial: "Specialty Alloys",
      navMaterials: "Materials",
      navGradesStd: "Grades & Standards",
      navSearch: "Advanced Search",
      navEngineering: "Engineering",
      navManufacturing: "Manufacturing",
      navQuality: "Quality & Testing",
      navResources: "Resources",
      navCompany: "Company",
      navCapabilities: "Capabilities",
      navCareers: "Careers",
      ftCompany: "Company",
      ftMaterialsProducts: "Materials & Products",
      ftResources: "Resources",
      ftNewsletter: "Subscribe to our newsletter",
      ftEmailPh: "Your email address",
      ftSubscribed: "You're subscribed ✓",
      ftPrivacy: "Privacy Policy",
      ftTerms: "Terms & Conditions",
      ftDisclaimer: "Disclaimer",
      ftRights: "All rights reserved.",
      ftArticles: "Technical Articles",
      ftDatasheets: "Datasheets",
      ftStandardsLib: "Standards Library",
      ftCatalogues: "Product Catalogues",
      ftGuides: "Guides",
      statYears: "Years Experience",
      statProducts: "Products & Grades",
      statCountries: "Countries",
      tiHead: "Technical Intelligence",
      tiLead: "In-depth material data, standards, properties and engineering insights for confident selection and application.",
      tiBtn: "Explore Technical Intelligence",
      ctaBandHead: "Have a Material or Sourcing Requirement?",
      ctaBandLead: "Get expert support, competitive supply and fast response from our team.",
      ctaBandBtn: "Submit Your RFQ",
      famHead: "Material Families",
      famLead: "Explore our premium material categories for industrial applications.",
      indAuto: "Automotive",
      rfqStep1: "Specifications",
      rfqStep2: "Review",
      rfqStep3: "Submit",
      rfqCatLabel: "Product Category",
      rfqCatPh: "Select…",
      rfqCatTi: "Titanium",
      rfqCatAl: "Aluminium",
      rfqCatNi: "Nickel Alloys",
      rfqCatSs: "Stainless Steel",
      rfqCatCu: "Copper & Bronze",
      rfqCatOther: "Other",
      rfqGradeLabel: "Grade / Material",
      rfqQtyLabel: "Quantity",
      rfqDetailsLabel: "Details",
      rfqAttach: "Attachments",
      rfqDrop: "Drag & drop files or click to browse",
      rfqDropHint: "PDF, JPG, PNG — max 10 MB per file",
      rfqNote: "Files are checked in your browser only; nothing is uploaded.",
      rfqContinue: "Continue to Review",
      rfqBack: "Back",
      rfqErrCat: "Please select a product category.",
      rfqErrQty: "Please enter a quantity.",
      rfqDraftNote: "A saved inquiry from the products pages was restored.",
      tyTitle: "Request Received | BEHINTECK",
      tyHead: "Your request has been received!",
      tyLead: "Thank you for your submission. Our team will contact you within 24 business hours.",
      tyRef: "Reference number",
      tyCopy: "Click the code to copy it.",
      tyNew: "Submit another RFQ",
      tyHome: "Back to home",
      navMatEng: "Materials Engineering",
      navAudit: "Supply Chain Audit",
      navDocs: "Technical Documentation",
      matCuDesc: "Industrial copper and bronzes with high conductivity for electronics and equipment.",
      mtiFormsP: "Round bar • Sheet & plate • Tube & pipe • Wire • Forgings • Powder",
      mtiAppsP: "Aerospace (structures & engines), medical (implants & surgical tools), chemical & petrochemical, oil & gas, sports equipment and marine.",
      engDocsH: "Technical Documentation",
      engDocsP: "MTC 3.1, PMI/XRF reports, NDT reports, datasheets and delivery documentation packs for every order.",
      resCatP: "BEHINTECK product catalogues and technical brochures available for download.",
      spVal1: "19 countries — supply network across Asia, Europe and the Middle East",
      spVal2: "Titanium sponge & billet, specialty alloy plate and bar",
      spVal3: "ISO 9001, AS9100, PED, MTC 3.1",
      spVal4: "25+ years — 1000+ successful orders",
      matPageTitle: "Material Families | BEHINTECK",
      mtiPageTitle: "Titanium | BEHINTECK",
      gsPageTitle: "Grades & Standards | BEHINTECK",
      engPageTitle: "Engineering | BEHINTECK",
      resPageTitle: "Resources | BEHINTECK",
      coPageTitle: "About Us | BEHINTECK",
      carPageTitle: "Careers | BEHINTECK",
      manPageTitle: "Supply Chain & Manufacturing | BEHINTECK",
      qPageTitle: "Quality & Certification | BEHINTECK",
      spPageTitle: "Supplier Profile | BEHINTECK",
      termsPageTitle: "Terms of Use | BEHINTECK",
      privacyPageTitle: "Privacy Policy | BEHINTECK",
      discPageTitle: "Disclaimer | BEHINTECK",
      smPageTitle: "Sitemap | BEHINTECK",
      rfqHead: "Request a Quote",
      rfqLead: "Send us your material specs and requirements; our team replies with the best price and lead time.",
      rfqSubmit: "Submit RFQ",
      rfqDesc: "Submit a material inquiry in three steps: specifications, review and submit — with technical file attachments.",
      rfqDetailsPh: "Product form, dimensions, standard, certificates, delivery time…",
      navSuppliers: "Supplier Profile",
      matLead: "BEHINTECK's four core material families with full coverage of forms, grades and international standards.",
      matTiDesc: "Commercially pure titanium and its alloys for aerospace, medical and chemical industries — with MTC 3.1 and PMI.",
      matAlDesc: "High-strength 6xxx and 7xxx aluminium alloys for structures and transportation.",
      matNiDesc: "Inconel, Hastelloy and Monel for corrosive and high-temperature environments.",
      matSsDesc: "Austenitic, ferritic and duplex stainless steels for process, food and marine duty.",
      mtiHead: "Titanium",
      mtiLead: "Titanium bar, plate, tube, wire and forgings from CP grades to Ti-6Al-4V — supplied with certification and inspection.",
      mtiGradesHead: "Common Grades",
      mtiThGrade: "Grade",
      mtiThUns: "UNS",
      mtiThUse: "Typical Use",
      mtiUse1: "General engineering & corrosion",
      mtiUse2: "Chemical & marine",
      mtiUse3: "Aerospace & structures",
      mtiUse4: "Medical (implants)",
      mtiUse5: "Oil & gas",
      mtiFormsHead: "Supply Forms",
      mtiAppsHead: "Applications",
      mtiCta: "Request Titanium Pricing",
      gsHead: "Grades & Standards",
      gsLead: "Search grades, view properties and access related ASTM, EN and ISO standards.",
      gsSearchPh: "Search grades… e.g. Gr.2, 316, Inconel 625",
      gsNoRes: "No results found.",
      gsStdHead: "Reference Standards",
      engLead: "BEHINTECK technical support in material selection, standards compliance and supply-chain verification.",
      engC1t: "Material Selection",
      engC1p: "Grade comparison by properties, temperature, corrosion and budget.",
      engC2t: "Standards Compliance",
      engC2p: "ASTM, EN, ISO and execution-range checks before ordering.",
      engC3t: "Failure Analysis",
      engC3p: "Root-cause review of failed parts with replacement guidance.",
      engC4t: "Supply Audit",
      engC4p: "Supplier assessment and materials supply-chain transparency.",
      resHead: "Resources",
      resLead: "Articles, datasheets, standards library and technical guides from BEHINTECK.",
      resC1t: "Technical Articles",
      resC1p: "Expert analysis of materials and industries.",
      resC2t: "Datasheets",
      resC2p: "Properties, dimensions and specifications of grades.",
      resC3t: "Standards Library",
      resC3p: "ASTM, EN and ISO material standards.",
      coHead: "About Us",
      coLead: "BEHINTECK is a specialized platform for advanced materials and specialty alloys — connecting materials intelligence with industrial supply chains.",
      coStory: "With over 25 years of experience supplying titanium and specialty alloys, we help industrial partners in 50+ countries source the right material with valid certification and reliable lead times.",
      coStatsHead: "At a Glance",
      carHead: "Careers",
      carLead: "Join the BEHINTECK team and make an impact in the advanced materials industry.",
      carNoOpen: "No open positions right now — send us your CV for future collaboration.",
      carMail: "Send your CV",
      manHead: "Supply Chain & Manufacturing",
      manLead: "From mill to delivery: BEHINTECK's production and supply network with quality control at every stage.",
      manP1t: "Melting & Rolling",
      manP1p: "Sourced from ISO-certified mills with chemistry control.",
      manP2t: "Forging & Annealing",
      manP2p: "Forming and heat treatment to order specification.",
      manP3t: "Machining",
      manP3p: "Cutting, turning and drilling of semi-finished parts.",
      manP4t: "Coating & Finishing",
      manP4p: "Polishing, passivation and protective coatings.",
      manP5t: "Inspection",
      manP5p: "PMI, ultrasonic, dye-penetrant and MTC 3.1 issuance.",
      qHead: "Quality & Certification",
      qLead: "BEHINTECK quality is documented, traceable and aligned with international standards.",
      qC1t: "ISO 9001",
      qC1p: "Quality management system across all processes.",
      qC2t: "MTC 3.1 Certification",
      qC2p: "EN 10204 test certificate with every delivery.",
      qC3t: "PMI/XRF Inspection",
      qC3p: "Chemistry verification in warehouse and on site.",
      qC4t: "NDT",
      qC4p: "Ultrasonic and dye-penetrant non-destructive testing.",
      spHead: "Supplier Profile",
      spLead: "Verified supplier profiles with performance records, capacity and certifications.",
      spVerified: "Verified Supplier",
      spCat1: "Country & Coverage",
      spCat2: "Key Products",
      spCat3: "Certifications",
      spCat4: "Performance Record",
      smHead: "Sitemap",
      smLead: "Every BEHINTECK page at a glance.",
      smProducts: "Products",
      smTechnical: "Technical",
      smCompanyCol: "Company",
      smLegal: "Legal",
      termsHead: "Terms of Use",
      termsLead: "Last updated: December 2025",
      termsS1h: "Acceptance",
      termsS1p: "By using the BEHINTECK website you accept these terms. If you do not agree, please refrain from using the site.",
      termsS2h: "Technical Content",
      termsS2p: "Grade and standards information is general in nature and does not replace an official specification or engineering advice; the buyer makes the final decision.",
      termsS3h: "Orders",
      termsS3p: "Inquiries are non-binding; a contract is formed after proforma and payment terms are confirmed.",
      privacyHead: "Privacy Policy",
      privacyLead: "Last updated: December 2025",
      privacyS1h: "Data We Collect",
      privacyS1p: "We only keep what you enter in the inquiry form (name, contact, order details). Attached files are not uploaded.",
      privacyS2h: "Use of Data",
      privacyS2p: "Your data is used solely to answer your inquiry and improve our services; it is never sold to third parties.",
      privacyS3h: "Your Rights",
      privacyS3p: "You may request access, correction or deletion of your data via the contact page.",
      discHead: "Disclaimer",
      discLead: "Last updated: December 2025",
      discS1p: "This website is provided 'as is'; BEHINTECK does not warrant its accuracy, completeness or freshness.",
      discS2p: "External links are provided for convenience; the content of third-party sites is the responsibility of their owners.",
      discS3p: "Use of the technical information on this site is at your own risk; seek specialized engineering advice for critical decisions.",
      ftMadeBy: "Made by",
      crRole: "Creator & Developer of BEHINTECK",
      crBio: "Designer and developer of B2B industrial websites focused on UX, technical data and materials supply chains.",
      crSk1: "Web Development",
      crSk2: "UI Design",
      crSk3: "Software Engineering",
      crSk4: "Technical Data",
      crMail: "Email",
      crWa: "WhatsApp"
    }
  };

  function t(key) { return (T[lang] && T[lang][key]) || (T.en[key] || key); }
  window.BEHINTECK_I18N = { t: t, lang: function () { return lang; } };

  /* ---------- header ---------- */
  var navItems = [
    { href: "materials.html", key: "navMaterials", match: ["material-titanium.html"], children: [
      { href: "material-titanium.html", key: "matTi" },
      { href: "materials.html#nickel", key: "matNi" },
      { href: "materials.html#aluminium", key: "matAl" },
      { href: "materials.html#copper", key: "matCu" },
      { href: "materials.html#stainless", key: "matSs" },
      { href: "suppliers.html", key: "suppliers" }
    ]},
    { href: "products.html", key: "products", match: ["product.html"] },
    { href: "grades-standards.html", key: "navGradesStd", match: ["grade.html", "standard.html", "grades.html", "standards.html"], children: [
      { href: "grades.html", key: "grades" },
      { href: "standards.html", key: "standards" }
    ]},
    { href: "industries.html", key: "industries", match: ["industry.html"] },
    { href: "engineering.html", key: "navEngineering", match: ["engineering.html"], children: [
      { href: "engineering.html", key: "navEngineering" },
      { href: "engineering.html#selection", key: "navMatEng" },
      { href: "engineering.html#audit", key: "navAudit" },
      { href: "engineering.html#docs", key: "navDocs" }
    ]},
    { href: "resources.html", key: "navResources", match: ["documents.html", "articles.html", "article.html"], children: [
      { href: "resources.html#datasheets", key: "ftDatasheets" },
      { href: "resources.html#standards-lib", key: "ftStandardsLib" },
      { href: "resources.html#catalogues", key: "ftCatalogues" },
      { href: "articles.html", key: "articles" }
    ]},
    { href: "company.html", key: "navCompany", match: ["about.html", "contact.html", "careers.html", "manufacturing.html", "quality.html", "supplier-profile.html"], children: [
      { href: "about.html", key: "about" },
      { href: "about.html#capabilities", key: "navCapabilities" },
      { href: "careers.html", key: "navCareers" },
      { href: "manufacturing.html", key: "navManufacturing" },
      { href: "quality.html", key: "navQuality" },
      { href: "supplier-profile.html", key: "navSuppliers" },
      { href: "contact.html", key: "contact" }
    ]}
  ];

  var SUBDIR = /\/(rfq|legal)\//.test(location.pathname);
  function hp(u) { return SUBDIR ? "../" + u : u; }

  function headerHTML() {
    var path = location.pathname.split("/").pop() || "index.html";
    var links = navItems.map(function (n) {
      var active = path === n.href || (n.match && n.match.indexOf(path) >= 0);
      if (!n.children) {
        return '<a href="' + hp(n.href) + '"' + (active ? ' class="active"' : "") + ">" + t(n.key) + "</a>";
      }
      var kids = n.children.map(function (c) {
        return '<a href="' + hp(c.href) + '"' + (path === c.href.split("#")[0] ? ' class="active"' : "") + ">" + t(c.key) + "</a>";
      }).join("");
      return '<div class="nav-item' + (active ? " active" : "") + '"><a href="' + hp(n.href) + '">' + t(n.key) + ' <span class="caret">\u25BE</span></a><div class="nav-drop">' + kids + "</div></div>";
    }).join("");
    var next = lang === "fa" ? "EN" : "\u0641\u0627\u0631\u0633\u06CC";
    return '<header class="site-header"><div class="wrap header-inner">' +
      '<a class="brand" href="' + hp("index.html") + '"><span class="brand-mark"><span>B</span></span>' +
      '<span class="brand-text"><span class="brand-name">BEHINTECK</span><span class="brand-sub" data-i18n="brandSub">تیتانیوم و آلیاژهای خاص</span></span></a>' +
      '<nav class="main-nav">' + links + "</nav>" +
      '<div class="header-tools">' +
      '<a class="hdr-search" href="' + hp("grades-standards.html") + '" aria-label="Search"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></a>' +
      '<button class="lang-toggle" id="langToggle" type="button"><span class="lt-arrow">\u21C4</span>' + next + "</button>" +
      '<a class="btn btn-gold btn-sm btn-rfq" href="' + hp("rfq.html") + '">' + t("getQuote") + ' <span class="arrow">\u2192</span></a>' +
      '<button class="menu-btn" id="menuBtn" type="button" aria-label="Menu"><span></span></button>' +
      "</div></div></header>";
  }

  function footerHTML() {
    var yr = new Date().getFullYear();
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><a class="brand" href="' + hp("index.html") + '"><span class="brand-mark"><span>B</span></span>' +
      '<span class="brand-text"><span class="brand-name">BEHINTECK</span><span class="brand-sub" data-i18n="brandSub">تیتانیوم و آلیاژهای خاص</span></span></a>' +
      '<p>' + t("aboutShort") + '</p>' +
      '<div class="footer-social">' +
      '<a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M4.98 3.5A2.49 2.49 0 1 1 0 3.5a2.49 2.49 0 0 1 4.98 0zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.06c.53-1 1.83-2.1 3.77-2.1 4.03 0 4.78 2.65 4.78 6.1V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.07V24h-4V8.5z"/></svg></a>' +
      '<a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.5 15.5v-7l6.3 3.5-6.3 3.5z"/></svg></a>' +
      '<a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg></a>' +
      '</div></div>' +
      '<div class="footer-col"><h5>' + t("ftCompany") + '</h5>' +
      '<a href="' + hp("about.html") + '">' + t("about") + '</a>' +
      '<a href="' + hp("about.html#capabilities") + '">' + t("navCapabilities") + '</a>' +
      '<a href="' + hp("contact.html") + '">' + t("contact") + '</a>' +
      '<a href="' + hp("careers.html") + '">' + t("navCareers") + '</a></div>' +
      '<div class="footer-col"><h5>' + t("ftMaterialsProducts") + '</h5>' +
      '<a href="' + hp("material-titanium.html") + '">' + t("matTi") + '</a>' +
      '<a href="' + hp("materials.html#aluminium") + '">' + t("matAl") + '</a>' +
      '<a href="' + hp("materials.html#nickel") + '">' + t("matNi") + '</a>' +
      '<a href="' + hp("materials.html#stainless") + '">' + t("matSs") + '</a></div>' +
      '<div class="footer-col"><h5>' + t("ftResources") + '</h5>' +
      '<a href="' + hp("articles.html") + '">' + t("ftArticles") + '</a>' +
      '<a href="' + hp("resources.html#datasheets") + '">' + t("ftDatasheets") + '</a>' +
      '<a href="' + hp("standards.html") + '">' + t("standards") + '</a>' +
      '<a href="' + hp("resources.html") + '">' + t("ftGuides") + '</a></div>' +
      '<div class="footer-news"><h5>' + t("ftNewsletter") + '</h5>' +
      '<form id="nlForm" class="nl-form"><input type="email" required data-i18n-ph="ftEmailPh" placeholder="ایمیل شما"><button type="submit" aria-label="Subscribe">\u2192</button></form></div>' +
      '</div>' +
      '<div class="footer-bottom"><span class="fb-links">' +
      '<a href="' + hp("privacy.html") + '">' + t("ftPrivacy") + '</a><i>\u00B7</i>' +
      '<a href="' + hp("terms.html") + '">' + t("ftTerms") + '</a><i>\u00B7</i>' +
      '<a href="' + hp("disclaimer.html") + '">' + t("ftDisclaimer") + '</a></span>' +
      '<span class="fb-credit"><span data-i18n="ftMadeBy">ساخته شده توسط</span> <button type="button" class="fb-creator" id="creatorBtn">RwinFu</button></span>' +
      '<span>\u00A9 ' + yr + ' BEHINTECK. ' + t("ftRights") + '</span>' +
      '</div></div></footer>';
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
    var nl = document.getElementById("nlForm");
    if (nl) nl.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = document.createElement("p");
      ok.className = "nl-ok";
      ok.setAttribute("data-i18n", "ftSubscribed");
      ok.textContent = t("ftSubscribed");
      nl.parentNode.replaceChild(ok, nl);
    });
    if (!document.getElementById("mobileRfq")) {
      var mr = document.createElement("a");
      mr.className = "mobile-rfq";
      mr.id = "mobileRfq";
      mr.href = hp("rfq.html");
      mr.setAttribute("data-i18n", "getQuote");
      mr.textContent = t("getQuote");
      document.body.appendChild(mr);
    }

    if (!document.getElementById("creatorModal")) {
      var cm = document.createElement("div");
      cm.className = "creator-modal";
      cm.id = "creatorModal";
      cm.hidden = true;
      cm.innerHTML =
        '<div class="cm-backdrop" data-cm-close></div>' +
        '<div class="cm-card" role="dialog" aria-modal="true" aria-label="RwinFu">' +
        '<button type="button" class="cm-close" data-cm-close aria-label="Close">\u00D7</button>' +
        '<div class="cm-avatar" aria-hidden="true">R</div>' +
        '<h3 class="cm-name">RwinFu</h3>' +
        '<p class="cm-role" data-i18n="crRole">سازنده و توسعه‌دهنده پلتفرم BEHINTECK</p>' +
        '<p class="cm-bio" data-i18n="crBio">طراح و توسعه‌دهنده وب‌سایت‌های صنعتی B2B با تمرکز بر تجربه کاربری، داده‌های فنی و زنجیره تأمین مواد.</p>' +
        '<div class="cm-skills">' +
        '<span class="chip" data-i18n="crSk1">توسعه وب</span>' +
        '<span class="chip" data-i18n="crSk2">طراحی رابط کاربری</span>' +
        '<span class="chip" data-i18n="crSk3">مهندسی نرم‌افزار</span>' +
        '<span class="chip" data-i18n="crSk4">داده‌های فنی</span>' +
        '</div>' +
        '<div class="cm-links">' +
        '<a class="btn btn-primary btn-sm" href="mailto:aaliarvin8@gmail.com"><span data-i18n="crMail">ایمیل</span> <span class="arrow">\u2197</span></a>' +
        '<a class="btn btn-outline btn-sm" href="https://wa.me/989190051635" target="_blank" rel="noopener noreferrer"><span data-i18n="crWa">واتساپ</span> <span class="arrow">\u2192</span></a>' +
        '</div></div>';
      document.body.appendChild(cm);
    }
    var creatorBtn = document.getElementById("creatorBtn");
    if (creatorBtn) creatorBtn.addEventListener("click", function () {
      var m = document.getElementById("creatorModal");
      if (!m) return;
      m.hidden = false;
      document.body.classList.add("modal-open");
      var x = m.querySelector(".cm-close");
      if (x) x.focus();
    });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-cm-close]")) {
        var m = document.getElementById("creatorModal");
        if (m) { m.hidden = true; document.body.classList.remove("modal-open"); }
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var m = document.getElementById("creatorModal");
        if (m && !m.hidden) { m.hidden = true; document.body.classList.remove("modal-open"); }
      }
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
