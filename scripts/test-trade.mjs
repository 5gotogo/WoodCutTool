import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tradeTools } from "./trade-tools.mjs";
import { defaults, solve, csv, fromDisplay, toDisplay } from "../assets/trade/shared.js";
import { resultHtml } from "../assets/trade/result.js";

const read = path => readFileSync(new URL(".." + path, import.meta.url), "utf8");
const hub = read("/tools/index.html");
const index = JSON.parse(hub.match(/id="tool-index">([^<]+)/)[1]);
assert.equal(new Set(index.map(entry => entry[1])).size, index.length);
assert.equal(new Set(tradeTools.map(t => t.slug)).size, 10);
for (const tool of tradeTools) {
  const values = defaults(tool);
  const result = solve(tool, values);
  const inch = solve(tool, values, "in");
  assert.deepEqual(inch.raw, result.raw);
  for (const r of [result, inch]) {
    assert.doesNotMatch(resultHtml(r), /NaN|Infinity|undefined/);
    assert(r.rows.length && r.rows.length <= 500);
    assert(r.rows.every(row => row.length === r.headers.length));
    assert(csv(r).includes(r.metrics[0][0]));
  }
  const html = read(tool.route + "index.html");
  assert(html.includes(resultHtml(result)), "Stale initial results on " + tool.route);
  assert(html.includes(`href="https://woodcuttool.com${tool.route}"`));
  assert(html.includes(`href="${tool.app[1]}"`));
  assert(html.includes('type="module" src="/assets/trade/calculator.js"'));
  assert(html.includes('"@type":"WebApplication"') && html.includes("BreadcrumbList"));
  assert(index.some(([name, route]) => name === tool.name && route === tool.route));
  assert(read("/tools/" + tool.section + "/index.html").includes(`href="${tool.route}"`));
  assert(hub.includes(`href="${tool.route}"`));
  assert(tool.sources.length && tool.sources.every(([,url]) => url.startsWith("https://")));
  assert.equal(tool.fields.length, Object.keys(values).length);
  for (const field of tool.fields) {
    const { id, min, max, type, value } = field;
    const bad = [null, NaN, Infinity, "", undefined];
    if (type === "select") bad.push(1000);
    else {
      assert(Number.isFinite(min) && Number.isFinite(max));
      bad.push(min - 1, max + 1);
    }
    if (type === "integer") bad.push(1.5);
    if (type === "money") bad.push(0.123);
    if (type === "length") assert(Math.abs(fromDisplay(toDisplay(value, "in"), "in") - value) < 1e-8);
    for (const invalid of bad) assert.throws(() => solve(tool, { ...values, [id]: invalid }), { field: id });
  }
}

const [stock, pulls] = tradeTools;
const plan = (tool, patch) => solve(tool, { ...defaults(tool), ...patch }).raw;
const purchase = plan(stock);
assert.deepEqual([purchase.a.yield, purchase.b.yield, purchase.best.cents, purchase.best.capacity], [12, 6, 10300, 18]);
const exact = { part:1219, depth:1220, trim:0, kerf:2, qty:2 };
assert.equal(plan(stock, exact).a.yield, 2);
assert.equal(plan(stock, { ...exact, kerf:2.001 }).a.yield, 1);
assert.equal(plan(stock, { ...exact, part:1220, kerf:0 }).a.yield, 2);
const mixed = { part:73, depth:46, trim:0, kerf:3, lengthA:100, widthA:130, lengthB:130, widthB:100 };
const turned = plan(stock, { ...mixed, rotate:1 });
assert.equal(turned.a.yield, 3);
assert.equal(turned.b.yield, 3);
assert(turned.b.across);
assert.equal(plan(stock, mixed).a.yield, 2);
assert.equal(plan(stock, { part:1500, qty:3 }).best.nb, 0);
assert.throws(() => plan(stock, { part:2500 }), /Neither/);
assert.throws(() => plan(stock, { part:30, depth:30, widthA:60, widthB:60, trim:31 }), /Neither/);
// Exhaustively price all bounded pairs independently of the one-dimensional scan.
for (const qty of [1, 6, 10, 13, 17, 25, 31]) for (const priceB of [12.34, 32.5, 45, 71.29]) {
  const { best } = plan(stock, { qty, priceB });
  const choices = [];
  for (let a = 0; a <= qty; a++) for (let b = 0; b <= qty; b++) {
    if (a * 12 + b * 6 >= qty) choices.push(6500 * a + Math.round(priceB * 100) * b);
  }
  assert.equal(best.cents, Math.min(...choices));
}
const pair = plan(pulls);
assert.equal(plan(pulls, { mode:2, edge:NaN }).qty, 6);
assert.equal(pair.qty, 12);
assert.equal(pair.clearance, 29);
assert.deepEqual(pair.fronts[0].pulls[0], [{x:360,y:46},{x:360,y:174}]);
assert.deepEqual(plan(pulls, { mode:1 }).fronts[1].pulls[0], [{x:36,y:546},{x:36,y:674}]);
assert.deepEqual(plan(pulls, { mode:2 }).fronts[0].pulls[0], [{x:134,y:110},{x:262,y:110}]);
assert.equal(plan(pulls, { mode:3, width:6*25.4, pitch:2.5*25.4, foot:0.5*25.4, margin:0 }).clearance, 0);
assert.throws(() => plan(pulls, { mode:3, width:283 }), /overlap/);
assert.throws(() => plan(pulls, { margin:30 }), /clearance/);
assert.throws(() => plan(pulls, { offset:63 }), /clearance/);
assert.throws(() => plan(pulls, { bore:16 }), /foot/);
console.log(`Trade checks passed for ${tradeTools.length} tools, ${index.length} directory entries, whole-sheet orders and hole maps.`);
