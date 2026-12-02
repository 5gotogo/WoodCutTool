// Face A coordinates in whole millimeters, measured from the lower-left corner.
export const maxSize = 30000;
export const maxZones = 24;
export const example = {
  width: 2400, height: 1200, trim: 10, margin: 12,
  partWidth: 900, partHeight: 500, rotate: false,
  zones: [{ x: 0, y: 0, w: 260, h: 160 }, { x: 1000, y: 440, w: 260, h: 220 }]
};

const integer = (n, min) => Number.isInteger(n) && n >= min && n <= maxSize;
const right = r => r.x + r.w;
const top = r => r.y + r.h;
const crosses = (a, b) => a.x < right(b) && right(a) > b.x && a.y < top(b) && top(a) > b.y;

export function validate(m) {
  if (![m.width, m.height, m.partWidth, m.partHeight].every(n => integer(n, 1))) return 'Enter positive whole millimeters for the sheet and required blank (up to 30,000 mm).';
  if (![m.trim, m.margin].every(n => integer(n, 0))) return 'Trim and defect clearance must be nonnegative whole millimeters.';
  if (2 * m.trim >= Math.min(m.width, m.height)) return 'Edge trim must leave some usable sheet on both axes.';
  if (!Array.isArray(m.zones) || m.zones.length > maxZones) return 'Use up to 24 marked zones per sheet.';
  for (const [i, z] of m.zones.entries()) {
    if (!z || !integer(z.x, 0) || !integer(z.y, 0) || !integer(z.w, 1) || !integer(z.h, 1) || right(z) > m.width || top(z) > m.height)
      return `Zone ${i + 1} needs a positive rectangle contained in the measured sheet.`;
  }
  return '';
}

// A feasible axis-aligned blank can slide left and then down until each
// coordinate rests on the trim line or a padded defect's far edge.
export function mapSheet(m) {
  const error = validate(m);
  if (error) throw new Error(error);
  const bed = { x: m.trim, y: m.trim, w: m.width - 2*m.trim, h: m.height - 2*m.trim };
  const blocked = m.zones.map(z => {
    const x = Math.max(bed.x, z.x - m.margin), y = Math.max(bed.y, z.y - m.margin);
    return { x, y, w: Math.min(right(bed), right(z) + m.margin) - x, h: Math.min(top(bed), top(z) + m.margin) - y };
  }).filter(z => z.w > 0 && z.h > 0);
  const anchors = values => [...new Set(values)].sort((a,b) => a-b);
  const xs = anchors([bed.x, ...blocked.map(right)]);
  const ys = anchors([bed.y, ...blocked.map(top)]);
  const orientations = [[m.partWidth, m.partHeight]];
  if (m.rotate && m.partWidth !== m.partHeight) orientations.push([m.partHeight, m.partWidth]);
  const fits = [];
  for (const [w, h] of orientations) for (const y of ys) for (const x of xs) {
    const blank = { x, y, w, h };
    if (right(blank) <= right(bed) && top(blank) <= top(bed) && !blocked.some(z => crosses(blank,z))) fits.push(blank);
  }
  return { bed, blocked, fits };
}

// Expand one placement horizontally first, then vertically. Alternatives can overlap.
export function cleanRectangle(blank, bed, blocked) {
  let left = bed.x, end = right(bed);
  for (const z of blocked) {
    if (z.y >= top(blank) || top(z) <= blank.y) continue;
    if (right(z) <= blank.x) left = Math.max(left, right(z));
    if (z.x >= right(blank)) end = Math.min(end, z.x);
  }
  let bottom = bed.y, upper = top(bed);
  for (const z of blocked) {
    if (z.x >= end || right(z) <= left) continue;
    if (top(z) <= blank.y) bottom = Math.max(bottom, top(z));
    if (z.y >= top(blank)) upper = Math.min(upper, z.y);
  }
  return { x: left, y: bottom, w: end-left, h: upper-bottom };
}
