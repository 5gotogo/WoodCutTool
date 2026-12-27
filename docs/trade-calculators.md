# Trade calculators

Start at `/tools/#trade-tools` or search the Tools directory. The woodworking, construction and textiles subdirectories include their respective groups. Each route has its own example, diagram, schedule, method, technical references and next step. Linear dimensions are stored in millimeters. Airflow and velocity stay in CFM and fpm. The unit selector accepts decimal inches and switches area results to square feet. Prices are example USD inputs.

## Acceptance examples

| Route | What to check with the default values | Scope of the estimate |
| --- | --- | --- |
| `/sheet-stock-cost-calculator/` | 17 blanks, yields of 12 and 6. One sheet of each costs $103, compared with $130 or $114 for single sizes. | Enumerates whole-sheet purchases for one repeat blank. Both row and column strip patterns include inter-part kerf and perimeter trim. No claim of optimal arbitrary nesting. |
| `/cabinet-pull-hole-calculator/` | Three pairs give 12 holes. Left and right X are 360 and 36 mm. Both leaves use Y marks at 46 and 174 mm. | Each face starts at its own top left. Checks round foot clearance on a flat front. Profiles and screw access require a separate check. |
| `/segmented-ring-calculator/` | With 12 segments, a 15° miter at each end gives 68.59 and 47.62 mm edges. Two rings take strips of 14 and 10 pieces. | The outer circle touches the flats, the inner circle clears the corners. Includes projected kerfs and end reserves. |
| `/circular-arch-calculator/` | The 1,200 mm span and 300 mm rise require a 1,350 × 405 mm blank including margins. Ten intervals per half. | Decorative concentric arcs through a semicircle. Mark X from either side, Y up from the calculated blank bottom. |
| `/l-shaped-tile-calculator/` | 48 whole tiles, 16 cuts, 6 reserve tiles, 12 cartons at $42 each. | Clips a continuous straight grid around a top-right recess. One new tile for each cut, including the inside notch. |
| `/wallpaper-roll-calculator/` | Ten drops, 2,470 mm each. A 640/320 match and 80 mm leader need four rolls. | One continuous wall. Drops stay in hanging order, with a common motif reference on every roll. |
| `/plank-flooring-calculator/` | 16 rows, 11 reused starts and 60 new planks. A 477 mm offcut starts row two. Order eight cartons including reserve. | Uses eligible full-width ends in order and checks adjacent joints. Check additional product rules separately. |
| `/round-reducer-calculator/` | 520 and 260 mm radii with a 71.4345° sweep including lap. Four panels use about 0.506 m². | Concentric frustum only. Tapered radial lap, with throat lap shown separately. |
| `/rectangular-duct-transition-calculator/` | Top true span 323.11 mm. Net area 0.547 m² per fitting. Two with 10% extra use about 1.204 m². | Parallel openings with independent center shifts. Four flat panels before detailing end joints and seams. |
| `/u-channel-flat-pattern-calculator/` | Outside widths total 180 mm. Flat is 174.17 mm with center marks at 43.54 and 140.63 mm. | Two equal 90° bends. A nonzero test deduction overrides K. Confirm tooling and springback on a coupon. |
| `/duct-size-calculator/` | 400 CFM and 650 fpm give 88.62 in². A 10 in round and 12 × 8 in clear opening give 733 and 600 fpm. | Equal area only. DuctLab covers fabrication after the system dimensions are confirmed. |
| `/drop-ceiling-tile-calculator/` | 4,300 × 3,500 mm uses 24 full panels, 24 cut positions and three spare panels. Buy seven cartons of eight. | Symmetric border grid with a separate panel at each cut position. |
| `/fabric-yardage-calculator/` | Ten 18 × 12 in pieces use 64 in. Rotation reduces the layout to 57 in and the order from 2 to 1¾ yd. | One rectangle size, uniform orientation and quarter-yard order increments. |
| `/box-cushion-calculator/` | Two 24 × 18 × 4 in covers with ½ in seams give 12 pieces totaling 2,780 in². | Faces and four boxing strips per cover. Area alone cannot establish roll length. |
| `/knitting-gauge-calculator/` | 18 stitches and 26 rows per 4 in give 76 stitches and 98 rows for a 17 × 15 in panel with a four-stitch repeat. | Uses the measured swatch and predicts the size after rounding. |

These examples are for quantity estimates and layout checks. None of the tools determines structural capacity, airflow performance or compliance.

## Connecting a calculator to an app

`scripts/maker-workflows.mjs` maps the 15 apps in the Maker & Calculator category to their main free tool, worked guide and subscription landing page. This list includes older tools such as the tile and stair calculators. Some trade calculators share an app. Keep the public store ID in `data/app-store-apps.json` and use the canonical landing route for each app.

For a new project, start with a verifiable result in the browser. Give the guide a different job, such as checking an order boundary or comparing two layouts. Describe what the app adds for that project and make clear when measurements require re-entry. The directory, article panels, product links, Smart App Banners and [daily click reports](cutlist-conversion-measurement.md#calculator-guide-and-app-links) share the mapping.

Edit the new guides in `scripts/build-maker-guides.mjs`, `scripts/textile-guides.mjs` or `scripts/build-duct-size-guide.mjs`. Existing Learn examples live in `scripts/learn-calculator-examples.mjs`. Run the full build after changing a workflow so the downstream generators refresh the page metadata, routes and sitemap. Run `npm run test:topic-conversions` to check the reciprocal links and event validation.

## Maintenance

- Edit the solver, fields, worked example, references and product handoff together in `assets/trade/{panels,woodwork,interiors,metal,airflow,ceiling,textiles}.js`. Add or update the corresponding tests. Keep the unrounded results in `raw`.
- `scripts/trade-tools.mjs` collects the seven groups for the page generator, Tools directories, schema and sitemap. The main directory embeds the search index built from all four directories. The Blog index remains article-only.
- `scripts/build-trade-tools.mjs` renders default results with the same functions used by the browser. It compiles `src/styles/trade.css` alongside the shared site styles. The browser imports only the active family. List any new public module in `config/public-files.json`.
- `assets/site-chrome.js` controls menu ordering and active sections. Edit that source before rebuilding the navigation outputs.
- Run `npm run build:incremental -- trade` for this family and both directory levels. Run `npm run build` for a full regeneration, then `npm run pages:build` to check, package and smoke-test the local site. Review diffs for unrelated changes from older generators.
- Run `npm run test:trade` to compare current static results with the formulas, check the directory and test invalid inputs, exact fits, geometric invariants and published examples.

## Browser checks

Run `node scripts/dev-server.mjs --dist --port 4278` after packaging. With a separate empty Chromium profile on debugging port 9436, run `npm run test:trade-browser`. It opens the Tools hub, navigates via search or a category link and exercises all 15 trade pages at 320, 390 and 1440 CSS pixels. Screenshots and actual CSV downloads go to a fresh temporary directory printed by the script. Override the preview with `WCT_PERF_ORIGIN` and the debugging port with `WCT_CDP_PORT` when needed.

For local HTTP delivery checks, run the following from the project root.

```sh
routes=$(node --input-type=module -e 'import {tradeTools} from "./scripts/trade-tools.mjs"; console.log(tradeTools.map(t => t.route).join(","))')
npm run audit:delivery -- --origin=http://127.0.0.1:4278 --routes="/tools/,/tools/woodworking/,/tools/construction/,/tools/textiles/,$routes" --runs=3
```
