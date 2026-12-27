import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// Run both the lightweight stair entry point and the shared calculator code.
const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
function calculator(type, script) {
  const result = {};
  let submit;
  const form = {
    elements: {}, dataset: {},
    addEventListener(name, fn) { if (name === "submit") submit = fn; }
  };
  const context = {
    document: {
      getElementById: id => id === type + "-form" ? form : id === type + "-result" ? result : null,
      addEventListener() {}
    },
    localStorage: { getItem() { return null; } },
    format: n => String(Number(n.toFixed(2))),
    t: value => value, getActiveLang: () => "en", translateElement() {},
    stringerCta: () => "", stairPreviewSvg: () => ""
  };
  runInNewContext(script, context);
  return (inputs = {}) => {
    form.elements = Object.fromEntries(Object.entries(inputs).map(([name, value]) => [name, { value }]));
    result.textContent = result.innerHTML = "";
    submit({ preventDefault() {} });
    return result.textContent || result.innerHTML;
  };
}
const shared = name => source("src/calculators/numberValue.js") + "\n" +
  source("src/calculators/" + name + ".js") + "\n" + name + "();";
const tiles = calculator("tile", shared("initTileCalculator"));
const metrics = html => Array.from(html.matchAll(/class="metric"><strong>([^<]+)/g), match => match[1]);
assert.deepEqual(metrics(tiles({ pricePerBox: 42 })), ["132", "9", "120 ft²", "$378"]);
assert.deepEqual(metrics(tiles({ pricePerBox: 42, wastePercent: 13 })), ["136", "10", "120 ft²", "$420"]);
// Two 12-inch tiles and one joint cover 24.125 inches. The wall adds no second joint.
assert.match(tiles({roomLength: 2.02, roomWidth: 1}), /3 tiles by 1/);
assert.match(tiles({roomLength: 2.01, roomWidth: 1}), /2 tiles by 1/);
assert.match(tiles({roomLength: 1, roomWidth: 1}), /about 1 edge tiles/);
assert.equal(metrics(tiles({roomLength: 10, roomWidth: 10, grout: 0}))[0], "110");
for (const script of [shared("initStairs"), source("assets/stair-calculator.js")]) {
  const stairs = calculator("stair", script);
  assert.deepEqual(metrics(stairs()), ["14", "13", "7.71 in", "9.23 in"]);
  const options = stairs({totalRun: 0, targetTread: 11});
  assert.equal(metrics(options)[3], "11 in");
  assert.equal(options.match(/<strong>11 in<\/strong> tread/g)?.length, 3);
  for (const totalRise of [4, 1e15]) assert.match(stairs({totalRise}), /2 to 500 risers/);
}
console.log("Verified the tile and stair guide examples, joint counts, rounding and nearby stair layouts.");
