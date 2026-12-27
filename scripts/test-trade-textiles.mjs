import assert from "node:assert/strict";
import { tools } from "../assets/trade/textiles.js";
import { defaults, solve, csv, fromDisplay, toDisplay } from "../assets/trade/shared.js";
import { resultHtml } from "../assets/trade/result.js";

const [fabric, cushion, gauge] = tools;
const run = (tool, patch = {}, unit = "mm") => solve(tool, { ...defaults(tool), ...patch }, unit);
const near = (a, b) => assert(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);
const inch = n => n * 25.4;

for (const tool of tools) {
  const result = run(tool);
  assert.deepEqual(result.raw, run(tool, {}, "in").raw);
  assert.doesNotMatch(resultHtml(result), /NaN|Infinity|undefined/);
  assert.match(result.diagram, /<rect /);
  const field = tool.fields.find(f => f.type === "length");
  const inches = Number(toDisplay(field.value, "in").toFixed(3));
  assert.deepEqual(run(tool, { [field.id]: fromDisplay(inches, "in") }).metrics, result.metrics);
  for (const { id, type, min, max } of tool.fields) {
    const invalid = type === "select" ? [2] : [min - 1, max + 1];
    if (type === "integer") invalid.push(1.5);
    for (const value of [...invalid, NaN, Infinity, null, ""]) {
      assert.throws(() => run(tool, { [id]: value }), { field: id });
    }
  }
}

const layout = patch => run(fabric, patch).raw.best;
const straight = layout(), rotated = run(fabric, { rotate: 1 });
assert.deepEqual([straight.capacity, straight.rows, straight.buy], [2, 5, 2]);
near(straight.length, inch(64));
assert.deepEqual(rotated.rows.map(row => row.at(-1)), ["2 yd", "1.75 yd"]);
assert.equal(rotated.raw.best.turned, true);
assert.equal(rotated.raw.last, 2);
near(rotated.raw.best.length, inch(57));
assert.equal(rotated.diagram.match(/<rect /g).length, 11); // Fabric outline + ten cuts.
assert.throws(() => layout({ roll: 100 }), /exceeds/);
assert.throws(() => layout({ roll: 100, rotate: 1 }), /Neither/);
assert.throws(() => layout({ roll: 100, margin: 50 }), { field: "margin" });
assert.equal(layout({ roll: 400, rotate: 1 }).turned, true);
assert.equal(layout({ width: 300, height: 300, rotate: 1 }).turned, false);
// Exact edges: gaps belong between cuts only. A 9-inch row is exactly ¼ yard.
const edge = { roll: inch(30.5), width: inch(10), height: inch(9), qty: 3, gap: inch(0.25), margin: 0 };
assert.equal(layout(edge).capacity, 3);
assert.equal(layout(edge).buy, 0.25);
assert.equal(layout({ ...edge, gap: edge.gap + 0.000001 }).capacity, 2);
assert.equal(layout({ ...edge, height: edge.height + 0.000001 }).buy, 0.5);
// Published Generations Quilt Patterns example, 256 patches on 40 inches.
const quilt = layout({ roll: inch(40), width: inch(6.5), height: inch(2.5), qty: 256, gap: 0, margin: 0 });
assert.deepEqual([quilt.capacity, quilt.rows, quilt.buy], [6, 43, 3]);
near(quilt.length, inch(107.5));

const covers = run(cushion, {}, "in");
assert.deepEqual(covers.rows.map(row => row.slice(1)), [["25 in", "19 in", 4], ["25 in", "5 in", 4], ["19 in", "5 in", 4]]);
near(covers.raw.area / inch(1) ** 2, 2780);
assert.match(csv(covers), /Left \/ right/);
// Kintex's 45 × 45 × 10 cm example, 1.5 cm on every edge.
const square = run(cushion, { width: 450, depth: 450, thickness: 100, seam: 15, qty: 1 });
assert.deepEqual(square.raw.panels.map(p => [p.width, p.height, p.count]), [[480, 480, 2], [480, 130, 2], [480, 130, 2]]);
for (const seam of [0, 5, 12.7, 15]) {
  const [face, long, short] = run(cushion, { seam }).raw.panels;
  near(2 * (long.width + short.width) - 8 * seam, 2 * (face.width + face.height - 4 * seam));
  near(long.height - 2 * seam, inch(4));
  near(short.height, long.height);
}

const knit = patch => run(gauge, patch).raw;
const { horizontal, vertical } = knit();
assert.deepEqual([horizontal.low.count, horizontal.high.count, horizontal.best.count], [76, 80, 76]);
assert.deepEqual([vertical.low.count, vertical.high.count, vertical.best.count], [97, 98, 98]);
near(horizontal.best.length, inch(76 / 4.5));
near(vertical.best.length, inch(98 / 6.5));
assert.equal(knit({ repeat: 1 }).horizontal.best.count, 77);
assert.equal(knit({ stitches: 18.5, width: inch(4), repeat: 1 }).horizontal.best.count, 19);
const exact = knit({ stitches: 20, width: inch(16) }).horizontal;
assert.deepEqual(exact.low, exact.high);
assert.equal(exact.best.count, 80);
const narrow = knit({ width: 1, height: 1 });
assert.equal(narrow.horizontal.low, null);
assert.equal(narrow.horizontal.best.count, 4);
assert.equal(narrow.vertical.best.count, 1);
assert.match(run(gauge, { width: 2000 }).warning, /4–200/);
assert.equal(run(gauge).warning, "");
const dense = run(gauge, { swatchWidth: 1, swatchHeight: 1, stitches: 1000, rows: 1000, width: 10000, height: 10000 });
assert(dense.diagram.length < 5000);
assert.doesNotMatch(resultHtml(dense), /NaN|Infinity|undefined/);
console.log("Textile checks passed for fabric layouts, cushion seam lines and knitting gauge.");
