import assert from "node:assert/strict";
import { boardError, defaultTarget, fromInches, planTabletop, sampleBoards, toInches } from "../assets/tabletop-build-core.js";

const boards = sampleBoards();
const { blank, stock, shortest, margin, roomToTrim } = planTabletop(defaultTarget, boards);
assert.deepEqual(blank, { width: 31, length: 62 });
assert.deepEqual(stock, { width: 31.25, length: 62.5 });
assert.deepEqual(shortest.map((board) => board.label), ["Board 3"]);
assert.deepEqual(margin, { width: 0.25, length: 0.5 });
assert.deepEqual(roomToTrim, { width: 1.25, length: 2.5 });
assert.deepEqual(planTabletop(defaultTarget, []), { blank });

const narrow = planTabletop(defaultTarget, [{ label: "Wide board", width: 30.5, length: 60 }]);
assert.deepEqual(narrow.margin, { width: -0.5, length: -2 });
assert.deepEqual(narrow.roomToTrim, { width: 0.5, length: 0 });
const short = planTabletop(defaultTarget, [{ label: "Test board", width: 31, length: 59.5 }]);
assert.deepEqual(short.margin, { width: 0, length: -2.5 });
assert.deepEqual(short.roomToTrim, { width: 1, length: -0.5 });
const tied = planTabletop(defaultTarget, [{ ...boards[0], length: 62.5 }, ...boards.slice(1)]);
assert.deepEqual(tied.shortest.map((board) => board.label), ["Board 1", "Board 3"]);

assert.ok(planTabletop({ ...defaultTarget, width: 0 }, boards).error);
assert.ok(planTabletop({ ...defaultTarget, length: NaN }, boards).error);
assert.ok(planTabletop({ ...defaultTarget, widthAllowance: -1 }, boards).error);
assert.ok(planTabletop({ ...defaultTarget, lengthAllowance: null }, boards).error);
assert.ok(planTabletop(defaultTarget, [{ ...boards[0], length: Infinity }]).error);
assert.ok(boardError({ ...boards[0], label: "" }));
assert.ok(boardError({ ...boards[0], label: "   " }));
assert.ok(boardError({ ...boards[0], width: -1 }));
assert.equal(boardError(boards[0]), "");

const roundTripBoards = boards.map((board) => ({
  ...board,
  width: toInches(fromInches(board.width, "cm"), "cm"),
  length: toInches(fromInches(board.length, "cm"), "cm"),
}));
assert.deepEqual(planTabletop({ width: 31.25, length: 62.5, widthAllowance: 0, lengthAllowance: 0 }, roundTripBoards).margin, { width: 0, length: 0 });
assert.equal(fromInches(boards[0].width, "in"), boards[0].width);
assert.equal(toInches(25.4, "cm"), 10);

const narrowWidth = 0.000001;
const narrowBoard = { label: "Thin strip", width: toInches(narrowWidth, "cm"), length: 63 };
assert.equal(planTabletop({ ...defaultTarget, width: narrowBoard.width, widthAllowance: 0 }, [narrowBoard]).margin.width, 0);
const nearlyExact = planTabletop(defaultTarget, [{ label: "Slightly too narrow", width: 31 - 0.000000001, length: 62 }]);
assert.ok(nearlyExact.margin.width < 0);

console.log("Tabletop blank dimensions, trim margins, board limits and unit conversions passed.");
