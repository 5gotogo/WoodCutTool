import { curve, joint, line, pathArrow, point, shape } from "./furniture-anatomy-diagrams.mjs";

const colors = { surface: "#d6ab7b", frame: "#b4855e", bearing: "#e1c79a" };
const sides = [-1, 1];
const floor = 8;
const rectangle = (left, right, back, front, z) => [[left, back, z], [right, back, z], [right, front, z], [left, front, z]];
const slab = (w, d, z) => rectangle(-w, w, -d, d, z);
const upright = (x, back, front, bottom, top) => shape([[x, back, bottom], [x, front, bottom], [x, front, top], [x, back, top]], .8);
const front = (w, y, bottom, top) => shape([[-w, y, bottom], [w, y, bottom], [w, y, top], [-w, y, top]]);
const center = (x, y) => joint([x, y, floor]);

function outline(points) {
  return `<polygon points="${points.map(point).join(" ")}" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>`;
}

function bands(points) {
  return points.map((p, index) => line(p, points[(index + 1) % points.length], 6)).join("");
}

export function scene(rest, alternate, forces) {
  const pieces = (layers) => Object.entries(layers).map(([part, artwork]) =>
    `<g class="fa-piece fa-piece-${part}" data-fa-piece="${part}" color="${colors[part]}">${artwork}</g>`).join("");
  return `<svg class="fa-drawing fa-support-drawing" viewBox="8 4 334 316" width="334" height="316" aria-hidden="true">
    <g class="fa-rest-position">${pieces(rest)}</g>
    <g class="fa-motion-only" data-fa-alternate>${pieces(alternate)}</g>
    <g class="fa-arrows" fill="none" stroke="#f9e3a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${forces}</g>
  </svg>`;
}

function benchLayers({ width: w, depth: d, height: h, stations, style, back = 0, arms = false }, supportView) {
  const xStops = Array.from({ length: stations }, (_, i) => w * .76 * (2 * i / (stations - 1) - 1));
  const yStops = [-d + 5, d - 5];
  const footPairs = xStops.flatMap((x) => yStops.map((y) => [x, y]));
  const deck = slab(w, d, h);
  let surface = supportView ? outline(deck) : shape(deck) + front(w, d, h - 8, h);
  if (back) {
    const y = -d - 2;
    const outlineBack = [[-w, y, h], [w, y, h], [w, y - 8, h + back], [-w, y - 8, h + back]];
    surface += supportView ? outline(outlineBack) : shape(outlineBack, style === "plank" ? .4 : .89);
    if (arms && !supportView) {
      for (const x of [-w + 8, w - 8]) {
        surface += line([x, -d, h + 21], [x, d - 6, h + 21], 6) + line([x, d - 6, h + 21], [x, d - 6, h], 5);
      }
    }
  }
  if (style === "window" && !supportView) {
    for (const x of [-w + 4, w - 4]) {
      surface += curve([x, -d, h], [x, -d + 5, h + 42], [x, d - 5, h + 42], [x, d, h], 8);
    }
  }
  if (style === "settee" && !supportView) {
    for (const x of [-w / 3, w / 3]) surface += line([x, -d - 2, h], [x, -d - 10, h + back], 5);
  }
  let frame = "";
  for (const x of xStops) {
    frame += style === "trestle" || style === "braced"
      ? upright(x, yStops[0], yStops[1], floor, h - 5)
      : yStops.map((y) => (style === "curved" || style === "window")
        ? curve([x, y, h - 6], [x * 1.1, y, h * .7], [x * .83, y, h * .4], [x, y, floor], 7)
        : line([x, y, h - 6], [x, y, floor], 7)).join("");
  }
  if (style === "chest") {
    frame = front(w - 3, d - 3, floor, h - 7) + upright(w - 3, -d, d - 3, floor, h - 7);
    const bearing = supportView ? bands(slab(w - 4, d - 4, floor)) : line([-w + 4, d - 4, floor], [w - 4, d - 4, floor], 5);
    return { frame, surface, bearing };
  }
  if (style === "settle") frame += front(w - 3, -d, 18, h);
  const braces = style === "braced" ? xStops.map((x) => [-1, 1].map((sign) =>
    shape([[x, d - 4, h - 5], [x + sign * 17, d - 4, h - 5], [x, d - 4, h - 24]], .78)).join("")).join("") : "";
  const bearing = supportView
    ? xStops.map((x) => line([x, -d + 2, h + 1], [x, d - 2, h + 1], 8)).join("")
       + footPairs.map(([x, y]) => center(x, y)).join("")
    : yStops.map((y) => line([xStops[0], y, h - 11], [xStops.at(-1), y, h - 11], 9)).join("")
       + (style === "trestle" ? line([xStops[0], 0, 25], [xStops.at(-1), 0, 25], 7) : "");
  return { frame, surface, bearing: bearing + braces };
}

export function benchDiagram(model) {
  const h = model.height;
  return scene(benchLayers(model, false), benchLayers(model, true),
    pathArrow([0, 0, h + 36], [0, 0, h + 4])
    + pathArrow([model.width * .68, model.depth * .4, h + 36], [model.width * .68, model.depth * .4, h + 4]));
}

function shelfLayers({ width: w, depth: d, height: h, levels, style }, section) {
  const mounted = style === "wall";
  const bottom = mounted ? 70 : 25;
  const back = d * -.85;
  const frontEdge = d * .88;
  const cut = section ? Math.max(8, w * .18) : w;
  const posts = style === "open" || style === "gallery";
  let frame = "";
  const shelfHeights = levels === 1 ? [h] : Array.from({ length: levels }, (_, i) => bottom + i * (h - bottom) / (levels - 1));
  if (posts) {
    for (const x of [-w, w]) for (const y of [back, frontEdge]) {
      frame += line([x, y, floor], [x, y, h + 6], 7);
    }
  } else if (mounted) {
    frame += outline([[-w - 7, back - 2, h - 54], [w + 7, back - 2, h - 54], [w + 7, back - 2, h + 8], [-w - 7, back - 2, h + 8]]);
    frame += line([-w * .55, back, h - 45], [-w * .55, back, h], 7) + line([w * .55, back, h - 45], [w * .55, back, h], 7);
  } else if (style === "corner") {
    frame += upright(-w, back, frontEdge, floor, h + 8) + front(w, back, floor, h + 8);
  } else {
    frame += upright(-w, back, frontEdge, floor, h + 9) + front(w, back, floor, h + 9);
    frame += section ? line([w, frontEdge, floor], [w, frontEdge, h + 9], 7) : upright(w, back, frontEdge, floor, h + 9);
  }
  if (!section && (style === "divided" || style === "glazed")) {
    frame += line([0, frontEdge, bottom], [0, frontEdge, h + 7], 5);
    frame += line([-w, frontEdge, bottom], [w, frontEdge, bottom], 6);
  }
  const surfaces = shelfHeights.map((z, index) => {
    const tierW = style === "gallery" ? w - index * 3 : w;
    const left = -tierW, right = Math.min(tierW, cut);
    const deck = style === "corner"
      ? [[left, back, z], [right, back, z], [left, frontEdge, z]]
      : rectangle(left, right, back, frontEdge, z);
    const edge = style === "corner" ? line(deck[2], deck[1], 5) : line(deck[3], deck[2], 5);
    return shape(deck, .87) + edge;
  }).join("");
  const bearing = shelfHeights.map((z, i) => {
    if (mounted) {
      return sides.map((s) => line([s * w * .55, back, z - 27], [s * w * .55, frontEdge - 8, z - 5], section ? 7 : 4) + joint([s * w * .55, back, z - 25])).join("");
    }
    if (style === "corner") return line([-w, back + 3, z - 3], [-w, frontEdge - 5, z - 3], 5);
    const c = i === 0 ? -4 : 0;
    return line([-w, back, z - 4 + c], [w, back, z - 4 + c], section ? 7 : 4)
      + (section ? line([w, back, z - 4], [w, frontEdge, z - 4], 6) : "");
  }).join("");
  return { frame, surface: surfaces, bearing };
}

export function shelfDiagram(model) {
  return scene(shelfLayers(model, false), shelfLayers(model, true),
    pathArrow([0, 3, model.height + 32], [0, 3, model.height + 4])
    + pathArrow([-model.width * .39, model.depth * .28, model.height + 32], [-model.width * .39, model.depth * .28, model.height + 4]));
}

const plateContour = (w, d, bottom, top, arched) => arched
  ? arched === "oval" ? Array.from({ length: 28 }, (_, i) => {
    const angle = i * Math.PI / 14;
    return [w * Math.cos(angle), d, (top + bottom) / 2 + (top - bottom) / 2 * Math.sin(angle)];
  }) : [[-w, d, bottom], [w, d, bottom], [w, d, top - 20], [w * .6, d, top - 6], [0, d, top], [-w * .6, d, top - 6], [-w, d, top - 20]]
  : [[-w, d, bottom], [w, d, bottom], [w, d, top], [-w, d, top]];

function mirrorLayers({ width: w, depth: d, height: h, lower, style, arched }, rear) {
  const standing = style === "cheval" || style === "table" || style === "box";
  const baseHeight = style === "box" ? lower - 12 : 12;
  const rim = plateContour(w, 0, lower, h, arched);
  const glass = plateContour(w - 7, 2, lower + 7, h - 8, arched);
  const angle = rear && style === "cheval" ? .34 : 0;
  const pivot = (h + lower) / 2;
  const sine = Math.sin(angle), cosine = Math.cos(angle);
  const rotate = ([x, y, z]) => [x, y * cosine + (z - pivot) * sine, pivot - y * sine + (z - pivot) * cosine];
  let frame = bands(rim.map(rotate));
  const surface = rear && style !== "cheval" ? outline(glass) : style === "picture" ? "" : `<g color="#aac0c1">${shape(glass.map(rotate), .82)}</g>`;
  let bearing;
  if (standing) {
    const x = w + 7;
    const postHeight = style === "cheval" ? pivot + 18 : h - 9;
    bearing = sides.map((side) => line([side * x, 0, baseHeight], [side * x, 0, postHeight], 6)
      + (style === "box" ? "" : line([side * x, -d, floor], [side * x, d, floor], 9))
      + joint([side * x, 0, pivot])).join("");
    if (style === "box") bearing += shape(slab(w + 11, d, baseHeight)) + front(w + 11, d, floor, baseHeight) + joint([0, d + 2, (floor + baseHeight) / 2]);
  } else {
    const y = -10;
    bearing = line([-w - 8, y, lower - 2], [w + 8, y, lower - 2], 5);
    if (rear) bearing += line([-w + 5, y, h - 24], [w - 5, y, h - 24], 7) + line([-w + 5, y, lower + 15], [w - 5, y, lower + 15], 6);
  }
  if (rear && style !== "cheval") {
    frame += bands(plateContour(w - 6, 0, lower + 6, h - 7, arched));
  }
  return { bearing, surface, frame };
}

export function mirrorDiagram(model) {
  const z = (model.height + model.lower) / 2;
  return scene(mirrorLayers(model, false), mirrorLayers(model, true),
    pathArrow([0, 15, z + 35], [0, 15, z + 6])
    + pathArrow([model.width * .4, 24, z], [model.width * .4, 6, z]));
}

function bookCradle(w, d, h, slope, working) {
  const left = [[-w, -d, h + slope], [w, -d, h + slope], [w, 0, h], [-w, 0, h]];
  const right = [[-w, 0, h], [w, 0, h], [w, d, h + slope], [-w, d, h + slope]];
  const panel = working ? outline : shape;
  const frame = sides.map((s) => shape([[-w, s * d, floor], [w, s * d, floor], [w, 0, h], [-w, 0, h]])).join("");
  return { frame, surface: panel(left) + panel(right), bearing: line([-w, 0, h], [w, 0, h], working ? 10 : 5) };
}

function standLayers({ width: w, depth: d, height, style, slope = 22, tilts = false, heightAdjusts = false, tier = false }, working) {
  if (style === "cradle") return bookCradle(w, d, height, slope, working);
  const h = height + (working && heightAdjusts ? 28 : 0);
  const raise = working && tilts ? slope + 21 : slope;
  const tray = [[-w, -d, h + raise], [w, -d, h + raise], [w, d, h], [-w, d, h]];
  let frame = "";
  let bearing = "";
  const column = style === "column" || style === "eagle";
  if (column) {
    frame = line([0, 0, 18], [0, 0, h - 5], style === "eagle" ? 15 : 10);
    for (const [x, y] of [[w * .9, d + 5], [-w * .9, d + 5], [0, -d - 13]]) {
      frame += curve([0, 0, 26], [x * .53, y * .53, 24], [x * .74, y * .74, floor], [x, y, floor], 8);
    }
    bearing = line([0, 0, h - 12], [0, -d + 4, working ? h + raise - 6 : h - 4], 8);
    if (tier) frame += shape(slab(w * .75, d * .75, height - 45));
  } else if (style === "fold") {
    frame = sides.map((side) => {
      const x = side * w * .68;
      return line([x, -d, floor], [x, d, h], 9) + line([x, d, floor], [x, -d, h + raise - 2], 9)
        + joint([x, 0, (h + floor) / 2]);
    }).join("");
    bearing = line([-w, 0, (h + floor) / 2], [w, 0, (h + floor) / 2], 7);
  } else if (style === "box") {
    frame = front(w - 7, d - 4, floor, 21) + shape(slab(w - 7, d - 4, 21));
    frame += sides.map((s) => line([s * w * .66, -d + 7, 21], [s * w * .66, -d + 7, h + 16], 7)).join("");
    bearing = line([-w + 7, -d + 7, h], [w - 7, -d + 7, h], 7);
  } else if (style === "base") {
    frame = front(w - 6, d - 5, floor, h - 34)
      + upright(w - 6, -d + 5, d - 5, floor, h - 34)
      + shape(slab(w - 6, d - 5, h - 34))
      + line([0, 0, h - 34], [0, 0, h - 5], 12);
    bearing = line([-w * .34, 0, h - 5], [w * .34, 0, h - 5], 8);
  } else {
    frame = sides.map((side) => {
      const x = side * (w - 5);
      return line([x, -d + 5, floor], [x, -d + 5, h - 5], 8)
        + line([x, d - 5, floor], [x, d - 5, h - 5], 8)
        + line([x, -d + 5, 20], [x, d - 5, 20], 5);
    }).join("");
    bearing = line([-w + 5, -d + 5, h - 6], [w - 5, -d + 5, h - 6], 8);
  }
  if (working && !tilts) bearing += joint([-w * .46, d - 2, h + 3]) + joint([w * .46, d - 2, h + 3]);
  const surface = (working && !tilts && !heightAdjusts ? outline(tray) : shape(tray, .86))
    + line(tray[3], tray[2], working ? 9 : 5);
  return { frame, surface, bearing };
}

export function standDiagram(model) {
  return scene(standLayers(model, false), standLayers(model, true),
    pathArrow([0, 4, model.height + 48], [0, 4, model.height + 18])
    + pathArrow([-model.width * .53, model.depth * .43, model.height + 34], [-model.width * .53, model.depth * .43, model.height + 6]));
}
