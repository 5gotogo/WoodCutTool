export const maxLeaves = 24;
export const dimensions = ["width", "length", "sideTrim", "endTrim"];
export const storageKey = "woodcuttool.veneer-layout.v1";

export function sampleProject() {
  return {
    unit: "mm", width: 600, length: 900, sideTrim: 8, endTrim: 10,
    match: "book", seam: 2,
    leaves: [
      { label: "W01", width: 151, length: 930 },
      { label: "W02", width: 160, length: 927 },
      { label: "W03", width: 160, length: 932 },
      { label: "W04", width: 149, length: 925 },
    ],
  };
}

export function isDraft(project) {
  const isMeasurement = (value) => value === null || Number.isFinite(value);
  return project && ["mm", "in"].includes(project.unit)
    && dimensions.every((key) => isMeasurement(project[key]))
    && ["book", "slip"].includes(project.match)
    && Array.isArray(project.leaves) && project.leaves.length <= maxLeaves
    && Number.isInteger(project.seam) && project.seam >= 0
    && project.seam <= Math.max(0, project.leaves.length - 1)
    && project.leaves.every((leaf) => leaf && typeof leaf.label === "string" && leaf.label.length <= 48
      && isMeasurement(leaf.width) && isMeasurement(leaf.length));
}

const positive = (value) => Number.isFinite(value) && value > 0 && value <= 100000;
const allowance = (value) => value === 0 || positive(value);
const clean = (value) => Math.abs(value) < 1e-8 ? 0 : value;

export function calculateLayout(project) {
  if (!isDraft(project)) return { error: "The draft format is invalid." };
  if (!positive(project.width) || !positive(project.length)
    || !allowance(project.sideTrim) || !allowance(project.endTrim)) {
    return { error: "Enter positive panel dimensions and zero or positive trim allowances." };
  }
  if (!project.leaves.length) return { error: "Add a measured leaf to check coverage." };
  const labels = new Set();
  for (const [index, leaf] of project.leaves.entries()) {
    if (!leaf.label.trim() || !positive(leaf.width) || !positive(leaf.length)) {
      return { error: `Enter a label and positive usable dimensions for leaf ${index + 1}.` };
    }
    const label = leaf.label.trim().toLowerCase();
    if (labels.has(label)) return { error: "Use a distinct label for each leaf." };
    labels.add(label);
  }

  let totalWidth = 0;
  const edges = project.leaves.map(({ width }) => {
    totalWidth += width;
    return totalWidth;
  });
  const commonLength = Math.min(...project.leaves.map(({ length }) => length));
  const axis = project.seam ? edges[project.seam - 1] : totalWidth / 2;
  const left = axis - project.width / 2;
  const right = left + project.width;
  const margins = [
    { edge: "Left", available: left, required: project.sideTrim },
    { edge: "Right", available: totalWidth - right, required: project.sideTrim },
    { edge: "Reference end", available: project.endTrim, required: project.endTrim },
    { edge: "Far end", available: commonLength - project.endTrim - project.length, required: project.endTrim },
  ].map((margin) => ({ ...margin, available: clean(margin.available), surplus: clean(margin.available - margin.required) }));

  const leaves = project.leaves.map((leaf, index) => {
    const start = edges[index - 1] ?? 0;
    const end = edges[index];
    return {
      ...leaf, start, end,
      face: project.match === "book" && index % 2 ? "Flip" : "Reference face",
      seam: index < edges.length - 1 ? clean(end - left) : null,
      visibleWidth: clean(Math.max(0, Math.min(right, end) - Math.max(left, start))),
    };
  });
  return { totalWidth, commonLength, left, right, margins, leaves, fits: margins.every(({ surplus }) => surplus >= 0) };
}

export function formatLength(value, unit) {
  return Number((value / (unit === "in" ? 25.4 : 1)).toFixed(8)).toString();
}

export function layoutCsv(project, layout) {
  const unit = project.unit;
  const number = (value) => value === null ? "" : formatLength(value, unit);
  const safeLabel = (label) => /^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(label) ? "'" + label : label;
  const rows = [
    ["position", "leaf", "face", "units", "usable_width", "usable_length", "visible_width",
      "seam_from_finished_left", "match", "center_seam_after_position", "finished_width", "finished_length",
      "min_side_trim_each", "min_end_trim_each", "left_reserve", "right_reserve", "reference_end_reserve",
      "far_end_reserve", "coverage"],
    ...layout.leaves.map((leaf, index) => [
      index + 1, safeLabel(leaf.label), leaf.face, unit, number(leaf.width), number(leaf.length),
      number(leaf.visibleWidth), number(leaf.seam), project.match, project.seam || "",
      number(project.width), number(project.length), number(project.sideTrim), number(project.endTrim),
      ...layout.margins.map(({ available }) => number(available)), layout.fits ? "covered" : "shortfall",
    ]),
  ];
  return rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\r\n") + "\r\n";
}
