import assert from "node:assert/strict";
import { defaults, solve } from "../assets/trade/shared.js";
import { tools } from "../assets/trade/woodwork.js";

const [ring, arch] = tools;
function run(tool, edits = {}, unit = "mm") {
  return solve(tool, { ...defaults(tool), ...edits }, unit);
}
function close(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `Expected ${expected}, got ${actual}`);
}

const example = run(ring).raw;
close(example.long, 68.5949932624);
close(example.short, 47.6227042989);
close(example.width, 39.1348239814);
close(example.thickness, 20);
assert.equal(example.strips, 2);
assert.deepEqual(example.batch.map(b => [b.quantity, b.pieces]), [[1, 14], [1, 10]]);
close(example.batch[0].length, 943.70328407);
close(example.batch[1].remainder, 301.98364616);

// Andy Chen's 6 × 4 inch example in AAW, September 2014. The printed 17.307 in
// total disagrees with figure 2's kerf / cos(m) equation. Check the equation
// independently via exact 15° trigonometric identities, before square ends.
const published = run(ring, { outside: 6 * 25.4, bore: 4 * 25.4, turning: 0, kerf: 25.4 / 8, rings: 1 }, "in");
close(published.raw.width / 25.4, 1.068, 0.0005);
close(published.raw.long / 25.4, 1.608, 0.0005);
close(published.raw.short / 25.4, 1.035, 0.0005);
const cos15 = (Math.sqrt(6) + Math.sqrt(2)) / 4;
const sin15 = (Math.sqrt(6) - Math.sqrt(2)) / 4;
close(published.raw.pitch * 12 / 25.4, 6 * (6 * (2 - Math.sqrt(3)) + 4 * sin15) + 1.5 / cos15);
assert.match(published.warning, /zero allowance/i);
assert.match(published.metrics[0][1], / in$/);

// Four 45° trapezoids. With no kerf their four centers span exactly 3 pitches.
const square = { outside: 100, bore: 50 * Math.SQRT2, turning: 0, reserve: 0, kerf: 0, segments: 4, stock: 325 };
const exact = run(ring, square).raw;
close(exact.long, 100);
close(exact.short, 50);
close(exact.width, 25);
close(exact.first, 100);
assert.equal(exact.capacity, 4);
assert.deepEqual(exact.batch, [{ quantity: 2, pieces: 4, length: 325, remainder: 0, sawLoss: 0 }]);
assert.equal(run(ring, { ...square, stock: 324.9999 }).raw.capacity, 3);
assert.equal(run(ring, { ...square, stock: 100 }).raw.capacity, 1);
assert.throws(() => run(ring, { ...square, stock: 99.99 }), /longer strip/);
assert.throws(() => run(ring, { bore: 250 }), /smaller/);
assert.throws(() => run(ring, { bore: 6 }), /opening/);
assert.throws(() => run(ring, { segments: 5.5 }), /whole number/);
assert.throws(() => run(ring, { reserve: -1 }));
assert.throws(() => run(ring, { outside: NaN }));

for (const segments of [4, 5, 7, 12, 27, 96]) {
  const p = run(ring, { segments, rings: 100 }).raw;
  close(Math.hypot(p.long, 256), p.clearanceDiameter);
  close(Math.hypot(p.short, 256 - 2 * p.width), 184);
  close((p.long - p.short) / 2, p.width * Math.tan(p.angle));
  assert.equal(p.batch.reduce((sum, b) => sum + b.quantity * b.pieces, 0), segments * 100);
  for (const b of p.batch) {
    close(b.sawLoss * Math.cos(p.angle), (b.pieces + 1) * 3.2);
    close(b.remainder + b.length, 1000);
    assert.ok(b.remainder >= 0);
    if (b.pieces === p.capacity) assert.ok(b.remainder < p.pitch);
  }
}

const layout = run(arch);
const a = layout.raw;
assert.deepEqual([a.radius, a.outerRadius, a.width, a.height, a.intervals], [750, 825, 1350, 405, 10]);
close(a.outerLength, 1530.0371097);
close(a.innerLength, 1390.942827);
close(a.deviation, 0.88658872);
assert.deepEqual(layout.rows[0], ["End", "75 mm", "15 mm", "15 mm", "60 mm"]);
assert.deepEqual(layout.rows.at(-1), ["Crown", "675 mm", "315 mm", "675 mm", "390 mm"]);
assert.deepEqual(a, run(arch, {}, "in").raw);
assert.equal(run(arch, { stockWidth: 1350, stockHeight: 405 }).raw.fits, true);
assert.match(run(arch, { stockWidth: 1349.999 }).warning, /span/);
assert.match(run(arch, { stockHeight: 404.999 }).warning, /height/);
assert.equal(run(arch, { stockWidth: 405, stockHeight: 1350 }).raw.fits, false);

const semicircle = run(arch, { rise: 600, margin: 0 });
close(semicircle.raw.innerLength, Math.PI * 600);
assert.deepEqual(semicircle.rows[0], ["End", "75 mm", "0 mm", "0 mm", "0 mm"]);
assert.throws(() => run(arch, { rise: 600.01 }), /semicircle/);
assert.throws(() => run(arch, { rise: 0 }));
assert.throws(() => run(arch, { tolerance: 0 }));
assert.throws(() => run(arch, { span: Infinity }));

for (const edits of [
  { span: 10000, rise: 1, band: 1, margin: 0 },
  { span: 10000, rise: 5000, band: 1000, tolerance: 0.05 },
  { span: 50, rise: 25, band: 1, tolerance: 10 },
  { span: 1483.5, rise: 434, band: 12, tolerance: 0.1 }
]) {
  const v = { ...defaults(arch), ...edits };
  const { raw: p, diagram } = run(arch, v);
  assert.doesNotMatch(diagram, /NaN|Infinity/);
  assert.ok(p.stations.length <= 500);
  assert.ok(p.deviation <= v.tolerance);
  if (p.intervals > 2) {
    assert.ok(p.outerRadius * (1 - Math.cos(p.halfAngle / (2 * (p.intervals - 1)))) > v.tolerance);
  }
  const pivotY = v.margin + v.rise - p.radius;
  const radiusAt = ({ x, y }) => Math.hypot(x - p.width / 2, y - pivotY);
  for (const { inner, outer } of p.stations) {
    close(radiusAt(inner), p.radius);
    close(radiusAt(outer), p.outerRadius);
    close(Math.hypot(outer.x - inner.x, outer.y - inner.y), v.band);
  }
  close(p.width - 2 * p.stations[0].inner.x, v.span);
  close(p.stations[0].inner.y, v.margin);
  close(p.stations[0].outer.x, v.margin);
}
console.log("Woodworking calculators passed reference, stock capacity, arch layout and boundary tests.");
