/* ==========================================================================
   BEHINTECK — Extended datasets (Dropbox master database integration)
   TITANIUM GLOBAL MASTER DATABASE v1.0 + market report & R&D dashboard.
   Verification statuses preserved: unverified fields marked as such.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.BEHINTECK = window.BEHINTECK || {};

  D.alloys = [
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
    "applications": "Aerospace, industrial, motorsport",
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
    "applications": "Aerospace and engine components",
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
    "applications": "Aerospace hydraulic tubing, sporting goods",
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
    "applications": "Medical implants; selected aerospace applications",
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
    "applications": "Aero-engine components",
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
    "applications": "Aerospace structural / landing gear",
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
    "applications": "Aerospace forgings and landing gear",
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
    "applications": "Aerospace sheet and formed components",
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
    "applications": "Aerospace forgings",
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
];

  D.grade_pricing = [
  {
    "grade": "Grade 1 & 2",
    "tech": "تیتانیوم خالص تجاری (CP)",
    "apps": "اسب کاری صنعت: پتروشیمی، لوله مبدل حرارتی، آب‌شیرین‌کن، سبد و آند آبکاری",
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
    "apps": "پرفروش‌ترین آلیاژ: هوافضا، ماشینکاری CNC، پیچ‌ومهره، قطعات صنعتی سنگین",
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
];

  D.regions = [
  {
    "market": "China",
    "role": "Upstream, sponge, melting, mill products, extensive processing cluster",
    "locations": "Baoji, Xi'an and other industrial centres",
    "leads": "WST, BaoTi (entity verification), other audited mills",
    "characteristics": "Strong breadth; quality and aerospace qualification vary by producer and product",
    "checklist": "Factory audit, melt route, chemistry, process capability, independent testing, export documents",
    "use": "High sourcing potential; grade/form-specific qualification required"
  },
  {
    "market": "Europe",
    "role": "Advanced aerospace/industrial products, specialty alloys, recycling and service centres",
    "locations": "France, UK, Germany and other industrial markets",
    "leads": "TIMET Europe, Aubert & Duval, EcoTitanium and distributors",
    "characteristics": "High technical qualification in selected product chains; import dependence remains important",
    "checklist": "Approved-source status, traceability, mill origin, export controls and end-use",
    "use": "Strategic supply base; availability and geopolitical sourcing must be checked"
  },
  {
    "market": "Iran",
    "role": "Domestic industrial demand, import substitution and possible local processing",
    "locations": "National industrial clusters; supplier list to be built",
    "leads": "No individual supplier verified in this seed",
    "characteristics": "Market opportunity requires primary field research",
    "checklist": "Legal entity, plant visit, licenses, product testing, customs/export rules",
    "use": "Research queue; do not publish unverified capacity"
  },
  {
    "market": "Middle East",
    "role": "Oil & gas, desalination, petrochemical, marine and project procurement",
    "locations": "UAE, Saudi Arabia, Oman, Qatar",
    "leads": "Regional distributors and project suppliers to be mapped",
    "characteristics": "Demand-led market; much supply may be imported",
    "checklist": "Stock ownership, origin, MTC, warehouse inspection, local entity and sanctions screening",
    "use": "Priority customer market and distribution hub"
  },
  {
    "market": "Turkey",
    "role": "Machining, medical, industrial processing and distribution",
    "locations": "Istanbul, Ankara, Izmir and industrial zones",
    "leads": "To be mapped through official registries and audits",
    "characteristics": "Potential regional processing and customer base",
    "checklist": "Factory verification, export documentation, product standards and MTC",
    "use": "Supplier and customer discovery market"
  },
  {
    "market": "Russia",
    "role": "Integrated titanium upstream and mill products; geopolitical sensitivity",
    "locations": "Verkhnyaya Salda, Berezniki",
    "leads": "VSMPO-AVISMA",
    "characteristics": "Major historical producer; current access constrained by sanctions and trade controls",
    "checklist": "Screen entities, ownership, banks, shipping, end-use, destination and applicable restrictions",
    "use": "Compliance-sensitive; no transaction without legal screening"
  }
];

  D.sources = [
  {
    "publisher": "ASTM International",
    "title": "ASTM B265 official page",
    "url": "https://store.astm.org/standards/b265",
    "type": "Official standards publisher",
    "use": "Product scope and edition; purchase standard for full requirements",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "ASTM International",
    "title": "ASTM B381 official page",
    "url": "https://store.astm.org/standards/b381",
    "type": "Official standards publisher",
    "use": "Forging specification; edition listing observed B381-26",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "ASTM International",
    "title": "ASTM standards portal",
    "url": "https://www.astm.org/",
    "type": "Official standards publisher",
    "use": "Verify active edition, scope, grade tables and ordering requirements",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "European Commission JRC / RMIS",
    "title": "Titanium metal in the EU: Strategic relevance and circularity potential",
    "url": "https://rmis.jrc.ec.europa.eu/titaniumreport",
    "type": "Government scientific research",
    "use": "EU supply chain, trade, strategic sectors, geopolitics and circularity",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "European Commission JRC",
    "title": "Titanium metal in the EU report record",
    "url": "https://publications.jrc.ec.europa.eu/repository/handle/JRC137082",
    "type": "Government scientific research",
    "use": "Supply chain and demand-side analysis",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "ATI",
    "title": "Titanium product portfolio",
    "url": "https://www.atimaterials.com/Products/Pages/Titanium.aspx",
    "type": "Manufacturer technical/product source",
    "use": "Product forms and alloy families",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "TIMET",
    "title": "Global manufacturing capabilities",
    "url": "https://www.timet.com/capabilities/global-manufacturing/",
    "type": "Manufacturer source",
    "use": "Integrated supply chain, mill products, near-net shapes and finished kits",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "WST",
    "title": "Titanium product range",
    "url": "https://en.c-wst.com/home/index/products/cat_id/1.html",
    "type": "Manufacturer source",
    "use": "Billets, forgings, bars, rods, wires and profiles",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "WST",
    "title": "Company introduction",
    "url": "https://en.c-wst.com/home/index/about/id/1.html",
    "type": "Manufacturer source",
    "use": "Manufacturing footprint and markets",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "VSMPO-AVISMA",
    "title": "Product portfolio",
    "url": "https://vsmpo.net/en/products/",
    "type": "Manufacturer source",
    "use": "Titanium applications and product categories",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "VSMPO-AVISMA",
    "title": "Equipment and product forms",
    "url": "https://vsmpo.net/en/products/equipment/",
    "type": "Manufacturer source",
    "use": "Product forms and titanium equipment capabilities",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "Aubert & Duval",
    "title": "Product search",
    "url": "https://www.aubertduval.com/en/products/",
    "type": "Manufacturer source",
    "use": "Search by market, alloy type and properties",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "Toho Titanium",
    "title": "Corporate website",
    "url": "https://www.toho-titanium.co.jp/en/",
    "type": "Manufacturer source",
    "use": "Upstream titanium materials research",
    "reviewed": "Reviewed 2026-11-29"
  },
  {
    "publisher": "International Titanium Association",
    "title": "Industry association",
    "url": "https://titanium.org/",
    "type": "Industry association",
    "use": "Industry education, events and market ecosystem",
    "reviewed": "Reference portal"
  },
  {
    "publisher": "ISO",
    "title": "ISO standards catalogue",
    "url": "https://www.iso.org/standards.html",
    "type": "Official standards publisher",
    "use": "Verify ISO 5832 and other current standards",
    "reviewed": "Reference portal"
  },
  {
    "publisher": "SAE International",
    "title": "Aerospace standards",
    "url": "https://www.sae.org/standards",
    "type": "Official standards publisher",
    "use": "Verify AMS specification numbers and revisions",
    "reviewed": "Reference portal"
  },
  {
    "publisher": "AWS",
    "title": "Welding standards",
    "url": "https://www.aws.org/standards",
    "type": "Official standards publisher",
    "use": "Verify AWS A5.16 classification and current edition",
    "reviewed": "Reference portal"
  },
  {
    "publisher": "EN 10204 / DIN Media",
    "title": "DIN standards portal",
    "url": "https://www.dinmedia.de/",
    "type": "Official standards platform",
    "use": "Verify inspection document standard edition and national adoption",
    "reviewed": "Reference portal"
  },
  {
    "publisher": "U.S. Department of Commerce",
    "title": "Titanium supply chain assessment",
    "url": "https://www.trade.gov/",
    "type": "Government source portal",
    "use": "Additional market/supply chain research required",
    "reviewed": "Research portal"
  }
];

  D.qa_notes = [
  {
    "id": "QA-001",
    "topic": "Grade 29 chemistry / UNS mapping",
    "action": "The Grade 29 row requires authoritative re-check before publication; do not publish chemistry or UNS until confirmed."
  },
  {
    "id": "QA-002",
    "topic": "ASTM B898",
    "action": "Earlier draft incorrectly associated B898 with titanium-clad plate. This workbook flags it for review and does not use it as a valid clad-plate reference."
  },
  {
    "id": "QA-003",
    "topic": "ASTM F2924 / F3001",
    "action": "These are specifications for specified additively manufactured products, not generic powder feedstock certificates."
  },
  {
    "id": "QA-004",
    "topic": "Grade vs product form",
    "action": "A grade does not define the product form; maintain independent grade and product-form entities."
  },
  {
    "id": "QA-005",
    "topic": "Medical products",
    "action": "ASTM F67/F136 or ISO 5832 material conformity does not alone establish medical device approval or finished-device regulatory compliance."
  },
  {
    "id": "QA-006",
    "topic": "Supplier verification",
    "action": "Only sources with company-published evidence are listed as initial leads; no factory audit or transaction screening has been completed."
  },
  {
    "id": "QA-007",
    "topic": "Russia",
    "action": "Any Russia-linked sourcing must undergo current sanctions/export-control screening by qualified counsel/compliance team before engagement."
  },
  {
    "id": "QA-008",
    "topic": "Commercial data",
    "action": "Prices, stock, lead times, MOQ and export status are intentionally not populated without live supplier confirmation."
  },
  {
    "id": "QA-009",
    "topic": "Mechanical properties",
    "action": "No universal tensile/yield values are assigned because values depend on standard, product form, thickness/diameter, condition and test direction."
  },
  {
    "id": "QA-010",
    "topic": "Standards editions",
    "action": "Always verify the currently active edition with the official standards publisher at time of RFQ/PO."
  }
];

  D.roadmap = [
  {
    "phase": "فاز ۰ (شروع کم‌سرمایه)",
    "time": "ماه ۱ تا ۲",
    "actions": "ساخت سایت، شبکه تأمین چین/دبی/تهران و واسطه‌گری دیجیتال",
    "budget_a": "۱٬۰۰۰ تا ۳٬۰۰۰ دلار",
    "budget_b": "—"
  },
  {
    "phase": "فاز ۱ (دیجیتال و اصالت)",
    "time": "ماه ۱ تا ۴",
    "actions": "پلتفرم هوشمند (محور ۶)، تجهیزات تست PMI/XRF، موجودی پایه",
    "budget_a": "۲۰٬۰۰۰ تا ۳۰٬۰۰۰ دلار",
    "budget_b": "۷۰٬۰۰۰ تا ۱۲۰٬۰۰۰ دلار"
  },
  {
    "phase": "فاز ۲ (پایلوت R&D)",
    "time": "ماه ۵ تا ۱۲",
    "actions": "پایلوت آزمایشگاهی محور ۱ (دندانی/پزشکی) و محور ۳ (آند MMO) + دانش‌بنیانی",
    "budget_a": "۲۰٬۰۰۰ تا ۳۰٬۰۰۰ دلار",
    "budget_b": "۹۰٬۰۰۰ تا ۱۵۰٬۰۰۰ دلار"
  },
  {
    "phase": "فاز ۳ (تجاری‌سازی)",
    "time": "ماه ۱۳ تا ۱۸",
    "actions": "ورود به وندور لیست پتروشیمی/پزشکی، بازیافت براده و صادرات منطقه‌ای",
    "budget_a": "۱۰٬۰۰۰ تا ۲۰٬۰۰۰ دلار",
    "budget_b": "۵۰٬۰۰۰ تا ۹۰٬۰۰۰ دلار"
  },
  {
    "phase": "جمع کل پیشنهادی",
    "time": "۱۸ ماه",
    "actions": "رسیدن به سودآوری پایدار و مزیت فناورانه بومی",
    "budget_a": "۵۰٬۰۰۰ تا ۸۰٬۰۰۰ دلار",
    "budget_b": "۲۱۰٬۰۰۰ تا ۳۶۰٬۰۰۰ دلار"
  }
];

  D.action_plan = [
  {
    "window": "هفته ۱ تا ۲",
    "task": "یادگیری ۱۵ اصطلاح کلیدی (سند 02-1) و انتخاب مدل شروع (واسطه‌گری دیجیتال یا فروشگاه برش خرد)",
    "output": "انتخاب دقیق نیچ و سبد محصول اولیه"
  },
  {
    "window": "هفته ۲ تا ۴",
    "task": "مکاتبه ایمیلی/واتساپی با ۲ انباردار تهران + ۳ کارخانه بائوجی چین + ۲ تأمین‌کننده دبی/استانبول از اکسل 04-1",
    "output": "تثبیت شبکه تأمین پشت‌صحنه با لیست قیمت همکار"
  },
  {
    "window": "هفته ۴ تا ۶",
    "task": "راه‌اندازی وب‌سایت (الهام از فایل 06-4) با ماشین‌حساب وزن، سبد استعلام RFQ و ۲۰ مقاله سئو",
    "output": "سایت حرفه‌ای آماده جذب سرنخ (Lead)"
  },
  {
    "window": "هفته ۶ تا ۱۲",
    "task": "تبلیغ گوگل روی کلمات خریدار + ارسال کاتالوگ PDF به شرکت‌های ایمپلنت/آبکاری/CNC + ویدیوهای تست XRF",
    "output": "بستن اولین ۵ تا ۱۰ سفارش واقعی سودآور"
  }
];

  D.competitors = [
  {
    "country": "آمریکا",
    "name": "OnlineMetals.com",
    "phone": "+1-888-527-3331",
    "email": "sales@onlinemetals.com",
    "website": "onlinemetals.com",
    "insight": "ماشین‌حساب وزن، برش دلخواه بدون حداقل سفارش، جداول تبدیل و آموزش"
  },
  {
    "country": "آمریکا/اروپا",
    "name": "Titanium Industries",
    "phone": "+49 2132 5100 040",
    "email": "sales@titanium.com",
    "website": "titanium.com",
    "insight": "سیستم سبد استعلام سریع (Quick Quote) و نمایش شفاف گواهی‌ها"
  },
  {
    "country": "آمریکا",
    "name": "Ulbrich Special Metals",
    "phone": "+1-800-243-1676",
    "email": "info@ulbrich.com",
    "website": "ulbrich.com",
    "insight": "کتابخانه دیتاشیت ۱۶۰+ آلیاژ و اپ ماشین‌حساب برای تسخیر سئو"
  },
  {
    "country": "آلمان",
    "name": "Hermith GmbH",
    "phone": "+49 89 2111 3137",
    "email": "sales@hermith.com",
    "website": "hermith.com",
    "insight": "طراحی فوق‌تمیز مهندسی، اعلام دقیق تلورانس برش و تفکیک بر اساس صنعت"
  },
  {
    "country": "سوئد",
    "name": "Harald Pihl AB",
    "phone": "+46 8 731 56 00",
    "email": "info@haraldpihl.se",
    "website": "haraldpihl.com",
    "insight": "تفکیک واضح «موجود فوری در انبار» در برابر «تولید سفارشی»"
  },
  {
    "country": "ایران",
    "name": "متالویز (Metalloys)",
    "phone": "+98-21-88579293",
    "email": "info@metalloys.ir",
    "website": "metalloys.ir",
    "insight": "سئوی فارسی هدفمند تیتانیوم و سوپرآلیاژ + اتصال مستقیم به واتساپ"
  },
  {
    "country": "ایران",
    "name": "آهن آنلاین",
    "phone": "+98-21-54712",
    "email": "info@ahanonline.com",
    "website": "ahanonline.com",
    "insight": "جداول قیمت روز، نمودار نوسان و پروفایل واقعی کارشناسان فروش"
  },
  {
    "country": "ایران",
    "name": "فولادسل",
    "phone": "+98-21-74486",
    "email": "fooladsell.com@gmail.com",
    "website": "fooladsell.com",
    "insight": "ارائه فروش اعتباری و چکی شرکتی برای افزایش اعتماد خریداران B2B"
  }
];

  D.companies = [
  {
    "id": "1",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران / کهنوج (کرمان)",
    "name": "شرکت فرآوری تیتانیوم کهنوج",
    "role": "تولیدکننده بالادستی",
    "phone": "+98-21-5223300 | +98-349-88324008",
    "email": "titaniumproject@irantitanium.com",
    "website": "https://www.irantitanium.com",
    "products": "کنسانتره ایلمنیت و تیتانیوم، زنجیره بالادستی سرباره تیتانیوم (مرتبط با ایمیدرو/پاسارگاد)",
    "notes": ""
  },
  {
    "id": "2",
    "region": "ایران",
    "country": "ایران",
    "city": "یزد / تهران",
    "name": "شرکت فولاد آلیاژی ایران (IASCO)",
    "role": "تولیدکننده آلیاژ",
    "phone": "+98-35-37253090 | +98-21-88322625",
    "email": "info@iasco.ir | saleoffice@iasco.ir",
    "website": "https://www.iasco.ir",
    "products": "فولادهای آلیاژی و مهندسی، استیل زنگ‌نزن، آلیاژهای خاص صنعتی (ظرفیت ۵۵۰ هزار تن)",
    "notes": ""
  },
  {
    "id": "3",
    "region": "ایران",
    "country": "ایران",
    "city": "یزد",
    "name": "شرکت توسعه فولاد آلیاژی ایرانیان (IASDCO)",
    "role": "مهندسی و R&D آلیاژ",
    "phone": "+98-35-31226190",
    "email": "info@iasdco.ir",
    "website": "https://iasdco.ir",
    "products": "تحقیق و توسعه، مهندسی آلیاژهای خاص، مشاوره و فناوری متالورژی",
    "notes": ""
  },
  {
    "id": "4",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (رسالت)",
    "name": "شرکت تیتانیوم ایران (IranianTi)",
    "role": "تأمین‌کننده و واسطه واردات",
    "phone": "+98-912-5381353",
    "email": "info@irtitanium.ir",
    "website": "https://irtitanium.ir",
    "products": "میلگرد، کویل، ورق، لوله، فلنج، سیم، آند و قطعات فورج تیتانیوم (واردات از ۵۰+ کارخانه چین + فورج OEM)",
    "notes": ""
  },
  {
    "id": "5",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (شهرک غرب)",
    "name": "متالویز (Metalloys)",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+98-21-88579293 | +98-930-1028199",
    "email": "info@metalloys.ir",
    "website": "https://metalloys.ir",
    "products": "انواع گرید تیتانیوم (ورق، میلگرد، لوله)، سوپرآلیاژهای نیکل، کبالت، هاینس و پلیمرهای مهندسی",
    "notes": ""
  },
  {
    "id": "6",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (بزرگراه فتح، پارس غدیر)",
    "name": "تیتانیوم نظری (Titanium Nazari)",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+98-21-66392020 | +98-21-66392939",
    "email": "info@titaniumnazari.com | behzad.nazari@titaniumnazari.com",
    "website": "https://titaniumnazari.com",
    "products": "تیتانیوم Gr2/4/5/7/12/23، تارگت تیتانیوم، هستلوی C276، اینکونل، مونل، استیل نسوز ۳۱۰/۳۰۹",
    "notes": ""
  },
  {
    "id": "7",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (فتح، پارس امیر + دفتر شانگهای)",
    "name": "سوپر آلیاژ مرکز (Super Alloy Center)",
    "role": "واسطه و بازرگان",
    "phone": "+98-21-66781364 | +98-912-1501916",
    "email": "SuperAlloyCenter@gmail.com",
    "website": "https://superalloycenter.wordpress.com",
    "products": "خرید و فروش تیتانیوم Gr2/Gr5، اینکونل ۶۰۰/۶۲۵/۷۱۸، مونل ۴۰۰/K500، هستلوی، نایمونیک و ضایعات",
    "notes": ""
  },
  {
    "id": "8",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (کریم‌خان)",
    "name": "گسترش تجارت فولاد آلیاژی ایرانیان",
    "role": "واسطه و بازرگان",
    "phone": "+98-21-88324048",
    "email": "abedi@iassco-trading.ir",
    "website": "https://www.iasco.ir",
    "products": "بازرگانی رسمی و توزیع مقاطع فولاد آلیاژی و صنعتی",
    "notes": ""
  },
  {
    "id": "9",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران / اشتهارد",
    "name": "صنایع پزشکی پرشین توحید (PTM)",
    "role": "مشتری کلیدی (پزشکی)",
    "phone": "+98-21-41981",
    "email": "info@ptm-ptm.com",
    "website": "https://ptm-ptm.com",
    "products": "تولیدکننده ایمپلنت‌های استخوانی، ارتوپدی، فک و صورت و جمجمه (مصرف‌کننده Ti Gr.5 و Gr.23 ELI)",
    "notes": ""
  },
  {
    "id": "10",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (ولیعصر)",
    "name": "شرکت پارس سمن طب (برند DPI)",
    "role": "مشتری کلیدی (دندانپزشکی)",
    "phone": "از طریق فرم تماس سایت رسمی",
    "email": "contact@parssamanteb.com",
    "website": "https://parssamanteb.com",
    "products": "تولیدکننده ایمپلنت دندانی (فیکسچر و اباتمنت)؛ مصرف‌کننده میلگرد تیتانیوم Gr.4 و Gr.5 ELI",
    "notes": ""
  },
  {
    "id": "11",
    "region": "ایران",
    "country": "ایران",
    "city": "شیراز",
    "name": "شرکت دانش سلامت کوثر (Kowsar Medical)",
    "role": "مشتری کلیدی (پزشکی)",
    "phone": "+98-71-37731163",
    "email": "از طریق فرم تماس سایت رسمی",
    "website": "https://kowsarmedical.com",
    "products": "تولید ایمپلنت‌های ستون فقرات، جراحی اعصاب، ارتوپدی و دندانی",
    "notes": ""
  },
  {
    "id": "12",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (میرداماد)",
    "name": "گروه مپنا (MAPNA Group)",
    "role": "مشتری کلیدی (انرژی و توربین)",
    "phone": "+98-21-23151001 | +98-21-81981001",
    "email": "info@mapnagroup.com",
    "website": "https://www.mapnagroup.com",
    "products": "ساخت توربین گازی و بخار، تجهیزات نیروگاهی و نفت و گاز (مصرف‌کننده سوپرآلیاژ نیکل و تیتانیوم)",
    "notes": ""
  },
  {
    "id": "13",
    "region": "ایران",
    "country": "ایران",
    "city": "بندر ماهشهر / تهران",
    "name": "شرکت پتروشیمی بندر امام (BIPC)",
    "role": "مشتری کلیدی (پتروشیمی)",
    "phone": "+98-61-52251188 | +98-21-88830323",
    "email": "info@bipc.org",
    "website": "https://www.bipc.ir",
    "products": "واحدهای کلرآلکالی، مبدل‌های حرارتی آب دریا، لوله‌ها و آندهای تیتانیوم Gr.2 و Gr.7",
    "notes": ""
  },
  {
    "id": "14",
    "region": "ایران",
    "country": "ایران",
    "city": "عسلویه (بوشهر) / تهران",
    "name": "شرکت پتروشیمی نوری (Nouri Petrochemical)",
    "role": "مشتری کلیدی (پتروشیمی)",
    "phone": "+98-77-37323250 | +98-21-86086060",
    "email": "nopc@nopc.co",
    "website": "https://www.nopc.co",
    "products": "بزرگ‌ترین مجتمع آروماتیک ایران؛ مصرف‌کننده مبدل‌های حرارتی تیتانیومی و سوپرآلیاژهای ضدخوردگی",
    "notes": ""
  },
  {
    "id": "15",
    "region": "ایران",
    "country": "ایران",
    "city": "اصفهان (مبارکه)",
    "name": "شرکت فولاد مبارکه اصفهان (MSC)",
    "role": "مشتری کلیدی (صنعت مادر)",
    "phone": "+98-31-52733333",
    "email": "info@msc.ir",
    "website": "https://www.msc.ir",
    "products": "بزرگ‌ترین واحد فولادی کشور؛ مصرف‌کننده فروتیتانیوم، تجهیزات اسیدشویی تیتانیوم و آلیاژهای نسوز",
    "notes": ""
  },
  {
    "id": "16",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (ستارخان)",
    "name": "آهن آنلاین (AhanOnline)",
    "role": "الگوی دیجیتال و رقیب",
    "phone": "+98-21-54712",
    "email": "info@ahanonline.com",
    "website": "https://www.ahanonline.com",
    "products": "پلتفرم آنلاین قیمت‌گذاری لحظه‌ای و فروش آهن‌آلات و فولادهای آلیاژی",
    "notes": ""
  },
  {
    "id": "17",
    "region": "ایران",
    "country": "ایران",
    "city": "اصفهان / تهران",
    "name": "مرکز آهن (MarkazeAhan)",
    "role": "الگوی دیجیتال و رقیب",
    "phone": "+98-31-35155 | +98-21-91009009",
    "email": "info@markazeahan.com",
    "website": "https://www.markazeahan.com",
    "products": "فروشگاه اینترنتی مقاطع فلزی، استیل و فولاد آلیاژی با مشاوره تخصصی",
    "notes": ""
  },
  {
    "id": "18",
    "region": "ایران",
    "country": "ایران",
    "city": "تهران (پاسداران)",
    "name": "فولادسل (FooladSell)",
    "role": "الگوی دیجیتال و رقیب",
    "phone": "+98-21-74486 | +98-21-22878779",
    "email": "fooladsell.com@gmail.com",
    "website": "https://www.fooladsell.com",
    "products": "فروش نقدی و اعتباری (LC / چک صیادی) فلزات و مقاطع صنعتی",
    "notes": ""
  },
  {
    "id": "19",
    "region": "اروپا",
    "country": "آلمان",
    "city": "مونیخ",
    "name": "Hermith GmbH",
    "role": "تولیدکننده و تأمین‌کننده",
    "phone": "+49 89 2111 3137",
    "email": "sales@hermith.com",
    "website": "https://www.hermith.com",
    "products": "میلگرد، ورق، لوله بدون درز و سیم پرینت سه‌بعدی Ti-6Al-4V؛ گواهی EN 9100 / EN 9120",
    "notes": ""
  },
  {
    "id": "20",
    "region": "اروپا",
    "country": "آلمان",
    "city": "وردول (Werdohl)",
    "name": "VDM Metals International GmbH",
    "role": "تولیدکننده آلیاژ",
    "phone": "+49 2392 55-0 | +49 2392 55-4129",
    "email": "vdm@vdm-metals.com | servicecenter.vdm@vdm-metals.com",
    "website": "https://www.vdm-metals.com",
    "products": "رهبر جهانی سوپرآلیاژهای نیکل، استیل‌های فوق‌آلیاژی، سیم جوش و پودر پرینت سه‌بعدی (بیش از ۳۰۰ پتنت)",
    "notes": ""
  },
  {
    "id": "21",
    "region": "اروپا",
    "country": "آلمان",
    "city": "شورته / راتینگن",
    "name": "Zapp Precision Metals GmbH",
    "role": "تولیدکننده دقیق پزشکی و صنعتی",
    "phone": "+49 2304 79-7259 | +49 2102 710-566",
    "email": "medicalalloys@zapp.com | materialsengineering@zapp.com",
    "website": "https://www.zapp.com",
    "products": "سیم‌های فوق‌باریک، میلگرد، پروفیل و دیسک CAD/CAM دندانی از تیتانیوم، نیکل، MP35N و کبالت-کروم",
    "notes": ""
  },
  {
    "id": "22",
    "region": "اروپا",
    "country": "فرانسه",
    "city": "پاریس / ایزی-له-مولینو",
    "name": "Aubert & Duval",
    "role": "تولیدکننده سطح اول هوافضا",
    "phone": "+33 1 45 38 38 88",
    "email": "infomarketing@aubertduval.com",
    "website": "https://www.aubertduval.com",
    "products": "قطعات فورج بسته، بیلت، میلگرد و پودرهای پرینت سه‌بعدی تیتانیوم، سوپرآلیاژ نیکل/کبالت",
    "notes": ""
  },
  {
    "id": "23",
    "region": "اروپا",
    "country": "آلمان / انگلستان / فرانسه",
    "city": "مربوش / بیرمنگام / فلوی",
    "name": "Titanium Industries Europe",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+49 2132 5100 040 (DE) | +44 121 782 9708 (UK) | +33 3 92 09 04 03 (FR)",
    "email": "sales-germany@titanium.com | sales-europe@titanium.com",
    "website": "https://titanium.com",
    "products": "انبار جامع جهانی میلگرد، ورق، لوله، بلوک و بیلت تیتانیوم، نیکل و استیل هوافضا (AS9120)",
    "notes": ""
  },
  {
    "id": "24",
    "region": "اروپا",
    "country": "سوئد",
    "city": "تایبی (شعب آلمان و انگلستان)",
    "name": "Harald Pihl AB",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+46 8 731 56 00 (SE) | +49 2161 57 598 (DE)",
    "email": "info@haraldpihl.se | info@haraldpihl.com",
    "website": "https://www.haraldpihl.com",
    "products": "بزرگ‌ترین موجودی انباری آلیاژهای تیتانیوم و نیکل در اروپا (ورق، میلگرد، لوله، سیم جوش)",
    "notes": ""
  },
  {
    "id": "25",
    "region": "اروپا",
    "country": "سوئد",
    "city": "ساندویکن (Sandviken)",
    "name": "Alleima AB (سابقاً Sandvik)",
    "role": "تولیدکننده آلیاژ",
    "phone": "+46 26 426 00 00",
    "email": "info@alleima.com",
    "website": "https://www.alleima.com",
    "products": "لوله‌های بدون درز هیدرولیک و صنعتی تیتانیوم (از جمله Gr.9 Ti-3Al-2.5V)، سیم پزشکی و آلیاژهای خاص",
    "notes": ""
  },
  {
    "id": "26",
    "region": "اروپا",
    "country": "سوئیس",
    "city": "فرآلتورف (شعب اروپا، انگلیس و چین)",
    "name": "BIBUS METALS AG",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+41 44 877 54 11 (CH) | +44 1432 842 904 (UK)",
    "email": "info@bibusmetals.ch | info@bibusmetals.com",
    "website": "https://metals.bibus.com",
    "products": "تیتانیوم، آلیاژهای نیکل، زیرکونیوم، تانتالوم؛ ورق، کویل، فویل، لوله، اتصالات و سیم جوش",
    "notes": ""
  },
  {
    "id": "27",
    "region": "اروپا",
    "country": "انگلستان",
    "city": "بیگلزوید (Bedfordshire)",
    "name": "Smiths Metal Centres Ltd",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+44 1767 600444",
    "email": "WintertonJ@smithmetal.com",
    "website": "https://www.smithmetal.com",
    "products": "بزرگ‌ترین انبار فلزات غیرآهنی، آلیاژهای خاص، تیتانیوم و پلاستیک‌های مهندسی در بریتانیا",
    "notes": ""
  },
  {
    "id": "28",
    "region": "اروپا",
    "country": "انگلستان",
    "city": "دوزبری (زیرمجموعه گروه آلمان/سوئیس)",
    "name": "Hempel Special Metals UK",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+44 1924 488 585",
    "email": "UK@hempel-metals.com",
    "website": "https://www.hempel-metals.co.uk",
    "products": "تیتانیوم، آلیاژهای نیکل، ورق دقیق، کویل و نوار برش‌خورده (Slitting) با تحویل JIT",
    "notes": ""
  },
  {
    "id": "29",
    "region": "اروپا",
    "country": "انگلستان",
    "city": "کاونتری (Coventry)",
    "name": "TION Limited",
    "role": "واسطه و بازرگان",
    "phone": "+44 24 76 992601",
    "email": "info@tionltd.com",
    "website": "https://tionltd.com",
    "products": "بازرگانی بین‌المللی فروآلیاژها، آلیاژهای تیتانیوم، فرووانادیوم و فرونیوبیوم",
    "notes": ""
  },
  {
    "id": "30",
    "region": "اروپا",
    "country": "ایتالیا",
    "city": "بولونیا (Sala Bolognese)",
    "name": "Titanium International Group Srl (TIG)",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+39 051 6814893",
    "email": "از طریق فرم تماس سایت رسمی",
    "website": "https://www.titanium.it",
    "products": "توزیع تخصصی مقاطع تیتانیوم صنعتی، شیمیایی، پزشکی و موتوراسپرت در ایتالیا و جنوب اروپا",
    "notes": ""
  },
  {
    "id": "31",
    "region": "آسیا",
    "country": "چین",
    "city": "بائوجی (شانشی - دره تیتانیوم)",
    "name": "Baoji Titanium Industry Co., Ltd. (Baoti Group)",
    "role": "تولیدکننده بالادستی و مقاطع",
    "phone": "+86-917-3382333 | +86-917-3382075",
    "email": "dsb@baoti.com | sunyuwei@baoti.com",
    "website": "http://www.baoti.com",
    "products": "زنجیره کامل از اسفنج و بازیافت تا شمش، فورج، ورق، لوله، سیم و ریخته‌گری تیتانیوم",
    "notes": ""
  },
  {
    "id": "32",
    "region": "آسیا",
    "country": "چین",
    "city": "شی‌آن (شانشی)",
    "name": "Western Superconducting Technologies (WST)",
    "role": "تولیدکننده سطح اول هوافضا",
    "phone": "+86-29-86514505",
    "email": "market@c-wst.com",
    "website": "https://en.c-wst.com",
    "products": "Ti-6Al-4V، ELI، Ti-6Al-7Nb، Ti-6242؛ بیلت، میلگرد و فورج تا قطر ۶۵۰ میلی‌متر (ASTM/AMS/ISO)",
    "notes": ""
  },
  {
    "id": "33",
    "region": "آسیا",
    "country": "چین",
    "city": "شی‌آن / بائوجی",
    "name": "Shaanxi Lasting New Material (Lasting Titanium)",
    "role": "تولیدکننده و صادرکننده",
    "phone": "+86-186-2929-5435 | +86-29-89651035",
    "email": "marketing@lastingtitanium.com | sales@lastingtitanium.com",
    "website": "https://www.lastingtitanium.com",
    "products": "شمش، ورق، میلگرد، لوله، فورج، پودر تیتانیوم، زیرکونیوم، تانتالوم، تنگستن و مولیبدن",
    "notes": ""
  },
  {
    "id": "34",
    "region": "آسیا",
    "country": "چین",
    "city": "بائوجی (شانشی)",
    "name": "Shaanxi Yunzhong Metal Technology (Yunch)",
    "role": "تولیدکننده و صادرکننده",
    "phone": "+86-917-3373378 | +86-150-9158-7124",
    "email": "info@yunch.tech",
    "website": "https://www.yunchtitanium.com",
    "products": "میلگرد، ورق، لوله، سیم، آند تیتانیوم MMO، سبد آبکاری و قطعات CNC تیتانیوم",
    "notes": ""
  },
  {
    "id": "35",
    "region": "آسیا",
    "country": "چین",
    "city": "بائوجی (شانشی)",
    "name": "Baoji West Titanium Material Co., Ltd.",
    "role": "تولیدکننده و تأمین‌کننده",
    "phone": "+86-917-3508999 | +86-153-3226-6758",
    "email": "bjxbtc@163.com | cxinghan20@gmail.com",
    "website": "https://www.west-ti.com",
    "products": "ورق، کویل، نوار، میلگرد و سیم تیتانیوم و آلیاژ تیتانیوم",
    "notes": ""
  },
  {
    "id": "36",
    "region": "آسیا",
    "country": "چین",
    "city": "بائوجی (شانشی)",
    "name": "Baoji Transnational Trade Co., Ltd.",
    "role": "واسطه و بازرگان صادراتی",
    "phone": "+86-130-6040-7890",
    "email": "Welles@baoji-titanium.com",
    "website": "https://www.baojiti.com",
    "products": "بازرگانی صادراتی کل زنجیره بائوجی: مقاطع تیتانیوم، پودر، آلیاژ حافظه‌دار نیتینول (NiTi) و محصولات مصرفی",
    "notes": ""
  },
  {
    "id": "37",
    "region": "آسیا",
    "country": "ژاپن",
    "city": "یوکوهاما / چیگاساکی",
    "name": "Toho Titanium Co., Ltd.",
    "role": "تولیدکننده بالادستی (اسفنج)",
    "phone": "+81-45-394-5522",
    "email": "از طریق فرم تماس سایت رسمی",
    "website": "https://www.toho-titanium.co.jp",
    "products": "اسفنج تیتانیوم با خلوص هوافضا، شمش، تیتانیوم فوق‌خالص الکترونیک، پودر و کاتالیست",
    "notes": ""
  },
  {
    "id": "38",
    "region": "آسیا",
    "country": "ژاپن",
    "city": "آماگاساکی (هیوگو)",
    "name": "Osaka Titanium Technologies Co., Ltd. (OTC)",
    "role": "تولیدکننده بالادستی و پودر",
    "phone": "+81-6-6413-9911 | +81-6-6413-9888",
    "email": "yoohashi@osaka-ti.co.jp",
    "website": "https://www.osaka-ti.co.jp",
    "products": "اسفنج تیتانیوم هوافضا و پزشکی، شمش، پودر کروی TILOP مخصوص پرینت سه‌بعدی (AM/MIM)",
    "notes": ""
  },
  {
    "id": "39",
    "region": "آسیا",
    "country": "ژاپن",
    "city": "کوبه / توکیو",
    "name": "Kobe Steel, Ltd. (KOBELCO)",
    "role": "تولیدکننده آلیاژ",
    "phone": "+81-78-261-5111 | +81-3-5739-6010",
    "email": "info@kobelco.co.jp",
    "website": "https://www.kobelco.co.jp",
    "products": "ورق، نوار، میلگرد، فورج تیتانیوم، پودرهای فلزی و تجهیزات شیمیایی و دریایی",
    "notes": ""
  },
  {
    "id": "40",
    "region": "آسیا",
    "country": "کره جنوبی",
    "city": "دائگو / سئول",
    "name": "KPC Metal (KPCM / KPC Corporation)",
    "role": "تولیدکننده آلیاژ و شیرآلات",
    "phone": "+82-53-962-4839 | +82-2-2637-9188",
    "email": "kpcm@kpccorp.co.kr",
    "website": "https://www.kpccorp.co.kr",
    "products": "ذوب تا فورج یکپارچه تیتانیوم و آلیاژ نیکل؛ رهبر جهانی شیرآلات صنعتی تیتانیومی (AS9100/NADCAP)",
    "notes": ""
  },
  {
    "id": "41",
    "region": "آسیا",
    "country": "کره جنوبی",
    "city": "پوهانگ / سئول",
    "name": "POSCO (Titanium Division)",
    "role": "تولیدکننده آلیاژ",
    "phone": "+82-2-3457-0114 | +82-54-220-0114",
    "email": "از طریق فرم تماس سایت رسمی",
    "website": "https://www.posco.com",
    "products": "ورق و کویل تیتانیوم تجاری و صنعتی برای کشتی‌سازی، نیروگاه، مبدل حرارتی و پزشکی",
    "notes": ""
  },
  {
    "id": "42",
    "region": "آسیا",
    "country": "هند",
    "city": "حیدرآباد (تلانگانا)",
    "name": "Mishra Dhatu Nigam Ltd. (MIDHANI)",
    "role": "تولیدکننده استراتژیک آلیاژ",
    "phone": "+91-40-24184000",
    "email": "mktg@midhani-india.in",
    "website": "https://midhani-india.in",
    "products": "تیتانیوم خالص و آلیاژی، سوپرآلیاژهای نیکل/کبالت، فولادهای مارایجینگ؛ فورج، ریخته‌گری، ورق و میلگرد",
    "notes": ""
  },
  {
    "id": "43",
    "region": "آسیا",
    "country": "هند",
    "city": "چنای (تامیل نادو)",
    "name": "TEAM Hiitec Eqpt (Titanium Equipment & Anode Mfg.)",
    "role": "سازنده تجهیزات تیتانیومی",
    "phone": "+91-44-2275-0323 | +91-96771-46888",
    "email": "info@team.co.in | teammktg@team.co.in",
    "website": "https://team.co.in",
    "products": "مبدل‌های حرارتی، راکتورها، برج‌ها، مخازن و آندهای تیتانیوم (و زیرکونیوم/تانتالوم) برای کلرآلکالی",
    "notes": ""
  },
  {
    "id": "44",
    "region": "آسیا",
    "country": "هند",
    "city": "بمبئی",
    "name": "Siddhagiri Metals & Tubes",
    "role": "تأمین‌کننده و صادرکننده",
    "phone": "+91-22-2386-5529 | +91-22-6610-9206",
    "email": "sales@siddhagirimetals.com",
    "website": "https://www.siddhagirimetals.com",
    "products": "تیتانیوم Gr.1/2/5، پیچ‌ومهره، فلنج، لوله و اتصالات اینکونل، مونل، هستلوی و سوپرداپلکس",
    "notes": ""
  },
  {
    "id": "45",
    "region": "خاورمیانه (هاب ترانزیت)",
    "country": "امارات متحده عربی",
    "city": "دبی (Dubai South)",
    "name": "Titax Titanium (Middle East Office)",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+971 55 256 3311",
    "email": "sales@titaxtitanium.com",
    "website": "https://www.titaxtitanium.com",
    "products": "مقاطع صنعتی، ورق، میلگرد، لوله و اتصالات تیتانیوم در هاب خاورمیانه",
    "notes": ""
  },
  {
    "id": "46",
    "region": "خاورمیانه (هاب ترانزیت)",
    "country": "امارات متحده عربی",
    "city": "دبی (برجومان)",
    "name": "Icon Steel",
    "role": "تأمین‌کننده و بازرگان",
    "phone": "+971 55 309 9915",
    "email": "info@iconsteel.co",
    "website": "https://iconsteel.co",
    "products": "میلگرد، ورق، لوله و اتصالات تیتانیوم Gr.1, Gr.2, Gr.5, Gr.7, Gr.9 برای نفت، گاز و پزشکی",
    "notes": ""
  },
  {
    "id": "47",
    "region": "خاورمیانه (هاب ترانزیت)",
    "country": "امارات متحده عربی",
    "city": "دبی",
    "name": "Jiuta International General Trading LLC",
    "role": "واسطه و بازرگان",
    "phone": "+971 4 264 0440 | +971 50 850 8883",
    "email": "sales@titaniumdubai.com",
    "website": "https://titaniumdubai.com",
    "products": "بازرگانی دی‌اکسید تیتانیوم (TiO2 روتایل و آناتاز) و مواد شیمیایی تیتانیومی برای خاورمیانه",
    "notes": ""
  },
  {
    "id": "48",
    "region": "خاورمیانه (هاب ترانزیت)",
    "country": "ترکیه",
    "city": "استانبول (سانجاک‌تپه)",
    "name": "Kutup Metal",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+90 533 322 11 49",
    "email": "kutup@kutupmetal.com",
    "website": "https://www.kutupmetal.com",
    "products": "تیتانیوم Gr.2/Gr.5، اینکونل ۶۲۵/۷۱۸، هستلوی C276، مونل و سوپرداپلکس با گواهی EN 10204 3.1",
    "notes": ""
  },
  {
    "id": "49",
    "region": "خاورمیانه (هاب ترانزیت)",
    "country": "ترکیه",
    "city": "استانبول",
    "name": "Semih Metals",
    "role": "تولیدکننده و تأمین‌کننده",
    "phone": "از طریق ایمیل و سایت رسمی",
    "email": "sales@semihmetal.com",
    "website": "https://www.semihmetal.com",
    "products": "میلگردهای استاندارد و سفارشی تیتانیوم با پولیش و ابعاد دقیق برای بازار ترکیه و صادرات",
    "notes": ""
  },
  {
    "id": "50",
    "region": "خاورمیانه (هاب ترانزیت)",
    "country": "ترکیه",
    "city": "کوجائلی (نزدیک استانبول)",
    "name": "Aron Titanyum",
    "role": "تأمین‌کننده و انباردار",
    "phone": "+90 262 332 17 43 | +90 532 472 69 72",
    "email": "از طریق فرم تماس سایت رسمی",
    "website": "https://arontitanyum.com",
    "products": "محصولات تیتانیوم، فلزات و آلیاژهای خاص و پلاستیک‌های صنعتی از سال ۲۰۰۴",
    "notes": ""
  },
  {
    "id": "51",
    "region": "الگوهای جهانی (آمریکا)",
    "country": "ایالات متحده آمریکا",
    "city": "سیاتل (واشنگتن)",
    "name": "OnlineMetals.com",
    "role": "الگوی دیجیتال و رقیب",
    "phone": "+1-888-527-3331 | +1-800-704-2157",
    "email": "sales@onlinemetals.com",
    "website": "https://www.onlinemetals.com",
    "products": "فروش آنلاین خرده‌فروشی و برش سفارشی تیتانیوم، آلومینیوم، استیل و مس بدون حداقل سفارش",
    "notes": ""
  },
  {
    "id": "52",
    "region": "الگوهای جهانی (آمریکا)",
    "country": "ایالات متحده آمریکا",
    "city": "نورث هیون (کانکتیکت)",
    "name": "Ulbrich Stainless Steels & Special Metals",
    "role": "الگوی دیجیتال و رقیب",
    "phone": "+1-800-243-1676 | +1-203-239-4481",
    "email": "info@ulbrich.com | information@ulbrich.com",
    "website": "https://www.ulbrich.com",
    "products": "نوار و سیم فوق‌دقیق ۱۶۰+ آلیاژ خاص (تیتانیوم، نیکل، پزشکی) + اپلیکیشن ماشین‌حساب ۲۰۰ آلیاژ",
    "notes": ""
  },
  {
    "id": "53",
    "region": "الگوهای جهانی (آمریکا)",
    "country": "ایالات متحده آمریکا",
    "city": "وارنزویل هایتس (اوهایو) / شعب اروپا",
    "name": "TIMET (Titanium Metals Corporation)",
    "role": "تولیدکننده بالادستی و هوافضا",
    "phone": "+1-216-910-0770",
    "email": "از طریق فرم تماس سایت رسمی",
    "website": "https://www.timet.com",
    "products": "تولیدکننده یکپارچه شمش، بیلت، میلگرد و ورق تیتانیوم هوافضا (زیرمجموعه Precision Castparts)",
    "notes": ""
  }
];

  D.suppliers_master = [
  {
    "name": "TIMET",
    "type": "Manufacturer",
    "country": "United States / UK / France presence",
    "scope": "Integrated titanium; mill products; near-net shapes; finished kits",
    "website": "https://www.timet.com/",
    "evidence": "Official company capability page",
    "status": "Official company source reviewed",
    "notes": "Current facility/product scope and commercial availability require direct confirmation",
    "role": "High-level manufacturer reference"
  },
  {
    "name": "ATI",
    "type": "Manufacturer",
    "country": "United States",
    "scope": "Flat-rolled and long products, powder, castings, forgings, machined components",
    "website": "https://www.atimaterials.com/Products/Pages/Titanium.aspx",
    "evidence": "Official product page",
    "status": "Official company source reviewed",
    "notes": "Grade/form combinations and certifications require product-specific confirmation",
    "role": "Strong product taxonomy reference"
  },
  {
    "name": "Western Superconducting Technologies (WST)",
    "type": "Manufacturer",
    "country": "Xi'an, China",
    "scope": "Billets, forgings, bars, rods, wires, profiles; titanium alloys",
    "website": "https://en.c-wst.com/home/index/products/cat_id/1.html",
    "evidence": "Official product page",
    "status": "Official company source reviewed",
    "notes": "Verify export eligibility, scope, approvals and current certifications",
    "role": "Chinese alloy mill benchmark"
  },
  {
    "name": "BaoTi / Baoji Titanium Industry",
    "type": "Manufacturer group / entity verification needed",
    "country": "Baoji, Shaanxi, China",
    "scope": "Titanium industry and mill products; verify exact legal entity and plant",
    "website": "https://www.baoti.com/",
    "evidence": "Company domain / official source to validate",
    "status": "Identity/product details require direct entity confirmation",
    "notes": "Do not confuse BaoTi with unrelated trading websites using similar names",
    "role": "Manufacturer lead; entity verification required"
  },
  {
    "name": "VSMPO-AVISMA",
    "type": "Manufacturer",
    "country": "Russia",
    "scope": "Sponge, ingot, billet, bar, plate, sheet, tube, forgings, rings and equipment",
    "website": "https://vsmpo.net/en/products/",
    "evidence": "Official corporate product pages",
    "status": "Official company source reviewed",
    "notes": "Sanctions, export controls, payment, end-use and counterparty screening mandatory",
    "role": "Commercial and compliance-sensitive lead"
  },
  {
    "name": "Aubert & Duval",
    "type": "Specialty materials manufacturer",
    "country": "France",
    "scope": "Titanium alloys and advanced metallurgical products; product search by market/alloy",
    "website": "https://www.aubertduval.com/en/products/",
    "evidence": "Official product search",
    "status": "Official company source reviewed",
    "notes": "Confirm titanium-specific products, form and availability with company",
    "role": "European benchmark"
  },
  {
    "name": "Toho Titanium",
    "type": "Manufacturer",
    "country": "Japan",
    "scope": "Titanium sponge and advanced titanium materials",
    "website": "https://www.toho-titanium.co.jp/en/",
    "evidence": "Official company website",
    "status": "Official company source; product scope to verify",
    "notes": "Confirm current commercial forms and export channels",
    "role": "Upstream supply chain reference"
  },
  {
    "name": "EcoTitanium",
    "type": "Recycler / remelter",
    "country": "France",
    "scope": "Titanium scrap recycling and remelting for aerospace supply chain",
    "website": "https://www.ecotitanium.com/",
    "evidence": "Official company website",
    "status": "Corporate identity / scope to verify",
    "notes": "Not a general stockist; confirm product outputs and qualifications",
    "role": "European circularity reference"
  },
  {
    "name": "Perryman Company",
    "type": "Manufacturer",
    "country": "United States",
    "scope": "Titanium mill products and specialty products",
    "website": "https://www.perrymanco.com/",
    "evidence": "Official company website",
    "status": "Corporate identity / scope to verify",
    "notes": "Confirm exact product forms and current certifications",
    "role": "Supplier lead"
  },
  {
    "name": "Titanium Industries",
    "type": "Distributor / service center",
    "country": "International",
    "scope": "Titanium and specialty metal distribution",
    "website": "https://www.titanium.com/",
    "evidence": "Official company website",
    "status": "Corporate identity / scope to verify",
    "notes": "Check local entity, stock, origin and mill certificates",
    "role": "Distribution business model benchmark"
  },
  {
    "name": "Shaanxi / Baoji KERNEL lead",
    "type": "Supplier / manufacturer status to verify",
    "country": "China",
    "scope": "Titanium products; verify legal entity, factory and scope",
    "website": "https://www.kernelmetal.com/",
    "evidence": "Company website lead",
    "status": "Independent factory verification pending",
    "notes": "Do not mark verified manufacturer until audit/document checks",
    "role": "Lead only"
  },
  {
    "name": "Iran domestic titanium ecosystem",
    "type": "Producer / processor leads",
    "country": "Iran",
    "scope": "Potential sponge, ingot, semi-finished and machining ecosystem",
    "website": "https://www.mimt.gov.ir/",
    "evidence": "Iran Ministry of Industry, Mine and Trade portal",
    "status": "Official government portal; no individual supplier verified in this seed",
    "notes": "Identify legal entity, plant, licenses, capacity, product scope and MTC",
    "role": "Research queue; no supplier claims"
  },
  {
    "name": "Turkey titanium market",
    "type": "Supplier discovery market",
    "country": "Turkey",
    "scope": "Stockists, machining, medical and industrial sourcing leads",
    "website": "https://www.ticaret.gov.tr/",
    "evidence": "Ministry of Trade portal",
    "status": "Market-level source only",
    "notes": "Company-level verification required",
    "role": "Research queue"
  },
  {
    "name": "Middle East market",
    "type": "Supplier discovery market",
    "country": "UAE / Saudi Arabia / Oman / Qatar",
    "scope": "Distributors, project supply and industrial stockists",
    "website": "https://www.moec.gov.ae/",
    "evidence": "UAE Ministry of Economy portal",
    "status": "Market-level source only",
    "notes": "Company-level verification and local compliance required",
    "role": "Research queue"
  }
];

  D.products_master = [
  {
    "id": "TI-PLATE-001",
    "name": "Titanium Plate",
    "fa": "ورق ضخیم تیتانیوم",
    "category": "Plate & Sheet",
    "subcategory": "Plate",
    "route": "Flat-rolled product",
    "std": "ASTM B265",
    "grades": "Grade 1, 2, 3, 4, 5, 7, 9, 12 (availability depends on producer/standard)",
    "industries": "Chemical processing; aerospace; marine",
    "rfq_fields": "Thickness, width, length, condition, surface, tolerance",
    "docs": "Mill test report; heat/lot traceability",
    "verification": "Product family verified; grade-specific order requirements must be checked",
    "form": "Plate / Sheet",
    "form_fa": "ورق و صفحه"
  },
  {
    "id": "TI-SHEET-001",
    "name": "Titanium Sheet",
    "fa": "ورق تیتانیوم",
    "category": "Plate & Sheet",
    "subcategory": "Sheet",
    "route": "Flat-rolled product",
    "std": "ASTM B265",
    "grades": "Grade 1, 2, 3, 4, 5, 7, 9, 12",
    "industries": "Chemical equipment; architectural; aerospace",
    "rfq_fields": "Thickness, width, length, temper/condition, finish",
    "docs": "MTR; dimensional inspection",
    "verification": "Product family verified; grade-specific requirements vary",
    "form": "Sheet",
    "form_fa": "ورق"
  },
  {
    "id": "TI-STRIP-001",
    "name": "Titanium Strip",
    "fa": "تسمه نواری تیتانیوم",
    "category": "Plate & Sheet",
    "subcategory": "Strip",
    "route": "Cold/hot rolled strip",
    "std": "ASTM B265",
    "grades": "CP and alloy grades as specified",
    "industries": "Heat exchangers; precision components; medical devices",
    "rfq_fields": "Thickness, width, coil ID/OD, edge, condition",
    "docs": "MTR; dimensional report",
    "verification": "Confirm strip scope and grade in current edition",
    "form": "Strip",
    "form_fa": "نوار"
  },
  {
    "id": "TI-COIL-001",
    "name": "Titanium Coil",
    "fa": "کویل تیتانیوم",
    "category": "Plate & Sheet",
    "subcategory": "Coil",
    "route": "Rolled coil",
    "std": "ASTM B265 (when within scope)",
    "grades": "Grade and condition to order",
    "industries": "Chemical processing; fabrication",
    "rfq_fields": "Thickness, width, coil weight, ID/OD, edge",
    "docs": "MTR; coil identification",
    "verification": "Coil supply form must be confirmed with mill",
    "form": "Coil",
    "form_fa": "کویل"
  },
  {
    "id": "TI-BAR-001",
    "name": "Titanium Round Bar",
    "fa": "میلگرد گرد تیتانیوم",
    "category": "Bars & Billets",
    "subcategory": "Round Bar",
    "route": "Rolled / forged / peeled / ground",
    "std": "ASTM B348",
    "grades": "Grade 1, 2, 3, 4, 5, 9, 12, 23 (as ordered)",
    "industries": "Aerospace; machining; chemical; medical",
    "rfq_fields": "Diameter, length, straightness, surface, condition",
    "docs": "MTR; UT where specified; dimensional report",
    "verification": "ASTM B348 is bar/billet specification; confirm product class and condition",
    "form": "Round Bar",
    "form_fa": "میلگرد گرد"
  },
  {
    "id": "TI-BAR-002",
    "name": "Titanium Flat Bar",
    "fa": "تسمه چهارگوش/تخت تیتانیوم",
    "category": "Bars & Billets",
    "subcategory": "Flat Bar",
    "route": "Rolled / forged / machined",
    "std": "ASTM B348 or applicable product specification",
    "grades": "Grade by application",
    "industries": "Chemical equipment; structural components",
    "rfq_fields": "Thickness, width, length, flatness, tolerance",
    "docs": "MTR; dimensional report",
    "verification": "Verify applicable standard for exact product geometry",
    "form": "Flat Bar",
    "form_fa": "تسمه تخت"
  },
  {
    "id": "TI-BAR-003",
    "name": "Titanium Hexagonal Bar",
    "fa": "میلگرد شش‌گوش تیتانیوم",
    "category": "Bars & Billets",
    "subcategory": "Hex Bar",
    "route": "Rolled / drawn / machined",
    "std": "ASTM B348 (confirm scope)",
    "grades": "Commonly CP and selected alloy grades",
    "industries": "Fasteners; CNC machining",
    "rfq_fields": "Across-flats, length, straightness, condition",
    "docs": "MTR; dimensional inspection",
    "verification": "Confirm standard, grade and manufacturing route",
    "form": "Hex Bar",
    "form_fa": "میلگرد شش‌گوش"
  },
  {
    "id": "TI-BILLET-001",
    "name": "Titanium Billet",
    "fa": "بیلت تیتانیوم",
    "category": "Ingots & Billets",
    "subcategory": "Billet",
    "route": "Forged / rolled from ingot",
    "std": "ASTM B348 or purchaser/mill specification",
    "grades": "CP and titanium alloys",
    "industries": "Downstream forging, bar, tube and component production",
    "rfq_fields": "Diameter/section, length, reduction ratio, UT class",
    "docs": "MTR; melt/heat traceability; UT if specified",
    "verification": "Billet requirements may be governed by mill/aerospace specification",
    "form": "Billet",
    "form_fa": "بیلت"
  },
  {
    "id": "TI-INGOT-001",
    "name": "Titanium Ingot",
    "fa": "شمش تیتانیوم",
    "category": "Ingots & Billets",
    "subcategory": "Ingot",
    "route": "VAR / EB / other qualified melting route",
    "std": "Producer specification / applicable purchase specification",
    "grades": "CP and alloy chemistry",
    "industries": "Primary feedstock for wrought products",
    "rfq_fields": "Weight, dimensions, chemistry, melt route",
    "docs": "Melt record; chemical analysis; traceability",
    "verification": "Do not imply all ingots are aerospace-qualified",
    "form": "Ingot",
    "form_fa": "شمش"
  },
  {
    "id": "TI-TUBE-001",
    "name": "Titanium Heat Exchanger Tube",
    "fa": "تیوب مبدل حرارتی تیتانیوم",
    "category": "Tube & Pipe",
    "subcategory": "Heat Exchanger Tube",
    "route": "Seamless / welded",
    "std": "ASTM B338",
    "grades": "Grade 1, 2, 7, 9, 12 (application-dependent)",
    "industries": "Condensers; desalination; chemical plants",
    "rfq_fields": "OD, wall, length, tolerance, straightness, finish",
    "docs": "MTR; eddy current/hydrotest if specified",
    "verification": "ASTM B338 covers tubes for condensers and heat exchangers",
    "form": "Heat Exchanger Tube",
    "form_fa": "تیوب مبدل"
  },
  {
    "id": "TI-PIPE-001",
    "name": "Titanium Seamless Pipe",
    "fa": "لوله بدون درز تیتانیوم",
    "category": "Tube & Pipe",
    "subcategory": "Seamless Pipe",
    "route": "Seamless",
    "std": "ASTM B861",
    "grades": "CP and alloy grades covered by edition",
    "industries": "Chemical processing; offshore; piping",
    "rfq_fields": "NPS/OD, wall, schedule, length, ends",
    "docs": "MTR; NDT/hydrotest as specified",
    "verification": "Confirm dimensions and pressure design separately",
    "form": "Seamless Pipe",
    "form_fa": "لوله بدون درز"
  },
  {
    "id": "TI-PIPE-002",
    "name": "Titanium Welded Pipe",
    "fa": "لوله جوشی تیتانیوم",
    "category": "Tube & Pipe",
    "subcategory": "Welded Pipe",
    "route": "Welded",
    "std": "ASTM B862",
    "grades": "CP and alloy grades covered by edition",
    "industries": "Chemical processing; water systems",
    "rfq_fields": "OD, wall, weld procedure, length, ends",
    "docs": "MTR; weld/NDT requirements",
    "verification": "ASTM B862 is welded pipe specification",
    "form": "Welded Pipe",
    "form_fa": "لوله جوشی"
  },
  {
    "id": "TI-TUBE-002",
    "name": "Titanium Capillary Tube",
    "fa": "لوله مویی تیتانیوم",
    "category": "Tube & Pipe",
    "subcategory": "Capillary Tube",
    "route": "Seamless / drawn",
    "std": "Manufacturer / application specification",
    "grades": "Grade selected by service",
    "industries": "Instrumentation; medical; precision systems",
    "rfq_fields": "OD, ID, wall, concentricity, length",
    "docs": "MTR; dimensional report",
    "verification": "No universal product standard assumed; specify drawing and tolerance",
    "form": "Capillary Tube",
    "form_fa": "لوله مویی"
  },
  {
    "id": "TI-WIRE-001",
    "name": "Titanium Wire",
    "fa": "سیم تیتانیوم",
    "category": "Wire & Welding",
    "subcategory": "Wire",
    "route": "Drawn",
    "std": "ASTM B863",
    "grades": "CP and alloy grades by specification",
    "industries": "Mesh; springs; medical; fabrication",
    "rfq_fields": "Diameter, coil/straight length, surface, condition",
    "docs": "MTR; diameter tolerance",
    "verification": "ASTM B863 covers titanium and titanium alloy wire",
    "form": "Wire",
    "form_fa": "سیم"
  },
  {
    "id": "TI-WELD-001",
    "name": "Titanium Welding Filler Wire",
    "fa": "سیم جوش تیتانیوم",
    "category": "Wire & Welding",
    "subcategory": "Welding Filler",
    "route": "Drawn filler wire",
    "std": "AWS A5.16/A5.16M (verify current edition)",
    "grades": "ERTi-1, ERTi-2, ERTi-5 and other classifications as applicable",
    "industries": "TIG/MIG welding of titanium",
    "rfq_fields": "Diameter, spool, classification, lot",
    "docs": "Batch certificate; chemistry; packaging integrity",
    "verification": "AWS filler classification is not interchangeable with base-metal grade",
    "form": "Welding Filler",
    "form_fa": "فیلر جوشکاری"
  },
  {
    "id": "TI-FORG-001",
    "name": "Titanium Forged Ring",
    "fa": "رینگ فورج تیتانیوم",
    "category": "Forgings",
    "subcategory": "Ring",
    "route": "Open-die / ring rolling",
    "std": "ASTM B381",
    "grades": "F-grade designations per B381; alloy selection by application",
    "industries": "Aero engines; pressure equipment; industrial machinery",
    "rfq_fields": "OD, ID, height, machining allowance, grain flow",
    "docs": "MTR; UT/NDT; heat treatment records",
    "verification": "B381 uses forging grade designations; do not map automatically to bar grade labels",
    "form": "Forged Ring",
    "form_fa": "رینگ فورج"
  },
  {
    "id": "TI-FORG-002",
    "name": "Titanium Forged Disc",
    "fa": "دیسک فورج تیتانیوم",
    "category": "Forgings",
    "subcategory": "Disc",
    "route": "Open-die / closed-die forging",
    "std": "ASTM B381",
    "grades": "F-grade designations per B381",
    "industries": "Turbine and aerospace components",
    "rfq_fields": "OD, thickness, grain flow, condition",
    "docs": "MTR; UT; macrostructure as specified",
    "verification": "Inspection level must be contractually defined",
    "form": "Forged Disc",
    "form_fa": "دیسک فورج"
  },
  {
    "id": "TI-CAST-001",
    "name": "Titanium Casting",
    "fa": "قطعه ریختگی تیتانیوم",
    "category": "Castings",
    "subcategory": "Casting",
    "route": "Investment / other qualified casting",
    "std": "ASTM B367",
    "grades": "Casting grades per B367",
    "industries": "Pump bodies; valve bodies; complex components",
    "rfq_fields": "Drawing, wall thickness, machining allowance",
    "docs": "MTR; radiography/penetrant as specified",
    "verification": "Casting grade is not the same designation system as wrought Grade 2/5",
    "form": "Casting",
    "form_fa": "قطعه ریختگی"
  },
  {
    "id": "TI-FIT-001",
    "name": "Titanium Butt-Weld Fittings",
    "fa": "اتصالات جوشی تیتانیوم",
    "category": "Fittings & Flanges",
    "subcategory": "Butt-weld Fitting",
    "route": "Seamless / welded fabrication",
    "std": "ASTM B363",
    "grades": "Grades specified by fitting standard and service",
    "industries": "Chemical piping; desalination; offshore",
    "rfq_fields": "NPS, schedule, elbow radius, tee/reducer geometry",
    "docs": "MTR; dimensional; weld/NDT as specified",
    "verification": "B363 covers titanium butt-welding fittings",
    "form": "Butt-weld Fitting",
    "form_fa": "اتصال جوشی"
  },
  {
    "id": "TI-FLANG-001",
    "name": "Titanium Flange",
    "fa": "فلنج تیتانیوم",
    "category": "Fittings & Flanges",
    "subcategory": "Flange",
    "route": "Forged / machined",
    "std": "Applicable material specification + ASME/EN dimensional standard",
    "grades": "Grade by service",
    "industries": "Chemical plants; marine; process piping",
    "rfq_fields": "Size, class/PN, facing, bore, drilling",
    "docs": "MTR; dimensional report",
    "verification": "Separate material specification from pressure/dimensional code",
    "form": "Flange",
    "form_fa": "فلنج"
  },
  {
    "id": "TI-FAST-001",
    "name": "Titanium Bolts & Screws",
    "fa": "پیچ تیتانیومی",
    "category": "Fasteners",
    "subcategory": "Bolts & Screws",
    "route": "Cold headed / machined / rolled thread",
    "std": "ASTM F468 or other applicable fastener specification",
    "grades": "Commonly Grade 2 / Grade 5 subject to spec",
    "industries": "Aerospace, marine, motorsport, chemical",
    "rfq_fields": "Thread, length, head, strength class, coating",
    "docs": "Lot traceability; mechanical test; dimensional",
    "verification": "Confirm exact fastener standard and grade; avoid generic equivalence",
    "form": "Bolts & Screws",
    "form_fa": "پیچ"
  },
  {
    "id": "TI-FAST-002",
    "name": "Titanium Nuts",
    "fa": "مهره تیتانیومی",
    "category": "Fasteners",
    "subcategory": "Nuts",
    "route": "Machined / cold formed",
    "std": "ASTM F467 or other applicable specification",
    "grades": "Grade by bolt system and service",
    "industries": "Fastener assemblies; marine; chemical",
    "rfq_fields": "Thread, AF, height, class, finish",
    "docs": "Lot certificate; proof/load test as specified",
    "verification": "Pairing and galling controls need engineering review",
    "form": "Nuts",
    "form_fa": "مهره"
  },
  {
    "id": "TI-POW-001",
    "name": "Spherical Titanium Alloy Powder",
    "fa": "پودر کروی آلیاژ تیتانیوم",
    "category": "Powder & AM",
    "subcategory": "Spherical Powder",
    "route": "Gas / plasma atomized",
    "std": "ASTM F2924 (Ti-6Al-4V PBF); ASTM F3001 (Ti-6Al-4V ELI PBF)",
    "grades": "Ti-6Al-4V / Ti-6Al-4V ELI",
    "industries": "LPBF / additive manufacturing",
    "rfq_fields": "PSD, morphology, flowability, apparent density, O/N/H",
    "docs": "Chemistry; PSD; morphology; lot traceability",
    "verification": "Standards apply to specified AM products; powder feedstock controls also required",
    "form": "Spherical Powder",
    "form_fa": "پودر کروی"
  },
  {
    "id": "TI-POW-002",
    "name": "Titanium Sponge",
    "fa": "اسفنج تیتانیوم",
    "category": "Primary Materials",
    "subcategory": "Sponge",
    "route": "Kroll process",
    "std": "ASTM B299 (verify current edition) / producer specification",
    "grades": "Commercial purity / sponge grades by producer",
    "industries": "Melting feedstock",
    "rfq_fields": "Grade, particle size, chlorine, Mg, Fe, O, moisture",
    "docs": "Chemical analysis; batch certificate",
    "verification": "Not a finished mill product; feedstock quality critical",
    "form": "Sponge",
    "form_fa": "اسفنج"
  },
  {
    "id": "TI-MESH-001",
    "name": "Titanium Mesh",
    "fa": "توری تیتانیومی",
    "category": "Specialty Products",
    "subcategory": "Mesh",
    "route": "Expanded / woven / perforated",
    "std": "Drawing / applicable material specification",
    "grades": "CP titanium and alloys by service",
    "industries": "Electrochemistry; filtration; architecture",
    "rfq_fields": "Wire diameter, aperture, open area, thickness",
    "docs": "MTR; dimensional inspection",
    "verification": "Specify construction type and surface condition",
    "form": "Mesh",
    "form_fa": "توری"
  },
  {
    "id": "TI-ANODE-001",
    "name": "MMO-Coated Titanium Anode",
    "fa": "آند تیتانیومی پوشش MMO",
    "category": "Specialty Products",
    "subcategory": "Anode",
    "route": "Substrate fabrication + catalytic coating",
    "std": "Project / electrochemical design specification",
    "grades": "Titanium substrate with specified coating system",
    "industries": "Chlor-alkali; water treatment; cathodic protection",
    "rfq_fields": "Substrate grade, coating chemistry/loading, current density, life",
    "docs": "Coating certificate; performance test",
    "verification": "Coating system is critical; not equivalent to bare titanium",
    "form": "Anode",
    "form_fa": "آند"
  },
  {
    "id": "TI-CLAD-001",
    "name": "Titanium-Clad Steel Plate",
    "fa": "ورق فولاد روکش‌دار تیتانیوم",
    "category": "Specialty Products",
    "subcategory": "Clad Plate",
    "route": "Explosion bonded / roll bonded",
    "std": "Project specification; clad-plate standard to be validated",
    "grades": "Titanium cladding + backing steel",
    "industries": "Pressure vessels; chemical equipment",
    "rfq_fields": "Total thickness, cladding thickness, bond area, dimensions",
    "docs": "Bond test; UT; shear test as specified",
    "verification": "Earlier draft cited ASTM B898; QA review flags that citation for validation. Do not use it as a clad-plate reference without authoritative scope check.",
    "form": "Clad Plate",
    "form_fa": "ورق کلد"
  },
  {
    "id": "TI-MACH-001",
    "name": "CNC Machined Titanium Component",
    "fa": "قطعه ماشین‌کاری‌شده تیتانیوم",
    "category": "Machined Components",
    "subcategory": "CNC Component",
    "route": "Turning / milling / grinding",
    "std": "Customer drawing + material specification",
    "grades": "Grade per drawing and application",
    "industries": "Aerospace; medical; energy; industrial",
    "rfq_fields": "3D model, drawing, tolerances, finish, quantity",
    "docs": "FAI, CMM, MTR, process records as contracted",
    "verification": "Material compliance and part approval are separate requirements",
    "form": "CNC Component",
    "form_fa": "قطعه CNC"
  },
  {
    "id": "TI-NITI-001",
    "name": "Nickel-Titanium (Nitinol) Product",
    "fa": "محصول نیکل-تیتانیوم نایتینول",
    "category": "Specialty Alloys",
    "subcategory": "Nitinol",
    "route": "Melting / drawing / rolling",
    "std": "ASTM F2063 for wrought NiTi implant material (verify current edition)",
    "grades": "NiTi composition and transformation temperature",
    "industries": "Medical devices; actuators; orthodontics",
    "rfq_fields": "Composition, Af/Ms temperatures, shape setting, surface",
    "docs": "Chemistry; transformation; biocompatibility evidence as applicable",
    "verification": "Nitinol is a distinct alloy family, not commercially pure titanium",
    "form": "Nitinol",
    "form_fa": "نایتینول"
  }
];

  D.standards_master = [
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
    "title": "Aerospace Material Specifications for titanium forms and alloys",
    "scope": "Aerospace materials",
    "publisher": "SAE",
    "edition": "Exact AMS number depends on alloy, form, condition and process",
    "url": "https://www.sae.org/standards",
    "fa": "استانداردهای مواد هوافضایی"
  }
];

  D.industries_master = [
  {
    "name": "Aerospace & Aviation",
    "fa": "هوافضا و هوانوردی",
    "grades": "Grade 5, Grade 23, Grade 9, Ti-6242, beta alloys",
    "forms": "Bars, plate, sheet, forgings, rings, fasteners, machined parts",
    "factors": "Fatigue, fracture toughness, traceability, approved source, process qualification",
    "caution": "Critical-use applications require exact aerospace specification and approved-source controls."
  },
  {
    "name": "Chemical Processing",
    "fa": "فرآیندهای شیمیایی",
    "grades": "Grade 1, 2, 7, 11, 12",
    "forms": "Plate, tube, pipe, fittings, flanges, clad plate, heat exchangers",
    "factors": "Corrosion chemistry, temperature, crevice conditions, erosion, weld quality",
    "caution": "Titanium is not universally resistant to all acids/reducing conditions."
  },
  {
    "name": "Oil & Gas / Offshore",
    "fa": "نفت، گاز و فراساحل",
    "grades": "Grade 2, 5, 7, 9, 12 as applicable",
    "forms": "Tube, pipe, fittings, valves, fasteners, machined parts",
    "factors": "Chloride, sour service, pressure design, galvanic coupling, hydrogen effects",
    "caution": "Project specification and service environment govern selection."
  },
  {
    "name": "Desalination & Water",
    "fa": "آب‌شیرین‌کن و آب",
    "grades": "Grade 1, 2, 7, 12 depending on service",
    "forms": "Condenser tubes, evaporator tubes, plate, pipe, fittings",
    "factors": "Seawater temperature, velocity, deposits, crevice corrosion",
    "caution": "Verify design and operating envelope."
  },
  {
    "name": "Medical & Biomedical",
    "fa": "پزشکی و زیست‌پزشکی",
    "grades": "Grade 2, Grade 4, Grade 23, Ti-6Al-7Nb, NiTi",
    "forms": "Bars, wire, powder, implants, porous parts, fasteners",
    "factors": "Biocompatibility, cleanliness, surface, traceability, implant standards",
    "caution": "A material grade alone does not establish medical-device approval."
  },
  {
    "name": "Power Generation",
    "fa": "تولید برق",
    "grades": "Grade 2, 5 and specialized alloys",
    "forms": "Condenser tubes, heat exchangers, forgings, machined parts",
    "factors": "Steam/water chemistry, temperature, vibration, fatigue",
    "caution": "Specify actual plant conditions."
  },
  {
    "name": "Marine & Shipbuilding",
    "fa": "دریایی و کشتی‌سازی",
    "grades": "Grade 2, 5, 7, 12",
    "forms": "Pipe, tube, fasteners, heat exchangers, pump parts",
    "factors": "Seawater, biofouling, galvanic effects, erosion",
    "caution": "Check joining and galvanic compatibility."
  },
  {
    "name": "Automotive & Motorsport",
    "fa": "خودرو و موتوراسپرت",
    "grades": "Grade 5 and selected beta alloys",
    "forms": "Fasteners, rods, valves, exhaust, CNC parts",
    "factors": "Fatigue, temperature, cost, manufacturability",
    "caution": "Use only where engineering benefit justifies cost."
  },
  {
    "name": "Additive Manufacturing",
    "fa": "ساخت افزایشی",
    "grades": "Ti-6Al-4V, Ti-6Al-4V ELI, selected alloys",
    "forms": "Spherical powder, PBF components, wire feedstock",
    "factors": "PSD, O/N/H, morphology, flowability, process qualification",
    "caution": "Powder certification and finished-part standard are distinct."
  },
  {
    "name": "Architecture & Consumer",
    "fa": "معماری و کالاهای مصرفی",
    "grades": "CP grades and selected alloys",
    "forms": "Sheet, strip, cladding, mesh, decorative parts",
    "factors": "Finish, forming, color/anodizing, cost",
    "caution": "Architectural finish and corrosion environment matter."
  },
  {
    "name": "Electrochemical / Water Treatment",
    "fa": "الکتروشیمی و تصفیه آب",
    "grades": "CP titanium substrate with MMO or other qualified coating",
    "forms": "Anodes, mesh, baskets, coated electrodes",
    "factors": "Coating chemistry, loading, current density, lifetime",
    "caution": "Coating system is a separate engineered product."
  },
  {
    "name": "Industrial Machinery",
    "fa": "ماشین‌آلات صنعتی",
    "grades": "Grade 2, 5, 9, 12 and selected alloys",
    "forms": "Bars, forgings, castings, shafts, CNC parts",
    "factors": "Wear, fatigue, corrosion, machining, joining",
    "caution": "Select based on load case and service conditions."
  }
];

  /* ---- Normalize & append master products into the product catalogue ----
     Maps the master database products to the site's product schema so every
     page (catalogue grid, detail page) renders them automatically. */
  (function () {
    if (!D.products_master || !D.products) return;
    var gradeMap = { "Grade 1":"GRD-001","Grade 2":"GRD-002","Grade 3":"GRD-003",
      "Grade 4":"GRD-004","Grade 5":"GRD-005","Grade 7":"GRD-006",
      "Grade 9":"GRD-007","Grade 12":"GRD-008","Grade 23":"GRD-009" };
    var have = {}; D.products.forEach(function(p){ have[p.id] = true; });
    var imgMap = [
      {k:["plate","sheet","strip","coil","flat"], i:"material-mill.jpg"},
      {k:["bar","billet","ingot","ring","disc","forg","ring","disc"], i:"material-mill.jpg"},
      {k:["tube","pipe","capillary","fitting","flange"], i:"aerospace.jpg"},
      {k:["wire","weld","powder","mesh","anode","clad","mach","niti","fastener","bolt","nut"], i:"lab-medical.jpg"}
    ];
    var imgById = {
      "TI-PLATE-001": "products/ti-plate-001.jpg",
      "TI-SHEET-001": "products/ti-sheet-001.jpg",
      "TI-STRIP-001": "products/ti-strip-001.jpg",
      "TI-COIL-001": "products/ti-coil-001.jpg",
      "TI-BAR-001": "products/ti-bar-001.jpg",
      "TI-BAR-002": "products/ti-bar-002.jpg",
      "TI-BAR-003": "products/ti-bar-003.jpg",
      "TI-BILLET-001": "products/ti-billet-001.jpg",
      "TI-INGOT-001": "products/ti-ingot-001.jpg",
      "TI-TUBE-001": "products/ti-tube-001.jpg",
      "TI-PIPE-001": "products/ti-pipe-001.jpg",
      "TI-PIPE-002": "products/ti-pipe-002.jpg",
      "TI-TUBE-002": "products/ti-tube-002.jpg",
      "TI-WIRE-001": "products/ti-wire-001.jpg",
      "TI-WELD-001": "products/ti-weld-001.jpg",
      "TI-FORG-001": "products/ti-forg-001.jpg",
      "TI-FORG-002": "products/ti-forg-002.jpg",
      "TI-CAST-001": "products/ti-cast-001.jpg",
      "TI-FIT-001": "products/ti-fit-001.jpg",
      "TI-FLANG-001": "products/ti-flang-001.jpg",
      "TI-FAST-001": "products/ti-fast-001.jpg",
      "TI-FAST-002": "products/ti-fast-002.jpg",
      "TI-POW-001": "products/ti-pow-001.jpg",
      "TI-POW-002": "products/ti-pow-002.jpg",
      "TI-MESH-001": "products/ti-mesh-001.jpg",
      "TI-ANODE-001": "products/ti-anode-001.jpg",
      "TI-CLAD-001": "products/ti-clad-001.jpg",
      "TI-MACH-001": "products/ti-mach-001.jpg",
      "TI-NITI-001": "products/ti-niti-001.jpg"
    };
    D.products_master.forEach(function(m) {
      if (have[m.id]) return;
      have[m.id] = true;
      var gradesArr = [];
      (m.grades || "").split(/[,;]/).map(function(x){ return x.replace(/[（(].*?[)）]/g,"").trim(); })
        .filter(Boolean).forEach(function(tok){
          var mm = tok.match(/[Gg]rade\s*(\d+(?:\.\d+)?)/) || tok.match(/^(\d+(?:\.\d+)?)$/);
          if (mm) { var gid = gradeMap["Grade "+mm[1]] || gradeMap[mm[1]]; if (gid && gradesArr.indexOf(gid)<0) gradesArr.push(gid); }
          else if (gradesArr.indexOf(tok)<0) gradesArr.push(tok);
        });
      if (!gradesArr.length && m.grades) gradesArr.push(m.grades.trim());
      var img = imgById[m.id];
      if (!img) {
        img = "material-mill.jpg";
        for (var r=0;r<imgMap.length;r++){
          for (var k=0;k<imgMap[r].k.length;k++){
            if ((m.name+" "+m.subcategory+" "+m.form+" "+m.form_fa+" "+m.category).toLowerCase().indexOf(imgMap[r].k[k])>=0){ img=imgMap[r].i; break; }
          }
        }
      }
      D.products.push({
        id: m.id, name: m.name, fa: m.fa,
        cat: m.category, cat_fa: m.form_fa || m.fa,
        std: m.std, grades: gradesArr,
        desc_en: m.route ? ("Manufacturing route: " + m.route + ". " + m.rfq_fields) : m.rfq_fields,
        desc_fa: (m.fa + " — " + m.route).slice(0,160),
        dims: m.rfq_fields || "منطبق بر استاندارد منتج",
        img: img,
        status: "subject_to_confirmation",
        verification: m.verification, rfq_fields: m.rfq_fields, docs: m.docs,
        form: m.form, form_fa: m.form_fa, subcategory: m.subcategory, industries: m.industries
      });
    });
  })();

  /* ---- Append master-database suppliers & regional companies to the supplier list ---- */
  (function () {
    if (!D.suppliers) return;
    var have = {}; D.suppliers.forEach(function(s){ have[(s.name||"").toLowerCase()] = true; });
    if (D.suppliers_master) {
      D.suppliers_master.forEach(function(m, i) {
        var key = (m.name||"").toLowerCase();
        if (have[key]) return; have[key] = true;
        D.suppliers.push({
          id: "SM-" + String(i+1).padStart(3,"0"),
          name: m.name, country: m.country, city: "",
          role: m.role || m.type, products: m.scope || "",
          website: m.website, phone: "—", email: "—",
          region: m.country, verification: m.status, evidence: m.evidence, notes: m.notes
        });
      });
    }
    if (D.companies) {
      D.companies.forEach(function(m, i) {
        var key = (m.name||"").toLowerCase();
        if (have[key]) return; have[key] = true;
        D.suppliers.push({
          id: "CO-" + String(i+1).padStart(3,"0"),
          name: m.name, country: m.country, city: m.city,
          role: m.role, products: m.products || "",
          website: m.website, phone: m.phone || "—", email: m.email || "—",
          region: m.region, notes: m.notes
        });
      });
    }
  })();

  /* ---- Normalize & append master industries into the industry list ---- */
  (function () {
    if (!D.industries_master || !D.industries) return;
    var gradeMap = { "Grade 1":"GRD-001","Grade 2":"GRD-002","Grade 3":"GRD-003",
      "Grade 4":"GRD-004","Grade 5":"GRD-005","Grade 7":"GRD-006","Grade 9":"GRD-007",
      "Grade 12":"GRD-008","Grade 23":"GRD-009" };
    var icons = [["Aerospace","✈"],["Chemical","⚗"],["Oil","⛽"],["Desalin","💧"],["Medical","⚕"],
      ["Power","⚡"],["Marine","⚓"],["Automotive","🏎"],["Additive","🧬"],["Architecture","🏛"],
      ["Electro","🔋"],["Machinery","⚙"]];
    var have = {}; D.industries.forEach(function(i){ have[i.id] = true; });
    D.industries_master.forEach(function(m, i) {
      var gid = "IND-" + String(i+10).padStart(3,"0");
      if (have[gid]) return; have[gid] = true;
      var icon = "🏭";
      for (var k=0;k<icons.length;k++){ if ((m.name+" "+m.fa).toLowerCase().indexOf(icons[k][0].toLowerCase())>=0){ icon=icons[k][1]; break; } }
      var gradesArr = (m.grades||"").split(/[,;]/).map(function(x){return x.trim();}).filter(Boolean)
        .map(function(tok){ var mm=tok.match(/[Gg]rade\s*(\d+)/)||tok.match(/^(\d+)$/); return mm?(gradeMap["Grade "+mm[1]]||mm[1]):tok; });
      D.industries.push({
        id: gid, name: m.name, fa: m.fa, icon: icon,
        desc_fa: m.fa + " — " + (m.factors||"") + ". " + (m.caution||""),
        grades: gradesArr, stds: [],
        forms: m.forms, factors: m.factors, caution: m.caution
      });
    });
  })();

})();