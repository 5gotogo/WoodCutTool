import assert from "node:assert/strict";
import { tools } from "../assets/trade/metal.js";
import { defaults, solve } from "../assets/trade/shared.js";

const [reducer, transition, channel] = tools;
const calculate = (tool, changes = {}, unit = "mm") => solve(tool, { ...defaults(tool), ...changes }, unit);
const near = (actual, expected, tolerance = 1e-8) => assert.ok(Math.abs(actual - expected) < tolerance, `${actual} should be close to ${expected}`);

for (const tool of tools) {
  const metric = calculate(tool), imperial = calculate(tool, {}, "in");
  assert.deepEqual(metric.raw, imperial.raw);
  assert.match(imperial.metrics.flat().join(" "), / ft²/);
  assert.match(imperial.rows.flat().join(" "), / in/);
  assert.doesNotMatch(metric.diagram + imperial.diagram, /NaN|Infinity|undefined/);
  for (const { id, min, max } of tool.fields) {
    for (const invalid of [NaN, Infinity, min - 1, max + 1, "", null]) {
      assert.throws(() => calculate(tool, { [id]: invalid }), { field: id });
    }
  }
  assert.throws(() => calculate(tool, { qty: 1.5 }), { field: "qty" });
}

// A 5:12:13 radial triangle. Verify the curved shape independently using
// annular-sector area, plus the two developed arc lengths at each seam.
const taper = calculate(reducer).raw;
near(taper.slant, 260);
near(taper.outer, 520);
near(taper.inner, 260);
near(taper.angle * 180 / Math.PI, 71.4344530582);
near(taper.width, 607.13675955672);
near(taper.height, 308.90390884793);
near(taper.smallLap, 10);
near(taper.total, 505688.45396001);
for (const panels of [1, 2, 5, 12]) {
  for (const lap of [0, 20]) {
    const r = calculate(reducer, { panels, lap, qty: 1 }).raw;
    near(r.angle * r.outer, 400 * Math.PI / panels + lap);
    near(r.angle * r.inner, 200 * Math.PI / panels + lap / 2);
    near(r.area, r.angle * (r.outer ** 2 - r.inner ** 2) / 2);
    near(r.net * panels, 300 * Math.PI * 260);
    near(r.total, r.area * panels);
  }
}
// Over 180°, both horizontal extremes occur along the outer arc.
const wide = calculate(reducer, { panels: 1, run: 75, lap: 0 }).raw;
near(wide.angle * 180 / Math.PI, 288);
near(wide.width, 500);
near(wide.height, 452.25424859374);
const shallow = calculate(reducer, { small: 399.999, run: 10000, lap: 0 });
near(shallow.raw.height, 10000, 0.001);
assert.match(shallow.warning, /swing center/);
assert.throws(() => calculate(reducer, { large: 200 }), /cylinder/);
assert.throws(() => calculate(reducer, { large: 150 }), /diameter/);
assert.throws(() => calculate(reducer, { lap: 120, panels: 12 }), /entire panel/);
assert.throws(() => calculate(reducer, { panels: 1, run: 1 }), /full circle/);

// Top left, top right, bottom left, bottom right each join two panels.
function matchSeams({ faces: [top, bottom, left, right] }) {
  near(top.startEdge, left.endEdge);
  near(top.endEdge, right.endEdge);
  near(bottom.startEdge, left.startEdge);
  near(bottom.endEdge, right.startEdge);
}
const duct = calculate(transition).raw;
matchSeams(duct);
near(duct.faces[0].span, 323.10988842807);
near(duct.faces[0].shift, 220);
near(duct.faces[0].startEdge, 390.89640571384);
near(duct.faces[2].shift, -20);
near(duct.net, 547328.50931054);
near(duct.total, 1204122.72048319);
near(duct.center, 330.60550509633);
const mirrored = calculate(transition, { x: -120, y: 70 }).raw;
matchSeams(mirrored);
near(mirrored.net, duct.net);
near(mirrored.faces[1].span, duct.faces[0].span);
near(mirrored.faces[2].span, duct.faces[3].span);
const straight = calculate(transition, { wo: 600, ho: 400, x: 0, y: 0, qty: 1, extra: 0 }).raw;
near(straight.total, 2000 * 300);
near(straight.center, 300);
matchSeams(straight);
// 8 in axial run with a single 2 in drop, as in BCcampus Transitions-No Seams.
const inch = n => 25.4 * n;
const flush = calculate(transition, { w: inch(12), h: inch(12), wo: inch(8), ho: inch(8), x: inch(-2), y: inch(-2) }, "in");
for (const row of flush.rows) assert.equal(row[2], "0 in → 8 in");
const singleSlope = calculate(transition, { w: inch(4), h: inch(6), wo: inch(4), ho: inch(4), x: 0, y: inch(-1), run: inch(8) }, "in").raw;
near(singleSlope.faces[0].span / 25.4, Math.sqrt(68));
for (const side of singleSlope.faces.slice(1)) near(side.span / 25.4, 8);
matchSeams(singleSlope);
assert.throws(() => calculate(transition, { run: 0 }), { field: "run" });

// Compare the two outside-dimension deductions with straight lengths + arcs.
const bend = calculate(channel).raw;
near(bend.flat, 174.16814089933);
near(bend.first, 43.54203522483);
near(bend.second, 140.6261056745);
near(bend.flat, 41.5 + 93 + 31.5 + 2 * bend.allowance);
near(bend.total, 1254010.6144752);
const coupon = calculate(channel, { k: 0.2, measured: bend.deduction }).raw;
near(coupon.flat, bend.flat);
near(coupon.effectiveK, 0.4);
near(coupon.second - coupon.first, 100 - bend.deduction);
// Independent reference case from SendCutSend's published 5052 example.
// The article rounds each bend to four decimals before adding.
const published = calculate(channel, {
  base: inch(6), left: inch(2), right: inch(2), thickness: inch(0.08), radius: inch(0.05), k: 0.43
}, "in").raw;
near(published.allowance / 25.4, 0.1326, 0.00005);
near(published.deduction / 25.4, 0.1274, 0.00005);
near(published.flat / 25.4, 9.7452, 0.0001);
near(published.first / 25.4, 1.9363, 0.00005);
near(published.first, published.flat - published.second);
assert.throws(() => calculate(channel, { measured: 5 }), /K-factor/);
assert.throws(() => calculate(channel, { left: 3.5 }), /straight leg/);
assert.throws(() => calculate(channel, { right: 3 }), /straight leg/);
assert.throws(() => calculate(channel, { base: 7 }), /straight web/);
assert.throws(() => calculate(channel, { k: 1.01 }), { field: "k" });

console.log("Trade metal checks passed for reducer sectors, offset face geometry and channel bends.");
