import assert from "node:assert/strict";
import { tools } from "../assets/trade/interiors.js";
import { defaults, solve } from "../assets/trade/shared.js";

const [tile, paper, floor] = tools;
const inch = n => n * 25.4;
function plan(tool, changes = {}, unit = "mm") {
  return solve(tool, { ...defaults(tool), ...changes }, unit);
}
function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `${actual} ≠ ${expected}`);
}
for (const tool of tools) {
  const metric = plan(tool), imperial = plan(tool, {}, "in");
  assert.deepEqual(metric.raw, imperial.raw);
  assert.match(imperial.rows.flat().join(" "), / in/);
  assert.doesNotMatch(metric.diagram + imperial.diagram, /NaN|Infinity|undefined/);
  for (const { id, min, max, type } of tool.fields) {
    for (const invalid of [NaN, Infinity, min - 1, max + 1, "", null]) {
      assert.throws(() => plan(tool, { [id]: invalid }), { field: id });
    }
    if (type === "integer") assert.throws(() => plan(tool, { [id]: min + 0.5 }), { field: id });
    if (type === "money") assert.throws(() => plan(tool, { [id]: 1.234 }), { field: id });
  }
}

const kitchen = plan(tile).raw;
assert.deepEqual([kitchen.total, kitchen.full, kitchen.cut, kitchen.notched, kitchen.narrow], [64, 48, 16, 1, 3]);
assert.deepEqual([kitchen.reserve, kitchen.spare, kitchen.boxes, kitchen.cost], [6, 8, 12, 504]);
assert.deepEqual(kitchen.groups.find(g => g.nx), { first: "R7 C5", w: 597, h: 297, nx: 137, ny: 257, count: 1 });
near(kitchen.netArea, 4180 * 2960 - 1320 * 1120);

// A 3 × 2 field minus the top right tile. A notch cut through an existing
// grout line should leave exactly the same five full tiles.
for (const joint of [0, 3, 25.4 / 8]) {
  const result = plan(tile, {
    width: 3 * 304.8 + 2 * joint, depth: 2 * 304.8 + joint,
    tileWidth: 304.8, tileDepth: 304.8, recessWidth: 304.8, recessDepth: 304.8,
    joint, reserve: 0, pack: 5
  }, "in").raw;
  assert.deepEqual([result.full, result.cut, result.boxes], [5, 0, 1]);
}
// With no joints, summing grouped clipped pieces must reproduce the floor
// area for any translation, including a whole L cut from a single tile.
for (const trimX of [0, 120, 235.5]) {
  for (const trimY of [0, 170.3]) {
    const r = plan(tile, { trimX, trimY, joint: 0 }).raw;
    near(r.groups.reduce((sum, g) => sum + g.count * (g.w * g.h - g.nx * g.ny), 0), r.netArea);
    assert.equal(r.groups.reduce((sum, g) => sum + g.count, 0), r.total);
  }
}
const single = plan(tile, { width: 400, depth: 250, recessWidth: 100, recessDepth: 100 }).raw;
assert.deepEqual([single.total, single.notched, single.covered], [1, 1, 90000]);
assert.throws(() => plan(tile, { recessWidth: 4180 }), /recess/);
assert.throws(() => plan(tile, { width: inch(6.25), recessWidth: inch(6.125), joint: inch(.125) }, "in"), /recess/);
assert.throws(() => plan(tile, { recessDepth: 2960 }), /recess/);
assert.throws(() => plan(tile, { trimX: 597 }), /trim/);
assert.throws(() => plan(tile, { trimY: 300 }), /trim/);
assert.throws(() => plan(tile, { tileWidth: 20, joint: 20 }), /narrower/);
assert.throws(() => plan(tile, { width: 50000, depth: 50000 }), /grid positions/);

const feature = plan(paper).raw;
assert.deepEqual([feature.required, feature.drop, feature.rolls, feature.cost], [10, 2470, 4, 180]);
assert.deepEqual(feature.strips.slice(0, 4).map(s => s.start), [80, 2960, 5840, 400]);
assert.deepEqual([feature.matchLoss, feature.tail], [3420, 12080]);
assert.equal(plan(paper, { repeat: 0, offset: 0 }).raw.rolls, 3);
assert.deepEqual(plan(paper, { offset: 0 }).raw.strips.slice(0, 3).map(s => s.start), [80, 2640, 5200]);
assert.equal(plan(paper, { width: 5200.5, extra: 2 }).raw.total, 13);
// Last drop needs no additional rounding to a full repeat.
assert.equal(plan(paper, { width: 1560, rollLength: 8310 }).raw.rolls, 1);
assert.equal(plan(paper, { width: 1560, rollLength: 8309.99 }).raw.rolls, 2);
for (const offset of [0, 80, 160, 320, 480, 639]) {
  const p = plan(paper, { offset, extra: 4 }).raw;
  let cursor = 0, roll = 0;
  for (const s of p.strips) {
    if (roll !== s.roll) cursor = 0;
    assert.ok(s.start >= cursor && s.end <= 10050);
    assert.equal(s.start - cursor, s.skip);
    assert.equal((s.start - 80) % 640, ((s.id - 1) * offset) % 640);
    assert.equal(s.end - s.start, p.drop);
    cursor = s.end;
    roll = s.roll;
  }
  assert.equal(p.rolls * 10050, p.total * p.drop + p.matchLoss + p.tail);
}
assert.throws(() => plan(paper, { repeat: 0 }), /offset/);
assert.throws(() => plan(paper, { offset: 640 }), /offset/);
assert.throws(() => plan(paper, { rollLength: 2500 }), /complete drop/);
assert.throws(() => plan(paper, { rollLength: 2700 }), /Drop 2/);
assert.throws(() => plan(paper, { width: 100000, rollWidth: 50 }), /500 drops/);

const room = plan(floor).raw;
assert.deepEqual([room.run, room.edge, room.count, room.fresh, room.reused], [4320, 140, 16, 60, 11]);
assert.deepEqual([room.reserve, room.spare, room.boxes, room.cost, room.nearest], [3, 4, 8, 416, 300]);
assert.deepEqual(room.rows[0], { start: 1200, middle: 2, end: 720, source: 0, tail: 477, fresh: 4 });
assert.deepEqual(room.rows[1], { start: 477, middle: 3, end: 243, source: 1, tail: 954, fresh: 4 });
const exact = plan(floor, { roomLength: 3616, roomWidth: 216, reserve: 0, pack: 3 }).raw;
assert.deepEqual([exact.count, exact.fresh, exact.boxes, exact.rows[0].tail], [1, 3, 1, 0]);
const short = plan(floor, { roomLength: 1216, roomWidth: 416 }).raw;
assert.deepEqual([short.count, short.fresh, short.reused, short.nearest], [2, 2, 0, null]);
const exactEnd = plan(floor, { length: inch(49), roomLength: inch(10.25), gap: inch(.125), minEnd: inch(10) }, "in");
near(exactEnd.raw.run, inch(10));

// Verify every pair of adjacent seams directly, independent of the modular
// shortcut. A reused tail must have exactly one source and one destination.
for (const run of [1201, 1600, 2012, 2400, 2667.5, 3600, 4343, 6000, 8714.4]) {
  for (const kerf of [0, 3, 25.4 / 8]) {
    const r = plan(floor, { roomLength: run + 16, kerf }).raw;
    const consumed = new Set();
    let previous = [], closest = Infinity, fresh = 0;
    for (const [i, row] of r.rows.entries()) {
      near(row.start + row.middle * 1200 + row.end, run);
      near(row.tail, Math.max(0, 1200 - row.end - kerf));
      assert.ok(row.start >= 200 && row.end >= 200 && row.start <= 1200 && row.end <= 1200);
      fresh += 2 + row.middle;
      if (row.source) {
        assert.ok(row.source <= i && !consumed.has(row.source));
        near(r.rows[row.source - 1].tail, row.start);
        consumed.add(row.source);
        fresh--;
      }
      const seams = Array.from({ length: row.middle + 1 }, (_, j) => row.start + j * 1200);
      for (const x of seams) for (const y of previous) closest = Math.min(closest, Math.abs(x - y));
      previous = seams;
    }
    assert.deepEqual([fresh, consumed.size], [r.fresh, r.reused]);
    near(r.nearest, closest);
    assert.ok(closest >= 300 - 1e-6);
  }
}
assert.throws(() => plan(floor, { roomWidth: 100, gap: 50 }), /perimeter/);
assert.throws(() => plan(floor, { minEnd: 1201 }), /minimum end/);
assert.throws(() => plan(floor, { minWidth: 141 }), /too narrow/);
assert.throws(() => plan(floor, { stagger: 601 }), /No row pair/);
assert.throws(() => plan(floor, { roomLength: 1300, minEnd: 800 }), /No row pair/);
assert.throws(() => plan(floor, { roomWidth: 50000, width: 30 }), /300 rows/);

console.log("Trade interiors checks passed for tiled L shapes, repeat-matched rolls and staggered plank schedules.");
