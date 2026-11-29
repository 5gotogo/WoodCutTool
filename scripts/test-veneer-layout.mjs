import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateLayout, formatLength, layoutCsv, maxLeaves, sampleProject } from "../assets/veneer-layout-core.js";

const sample = sampleProject();
const layout = calculateLayout(sample);
assert.equal(layout.fits, true);
assert.equal(layout.totalWidth, 620);
assert.equal(layout.commonLength, 925);
assert.deepEqual(layout.margins.map(({ available }) => available), [11, 9, 10, 15]);
assert.deepEqual(layout.leaves.map(({ face, seam, visibleWidth }) => [face, seam, visibleWidth]), [
  ["Reference face", 140, 140], ["Flip", 300, 160], ["Reference face", 460, 160], ["Flip", null, 140],
]);

const narrow = sampleProject();
narrow.leaves[2].width -= 3;
const seamFit = calculateLayout(narrow);
assert.equal(seamFit.fits, false);
assert.equal(seamFit.margins[1].surplus, -2);
narrow.seam = 0;
const centered = calculateLayout(narrow);
assert.equal(centered.fits, true);
assert.deepEqual(centered.margins.slice(0, 2).map(({ available }) => available), [8.5, 8.5]);
assert.equal(centered.leaves[1].seam, 302.5);

const short = sampleProject();
short.leaves[3].length = 914;
assert.equal(calculateLayout(short).margins[3].surplus, -6);
short.leaves[3].length = 920;
assert.equal(calculateLayout(short).fits, true);
const overhang = calculateLayout({ ...sample, seam: 1, match: "slip" });
assert.equal(overhang.margins[0].available, -149);
assert.equal(overhang.leaves[3].visibleWidth, 0);
assert.ok(overhang.leaves.every(({ face }) => face === "Reference face"));

for (const invalid of [
  { width: null }, { length: 0 }, { sideTrim: -1 }, { endTrim: Infinity }, { seam: 4 }, { leaves: [] },
  { leaves: [...sample.leaves, { label: "blank", width: null, length: 10 }] },
  { leaves: [...sample.leaves, { label: " w01 ", width: 10, length: 10 }] },
  { leaves: Array(maxLeaves + 1).fill(sample.leaves[0]) },
]) assert.ok(calculateLayout({ ...sample, ...invalid }).error);
assert.equal(formatLength(25.4, "in"), "1");

const escaped = sampleProject();
escaped.leaves[0].label = ' =SUM(1,2) "test"';
assert.ok(layoutCsv(escaped, calculateLayout(escaped)).includes('"\' =SUM(1,2) ""test"""'));
assert.ok(layoutCsv({ ...narrow, seam: 2 }, seamFit).includes('"shortfall"'));
const sampleCsv = readFileSync(new URL("../veneer-layout/sample-layout.csv", import.meta.url), "utf8");
assert.equal(sampleCsv, layoutCsv(sample, layout).replaceAll("\r\n", "\n"));
console.log("Veneer layout geometry, matching, validation, and CSV checks passed.");
