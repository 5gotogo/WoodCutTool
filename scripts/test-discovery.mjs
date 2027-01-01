import { comparisonCases } from "./content/comparison-cases.mjs";
import { comparisonNotes, comparisonSources } from "./content/comparison-notes.mjs";
import { panelWeights, panelOptions, panelWeightChart } from "./panel-weights.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { htmlAttribute, sitemapRoute } from "./sitemap-page.mjs";
import { cutListComparisons } from "./cutlist-comparisons.mjs";
import { sheetCostSummary } from "../assets/plywood-workflow.js";
import { layoutCases } from "./blog-layout-cases.mjs";
import { calculator } from "./source-assets.mjs";
import { calculateProject, validateProject } from "../assets/cut-handoff-model.js";
import { sampleEstimate } from "../assets/stock-sample.js";
import { woodNames } from "./wood-names.mjs";
import { profile } from "./wood-profile.mjs";
import { references, sourceUrl } from "./wood-evidence.mjs";
import { normalizeReadingTerm } from "../assets/reading-index.js";

assert.equal(normalizeReadingTerm("  Tenon  12–3/4!  "), "tenon 12 3 4");
assert.equal(normalizeReadingTerm("Café • CLOSÉT"), "cafe closet");
assert.equal(normalizeReadingTerm("白橡木 ３ｍｍ"), "白橡木 3mm");
assert.equal(normalizeReadingTerm("0zemptyresults"), "0zemptyresults");
const origin = "https://woodcuttool.com";
const read = path => readFileSync(resolve(import.meta.dirname, "..", path), "utf8");
const page = path => read(path.slice(1) + "index.html");
const locations = file => [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
  assert.equal(new URL(url).origin, origin);
  return new URL(url).pathname;
});
const routes = new Set(locations("sitemap.xml").flatMap(path => locations(path.slice(1))));
assert(routes.has("/"));
// A path must exist without script execution, through indexable pages only.
// Do not count a site menu stored in a script or a template as a real link.
function links(source, route) {
  const body = source.replace(/<!--[\s\S]*?-->|<(script|style|template|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const paths = new Set();
  for (const [tag] of body.matchAll(/<a\b[^>]*>/gi)) {
    const target = htmlAttribute(tag, "href");
    if (!target || /^#/.test(target) || /\bnofollow\b/i.test(htmlAttribute(tag, "rel"))) continue;
    const url = new URL(target, origin + route);
    if (url.origin === origin && !url.search && url.pathname !== route) paths.add(url.pathname);
  }
  return paths;
}
const graph = new Map();
for (const route of routes) {
  const html = page(route);
  assert.equal(sitemapRoute(html, route, origin), route);
  graph.set(route, links(html, route));
  if (graph.get(route).has("/cutlist/")) {
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
    assert.doesNotMatch(main, /href="\/cutlist\/"[^>]*>\s*(?:CutList app|Plan the sheet cut list|Open CutList Optimizer|online CutList calculator)\s*</i, route);
  }
}
const queue = ["/"], distance = new Map([["/", 0]]);
for (const path of queue) for (const child of graph.get(path)) {
  if (!routes.has(child) || distance.has(child)) continue;
  queue.push(child);
  distance.set(child, distance.get(path) + 1);
}
const deep = [...routes].filter(path => !(distance.get(path) <= 3));
assert.equal(deep.length, 0, "Missing a short static route from home: " + deep.slice(0, 12).join(", "));
for (const route of ["/blog/", "/blog/archive/", "/glossary/", "/wood/", "/examples/", "/worksheets/"]) {
  assert(graph.get("/").has(route), route);
}
const blogPage = page("/blog/");
const archive = page("/blog/archive/");
assert(!blogPage.includes('href="/blog/?q='));
const topics = [...blogPage.matchAll(/class="blog-section-more" href="\/blog\/archive\/#([a-z0-9-]+)"/g)];
assert(topics.length > 0);
for (const [, id] of topics) assert(archive.includes(`id="${id}"`), id);
const blog = JSON.parse(read("assets/blog-search-index.json"));
assert.equal(new Set(blog.map(item => item.url)).size, blog.length, "Duplicate blog entry");
for (const item of blog) assert(graph.get("/blog/archive/").has(item.url), item.url);
for (const [hub, prefix] of [["/glossary/", "/wood/"], ["/glossary/", "/glossary/"], ["/examples/", "/projects/"]]) {
  for (const path of routes) if (path.startsWith(prefix) && path !== prefix) assert(graph.get(hub).has(path), path);
}
for (const path of ["/blog/archive/", "/glossary/", "/tools/", "/learn/"]) {
  const html = page(path);
  assert.equal(html.match(/<script\b[^>]*src="\/assets\/reading-index\.js"/g)?.length, 1, path);
  assert.equal(html.match(/<style data-reading-styles>/g)?.length, 1, path);
  assert.match(html, /<template data-reading-controls>/);
  assert.match(html, /<div id="reading-groups"><details\b/);
}

// The static comparison, reference chart and interactive tools must use
// the same fact or calculation. Catch a stale preset before it is published.
const comparisonIndex = page("/compare/");
const caseTitles = new Set();
for (const [slug, [group, title, example, takeaway, q, a, second, reply]] of Object.entries(comparisonCases)) {
  const path = `/compare/${slug}/`;
  const html = page(path);
  assert(routes.has(path) && graph.get("/compare/").has(path), path);
  assert(!caseTitles.has(title), title);
  caseTitles.add(title);
  assert(comparisonNotes[group] && comparisonSources[slug], path);
  assert(html.includes('id="comparison-table"') && html.includes('id="worked-example"'), path);
  assert.doesNotMatch(html, /<meter\b|class="comparison-rating|high-intent searches/);
  for (const text of [title, example, takeaway, q, a, second, reply]) {
    assert(text && html.includes(text.replaceAll("&", "&amp;").replaceAll('"', "&quot;")), path + " missing " + text);
  }
}
for (const path of routes) {
  if (/^\/compare\/[^/]+\/$/.test(path) && page(path).includes('class="comparison-page"')) {
    assert(comparisonCases[path.split("/")[2]], "Missing example for " + path);
  }
}
for (const [, id] of comparisonIndex.matchAll(/href="#(topic-[^"]+)"/g)) assert(comparisonIndex.includes(`id="${id}"`));
const weights = page("/wood-weight-calculator/");
const chart = page("/blog/how-much-does-a-sheet-of-plywood-weigh/");
assert(chart.includes(panelWeightChart()));
assert.equal(panelOptions(weights), weights);
assert.equal(new Set(panelWeights.map(row => row.id)).size, 11);
assert.equal(panelWeights.find(row => row.label === "15/32").pounds, "44.8");
assert.equal(panelWeights.find(row => row.label === "1-1/8").pounds, "108.8");
for (const route of ["/cutlist/", "/wood-weight-calculator/"]) assert(graph.get("/tools/").has(route), route);
const linear = vm.runInNewContext(calculator("summarizeParts", "optimizeLinearCuts") + "\noptimizeLinearCuts");
const cuts = [{ length: 32, width: 7.25, qty: 2 }, { length: 24, width: 7.25, qty: 3 }];
for (const [length, count, left] of [[96, 2, 55.375], [144, 1, 7.375]]) {
  const plan = linear(cuts, length, 8, 0.125);
  assert.deepEqual([plan.boards.length, plan.usedLength, plan.kerfLoss, plan.wasteLength], [count, 136, 0.625, left]);
  assert.equal(plan.rejected.length, 0);
}
// Worked examples in the wood cutting calculator guide.
const extraRail = length => [...cuts, { length, width: 7.25, qty: 1 }];
for (const stock of [96, 144]) assert.equal(linear(extraRail(36), stock, 8, 0.125).boards.length, 2);
const balanced = linear(extraRail(40), 96, 8, 0.125);
assert.deepEqual(Array.from(balanced.boards, board => Array.from(board.cuts, cut => cut.length)),
  [[40, 24, 24], [32, 32, 24]]);
assert(balanced.boards.every(board => board.remaining === 7.625 && board.kerf === 0.375));
const partial = linear([...extraRail(40), { length: 105, width: 7.25, qty: 1 }], 96, 8, 0.125);
assert.equal(partial.rejected.length, 1);
assert.equal(partial.boards.flatMap(board => board.cuts).length, 6);
assert.equal(linear(cuts, 32, 8, 0.125).rejected.length, 2);
assert.equal(linear(cuts, 96, 7, 0.125).rejected.length, 5);
assert.equal(linear([{ length: 0.1, width: 1, qty: 3 }], 0.3, 1, 0).boards.length, 1);
console.log(`Checked ${caseTitles.size} comparison examples, ${panelWeights.length} panel presets and two stock lengths.`);

// The data sent to the planner must agree with each published example.
const pack = vm.runInNewContext(calculator("summarizeParts", "packSheets") + "\npackSheets");
const sheets = {
  "closet-shelving-cut-list-planner": [3], "drawer-box-plywood-cut-list": [1, 1],
  "cabinet-door-panel-layout-grain": [1], "cutlist-first-plywood-project-checklist": [1],
  "one-sheet-plywood-project-planner": [2], "sheet-goods-estimator-before-home-center": [1, 1],
  "how-to-batch-cut-repeated-parts": [1], "plywood-cost-breakdown-by-project": [1, 1],
  "how-thick-plywood-for-shelves": [1],
};
assert.deepEqual(Object.keys(layoutCases).sort(), Object.keys(sheets).sort());
for (const [slug, example] of Object.entries(layoutCases)) {
  const path = `/blog/${slug}/`;
  const html = page(path);
  assert(routes.has(path) && graph.get("/blog/").has(path), path);
  assert.equal(html.match(/data-send-cut-list\b/g)?.length, 1, slug);
  const data = html.match(/<script[^>]*data-handoff-payload[^>]*>([\s\S]*?)<\/script>/)?.[1];
  const project = validateProject(JSON.parse(data));
  assert.deepEqual(project, example.project, slug);
  const result = calculateProject(project, pack);
  assert(result.complete, slug);
  assert.deepEqual(result.groups.map(g => g.plan.sheets.length), sheets[slug], slug);
  const link = new URL(example.link[0], origin);
  assert(routes.has(link.pathname), link.pathname);
  if (link.hash) assert(page(link.pathname).includes(`id="${link.hash.slice(1)}"`), example.link[0]);
}
for (const article of cutListComparisons) {
  const path = `/apps/compare/${article.slug}/`;
  const html = page(path);
  assert(routes.has(path) && html.includes("subscription"), path);
  for (const [heading, , [href]] of article.study) {
    assert(html.includes(heading.replaceAll("&", "&amp;")), heading);
    const to = new URL(href, origin);
    if (to.origin === origin) assert(routes.has(to.pathname) && graph.get(path).has(to.pathname), href);
    if (to.hash === "#worked-layout") assert(page(to.pathname).includes('id="worked-layout"'), href);
  }
}
const costExample = structuredClone(layoutCases["plywood-cost-breakdown-by-project"].project);
const panelAreas = project => project.groups.map(group => project.parts.filter(part => part.group === group.id)
  .reduce((sum, part) => sum + part.length * part.width * part.qty, 0));
assert.deepEqual(panelAreas(costExample), [1903.5, 900]);
assert.equal(sheetCostSummary(calculateProject(costExample, pack)).amount, 97);
costExample.groups[0].price = 72;
assert.equal(sheetCostSummary(calculateProject(costExample, pack)).amount, 104);
const shop = layoutCases["sheet-goods-estimator-before-home-center"].project;
assert.deepEqual(panelAreas(shop), [1972.5, 768]);
assert.equal(sheetCostSummary(calculateProject(shop, pack)).amount, 82);
const tight = structuredClone(layoutCases["one-sheet-plywood-project-planner"].project);
tight.parts[0].length = 47.75;
assert.equal(calculateProject(tight, pack).sheets, 1);
tight.groups[0].trim = .25;
assert.equal(calculateProject(tight, pack).sheets, 2);

for (const key of Object.keys(references)) assert(woodNames.includes(key), key);
for (const [i, name] of woodNames.entries()) {
  const item = profile(name, i);
  const path = `/wood/${item.slug}/`;
  const html = page(path);
  const ref = references[name];
  assert(routes.has(path), path);
  assert(html.includes("data-stock-sample hidden"), name);
  if (!ref?.janka) assert.equal(item.janka, "No matched test", name);
  if (!ref?.pounds) assert.equal(item.density, "Measure sample", name);
  if (ref?.g12) assert.equal(item.metric, Math.round(1120 * ref.g12) + " kg/m³", name);
  if (ref) assert(html.includes(sourceUrl(ref.book, ref.page)), name);
  assert(html.includes(`<strong>${item.janka}</strong>`), name);
  assert(html.includes(`<strong>${item.density}</strong>`), name);
}
const us = { sample: [12, 4, 1], mass: 1, part: [48, 12, .75], quantity: 2, metric: false };
const metric = { sample: [100, 100, 10], mass: 60, part: [1000, 300, 18], quantity: 2, metric: true };
assert.equal(sampleEstimate(us).result, 18);
assert(Math.abs(sampleEstimate(us).lbFt3 - 36) < 1e-8);
assert.equal(sampleEstimate(metric).result, 6480);
assert.equal(sampleEstimate(metric).kgM3, 600);
for (const invalid of [{ mass: 0 }, { mass: Infinity }, { sample: [1, 2] }, { sample: [1, 0, 1] },
  { quantity: 0 }, { quantity: 1.2 }, { part: [-1, 5, 1] }, { part: [2, NaN, 3] }]) {
  assert.equal(sampleEstimate({ ...us, ...invalid }), null);
}
console.log(`Checked ${routes.size} static paths, ${blog.length} unique archive links, ${woodNames.length} stock records and ${Object.keys(layoutCases).length} editable layouts.`);
