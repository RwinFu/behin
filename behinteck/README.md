# BEHINTECK — Titanium & Specialty Alloys B2B Platform

Premium industrial B2B website for **BEHINTECK**, specializing in titanium and titanium alloys.
Built as a static multi-page site (HTML + CSS + vanilla JS) with a fully seeded technical reference database.

## Design system

- **Industrial Navy** `#173454` · **Deep Graphite** `#252C34` · **Titanium Silver** `#AEB8C2`
- **Steel Grey** `#697784` · **Technical White** `#F4F6F8` · **Pure White** `#FFFFFF`
- Typography: Sora / Manrope (EN) + Vazirmatn (FA), JetBrains Mono for technical labels
- Technical "data plate" aesthetic: hairline borders, monospace spec labels, blueprint grids,
  numbered sections — deliberately industrial, not generic AI-look

## Pages (16)

| Page | File |
|---|---|
| Homepage | `index.html` |
| Product category (filtered) | `products.html` |
| Product detail | `product.html?id=PRD-xxx` |
| Grade listing (density rings) | `grades.html` |
| Grade detail (mechanical/chemistry plates) | `grade.html?id=GRD-xxx` |
| Standards listing | `standards.html` |
| Standard detail | `standard.html?id=STD-xxx` |
| Industries overview | `industries.html` |
| Industry detail | `industry.html?id=IND-xxx` |
| Articles listing | `articles.html` |
| Technical article | `article.html?slug=...` |
| Document library | `documents.html` |
| RFQ form (with live weight calculator + quote draft) | `rfq.html` |
| About | `about.html` |
| Contact | `contact.html` |
| Supplier directory (108 verified suppliers) | `suppliers.html` |

## Features

- Sticky header, responsive mobile menu, RTL (Persian) / LTR (English) toggle (persisted in localStorage)
- Full motion system: scroll reveals, count-up stats, parallax hero, marquee ticker, animated SVG rings
- Structured filters on products / grades / standards / suppliers / documents / articles
- Live titanium weight & cost estimator (round bar, sheet, tube) with "add to RFQ"
- RFQ draft cart (localStorage) shared across pages
- Clean technical tables, premium product cards, data plates, sticky sidebars
- Accessible contrast, consistent spacing, minimal decoration

## Data & database seeding

Data is loaded from two layers, both served as static JS bundles so the site is fully data-driven:

- **`js/data.js`** — core reference data (grades, products, standards, industries, articles, documents, 108 suppliers).
- **`js/datasets.js`** — the **TITANIUM GLOBAL MASTER DATABASE v1.0** (Dropbox) integrated on top, plus the market-report / R&D dashboard. It extends `window.BEHINTECK` with the master collections and *normalizes & merges* them into the core lists (products, standards, industries, suppliers) so every page renders the enriched data automatically.

### Integrated Dropbox master database (`js/datasets.js`)

| Collection | Records | Source |
|---|---|---|
| `alloys` | 24 | Grade_Master — 9 standard grades + specialty/aerospace/medical alloys (Ti-6242, Ti-10-2-3, Ti-5553, Ti-6Al-7Nb, Nitinol…) |
| `grade_pricing` | 6 | 2026 China FOB price reference table |
| `products_master` | 29 | Product_Master (merged into the product catalogue → 42 total) |
| `standards_master` | 26 | Standard_Master (ASTM/ISO/AWS/AMS/EN — merged → 26 total) |
| `industries_master` | 12 | Industry_Applications (merged → 20 total) |
| `regions` | 6 | Region_Strategy (China, Europe, Iran, Middle East, Turkey, Russia) |
| `suppliers_master` | 14 | Supplier_Master (TIMET, ATI, VSMPO-AVISMA, Aubert & Duval…) |
| `companies` | 53 | Regional company directory (merged into suppliers → 136 total) |
| `sources` | 19 | Sources register with review dates & URLs |
| `qa_notes` | 10 | QA / verification cautions |
| `roadmap` | 5 | 18-month R&D phase plan with two budget scenarios |
| `action_plan` | 4 | 90-day action plan |
| `competitors` | 8 | Competitor teardown table |

**Verification policy (preserved):** every value carries its source/verification status; unverified fields are never shown as confirmed. Master products/standards that need edition confirmation are marked `subject_to_confirmation`.

Seed files in `seed/`:

| File | Content |
|---|---|
| `seed_products.csv` | 13 product forms with category, grades, standard, dimensions, sourcing status |
| `seed_grades.csv` | 9 grades with UNS, composition, type, density, UTS/YS/elongation, applications, price indicator |
| `seed_standards.csv` | 9 ASTM standards with scope, edition, applicable products (incl. ASTM F67) |
| `seed_industries.csv` | 8 industries with applications, typical grades/standards |
| `seed_cross_references.csv` | product↔grade, product↔standard, grade↔industry mappings |
| `technical_sources.csv` | source register: URL, document, edition, product form, condition, unit, verification status |
| `verification_report.csv` | per-value verification status (verified / reference indicator / pending) |
| `missing_data_report.csv` | fields pending verification or not applicable |
| `seed_behinteck.sql` | full SQL seed (CREATE + INSERT for all tables) |

Technical data rules honored:
- Values are published reference minimum/typical values from ASTM standard designations — marked as such
- Price bands are market indicators (China FOB 2026) from the provided report — not quotations
- Unverified values are NOT marked as confirmed; pending fields are listed in the missing-data report
- Products are a technical reference catalogue — sourcing status uses `available_for_sourcing` /
  `subject_to_confirmation`, never a blanket "for sale" declaration


## Motion & animation system (heavy, GitHub-style libraries)

`js/motion.js` (~430 lines) powers a heavy, layered motion stack using
CDN-hosted libraries with a complete offline fallback so it works in
previews without network. All 16 pages load AOS, GSAP, ScrollTrigger,
Lenis and ScrollToPlugin via CDN.

- **AOS (Animate On Scroll)** — `data-aos` attributes on every section, card,
  plate, stat and grid (`fade-up`, `fade-down`, `fade-left`, `fade-right`, `zoom-in`)
- **Lenis smooth scroll** — 1.1.13 raf-loop smooth scrolling, anchor-link
  `scrollTo`, exposed as `window.BEHINTECK_LENIS`; graceful native fallback
- **GSAP + ScrollTrigger** — hero media parallax (scrub), hero-inner opacity
  fade, `[data-depth]` parallax layers
- **Pinned horizontal scroll** — `.h-scroll` section pins and translates a
  `.h-track` of `.h-panel` cards horizontally with a progress bar
  (native scroll-snap fallback on touch / reduced motion)
- **3D tilt** — every `.card` auto-upgrades to `.card-3d` (preserve-3d) with
  mouse-follow `rotateX/rotateY/translateZ` + `.tilt-glow` radial follower;
  MutationObserver catches dynamically-rendered cards
- **SplitText-style char reveal** — plain `h1/h2` headings auto-split into
  per-char spans with staggered `translateY+rotateX` + `.title-shine` ribbon
- **Scale-zoom sections** — `.scale-zoom` elements zoom from 0.86 → 1 on reveal
- **Number scramble** — `.scramble[data-to]` animates 28 frames to target
- **Offline fallbacks (IntersectionObserver + rAF)** — reveal animations,
  count-up statistics, SVG ring stroke animations, staggered grids
- **Marquee ticker** — animated grade/standard/keyword strip on the homepage
- **Magnetic buttons** (`.magnetic`), **ripple effect** (`.ripple`),
  **3D floating shapes**, **rotating ingot-3d**, **scroll hint**,
  **giant watermark-float**
- **Scroll progress bar**, **back-to-top** (ScrollToPlugin), shimmer title
- Respects `prefers-reduced-motion` and `(hover: none)` everywhere

## Live site

Published via GitHub Pages (deployed automatically on every push to `main`):

**https://rwinfu.github.io/behin/**

## Run locally

```bash
cd behinteck
python3 -m http.server 8080
# open http://localhost:8080
```

Fonts load from Google Fonts CDN; the site degrades gracefully with system fonts if offline.
