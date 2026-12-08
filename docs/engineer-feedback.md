# Engineer-review revision

## Scope implemented

- Teal (`#126D78`) replaces burgundy. Light page surfaces and the existing logo shape remain; final logo design is explicitly deferred.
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

- **3 product photographs remain dark** because image generation is limited to ten images per turn: `ti-tube-002`, `ti-weld-001`, `ti-wire-001` (all `.jpg`). The homepage-photo follow-up used one generation for the exclusive hero and nine for the product catalog. Do not describe the image task as complete.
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
