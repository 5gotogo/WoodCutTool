import { curve, joint, line, pathArrow, point, shape } from "./furniture-anatomy-diagrams.mjs";

const sides = [-1, 1];
const floor = 8;
const slab = (w, d, z) => [[-w, -d, z], [w, -d, z], [w, d, z], [-w, d, z]];
const panel = (x1, x2, y, bottom, top) => shape([[x1, y, bottom], [x2, y, bottom], [x2, y, top], [x1, y, top]]);
const sidePanel = (x, y1, y2, bottom, top) => shape([[x, y1, bottom], [x, y2, bottom], [x, y2, top], [x, y1, top]], .83);
const coloring = { body: "#b6855e", opening: "#d09d6c", support: "#b89575", surface: "#d5aa79", deck: "#e6c49a", frame: "#b1835d" };

function pieces(layers) {
  return Object.entries(layers).map(([id, markup]) =>
    `<g class="fa-piece fa-piece-${id}" data-fa-piece="${id}" color="${coloring[id]}">${markup}</g>`).join("");
}

function drawing(model, assembled, alternate, forces) {
  return `<svg class="fa-drawing fa-room-drawing" viewBox="12 5 326 314" width="326" height="314" aria-hidden="true">
    <ellipse cx="175" cy="250" rx="${Math.max(90, Math.min(model.width + model.depth + 10, 132))}" ry="28" fill="none" stroke="#a39479" stroke-opacity=".65" stroke-dasharray="3 5"/>
    <g class="fa-rest-position">${pieces(assembled)}</g>
    <g class="fa-motion-only" data-fa-alternate>${pieces(alternate)}</g>
    <g class="fa-arrows" fill="none" stroke="#f9e3a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${forces}</g>
  </svg>`;
}

function feet(w, d, z, style = "") {
  return sides.flatMap((s) => sides.map((t) => {
    const x = s * (w - 5);
    const y = t * (d - 4);
    const top = [x, y, z];
    const foot = [x, y, floor];
    return style === "curve"
      ? curve(top, [x * 1.13, y, z * .74], [x * .85, y, z * .42], foot, 7)
      : line(top, foot, z < 22 ? 10 : 7);
  })).join("");
}

function cabinetLayers({ width: w, depth: d, height: h, lower, style }, open) {
  const isChest = style === "chest";
  const deck = lower;
  let body = panel(-w, w, -d, deck, h)
    + sidePanel(-w, -d, d, deck, h) + sidePanel(w, -d, d, deck, h)
    + shape(slab(w, d, deck));
  if (!isChest) {
    body += shape(slab(w + 3, d + 2, h));
    if (open) {
      const interior = ["tiered", "livery", "ebony", "curiosity"].includes(style) ? [.30, .60] : [.44];
      for (const fraction of interior) {
        const z = deck + fraction * (h - deck);
        body += shape(slab(w - 4, d - 3, z), .76);
      }
      if (style === "ebony" || style === "curiosity") {
        for (const side of sides) {
          body += sidePanel(side * w * .37, -d + 2, d - 4, deck, h - 7);
          const x1 = side < 0 ? -w + 7 : w * .4;
          const x2 = side < 0 ? -w * .4 : w - 7;
          for (const fraction of [.18, .40, .63]) {
            const z = deck + (h - deck) * fraction;
            body += panel(x1, x2, d - 5, z - 7, z + 5) + joint([(x1 + x2) / 2, d - 4, z]);
          }
        }
      }
    }
  }

  let opening;
  if (isChest) {
    const reach = 2 * d;
    const edgeY = open ? -d - reach * .22 : d;
    const edgeZ = open ? h + reach * .97 : h;
    opening = shape([[-w - 2, -d, h], [w + 2, -d, h], [w + 2, edgeY, edgeZ], [-w - 2, edgeY, edgeZ]])
      + joint([0, -d, h]);
    body += panel(-w, w, d, deck, h);
    for (const s of [-.66, 0, .66]) body += panel(w * s - w * .23, w * s + w * .23, d + 1, deck + 8, h - 9);
  } else if (style === "livery") {
    const pivot = -w * .43, edge = w * .43;
    const outX = open ? pivot + (edge - pivot) * .37 : edge;
    const outY = open ? d + (edge - pivot) * .93 : d;
    opening = shape([[pivot, d, deck + 5], [outX, outY, deck + 5], [outX, outY, h - 7], [pivot, d, h - 7]])
      + joint([outX - 4, outY, (deck + h) / 2]);
    body += panel(-w, pivot, d, deck, h - 6) + panel(edge, w, d, deck, h - 6);
  } else {
    const base = style === "tiered" ? deck + 26 : deck + 3;
    if (style === "tiered") body += panel(-w, w, d, deck, base - 1);
    opening = sides.map((s) => {
      const pivot = s * (w - 1);
      const leafWidth = w - 3;
      const inner = open ? pivot - s * leafWidth * .33 : s * 2;
      const out = open ? d + leafWidth * .94 : d;
      const bottom = base, top = h - 5;
      const face = shape([[pivot, d, bottom], [inner, out, bottom], [inner, out, top], [pivot, d, top]]);
      const rx = pivot + (inner - pivot) * .73;
      const ry = d + (out - d) * .73;
      return face + line([pivot, d + 1, bottom + 7], [inner, out + 1, bottom + 7], 1.4) + joint([rx, ry + 1, (bottom + top) / 2]);
    }).join("");
  }

  let support = feet(w, d, deck);
  support += panel(-w, w, d - 2, deck - 7, deck + 1);
  if (style === "livery") support += shape(slab(w - 3, d - 3, 25));
  if (deck > 32) {
    support += line([-w + 5, 0, 21], [w - 5, 0, 21], 7)
      + sides.map((s) => line([s * (w - 5), -d + 4, 21], [s * (w - 5), d - 4, 21], 6)).join("");
  }
  return { support, body, opening };
}

export function cabinetDiagram(model) {
  return drawing(model, cabinetLayers(model, false), cabinetLayers(model, true),
    pathArrow([0, 3, model.height + 34], [0, 3, model.height + 4])
    + pathArrow([model.width + 26, 3, model.height - 24], [model.width + 4, 3, model.height - 24]));
}

function bedLayers({ width: w, depth: d, height: h, style, foundation }, exposed) {
  const head = style === "bier" || style === "embalm" ? 0 : style === "tester" ? 63 : style === "day" ? 46 : 55;
  const foot = style === "tester" || style === "day" || style === "couch" ? 20 : 32;
  let frame = feet(w, d, h, style === "day" || style === "sleigh" ? "curve" : "");
  frame += sides.map((s) => sidePanel(s * w, -d, d, h - 12, h)).join("")
    + panel(-w, w, d, h - 12, h);
  if (head) {
    if (style === "couch") {
      frame += panel(-w, w, -d, h, h + 22) + sidePanel(-w, -d, d, h, h + 28) + panel(-w, w, d, h, h + 22);
    }
    else if (style === "day") {
      frame += sides.map((s) => line([s * w, -d, h], [s * w, -d - 17, h + head], 5)).join("")
        + line([-w, -d - 17, h + head], [w, -d - 17, h + head], 7)
        + [-.6, -.2, .2, .6].map((s) => line([s * w, -d, h + 3], [s * w, -d - 17, h + head], 4)).join("")
        + sides.map((s) => line([s * w, 0, floor], [s * w, 0, h - 7], 6)).join("");
    } else if (style === "sleigh") {
      frame += shape([[-w, -d, h], [w, -d, h], [w, -d - 13, h + head], [-w, -d - 13, h + head]])
        + shape([[-w, d, h], [w, d, h], [w, d + 12, h + foot], [-w, d + 12, h + foot]]);
    } else {
      frame += panel(-w, w, -d, h - 4, h + head);
      if (style === "cradle" || style === "poster") frame += panel(-w, w, d, h, h + foot);
    }
  }
  if (style === "cradle") {
    frame += sides.map((s) => sidePanel(s * w, -d, d, h - 7, h + 18)).join("");
    frame += sides.map((s) => curve([-w - 24, s * (d - 6), 21], [-w * .72, s * (d - 6), 1], [w * .72, s * (d - 6), 1], [w + 24, s * (d - 6), 21], 8)).join("");
  }
  if (style === "poster") {
    frame += sides.map((s) => line([s * w, -d, h], [s * w, -d, h + head + 40], 6)).join("")
      + line([-w, -d, h + head + 40], [w, -d, h + head + 40], 11);
  }
  if (style === "dais") {
    frame += panel(-w - 15, w + 15, d + 13, floor, h - 27)
      + sidePanel(w + 15, -d - 13, d + 13, floor, h - 27);
  }
  let deck = "";
  if (foundation === "board") {
    deck = shape(slab(w - 4, d - 4, h - 1)) + line([0, -d + 5, h], [0, d - 5, h], 1.5);
  } else if (foundation !== "missing") {
    const tracks = Array.from({ length: 8 }, (_, i) => (i - 3.5) * (d - 8) / 4);
    deck = tracks.map((y) => line([-w + 3, y, h - 1], [w - 3, y, h - 1], foundation === "slat" ? 9 : 2.8)).join("");
    if (foundation === "woven") {
      deck += [-.8, -.53, -.27, 0, .27, .53, .8].map((i) => line([i * w, -d + 4, h], [i * w, d - 4, h], 2.4)).join("");
    }
  }
  if (!deck) deck = `<polygon points="${slab(w - 5, d - 5, h).map(point).join(" ")}" fill="none" stroke="currentColor" stroke-dasharray="5 5"/>`;

  if (style === "dais") {
    const z = h - 26;
    deck += sides.map((s) => shape([[s * w, -d - 13, z], [s * (w + 15), -d - 13, z], [s * (w + 15), d + 13, z], [s * w, d + 13, z]])).join("")
      + shape([[-w, d, z], [w, d, z], [w, d + 13, z], [-w, d + 13, z]]);
  }
  let surface = exposed
    ? `<polygon points="${slab(w - 2, d - 2, h + 4).map(point).join(" ")}" fill="none" stroke="currentColor" stroke-dasharray="4 6"/>`
    : shape(slab(w - 2, d - 4, h + 5), foundation === "missing" ? .48 : .92);
  if (style === "tester") {
    const canopy = slab(w + 7, d + 7, h + 125);
    surface += `<polygon points="${canopy.map(point).join(" ")}" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-dasharray="4 5"/>`;
  }
  return { frame, deck, surface };
}

export function bedDiagram(model) {
  const x = model.width * .52;
  return drawing(model, bedLayers(model, false), bedLayers(model, true),
    pathArrow([0, 13, model.height + 39], [0, 13, model.height + 6])
    + pathArrow([x, -model.depth * .48, model.height + 38], [x, -model.depth * .48, model.height + 6]));
}

function deskLayers({ width: w, depth: d, height: h, lower, style }, open) {
  const desk = ["slant", "fall", "drop", "cylinder"].includes(style);
  const plane = desk ? h - (style === "fall" ? 62 : 49) : h - 9;
  let body = panel(-w, w, -d, lower, h) + sidePanel(-w, -d, d, lower, plane) + sidePanel(w, -d, d, lower, plane);
  const angledTop = style === "slant" || style === "cylinder";
  const topFront = angledTop ? -10 : d;
  if (desk) {
    body += sides.map((side) => {
      const x = side * w;
      return shape([[x, -d, plane], [x, d, plane], [x, topFront, h - 4], [x, -d, h]], .83);
    }).join("");
  }
  body += shape([[-w - 2, -d - 1, h], [w + 2, -d - 1, h], [w + 2, topFront, h], [-w - 2, topFront, h]]);
  let opening = "";
  const support = feet(w, d, lower, lower > 26 ? "curve" : "") + panel(-w, w, d - 1, lower - 6, lower);

  if (desk) {
    const reach = style === "fall" ? 57 : 43;
    const topY = style === "slant" ? -10 : d;
    if (style === "cylinder") {
      const y = open ? -d + 5 : d;
      const z = open ? h - 14 : plane + 2;
      const left = [-w, y, z];
      const right = [w, y, z];
      opening = `<path d="M ${point(left)} Q ${point([-w, y - 3, h - 3])} ${point([-w, -d, h])} L ${point([w, -d, h])} Q ${point([w, y - 3, h - 3])} ${point(right)} Z" fill="currentColor" stroke="#392b25" stroke-width="1.5"/>`;
      opening += shape([[-w + 2, d - 8, plane], [w - 2, d - 8, plane], [w - 2, open ? d + 24 : d, plane], [-w + 2, open ? d + 24 : d, plane]]);
    } else {
      const outerY = open ? d + reach : topY;
      const outerZ = open ? plane : h - 4;
      opening = shape([[-w, d, plane], [w, d, plane], [w, outerY, outerZ], [-w, outerY, outerZ]]) + joint([0, outerY + 1, outerZ]);
    }
    if (open) {
      body += shape(slab(w - 5, d - 3, plane));
      body += panel(-w + 7, w - 7, -d + 5, plane + 3, plane + 23) + [-.45, .45].map((s) => line([s * w, -d + 6, plane + 3], [s * w, -d + 6, plane + 24], 4)).join("");
      if (style === "slant") {
        opening += sides.map((s) => line([s * (w - 11), d - 5, plane - 4], [s * (w - 11), d + 30, plane - 4], 5)).join("");
      }
    }
  }

  const rows = style === "writing" || style === "drop" ? 1 : style === "high" ? 5 : 3;
  const height = (plane - lower - 4) / rows;
  const columns = style === "japan" ? [[-w + 4, -2], [2, w - 4]] : [[-w + 4, w - 4]];
  if (style === "japan") body += panel(-2, 2, d, lower, plane);
  for (let row = 0; row < rows; row++) {
    const z = lower + (row + 1) * height;
    const bottom = z - height + 3;
    body += panel(-w, w, d - 1, bottom - 3, bottom - 1);
    for (const [i, [left, right]] of columns.entries()) {
      const slides = open && !desk && row === rows - 1 && i === 0;
      const travel = slides ? 38 : 0;
      const front = d + travel;
      if (slides) {
        const back = -d + 10 + travel;
        opening += shape([[left, back, bottom], [right, back, bottom], [right, front, bottom], [left, front, bottom]], .74)
          + sidePanel(left, back, front, bottom, z - 3) + sidePanel(right, back, front, bottom, z - 3);
      }
      opening += panel(left, right, front, bottom, z - 2) + joint([(left + right) / 2, front + 1, z - height / 2]);
    }
    if (style === "high" && row === 1) body += panel(-w - 2, w + 2, d + 1, z - 1, z + 4);
  }
  return { support, body, opening };
}

export function deskDiagram(model) {
  return drawing(model, deskLayers(model, false), deskLayers(model, true),
    pathArrow([0, 0, model.height + 33], [0, 0, model.height + 4])
    + pathArrow([model.width * .62, model.depth - 9, model.height + 34], [model.width * .62, model.depth - 9, model.height + 4]));
}
