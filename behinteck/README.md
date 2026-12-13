# BEHINTECH — public website

Bilingual Persian/English catalog for titanium and specialty alloys. Built with HTML, CSS and vanilla JavaScript. The static fallback can be viewed with:

```sh
python3 -m http.server 8080 --bind 0.0.0.0 --directory behinteck
```

## Current structure

- `index.html`: homepage; prominent supply forms and general application groups.
- `materials.html`, `material-titanium.html`: material families, forms and reference grades.
- `products.html`: all 42 products in eight supply families; reference-inspired navy/ice-blue cards, family pills, search and grade/category filters.
- `product.html?id=...`: ordered specifications, selectable grade cards, supply forms, standards, full specification matrix and downloads, with sticky in-page navigation.
- `compare.html`: compare up to four selected products.
- Header **Downloads** menu: complete catalog, direct PDF, datasheet selection and comparison; product pages include a contextual PDF link and a top action toolbar.
- `catalog.html`: complete, printable product catalog.
- `datasheet.html?id=...`: individual product datasheet.
- `downloads/`: Persian and English PDFs for all 42 products and the complete catalog.
- `grades.html`, `grade.html`, `grades-standards.html`, `standards.html`, `standard.html`: reference grade and specification information.
- `industries.html`, `industry.html`: curated general application groups.
- `rfq.html`: existing quotation workflow, unchanged by this review.
- Company, contact, quality, manufacturing and legal pages remain available through their existing routes.

Engineering, resources/articles and supplier-profile/directory pages have been retired. Public runtime data is in `js/data.js` and `js/datasets.js`. Historical seed/reference material is outside the deployment directory under `internal/reference-seed/`; it is not public website content.

## Design

Light surfaces, industrial navy text and dark-blue accent `#173454` (hover `#0F2438`). Bright/daylight photography is retained. The existing logo shape remains pending final design. A bundled OFL-licensed Vazirmatn font provides offline Persian rendering for PDF exports.

## Development and review

See `../docs/engineer-feedback.md` for the implemented feedback, deferred photo work, validation and PDF regeneration commands. No build step is required to serve the site. Technical reference values and application suitability must be approved independently; these documents are not certificates of conformity.

## Product-range UI

`js/product-list.js` renders the reference-inspired catalog cards. The eight-family taxonomy lives in `window.BEHINTECK.families` at the end of `js/data.js`; every product belongs to exactly one family. Original four-category bookmarks are accepted via `legacy_cat`. Shared home/titanium supply links use the same eight families. Card dimensions are existing catalog values only; unresolved sizes are explicitly RFQ-dependent. No certificate statements are inferred from the visual reference.

`js/catalog-sections.js` shares accessible in-page links, the full 42-row reference matrix and localized PDF downloads between product-list and detail pages. `js/product-detail.js` renders the six ordered product sections. Unresolved grades keep their stated scope; properties from other grades are never substituted.

## Typography and estimator review

Public Persian material wording now uses «آلیاژ» and English alloy-family/navigation labels use “Alloys”; existing URLs remain compatible. A bundled OFL-licensed Vazirmatn Bold face supports offline bold Persian text. Grade pages show a four-column technical reference table, not price ranges or price cards. Historical prices are removed from the public runtime datasets. The weight-only estimator is now a fixed, collapsible floating panel on non-document pages, with keyboard/close controls and mobile-safe positioning; its formulas and input validation are unchanged.

## 3D weight calculator

Open `calculator.html` for the locally rendered, bilingual round-bar / sheet / tube workspace. The existing floating calculator and downloads menu link to it. Geometry uses locally vendored MIT-licensed Three.js (see `js/vendor/README.md`); no CDN is needed. Cross-section dimensions are mm, length is m, density is g/cm³, results are kg/m and kg. Theoretical values are not certified weights; very thin preview geometry is exaggerated for visibility.

Pure arithmetic tests: `node --test tests/weight-math.spec.cjs`. Browser and software-WebGL coverage: `node --test tests/catalog-review.spec.cjs` with Playwright installed and the site served on port 8080 (`BASE_URL` / `CHROMIUM_PATH` may override defaults).

### Precision Lab controls

The illustrated form cards and select stay synchronized. The studio includes perspective/end/top camera presets, projected dimension callouts, a wireframe toggle, zoom readout and a PNG snapshot of the current calculation. All rendering and export run locally; the metallic reflection environment and ground shadow are generated procedurally. Snapshot files contain the actual entered dimensions and theoretical-mass disclaimer; schematic geometry is never used for arithmetic.

Preview geometry is isolated in `js/preview-geometry.mjs`: independently responsive schematic dimensions, never used for physical mass. Run `node --test tests/preview-geometry.spec.cjs` for geometry mapping regressions. Browser coverage also compares the actual mesh with labels hidden, preventing a numeric-only update from passing as a visual update.


## Database-backed operation

The optional Node.js/TypeScript service serves the same site, published catalog/content and relative `/api/*` routes. It adds a PostgreSQL database and a same-origin `/admin/` CMS. See [the deployment and transfer runbook](../docs/backend-deployment.md) before provisioning hosting. GitHub Pages remains static-only; successful form submission requires the API, not just a Pages deployment.

RFQ/contact forms now require contact details and consent, acknowledge only persisted responses, preserve inputs on failure, and store allowed RFQ attachments privately. Newsletter requests are pending review; no automatic email is sent. The administrator can edit draft records/text, publish, restore prior content to draft, upload public product images, manage requests/notes/private files and erase records. Static PDFs need an explicitly reviewed regeneration when technical content changes.
