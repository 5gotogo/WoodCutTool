# WoodCutTool

Static website for [woodcuttool.com](https://woodcuttool.com/), deployed with Cloudflare Pages.

## Local development

Use Node 22.13+ (or 24+) for the local SQLite aggregate store and checks. Production collection uses Cloudflare D1. See [P0 workflows and deployment](docs/p0-implementation-2026-09-05.md) for the required production binding and report secret.

The local preview server uses port `4175` and executes the same CutList
redirect and conversion-event routes used by Cloudflare Pages:

```sh
npm ci
npm run dev
```

For LAN verification on the shared `4076` port:

```sh
npm run dev:lan
```

## Shared site chrome

Top navigation and footer markup are rendered from `assets/site-chrome.js`. HTML pages should keep only the `data-site-header` and `data-site-footer` mount points. Run `npm run apply:nav-cta` after generating pages to normalize any generated HTML back to those shared mount points.

That command also compiles `assets/apps.css` from `assets/styles.css` using Lightning CSS for every `/apps/` route. It retains classes used by App HTML and shared runtimes, including interactive states and on-demand translation. Edit the source sections in `src/styles/`, then run `npm run apply:nav-cta`; do not edit the compiled CSS. App directory, detail, and comparison generators use the lightweight content runtime, loading the full language bundle only when needed.

## Builds and delivery

- Run `npm run build` for releases, changes spanning multiple families or a
  clean checkout. It regenerates the site and runs the shared finalization step.
- On a built checkout, `npm run build:incremental -- furniture-anatomy`
  regenerates selected families in build order. Use the suffix of an existing
  `generate:*` content stage. Include all affected families when changing shared
  inputs. This path refreshes metadata, navigation, styles, sitemap and route
  manifests. Run `npm run check` for the complete test suite.
- For CSS or runtime changes only, `npm run build:incremental` runs the shared
  renderer. It caches normalized page digests in the OS temp directory and
  still rebuilds shared styles. CI and `npm run apply:nav-cta -- --full` bypass
  cache reads.

The route profile in `scripts/site-performance-profile.mjs` selects styles,
scripts, preload hints and image scheduling. Keep calculator declarations in
`src/calculators/` and list their dependencies in `scripts/build-fast-assets.mjs`.
The renderer emits immutable calculator and language files in `assets/fast/`.
Keep old hashes available for cached pages. The language selector imports the
translation engine and requested dictionary on demand. On gallery pages only
nearby lazy images compete with the hero. Print and no-script views use the
original sources.

The renderer also snapshots the final homepage in `functions/lib/home-snapshot.js`.
Deploy it together with the HTML and assets. Canonical homepage GET/HEAD
responses include `Server-Timing: wct;desc="home-snapshot"`. Set the Pages
variable `WCT_STATIC_HOME=off` to restore asset forwarding. Keep API and
redirect handling separate from HTML caching.

## Validation

The first-paint pipeline in `npm run apply:nav-cta` inlines the complete scoped
CSS, preserves route-specific CSS order, preloads the shared header logo, and
adds image-origin connections only to pages with eager remote images. Blog and
Learn photos use matching AVIF picture/preload candidates with WebP fallbacks.
Template pictures also offer 480/960/1448px AVIF candidates. Critical navigation
and calculator bootstraps preload before inline CSS while keeping deferred
execution order, avoiding late script discovery on a busy main thread.
Edit the generators and `src/styles/`; generated inline copies refresh on
every build. CSS tokens must not determine which page runtimes are loaded.

Run `npm run test:fast-assets` to compare generated files with source.
With a local preview and a dedicated Chromium debugging port, run
`WCT_PERF_ORIGIN=http://127.0.0.1:4175 WCT_CDP_PORT=9357 npm run test:fast-browser`.
This checks calculator equivalence, language switching, responsive galleries
and no-script fallback. Performance audit JSON includes per-route lab P75 and
fractions within one and two seconds. Calculator timing measures the ready
mark, with null for uninstrumented pages.

For a reproducible loading budget, start the preview with
`WCT_PREVIEW_GZIP=1 WCT_PREVIEW_HTML_DELAY_MS=250 npm run dev`. Then run
`scripts/audit-site-performance.mjs` with a dedicated Chrome CDP port and
`--max-lcp=1000 --max-load=1000`. Every measured run must pass, and raw failing
samples remain in the JSON report. The optional HTML delay is preview-only;
local measurements do not establish production DNS, TLS, TTFB, or field P75.
`npm run test:loading-browser` compares actual styles against the Git HEAD
baseline and checks responsive image fallbacks and duplicate requests.

The [Shelf Pin Studio](docs/shelf-pin-studio.md) at `/shelf-pin-layout/` adds paired cabinet drilling maps, hardware keep-outs, depth review, local records, CSV/SVG exports and six field guides. Regenerate it with `npm run generate:shelf-pin`.

The [Joinery Lab](docs/joinery-lab.md) at `/joinery-lab/` adds six interactive joint-layout planners and eighteen distinct field guides. It shares a browser-local project, supports mm/in display, physical observations and CSV/SVG/JSON records. Regenerate with `npm run generate:joinery-lab`.

The [Finishing Planner](docs/finishing-planner.md) at `/finishing-planner/` extends the panel workflow to coated surfaces, product coverage and a local purchase list. Regenerate it with `npm run generate:finishing`.

The [Door Installation Studio](docs/door-installation-studio.md) at `/door-installation/` adds a multi-door schedule, back-face cup maps, keep-out and depth checks, measured reveals, CSV/SVG/JSON records and twelve field guides. Regenerate it with `npm run generate:door-installation`.

```sh
npm run check
```

This checks that the sitemap index and child sitemap entries have matching local pages, every indexable `index.html` page is listed in a child sitemap, and internal links point to existing routes or files.

## Sitemap generation

```sh
npm run sitemap
```

The sitemap is generated by scanning every indexable `index.html` page and reading its canonical URL. `sitemap.xml` is an index for separate tools, learn, templates, worksheets, blog, apps, resources, and general-page sitemaps. Run this before committing content changes. The release check recomputes content hashes and rejects stale sitemap state.

## Public output

Pages runs `npm run pages:build` to validate the reviewed, checked-in pages and package them in `dist/`. The full authoring build also packages its final result. Review generated changes before committing. Avoid serving the project root. Keep Functions in the root `functions/` directory for separate compilation.

The public inventory includes canonical pages from audited sitemap state, sitemap files, Pages controls, public images, immutable bundles, blog dictionaries and the explicit extras in `config/public-files.json`. Register new non-indexed routes, downloads and runtime files there. Keep internal files outside these public directories. Run `npm run pages:build` again after packaging to verify a clean repeat build.

Production uses the D1 binding in `wrangler.toml` and the encrypted Pages secret `CONVERSION_REPORT_TOKEN`. Preview deployments have no access to production counters. The public tools and redirects work independently of the reporting service.

## Cloudflare Pages

Use these settings when connecting the GitHub repository:

- Framework preset: `None`
- Build command: `npm run pages:build`
- Build output directory: `dist`
- Production branch: `main`
- Custom domain: `woodcuttool.com`

The repository includes:

- `_headers` for security and cache headers.
- `_routes.json` invokes Functions only for `/`, `/api/*`, and `/go/*`. All other HTML and resources use Pages' static delivery and built-in caching. The homepage retains the invalid search-template 410; API and CutList redirects retain their handlers.
- `_redirects` for legacy paths and canonical `index.html` redirects. The zone Redirect Rule handles `www` to apex before static delivery. **Deploy that rule before publishing the narrowed Functions routes**, following [the delivery migration](docs/static-delivery-lcp-2026-10-12.md). Domain-level source URLs are unsupported in `_redirects`.
- `wrangler.toml` for direct `wrangler pages deploy` compatibility.

The [zone redirect configuration](config/cloudflare-canonical-redirect.json) also defines a rule for 15 entry pages seen in the November load report. The entry-page rule is active above the general WWW rule in Cloudflare **Rules → Redirect Rules**. It sends either hostname's slashless GET/HEAD URL straight to the HTTPS apex URL with a trailing slash and preserves the query string. Apply future zone rule changes separately from Pages deployments.

After applying the rule, check that the legacy entry reaches the canonical page in one hop, and that the canonical URL still responds directly:

```sh
curl -sSL -o /dev/null -w '%{http_code} %{num_redirects} %{url_effective}\n' \
  'https://www.woodcuttool.com/plywood-cut-calculator?source=test'
curl -sSL -o /dev/null -w '%{http_code} %{num_redirects} %{url_effective}\n' \
  'https://woodcuttool.com/plywood-cut-calculator/?source=test'
```

Expect `200 1` and `200 0`, respectively, with the same final URL. Disable the entry-page rule to roll back to Pages' default redirects. For browser probes, `npm run audit:performance` records the actual document redirect chain separately from Navigation Timing.

## Focused plywood runtime

The plywood calculator uses `assets/plywood-core.js`, generated from the existing
calculation functions in `src/calculators/` by `scripts/build-plywood-core.mjs`.
`npm run apply:nav-cta` refreshes it automatically. Edit the source, not the
compiled copy. See [P1 validation and performance](docs/p1-implementation-2026-09-06.md).

## Cabinet Studio

`/cabinet-studio/` is a browser-local parametric open-cabinet designer with a projected 3D model, exploded and staged assembly views, a linked panel inspector, six-trial guillotine stock layouts, clearance checks, saved comparisons, shareable settings, and CSV/SVG/JSON exports. It uses millimeters throughout and input prices in USD. The brief parser recognizes documented furniture intents and dimensions locally; it does not call an AI model.

Edit `scripts/build-cabinet-studio.mjs` for markup, `assets/cabinet-studio-core.js` for pure geometry/packing, and `assets/cabinet-studio.js` / `.css` for interaction and visuals. No library or backend is needed.

```sh
npm run generate:cabinet-studio
npm run generate:tools
npm run apply:nav-cta
npm run sitemap
npm run check
```

`npm run test:cabinet-studio` verifies geometry, stock containment, non-overlap, kerf separation, grain rules, deterministic layouts, parsing, and exports. Layouts are candidates, not globally optimal or shop-release guarantees. Cabinet geometry assumes butt joints, an optional overlay back, 2 mm shelf side clearance, and a 12 mm front setback. Back-panel grain follows its longer axis. Verify actual loads, fixings, edging, joinery, and cut sequence before building.

## Source modules and release checks

Edit shared browser behavior in `src/runtime/`, calculator declarations in
`src/calculators/`, and ordered stylesheet sections in `src/styles/`. Register
new sections in `scripts/source-assets.mjs`. Run `npm run generate:sources` to
refresh the tracked compatibility files `assets/app.js` and `assets/styles.css`.
Blog articles, SEO, feed, translations and Learn pages live in `scripts/content/`.
Run `npm run build` after source changes and review generated files before commit.

On pull requests and main pushes, Site checks runs the Pages pipeline, uploads
the reviewed static preview for seven days, then independently regenerates and
tests the site. Pages continues to publish checked-in pages. Run `npm run preview`
to verify and serve dist on 127.0.0.1 port 4175 with temporary in-memory conversion
data. The local server emulates API and redirect handlers. Verify edge middleware
and real bindings separately on a Cloudflare branch deployment.

## Restore a Pages deployment

Configure CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (Pages Edit for the
site account) as GitHub production environment secrets or local environment
variables. In Pages rollback on main, enter the current and previous production
deployment UUIDs. Leave apply unchecked for a dry run. The equivalent local command
is `npm run rollback -- CURRENT_UUID TARGET_UUID`. To switch, check apply or append
`--apply`. The target pages.dev URL must allow direct checks of the homepage,
sitemap and private file exclusions. If verification fails after a request, inspect
the active deployment before retrying. Check the live domain and conversion
report after switching. This procedure does not restore D1 data or secrets.
