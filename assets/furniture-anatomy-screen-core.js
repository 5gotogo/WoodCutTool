export const defaultFoldAngle = 30;
export const maxFoldAngle = 60;

// Panels are modeled by their centerlines. Angle is each panel's yaw from a straight run.
export function screenFootprint({ width, panels, baseDepth, style }, angle) {
  if (panels === 1) {
    let feet = [];
    if (style === "pole") {
      feet = [[0, -baseDepth / 2], [-width * .35, baseDepth / 2], [width * .35, baseDepth / 2]]
        .map((foot) => [[0, 0], foot]);
    } else if (baseDepth) {
      feet = [-.29, .29].map((position) => {
        const x = position * width;
        return [[x, -baseDepth / 2], [x, baseDepth / 2]];
      });
    }
    return { points: [[-width / 2, 0], [width / 2, 0]], feet, span: 100, depth: Math.round(100 * baseDepth / width) };
  }
  const radians = Math.min(maxFoldAngle, Math.max(0, angle)) * Math.PI / 180;
  const pitch = width / panels;
  const projectedWidth = width * Math.cos(radians);
  const projectedDepth = pitch * Math.sin(radians);
  const points = Array.from({ length: panels + 1 }, (_, index) => [
    (index / panels - .5) * projectedWidth,
    (index % 2 ? .5 : -.5) * projectedDepth,
  ]);
  return { points, feet: [], span: Math.round(100 * projectedWidth / width), depth: Math.round(100 * projectedDepth / width) };
}

export function projectPlan(points) {
  return points.map(([x, y]) => `${(175 + x).toFixed(2)},${(112 + y).toFixed(2)}`).join(" ");
}

export function describeFootprint(model, footprint) {
  if (model.panels > 1) return `${footprint.span}% span · ${footprint.depth}% depth, relative to the flat width`;
  if (model.baseDepth) return "Fixed stand footprint";
  return "Fixed opening";
}
