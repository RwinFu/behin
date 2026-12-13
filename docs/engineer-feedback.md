# Engineer-review revision

## Scope implemented

- Current approved accent is industrial navy (`#173454`, hover `#0F2438`), replacing the interim teal after owner review. Light page surfaces, daylight photographs and the existing logo shape remain; final logo design is explicitly deferred.
- Engineering, resources, article/library and supplier-directory/profile pages are removed, not merely hidden. Their navigation/footer/sitemap links are removed or replaced with direct catalog links.
- Public supplier dossiers and the embedded market/report text are removed from the deployed `behinteck/data/` directory. Historical seed/reference files are retained under `internal/reference-seed/`, outside the GitHub Pages artifact (`behinteck/`). No attempt is made to erase Git history.
- The public runtime dataset is curated: all 42 product IDs remain, with four supply-form categories; no supplier company dossiers or internal market/roadmap data are shipped. Five public application groups remain: medical/laboratory equipment, general manufacturing, water/desalination, architecture/consumer products and water treatment. The two old aerospace IDs and other sensitive-sector groups are not repurposed; old detail URLs display the existing not-found state.
- Aerospace/aviation and other sensitive-sector mentions are removed from public HTML, translation dictionaries and product/grade/application copy. Medical use is **not** presented as automatically approved.
- Years/experience, country/grade marketing counters and regional/internal planning panels are removed. Actual technical grade properties remain.
- The popular-grade table on the titanium page has only Grade and UNS columns; the representative-application column is removed.
- Supply-form links lead both the home/catalog flow and the titanium page, with prominent category cards and functioning category deep links.
- The product reference-standard filter is removed; standards remain technical specifications on product details and datasheets.
- Product comparison supports up to four persisted selections, remove/clear actions and a horizontally scrollable specification table. The implementation is first-party JavaScript, not a third-party tracking plugin.
- An optional, collapsed weight/dimension estimator supports round bar, rectangular sheet and round tube. Inputs are in mm, density in g/cm³ and output in kg, including quantity. Non-positive inputs, fractional quantities and physically invalid tube walls are rejected. No price estimate or certified-weight claim is made.
- Each of the 42 products has a dedicated `datasheet.html?id=...` view and an actual PDF in Persian and English. Complete catalogs are generated in both languages, one product per page (42 pages). Downloads are served locally. All documents state they are selection/RFQ references, not material certificates; order specifications, standard editions and medical/regulatory suitability need independent confirmation. Free-text/unresolved grade specifications are preserved as such, not assigned fabricated mechanical values.
- Ten more product photographs are regenerated from their own original references in consistent bright studio lighting: `ti-coil-001`, `ti-fast-001`, `ti-fast-002`, `ti-fit-001`, `ti-flang-001`, `ti-forg-001`, `ti-forg-002`, `ti-ingot-001`, `ti-mach-001`, `ti-mesh-001` (all `.jpg`). They are optimized progressive JPEGs at 900×672. This brought the photo-refresh work to **30 of 42** before the homepage-photo follow-up.
- Large catalog grids no longer wait for an impossible scroll-reveal intersection ratio. The existing grade filter's object-valued option bug is fixed. Small-screen footer/header overflow is contained.

## Homepage-photo follow-up

- The homepage now uses a dedicated photorealistic architectural titanium still life (`images/hero-titanium-studio.jpg`), not a reused catalog thumbnail. Silver cylinders and rings on a pale mineral plinth distinguish the hero from the product grid; the teal design and existing text are retained.
- The hero keeps a clear text area on desktop, mirrors its image composition in English, and stacks the photo above the text on mobile. It intentionally does not use parallax, avoiding moving/cropping the main subject into the text.
- Nine more original product references were rephotographed in a bright neutral studio: `ti-niti-001`, `ti-pipe-001`, `ti-pipe-002`, `ti-plate-001`, `ti-pow-001`, `ti-pow-002`, `ti-sheet-001`, `ti-strip-001`, `ti-tube-001`. **39/42 product photos are now bright**. Updated bilingual datasheets and both complete catalogs include the new photographs.

## Remaining / deliberately deferred

- Product-photo refresh is now **complete: 42/42 bright photographs**. See the daylight completion below. No product photos remain deferred.
- Logo redesign is not started, as requested.
- Technical values are existing catalog reference data, not freshly certified test results. An engineer should approve the final grade/form/standard scope, wording and document revision before commercial distribution. Existing RFQ submission behavior is unchanged.
- Removed static routes return the static host's 404 (old industry IDs use the existing not-found UI). There are intentionally no fake redirects that retain retired content.

## Validation and reproduction

Install browser tooling outside the repo:

```sh
npm install --prefix /tmp/behin-qa --no-audit --no-fund @playwright/test
/tmp/behin-qa/node_modules/.bin/playwright install chromium
python3 -m http.server 8080 --bind 0.0.0.0 --directory behinteck
```

In another terminal from the repo root:

```sh
NODE_PATH=/tmp/behin-qa/node_modules node --test tests/catalog-review.spec.cjs
NODE_PATH=/tmp/behin-qa/node_modules node scripts/build-catalog-pdfs.cjs
```

Optional `BASE_URL` and `CHROMIUM_PATH` environment variables select an alternate local origin / installed browser. The PDF builder blocks remote HTTPS requests and uses the bundled, OFL-licensed Vazirmatn font, so Persian output does not depend on Google Fonts. Run the builder whenever the catalog data, photos, document layout or translations change. It writes **86 PDFs** (42 product sheets + one complete catalog in each language).

The browser suite checks all public routes in both languages; retired routes/dossier removal; 42 products and four categories; category/grade filters; prominent forms and the two-column popular-grade table; persisted comparison and four-item limit; calculator units/formulas/invalid inputs; every downloadable PDF route and all product datasheet views; and responsive layouts from 320 to 1440px with third-party fonts/animation CDNs blocked. Separate PDF validation verifies the page counts and nonempty text of all 86 files.

No new production dependencies, external plugins or image-generator intermediates are committed. Generated PDFs are intentional user-requested deliverables. The PDF generation script and document sources are checked in together for regeneration.

## Daylight completion

- All **42 product photographs** now have bright, neutral studio/daylight surroundings. The final three are `ti-tube-002.jpg`, `ti-weld-001.jpg` and `ti-wire-001.jpg`; each was generated using its original product photograph to preserve its identity. Their Persian/English datasheets and both complete catalogs were rebuilt.
- Also refreshed every remaining dark photograph actually displayed in the materials/company/application/CTA flow: `mat-aluminum.jpg`, `mat-nickel.jpg`, `mat-stainless.jpg`, `material-mill.jpg`, and `cta-pipes.jpg`. `lab-medical.jpg` now has a fully bright backdrop rather than the old dark upper strip.
- Added `water-treatment-day.jpg` showing a daylit filtration hall. It replaces the unrelated offshore-platform image on the homepage. The application grid now maps all five public groups to relevant bright photos instead of old retired-sector mappings or dark emoji placeholders. Historical unused image assets are not displayed by these routes.
- Light-theme CTA panels no longer apply a near-black overlay to their photography: pale overlays, dark readable headings and teal buttons preserve contrast and the selected accent. The dedicated homepage hero is unchanged.
- Ten browser test groups pass, including all five application image loads and the CTA image/heading treatment on all five relevant routes, in both languages. All 86 PDF page counts and nonempty text are verified. Desktop and mobile screenshot review confirmed the bright imagery.

## Navy accent follow-up

- Owner approved the brightness and requested dark navy/blue instead of turquoise. Primary accents, logo tile, header/mobile RFQ buttons, comparison controls, focus rings, calculator output, supply-form headings and PDF rules now use `#173454`, with `#0F2438` for hover states.
- Pale teal surface/border tints are replaced with equally light neutral blue-gray tints. White page surfaces, all 42 daylight product photographs, the dedicated homepage photo and bright CTA images are unchanged. This is a palette adjustment, not a return to dark pages.
- All 86 PDFs are regenerated to match the navy document palette.
- All eleven browser test groups pass, including explicit checks for navy accents, unchanged bright image sources, white datasheets and light surfaces at mobile/desktop sizes in both languages. All 86 PDF page counts/text validated; homepage and sample PDF visually reviewed.

## Download navigation follow-up

- Added a bilingual **Downloads** dropdown in the main header on all public routes. It exposes the complete catalog view, direct current-language catalog PDF, product datasheet selection, and comparison. On valid product/datasheet pages it additionally offers the direct PDF for that exact product (with the English suffix when appropriate). Invalid IDs never generate broken download links.
- The product's existing four actions (catalog, datasheet, comparison, add/remove comparison) are moved from below the specifications to immediately below the page heading, above the technical content. Comparison behavior and selection limits are unchanged.
- The dropdown uses native details/summary for keyboard and touch operation, closes on Escape/outside click, and is accessible inside the scrollable mobile menu. It does not resurrect the retired resources/engineering pages. The navy/light palette and photographs are unchanged.
- All twelve browser test groups pass; the new scenario checks current-product/language PDF URLs, keyboard and click activation, mobile/tablet/desktop dropdown bounds and navigation, invalid IDs, and product toolbar placement. Desktop and mobile screenshots visually reviewed. PDF document content/layout is unchanged, so the existing downloads are retained.

## Reference-inspired product range (current taxonomy)

The owner supplied an eight-category product-range reference and requested its UI, colors and categorization. This supersedes the earlier four-form public grouping, not the approved bright photography or navy palette.

- Eight canonical families: Bar & Billet (9 products), Sheet/Plate/Coil (7), Tube (4), Pipe (4), Wire & Welding Filler (3), Forging & Casting (4), Fittings & Components (6), Specialty Products (5). Each of the same 42 product IDs is assigned once. Mesh, anodes and Nitinol no longer appear as bar stock. Tubes and pipes have separate filters. No large-OD range or tubesheet product is invented solely because it appeared in the reference.
- Product UI follows the sample: light blue-gray page, compact navy title, pill category selectors, white rounded cards, bright photographs, number/category badges, structured spec panels, standard labels and a navy footer linking to datasheet/details. First eight cards represent one product from each family, followed by the remaining catalog entries; selecting a family shows all of its products. Desktop/tablet/mobile grids use three/two/one columns.
- Existing search, grade filter, comparison limit/persistence, optional estimator, downloads menu and all product routes remain. Search now also matches product IDs and standards; empty results include a reset button. The duplicate product toolbar was removed from the catalog page because its actions remain in the header Downloads menu and persistent comparison tray. Product-detail toolbar remains unchanged.
- Home and titanium-page supply forms use eight photo cards from the same taxonomy. Original four-category query URLs still filter their original product sets using legacy metadata.
- All shown numeric card dimensions come from the existing catalog. Entries without numerical scope use explicit RFQ-dependent fields. Only existing reference specifications are shown: no extra ASME/AMS equivalences or EN 10204 / 3.1 / 3.2 certification claims are copied from the mockup.
- All 86 PDFs were regenerated for the updated family names, retaining reference-only disclaimers. All datasheets remain one page and both complete catalogs remain 42 pages, with nonempty text. No product photo changes or added production dependencies.
- All thirteen browser test groups pass. New checks cover exhaustive/nonduplicate family assignments, the eight representative cards, all family filters/links, filter reset/search by ID, truthful scope badges and all eight home links. Existing bilingual route, responsive, calculator, comparison and download tests pass. Desktop Persian/English and mobile screenshot reviews completed.

## Ordered in-page sections follow-up

The owner supplied a second, long-page reference and asked for the page's sections to be organized the same way.

- Product detail pages now follow six explicit sections: technical product specifications → grade information → supply forms → reference standards → full product specification matrix → downloads. A sticky, horizontally scrollable local navigation bar links to all six, with active-location indication. The existing four product tool actions remain directly below the title.
- The technical block pairs the photograph with concise specification rows and RFQ/datasheet actions. The optional calculator now sits within this section, not after the entire page. Duplicated technical/status panels were removed, including the old unconditional EN 10204 / PMI assertions; order-specific document confirmation remains explicit.
- A grade selector is limited to the known grades actually listed for that product. Selection updates separate composition, mechanical property, application, condition/reference and related-listed-grade cards. Other listed grades are not presented as substitutes. Unknown/free-text grades display their original scope plus an explicit no-values-recorded message, not borrowed Grade 5 data.
- Supply-form photography uses the same eight canonical families. Standard tables show only the current product's recorded reference data; there is no invented ASTM/ASME/AMS equivalence comparison. Scope and edition require order verification.
- The full matrix contains all 42 linked product records in a bounded, keyboard-focusable scroll region with a sticky table header. Downloads use real current-language product/catalog PDF URLs.
- The product-list page now also has local navigation to its product families, full specification matrix and downloads. Existing family filters/search/comparison remain intact. The approved bright photographs and navy/light palette are unchanged.
- All fourteen Chromium test groups pass, covering the six-section order, grade switching and missing-grade fallback, all matrix rows, real download URLs, anchor offsets, no page overflow at 320/390/760/1440px in fa/en, plus all earlier route/filter/calculator/comparison tests. Persian/English desktop and mobile screenshots reviewed.
- These changes affect web page organization only; existing PDF source content and downloaded files are unchanged.

## Marked screenshot corrections

- Removed the price/range column from the grade reference table, both price panels from grade details, and numeric historical prices from both public datasets. `grade_reference` replaces `grade_pricing`; the retained table has four technical columns and six rows. The table's former market/price heading is now a technical-grade heading with a reference/approval disclaimer. No quote-request workflow was removed. The unused legacy cost estimator was removed as well; there is only one active, weight-only estimator.
- Fixed light-theme navy-band contrast: light heading/body text, a clear Persian font, and an explicitly stacked eyebrow/title/description. Added the real Vazirmatn Bold TTF from the upstream font repository under the existing OFL license. Bold weights apply to brand subtitles, navigation, panel headings, field labels and technical table labels rather than making all prose heavy.
- Persian «مواد» / «ماده» display wording now uses «آلیاژ», including family headings, navigation, marketing text and form labels. English navigation/family headings use Alloys. Existing materials.html/material-titanium.html URLs and translation keys remain unchanged for compatibility; official English standard titles remain technically intact.
- The estimator is a fixed floating details panel on non-document routes, not a full-width bar at the end of product content. Collapsed initially; click/keyboard opens it, a close button or Escape closes and restores focus, outside click dismisses it. Mobile bounds reserve room for the RFQ bar and comparison tray. It is not modal, does not lock page scrolling, and is hidden for print/document pages. The bar/sheet/tube formulas, units, density, quantity and invalid-input validation are unchanged. This supersedes the earlier placement within the product technical section.
- All 86 PDF deliverables rebuilt for the terminology/font updates. All 84 sheets remain single-page and both catalogs remain 42 pages.
- All 16 Chromium test groups pass, including new no-price/data-removal assertions, four-column reference-table checks, navy text contrast/bold font checks, alloy labels, fixed panel scrolling/keyboard/close behavior and 320–1440px viewport bounds in both languages. All existing route/filter/comparison/estimator/download tests remain passing.

## Brand spelling correction

- Owner confirmed the name is **BEHINTECH**, not BEHINTECK. Corrected visible branding in header/footer, titles, meta descriptions, watermarks, bilingual text, document headers/footers and canonical catalog download filenames. No logo redesign or layout changes.
- Internal JavaScript namespaces, deployed directory paths, saved comparison/RFQ state and existing contact email addresses remain unchanged to avoid breaking integrations or inventing new contact details. Email/domain ownership was not inferred from the spelling correction.
- Rebuilt all 84 datasheets and the two complete catalogs with the corrected brand. Canonical catalog filenames are `BEHINTECH-Catalog.pdf` and `BEHINTECH-Catalog-en.pdf`. The two old catalog URLs remain as byte-identical compatibility copies with corrected content.

- Verification: all 17 Chromium test groups pass. The new bilingual regression visits every HTML route, checks visible brand/title spelling and confirms canonical/legacy catalog downloads are byte-identical. All 88 PDF files passed page-count checks (84 single-page sheets plus four 42-page catalog files including aliases), with BEHINTECH and no old spelling on every page. JavaScript syntax and `git diff --check` pass.

## About-page principles contrast correction

- Fixed the four white principle cards inheriting inverse (near-white) text from their navy parent. Scoped light-surface text tokens to `.principles-section .plate` in light mode; headings/numbers are navy and descriptions dark gray. The navy band, light section heading, card backgrounds, content and layout remain unchanged.
- Verified the corrected Persian rendering visually. All 18 Chromium test groups pass. New coverage checks every card's heading/description/number and the band heading for at least 4.5:1 contrast in Persian and English at desktop (1440px) and mobile (390px), retaining white cards and no horizontal overflow. `git diff --check` passes.

## Interactive 3D weight calculator

- Added `calculator.html`, a bilingual standalone workspace matching the approved light/navy theme. Reach it from the existing floating calculator, the downloads navigation, footer and sitemap; the compact estimator remains unchanged apart from its new link and is not duplicated on the new page.
- Supported forms: round bar, rectangular sheet/plate and hollow circular tube. Millimetre cross-section inputs, metre length, integer quantity and editable g/cm³ density produce live kg/m, kg/piece and total kg. Approximate presets: commercially pure titanium 4.51, Ti-6Al-4V 4.43, carbon steel 7.85 and aluminium 2.70; users must confirm their ordered grade's density.
- Local, MIT-licensed Three.js 0.160.1 powers actual WebGL geometry, including hollow tube ends, daylight metallic shading, a dimension rail and numeric dimension key. Drag/touch and keyboard orbit, zoom buttons and reset-view controls are available. Rendering is on demand (no continuous animation), independent of weight arithmetic. Very thin sections are visually exaggerated and explicitly disclosed; the numerical calculation always uses entered dimensions.
- Positive finite dimensions/density, whole quantities, tube wall geometry and numeric overflow are validated. Invalid values clear results and identify inputs. Tiny nonzero weights use scientific notation instead of displaying zero. Missing/lost WebGL shows a bilingual fallback without disabling calculation.
- No new certification, price, RFQ-delivery or measured-weight claims. The explanatory note excludes dimensional tolerances, coatings and waste. Existing product photographs, PDF documents, reference specifications and the approved site layout are unchanged.
- Validation: all 25 test groups pass (21 browser, 4 pure-math), including actual software-rendered WebGL geometry and rotation, fallback without WebGL, bilingual live calculations/validation/reset, navigation integration and 320–1440px no-overflow coverage. Persian desktop and English/mobile screenshots visually reviewed. JavaScript syntax and diff checks pass.

## Precision Lab visual and interaction upgrade

- Upgraded the same calculator workspace (no unrelated site redesign): illustrated shape-selection cards synchronized with the existing select, a larger daylight studio, clearer input hierarchy, live-calculation indicator and a part/density/quantity summary. The approved navy/light theme and the weight formulas are unchanged.
- Added a procedural local softbox reflection environment, metallic surface shading and soft ground contact shadow. No photographs, HDR downloads, new dependencies or continuous animation loops. Exaggerated preview proportions remain explicitly labelled schematic.
- Added perspective, true end-section and top camera presets, accessible wireframe and dimension toggles, a zoom percentage and labels projected from model-space dimension rails. Labels stay inside the viewport as it resizes/rotates/zooms. Tube openings are visible in the default three-quarter view. All controls have native keyboard behavior and pressed-state feedback; shape selection and calculations remain usable when WebGL is unavailable.
- Added local 1600×1120 PNG export containing the current model/view, visible callouts, all numeric dimensions, density, quantity, per-metre/piece/total mass and a schematic/theoretical-weight disclaimer. Export preserves the original viewport aspect ratio and refuses invalid input. No data is uploaded.
- Verification: all 26 test groups pass (22 browser + 4 pure arithmetic). Added bilingual software-WebGL coverage for shape synchronization and preserved inputs, projected labels, camera presets, toggles, zoom/reset, unchanged mass while viewing, actual PNG downloads/dimensions, invalid-export handling, and annotation bounds/no horizontal overflow at 320–1440px. Desktop/mobile studio renders and the actual exported PNG reviewed visually. Reduced-motion users get no new motion; syntax and diff checks pass.

## Follow-up bug investigation: dimension edits looked unchanged

- Confirmed a real preview bug: the old renderer normalized length to a constant and imposed hard floors on diameter, plate width and thickness. For ordinary inputs (e.g. length 1→2 m, plate width 100→200 mm, thickness 2→4 mm), the mesh could stay unchanged even though labels and calculated weights updated. Earlier UI tests covered labels, mass, view manipulation and exports, but did not compare the unlabeled mesh after editing dimensions.
- Replaced those plateaus with independently responsive, smoothly bounded schematic display dimensions in `preview-geometry.mjs`. Length now changes the actual mesh length; cross-section edits change the corresponding geometry. Dimension rails follow the new endpoints. Thin tube walls use a smooth display mapping without the old minimum-wall plateau. Physical mass arithmetic remains separate and unchanged; the bilingual disclaimer explicitly says the model is not to scale.
- Moved the full 3D workspace link to the top of the floating estimator and made it a prominent navy button, with a 3D badge on the collapsed launcher. The full workspace no longer has a buried entry below the old compact calculator's inputs.
- Checked deployment configuration and PR state: PR #20 remains open; the Pages workflow deploys main, so branch changes are not yet on the public main deployment. Started a separate local preview whose root redirects directly to `calculator.html` to remove homepage/compact-estimator ambiguity. No merge or production deployment was performed.
- Verification: **30/30 tests pass** (23 browser, 7 pure-function tests). New renderer regression hides all text/callout overlays and compares actual canvas pixels after changing round-bar diameter/length, plate width/thickness and tube diameter/wall thickness; all six edits change the mesh. Density/quantity changes leave the geometry unchanged as intended. New unit tests check independent monotonic display changes, thin hollow walls and bounded extreme inputs. Existing bilingual/mobile, WebGL fallback, camera, PNG export, arithmetic and site regression tests remain passing. Syntax and diff checks pass.

## Navy 3D-calculator entry button

- Changed the full-workspace entry from `btn-outline` to `btn-primary`. The light-theme outline rule had higher specificity than the custom navy background, leaving the normal state transparent. The button now uses the existing navy primary treatment (`#173454`, white text; hover `#0F2438`). No calculator behavior or layout changes.
- Three targeted Chromium test groups pass: existing compact calculator arithmetic/validation, floating-panel accessibility/mobile behavior, and a new computed-color/navigation regression for Persian/English at 390px and 1440px. Syntax and diff checks pass.

## Database-backed operations and CMS preparation

Owner selected full catalog/content management plus real forms, with hosting to be provisioned later. No server purchase, production deployment or email-delivery claim was made.

- Added a Node.js 22 / TypeScript / Fastify service, PostgreSQL migrations and repeatable seed from the reviewed public catalog/dictionaries only. Existing static assets/design/calculator remain; same-origin database-backed `data.js`/`site.js` preserve synchronous legacy renderers. Static GitHub Pages stays a fallback and cannot run this API.
- Added a Persian/English `/admin/` panel: cookie-session login/logout, request statuses/notes/deletion, private file downloads, newsletter requests, structured/full-JSON catalog editing, bilingual content, draft/save/publish with revision conflicts, version restore-to-draft, audit log and public image upload. Product photos are decoded/re-encoded as metadata-free JPEGs; private customer files are a separate table/route and never publicly served. Unresolved grade text remains text, not fabricated grade equivalence.
- Replaced fake contact/newsletter success and random frontend RFQ receipts with validated server-persisted results. Added contact/consent fields, bounded multipart RFQ attachments, retry idempotency, honest failure/timeout states, no input loss, and a receipt page that does not invent a successful submission. Consent/privacy descriptions now match actual server storage; no automated email is configured or claimed.
- Security baseline: parameterized SQL, bounded bodies/files/images, rate limits, scrypt password hashes, hashed server-side session tokens, HttpOnly/SameSite cookies (Secure + `__Host-` in production), CSRF and exact Origin checks, private cache controls, restrictive admin CSP, sanitized CMS projection, no public admin registration, no credentials in browser storage/Git, CLI account provisioning and session revocation. The runtime DB role cannot create tables or write admin accounts; separate owner credentials are only in migration/operations jobs.
- Added a non-root/read-only app image, PostgreSQL volume, migration job, optional Caddy HTTPS profile, independent secret generator that refuses overwrites, private backup helper, retention command, a detailed Persian deployment/transfer/restore runbook and backend CI against PostgreSQL plus browser tests and Docker build. Operators still need hosting/DNS, legal/retention decisions, off-host backups and security/operational review; anti-malware scanning, outbound email, MFA/SSO and multi-instance rate limiting are explicitly not implemented.
- Updated the PDF builder to read product IDs from the served catalog and accept a separate output directory, so new CMS products are not skipped during an operator-reviewed PDF rebuild. Static PDFs are not automatically regenerated on CMS publish; the admin/runbook warn about this.

### Verification performed

- **20/20 backend/bootstrap tests pass against actual PostgreSQL 16.16** over a private Unix socket: migrations/seed, authenticated sessions/CSRF/Origin, protected/encoded routes, runtime DB privileges, persisted/idempotent forms, newsletter, draft/publish/history/conflicts, invalid references and safe HTML, private attachment erasure/downloads, multipart signature/size rejection, public image re-encoding, Secure cookies, secret bootstrap/non-overwrite behavior.
- PGlite-based local API tests also pass; the PostgreSQL-only privilege check is intentionally skipped without a real test database. Tests refuse non-`*_test` real databases and never consume production `DATABASE_URL`.
- **6/6 browser integration tests pass**: form failures preserve inputs, real contact/RFQ+PDF storage and receipt navigation, no fabricated receipt, newsletter consent, content edit/publish/edit-again, catalog product editing/restoration and responsive admin layout, public photo upload.
- **31/31 existing website/calculator/math regressions pass against the database-backed site**, preserving both languages, catalog navigation/filters/comparison, typography, PDF links, the 3D studio and its geometry/color regressions.
- Built **88 PDFs into `/tmp` from the CMS-served catalog**, not into Git: 84 one-page sheets plus four 42-page catalog files (including compatibility aliases), with BEHINTECH text on every page. Admin desktop/mobile screenshots reviewed; no admin horizontal overflow at 390px.
- TypeScript build, JS/shell syntax, YAML parsing and diff checks pass. `npm audit --omit=dev --audit-level=high` reports zero vulnerabilities at review time; vulnerable initial static/image dependency versions were upgraded before delivery.
- Docker is unavailable in this sandbox, so no local Docker/Compose build or production TLS/backup restore was claimed. CI is configured to check the container build; the runbook requires actual staging deployment, TLS, backup/restore and operational review before going live. Temporary QA credentials/databases/screenshots remain outside Git.

## Public-site bug and color audit

Owner requested a functional and color review without changing the established light/navy direction.

### Confirmed fixes

- Scoped the light-header brand rules to the header, so the footer no longer renders nearly black BEHINTECH lettering on navy. Footer secondary/legal text now uses readable inverse colors.
- Fixed overly broad eyebrow rules that made small headings silver on white/off-white, and a light-theme override that made specification badges dark gray on navy. Preserved inverse labels on actual dark bands.
- Darkened low-contrast technical metadata, table sublabels, catalog product notes and related-grade text on light surfaces. Navy CTA sections now have a distinct white primary action instead of a navy-on-navy button.
- Consolidated mobile-menu state into the layout code (removed duplicate keyboard/ARIA handling from selection tools). Escape dismisses the downloads submenu before the whole menu; outside clicks and desktop resizing reset the menu state. Floating calculator/comparison/RFQ shortcuts no longer cover the open menu or creator modal.
- Hide the empty comparison shortcut until a product is selected, and hide it again on clear. Existing selection persistence, four-product limit and comparison page remain intact.
- Added keyboard focus containment/return and short-viewport scrolling for the existing RwinFu profile dialog; profile details and contact links are unchanged.
- Repaired the global `about.html#capabilities` links by giving the existing role/capabilities section the missing anchor and fixed-header offset. Removed fake `href="#"` company social links rather than inventing account URLs.
- Associated missing contact/filter labels with their controls and made the horizontally scrolling grade table keyboard-focusable.
- Fixed a CMS compatibility crash: deleted representative products are filtered out before the catalog list is ordered/rendered. Confirmed with an intercepted published dataset excluding PRD-001.
- Fixed related-product cards on grade, industry and standard pages to use the selected language for both names and descriptions rather than always mixing English names with Persian descriptions.

### Verification

Added `tests/site-quality.spec.cjs` and the axe Playwright development dependency, plus a CI step for the static GitHub Pages-compatible site. The 11 tests cover all 28 public pages in both languages at 390px and 1440px (112 page/language/viewport combinations), image decode, document overflow, runtime exceptions and automated WCAG A/AA-tagged checks, plus interaction regressions for the fixes above. All 11 pass locally; no automated contrast/label violations were found in these tested states. This is scoped automated coverage and visual review, not a claim of exhaustive accessibility conformance.

A separate rendered-link crawl found no missing local files/anchors or placeholder links after the fixes. The existing 31 website/calculator/geometry/math regressions also pass. TypeScript build and local backend tests pass (19 pass, one real-PostgreSQL-role check intentionally skipped in the local PGlite run); CI retains the real PostgreSQL and full Compose/browser verification. Production dependency audit reports zero vulnerabilities at review time. No database migrations, technical catalog values, images, calculator formulas, production configuration or hosting changes are included in this audit.

## Technical SEO and bilingual indexing

Owner requested stronger SEO. No separate skill tool was available; implementation was done directly in the repository without claiming to use one.

- Verified the configured Pages URL through GitHub (`https://rwinfu.github.io/behin/`); no private domain, physical company address, logo, ratings or offers were invented.
- Added a shared TypeScript SEO renderer: page-specific bilingual titles/descriptions, absolute canonical, reciprocal fa/en/x-default alternates, Open Graph/Twitter cards and escaped JSON-LD for real organization/site/page/breadcrumb/product/list entities. Product schema deliberately omits fictional price, stock, reviews and certifications.
- Added stable language/record URLs and explicit URL-language precedence with real language-switch links. Legacy entry points remain usable. Route identity is supplied separately to the existing renderers so nested URLs do not break active navigation, record IDs, catalog actions or the calculator.
- Added initial, visible semantic HTML for dynamic catalog/detail data, plus translated source text and crawlable navigation. This is progressive enhancement, not hidden crawler-only content. The static build exports language/record HTML; the API uses the same renderer against only the published CMS projection.
- Added published-only XML sitemap, no invented last-modification timestamps, robots directives, noindex controls for personal-state/duplicate utility pages, a static 404 and genuine HTTP 404 for missing backend records. Canonicals use trusted site configuration rather than request Host. The current public catalog produces 168 canonical indexable URLs in two languages; the count changes with the data.
- Updated Pages publishing to deploy the generated ignored build directory. Build output is cleaned safely before regeneration to avoid stale deleted-record pages. Added configurable SITE_URL for future domain changes; the backend remains a root-domain deployment. Generated artifacts and dependencies stay out of Git/Docker build context.
- Added tests for source HTML without JavaScript, all sitemap routes, language links/hydration, legacy IDs, subdirectory assets and mobile layout, metadata escaping, private query exclusion, host-header poisoning and backend index headers. Retained all existing CMS/security/form/calculator checks. Cheerio's transitive selector parser is overridden to patched css-what 8.1.x; compatible selectors are exercised by the full tests and the production audit reports zero vulnerabilities.
- Documented deployment, future domain migration, Search Console submission by the owner, the project-subdirectory robots limitation, static legacy-query social-preview limits and the difference between technical readiness and actual search rankings. No search account verification, public deployment, indexing/ranking result, Search Console submission or Lighthouse score is claimed.
