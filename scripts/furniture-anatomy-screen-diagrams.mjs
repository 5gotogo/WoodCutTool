import { joint, line, pathArrow, shape } from "./furniture-anatomy-diagrams.mjs";
import {
  defaultFoldAngle, describeFootprint, projectPlan, screenFootprint,
} from "../assets/furniture-anatomy-screen-core.js";

const palettes = {
  lacquer: "#9d6046", paper: "#d6b464", fabric: "#a6bcc7",
  stand: "#946445", pole: "#c5a078", fire: "#d0ab70", lattice: "#c7a178",
};

function panelsAndJoints(model, points) {
  const parts = [];
  const joints = [];
  const base = [];
  const { height, lower, style } = model;
  for (let i = 0; i < model.panels; i++) {
    const [left, right] = [points[i], points[i + 1]];
    const top = height - (style === "fabric" && (i === 0 || i === model.panels - 1) ? 10 : 0);
    const l = (z) => [...left, z];
    const r = (z) => [...right, z];
    if (style === "lattice") {
      parts.push(line(l(lower), r(lower), 5), line(l(top), r(top), 5));
      for (let col = 1; col < 36; col++) {
        const x = left[0] + (right[0] - left[0]) * col / 36;
        parts.push(line([x, 0, lower], [x, 0, top], col % 12 === 0 ? 4 : 1.5));
      }
      for (let row = 1; row < 8; row++) {
        const z = lower + (top - lower) * row / 8;
        parts.push(line(l(z), r(z), row % 3 === 0 ? 2.5 : 1.4));
      }
      joints.push(line(l(lower), l(top), 6), line(r(lower), r(top), 6));
      base.push(line(l(lower - 6), r(lower - 6), 7));
    } else {
      parts.push(shape([l(lower), r(lower), r(top), l(top)]));
      const inset = .08;
      const at = (ratio, z) => [left[0] + (right[0] - left[0]) * ratio, left[1] + (right[1] - left[1]) * ratio, z];
      const gap = style === "paper" ? 4 : 8;
      if (right[0] - left[0] > 16) {
        parts.push(shape([at(inset, lower + gap), at(1 - inset, lower + gap), at(1 - inset, top - gap), at(inset, top - gap)], .56));
      }
      if (i < model.panels - 1) {
        const hingeTop = Math.min(height - 24, top - 18);
        for (const z of [lower + 17, hingeTop]) joints.push(line(r(z - 3), r(z + 3), 3.5));
      }
      if (model.panels > 1) base.push(line(l(8), l(lower), 4), line(r(8), r(lower), 4), line(l(8), r(8), 2.7));
    }
  }
  return { panels: parts.join(""), joints: joints.join(""), base: base.join("") };
}

function freestandingSupport(model, feet) {
  const { width, lower, height, style } = model;
  const stem = style === "pole";
  const base = feet.map(([a, b]) => line([...a, 9], [...b, 9], 7)).join("");
  if (stem) {
    return { base: base + joint([0, 0, 11]), joints: line([0, 0, 11], [0, 0, height + 12], 6) + joint([0, 0, lower - 3]) };
  }
  const edge = style === "fire" ? width / 2 : width * .43;
  const sideStiles = [-edge, edge].map((x) => line([x, 0, 12], [x, 0, style === "fire" ? height + 4 : lower], 6)).join("");
  return { base, joints: sideStiles + line([-edge, 0, lower - 3], [edge, 0, lower - 3], 8) };
}

function plan(model) {
  const normalized = { ...model, width: model.panels > 1 ? 224 : model.width };
  const footprint = screenFootprint(normalized, defaultFoldAngle);
  return `<figure class="fa-motion-only fa-screen-plan" data-fa-screen-plan data-width="${normalized.width}" data-panels="${model.panels}" data-base-depth="${model.baseDepth}" data-style="${model.style}">
    <svg class="fa-drawing" viewBox="0 36 350 152" width="350" height="152" aria-hidden="true">
      <path d="M34 112H316" stroke="#a68f6e" opacity=".5" stroke-dasharray="4 6"/>
      ${footprint.feet.map((foot) => `<polyline points="${projectPlan(foot)}" stroke="#b3c9cf" stroke-width="7" stroke-linecap="round"/>`).join("")}
      <polyline data-fa-plan-line points="${projectPlan(footprint.points)}" fill="none" stroke="#f4c082" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <figcaption data-fa-plan-caption>${describeFootprint(model, footprint)}</figcaption>
  </figure>`;
}

export function screenDiagram(model) {
  const footprint = screenFootprint(model, defaultFoldAngle);
  const parts = panelsAndJoints(model, footprint.points);
  if (footprint.feet.length) Object.assign(parts, freestandingSupport(model, footprint.feet));
  const group = (id, color) => `<g data-fa-piece="${id}" class="fa-piece fa-piece-${id}" color="${color}">${parts[id]}</g>`;
  const ground = model.style === "lattice" ? "" : '<ellipse cx="175" cy="244" rx="118" ry="31" fill="none" stroke="#ad987d" stroke-opacity=".51" stroke-dasharray="4 5"/>';
  const forces = pathArrow([0, 0, model.height + 26], [0, 0, model.height + 1])
    + pathArrow([model.width * .24, 31, model.height * .68], [model.width * .24, 3, model.height * .68]);
  return `<svg class="fa-drawing fa-screen-elevation" viewBox="12 14 326 294" width="326" height="294" aria-hidden="true">
    ${ground}
    ${group("base", "#b19c83")}
    ${group("panels", palettes[model.style])}
    ${group("joints", "#f2d8b2")}
    <g class="fa-arrows" fill="none" stroke="#f9e3a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${forces}</g>
  </svg>
  ${plan(model)}`;
}
