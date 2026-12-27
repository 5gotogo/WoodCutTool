import assert from "node:assert/strict";
import { tools } from "../assets/trade/ceiling.js";
import { csv, defaults, fromDisplay, solve } from "../assets/trade/shared.js";
import { resultHtml } from "../assets/trade/result.js";

const [ceiling] = tools;
const plan = (patch = {}, unit = "mm") => solve(ceiling, { ...defaults(ceiling), ...patch }, unit);
const inch = value => fromDisplay(value, "in");
const example = plan();
const { full, cut, total, extra, cartons, groups } = example.raw;
assert.deepEqual([full, cut, total, extra, cartons], [24, 24, 48, 3, 7]);
assert.deepEqual(groups, [
  ["Full", 600, 600, 24], ["Width cut", 350, 600, 8],
  ["Depth cut", 600, 550, 12], ["Both cuts", 350, 550, 4]
]);
assert.equal(example.metrics[1][1], 56);
assert.deepEqual(plan({}, "in").raw, example.raw);
assert.match(csv(example), /"Both cuts","350 mm","550 mm","4"/);
assert.match(resultHtml(example), /8 columns × 6 rows/);

// Armstrong's 10 ft 6 in × 9 ft example with 2 × 4 ft modules.
const imperial = plan({ width: inch(126), depth: inch(108), tileWidth: inch(24), tileDepth: inch(48) }, "in");
assert.deepEqual(imperial.rows.at(-1), ["Both cuts", "15 in", "30 in", 4]);
assert.equal(imperial.raw.full, 4);
assert.equal(imperial.raw.total, 18);

// Integral counts, a submodule span on one or both axes, and decimal conversions.
const exact = plan({ width: 4800, depth: 3600, reserve: 0 }).raw;
assert.deepEqual([exact.full, exact.cut, exact.cartons, exact.groups.length], [48, 0, 6, 1]);
assert.deepEqual(plan({ width: 300, depth: 400 }).raw.groups, [["Both cuts", 300, 400, 1]]);
assert.deepEqual(plan({ width: 200, depth: 1200 }).raw.groups, [["Width cut", 200, 600, 2]]);
assert.equal(plan({ width: inch(72), tileWidth: inch(24) }).raw.x.full, 3);
assert.equal(plan({ width: inch(72.0001), tileWidth: inch(24) }).raw.x.count, 4);
assert.equal(plan({ width: inch(71.9999), tileWidth: inch(24) }).raw.x.full, 1);
assert.equal(plan({ width: 6000, depth: 15000, reserve: 64.4 }).raw.extra, 161);
assert.equal(plan({ width: 6000, depth: 15000, reserve: 64.401 }).raw.extra, 162);

// The groups must tile the room without gaps, with no double-counted corners.
for (const width of [100, 600, 601, 3000, 3500, 50000]) {
  for (const depth of [123, 1200, 1201, 2399, 3499, 50000]) {
    for (const tileDepth of [100, 600, 1200, 3000]) {
      const tileWidth = 600;
      const result = plan({ width, depth, tileWidth, tileDepth, reserve: 7.5, pack: 12 });
      const { x, y, groups, total, cartons, extra } = result.raw;
      assert.equal(total, Math.ceil(width / tileWidth) * Math.ceil(depth / tileDepth));
      assert.equal(groups.reduce((sum, [, w, h, n]) => sum + w * h * n, 0), width * depth);
      assert.equal(groups.reduce((sum, [, , , n]) => sum + n, 0), total);
      assert.ok(groups.every(([, w, h, n]) => w > 0 && w <= tileWidth && h > 0 && h <= tileDepth && n > 0));
      for (const [axis, pitch] of [[x, tileWidth], [y, tileDepth]]) {
        if (axis.count > 1 && axis.border) assert.ok(axis.border >= pitch / 2 && axis.border < pitch);
      }
      assert.equal(extra, Math.ceil(total * 3 / 40));
      assert.ok(cartons * 12 >= total + extra && (cartons - 1) * 12 < total + extra);
      assert.doesNotMatch(resultHtml(result), /NaN|Infinity|undefined/);
    }
  }
}

for (const { id, type, min, max } of ceiling.fields) {
  for (const invalid of [NaN, Infinity, "", null, min - 1, max + 1]) {
    assert.throws(() => plan({ [id]: invalid }), { field: id });
  }
  if (type === "integer") assert.throws(() => plan({ [id]: 1.5 }), { field: id });
}
console.log("Drop ceiling borders, tile groups, cartons, display units and limits passed.");
