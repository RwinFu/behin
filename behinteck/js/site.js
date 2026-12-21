/* ==========================================================================
   BEHINTECH — site behaviour: i18n, menu, RFQ draft, weight calculator
   ========================================================================== */
(function () {
  "use strict";

  var D = window.BEHINTECK;
  var lang = "fa";
  try { if (localStorage.getItem("bh-lang") === "en") lang = "en"; } catch {}

  /* ---------- i18n dictionaries ---------- */
  var T = {
  "fa": {
    "products": "محصولات",
    "standards": "استانداردها",
    "grades": "گریدها",
    "industries": "صنایع",
    "suppliers": "تامین‌کنندگان",
    "documents": "مدرک‌خانه",
    "articles": "مقالات فنی",
    "rfq": "استعلام قیمت",
    "about": "درباره ما",
    "contact": "تماس با ما",
    "home": "خانه",
    "getQuote": "درخواست استعلام",
    "requestQuote": "ثبت درخواست استعلام",
    "viewDetail": "مشاهده جزئیات",
    "backToList": "بازگشت به لیست",
    "readMore": "خواندن ادامه مقاله",
    "addToQuote": "افزودن به استعلام",
    "addedToQuote": "به درخواست استعلام اضافه شد",
    "density": "چگالی",
    "tensile": "کشش نهایی",
    "yield": "حداکثر تناسل",
    "elongation": "شکست‌پذیری",
    "grade": "گرید",
    "composition": "ترکیب شیمیایی",
    "applications": "کاربردها",
    "typicalGrades": "گریدهای معمول",
    "governingStandard": "استاندارد مرجع",
    "dimensions": "مشخصات معمول",
    "category": "دسته",
    "search": "جستجو…",
    "all": "همه",
    "viewAll": "مشاهده همه",
    "overview": "دیدگاه کلی",
    "technicalData": "داده‌های فنی",
    "specifications": "مشخصات",
    "sourcingStatus": "وضعیت عرضه",
    "available": "قابل ارائه",
    "confirm": "باتکان تأیید",
    "pending": "در انتظار تأیید",
    "requestNow": "همین‌اکنون درخواست کنید",
    "rfqTitle": "فرم درخواست استعلام قیمت",
    "rfqNote": "پیوست‌ها فقط با ارسال نهایی به سرور فرستاده می‌شوند؛ حداکثر ۳ فایل، هرکدام ۱۰ مگابایت.",
    "weightCalc": "ماشین‌حساب وزن و ابعاد",
    "selectGrade": "انتخاب آلیاژ و گرید",
    "selectForm": "شکل مقطع",
    "selectSize": "ابعاد (میلی‌متر)",
    "selectQty": "عدد / کیلوگرم",
    "totalWeight": "وزن کل",
    "addToQuoteCalc": "افزودن به درخواست استعلام",
    "draftEmpty": "هنوز هیچ آیتم‌ی در درخواست استعلام شما نیست.",
    "name": "نام کامل",
    "email": "ایمیل",
    "phone": "تلفن / واتساپ",
    "company": " شرکت",
    "country": "کشور",
    "message": "پیام",
    "apiConsent": "با ذخیرهٔ اطلاعات برای بررسی این درخواست طبق حریم خصوصی موافقم.",
    "apiNewsletterConsent": "با ثبت درخواست عضویت و سیاست حریم خصوصی موافقم.",
    "submitRfq": "ارسال درخواست",
    "rfqSent": "درخواست شما با موفقیت ثبت شد. تیم فنی در اسرع وقت با شما تماس می‌گیرد.",
    "noResults": "موردی یافت نشد. لطفاً فیلترها را تغییر دهید.",
    "related": "مربوط",
    "exploreIndustries": "کاوش در صنایع",
    "documentsLibrary": "مدرک‌خانه",
    "readDocument": "خواندن / دانلود",
    "aboutShort": "تجهیزات و ساخت قطعات عمومی",
    "homeTitle": "BEHINTECH — تیتانیوم و آلیاژهای خاص | Titanium & Specialty Alloys",
    "homeDesc": "تیتانیوم و آلیاژهای خاص؛ اشکال عرضه، گریدها، مقایسه محصولات و استعلام قیمت.",
    "productsTitle": "محصولات تیتانیوم | BEHINTECH — Titanium Products",
    "gradesTitle": "گریدهای تیتانیوم | BEHINTECH — Titanium Grades",
    "standardsTitle": "استانداردهای ASTM | BEHINTECH — Standards",
    "industriesTitle": "صنایع و کاربردها | BEHINTECH — Industries",
    "suppliersTitle": "دیتابیس تأمین‌کنندگان | BEHINTECH — Suppliers",
    "documentsTitle": "مدرک‌خانه | BEHINTECH — Document Library",
    "articlesTitle": "مقالات فنی | BEHINTECH — Technical Articles",
    "contactTitle": "تماس با ما | BEHINTECH",
    "rfqPageTitle": "درخواست استعلام قیمت | BEHINTECH — RFQ",
    "aboutTitle": "درباره ما | BEHINTECH",
    "gradeTitle": "گرید | BEHINTECH — Titanium Grade",
    "standardTitle": "استاندارد | BEHINTECH — ASTM Standard",
    "industryTitle": "صنعت | BEHINTECH — Industry",
    "productTitle": "محصول | BEHINTECH — Titanium Product",
    "articleTitle": "مقاله فنی | BEHINTECH — Technical Article",
    "tiTitle": "تیتانیوم",
    "tiSubtitle": "و آلیاژهای خاص",
    "tiIntro": "گریدها را مقایسه کنید، مشخصات فنی را بررسی کنید و برای تأمین آلیاژ مورد نیازتان استعلام بگیرید.",
    "tiProducts": "مشاهده محصولات",
    "tiScroll": "برای دیدن محصولات اسکرول کنید",
    "tiSkip": "رفتن به کاربردها ↓",
    "heroSubmit": "ارسال استعلام",
    "trust1t": "هوش آلیاژ",
    "trust1p": "پایگاه جامع داده فنی گریدها، استانداردها و محصولات",
    "trust2t": "تخصص مهندسی",
    "trust2p": "پشتیبانی فنی تخصصی از انتخاب آلیاژ تا مشخصه سفارش",
    "trust3t": "تأمین جهانی",
    "trust3p": "هماهنگی تأمین بر اساس مشخصات هر سفارش",
    "trust4t": "تضمین کیفیت",
    "trust4p": "منابع راستی‌آزمایی‌شده با گواهی MTC 3.1 و PMI/XRF",
    "matHead": "خانواده‌های آلیاژها",
    "matViewAll": "مشاهده همه آلیاژ <span class=\"arrow\">→</span>",
    "matTi": "تیتانیوم",
    "matTiSub": "سبکی · استحکام",
    "matAl": "آلومینیوم",
    "matAlSub": "تنوع · عملکرد",
    "matNi": "آلیاژهای نیکل",
    "matNiSub": "مقاومت خوردگی",
    "matSs": "فولاد ضدزنگ",
    "matSsSub": "دوپایگی · قابلیت اطمینان",
    "matCu": "مس",
    "matCuSub": "هدایت · کارایی",
    "engHead": "مهندسی",
    "engLead": "پشتیبانی فنی BEHINTECH در انتخاب آلیاژ، انطباق استاندارد و راستی‌آزمایی زنجیره تأمین.",
    "engMore": "بیشتر درباره ما <span class=\"arrow\">→</span>",
    "el1": "<i>01</i> طراحی و مهندسی",
    "el2": "<i>02</i> ساخت و تولید",
    "el3": "<i>03</i> بازرسی و آزمون",
    "el4": "<i>04</i> پشتیبانی فنی",
    "indHomeHead": "آلیاژ در صنایع کلیدی",
    "indViewAll": "مشاهده همه صنایع <span class=\"arrow\">→</span>",
    "indAero": "تجهیزات و ساخت قطعات عمومی",
    "indOil": "تجهیزات و ساخت قطعات عمومی",
    "indChem": "تجهیزات و ساخت قطعات عمومی",
    "indMed": "پزشکی",
    "indEnergy": "انرژی",
    "ctaHead": "مسیر تأمین صنعتی شما<br>اینجا آغاز می‌شود",
    "ctaLead": "آلیاژ مناسب را انتخاب کنید، استعلام را ارسال کنید — پاسخ در ۲۴ ساعت کاری با بازه قیمت شفاف و گواهی‌های معتبر.",
    "ctaStart": "شروع استعلام <span class=\"arrow\">→</span>",
    "ctaContact": "تماس با تیم فنی",
    "prodH1": "محصولات در یک نگاه",
    "prodLead": "هشت خانوادهٔ محصول، از میلگرد و ورق تا سیم و قطعات ویژه؛ مشخصات مرجع را بررسی و محصولات را مقایسه کنید.",
    "resultsPrefix": "نتایج: ",
    "resultsSuffix": " محصول",
    "supSuffix": " تأمین‌کننده",
    "grH1": "گریدهای تیتانیوم",
    "grLead": "۹ گرید مرجع تیتانیوم — ترکیب شیمیایی، خواص مکانیکی، کاربرد و استانداردهای مرتبط. داده‌های فنی مبتنی بر مراجع استاندارد ASTM است.",
    "gradeReferenceTitle": "جدول مرجع گریدهای تیتانیوم",
    "gradeReferenceLead": "نام فنی، کاربردهای مرجع و استانداردهای مرتبط؛ انتخاب نهایی طبق الزامات سفارش.",
    "gradeReferenceNote": "اطلاعات برای انتخاب اولیه است؛ صلاحیت کاربرد، تأیید پزشکی و ویرایش استاندارد باید جداگانه بررسی شود.",
    "gradeReferenceEyebrow": "مرجع فنی گریدها",
    "specSecH2": "آلیاژهای ویژه",
    "specSecLead": "اطلاعات مرجع آلیاژها برای بررسی و انتخاب اولیه آلیاژ.",
    "thGrade": "گرید / آلیاژ",
    "thTechName": "نام فنی",
    "thMainApp": "کاربرد اصلی",
    "thStd": "استاندارد پرکاربرد",
    "stdH1": "استانداردهای ASTM مرجع",
    "stdLead": "۸ استاندارد فنی ASTM که تولید و بازرسی محصولات تیتانیوم را حکم‌رانی می‌کنند — با حیطه ارائه، نسخه و محصولات مرتبط.",
    "indH1": "صنایع و کاربردهای تیتانیوم",
    "indLead": "کاربردهای عمومی آلیاژ در تجهیزات پزشکی و آزمایشگاهی، تصفیه آب، ساخت قطعات و معماری؛ انتخاب آلیاژ تابع الزامات هر پروژه است.",
    "supH1": "دیتابیس کامل ۱۰۸ تأمین‌کننده تیتانیوم",
    "supLead": "دیتابیس راستی‌آزمایی‌شده تأمین‌کنندگان، انبارداران و فروشندگان تیتانیوم در ۱۹ کشور — با کشور، نقش زنجیره، تلفن، ایمیل و وب‌سایت.",
    "hsSupp": "تامین‌کننده تأییدشده",
    "hsCnt": "کشور در دیتابیس",
    "hsIr": "تامین‌کننده ایران",
    "hsEu": "انباردار اروپا",
    "supLabelRegion": "منطقه",
    "supLabelCountry": "کشور",
    "supLabelSpec": "تخصص محصول",
    "supFormNote": "تغییر فیلترها، دیتابیس را به‌صورت لحظه‌ای فیلتر می‌کند.",
    "supThCity": "کشور / شهر",
    "supThName": "نام تأمین‌کننده",
    "supThRole": "نقش در زنجیره",
    "supThPhone": "تلفن",
    "supThEmail": "ایمیل",
    "supThWeb": "وب‌سایت",
    "supThProducts": "محصولات / گریدهای تیتانیوم",
    "docH1": "مدرک‌خانه فنی",
    "docLead": "دیتاشیتها، کاتالوگ‌ها، چک‌لیست‌های کیفیت، نمونه‌نامه‌های استعلام و بروشورهای صنایع — هویت مدرک‌خانه فنی پلتفرم.",
    "docNote": "<strong>نکته:</strong> مدرک‌های فنی این پلتفرم بر اساس داده‌های مرجع استانداردهای ASTM و بازار ۲۰۲۶ تهیه شده‌اند.",
    "artH1": "مقالات فنی تیتانیوم",
    "artLead": "راهنماهای مهندسی، بررسی استانداردها، راهنماهای کیفیت و تحلیل بازار — مطالب مبتنی بر داده‌های مرجع فنی.",
    "ctLead": "برای استعلام قیمت، راهنمای فنی یا همکاری در زنجیره تأمین، با تیم فنی BEHINTECH در تماس باشید. پاسخ به تمام درخواست‌ها ظرف ۲۴ ساعت کاری.",
    "ctFormTitle": "فرم تماس",
    "ctSubject": "موضوع",
    "ctOpt1": "استعلام قیمت و خرید",
    "ctOpt2": "راهنمای فنی / انتخاب گرید",
    "ctOpt3": "همکاری در زنجیره تأمین",
    "ctOpt4": "پشتیبانی فنی و بازرسی",
    "ctOpt5": "سایر",
    "ctSent": "پیام شما با موفقیت ثبت شد. در اسرع وقت با شما تماس برقرار می‌شود.",
    "ctSentShort": " پیام ارسال شد ✓",
    "ctTel": "تلفن",
    "ctHours": "شنبه تا چهارشنبه · ۹:۰۰ تا ۱۸:۰۰",
    "ctEmailL": "ایمیل",
    "ctResp": "پاسخ ۲۴ ساعته",
    "ctWaL": "واتساپ",
    "ctWa": "پشتیبانی فنی زنده",
    "ctAddrL": "آدرس",
    "ctAddr": "تهران، منطقه صنعتی<br><span style=\"font-weight:400;font-size:.85rem;color:var(--txt-mute);\">دفتر فنی BEHINTECH</span>",
    "ctPrefer": "<strong>ترجیح می‌دهید استعلام بدهید؟</strong> به‌جای پیام عمومی، از فرم متمرکز درخواست استعلام استفاده کنید تا درخواست شما با بررسی فنی تخصصی تطابق داده شود.",
    "ctGo": "رفتن به فرم استعلام <span class=\"arrow\">→</span>",
    "rfqFormTag": "استعلام · فرم",
    "rfqSelectPh": "— انتخاب کنید —",
    "rfqFraud": "<strong>احتمال تقلب را دورى کنید:</strong> در شرح درخواست، حتماً استاندارد مرجع (ASTM/AMS)، گرید، ابعاد و سطح گواهی را دقیق بنویسید. هر درخواست باهای شفاف و مدرک‌های معتبر پاسخ داده می‌شود.",
    "rfqClearBtn": "پاک کردن درخواست",
    "rfqQuick": "افزودن سریع · برآورد وزن",
    "rfqOptRound": "میلگرد (Round Bar)",
    "rfqOptSheet": "ورق / صفحه (Sheet/Plate)",
    "rfqOptTube": "لوله (Pipe / Tube)",
    "rfqLen": "طول / تعداد",
    "rfqCheck": "چک‌لیست",
    "rfqCheckPh": "پیش از استعلام",
    "rfqChk1": " استاندارد مرجع و گرید را دقیق مشخص کنید (ASTM B265/B348/B338...)",
    "rfqChk2": " ابعاد، طول و مقدار درخواستی (MOQ) را درج کنید",
    "rfqChk3": " پیش‌پرداخت، تسویه و گزینه بازرسی (SGS/BV/PMI) را بپرسید",
    "rfqChk4": " گواهی MTC 3.1 و تست XRF را الزامی کنید",
    "abH1": "BEHINTECH، پلتفرم تخصصی<br><em>تیتانیوم و آلیاژهای خاص</em>",
    "abLead": "ما پلتفرم B2B مستقلی هستیم که تخصص متالورژی، توازن بين أفضل مبدأها در سراسر زنجیره تیتانیوم و شفافیت کامل خرید صنعتی را ترکیب می‌کنیم.",
    "abRoleH2": "نقش ما در زنجیره تیتانیوم",
    "abRoleLead": "تمرکز BEHINTECH بر ارائه اطلاعات روشن آلیاژ، بررسی نیاز سفارش و استعلام شفاف برای تجهیزات و ساخت قطعات عمومی است.",
    "abFs1t": "کاتالوگ فنی مرجع",
    "abFs1p": "۱۳ شکل محصول، ۹ گرید، ۸ استاندارد ASTM و ۸ صنعت کلیدی با داده‌های فنی مبتنی بر استاندارد.",
    "abFs2t": "شبکه تأمین",
    "abFs2p": "هماهنگی تأمین متناسب با شکل محصول، گرید و مستندات موردنیاز سفارش.",
    "abFs3t": "فرآیند اعتماد",
    "abFs3p": "گواهی MTC 3.1، تست PMI/XRF، بازه قیمتی شفاف و پاسخ ۲۴ ساعته به استعلام‌ها.",
    "abPrinH2": "چهار اصل اصلی ما",
    "abPr1t": "دقت فنی",
    "abPr1p": "هر داده‌ی فنی مبتنی بر مرجع استاندارد و منبع قابل راستی‌آزمایی است.",
    "abPr2t": "شفافیت قیمت",
    "abPr2p": "بازه‌های قیمتی شاخص‌ساز با ذکر مبدأ (FOB/CIF) و شرایط عرضه.",
    "abPr3t": "اعتبارسنجی",
    "abPr3p": "MTC 3.1 الزامی، تست غیرمخرب PMI/XRF، و بازرسی ثالث در اختیار شماست.",
    "abPr4t": "پاسخگویی",
    "abPr4p": "استعلام‌ها ظرف ۲۴ ساعت کاری با پیشنهادهای فنی و تجاری پاسخ داده می‌شوند.",
    "abWhyH2": "چرا تیتانیوم، و چرا الان؟",
    "abWhyLead": "بازار جهانی تیتانیوم در ۲۰۲۶ حدود ۲۹.۸ میلیارد دلار ارزش‌گذاری شده و با نرخ ۶.۱٪ تا ۲۰۳۰ رشد می‌کند. تقاضای جهانی فلز ۲۰۲۶ بالغ بر ۲۳۸.۸ هزار تن است که ۶۹.۴٪ آن آلیاژها را در بر می‌گیرد. با وجود معدن ایلمنیت در منطقه، أكثر مقاطع تیتانیوم از طریق کردورهای چین، دبی و استانبول تأمین می‌شوند — که سبب ایجاد فرصت‌های بزرگ در نوسازی زنجیره و پلتفرم‌های خرید شفاف می‌شود.",
    "abBtn": "شروع درخواست استعلام <span class=\"arrow\">→</span>",
    "abRegionH2": "تحليل زنجیره تأمین بر اساس منطقه",
    "abRegionLead": "هر منطقه در زنجیره تیتانیوم نقش، مزیت و شرایط راستی‌آزمایی خاص خود را دارد. این تحلیل بر اساس داده‌های ماست‌ری دیتابیس برآورد شده است.",
    "abRoadH2": "جدول پلانِ اجرایی ۱۸‌ماهه (سناریو R&D)",
    "abRoadLead": "فازهای اجرایی با بازه زمانی، اقدامات کلیدی و بودجه‌بندی دو سناریو (استارتاپ چابک و مرکز R&D صنعتی).",
    "abActH2": "برنامه عملی ۹۰ روز اول",
    "abDataH2": "منابع مرجع و نکات کنترل کیفیت",
    "abDataLead": "هر داده فنی در این پلتفرم به یک منبع مرجع مرتبط مربوط می‌شود و وضعیت راستی‌آزمایی آن ضبط شده است. مقادیر غیرقابل‌تأیید هرگز به‌عنوان قطعی نشان داده نمی‌شوند.",
    "abSrcH2": "منابع مرجع (Sources)",
    "abQaH2": "نکات کنترل کیفیت (QA Notes)",
    "abCtaH2": "بيایید پروژه تیتانیوم شما را با دقت فنی پیش ببریم",
    "abCtaLead": "از استعلام قیمت تا تأمین با گواهی — یک هم‌تیمی صنعتی در کنار شما.",
    "abCtaBtn": "درخواست استعلام <span class=\"arrow\">→</span>",
    "abCtaContact": "تماس با ما",
    "thFaz": "فاز",
    "thPeriod": "بازه زمانی",
    "thActions": "اقدامات کلیدی",
    "thBudgetA": "بودجه سناریو A",
    "thBudgetB": "بودجه سناریو B",
    "thSource": "منبع",
    "thType": "نوع",
    "thReview": "بررسی",
    "roleLabel": "نقش: ",
    "keyCenters": "مراکز کلیدی:",
    "outputChip": "خروجی",
    "notFound": "موردی یافت نشد",
    "artNotFound": "مقاله یافت نشد",
    "backToCatalog": "بازگشت به کاتالوگ",
    "backToGrades": "بازگشت به لیست گریدها",
    "backToStdList": "بازگشت به لیست استانداردها",
    "backToIndustries": "بازگشت به صنایع",
    "backToArticles": "بازگشت به مقالات",
    "refEyebrow": "مرجع فنی",
    "alertRef": "<strong>فهرست مرجع فنی:</strong> این صفحه جزء کاتالوگ مرجع فنی است و بیان‌کننده موجودی یا تضمین تأمین نیست. وضعیت عرضه پس از تأیید نهایی اعلام می‌شود.",
    "gradesUnit": "گرید",
    "policyTag": "سياست",
    "linksTag": "لینک‌ها",
    "special": "خاص",
    "mechTitle": "داده‌های مکانیکی",
    "heatKey": "فرآیند حرارتی",
    "chemTitle": "ترکیب شیمیایی",
    "typeKey": "نوع",
    "dataTitle": "وضعیت داده‌ها",
    "dataNote": "مقادیر مرجع منتشره استاندارد (حداقل/معمول). این صفحه تضمین آلیاژ یا موجودی نیست؛ برای تعهد قطعی با تیم فنی تماس بگیرید.",
    "stdDataTitle": "داده‌های استاندارد",
    "keyCode": "کد",
    "keyPub": "ناشر",
    "keyEd": "نسخه",
    "keyScope": "حیطه",
    "notesTitle": "نکات",
    "keyNote": "نكته مرجع",
    "keyFull": "متن کامل",
    "keySrc": "منبع",
    "noProds": "این استاندارد عمدتاً برای اتصالات و قطعات جوش تیتانیوم اعمال می‌شود.",
    "relatedTitle": "استانداردهای مرتبط",
    "nextTag": "بعدی",
    "docsTag": "مدرک",
    "stdRfqNote": "برای درخواست محصولات زیر این استاندارد، فرم استعلام را پر کنید و این استاندارد را در شرح مراجعه کنید.",
    "indRfqNote": "برای تأمین آلیاژ تیتانیوم در این صنعت، درخواست استعلام خود را با اشاره به کاربرد و استانداردهای مورد نیاز ارسال کنید.",
    "indDocsNote": "برای مطالعه عمیق‌تر، brochur و دیتاشیتها مرتبط را از مدرک‌خانه دانلود کنید.",
    "artRfqNote": "برای درخواست آلیاژ مطابق با این مقاله، استعلام فنی خود را ارسال کنید.",
    "productInvalid": "كد محصول معتبر نیست.",
    "verificationTag": "تاییدسازی",
    "sourceLink": "منبع ↗",
    "brandSub": "تیتانیوم و آلیاژهای خاص",
    "status": "وضعیت",
    "abEyeRegion": "Region Strategy · strategi منطقه",
    "abEyeRoad": "R&D Roadmap · پروپوزال پژوهشی",
    "abEyeAct": "90-Day Action Plan · برنامه ۹۰‌روزها",
    "abEyeData": "Data Integrity · اعتبارسنجی دیتابیس",
    "grEyeSpecial": "Specialty Alloys · آلیاژهای ویژه",
    "navMaterials": "آلیاژ",
    "navGradesStd": "گریدها و استانداردها",
    "navSearch": "جستجوی پیشرفته",
    "navEngineering": "مهندسی",
    "navManufacturing": "فرآیند تولید",
    "navQuality": "کیفیت و آزمون",
    "navResources": "منابع",
    "navCompany": "شرکت",
    "navCapabilities": "توانمندی‌ها",
    "navCareers": "فرصت‌های شغلی",
    "ftCompany": "شرکت",
    "ftMaterialsProducts": "آلیاژ و محصولات",
    "ftResources": "منابع",
    "ftNewsletter": "مشترک خبرنامه شوید",
    "ftEmailPh": "ایمیل شما",
    "ftSubscribed": "عضویت شما ثبت شد ✓",
    "ftPrivacy": "حریم خصوصی",
    "ftTerms": "شرایط و ضوابط",
    "ftDisclaimer": "سلب مسئولیت",
    "ftRights": "تمامی حقوق محفوظ است.",
    "ftArticles": "مقالات فنی",
    "ftDatasheets": "دیتاشیتها",
    "ftStandardsLib": "کتابخانه استانداردها",
    "ftCatalogues": "کاتالوگ‌ها",
    "ftGuides": "راهنماها",
    "statYears": "سال تجربه",
    "statProducts": "محصول و گرید",
    "statCountries": "کشور",
    "tiHead": "هوش فنی",
    "tiLead": "داده‌های عمیق آلیاژ، استانداردها، خواص و بینش‌های مهندسی برای انتخاب و کاربرد مطمئن.",
    "tiBtn": "کاوش در هوش فنی",
    "ctaBandHead": "آلیاژ یا نیاز تأمین دارید؟",
    "ctaBandLead": "از تیم ما پشتیبانی تخصصی، تأمین رقابتی و پاسخ سریع بگیرید.",
    "ctaBandBtn": "ارسال استعلام شما",
    "famHead": "خانواده‌های آلیاژها",
    "famLead": "دسته‌های آلیاژ پرمیوم ما را برای کاربردهای صنعتی کاوش کنید.",
    "indAuto": "خودرو",
    "rfqStep1": "مشخصات",
    "rfqStep2": "بازبینی",
    "rfqStep3": "ارسال",
    "rfqCatLabel": "دسته محصول",
    "rfqCatPh": "انتخاب کنید…",
    "rfqCatTi": "تیتانیوم",
    "rfqCatAl": "آلومینیوم",
    "rfqCatNi": "آلیاژ نیکل",
    "rfqCatSs": "فولاد ضدزنگ",
    "rfqCatCu": "مس و برنز",
    "rfqCatOther": "سایر",
    "rfqGradeLabel": "گرید / آلیاژ",
    "rfqQtyLabel": "تعداد / مقدار",
    "rfqDetailsLabel": "جزئیات",
    "rfqAttach": "پیوست فایل",
    "rfqDrop": "درگ فایل‌ها یا برای انتخاب کلیک کنید",
    "rfqDropHint": "PDF، JPG، PNG — حداکثر ۱۰ مگابایت هر فایل",
    "rfqContinue": "ادامه: بازبینی",
    "rfqBack": "بازگشت",
    "rfqErrCat": "دسته محصول را انتخاب کنید.",
    "rfqErrQty": "مقدار را وارد کنید.",
    "rfqDraftNote": "استعلام ذخیره‌شده از صفحه محصولات بازیابی شد.",
    "tyTitle": "استعلام دریافت شد | BEHINTECH",
    "tyHead": "استعلام شما دریافت شد!",
    "tyLead": "از ارسال استعلام شما متشکریم. کارشناسان ما ظرف ۲۴ ساعت کاری با شما تماس خواهند گرفت.",
    "tyRef": "شماره پیگیری",
    "tyCopy": "برای کپی روی شماره کلیک کنید.",
    "tyNew": "ارسال استعلام جدید",
    "tyHome": "بازگشت به خانه",
    "navMatEng": "مهندسی آلیاژ",
    "navAudit": "ممیزی زنجیره تأمین",
    "navDocs": "مستندات فنی",
    "matCuDesc": "مس و برنزهای صنعتی با رسانایی بالا برای الکتروتکنیک و تجهیزات.",
    "mtiFormsP": "میلگرد • ورق و صفحه • لوله و تیوب • سیم • فورج • پودر",
    "mtiAppsP": "تجهیزات پزشکی و آزمایشگاهی، تصفیه آب، ساخت قطعات عمومی، معماری و کالاهای مصرفی. صلاحیت هر کاربرد باید مستقلاً تأیید شود.",
    "engDocsH": "مستندات فنی",
    "engDocsP": "MTC 3.1، گزارش PMI/XRF، گزارش NDT، دیتاشیت‌ها و بسته‌های مستندات تحویل برای هر سفارش.",
    "resCatP": "کاتالوگ‌های محصولات و بروشورهای فنی BEHINTECH برای دانلود.",
    "spVal1": "۱۹ کشور — شبکه تأمین آسیا، اروپا و خاورمیانه",
    "spVal2": "اسفنج و بلوم تیتانیوم، ورق و میلگرد آلیاژهای خاص",
    "spVal3": "ISO 9001، AS9100، PED، MTC 3.1",
    "spVal4": "۲۵+ سال — ۱۰۰۰+ سفارش موفق",
    "matPageTitle": "خانواده‌های آلیاژها | BEHINTECH",
    "mtiPageTitle": "تیتانیوم | BEHINTECH",
    "gsPageTitle": "گریدها و استانداردها | BEHINTECH",
    "engPageTitle": "مهندسی | BEHINTECH",
    "resPageTitle": "منابع | BEHINTECH",
    "coPageTitle": "درباره ما | BEHINTECH",
    "carPageTitle": "فرصت‌های شغلی | BEHINTECH",
    "manPageTitle": "زنجیره تأمین و تولید | BEHINTECH",
    "qPageTitle": "کیفیت و گواهی | BEHINTECH",
    "spPageTitle": "نمایه تأمین‌کننده | BEHINTECH",
    "termsPageTitle": "شرایط استفاده | BEHINTECH",
    "privacyPageTitle": "حریم خصوصی | BEHINTECH",
    "discPageTitle": "سلب مسئولیت | BEHINTECH",
    "smPageTitle": "نقشه سایت | BEHINTECH",
    "rfqHead": "ارسال استعلام",
    "rfqLead": "مشخصات آلیاژ و نیازمندی‌های خود را ارسال کنید؛ کارشناسان ما با بهترین قیمت و زمان تحویل پاسخ می‌دهند.",
    "rfqSubmit": "ارسال استعلام",
    "rfqDesc": "ارسال استعلام خرید آلیاژ در سه مرحله: مشخصات، بازبینی و ارسال — با پیوست فایل فنی.",
    "rfqDetailsPh": "شکل محصول، ابعاد، استاندارد، گواهی‌ها، زمان تحویل و…",
    "navSuppliers": "نمایه تأمین‌کننده",
    "matLead": "چهار خانوادهٔ اصلی آلیاژها در BEHINTECH با پوشش کامل اشکال، گریدها و استانداردهای بین‌المللی.",
    "matTiDesc": "تیتانیوم خالص و آلیاژهای آن؛ عرضه به شکل میلگرد، ورق، لوله و فرم‌های ویژه با مشخصات موردنیاز سفارش.",
    "matAlDesc": "آلیاژهای آلومینیوم ۶xxx و ۷xxx با استحکام بالا برای ساختار و حمل‌ونقل.",
    "matNiDesc": "اینکانل، هاستلی و مونل برای محیط‌های خورنده و دمای بالا.",
    "matSsDesc": "فولادهای ضدزنگ آستنیتی، فریتی و دوپلکس برای فرآیند، غذا و دریا.",
    "mtiHead": "تیتانیوم",
    "mtiLead": "میلگرد، ورق، لوله، سیم و فورج تیتانیوم از گریدهای CP تا Ti-6Al-4V — تأمین با گواهی و بازرسی.",
    "mtiGradesHead": "گریدهای پرکاربرد",
    "mtiThGrade": "گرید",
    "mtiThUns": "UNS",
    "mtiThUse": "کاربرد شاخص",
    "mtiUse1": "مهندسی عمومی و خورندگی",
    "mtiUse2": "شیمیایی و دریایی",
    "mtiUse3": "تجهیزات و ساخت قطعات عمومی",
    "mtiUse4": "پزشکی (ایمپلنت)",
    "mtiUse5": "تجهیزات و ساخت قطعات عمومی",
    "mtiFormsHead": "اشکال عرضه",
    "mtiAppsHead": "کاربردها",
    "mtiCta": "درخواست قیمت تیتانیوم",
    "gsHead": "گریدها و استانداردها",
    "gsLead": "جستجوی گرید، مشاهده خواص و دسترسی به استانداردهای مرتبط ASTM، EN و ISO.",
    "gsSearchPh": "جستجوی گرید… مثلاً Gr.2، 316، Inconel 625",
    "gsNoRes": "موردی یافت نشد.",
    "gsStdHead": "استانداردهای مرجع",
    "engC1t": "انتخاب آلیاژ",
    "engC1p": "مقایسه گریدها بر اساس خواص، دما، خوردگی و بودجه.",
    "engC2t": "انطباق استاندارد",
    "engC2p": "تأیید ASTM، EN، ISO و دامنه‌های اجرایی قبل از سفارش.",
    "engC3t": "تحلیل شکست",
    "engC3p": "بررسی علت شکست قطعات و پیشنهاد جایگزین.",
    "engC4t": "ممیزی تأمین",
    "engC4p": "ارزیابی تأمین‌کنندگان و شفافیت زنجیره آلیاژ.",
    "resHead": "منابع",
    "resLead": "مقالات، دیتاشیت‌ها، کتابخانه استانداردها و راهنماهای فنی BEHINTECH.",
    "resC1t": "مقالات فنی",
    "resC1p": "تحلیل‌های تخصصی آلیاژ و صنایع.",
    "resC2t": "دیتاشیت‌ها",
    "resC2p": "خواص، ابعاد و مشخصات فنی گریدها.",
    "resC3t": "کتابخانه استانداردها",
    "resC3p": "استانداردهای ASTM، EN و ISO آلیاژ.",
    "coHead": "درباره ما",
    "coLead": "BEHINTECH پلتفرم تخصصی آلیاژهای پیشرفته و آلیاژهای خاص است؛ متصل‌کننده هوش فنی آلیاژ به زنجیره تأمین صنایع.",
    "coStory": "BEHINTECH بر انتخاب روشن آلیاژ، مشخصات قابل بررسی و فرآیند ساده استعلام تمرکز دارد.",
    "coStatsHead": "در یک نگاه",
    "carHead": "فرصت‌های شغلی",
    "carLead": "به تیم BEHINTECH بپیوندید و در صنعت آلیاژهای پیشرفته اثر بگذارید.",
    "carNoOpen": "فعلاً موقعیت شغلی خالی نداریم؛ رزومه خود را برای همکاری آینده بفرستید.",
    "carMail": "ارسال رزومه",
    "manHead": "زنجیره تأمین و تولید",
    "manLead": "از کارخانه تا تحویل: شبکه تولید و تأمین BEHINTECH با کنترل کیفی در هر مرحله.",
    "manP1t": "ذوب و نورد",
    "manP1p": "تأمین از کارخانه‌های دارای گواهی ISO با کنترل ترکیب شیمیایی.",
    "manP2t": "فورج و آنیل",
    "manP2p": "شکل‌دهی و عملیات حرارتی بر اساس مشخصه سفارش.",
    "manP3t": "ماشین‌کاری",
    "manP3p": "برش، تراش و سوراخکاری قطعات نیمه‌ساخته.",
    "manP4t": "پوشش و پرداخت",
    "manP4p": "پولیش، پسیو و پوشش‌های محافظ برای کاربردهای خاص.",
    "manP5t": "بازرسی",
    "manP5p": "PMI، اولتراسونیک، مایع‌نافذ و صدور MTC 3.1.",
    "qHead": "کیفیت و گواهی",
    "qLead": "کیفیت BEHINTECH مستند، قابل ردیابی و مطابق استانداردهای بین‌المللی است.",
    "qC1t": "ISO 9001",
    "qC1p": "سیستم مدیریت کیفیت در تمام فرآیندها.",
    "qC2t": "گواهی MTC 3.1",
    "qC2p": "گواهی آزمون مطابق EN 10204 برای هر بار تحویل.",
    "qC3t": "بازرسی PMI/XRF",
    "qC3p": "تأیید ترکیب شیمیایی در انبار و محل پروژه.",
    "qC4t": "NDT",
    "qC4p": "آزمون‌های غیرمخرب اولتراسونیک و مایع‌نافذ.",
    "spHead": "نمایه تأمین‌کننده",
    "spLead": "پروفایل تأمین‌کنندگان راستی‌آزمایی‌شده با سوابق عملکرد، ظرفیت و گواهی‌ها.",
    "spVerified": "تأمین‌کننده راستی‌آزمایی‌شده",
    "spCat1": "کشور و حوزه فعالیت",
    "spCat2": "محصولات کلیدی",
    "spCat3": "گواهی‌ها",
    "spCat4": "سابقه عملکرد",
    "smHead": "نقشه سایت",
    "smLead": "همه صفحات BEHINTECH در یک نگاه.",
    "smProducts": "محصولات",
    "smTechnical": "فنی",
    "smCompanyCol": "شرکت",
    "smLegal": "قانونی",
    "termsHead": "شرایط استفاده",
    "termsLead": "اطلاعات ثبت درخواست و حریم خصوصی",
    "termsS1h": "پذیرش شرایط",
    "termsS1p": "با استفاده از وب‌سایت BEHINTECH این شرایط را می‌پذیرید. در صورت موافق نبود، لطفاً از وب‌سایت استفاده نکنید.",
    "termsS2h": "محتوای فنی",
    "termsS2p": "اطلاعات گریدها و استانداردها جنبه عمومی دارد و جایگزین مشخصه فنی رسمی یا مشاوره مهندسی نیست؛ تصمیم نهایی با خریدار است.",
    "termsS3h": "سفارش‌ها",
    "termsS3p": "استعلام‌ها غیرالزام‌آورند؛ قرارداد پس از تأیید پیش‌فاکتور و شرایط پرداخت منعقد می‌شود.",
    "privacyHead": "حریم خصوصی",
    "privacyLead": "اطلاعات ثبت درخواست و حریم خصوصی",
    "privacyS1h": "داده‌های جمع‌آوری‌شده",
    "privacyS1p": "با ارسال نهایی و رضایت شما، اطلاعات تماس، جزئیات درخواست، پیوست‌های مجاز و زمان رضایت در سرور ذخیره می‌شوند. درخواست عضویت خبرنامه نیز جداگانه ثبت می‌شود. بدون تأیید سرور، ثبت موفق اعلام نمی‌شود.",
    "privacyS2h": "استفاده از داده‌ها",
    "privacyS2p": "دسترسی به درخواست‌ها و پیوست‌ها محدود به مدیران مجاز است. کوکی ورود امن برای پنل مدیریت استفاده می‌شود. خبرنامه تا بررسی مدیر در وضعیت انتظار می‌ماند و ایمیل خودکار ارسال نمی‌شود.",
    "privacyS3h": "حقوق شما",
    "privacyS3p": "می‌توانید درخواست دسترسی، اصلاح یا حذف داده‌های خود را از طریق صفحه تماس ثبت کنید.",
    "discHead": "سلب مسئولیت",
    "discLead": "اطلاعات ثبت درخواست و حریم خصوصی",
    "discS1p": "محتوای این وب‌سایت «به‌صورت همانند» ارائه می‌شود؛ BEHINTECH دقت، کامل بودن یا به‌روز بودن آن را تضمین نمی‌کند.",
    "discS2p": "لینک‌های خارجی برای راحتی شماست؛ مسئولیت محتوای سایت‌های ثالث بر عهده صاحبان آن‌هاست.",
    "discS3p": "استفاده از اطلاعات فنی این سایت به مسئولیت خودتان است؛ برای تصمیمات حیاتی از مشاوره مهندسی تخصصی کمک بگیرید.",
    "ftMadeBy": "ساخته شده توسط",
    "crRole": "سازنده و توسعه‌دهنده پلتفرم BEHINTECH",
    "crBio": "طراح و توسعه‌دهنده وب‌سایت‌های صنعتی B2B با تمرکز بر تجربه کاربری، داده‌های فنی و زنجیره تأمین آلیاژ.",
    "crSk1": "توسعه وب",
    "crSk2": "طراحی رابط کاربری",
    "crSk3": "مهندسی نرم‌افزار",
    "crSk4": "داده‌های فنی",
    "crMail": "ایمیل",
    "crWa": "واتساپ",
    "toolCompare": "مقایسه محصولات",
    "toolCatalog": "کاتالوگ جامع",
    "toolSheet": "دیتاشیت محصول",
    "toolAddCompare": "افزودن به مقایسه",
    "toolRemove": "حذف از مقایسه",
    "toolLimit": "حداکثر ۴ محصول را مقایسه کنید.",
    "toolEmpty": "برای شروع، دو تا چهار محصول از کاتالوگ انتخاب کنید.",
    "toolClear": "پاک کردن انتخاب‌ها",
    "toolForms": "اشکال عرضه",
    "toolFormsLead": "شکل موردنیاز را انتخاب کنید؛ سپس گرید و مشخصات سفارش را بررسی کنید.",
    "toolBar": "میلگرد و شمش",
    "toolFlat": "ورق، صفحه و نوار",
    "toolTube": "لوله و اتصالات",
    "toolSpecial": "سیم، فورج و فرم‌های ویژه",
    "calcProLive": "محاسبهٔ زنده · بدون نیاز به ارسال",
    "calcProIso": "پرسپکتیو",
    "calcProEnd": "مقطع",
    "calcProTop": "بالا",
    "calcProSchematic": "نمای شماتیک",
    "calcProDimensions": "اندازه‌گذاری",
    "calcProWireframe": "نمای شبکه‌ای",
    "calcProSnapshot": "ذخیرهٔ تصویر ↗",
    "calcProSummary": "خلاصهٔ قطعه",
    "calcProTheory": "وزن نظری، نه وزن تأییدشده",
    "calcProSnapshotInvalid": "ابتدا مقادیر معتبر وارد کنید.",
    "calcProSnapshotDone": "تصویر محاسبه آمادهٔ ذخیره شد.",
    "calcProSnapshotError": "ذخیرهٔ تصویر ممکن نشد؛ دوباره تلاش کنید.",
    "calcProShapeGroup": "انتخاب شکل قطعه",
    "calcProViews": "نماهای دوربین",
    "calc3dTitle": "ماشین‌حساب سه‌بعدی وزن",
    "calc3dIntro": "ابعاد را وارد کنید، قطعه را بچرخانید و وزن نظری آلیاژ را ببینید.",
    "calc3dInputs": "شکل و ابعاد قطعه",
    "calc3dAlloy": "چگالی مرجع آلیاژ",
    "calc3dTitanium": "تیتانیوم خالص — 4.51",
    "calc3dSteel": "فولاد کربنی — 7.85",
    "calc3dAluminum": "آلومینیوم — 2.70",
    "calc3dCustom": "چگالی دلخواه",
    "calc3dDensityNote": "چگالی‌ها تقریبی‌اند؛ مقدار گرید سفارش را تأیید کنید.",
    "calc3dDiameter": "قطر خارجی D (mm)",
    "calc3dWidth": "عرض W (mm)",
    "calc3dThickness": "ضخامت t (mm)",
    "calc3dLength": "طول L (m)",
    "calc3dReset": "بازنشانی مقادیر",
    "calc3dViewer": "نمای سه‌بعدی قطعه؛ با کشیدن یا کلیدهای جهت بچرخانید",
    "calc3dFallback": "نمایش سه‌بعدی در این مرورگر در دسترس نیست. محاسبهٔ وزن همچنان فعال است.",
    "calc3dRotate": "چرخش ↶",
    "calc3dZoomIn": "بزرگ‌نمایی +",
    "calc3dZoomOut": "کوچک‌نمایی −",
    "calc3dViewReset": "نمای اولیه",
    "calc3dHint": "برای چرخش بکشید · کلیدهای جهت برای چرخش · + / − برای زوم",
    "calc3dPerMeter": "وزن هر متر",
    "calc3dPerPiece": "وزن هر قطعه",
    "calc3dTotal": "وزن کل سفارش",
    "calc3dMethod": "روش محاسبه",
    "calc3dNote": "وزن نظری بر پایهٔ حجم × چگالی است؛ تلرانس ابعادی، پوشش و پرت لحاظ نشده‌اند. مدل شماتیک و خارج از مقیاس واقعی است؛ ابعاد نمایشی برای خوانایی تنظیم می‌شوند و در محاسبهٔ وزن به کار نمی‌روند. این ابزار جایگزین وزن‌کشی یا گواهی آلیاژ نیست.",
    "calc3dError": "مقدار مثبت و معتبر وارد کنید. تعداد باید عدد صحیح باشد و در لوله، دو برابر ضخامت از قطر کمتر باشد.",
    "calc3dOpen": "باز کردن ماشین‌حساب سه‌بعدی",
    "toolCalculator": "ماشین‌حساب وزن و ابعاد",
    "toolShape": "شکل مقطع",
    "toolRound": "میلگرد گرد",
    "toolSheetShape": "ورق مستطیلی",
    "toolTubeShape": "لوله گرد",
    "toolDensity": "چگالی (g/cm³)",
    "toolDiameter": "قطر بیرونی / قطر میلگرد (mm)",
    "toolThickness": "ضخامت (mm)",
    "toolWidth": "عرض (mm)",
    "toolLength": "طول (mm)",
    "toolQuantity": "تعداد",
    "toolWeight": "وزن تقریبی (kg)",
    "toolInvalid": "ابعاد مثبت وارد کنید؛ ضخامت لوله باید کمتر از نصف قطر باشد.",
    "toolCalcNote": "برآورد هندسی بدون تلرانس و پرت؛ قیمت یا وزن باسکول نیست.",
    "toolPrint": "چاپ / ذخیره PDF",
    "toolPDF": "دانلود PDF",
    "toolReference": "مرجع انتخاب و استعلام؛ نه گواهی انطباق. مشخصات، نسخه استاندارد، موجودی و صلاحیت کاربرد باید در سفارش تأیید شوند. کاربرد پزشکی نیازمند تأیید تخصصی و قانونی مستقل است.",
    "toolMissing": "طبق استعلام و تأیید فنی",
    "toolNotFound": "محصول موردنظر یافت نشد.",
    "toolIntro": "مشخصات محصولات، اشکال عرضه و گریدهای مرجع در یک مجموعه.",
    "toolStorage": "ذخیره انتخاب‌ها ممکن نیست؛ تنظیمات مرورگر را بررسی کنید.",
    "toolSelected": "محصول انتخاب‌شده",
    "toolDownloads": "دانلودها",
    "toolSheets": "دیتاشیت محصولات",
    "toolDownloadCatalog": "دانلود کاتالوگ PDF",
    "toolDownloadSheet": "دانلود دیتاشیت این محصول",
    "toolQuickActions": "دانلودها و مقایسه محصول",
    "toolBrowse": "انتخاب محصولات"
  },
  "en": {
    "products": "Products",
    "standards": "Standards",
    "grades": "Grades",
    "industries": "Industries",
    "suppliers": "Suppliers",
    "documents": "Documents",
    "articles": "Articles",
    "rfq": "RFQ",
    "about": "About",
    "contact": "Contact",
    "home": "Home",
    "getQuote": "Get a Quote",
    "requestQuote": "Request a Quote",
    "viewDetail": "View details",
    "backToList": "Back to list",
    "readMore": "Read article",
    "addToQuote": "Add to quote",
    "addedToQuote": "Added to your quote request",
    "density": "Density",
    "tensile": "Ultimate tensile",
    "yield": "Yield strength",
    "elongation": "Elongation",
    "grade": "Grade",
    "composition": "Composition",
    "applications": "Applications",
    "typicalGrades": "Typical grades",
    "governingStandard": "Governing standard",
    "dimensions": "Typical dimensions",
    "category": "Category",
    "search": "Search…",
    "all": "All",
    "viewAll": "View all",
    "overview": "Overview",
    "technicalData": "Technical data",
    "specifications": "Specifications",
    "sourcingStatus": "Sourcing status",
    "available": "Available for sourcing",
    "confirm": "Subject to confirmation",
    "pending": "Pending verification",
    "requestNow": "Request now",
    "rfqTitle": "Request for Quotation",
    "rfqNote": "Attachments are uploaded only on final submission. Maximum 3 files, 10 MB each.",
    "weightCalc": "Weight & dimension calculator",
    "selectGrade": "Select alloy & grade",
    "selectForm": "Cross-section",
    "selectSize": "Dimensions (mm)",
    "selectQty": "Pieces / kg",
    "totalWeight": "Total weight",
    "addToQuoteCalc": "Add to quote request",
    "draftEmpty": "Your quote request is still empty.",
    "name": "Full name",
    "email": "Email",
    "phone": "Phone / WhatsApp",
    "company": "Company",
    "country": "Country",
    "message": "Message",
    "apiConsent": "I consent to storing my details to handle this request under the privacy policy.",
    "apiNewsletterConsent": "I consent to a subscription request under the privacy policy.",
    "submitRfq": "Submit request",
    "rfqSent": "Your request was submitted. Our technical team will contact you shortly.",
    "noResults": "No results found. Please adjust the filters.",
    "related": "Related",
    "exploreIndustries": "Explore industries",
    "documentsLibrary": "Document library",
    "readDocument": "Read / download",
    "aboutShort": "Equipment and general component manufacturing",
    "homeTitle": "BEHINTECH — Titanium & Specialty Alloys",
    "homeDesc": "Titanium and specialty alloys: supply forms, grades, product comparison and quotation.",
    "productsTitle": "Titanium Products | BEHINTECH",
    "gradesTitle": "Titanium Grades | BEHINTECH",
    "standardsTitle": "ASTM Standards | BEHINTECH",
    "industriesTitle": "Industries | BEHINTECH",
    "suppliersTitle": "Supplier Database | BEHINTECH",
    "documentsTitle": "Document Library | BEHINTECH",
    "articlesTitle": "Technical Articles | BEHINTECH",
    "contactTitle": "Contact Us | BEHINTECH",
    "rfqPageTitle": "Request for Quotation | BEHINTECH",
    "aboutTitle": "About Us | BEHINTECH",
    "gradeTitle": "Grade | BEHINTECH — Titanium Grade",
    "standardTitle": "Standard | BEHINTECH — ASTM Standard",
    "industryTitle": "Industry | BEHINTECH",
    "productTitle": "Product | BEHINTECH — Titanium Product",
    "articleTitle": "Technical Article | BEHINTECH",
    "tiTitle": "Titanium",
    "tiSubtitle": "& Specialty Alloys",
    "tiIntro": "Compare grades, review technical specifications and request a quote for your application.",
    "tiProducts": "View products",
    "tiScroll": "Scroll to explore the products",
    "tiSkip": "Skip to applications ↓",
    "heroSubmit": "Submit RFQ",
    "trust1t": "Material Intelligence",
    "trust1p": "Comprehensive database of grades, standards and products",
    "trust2t": "Technical Expertise",
    "trust2p": "Engineering support from material selection to specification",
    "trust3t": "Global Supply",
    "trust3p": "Sourcing coordination based on each order’s specifications",
    "trust4t": "Quality Assurance",
    "trust4p": "Verified sources with MTC 3.1 certification and PMI/XRF",
    "matHead": "Alloy Families",
    "matViewAll": "View All Alloys <span class=\"arrow\">→</span>",
    "matTi": "Titanium",
    "matTiSub": "Strength. Lightweight.",
    "matAl": "Aluminum",
    "matAlSub": "Versatility. Performance.",
    "matNi": "Nickel Alloys",
    "matNiSub": "Corrosion resistance",
    "matSs": "Stainless Steel",
    "matSsSub": "Durability. Reliability.",
    "matCu": "Copper Alloys",
    "matCuSub": "Conductivity. Efficiency.",
    "engHead": "Engineering",
    "engLead": "BEHINTECH technical support in material selection, standards compliance and supply-chain verification.",
    "engMore": "Learn More <span class=\"arrow\">→</span>",
    "el1": "<i>01</i> Design & Engineering",
    "el2": "<i>02</i> Manufacturing",
    "el3": "<i>03</i> Inspection & Testing",
    "el4": "<i>04</i> Technical Support",
    "indHomeHead": "Alloys Across Industries",
    "indViewAll": "View Industries <span class=\"arrow\">→</span>",
    "indAero": "Equipment and general component manufacturing",
    "indOil": "Equipment and general component manufacturing",
    "indChem": "Chemical",
    "indMed": "Medical",
    "indEnergy": "Energy",
    "ctaHead": "Your Industrial Sourcing Starts Here",
    "ctaLead": "Pick the right materials, send your request — answered within 24 working hours with transparent pricing and valid certificates.",
    "ctaStart": "Start RFQ <span class=\"arrow\">→</span>",
    "ctaContact": "Contact Engineering",
    "prodH1": "Product range — at a glance",
    "prodLead": "Eight product families, from bar and sheet to wire and specialty parts. Explore reference specifications and compare products.",
    "resultsPrefix": "Results: ",
    "resultsSuffix": " products",
    "supSuffix": " suppliers",
    "grH1": "Titanium Grades",
    "grLead": "9 reference titanium grades — chemical composition, mechanical properties, applications and related standards. All technical values are published ASTM reference data.",
    "gradeReferenceTitle": "Titanium grade reference",
    "gradeReferenceLead": "Technical names, reference applications and specifications; final selection follows order requirements.",
    "gradeReferenceNote": "Selection reference only; application suitability, medical approval and standard edition require independent verification.",
    "gradeReferenceEyebrow": "Technical grade reference",
    "specSecH2": "Specialty alloys",
    "specSecLead": "Alloy reference information for initial material review and selection.",
    "thGrade": "Grade / Alloy",
    "thTechName": "Technical name",
    "thMainApp": "Main application",
    "thStd": "Common standard",
    "stdH1": "Reference ASTM Standards",
    "stdLead": "8 technical ASTM standards governing titanium product manufacturing and inspection — with scope, edition and applicable products.",
    "indH1": "Titanium Industries & Applications",
    "indLead": "General material applications in medical and laboratory equipment, water treatment, component manufacturing and architecture. Selection depends on each project’s requirements.",
    "supH1": "Complete Database of 108 Titanium Suppliers",
    "supLead": "Verified database of titanium suppliers, stockists and traders across 19 countries — with country, supply-chain role, phone, email and website.",
    "hsSupp": "Verified suppliers",
    "hsCnt": "Countries in database",
    "hsIr": "Iran-based suppliers",
    "hsEu": "EU stockists",
    "supLabelRegion": "Region",
    "supLabelCountry": "Country",
    "supLabelSpec": "Product specialty",
    "supFormNote": "Filters update the database in real time.",
    "supThCity": "Country / City",
    "supThName": "Supplier name",
    "supThRole": "Chain role",
    "supThPhone": "Phone",
    "supThEmail": "Email",
    "supThWeb": "Website",
    "supThProducts": "Products / titanium grades",
    "docH1": "Technical Document Library",
    "docLead": "Datasheets, catalogues, quality checklists, RFQ templates and industry brochures — the platform's technical document hub.",
    "docNote": "<strong>Note:</strong> Technical documents are prepared from ASTM reference data and the 2026 market report.",
    "artH1": "Titanium Technical Articles",
    "artLead": "Engineering guides, standard reviews, quality handbooks and market analysis — data-driven content.",
    "ctLead": "For RFQs, technical guidance or supply-chain collaboration, get in touch with the BEHINTECH technical team. All requests answered within 24 working hours.",
    "ctFormTitle": "Contact Form",
    "ctSubject": "Subject",
    "ctOpt1": "Price inquiry & purchase",
    "ctOpt2": "Technical guidance / grade selection",
    "ctOpt3": "Supply-chain collaboration",
    "ctOpt4": "Technical support & inspection",
    "ctOpt5": "Other",
    "ctSent": "Your message was submitted successfully. We will contact you shortly.",
    "ctSentShort": " Message sent ✓",
    "ctTel": "Phone",
    "ctHours": "Saturday–Thursday · 9:00–18:00",
    "ctEmailL": "Email",
    "ctResp": "24-hour response",
    "ctWaL": "WhatsApp",
    "ctWa": "Live technical support",
    "ctAddrL": "Address",
    "ctAddr": "Tehran, industrial district<br><span style=\"font-weight:400;font-size:.85rem;color:var(--txt-mute);\">BEHINTECH technical office</span>",
    "ctPrefer": "<strong>Prefer a formal quote?</strong> Use the dedicated RFQ form instead of a general message so your request gets a specialized technical review.",
    "ctGo": "Go to RFQ form <span class=\"arrow\">→</span>",
    "rfqFormTag": "RFQ · Form",
    "rfqSelectPh": "— Select —",
    "rfqFraud": "<strong>Avoid fraud:</strong> always state the governing standard (ASTM/AMS), grade, dimensions and certification level precisely. Every request gets a transparent answer with valid documents.",
    "rfqClearBtn": "Clear request",
    "rfqQuick": "Quick add · Weight estimate",
    "rfqOptRound": "Round Bar",
    "rfqOptSheet": "Sheet / Plate",
    "rfqOptTube": "Pipe / Tube",
    "rfqLen": "Length / qty",
    "rfqCheck": "Checklist",
    "rfqCheckPh": "Before you send",
    "rfqChk1": " State the governing standard and grade precisely (ASTM B265/B348/B338...)",
    "rfqChk2": " Include dimensions, length and requested quantity (MOQ)",
    "rfqChk3": " Ask about prepayment, settlement and inspection options (SGS/BV/PMI)",
    "rfqChk4": " Require MTC 3.1 certification and XRF testing",
    "abH1": "BEHINTECH — the specialty platform for<br><em>Titanium & Specialty Alloys</em>",
    "abLead": "We are an independent B2B platform combining metallurgical expertise, balanced sourcing across the titanium chain and full industrial-purchasing transparency.",
    "abRoleH2": "Our Role in the Titanium Chain",
    "abRoleLead": "BEHINTECH focuses on clear material information, order requirement review and transparent quotation for equipment and general component manufacturing.",
    "abFs1t": "Reference technical catalogue",
    "abFs1p": "13 product forms, 9 grades, 8 ASTM standards and 8 key industries with standard-based technical data.",
    "abFs2t": "Supply network",
    "abFs2p": "Sourcing coordinated around product form, grade and order documentation.",
    "abFs3t": "Trust process",
    "abFs3p": "MTC 3.1 certification, PMI/XRF testing, transparent price ranges and 24-hour RFQ responses.",
    "abPrinH2": "Our Four Core Principles",
    "abPr1t": "Technical Accuracy",
    "abPr1p": "Every technical value is based on a standard reference and a verifiable source.",
    "abPr2t": "Price Transparency",
    "abPr2p": "Indicator price ranges with origin (FOB/CIF) and supply terms stated.",
    "abPr3t": "Validation",
    "abPr3p": "MTC 3.1 mandatory, non-destructive PMI/XRF testing and third-party inspection available.",
    "abPr4t": "Responsiveness",
    "abPr4p": "RFQs answered within 24 working hours with technical and commercial proposals.",
    "abWhyH2": "Why Titanium, and Why Now?",
    "abWhyLead": "The global titanium market is valued at around USD 29.8 billion in 2026 and growing at 6.1% through 2030. Global metal demand in 2026 exceeds 238.8 kt, of which 69.4% is alloys. Despite local ilmenite deposits, most titanium sections are sourced through China, Dubai and Istanbul corridors — creating major opportunities in chain renewal and transparent buying platforms.",
    "abBtn": "Start an RFQ <span class=\"arrow\">→</span>",
    "abRegionH2": "Regional Supply-Chain Analysis",
    "abRegionLead": "Each region in the titanium chain has its own role, advantages and verification conditions. This analysis is estimated from the master database.",
    "abRoadH2": "18-Month Execution Plan (R&D Scenario)",
    "abRoadLead": "Execution phases with timelines, key actions and budgeting for two scenarios (lean startup and industrial R&D center).",
    "abActH2": "First 90-Day Action Plan",
    "abDataH2": "Reference Sources & QA Notes",
    "abDataLead": "Every technical value on this platform is tied to a reference source with its verification status recorded. Unverifiable values are never shown as confirmed.",
    "abSrcH2": "Reference Sources",
    "abQaH2": "QA Notes",
    "abCtaH2": "Let's Advance Your Titanium Project with Engineering Precision",
    "abCtaLead": "From RFQ to certified supply — an industrial teammate beside you.",
    "abCtaBtn": "Request a Quote <span class=\"arrow\">→</span>",
    "abCtaContact": "Contact Us",
    "thFaz": "Phase",
    "thPeriod": "Timeline",
    "thActions": "Key actions",
    "thBudgetA": "Scenario A budget",
    "thBudgetB": "Scenario B budget",
    "thSource": "Source",
    "thType": "Type",
    "thReview": "Review",
    "roleLabel": "Role: ",
    "keyCenters": "Key locations:",
    "outputChip": "Output",
    "notFound": "Item not found",
    "artNotFound": "Article not found",
    "backToCatalog": "Back to catalogue",
    "backToGrades": "Back to grade list",
    "backToStdList": "Back to standards list",
    "backToIndustries": "Back to industries",
    "backToArticles": "Back to articles",
    "refEyebrow": "Technical reference",
    "alertRef": "<strong>Technical reference list:</strong> this page is part of the reference catalogue and does not represent stock or a supply guarantee. Sourcing status is announced after final confirmation.",
    "gradesUnit": "grades",
    "policyTag": "Policy",
    "linksTag": "Links",
    "special": "Special",
    "mechTitle": "Mechanical data",
    "heatKey": "Heat condition",
    "chemTitle": "Chemical composition",
    "typeKey": "Type",
    "dataTitle": "Data status",
    "dataNote": "Published standard reference values (minimum/typical). This page is not a material or stock guarantee; contact our technical team for a firm commitment.",
    "stdDataTitle": "Standard data",
    "keyCode": "Code",
    "keyPub": "Publisher",
    "keyEd": "Edition",
    "keyScope": "Scope",
    "notesTitle": "Notes",
    "keyNote": "Reference note",
    "keyFull": "Full text",
    "keySrc": "Source",
    "noProds": "This standard applies mainly to titanium fittings and welded parts.",
    "relatedTitle": "Related standards",
    "nextTag": "Next",
    "docsTag": "Docs",
    "stdRfqNote": "To request products under this standard, fill in the RFQ form and reference this standard in the description.",
    "indRfqNote": "To source titanium materials for this industry, send your RFQ mentioning the application and required standards.",
    "indDocsNote": "For deeper reading, download related brochures and datasheets from the document library.",
    "artRfqNote": "To request materials covered by this article, send your technical RFQ.",
    "productInvalid": "Invalid product code.",
    "verificationTag": "Verification",
    "sourceLink": "Source ↗",
    "brandSub": "Titanium & Specialty Alloys",
    "status": "Status",
    "abEyeRegion": "Region Strategy",
    "abEyeRoad": "R&D Roadmap",
    "abEyeAct": "90-Day Action Plan",
    "abEyeData": "Data Integrity",
    "grEyeSpecial": "Specialty Alloys",
    "navMaterials": "Alloys",
    "navGradesStd": "Grades & Standards",
    "navSearch": "Advanced Search",
    "navEngineering": "Engineering",
    "navManufacturing": "Manufacturing",
    "navQuality": "Quality & Testing",
    "navResources": "Resources",
    "navCompany": "Company",
    "navCapabilities": "Capabilities",
    "navCareers": "Careers",
    "ftCompany": "Company",
    "ftMaterialsProducts": "Alloys & Products",
    "ftResources": "Resources",
    "ftNewsletter": "Subscribe to our newsletter",
    "ftEmailPh": "Your email address",
    "ftSubscribed": "You're subscribed ✓",
    "ftPrivacy": "Privacy Policy",
    "ftTerms": "Terms & Conditions",
    "ftDisclaimer": "Disclaimer",
    "ftRights": "All rights reserved.",
    "ftArticles": "Technical Articles",
    "ftDatasheets": "Datasheets",
    "ftStandardsLib": "Standards Library",
    "ftCatalogues": "Product Catalogues",
    "ftGuides": "Guides",
    "statYears": "Years Experience",
    "statProducts": "Products & Grades",
    "statCountries": "Countries",
    "tiHead": "Technical Intelligence",
    "tiLead": "In-depth material data, standards, properties and engineering insights for confident selection and application.",
    "tiBtn": "Explore Technical Intelligence",
    "ctaBandHead": "Have a Material or Sourcing Requirement?",
    "ctaBandLead": "Get expert support, competitive supply and fast response from our team.",
    "ctaBandBtn": "Submit Your RFQ",
    "famHead": "Alloy Families",
    "famLead": "Explore our premium material categories for industrial applications.",
    "indAuto": "Automotive",
    "rfqStep1": "Specifications",
    "rfqStep2": "Review",
    "rfqStep3": "Submit",
    "rfqCatLabel": "Product Category",
    "rfqCatPh": "Select…",
    "rfqCatTi": "Titanium",
    "rfqCatAl": "Aluminium",
    "rfqCatNi": "Nickel Alloys",
    "rfqCatSs": "Stainless Steel",
    "rfqCatCu": "Copper & Bronze",
    "rfqCatOther": "Other",
    "rfqGradeLabel": "Grade / Material",
    "rfqQtyLabel": "Quantity",
    "rfqDetailsLabel": "Details",
    "rfqAttach": "Attachments",
    "rfqDrop": "Drag & drop files or click to browse",
    "rfqDropHint": "PDF, JPG, PNG — max 10 MB per file",
    "rfqContinue": "Continue to Review",
    "rfqBack": "Back",
    "rfqErrCat": "Please select a product category.",
    "rfqErrQty": "Please enter a quantity.",
    "rfqDraftNote": "A saved inquiry from the products pages was restored.",
    "tyTitle": "Request Received | BEHINTECH",
    "tyHead": "Your request has been received!",
    "tyLead": "Thank you for your submission. Our team will contact you within 24 business hours.",
    "tyRef": "Reference number",
    "tyCopy": "Click the code to copy it.",
    "tyNew": "Submit another RFQ",
    "tyHome": "Back to home",
    "navMatEng": "Materials Engineering",
    "navAudit": "Supply Chain Audit",
    "navDocs": "Technical Documentation",
    "matCuDesc": "Industrial copper and bronzes with high conductivity for electronics and equipment.",
    "mtiFormsP": "Round bar • Sheet & plate • Tube & pipe • Wire • Forgings • Powder",
    "mtiAppsP": "Medical and laboratory equipment, water treatment, general components, architecture and consumer products. Suitability must be independently verified for each use.",
    "engDocsH": "Technical Documentation",
    "engDocsP": "MTC 3.1, PMI/XRF reports, NDT reports, datasheets and delivery documentation packs for every order.",
    "resCatP": "BEHINTECH product catalogues and technical brochures available for download.",
    "spVal1": "19 countries — supply network across Asia, Europe and the Middle East",
    "spVal2": "Titanium sponge & billet, specialty alloy plate and bar",
    "spVal3": "ISO 9001, AS9100, PED, MTC 3.1",
    "spVal4": "25+ years — 1000+ successful orders",
    "matPageTitle": "Alloy Families | BEHINTECH",
    "mtiPageTitle": "Titanium | BEHINTECH",
    "gsPageTitle": "Grades & Standards | BEHINTECH",
    "engPageTitle": "Engineering | BEHINTECH",
    "resPageTitle": "Resources | BEHINTECH",
    "coPageTitle": "About Us | BEHINTECH",
    "carPageTitle": "Careers | BEHINTECH",
    "manPageTitle": "Supply Chain & Manufacturing | BEHINTECH",
    "qPageTitle": "Quality & Certification | BEHINTECH",
    "spPageTitle": "Supplier Profile | BEHINTECH",
    "termsPageTitle": "Terms of Use | BEHINTECH",
    "privacyPageTitle": "Privacy Policy | BEHINTECH",
    "discPageTitle": "Disclaimer | BEHINTECH",
    "smPageTitle": "Sitemap | BEHINTECH",
    "rfqHead": "Request a Quote",
    "rfqLead": "Send us your material specs and requirements; our team replies with the best price and lead time.",
    "rfqSubmit": "Submit RFQ",
    "rfqDesc": "Submit a material inquiry in three steps: specifications, review and submit — with technical file attachments.",
    "rfqDetailsPh": "Product form, dimensions, standard, certificates, delivery time…",
    "navSuppliers": "Supplier Profile",
    "matLead": "BEHINTECH's core alloy families with full coverage of forms, grades and international standards.",
    "matTiDesc": "Commercially pure titanium and alloys in bar, sheet, tube and special forms to order-specific requirements.",
    "matAlDesc": "High-strength 6xxx and 7xxx aluminium alloys for structures and transportation.",
    "matNiDesc": "Inconel, Hastelloy and Monel for corrosive and high-temperature environments.",
    "matSsDesc": "Austenitic, ferritic and duplex stainless steels for process, food and marine duty.",
    "mtiHead": "Titanium",
    "mtiLead": "Titanium bar, plate, tube, wire and forgings from CP grades to Ti-6Al-4V — supplied with certification and inspection.",
    "mtiGradesHead": "Common Grades",
    "mtiThGrade": "Grade",
    "mtiThUns": "UNS",
    "mtiThUse": "Typical Use",
    "mtiUse1": "General engineering & corrosion",
    "mtiUse2": "Chemical & marine",
    "mtiUse3": "Equipment and general component manufacturing",
    "mtiUse4": "Medical (implants)",
    "mtiUse5": "Equipment and general component manufacturing",
    "mtiFormsHead": "Supply Forms",
    "mtiAppsHead": "Applications",
    "mtiCta": "Request Titanium Pricing",
    "gsHead": "Grades & Standards",
    "gsLead": "Search grades, view properties and access related ASTM, EN and ISO standards.",
    "gsSearchPh": "Search grades… e.g. Gr.2, 316, Inconel 625",
    "gsNoRes": "No results found.",
    "gsStdHead": "Reference Standards",
    "engC1t": "Material Selection",
    "engC1p": "Grade comparison by properties, temperature, corrosion and budget.",
    "engC2t": "Standards Compliance",
    "engC2p": "ASTM, EN, ISO and execution-range checks before ordering.",
    "engC3t": "Failure Analysis",
    "engC3p": "Root-cause review of failed parts with replacement guidance.",
    "engC4t": "Supply Audit",
    "engC4p": "Supplier assessment and materials supply-chain transparency.",
    "resHead": "Resources",
    "resLead": "Articles, datasheets, standards library and technical guides from BEHINTECH.",
    "resC1t": "Technical Articles",
    "resC1p": "Expert analysis of materials and industries.",
    "resC2t": "Datasheets",
    "resC2p": "Properties, dimensions and specifications of grades.",
    "resC3t": "Standards Library",
    "resC3p": "ASTM, EN and ISO material standards.",
    "coHead": "About Us",
    "coLead": "BEHINTECH is a specialized platform for advanced materials and specialty alloys — connecting materials intelligence with industrial supply chains.",
    "coStory": "BEHINTECH focuses on clear material selection, reviewable specifications and a straightforward quotation process.",
    "coStatsHead": "At a Glance",
    "carHead": "Careers",
    "carLead": "Join the BEHINTECH team and make an impact in the advanced materials industry.",
    "carNoOpen": "No open positions right now — send us your CV for future collaboration.",
    "carMail": "Send your CV",
    "manHead": "Supply Chain & Manufacturing",
    "manLead": "From mill to delivery: BEHINTECH's production and supply network with quality control at every stage.",
    "manP1t": "Melting & Rolling",
    "manP1p": "Sourced from ISO-certified mills with chemistry control.",
    "manP2t": "Forging & Annealing",
    "manP2p": "Forming and heat treatment to order specification.",
    "manP3t": "Machining",
    "manP3p": "Cutting, turning and drilling of semi-finished parts.",
    "manP4t": "Coating & Finishing",
    "manP4p": "Polishing, passivation and protective coatings.",
    "manP5t": "Inspection",
    "manP5p": "PMI, ultrasonic, dye-penetrant and MTC 3.1 issuance.",
    "qHead": "Quality & Certification",
    "qLead": "BEHINTECH quality is documented, traceable and aligned with international standards.",
    "qC1t": "ISO 9001",
    "qC1p": "Quality management system across all processes.",
    "qC2t": "MTC 3.1 Certification",
    "qC2p": "EN 10204 test certificate with every delivery.",
    "qC3t": "PMI/XRF Inspection",
    "qC3p": "Chemistry verification in warehouse and on site.",
    "qC4t": "NDT",
    "qC4p": "Ultrasonic and dye-penetrant non-destructive testing.",
    "spHead": "Supplier Profile",
    "spLead": "Verified supplier profiles with performance records, capacity and certifications.",
    "spVerified": "Verified Supplier",
    "spCat1": "Country & Coverage",
    "spCat2": "Key Products",
    "spCat3": "Certifications",
    "spCat4": "Performance Record",
    "smHead": "Sitemap",
    "smLead": "Every BEHINTECH page at a glance.",
    "smProducts": "Products",
    "smTechnical": "Technical",
    "smCompanyCol": "Company",
    "smLegal": "Legal",
    "termsHead": "Terms of Use",
    "termsLead": "Request data and privacy",
    "termsS1h": "Acceptance",
    "termsS1p": "By using the BEHINTECH website you accept these terms. If you do not agree, please refrain from using the site.",
    "termsS2h": "Technical Content",
    "termsS2p": "Grade and standards information is general in nature and does not replace an official specification or engineering advice; the buyer makes the final decision.",
    "termsS3h": "Orders",
    "termsS3p": "Inquiries are non-binding; a contract is formed after proforma and payment terms are confirmed.",
    "privacyHead": "Privacy Policy",
    "privacyLead": "Request data and privacy",
    "privacyS1h": "Data We Collect",
    "privacyS1p": "On final submission with consent, contact details, request details, allowed attachments and consent time are stored on the server. Newsletter requests are recorded separately. Success is acknowledged only after server storage.",
    "privacyS2h": "Use of Data",
    "privacyS2p": "Requests and attachments are accessible only to authorized administrators. The management panel uses a session cookie. Newsletter requests remain pending review; no automatic email is sent.",
    "privacyS3h": "Your Rights",
    "privacyS3p": "You may request access, correction or deletion of your data via the contact page.",
    "discHead": "Disclaimer",
    "discLead": "Request data and privacy",
    "discS1p": "This website is provided 'as is'; BEHINTECH does not warrant its accuracy, completeness or freshness.",
    "discS2p": "External links are provided for convenience; the content of third-party sites is the responsibility of their owners.",
    "discS3p": "Use of the technical information on this site is at your own risk; seek specialized engineering advice for critical decisions.",
    "ftMadeBy": "Made by",
    "crRole": "Creator & Developer of BEHINTECH",
    "crBio": "Designer and developer of B2B industrial websites focused on UX, technical data and materials supply chains.",
    "crSk1": "Web Development",
    "crSk2": "UI Design",
    "crSk3": "Software Engineering",
    "crSk4": "Technical Data",
    "crMail": "Email",
    "crWa": "WhatsApp",
    "toolCompare": "Compare products",
    "toolCatalog": "Complete catalog",
    "toolSheet": "Product datasheet",
    "toolAddCompare": "Add to comparison",
    "toolRemove": "Remove from comparison",
    "toolLimit": "Compare up to 4 products.",
    "toolEmpty": "Choose two to four products from the catalog to start.",
    "toolClear": "Clear selections",
    "toolForms": "Supply forms",
    "toolFormsLead": "Choose your supply form, then review grades and order specifications.",
    "toolBar": "Bar & billet",
    "toolFlat": "Sheet, plate & strip",
    "toolTube": "Pipe, tube & fittings",
    "toolSpecial": "Wire, forgings & special forms",
    "calcProLive": "Live calculation · no submission needed",
    "calcProIso": "Perspective",
    "calcProEnd": "End view",
    "calcProTop": "Top view",
    "calcProSchematic": "Schematic preview",
    "calcProDimensions": "Dimensions",
    "calcProWireframe": "Wireframe",
    "calcProSnapshot": "Save image ↗",
    "calcProSummary": "Part summary",
    "calcProTheory": "Theoretical, not certified weight",
    "calcProSnapshotInvalid": "Enter valid values before saving an image.",
    "calcProSnapshotDone": "Calculation image ready to save.",
    "calcProSnapshotError": "Image export failed. Please try again.",
    "calcProShapeGroup": "Choose part shape",
    "calcProViews": "Camera views",
    "calc3dTitle": "3D weight calculator",
    "calc3dIntro": "Enter dimensions, rotate the part and explore the theoretical alloy weight.",
    "calc3dInputs": "Shape & dimensions",
    "calc3dAlloy": "Reference alloy density",
    "calc3dTitanium": "Commercially pure titanium — 4.51",
    "calc3dSteel": "Carbon steel — 7.85",
    "calc3dAluminum": "Aluminium — 2.70",
    "calc3dCustom": "Custom density",
    "calc3dDensityNote": "Densities are approximate. Confirm the density for your ordered grade.",
    "calc3dDiameter": "Outside diameter D (mm)",
    "calc3dWidth": "Width W (mm)",
    "calc3dThickness": "Thickness t (mm)",
    "calc3dLength": "Length L (m)",
    "calc3dReset": "Reset values",
    "calc3dViewer": "3D part view; drag or use arrow keys to rotate",
    "calc3dFallback": "3D is unavailable in this browser. The weight calculator still works.",
    "calc3dRotate": "Rotate ↶",
    "calc3dZoomIn": "Zoom in +",
    "calc3dZoomOut": "Zoom out −",
    "calc3dViewReset": "Reset view",
    "calc3dHint": "Drag to orbit · Arrow keys to rotate · + / − to zoom",
    "calc3dPerMeter": "Weight per metre",
    "calc3dPerPiece": "Weight per piece",
    "calc3dTotal": "Total order weight",
    "calc3dMethod": "Calculation method",
    "calc3dNote": "Theoretical weight = volume × density; dimensional tolerances, coatings and waste are excluded. This schematic is not to scale: display dimensions are adjusted for legibility and are never used to calculate mass. Not a substitute for weighing or a material certificate.",
    "calc3dError": "Enter positive, finite values. Quantity must be a whole number. For a tube, twice the wall thickness must be less than the outside diameter.",
    "calc3dOpen": "Open 3D calculator",
    "toolCalculator": "Weight & dimension calculator",
    "toolShape": "Cross-section",
    "toolRound": "Round bar",
    "toolSheetShape": "Rectangular sheet",
    "toolTubeShape": "Round tube",
    "toolDensity": "Density (g/cm³)",
    "toolDiameter": "Outside / bar diameter (mm)",
    "toolThickness": "Thickness (mm)",
    "toolWidth": "Width (mm)",
    "toolLength": "Length (mm)",
    "toolQuantity": "Quantity",
    "toolWeight": "Estimated weight (kg)",
    "toolInvalid": "Enter positive dimensions. Tube wall thickness must be less than half the diameter.",
    "toolCalcNote": "Geometric estimate excluding tolerances and scrap; not a price or certified measured weight.",
    "toolPrint": "Print / save PDF",
    "toolPDF": "Download PDF",
    "toolReference": "Selection and RFQ reference, not a conformity certificate. Specifications, standard edition, availability and application suitability require order-specific verification. Medical use requires independent technical and regulatory approval.",
    "toolMissing": "Subject to RFQ and technical confirmation",
    "toolNotFound": "Product not found.",
    "toolIntro": "Product specifications, supply forms and reference grades in one collection.",
    "toolStorage": "Unable to save selections; check browser storage settings.",
    "toolSelected": "selected products",
    "toolDownloads": "Downloads",
    "toolSheets": "Product datasheets",
    "toolDownloadCatalog": "Download catalog PDF",
    "toolDownloadSheet": "Download this datasheet",
    "toolQuickActions": "Product downloads and comparison",
    "toolBrowse": "Choose products"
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

    ]},
    { href: "products.html", key: "products", match: ["product.html"] },
    { href: "catalog.html", key: "toolDownloads", match: ["datasheet.html", "compare.html", "calculator.html"] },
    { href: "grades-standards.html", key: "navGradesStd", match: ["grade.html", "standard.html", "grades.html", "standards.html"], children: [
      { href: "grades.html", key: "grades" },
      { href: "standards.html", key: "standards" }
    ]},
    { href: "industries.html", key: "industries", match: ["industry.html"] },
    { href: "company.html", key: "navCompany", match: ["about.html", "contact.html", "careers.html", "manufacturing.html", "quality.html"], children: [
      { href: "about.html", key: "about" },
      { href: "about.html#capabilities", key: "navCapabilities" },
      { href: "careers.html", key: "navCareers" },
      { href: "manufacturing.html", key: "navManufacturing" },
      { href: "quality.html", key: "navQuality" },

      { href: "contact.html", key: "contact" }
    ]}
  ];

  var SUBDIR = /\/(rfq|legal)\//.test(location.pathname);
  function hp(u) { return SUBDIR ? "../" + u : u; }

  function headerHTML() {
    var path = location.pathname.split("/").pop() || "index.html";
    var caret = '<svg class="caret" aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg>';
    var links = navItems.map(function (n) {
      var active = path === n.href || (n.match && n.match.indexOf(path) >= 0);
      if (n.key === "toolDownloads") {
        var suffix = lang === "en" ? "-en" : "";
        var currentId = new URLSearchParams(location.search).get("id") || (path === "product.html" ? "PRD-001" : "");
        var current = (path === "product.html" || path === "datasheet.html") &&
          window.BEHINTECK && window.BEHINTECK.products.find(function (p) { return p.id === currentId; });
        var downloads = '<a href="' + hp("catalog.html") + '">' + t("toolCatalog") + '</a>' +
          '<a download href="' + hp("downloads/BEHINTECH-Catalog" + suffix + ".pdf") + '">' + t("toolDownloadCatalog") + '</a>' +
          '<a href="' + hp("products.html#productGrid") + '">' + t("toolSheets") + '</a>';
        if (current) downloads += '<a download href="' + hp("downloads/" + encodeURIComponent(current.id) + suffix + ".pdf") + '">' + t("toolDownloadSheet") + '</a>';
        downloads += '<a href="' + hp("calculator.html") + '">' + t("calc3dTitle") + '</a>';
        downloads += '<a href="' + hp("compare.html") + '">' + t("toolCompare") + '</a>';
        return '<details class="nav-item downloads-nav' + (active ? ' active' : '') + '"><summary>' + t("toolDownloads") +
          caret + '</summary><div class="nav-drop">' + downloads + '</div></details>';
      }
      if (!n.children) {
        return '<a href="' + hp(n.href) + '"' + (active ? ' class="active"' : "") + ">" + t(n.key) + "</a>";
      }
      var kids = n.children.map(function (c) {
        return '<a href="' + hp(c.href) + '"' + (path === c.href.split("#")[0] ? ' class="active"' : "") + ">" + t(c.key) + "</a>";
      }).join("");
      return '<div class="nav-item' + (active ? " active" : "") + '"><a href="' + hp(n.href) + '">' + t(n.key) + caret + '</a><div class="nav-drop">' + kids + "</div></div>";
    }).join("");
    var next = lang === "fa" ? "EN" : "\u0641\u0627\u0631\u0633\u06CC";
    return '<header class="site-header"><div class="wrap header-inner">' +
      '<a class="brand" href="' + hp("index.html") + '"><span class="brand-mark" aria-hidden="true">' +
      '<svg viewBox="0 0 48 52" fill="none"><defs><linearGradient id="bh-metal" x2="0.82" y2="1"><stop stop-color="#f8fcff"/><stop offset=".35" stop-color="#acc7e0"/><stop offset=".53" stop-color="#fff"/><stop offset="1" stop-color="#8ba9ca"/></linearGradient></defs>' +
      '<path d="M24 2 45 14v24L24 50 3 38V14Z" stroke="url(#bh-metal)" stroke-width="2"/>' +
      '<path d="M13 14h15c9 0 11 8 5 12 7 3 4 12-5 12H13l2-5h12c4 0 4-5 0-5h-8l2-4h6c4 0 4-5 0-5H11Z" fill="url(#bh-metal)"/>' +
      '<path d="m12 22 6 0-4 9H8Z" fill="#79caff"/></svg></span>' +
      '<span class="brand-text"><span class="brand-name" dir="ltr">BEHIN<span>TECH</span></span><span class="brand-sub" data-i18n="brandSub">تیتانیوم و آلیاژهای خاص</span></span></a>' +
      '<nav class="main-nav" id="mainNav" aria-label="' + (lang === "fa" ? "منوی اصلی" : "Main navigation") + '">' + links + "</nav>" +
      '<div class="header-tools">' +
      '<a class="hdr-search" href="' + hp("grades-standards.html") + '" aria-label="' + (lang === "fa" ? "جستجوی گرید و استاندارد" : "Search grades and standards") + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m21 21-5-5"/></svg></a>' +
      '<button class="lang-toggle" id="langToggle" type="button" aria-label="' + (lang === "fa" ? "English" : "فارسی") + '"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/></svg>' + next + "</button>" +
      '<a class="btn btn-gold btn-sm btn-rfq" href="' + hp("rfq.html") + '">' + t("getQuote") + '<span class="quote-arrow"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg></span></a>' +
      '<button class="menu-btn" id="menuBtn" type="button" aria-controls="mainNav" aria-expanded="false" aria-label="Menu"><span></span></button>' +
      "</div></div></header>";
  }

  function footerHTML() {
    var yr = new Date().getFullYear();
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><a class="brand" href="' + hp("index.html") + '"><span class="brand-mark"><span>B</span></span>' +
      '<span class="brand-text"><span class="brand-name">BEHINTECH</span><span class="brand-sub" data-i18n="brandSub">تیتانیوم و آلیاژهای خاص</span></span></a>' +
      '<p>' + t("aboutShort") + '</p>' +
      '</div>' +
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
      '<div class="footer-col"><h5>' + t("products") + '</h5>' +
      '<a href="' + hp("products.html") + '">' + t("products") + '</a>' +
      '<a href="' + hp("compare.html") + '">' + t("toolCompare") + '</a>' +
      '<a href="' + hp("calculator.html") + '">' + t("calc3dTitle") + '</a>' +
      '<a href="' + hp("catalog.html") + '">' + t("toolCatalog") + '</a>' +
      '<a href="' + hp("standards.html") + '">' + t("standards") + '</a></div>' +
      '<div class="footer-news"><h5>' + t("ftNewsletter") + '</h5>' +
      '<form id="nlForm" class="nl-form" method="post" action="/api/newsletter"><input type="email" required data-i18n-ph="ftEmailPh" placeholder="ایمیل شما"><button type="submit" aria-label="Subscribe">\u2192</button><label class="api-consent"><input type="checkbox" name="consent" required><span data-i18n="apiNewsletterConsent">' + t("apiNewsletterConsent") + '</span></label><input class="api-honeypot" name="website" tabindex="-1" aria-hidden="true" autocomplete="off"></form></div>' +
      '</div>' +
      '<div class="footer-bottom"><span class="fb-links">' +
      '<a href="' + hp("privacy.html") + '">' + t("ftPrivacy") + '</a><i>\u00B7</i>' +
      '<a href="' + hp("terms.html") + '">' + t("ftTerms") + '</a><i>\u00B7</i>' +
      '<a href="' + hp("disclaimer.html") + '">' + t("ftDisclaimer") + '</a></span>' +
      '<span class="fb-credit"><span data-i18n="ftMadeBy">ساخته شده توسط</span> <button type="button" class="fb-creator" id="creatorBtn">RwinFu</button></span>' +
      '<span>\u00A9 ' + yr + ' BEHINTECH. ' + t("ftRights") + '</span>' +
      '</div></div></footer>';
  }

  function initNavHighlight(nav) {
    var desktop = matchMedia("(min-width: 1181px)");
    function highlight(item) {
      if (!desktop.matches || !item) {
        nav.classList.remove("highlighted");
        return;
      }
      nav.style.setProperty("--nav-x", item.offsetLeft + "px");
      nav.style.setProperty("--nav-width", item.offsetWidth + "px");
      nav.classList.add("highlighted");
    }
    function restore() {
      highlight(nav.querySelector(":scope > :focus-within") || nav.querySelector(":scope > .active"));
    }
    Array.from(nav.children).forEach(function (item) {
      item.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "mouse") highlight(item);
      });
      item.addEventListener("focusin", function () { highlight(item); });
    });
    nav.addEventListener("pointerleave", restore);
    nav.addEventListener("focusout", function (event) {
      if (!nav.contains(event.relatedTarget)) highlight(nav.querySelector(":scope > .active"));
    });
    if (window.ResizeObserver) new ResizeObserver(restore).observe(nav);
    restore();
  }

  function injectLayout() {
    var headSlot = document.getElementById("header-slot");
    var footSlot = document.getElementById("footer-slot");
    if (headSlot) headSlot.outerHTML = headerHTML();
    if (footSlot) footSlot.outerHTML = footerHTML();
    var nav = document.getElementById("mainNav");
    if (nav) initNavHighlight(nav);

    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.addEventListener("click", function () {
      lang = lang === "fa" ? "en" : "fa";
      try { localStorage.setItem("bh-lang", lang); }
      catch { applyLang(); return; }
      applyLang();
      location.reload();
    });
    var menuBtn = document.getElementById("menuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-label", lang === "fa" ? "فهرست ناوبری" : "Navigation menu");
    function closeMenu(restoreFocus) {
      document.body.classList.remove("menu-open");
      if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
        if (restoreFocus) menuBtn.focus();
      }
    }
    if (menuBtn) menuBtn.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".site-header")) closeMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        // Close an expanded downloads submenu first, then the whole mobile menu.
        if (downloadsMenu && downloadsMenu.open) return;
        closeMenu(true);
      }
    });
    window.matchMedia("(min-width: 1181px)").addEventListener("change", function (e) {
      if (e.matches) closeMenu(false);
    });
    var downloadsMenu = document.querySelector(".downloads-nav");
    if (downloadsMenu) {
      document.addEventListener("click", function (e) {
        if (!downloadsMenu.contains(e.target)) downloadsMenu.open = false;
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && downloadsMenu.open) {
          downloadsMenu.open = false;
          downloadsMenu.querySelector("summary").focus();
        }
      });
    }
    var navLinks = document.querySelectorAll(".main-nav a");
    navLinks.forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        if (downloadsMenu) downloadsMenu.open = false;
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      });
    });
    var nl = document.getElementById("nlForm");
    if (nl) nl.addEventListener("submit", function (e) {
      e.preventDefault();
      if (window.BEHINTECH_API) window.BEHINTECH_API.subscribe(nl);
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
        '<p class="cm-role" data-i18n="crRole">سازنده و توسعه‌دهنده پلتفرم BEHINTECH</p>' +
        '<p class="cm-bio" data-i18n="crBio">طراح و توسعه‌دهنده وب‌سایت‌های صنعتی B2B با تمرکز بر تجربه کاربری، داده‌های فنی و زنجیره تأمین آلیاژ.</p>' +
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
    function closeCreator() {
      var m = document.getElementById("creatorModal");
      if (!m || m.hidden) return;
      m.hidden = true;
      document.body.classList.remove("modal-open");
      if (creatorBtn) creatorBtn.focus({ preventScroll: true });
    }
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-cm-close]")) closeCreator();
    });
    document.addEventListener("keydown", function (e) {
      var m = document.getElementById("creatorModal");
      if (!m || m.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeCreator(); }
      if (e.key === "Tab") {
        var stops = m.querySelectorAll("button, a[href]");
        var first = stops[0], last = stops[stops.length - 1];
        if (e.shiftKey && (document.activeElement === first || !m.contains(document.activeElement))) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !m.contains(document.activeElement))) {
          e.preventDefault(); first.focus();
        }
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
    if (ti) {
      var pageTitle = t(ti.getAttribute("data-i18n-title"));
      ti.textContent = pageTitle.indexOf("BEHINTECH") === -1 ? pageTitle + " | BEHINTECH" : pageTitle;
    }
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
  function getDraft() { try { var items = JSON.parse(localStorage.getItem(DRAFT_KEY)); return Array.isArray(items) ? items.filter(it => it && typeof it === "object") : []; } catch (e) { return []; } }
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
    var clearBtn = document.getElementById("rfqClear");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      window.BEHINTECK_RFQ.clear(); renderDraft();
    });
  });
})();
