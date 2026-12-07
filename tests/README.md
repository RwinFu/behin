# BEHINTECK landing-page checks

The site remains a static HTML/CSS/JavaScript build. The landing page adds no runtime packages or remote animation dependencies.

## Run the browser suite

Use Node.js 22+ and Python 3. Install test tooling outside the checkout:

```sh
npm install --prefix /tmp/behinteck-qa --no-audit --no-fund @playwright/test@1.65.2
/tmp/behinteck-qa/node_modules/.bin/playwright install chromium
```

Start the site in another terminal:

```sh
python3 -m http.server 8080 --bind 0.0.0.0 --directory behinteck
```

Run from the repository root:

```sh
NODE_PATH=/tmp/behinteck-qa/node_modules node --test tests/landing.spec.cjs
```

Optional environment variables:

- `BASE_URL`: static server origin (default `http://127.0.0.1:8080`).
- `CHROMIUM_PATH`: an existing Chromium executable instead of Playwright's browser.

The suite blocks remote font/CDN requests and checks:

- Local paths, unique IDs, and Persian/English translation-key parity.
- Language switching and RTL/LTR direction.
- Sticky native scroll, mouse dragging, product changes, and offscreen canvas idling.
- Keyboard/dot controls and reduced-motion behavior.
- All 13 product drawers, supported grades, nested lightbox, Escape, focus restoration, and scroll unlocking.
- Persistent RFQ configuration, optional PMI/XRF requirements, removal, and handoff to the existing RFQ form.
- Nine iris blades and catalog-derived counts (9 grades, 13 products, 8 industries, 9 standards).
- Native consultation validation and local-brief handoff.
- Mobile layouts at 320, 375, 390, and 760px; tablet/laptop layouts at 820–1920px; both languages.
- A usable static catalog link without JavaScript.

## Implementation / review notes

- Homepage replaces `behinteck/index.html`; other routes retain their existing theme and motion engine.
- `landing.css` is homepage-scoped. The homepage uses a light white/silver palette with navy text and the existing burgundy accent. Product photos remain unchanged; the canvas dial and quality iris are rendered in light titanium tones.
- `landing.js` consumes `data.js` and `BEHINTECK_RFQ`; there is no duplicate product database or separate cart storage.
- Six hero products are PRD-001, 004, 006, 010, 011, and 012. Every catalog product opens its actual technical route.
- Scroll is native CSS sticky, not wheel interception. Touch users can scroll vertically or drag horizontally. Short desktop windows and reduced-motion users get an unpinned explorer with the same product controls.
- The stationary disc canvas draws on resize. The rotating canvas only schedules frames while easing and visible; the iris only responds while its section is visible. Geometry is cached outside animation frames.
- Consultation intentionally creates a **local draft**, including the optional preferred date. It does **not** send an email or confirm a meeting. The success panel states this explicitly and links to the existing RFQ form. The RFQ route's existing submission behavior is unchanged.
- All photographs are reused local product images. Image budgets and image assets are unchanged.
- The existing footer credit/profile popup is preserved.

## Manual device checks recommended before merge

Verify real iOS/Android touch gestures, native date pickers, Safari dialog behavior, and Persian/English web-font loading. Browser automation here uses Chromium with external font/CDN requests blocked.
