import { curve, joint, line, pathArrow, point, shape } from "./furniture-anatomy-diagrams.mjs";
import { scene } from "./furniture-anatomy-support-diagrams.mjs";

const pair = [-1, 1];
const slab = (w, d, z, offset = 0) => [[-w, -d + offset, z], [w, -d + offset, z], [w, d + offset, z], [-w, d + offset, z]];
const sheet = (left, right, y, bottom, top) => [[left, y, bottom], [right, y, bottom], [right, y, top], [left, y, top]];
const side = (x, d, lo, hi) => [[x, -d, lo], [x, d, lo], [x, d, hi], [x, -d, hi]];
const outline = (points) => `<polygon points="${points.map(point).join(" ")}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>`;
const ring = (w, d, z, steps = 24) => Array.from({ length: steps }, (_, i) => {
  const a = i * 2 * Math.PI / steps;
  return [w * Math.cos(a), d * Math.sin(a), z];
});
const edges = (pts, width) => pts.map((pt, i) => line(pt, pts[(i + 1) % pts.length], width)).join("");
const rows = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const verticalLoad = (z, x = 0, y = 0) => pathArrow([x, y, z + 32], [x, y, z + 3]);

function objectDraw(layers, load = ({ height }) => verticalLoad(height)) {
  return (model) => scene(layers(model, false), layers(model, true), load(model));
}

function boxShell(w, d, h) {
  return shape(slab(w, d, 18)) + shape(sheet(-w, w, -d, 18, h), .8)
    + shape(side(-w, d, 18, h), .81) + shape(side(w, d, 18, h), .79)
    + shape(sheet(-w, w, d, 18, h), .71);
}

function boxLayers({ width: w, depth: d, height: h, style, form }, open) {
  const lift = style === "lift";
  const faceted = form === "faceted";
  const lid = slab(w + 3, d + 3, h);
  const frontEdge = open ? -d + 8 : d + 3;
  const frontZ = h + (open ? lift ? 37 : d * 1.85 : 0);
  const profile = lift
    ? faceted ? ring(w + 3, d + 3, frontZ, 10) : slab(w + 3, d + 3, frontZ)
    : [lid[0], lid[1], [w + 3, frontEdge, frontZ], [-w - 3, frontEdge, frontZ]];
  const surface = shape(profile, .9) + edges(profile, 3);
  let frame = boxShell(w, d, h - 2);
  if (faceted) {
    const base = ring(w, d, 18, 10);
    const rim = ring(w, d, h - 2, 10);
    frame = shape(base) + rows(10, (i) => {
      const j = (i + 1) % 10;
      return shape([base[i], base[j], rim[j], rim[i]], .77);
    });
  }
  let bearing = faceted ? edges(ring(w - 3, d - 3, h - 3, 10), 3) : line([-w, d + 2, 24], [w, d + 2, 24], 4);
  if (lift && !faceted) bearing += edges(slab(w - 3, d - 3, h - 3), 3);
  if (!lift) bearing += pair.map((s) => joint([s * w * .57, -d, h])).join("");
  return { frame, surface, bearing };
}
export const boxDiagram = objectDraw(boxLayers);

function vesselLayers({ width: w, depth: d, height: h, style }, cut) {
  const ratio = style === "beaker" ? .82 : .71;
  const facet = style === "faceted";
  const step = facet ? 10 : 24;
  const top = ring(w, d, h, step);
  const base = ring(w * ratio, d * ratio, 17, step);
  let frame = "", surface = "", bearing = "";
  for (let i = 0; i < step; i++) {
    const j = (i + 1) % step;
    if (!cut || i >= step / 2) {
      frame += shape([base[i], base[j], top[j], top[i]], .82);
      if (style === "staved") frame += line(base[i], top[i], 1.2);
      surface += line(top[i], top[j], 3);
    }
    bearing += line(base[i], base[j], 2);
  }
  if (style === "handled") {
    frame += curve([w, 0, h - 7], [w + 31, 0, h - 2], [w + 29, 0, h - 38], [w * .77, 0, 29], 6);
  }
  if (cut) surface += outline(top) + line(top[0], base[0], 4) + line(top[step / 2], base[step / 2], 4);
  else surface += edges(ring(w * .91, d * .91, h - 3, step), 1.6);
  if (style === "lidded") {
    if (!cut) surface += shape(ring(w * .87, d * .88, h + 9)) + line([0, 0, h + 8], [0, 0, h + 24], 7);
    bearing += pair.map((x) => pair.map((y) => line([x * w * .75, y * d * .72, 8], [x * w * .75, y * d * .72, h - 22], 6)).join("")).join("");
  }
  if (style === "staved") {
    if (!cut) surface += shape(ring(w * .97, d * .97, h + 4));
    bearing += edges(ring(w * .9, d * .9, h * .68, step), 4);
  }
  return { frame, surface, bearing };
}
export const vesselDiagram = objectDraw(vesselLayers);

function doorLayers({ width: w, height: h, style, leaves = 2 }, open) {
  const fragment = style === "fragment";
  const frame = fragment ? outline(sheet(-w - 6, w + 6, -2, 15, h + 7)) : line([-w - 6, -2, 15], [-w - 6, -2, h + 7], 8)
    + line([w + 6, -2, 15], [w + 6, -2, h + 7], 8) + line([-w - 6, -2, h + 7], [w + 6, -2, h + 7], 8);
  let surface = "", bearing = "";
  const hinges = leaves === 1 ? [-1] : pair;
  for (const s of hinges) {
    const edge = s * w;
    const run = leaves === 1 ? w * 2 : w - 2;
    const yaw = open && !fragment ? 32 * Math.PI / 180 : 0;
    const go = (ratio, z) => [edge - s * run * ratio * Math.cos(yaw), 1 + run * ratio * Math.sin(yaw), z];
    const corners = [go(0, 15), go(1, 15), go(1, h), go(0, h)];
    surface += open && fragment ? outline(corners) : shape(corners, .87);
    const fields = fragment ? 2 : 3;
    surface += rows(fields, (i) => {
      const z = 26 + i * (h - 39) / fields;
      return outline([go(.13, z), go(.86, z), go(.86, z + (h - 46) / fields), go(.13, z + (h - 46) / fields)]);
    });
    bearing += fragment ? line(go(.08, 26), go(.96, 26), 4) : [40, h - 27].map((z) => joint(go(0, z))).join("");
  }
  return { frame, surface, bearing };
}
export const doorDiagram = objectDraw(doorLayers, ({ height }) => pathArrow([0, 30, height * .64], [0, 4, height * .64]));

function timberLayers({ width: w, depth: d, height: h, style }, reveal) {
  let surface, frame, bearing;
  if (style === "column") {
    const base = slab(w, d, 16);
    frame = edges(base, 7) + edges(slab(w, d, h - 4), 7)
      + pair.map((s) => line([s * w * .67, 0, 18], [s * w * .60, 0, h - 6], 8)).join("");
    const shaft = sheet(-w * .7, w * .7, 2, 21, h - 5);
    surface = reveal ? outline(shaft) : shape(shaft);
    bearing = line([-w, 1, h], [w, 1, h], 8) + line([-w, 1, 16], [w, 1, 16], 6);
  } else if (style === "ceiling") {
    frame = edges(slab(w, d, h), 7);
    bearing = [-.68, 0, .68].map((x) => line([x * w, -d, h - 5], [x * w, d, h - 5], 8)).join("");
    surface = reveal ? outline(slab(w, d, h + 5)) : shape(slab(w, d, h + 5))
      + [-.43, .43].map((y) => line([-w, y * d, h + 6], [w, y * d, h + 6], 2.5)).join("");
  } else if (style === "lintel") {
    frame = pair.map((s) => line([s * w * .77, 1, 24], [s * w * .77, 1, h - 14], 9)).join("");
    const beam = sheet(-w, w, d, h - 18, h + 4);
    surface = reveal ? outline(beam) : shape(beam) + shape(slab(w, d, h + 4), .85);
    bearing = pair.map((s) => joint([s * w * .77, 1, h - 14])).join("");
  } else {
    const seat = [[-w, -d, h], [w, -d, h], [w, d, h], [-w, d, h]];
    const bracket = [[w, -d, 38], [w, -d, h], [w, d, h], [w, -d + 15, h * .63]];
    surface = reveal ? outline(seat) + outline(bracket) : shape(seat) + shape(bracket);
    frame = line([0, -d, 29], [0, -d, h + 11], 10);
    bearing = line([0, -d, 59], [0, d - 7, h - 5], reveal ? 8 : 5) + joint([0, -d, 59]);
  }
  return { frame, surface, bearing };
}
export const timberDiagram = objectDraw(timberLayers);

function stringLayers({ width: w, depth: d, height: h, style, count = 4 }, trace) {
  const bottom = 27;
  const shoulder = h * .57;
  let soundbox = [[-w * .41, d, bottom], [-w, d, bottom + 28], [-w * .66, d, shoulder], [-w * .25, d, shoulder + 10],
    [w * .25, d, shoulder + 10], [w * .66, d, shoulder], [w, d, bottom + 28], [w * .41, d, bottom]];
  if (style === "spike") soundbox = sheet(-w * .64, w * .64, d, bottom, h * .46);
  if (style === "extended") soundbox = [[0, d, bottom], [-w * .56, d, bottom + 27], [-w * .68, d, shoulder], [0, d, shoulder + 13], [w * .68, d, shoulder], [w * .56, d, bottom + 27]];
  if (style === "guitar") soundbox = [[-w * .65, d, bottom], [-w, d, bottom + 20], [-w * .55, d, bottom + 43], [-w * .73, d, shoulder], [0, d, shoulder + 12],
    [w * .73, d, shoulder], [w * .55, d, bottom + 43], [w, d, bottom + 20], [w * .65, d, bottom]];
  if (style === "harp") {
    const brace = [[-w, d, bottom], [w, d, bottom + 16], [w, d, h - 14], [-w, d, h * .63]];
    const board = [[-w, d, bottom], [w, d, bottom + 16], [w * .81, d, bottom + 31], [-w * .91, d, bottom + 15]];
    const frame = edges(brace, 10);
    const surface = trace ? outline(board) : shape(board);
    const bearing = rows(count, (i) => {
      const t = (i + 1) / (count + 1);
      const x = -w + 2 * w * t;
      return line([x, d + 2, bottom + 10 + 16 * t], [x, d + 2, h * .65 + t * (h * .35 - 12)], trace ? 2.8 : 1.5);
    });
    return { frame, surface, bearing };
  }
  const lyre = style === "lyre";
  const face = soundbox;
  const neck = lyre
    ? pair.map((s) => line([s * w * .29, d, shoulder], [s * w * .70, d, h - 10], 8)).join("") + line([-w * .75, d, h - 12], [w * .75, d, h - 12], 7)
    : line([0, d, shoulder - 5], [0, d, h - 3], style === "spike" ? 6 : 15);
  const frame = outline(face) + neck;
  const surface = trace ? outline(face) : shape(face, style === "spike" ? .75 : .94);
  const anchor = bottom + 17;
  const bridge = bottom + 30;
  const gap = Math.min(11, w * .21);
  const bearing = rows(count, (i) => {
    const x = gap * (2 * i / (count - 1) - 1);
    return line([x, d + 2, anchor], [x * (lyre ? 1.9 : .55), d + 2, h - 13], trace ? 2.1 : 1.25);
  }) + line([-gap - 4, d + 2, bridge], [gap + 4, d + 2, bridge], trace ? 5 : 3);
  return { frame, surface, bearing };
}
export const stringDiagram = objectDraw(stringLayers, ({ depth, height }) => pathArrow([24, depth + 16, height * .55], [3, depth + 1, height * .55]));

function soundLayers({ width: w, depth: d, height: h, style, profile, count = 6 }, trace) {
  if (style === "pipe" || style === "recorder") {
    const a = [-w, 0, 74], b = [w, 0, h];
    const shell = [a, [-w * .32, 0, (74 + h) / 2 - 10], b, [w * .18, 0, (74 + h) / 2 + 15]];
    const frame = profile === "bulged" ? outline(shell) : line(a, b, style === "recorder" ? 18 : 12);
    const surface = trace ? line(a, b, 5) : profile === "bulged" ? shape(shell) : line(a, b, style === "recorder" ? 12 : 7);
    const bearing = rows(count, (i) => {
      const scale = .18 + i * .64 / count;
      return joint([-w + scale * 2 * w, 3, 75 + scale * (h - 74)]);
    }) + (trace ? pathArrow([w * .9, -6, h + 4], [-w * .75, -6, 80]) : "");
    return { frame, surface, bearing };
  }
  if (style === "bars") {
    const z = h - 30;
    const frame = pair.map((s) => line([-w, s * d * .63, 25], [w, s * d * .63, 25], 9)).join("");
    let surface = "", bearing = "";
    for (let i = 0; i < count; i++) {
      const x = -w + i * 2 * w / (count - 1);
      const y = d * (1 - .61 * i / count);
      surface += line([x, -y, h], [x, y, h], trace ? 4 : 11);
      bearing += line([x, 0, z], [x, 0, 31], 4);
    }
    return { frame, surface, bearing };
  }
  if (style === "slit") {
    const top = slab(w, d, h);
    const frame = shape(sheet(-w, w, d, 25, h)) + shape(side(w, d, 25, h), .86);
    const surface = trace ? outline(top) + line([-w * .91, -d * .68, h], [-w * .91, d * .71, h], 6) : shape(top);
    const bearing = line([-w * .7, 0, h + 2], [w * .7, 0, h + 2], 4)
      + (trace ? line([0, -d * .73, h + 2], [0, d * .73, h + 2], 4) : "");
    return { frame, surface, bearing };
  }
  const top = ring(w, d, h);
  const base = ring(w * .73, d * .73, 22);
  const frame = rows(top.length, (i) => {
    const j = (i + 1) % top.length;
    return !trace || i > top.length / 2 ? shape([base[i], base[j], top[j], top[i]], .81) : "";
  });
  const surface = trace ? outline(top) : shape(top, .83);
  const bearing = edges(top, 4) + (trace ? edges(base, 3) : "");
  return { frame, surface, bearing };
}
export const soundDiagram = objectDraw(soundLayers, ({ height, style }) => verticalLoad(style === "pipe" || style === "recorder" ? (74 + height) / 2 : height));

function textileLayers({ width: w, depth: d, height: h, style }, trace) {
  const z = 48;
  if (style === "spindle") {
    const axis = line([-w, 0, z], [w, 0, h], 5);
    const section = [[-w * .17, -d, h * .75], [w * .16, -d, h * .73], [w * .25, d, h * .65], [-w * .27, d, h * .63]];
    const frame = axis;
    const surface = trace ? outline(section) : shape(section, .87);
    const bearing = trace ? curve([w * .8, 0, h - 8], [w * .10, -d * 2, h], [-w * .47, d * 2, h * .58], [-w * .45, d, z], 3.5)
      : joint([0, 0, h * .68]);
    return { frame, surface, bearing };
  }
  const leaf = style === "shuttle"
    ? [[-w, 0, h], [-w * .67, -d, h], [w * .67, -d, h], [w, 0, h], [w * .67, d, h], [-w * .67, d, h]]
    : slab(w, d, h);
  const frame = style === "shuttle" ? outline(leaf) : shape(sheet(-w, w, d, h - 13, h - 2)) + edges(leaf, 4);
  let surface = trace ? outline(leaf) : shape(leaf, .90);
  if (style === "loom") surface += curve([-w, d, h], [-w * .21, d, h + 16], [w * .78, d, h - 5], [w, d, h + 26], 8);
  if (style === "shuttle") surface += edges(slab(w * .22, d * .39, h + 2), 4);
  if (style === "block") surface += rows(6, (i) => line([-w * .8, d * (i - 2.5) / 3.5, h + 2], [w * .8, d * (i - 2.5) / 3.5, h + 2], 2));
  const bearing = trace ? pathArrow([-w * .85, 0, h + 4], [w * .88, 0, h + 4]) : line([-w * .33, 0, h], [w * .33, 0, h], 7);
  return { frame, surface, bearing };
}
export const textileDiagram = objectDraw(textileLayers);

function clockLayers({ width: w, depth: d, height: h, style }, reveal) {
  const tall = style === "tall";
  const caseOnly = style === "case";
  const bottom = tall ? 17 : h * .42;
  const head = caseOnly ? h : h * .81;
  const skirt = tall ? w * .8 : w;
  const frame = shape(sheet(-skirt, skirt, -d, bottom, h)) + shape(side(skirt, d, bottom, h))
    + edges(slab(w, d, bottom - 5), 6);
  const face = style === "banjo" || tall
    ? [[-w, d + 1, bottom], [w, d + 1, bottom], [w, d + 1, bottom + 22], [w * .38, d + 1, bottom + 34],
       [w * .38, d + 1, head - 25], [w, d + 1, head - 17], [w, d + 1, h], [-w, d + 1, h], [-w, d + 1, head - 17],
       [-w * .38, d + 1, head - 25], [-w * .38, d + 1, bottom + 34], [-w, d + 1, bottom + 22]]
    : sheet(-w, w, d + 1, bottom, h);
  const surface = reveal ? outline(face) : shape(face, .91);
  const dial = Array.from({ length: 28 }, (_, i) => {
    const alpha = i * Math.PI / 14;
    return [w * .58 * Math.cos(alpha), d + 3, head + w * .53 * Math.sin(alpha)];
  });
  let bearing = caseOnly ? edges(slab(w * .92, d, bottom - 1), 4)
    : edges(dial, 2.6) + line([0, d + 3, head], [w * .37, d + 3, head + 5], 3) + line([0, d + 3, head], [0, d + 3, head + w * .39], 3);
  if (style === "bracket") bearing += shape([[w * .66, -d, bottom - 25], [w * .66, -d, bottom - 2], [w * .66, d, bottom - 2]], .9);
  if (reveal && !caseOnly) {
    if (tall || style === "banjo") {
      bearing += line([0, d + 3, head - w * .52], [0, d + 3, bottom + 35], 3.5) + joint([0, d + 3, bottom + 33]);
    }
    bearing += shape(sheet(-w * .45, w * .45, d + 1, head - w * .64, head - w * .31), .83);
  }
  return { frame, surface, bearing };
}
export const clockDiagram = objectDraw(clockLayers);

function gameLayers({ width: w, depth: d, height: h, style }, reveal) {
  const senet = style === "senet";
  const frame = boxShell(w, d, h - 4);
  const closedFace = slab(w, d, h);
  const offset = style === "fold" && reveal ? 11 : 0;
  const surface = reveal ? outline(closedFace) + line([-w, offset, h + 1], [w, offset, h + 1], 5) : shape(closedFace);
  const counts = senet ? [10, 3] : [8, 8];
  let bearing;
  if (style === "points") {
    bearing = rows(12, (i) => {
      const x = -w + (i + .5) * w / 6;
      const extent = w / 13;
      return pair.map((s) => shape([[x - extent, s * d, h + 1], [x + extent, s * d, h + 1], [x, s * d * .12, h + 1]], reveal ? .73 : .38)).join("");
    });
  } else {
    bearing = rows(counts[0] + 1, (i) => {
      const x = (2 * i / counts[0] - 1) * w;
      return line([x, -d, h + 1], [x, d, h + 1], 1.35);
    }) + rows(counts[1] + 1, (i) => {
      const y = (2 * i / counts[1] - 1) * d;
      return line([-w, y, h + 1], [w, y, h + 1], 1.35);
    });
  }
  if (reveal && (senet || style === "fold")) bearing += line([-w * .86, 0, 21], [w * .87, 0, 21], 5);
  return { frame, surface, bearing };
}
export const gameDiagram = objectDraw(gameLayers);

function boatLayers({ width: w, depth: d, height: h, style, rise }, section) {
  const top = [[-w, 0, h + rise], [-w * .72, -d, h], [w * .70, -d, h], [w, 0, h + rise * .75], [w * .70, d, h], [-w * .72, d, h]];
  const base = top.map(([x, y]) => [x * .79, y * .4, 18]);
  let frame = "";
  for (let i = 0; i < top.length; i++) {
    const j = (i + 1) % top.length;
    if (!section || i < 3) frame += shape([base[i], base[j], top[j], top[i]], .86);
  }
  const surface = section ? outline(top) : shape(top, style === "deck" ? .88 : .47);
  let bearing = line([-w * .78, 0, 19], [w * .78, 0, 19], 5);
  if (style === "oars") bearing += line([-w * .46, -d, h], [w * .18, d + 28, h + 29], 5);
  if (style === "canoe" || style === "paddles") bearing += [-.51, .34].map((s) => line([s * w, -d + 4, h], [s * w, d - 4, h], 7)).join("");
  if (style === "deck") bearing += shape(sheet(-w * .28, w * .22, 0, h, h + 28), .85);
  if (style === "prow") bearing += line([-w * .68, 0, h - 5], [-w, 0, h + 44], 8);
  if (section) bearing += line([0, -d, h], [0, 0, 20], 5) + line([0, 0, 20], [0, d, h], 5);
  return { frame, surface, bearing };
}
export const boatDiagram = objectDraw(boatLayers);
