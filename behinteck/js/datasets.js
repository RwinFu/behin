/* Public reference datasets; supplier dossiers and internal planning data are not published. */
Object.assign(window.BEHINTECK, {
  "alloys": [
    {
      "name": "Grade 1",
      "uns": "R50250",
      "family": "Commercially Pure (CP)",
      "designation": "Unalloyed Ti",
      "characteristics": "Excellent formability; high corrosion resistance; relatively low strength",
      "applications": "Chemical processing, cladding, architecture",
      "specs": "ASTM B265/B348 etc. depending on form",
      "fa": "گرید ۱؛ تیتانیوم خالص تجاری با شکل‌پذیری بسیار خوب",
      "validation": "Verify exact form/specification"
    },
    {
      "name": "Grade 2",
      "uns": "R50400",
      "family": "CP",
      "designation": "Unalloyed Ti",
      "characteristics": "Balanced strength, ductility and corrosion resistance",
      "applications": "Chemical, marine, heat exchangers, piping",
      "specs": "ASTM B265/B348/B338/B861/B862 by form",
      "fa": "گرید ۲؛ گرید عمومی صنعتی با تعادل خواص",
      "validation": "Common industrial grade; confirm product form"
    },
    {
      "name": "Grade 3",
      "uns": "R50550",
      "family": "CP",
      "designation": "Unalloyed Ti",
      "characteristics": "Higher strength than Grade 2; lower formability",
      "applications": "Chemical and structural components",
      "specs": "Applicable ASTM product spec",
      "fa": "گرید ۳؛ استحکام بالاتر از گرید ۲",
      "validation": "Check standard edition and product form"
    },
    {
      "name": "Grade 4",
      "uns": "R50700",
      "family": "CP",
      "designation": "Unalloyed Ti",
      "characteristics": "Highest strength among common CP grades; lower formability",
      "applications": "Chemical, medical and industrial parts",
      "specs": "ASTM product-specific specs",
      "fa": "گرید ۴؛ استحکام بالا در خانواده CP",
      "validation": "Medical use requires applicable implant specification"
    },
    {
      "name": "Grade 5",
      "uns": "R56400",
      "family": "Alpha-beta alloy",
      "designation": "Ti-6Al-4V",
      "characteristics": "High specific strength; heat treatable; widely used",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "ASTM B265/B348/B381 etc. by form",
      "fa": "گرید ۵؛ آلیاژ آلفا-بتا Ti-6Al-4V",
      "validation": "Not automatically implant grade"
    },
    {
      "name": "Grade 6",
      "uns": "R54520",
      "family": "Near-alpha / alpha-beta family",
      "designation": "Ti-5Al-2.5Sn",
      "characteristics": "Good elevated-temperature performance in selected applications",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "Product-specific ASTM/AMS",
      "fa": "گرید ۶؛ آلیاژ Ti-5Al-2.5Sn",
      "validation": "Check exact designation and standard"
    },
    {
      "name": "Grade 7",
      "uns": "R52400",
      "family": "CP + Pd",
      "designation": "Ti with palladium addition",
      "characteristics": "Enhanced corrosion resistance in reducing environments",
      "applications": "Chemical processing",
      "specs": "ASTM product-specific specs",
      "fa": "گرید ۷؛ تیتانیوم پالادیوم‌دار",
      "validation": "Verify service chemistry and temperature"
    },
    {
      "name": "Grade 9",
      "uns": "R56320",
      "family": "Alpha-beta",
      "designation": "Ti-3Al-2.5V",
      "characteristics": "Strength above CP; good formability and tube suitability",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "ASTM product-specific specs / AMS",
      "fa": "گرید ۹؛ آلیاژ Ti-3Al-2.5V",
      "validation": "Do not assume all forms share same limits"
    },
    {
      "name": "Grade 11",
      "uns": "R52250",
      "family": "CP + Pd",
      "designation": "Ti with palladium addition",
      "characteristics": "Corrosion resistance with lower strength than Grade 7 in common product descriptions",
      "applications": "Chemical processing",
      "specs": "Product-specific ASTM",
      "fa": "گرید ۱۱؛ گونه پالادیوم‌دار",
      "validation": "Confirm applicable product specification"
    },
    {
      "name": "Grade 12",
      "uns": "R53400",
      "family": "Alpha",
      "designation": "Ti-0.3Mo-0.8Ni",
      "characteristics": "Improved crevice corrosion resistance and strength over CP in selected environments",
      "applications": "Chemical, marine, heat exchangers",
      "specs": "ASTM product-specific specs",
      "fa": "گرید ۱۲؛ آلیاژ Ti-Mo-Ni",
      "validation": "Evaluate actual chemistry and environment"
    },
    {
      "name": "Grade 16",
      "uns": "R52402",
      "family": "CP + Pd",
      "designation": "Ti with palladium addition",
      "characteristics": "Corrosion-resistant palladium-bearing grade",
      "applications": "Chemical processing",
      "specs": "Product-specific ASTM",
      "fa": "گرید ۱۶؛ تیتانیوم پالادیوم‌دار",
      "validation": "Verify current product coverage"
    },
    {
      "name": "Grade 17",
      "uns": "R52252",
      "family": "CP + Pd",
      "designation": "Ti with palladium addition",
      "characteristics": "Palladium-bearing commercially pure titanium",
      "applications": "Chemical processing",
      "specs": "Product-specific ASTM",
      "fa": "گرید ۱۷؛ گونه پالادیوم‌دار",
      "validation": "Verify current product coverage"
    },
    {
      "name": "Grade 18",
      "uns": "R56322",
      "family": "Alpha-beta + Pd",
      "designation": "Ti-3Al-2.5V-Pd",
      "characteristics": "Grade 9 family with Pd addition",
      "applications": "Chemical and specialized tubing applications",
      "specs": "Product-specific ASTM",
      "fa": "گرید ۱۸؛ گونه پالادیوم‌دار خانواده گرید ۹",
      "validation": "Check exact standard and product form"
    },
    {
      "name": "Grade 23",
      "uns": "R56401",
      "family": "Alpha-beta ELI",
      "designation": "Ti-6Al-4V ELI",
      "characteristics": "Lower interstitial variant; high fracture toughness and ductility",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "ASTM F136 for implant applications; other specs by form",
      "fa": "گرید ۲۳؛ Ti-6Al-4V ELI",
      "validation": "ELI is not proof of implant certification by itself"
    },
    {
      "name": "Grade 24",
      "uns": "R56405",
      "family": "Alpha-beta + Pd",
      "designation": "Ti-6Al-4V with Pd",
      "characteristics": "Specialized corrosion-resistant alloy",
      "applications": "Specialty chemical / engineering",
      "specs": "Product-specific standard",
      "fa": "گرید ۲۴؛ آلیاژ ویژه پالادیوم‌دار",
      "validation": "Check availability and governing spec"
    },
    {
      "name": "Grade 25",
      "uns": "R56407",
      "family": "Alpha-beta + Ru",
      "designation": "Ti-6Al-4V with Ru",
      "characteristics": "Specialized corrosion-resistant variant",
      "applications": "Specialty industrial applications",
      "specs": "Product-specific standard",
      "fa": "گرید ۲۵؛ آلیاژ روتنیم‌دار",
      "validation": "Confirm chemistry from mill certificate"
    },
    {
      "name": "Grade 29",
      "uns": "R56404",
      "family": "Alpha-beta ELI + Ru",
      "designation": "Ti-3Al-2.5V ELI with Ru",
      "characteristics": "ELI variant with enhanced corrosion resistance",
      "applications": "Specialized tubing / chemical service",
      "specs": "Product-specific standard",
      "fa": "گرید ۲۹؛ گونه ELI پالادیوم/روتنیم؟",
      "validation": "Designation chemistry must be checked against authoritative grade reference before publication"
    },
    {
      "name": "Ti-6Al-2Sn-4Zr-2Mo",
      "uns": "R54620",
      "family": "Near-alpha",
      "designation": "Ti-6242",
      "characteristics": "Elevated-temperature strength and creep resistance",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "AMS / mill specification",
      "fa": "آلیاژ Ti-6242",
      "validation": "Not an ASTM Grade number"
    },
    {
      "name": "Ti-6Al-6V-2Sn",
      "uns": "R56620",
      "family": "Alpha-beta",
      "designation": "Ti-662",
      "characteristics": "High strength; heat treatable",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "AMS / mill specification",
      "fa": "آلیاژ Ti-6-6-2",
      "validation": "Not interchangeable with Grade 5"
    },
    {
      "name": "Ti-10V-2Fe-3Al",
      "uns": "R56410",
      "family": "Metastable beta",
      "designation": "Ti-10-2-3",
      "characteristics": "High strength and deep hardenability after solution/aging",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "AMS / mill specification",
      "fa": "آلیاژ بتای Ti-10-2-3",
      "validation": "Heat treatment and section size are critical"
    },
    {
      "name": "Ti-15V-3Cr-3Al-3Sn",
      "uns": "R58153",
      "family": "Metastable beta",
      "designation": "Ti-15-3-3-3",
      "characteristics": "Formability in solution-treated condition; age hardenable",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "AMS / mill specification",
      "fa": "آلیاژ بتای Ti-15-3-3-3",
      "validation": "Not an ASTM CP Grade"
    },
    {
      "name": "Ti-5Al-5V-5Mo-3Cr",
      "uns": "R58650",
      "family": "Metastable beta",
      "designation": "Ti-5553",
      "characteristics": "High strength beta alloy",
      "applications": "General components and equipment; final selection subject to application-specific verification.",
      "specs": "AMS / mill specification",
      "fa": "آلیاژ Ti-5553",
      "validation": "Confirm supplier-specific product qualification"
    },
    {
      "name": "Ti-6Al-7Nb",
      "uns": "R56700",
      "family": "Alpha-beta",
      "designation": "Ti-6Al-7Nb",
      "characteristics": "Biocompatibility-oriented alloy family",
      "applications": "Medical implants",
      "specs": "ASTM F1295 / ISO 5832-11 where applicable",
      "fa": "آلیاژ Ti-6Al-7Nb",
      "validation": "Implant requirements and processing route matter"
    },
    {
      "name": "NiTi / Nitinol",
      "uns": "Various",
      "family": "Shape memory alloy",
      "designation": "Nickel-Titanium",
      "characteristics": "Shape memory and superelasticity",
      "applications": "Medical devices, actuators, orthodontics",
      "specs": "ASTM F2063 for specified wrought implant material",
      "fa": "نایتینول؛ آلیاژ حافظه‌دار نیکل-تیتانیوم",
      "validation": "Distinct alloy family; Ni content and transformation temperatures essential"
    }
  ],
  "grade_pricing": [
    {
      "grade": "Grade 1 & 2",
      "tech": "تیتانیوم خالص تجاری (CP)",
      "apps": "ساخت قطعات عمومی و تجهیزات؛ انتخاب نهایی طبق الزامات کاربرد تأیید شود.",
      "price": "۱۱ تا ۱۸ دلار/کیلو",
      "std": "ASTM B265 / B338 / B348"
    },
    {
      "grade": "Grade 4",
      "tech": "خالص تجاری استحکام بالا",
      "apps": "فیکسچر ایمپلنت‌های دندانی و ابزارهای جراحی",
      "price": "۲۰ تا ۳۵ دلار/کیلو",
      "std": "ASTM F67"
    },
    {
      "grade": "Grade 5",
      "tech": "Ti-6Al-4V (آلفا-بتا)",
      "apps": "ساخت قطعات عمومی و تجهیزات؛ انتخاب نهایی طبق الزامات کاربرد تأیید شود.",
      "price": "۱۶ تا ۴۲ دلار/کیلو",
      "std": "ASTM B348 / AMS 4928"
    },
    {
      "grade": "Grade 7",
      "tech": "Ti-0.2Pd (حاوی پالادیوم)",
      "apps": "مقاومت استثنایی در اسیدهای بسیار خشن شیمیایی و کلرآلکالی",
      "price": "۸۵ تا ۱۸۰ دلار/کیلو",
      "std": "ASTM B265 / B348"
    },
    {
      "grade": "Grade 9 & 12",
      "tech": "Ti-3Al-2.5V / Ti-Mo-Ni",
      "apps": "لوله‌های هیدرولیک، فریم دوچرخه، مبدل‌های ضدخوردگی شکافی",
      "price": "۲۸ تا ۴۰ دلار/کیلو",
      "std": "ASTM B338 / B861"
    },
    {
      "grade": "Grade 23 ELI",
      "tech": "Ti-6Al-4V ELI پزشکی",
      "apps": "ایمپلنت ارتوپدی، پلاک جمجمه/ستون فقرات، دیسک دندانی CAD/CAM (بالاترین حاشیه سود)",
      "price": "۳۲ تا ۹۵ دلار/کیلو",
      "std": "ASTM F136 / ISO 5832-3"
    }
  ],
  "standards_master": [
    {
      "code": "ASTM B265",
      "title": "Titanium and Titanium Alloy Strip, Sheet, and Plate",
      "scope": "Flat products",
      "publisher": "ASTM",
      "edition": "Official current edition must be checked",
      "url": "https://store.astm.org/standards/b265",
      "fa": "ورق، صفحه و نوار تیتانیوم"
    },
    {
      "code": "ASTM B348",
      "title": "Titanium and Titanium Alloy Bars and Billets",
      "scope": "Bars / billets",
      "publisher": "ASTM",
      "edition": "Check active edition and grade coverage",
      "url": "https://www.astm.org/",
      "fa": "میلگرد و بیلت"
    },
    {
      "code": "ASTM B338",
      "title": "Seamless and Welded Titanium and Titanium Alloy Tubes for Condensers and Heat Exchangers",
      "scope": "Tube",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "تیوب مبدل حرارتی"
    },
    {
      "code": "ASTM B861",
      "title": "Titanium and Titanium Alloy Seamless Pipe",
      "scope": "Pipe",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "لوله بدون درز"
    },
    {
      "code": "ASTM B862",
      "title": "Titanium and Titanium Alloy Welded Pipe",
      "scope": "Pipe",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "لوله جوشی"
    },
    {
      "code": "ASTM B863",
      "title": "Titanium and Titanium Alloy Wire",
      "scope": "Wire",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "سیم"
    },
    {
      "code": "ASTM B363",
      "title": "Titanium and Titanium Alloy Welding Fittings",
      "scope": "Fittings",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "اتصالات جوشی"
    },
    {
      "code": "ASTM B367",
      "title": "Titanium and Titanium Alloy Castings",
      "scope": "Castings",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "قطعات ریختگی"
    },
    {
      "code": "ASTM B381",
      "title": "Titanium and Titanium Alloy Forgings",
      "scope": "Forgings",
      "publisher": "ASTM",
      "edition": "ASTM B381-26 listing found; confirm purchase edition",
      "url": "https://store.astm.org/standards/b381",
      "fa": "فورجینگ"
    },
    {
      "code": "ASTM B600",
      "title": "Descaling and Cleaning Titanium and Titanium Alloy Surfaces",
      "scope": "Surface treatment",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "تمیزکاری و رسوب‌زدایی سطح"
    },
    {
      "code": "ASTM B299",
      "title": "Titanium Sponge",
      "scope": "Primary feedstock",
      "publisher": "ASTM",
      "edition": "Check current edition and applicability",
      "url": "https://www.astm.org/",
      "fa": "اسفنج تیتانیوم"
    },
    {
      "code": "ASTM F67",
      "title": "Unalloyed Titanium for Surgical Implant Applications",
      "scope": "Medical wrought material",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "تیتانیوم خالص برای ایمپلنت"
    },
    {
      "code": "ASTM F136",
      "title": "Wrought Ti-6Al-4V ELI Alloy for Surgical Implant Applications",
      "scope": "Medical wrought material",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "آلیاژ Ti-6Al-4V ELI برای ایمپلنت"
    },
    {
      "code": "ASTM F1295",
      "title": "Wrought Ti-6Al-7Nb Alloy for Surgical Implant Applications",
      "scope": "Medical wrought material",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "آلیاژ Ti-6Al-7Nb برای ایمپلنت"
    },
    {
      "code": "ASTM F2063",
      "title": "Wrought Nickel-Titanium Shape Memory Alloys for Medical Device and Surgical Implant Applications",
      "scope": "Nitinol",
      "publisher": "ASTM",
      "edition": "Check active edition",
      "url": "https://www.astm.org/",
      "fa": "نایتینول پزشکی"
    },
    {
      "code": "ASTM F2924",
      "title": "Additive Manufacturing Titanium-6 Aluminum-4 Vanadium with Powder Bed Fusion",
      "scope": "AM product",
      "publisher": "ASTM",
      "edition": "Check active edition; product requirements not powder-only spec",
      "url": "https://www.astm.org/",
      "fa": "محصولات PBF از Ti-6Al-4V"
    },
    {
      "code": "ASTM F3001",
      "title": "Additive Manufacturing Titanium-6 Aluminum-4 Vanadium ELI with Powder Bed Fusion",
      "scope": "AM product",
      "publisher": "ASTM",
      "edition": "Check active edition; product requirements not powder-only spec",
      "url": "https://www.astm.org/",
      "fa": "محصولات PBF از Ti-6Al-4V ELI"
    },
    {
      "code": "ASTM F468",
      "title": "Nonferrous Bolts, Hex Cap Screws, and Studs for General Use",
      "scope": "Fasteners",
      "publisher": "ASTM",
      "edition": "Check exact alloy/material coverage in edition",
      "url": "https://www.astm.org/",
      "fa": "پیچ و استادبولت غیرآهنی"
    },
    {
      "code": "ASTM F467",
      "title": "Nonferrous Nuts for General Use",
      "scope": "Fasteners",
      "publisher": "ASTM",
      "edition": "Check exact alloy/material coverage in edition",
      "url": "https://www.astm.org/",
      "fa": "مهره غیرآهنی"
    },
    {
      "code": "ASTM B898",
      "title": "Titanium and Titanium Alloy Castings for Investment Casting",
      "scope": "Scope/title requires authoritative validation; do not cite as clad-plate standard",
      "publisher": "ASTM",
      "edition": "Earlier draft associated B898 with clad plate; this catalog flags that use for review and does not rely on it",
      "url": "https://www.astm.org/",
      "fa": "نیازمند بازبینی دامنه و عنوان استاندارد"
    },
    {
      "code": "ISO 5832-2",
      "title": "Implants for surgery — Metallic materials — Part 2: Unalloyed titanium",
      "scope": "Medical",
      "publisher": "ISO",
      "edition": "Purchase/current edition check",
      "url": "https://www.iso.org/standards.html",
      "fa": "تیتانیوم خالص ایمپلنت"
    },
    {
      "code": "ISO 5832-3",
      "title": "Implants for surgery — Metallic materials — Part 3: Wrought titanium 6-aluminium 4-vanadium alloy",
      "scope": "Medical",
      "publisher": "ISO",
      "edition": "Purchase/current edition check",
      "url": "https://www.iso.org/standards.html",
      "fa": "آلیاژ Ti-6Al-4V"
    },
    {
      "code": "ISO 5832-11",
      "title": "Implants for surgery — Metallic materials — Part 11: Wrought titanium 6-aluminium 7-niobium alloy",
      "scope": "Medical",
      "publisher": "ISO",
      "edition": "Purchase/current edition check",
      "url": "https://www.iso.org/standards.html",
      "fa": "آلیاژ Ti-6Al-7Nb"
    },
    {
      "code": "EN 10204",
      "title": "Metallic products — Types of inspection documents",
      "scope": "Inspection documents",
      "publisher": "EN",
      "edition": "Use current adopted edition",
      "url": "https://www.dinmedia.de/",
      "fa": "انواع مدارک بازرسی مواد"
    },
    {
      "code": "AWS A5.16/A5.16M",
      "title": "Titanium and Titanium-Alloy Welding Electrodes and Rods",
      "scope": "Welding consumables",
      "publisher": "AWS",
      "edition": "Check current edition/classification",
      "url": "https://www.aws.org/standards",
      "fa": "الکترود و سیم جوش تیتانیوم"
    },
    {
      "code": "AMS specifications",
      "title": "General components and equipment; final selection subject to application-specific verification.",
      "scope": "General components and equipment; final selection subject to application-specific verification.",
      "publisher": "SAE",
      "edition": "Exact AMS number depends on alloy, form, condition and process",
      "url": "https://www.sae.org/standards",
      "fa": "ساخت قطعات عمومی و تجهیزات؛ انتخاب نهایی طبق الزامات کاربرد تأیید شود."
    }
  ]
});
