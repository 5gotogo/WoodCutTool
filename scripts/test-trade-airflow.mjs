import assert from "node:assert/strict";
import { tools } from "../assets/trade/airflow.js";
import { defaults, solve, csv } from "../assets/trade/shared.js";
import { resultHtml } from "../assets/trade/result.js";

const [duct] = tools;
const run = (patch = {}, unit = "mm") => solve(duct, { ...defaults(duct), ...patch }, unit);
const near = (a, b) => assert(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), `${a} ≠ ${b}`);
const sample = run(), inches = run({}, "in");
assert.deepEqual(sample.raw, inches.raw);
near(sample.raw.area / 25.4 ** 2, 88.615384615385);
near(sample.raw.diameter, 269.800866);
near(sample.raw.height, 187.56923077);
near(sample.raw.roundSpeed, 733.385977767);
near(sample.raw.rectSpeed, 600);
assert.equal(inches.metrics[0][1], "10.6221 in");
assert.equal(inches.metrics[1][1], "7.3846 in");
assert.deepEqual(inches.rows.map(row => row.at(-1)), ["733.39 fpm", "600 fpm"]);
assert.match(csv(inches), /12 in × 8 in/);
assert.match(csv(inches), /pressure losses/);

// PNNL's airflow measurement table gives 255 fpm for 50 CFM in a 6-inch duct.
near(Math.round(run({ cfm: 50, checkDiameter: 152.4 }).raw.roundSpeed), 255);
const square = run({ cfm: 600, fpm: 600, checkHeight: 304.8 }).raw;
near(square.height, 304.8);
near(square.rectSpeed, 600);
near(run({ width: 609.6 }).raw.height, sample.raw.height / 2);
near(run({ checkDiameter: 508 }).raw.roundSpeed, sample.raw.roundSpeed / 4);
near(run({ checkHeight: 406.4 }).raw.rectSpeed, 300);

for (const patch of [{}, { cfm: 347.5, fpm: 563.25, width: 500 }, { cfm: 1, fpm: 100, width: 10 }, { cfm: 100000, fpm: 10000, width: 10000 }]) {
  const result = run(patch);
  const { diameter, width, height, area } = result.raw;
  near(Math.PI * diameter ** 2 / 4, area);
  near(width * height, area);
  const check = run({ ...patch, checkDiameter: diameter, checkHeight: height });
  near(check.raw.roundSpeed, patch.fpm ?? 650);
  near(check.raw.rectSpeed, patch.fpm ?? 650);
  assert.doesNotMatch(resultHtml(result), /NaN|Infinity|undefined/);
  const radius = Number(result.diagram.match(/ r="([^"]+)"/)[1]);
  const [, w, h] = result.diagram.match(/width="([^"]+)" height="([^"]+)"/);
  near(Math.PI * radius ** 2, Number(w) * Number(h));
  near(Number(w) / Number(h), width / height);
}
for (const patch of [{ cfm: 1, fpm: 10000, width: 10000 }, { cfm: 100000, fpm: 1, width: 10 }]) {
  assert.doesNotMatch(resultHtml(run(patch)), /NaN|Infinity|undefined/);
}
for (const { id, max } of duct.fields) {
  for (const n of [0, -1, NaN, Infinity, "", null, max + 1]) assert.throws(() => run({ [id]: n }), { field: id });
}
console.log("Duct area, equal-area sizes, example velocities and unit checks passed.");
