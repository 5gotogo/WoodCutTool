import { curve, joint, line, pathArrow, point, shape } from "./furniture-anatomy-diagrams.mjs";

const colors = { base: "#b38b63", frame: "#e0bd8b", top: "#d89058" };
const sides = [-1, 1];
const movable = new Set(["gateleg", "pembroke", "tripod", "traveling", "card"]);
const band = (x1, x2, y, z, depth) => shape([[x1, y, z], [x2, y, z], [x2, y, z - depth], [x1, y, z - depth]]);
const group = (id, markup) => `<g class="fa-piece fa-piece-${id}" data-fa-piece="${id}" color="${colors[id]}">${markup}</g>`;

function surface(w, d, h, thickness = 7) {
  return shape([[-w, -d, h], [w, -d, h], [w, d, h], [-w, d, h]])
    + shape([[w, -d, h], [w, -d, h - thickness], [w, d, h - thickness], [w, d, h]], .76)
    + band(-w, w, d, h, thickness);
}

function fourLegs(style, w, d, h) {
  const bowed = style === "console" || style === "traveling";
  return sides.flatMap((y) => sides.map((x) => {
    const top = [x * w, y * d, h - 9];
    const foot = [x * (w - (style === "console" ? 9 : 0)), y * d, 8];
    return bowed
      ? curve(top, [x * (w + 12), y * d, h * .68], [x * (w - 32), y * d, 27], foot, style === "console" ? 10 : 7)
      : line(top, foot, style === "joined" ? 9 : 7);
  })).join("");
}

function fourCorner(model, alternate) {
  const { width: w, depth: d, height: h, style } = model;
  const lx = w - (style === "painting" ? 21 : 9);
  const ly = d - 6;
  let top = style === "console" ? `<g color="#bab29b">${surface(w, d, h, 10)}</g>` : surface(w, d, h);
  let base = fourLegs(style, lx, ly, h);
  let frame = sides.map((s) => line([s * lx, -ly, h - 13], [s * lx, ly, h - 13], 12)).join("");
  const front = (depth, height = h - 7) => band(-lx, lx, ly, height, depth);
  if (style === "painting") {
    frame += sides.map((s) => shape([[s * lx, ly, h - 7], [s * (lx - 22), ly, h - 7], [s * (lx - 14), ly, h - 13], [s * lx, ly, h - 27]])).join("");
    base += sides.map((s) => [44, 56].map((z) => line([s * lx, -ly, z], [s * lx, ly, z], 4)).join("")).join("");
  } else if (style === "small") {
    frame += front(8, h - 46) + front(8) + band(0, lx, ly, h - 13, 31);
    for (const z of [h - 21, h - 30, h - 39]) frame += line([5, ly + 1, z], [lx - 4, ly + 1, z], 1.4);
  } else if (style === "joined") {
    frame += front(23) + band(-lx + 6, lx - 6, ly + 1, h - 12, 13);
    frame += joint([-lx + 18, ly + 2, h - 19]) + joint([lx - 18, ly + 2, h - 19]);
    base += sides.map((s) => line([s * lx, -ly, 26], [s * lx, ly, 26], 6)).join("") + line([-lx, 0, 26], [lx, 0, 26], 7);
  } else if (style === "console") {
    frame += front(22) + sides.map((s) =>
      curve([s * lx, ly + 1, h - 20], [s * lx * .82, ly + 2, h - 48], [s * lx * .57, ly + 2, h - 40], [0, ly + 1, h - 32], 6)).join("");
    base += sides.map((s) =>
      curve([-lx + 12, s * ly, 15], [-24, s * ly, 40], [24, s * ly, 40], [lx - 12, s * ly, 15], 6)).join("");
  } else {
    frame += front(15);
  }

  if (style === "gateleg" || style === "pembroke") {
    for (const side of sides) {
      const edge = side * d;
      const reach = 35;
      const outerY = alternate ? edge + side * 2 : edge + side * reach;
      const outerZ = alternate ? h - reach : h;
      const hinge = side * ly;
      top += shape([[-w, edge, h], [w, edge, h], [w * .78, outerY, outerZ], [-w * .78, outerY, outerZ]], .94);
      const pivotX = side * lx * .66;
      const armLength = d - ly + reach - 6;
      const endX = alternate ? pivotX - side * armLength : pivotX;
      const endY = alternate ? hinge : hinge + side * armLength;
      frame += line([pivotX, hinge, h - 12], [endX, endY, h - 12], 7) + joint([pivotX, hinge, h - 13]);
      if (style === "gateleg") {
        base += line([endX, endY, h - 12], [endX, endY, 8], 7)
          + line([pivotX, hinge, 22], [endX, endY, 22], 5);
      }
    }
  }

  if (style === "traveling") {
    for (const side of sides) {
      const edge = side * d;
      const reach = alternate ? 35 : 0;
      if (alternate) {
        top += shape([[-w, edge, h], [w, edge, h], [w, edge + side * reach, h], [-w, edge + side * reach, h]], .83);
      }
      frame += `<g color="#acbcc2">${sides.map((x) => line([x * lx * .67, 0, h - 13], [x * lx * .67, side * (d + reach - 4), h - 13], 4)).join("")}</g>`;
    }
  }
  return { top, frame, base };
}

function trestle({ width: w, depth: d, height: h }) {
  const supports = [-w * .77, 0, w * .77];
  const base = supports.map((x) => line([x, 0, 12], [x, 0, h - 8], 10)
    + line([x, -d, 10], [x, d, 10], 11)
    + line([x, -d + 3, h - 9], [x, d - 3, h - 9], 9)).join("");
  const frame = line([-w * .93, 0, 44], [w * .93, 0, 44], 13) + supports.map((x) => joint([x, 1, 44])).join("");
  return { top: surface(w, d, h), frame, base };
}

function tripod({ width: w, depth: d, height: h }, tipped) {
  const rotation = tipped ? 1.22 : 0;
  const ring = (radius, z) => Array.from({ length: 36 }, (_, i) => {
    const angle = i * Math.PI / 18;
    const y = d * Math.sin(angle) * radius;
    return [w * Math.cos(angle) * radius, y * Math.cos(rotation) - z * Math.sin(rotation), h + y * Math.sin(rotation) + z * Math.cos(rotation)];
  });
  const rail = ring(.98, 7);
  const top = shape(ring(1, 0)) + `<polyline points="${[...rail, rail[0]].map(point).join(" ")}" fill="none" stroke="currentColor" stroke-width="4"/>`;
  const frame = line([-11, 0, h - 9], [11, 0, h - 9], 13) + joint([0, 0, h - 4]);
  const base = line([0, 0, 22], [0, 0, h - 14], 12) + [0, 1, 2].map((i) => {
    const angle = Math.PI / 2 + i * 2 * Math.PI / 3;
    const x = 44 * Math.cos(angle);
    const y = 39 * Math.sin(angle);
    return curve([0, 0, 31], [x * .48, y * .48, 31], [x * .85, y * .85, 22], [x, y, 9], 8);
  }).join("");
  return { top, frame, base };
}

function card({ width: w, depth: d, height: h }, open) {
  const points = [[-w, 0, h], [w, 0, h], [0, d, h]];
  const top = shape(points) + (open ? shape([points[0], points[1], [0, -d, h]], .77) : "");
  const heel = open ? -d + 5 : d - 5;
  const heads = [[-w + 8, 2], [w - 8, 2], [0, heel]];
  const base = heads.map(([x, y]) => curve([x, y, h - 10], [x * 1.16, y * 1.12, h - 30], [x * .86, y * .86, 34], [x * .95, y, 8], 7)).join("");
  const frame = band(-w + 8, w - 8, 0, h - 7, 12)
    + line([0, 2, h - 16], [0, heel, h - 16], 9) + joint([0, 0, h - 2]);
  return { top, frame, base };
}

function layers(model, alternate = false) {
  let drawing;
  if (model.style === "trestle") drawing = trestle(model);
  else if (model.style === "tripod") drawing = tripod(model, alternate);
  else if (model.style === "card") drawing = card(model, alternate);
  else drawing = fourCorner(model, alternate);
  return group("base", drawing.base) + group("frame", drawing.frame) + group("top", drawing.top);
}

export function tableDiagram(model) {
  const { width: w, depth: d, height: h, style } = model;
  const configurable = movable.has(style);
  const edgeX = w * (style === "card" ? .46 : .64);
  const edgeY = style === "gateleg" || style === "pembroke" ? d + 23 : d * .36;
  const forces = pathArrow([0, 2, h + 38], [0, 2, h + 4])
    + pathArrow([edgeX, edgeY, h + 38], [edgeX, edgeY, h + 4]);
  const bearing = style === "console"
    ? sides.map((s) => joint([s * w * .77, d, h - 8])).join("")
    : pathArrow([0, 0, h + 4], [0, -d * .8, h + 4]) + pathArrow([0, 0, h + 4], [0, d * .8, h + 4]);
  return `<svg class="fa-drawing fa-table-drawing" viewBox="22 34 306 281" width="306" height="281" aria-hidden="true">
    <ellipse cx="175" cy="250" rx="${Math.min(w + 31, 130)}" ry="26" fill="none" stroke="#a39479" stroke-opacity=".65" stroke-dasharray="3 5"/>
    <g${configurable ? ' class="fa-rest-position"' : ""}>${layers(model)}</g>
    ${configurable ? `<g class="fa-motion-only" data-fa-alternate>${layers(model, true)}</g>` : `<g class="fa-motion-only" fill="none" stroke="#a9e2d6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${bearing}</g>`}
    <g class="fa-arrows" fill="none" stroke="#f9e3a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${forces}</g>
  </svg>`;
}
