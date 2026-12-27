# CutList conversion measurement

The website uses first-party, aggregate events to measure the path from a useful
page or calculator result to the CutList App Store listing. It does not send
part names, raw measurements, email addresses, account identifiers, or project
contents.

## Event path

1. `/assets/conversion.js` records CTA impressions, App Store clicks, calculator
   submissions/completions, and saved preview images.
2. `/api/conversion-event` validates a small allowlist, bounds the payload, and
   atomically increments a daily D1 counter. Raw event payloads are not logged or retained. A missing or failing database returns 503 while the browser tools remain usable.
3. `/go/cutlist/` records the page source and CTA placement, then redirects to
   the App Store with an Apple campaign token.
4. Browser `Do Not Track` disables client-side event submission.

Useful funnel rates are:

- calculator completion to result CTA impression;
- result CTA impression to App Store click;
- contextual CTA impression to App Store click, grouped by source;
- desktop QR click versus mobile direct click.

## Topic-cluster transitions

Learn topic hubs use the same first-party endpoint with a strict shared event
registry. Every one of the 12 hubs records one pillar-guide link and four
practical action links with only these routing dimensions:

- `cluster`;
- `source_route`;
- `placement`;
- `destination_type`;
- `destination_route`.

The registry also reserves privacy-safe events for worksheet, checklist,
example, and research downloads; calculator starts and non-sensitive result
classes; and App Store outbound links. Unknown event names and unknown,
missing, or privacy-unsafe dimensions are rejected by the endpoint instead of
being logged. Project dimensions, raw measurements, notes, full queries,
referrers, document contents, and local-storage values are prohibited.

The generated registry in `functions/lib/topic-links.js` pins each Learn action to its actual published destination. Run `npm run sitemap` after hub edits. The existing daily primary key stores placement, destination type and destination route together for registered hub actions. JSON and CSV expose separate fields and preserve historical unsplit counts. Never apportion older totals across new actions. Run `npm run test:topic-conversions` to check all 60 links.

A monthly cluster report can group counts by cluster, source route, placement,
destination type, and destination route. It can report navigation and action
rates, but it must not claim that a project result was correct, that a download
was used, or that an App Store visit became an install.

## Calculator, guide and app links

Use the daily JSON or CSV rows to compare the 15 Maker & Calculator apps. Group by `cluster` (app key), `route` (source page), `placement` and `destination_type`.

- Filter `maker_click` by destination `guide` or `calculator` to see which links people use to check an example or run the calculation.
- Filter `maker_click` by destination `app` to compare referrals to the paid product page from each calculator or guide.
- Count `app_store_outbound` for the other 14 apps and retain the existing `app_store_click` for CutList. A redirect and a click can represent the same action. Keep their counts separate.

Each row counts clicks. One visitor can click several times. The counters cannot join a visitor across pages or confirm a download, trial or subscription. Compare organic landing-page clicks in Search Console and campaign results in App Store Connect separately. When comparing two periods, use the same pages and the same number of days. Report newly published pages separately until they have a baseline.

The collector validates source and destination pairs against `functions/lib/maker-links.js`, generated from `scripts/maker-workflows.mjs` by `npm run sitemap`. A click sends only public routing fields and the existing coarse device and scenario fields. Link query strings, calculation inputs and project data are excluded. No new database tables are required.

## Apple campaign attribution

Set `APPLE_PROVIDER_TOKEN` to the numeric provider token from App Store Connect
in the production Cloudflare Pages environment. Without it, the redirect,
source campaign token (`ct`), Smart App Banner, and first-party events still
work; the Apple provider token (`pt`) is simply omitted.

The build-time environment may also provide `APPLE_PROVIDER_TOKEN` so generated
Smart App Banner metadata includes the same token.

## Verification

Run:

```sh
npm run test:cutlist-conversion
npm run audit:cutlist-conversion
npm run audit:learn-intents
npm run build
```

## Daily reports and project handoffs

The P0 implementation adds three source-to-calculator scenarios, daily aggregate
storage, an authenticated JSON/CSV report endpoint and a reusable export command.
See [implementation, metric definitions and deployment steps](p0-implementation-2026-09-05.md).
The production `CONVERSION_DB` binding and `CONVERSION_REPORT_TOKEN` secret must
be configured before these counters can be collected online.

### Reading layout reports

The home, sheet and plywood forms record one start on first input or submission
per active scenario. A repeat submission counts again. Ratios measure events
and can exceed one. Missing denominators produce null. The sheet estimate
and the imported layout keep separate route totals under `sheet-estimate`.

In JSON, `outcomes` separates complete and incomplete layouts from estimates
and parts too large for the sheet. CSV exposes `result_class`. Historical
completions without a class remain unclassified. Use `completeLayoutPerSubmit`
for the share of submissions that placed every panel.

Each store link records an impression once when at least 35% of the link
is visible. Compare clicks with impressions for the same placement. A QR
link click measures a browser action. Scanning the image with a phone
does not trigger that click. Older `other` and `result` totals stay separate.
