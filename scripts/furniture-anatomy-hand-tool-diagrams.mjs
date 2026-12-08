import { curve, joint, line, pathArrow, point, shape } from "./furniture-anatomy-diagrams.mjs";
import { scene } from "./furniture-anatomy-support-diagrams.mjs";

const outline = (points) => `<polygon points="${points.map(point).join(" ")}" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>`;
const rectangle = (left, right, back, front, z) => [[left, back, z], [right, back, z], [right, front, z], [left, front, z]];

function ellipse(x, y, z, width, depth) {
  return Array.from({ length: 20 }, (_, i) => {
    const angle = i * Math.PI / 10;
    return [x + width * Math.cos(angle), y + depth * Math.sin(angle), z];
  });
}

function adzeLayers(_model, working) {
  const edge = [[-52, -25, 70], [-52, 25, 70]];
  const blade = shape([[29, -15, 92], edge[0], edge[1], [29, 15, 92]]);
  const frame = curve([-95, 0, 170], [-52, 0, 145], [-63, 0, 84], [35, 0, 96], 19);
  const bearing = [-27, -15, -3, 9, 21].map((x) =>
    line([x, -15, 94], [x, 15, 91], 4)).join("");
  return {
    surface: blade + (working ? outline(rectangle(-94, -43, -46, 48, 68)) + line(...edge, 4) : ""),
    frame,
    bearing,
  };
}

function chiselLayers(_model, working) {
  const tip = [[97, -10, 101], [97, 10, 101]];
  const frame = line([-98, 0, 116], [10, 0, 111], 27);
  const blade = shape([[10, -8, 111], [70, -5, 108], tip[0], tip[1], [70, 5, 108], [10, 8, 111]]);
  return {
    surface: blade + (working ? outline(rectangle(97, 132, -40, 42, 100)) + line(...tip, 4) : ""),
    frame,
    bearing: line([12, -13, 110], [12, 13, 110], 5),
  };
}

function sawLayers(_model, working) {
  const edge = [[-38, 0, 92], [106, 0, 97]];
  const blade = shape([[-43, 0, 120], [1, 0, 124], edge[1], edge[0]]);
  return {
    surface: blade + (working ? outline(rectangle(-25, 102, -33, 45, 95)) + line(...edge, 3) : ""),
    frame: curve([-108, 5, 69], [-95, 4, 98], [-72, 1, 103], [-41, 0, 108], 16),
    bearing: line([-44, 0, 96], [-47, 0, 117], 5),
  };
}

function malletLayers({ width, neck, head, grip }, working) {
  const base = ellipse(0, 0, 46, width, width * .8);
  const shoulder = ellipse(0, 0, head - 12, width * .78, width * .6);
  const neckRim = ellipse(0, 0, head + 10, neck * .47, neck * .42);
  const panels = (lower, upper) => lower.map((point, i) => {
    const next = (i + 1) % lower.length;
    return shape([point, lower[next], upper[next], upper[i]], .78);
  }).join("");
  return {
    surface: shape(base) + panels(base, shoulder) + panels(shoulder, neckRim) + shape(neckRim)
      + (working ? outline([[width, -34, 34], [width, 37, 34], [width, 37, 79], [width, -34, 79]]) : ""),
    frame: line([0, 0, head + 9], [0, 0, grip], 18),
    bearing: line([-neck * .36, 9, head + 8], [neck * .36, 9, head + 8], 4),
  };
}

function drillLayers(_model, working) {
  const face = [[-56, -38, 95], [55, -34, 95], [46, 39, 95], [-64, 33, 95]];
  const recesses = shape(ellipse(-27, 12, 96, 13, 12), .28) + shape(ellipse(21, -4, 96, 9, 8), .28);
  return {
    frame: shape([face[2], face[3], [-64, 33, 76], [46, 39, 76]], .8) + shape(face),
    surface: recesses + (working ? outline(ellipse(-27, 12, 96, 16, 15)) : ""),
    bearing: joint([-27, 12, 96]) + (working ? line([-27, 12, 104], [-27, 12, 163], 3) : ""),
  };
}

const views = {
  adze: [adzeLayers, () => pathArrow([-52, 0, 112], [-52, 0, 73])],
  chisel: [chiselLayers, () => pathArrow([37, 0, 127], [90, 0, 116])],
  saw: [sawLayers, () => pathArrow([66, 0, 136], [1, 0, 135])],
  mallet: [malletLayers, ({ width }) => pathArrow([7, 0, 70], [width + 7, 0, 70])],
  drill: [drillLayers, () => pathArrow([-27, 12, 152], [-27, 12, 103])],
};

export function handToolDiagram(model) {
  const [layers, force] = views[model.style];
  return scene(layers(model, false), layers(model, true), force(model));
}
