// The models describe visible construction principles rather than measured artifacts.
const colors = { seat: "#d9a36c", back: "#b17752", base: "#a17a59" };
const view = { width: 350, height: 320 };

const project = ([x, y, z]) => [175 + (x - y) * 0.9, 246 + (x + y) * 0.27 - z];
export const point = (xyz) => project(xyz).map((value) => +value.toFixed(1)).join(" ");
export const line = (a, b, width = 7) => `<path d="M ${point(a)} L ${point(b)}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`;
export const shape = (points, opacity = 1) => `<polygon points="${points.map(point).join(" ")}" fill="currentColor" fill-opacity="${opacity}" stroke="#392b25" stroke-width="1.5" stroke-linejoin="round"/>`;
export const curve = (start, c1, c2, end, width) => `<path d="M ${point(start)} C ${point(c1)} ${point(c2)} ${point(end)}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round"/>`;
export const joint = (xyz) => `<circle cx="${project(xyz)[0]}" cy="${project(xyz)[1]}" r="5" fill="#fae6bf" stroke="#3b2b25" stroke-width="2"/>`;

function seatGeometry(width, depth, profile) {
  const rim = [[-width, -depth, 82], [width, -depth, 82], [width, depth, 82], [-width, depth, 82]];
  if (profile === "round") {
    const points = Array.from({ length: 24 }, (_, i) => [width * Math.cos(i * Math.PI / 12), depth * Math.sin(i * Math.PI / 12), 82]);
    return shape(points);
  }
  if (profile === "sling") {
    const [a, b, c, e] = rim;
    return `<path d="M ${point(a)} L ${point(b)} Q ${point([width, 0, 66])} ${point(c)} L ${point(e)} Q ${point([-width, 0, 66])} ${point(a)} Z" fill="currentColor" stroke="#392b25" stroke-width="1.5"/>`;
  }
  const front = [rim[2], rim[3], [-width, depth, 73], [width, depth, 73]];
  return shape(front, 0.7) + shape(rim) + (profile === "woven" ? [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].map((i) =>
    `<path d="M ${point([i * width, -depth + 4, 83])} L ${point([i * width, depth - 4, 83])}" stroke="#f5d9a9" stroke-width="1.4"/>`).join("") : "");
}

function backGeometry(w, d, model) {
  if (!model.back) return "";
  const at = (x, z, sweep = 0) => [x, -d - sweep, z];
  const h = model.height;
  const arms = model.arms ? [-1, 1].map((s) => {
    const x = s * w;
    return curve([x, -d, 133], [x, -16, 136], [x, 23, 134], [x, d - 8, 124], 6)
      + curve([x, d - 12, 125], [x, d - 9, 111], [x, d - 5, 93], [x, d - 5, 80], 5);
  }).join("") : "";
  if (model.back === "bent") {
    return curve(at(-w, 83), at(-w * 1.24, h + 4, 14), at(w * 1.24, h + 4, 14), at(w, 83), 7)
      + [-1, 1].map((side) =>
        curve(at(side * w * 0.58, 84), at(-side * w * 0.77, h - 8, 10), at(side * w * 0.97, h - 23, 10), at(side * w * 0.2, h - 33, 10), 4)).join("");
  }
  if (model.back === "gothic") {
    const peak = at(0, h, 12);
    return [-1, 1].map((side) =>
      curve(at(side * w, 84), at(side * w * 1.32, h - 24, 10), at(side * w * 0.43, h - 12, 12), peak, 7)).join("")
      + [-0.53, 0, 0.53].map((offset) => {
        const x = offset * w;
        const crown = h - (offset ? 32 : 10);
        return curve(at(x - 5, 84), at(x - 18, crown - 18, 9), at(x - 6, crown - 9, 10), at(x, crown, 12), 4)
          + curve(at(x + 5, 84), at(x + 18, crown - 18, 9), at(x + 6, crown - 9, 10), at(x, crown, 12), 4);
      }).join("") + arms;
  }
  if (model.back === "fold") {
    return curve(at(-w, 133), at(-w * 0.55, 137), at(-w * 0.42, h, 10), at(0, h, 12), 9)
      + curve(at(0, h, 12), at(w * 0.42, h, 10), at(w * 0.55, 137), at(w, 133), 9);
  }
  const sides = [-1, 1].map((s) => curve(at(s * w, 82), at(s * w, 96), at(s * w * 0.98, h - 21, 9), at(s * w, h, 12), 7)).join("");
  const crest = curve(at(-w, h - 4, 12), at(-w * 0.5, h + 9, 12), at(w * 0.55, h + 9, 12), at(w, h - 4, 12), 9);
  if (model.back === "splatted") {
    const splat = shape([at(-12, 84), at(12, 84), at(15, 120, 7), at(18, h - 8, 12), at(-18, h - 8, 12), at(-15, 120, 7)]);
    return sides + splat + crest + arms;
  }
  if (model.back === "pierced") {
    return sides + crest + line(at(-w, 101, 2), at(w, 101, 2), 6)
      + [-1, 1].map((side) => curve(at(side * w, 103, 6), at(side * w * .48, 131, 10), at(side * w * .49, h - 35, 10), at(side * w, h - 8, 12), 4)).join("");
  }
  const levels = { ladder: [0.44, 0.66, 0.88], slat: [0.37, 0.63, 0.89], crest: [0.50, 0.89], rocker: [0.48, 0.68, 0.87] };
  return sides + levels[model.back].map((fraction) => {
    const z = 85 + (h - 85) * fraction;
    const thick = model.back === "crest" ? 7 : 5;
    return shape([at(-w, z - thick, 8), at(w, z - thick, 8), at(w, z + thick, 11), at(-w, z + thick, 11)]);
  }).join("") + arms;
}

function baseGeometry(w, d, model) {
  if (model.ribs) {
    return [-.72, -.45, -.18, .18, .45, .72].map((fraction, index) => {
      const y = d * fraction;
      const x = index % 2 ? w : -w;
      return curve([x, y, 9], [x * 0.77, y, 47], [-x * 1.12, y, 64], [-x, y, 128], 6);
    }).join("") + line([-w, -d, 129], [-w, d, 129], 9) + line([w, -d, 129], [w, d, 129], 9);
  }
  if (model.base === "cross") {
    return [-1, 1].map((side) => {
      const x = side * (w - 4);
      return line([x, -d, 7], [x, d, 90], 10) + line([x, d, 7], [x, -d, 90], 10) + joint([x, 0, 49]);
    }).join("") + line([-w, -d, 8], [w, -d, 8], 6) + line([-w, d, 8], [w, d, 8], 6);
  }
  if (model.base === "trestle") {
    const panel = (x) => shape([[x, -d + 5, 76], [x, d - 5, 76], [x, d - 2, 9], [x, 13, 9], [x, 0, 25], [x, -13, 9], [x, -d + 2, 9]], 0.9);
    return panel(-w + 8) + line([-w, 0, 47], [w, 0, 47], 13) + panel(w - 8);
  }
  const legs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => {
    const top = [sx * (w - 7), sy * (d - 7), 81];
    const foot = [sx * (w - 5 + model.splay), sy * (d - 5 + model.splay), model.base === "rockers" ? 12 : 6];
    return { top, foot };
  });
  const rails = model.base === "rails" || model.base === "rockers"
    ? line(legs[0].top, legs[2].top, 11) + line(legs[2].top, legs[3].top, 11) + line(legs[3].top, legs[1].top, 11)
    : "";
  const stretchers = model.stretchers ? [-1, 1].map((sx) => line([sx * (w - 2), -d, 29], [sx * (w - 2), d, 29], 5)).join("") + line([-w + 2, 0, 29], [w - 2, 0, 29], 5) : "";
  const rockers = model.base === "rockers" ? [-1, 1].map((sx) =>
    curve([sx * w, -d - 23, 19], [sx * w, -d, 2], [sx * w, d, 1], [sx * w, d + 22, 17], 7)).join("") : "";
  const feet = legs.map(({ top, foot }) => model.swept
    ? curve(top, [top[0], top[1] * 0.89, 52], [foot[0] * 0.8, foot[1] * 0.83, 22], foot, 8)
    : line(top, foot, model.base === "rails" ? 8 : 6)).join("");
  return feet + rails + stretchers + rockers;
}

export function pathArrow(from, to) {
  const [x1, y1] = project(from);
  const [x2, y2] = project(to);
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = [angle - 0.53, angle + 0.53].map((a) => [x2 - 10 * Math.cos(a), y2 - 10 * Math.sin(a)]);
  return `<path d="M ${x1} ${y1} L ${x2} ${y2} M ${head[0].join(" ")} L ${x2} ${y2} L ${head[1].join(" ")}"/>`;
}

function arrows(model) {
  return pathArrow([0, 1, 126], [0, 1, 90])
    + (model.back ? pathArrow([0, -model.depth + 34, model.height - 22], [0, -model.depth - 4, model.height - 22]) : "");
}

export function diagram(model) {
  const { width, depth, seat } = model;
  const group = (id, artwork) => artwork ? `<g class="fa-piece fa-piece-${id}" data-fa-piece="${id}" color="${colors[id]}">${artwork}</g>` : "";
  return `<svg class="fa-drawing" viewBox="0 0 ${view.width} ${view.height}" width="${view.width}" height="${view.height}" aria-hidden="true">
    <ellipse cx="175" cy="249" rx="95" ry="31" fill="none" stroke="#766c5e" stroke-opacity=".45" stroke-dasharray="3 5"/>
    ${group("base", baseGeometry(width, depth, model))}
    ${group("back", backGeometry(width - 6, depth - 5, model))}
    ${group("seat", seatGeometry(width, depth, seat))}
    <g class="fa-arrows" fill="none" stroke="#f9e3a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${arrows(model)}</g>
  </svg>`;
}
