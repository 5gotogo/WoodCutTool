import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { constructionTools } from "./construction-tool-data.mjs";

// Exercise the actual event handler, including default input values and formatting.
const crown = constructionTools.find(tool => tool.type === "crown");
const elements = Object.fromEntries(crown.inputs.map(([, name, initial, step]) => {
  assert(Number.isInteger(initial / step), `${name} default must satisfy step=${step}`);
  return [name, {
    value: String(initial),
    validity: { stepMismatch: false },
    setCustomValidity(message) { this.message = message; }
  }];
}));
const result = { dataset: {}, addEventListener() {} };
const listeners = {};
const form = {
  elements,
  closest: () => ({ dataset: { calculator: "crown" }, querySelector: () => result }),
  querySelector: () => null,
  addEventListener(name, callback) { listeners[name] = callback; }
};
const context = { document: {
  addEventListener(name, callback) { if (name === "DOMContentLoaded") callback(); },
  querySelectorAll: () => [form]
} };
runInNewContext(readFileSync(new URL("../assets/construction-calculators.js", import.meta.url), "utf8"), context);
const solve = context.WoodCutToolEngines.AngleEngine.compoundCrown;
const rendered = () => Array.from(result.innerHTML.matchAll(/<strong>([\d.]+)°<\/strong>/g), match => Number(match[1]));
function change(name, value) {
  elements[name].value = String(value);
  listeners.input({ target: elements[name] });
}
assert.deepEqual(rendered(), [35.26, 30, 90, 45]);

// Kobalt SM1817LW, Crown Molding Chart, p. 35. Each pair is miter then bevel.
// https://pdf.lowes.com/productdocuments/57fb9249-645b-4078-9b8c-3a4dcdc56b9e/63405350.pdf#page=35
for (const [corner, spring, miter, bevel] of [
  [88, 38, 32.52, 34.53], [88, 45, 36.21, 30.57],
  [90, 38, 31.62, 33.86], [90, 45, 35.26, 30],
  [92, 38, 30.73, 33.19], [92, 45, 34.33, 29.42],
  [120, 38, 19.57, 23.20], [120, 45, 22.21, 20.70]
]) {
  change("corner", corner);
  change("spring", spring);
  assert.deepEqual(rendered(), [miter, bevel, corner, spring]);
}
change("face", 5.625);
assert.deepEqual(rendered(), [22.21, 20.7, 120, 45]);
assert.match(result.innerHTML, /5\.625 in/);

for (const spring of [0.01, 38, 45, 52, 89.99]) {
  let previous = { miter: 90, bevel: 90 };
  for (const corner of [0.01, 67, 89.5, 90, 92.25, 135, 179.99]) {
    const angles = solve(corner, spring);
    assert(angles.miter > 0 && angles.miter < previous.miter);
    assert(angles.bevel > 0 && angles.bevel < previous.bevel);
    previous = angles;
  }
}
for (const invalid of [null, undefined, NaN, Infinity, -1, 0, "", "45"]) {
  assert.equal(solve(invalid, 45).field, "corner");
  assert.equal(solve(90, invalid).field, "spring");
}
for (const [name, bad, good] of [
  ["corner", ["", 0, -2, 180, 270, "NaN"], 90],
  ["spring", ["", 0, -2, 90, 100, "Infinity"], 45],
  ["face", ["", 0, -2, "bad"], 4.25]
]) {
  for (const value of bad) {
    change(name, value);
    assert(elements[name].message);
    assert.match(result.innerHTML, /class="notice"/);
    assert.doesNotMatch(result.innerHTML, /metric-grid|NaN|Infinity/);
  }
  elements[name].validity.stepMismatch = true;
  change(name, good);
  assert.match(result.innerHTML, /decimal places/);
  elements[name].validity.stepMismatch = false;
  change(name, good);
  assert.equal(elements[name].message, "");
  assert.equal(rendered().length, 4);
}
console.log("Verified flat crown angles against eight chart entries, boundary values and live form validation.");
