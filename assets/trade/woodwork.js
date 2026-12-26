// All layout calculations use millimeters. Only format at the output boundary.
const fitTolerance = 1e-8;
const zeroResidual = n => Math.abs(n) <= fitTolerance ? 0 : n;
const point = (x, y) => `${x.toFixed(3)},${y.toFixed(3)}`;

function ringDiagram(v, raw, f) {
  const { long, short, width, angle, clearanceDiameter } = raw;
  const scale = 204 / clearanceDiameter;
  const outer = 102;
  const inner = (v.bore / 2 - v.turning) * scale;
  const vertex = (r, i) => point(122 + r * Math.sin((2 * i - 1) * angle), 135 - r * Math.cos((2 * i - 1) * angle));
  const wedges = Array.from({ length: v.segments }, (_, i) => {
    const corners = [vertex(outer, i), vertex(outer, i + 1), vertex(inner, i + 1), vertex(inner, i)];
    return `<polygon points="${corners.join(" ")}" fill="${i === 0 ? "#d98643" : "#e9d6af"}"/>`;
  }).join("");
  const detail = Math.min(189 / long, 126 / width);
  const x = 358, h = width * detail / 2, a = long * detail / 2, b = short * detail / 2;
  return `<g stroke="#203e38" stroke-width="1.3">${wedges}
    <g fill="none" stroke="#216451" stroke-width="2" stroke-dasharray="5 4">
      <circle cx="122" cy="135" r="${v.outside * scale / 2}"/>
      <circle cx="122" cy="135" r="${v.bore * scale / 2}"/>
    </g>
    <polygon points="${point(x-a,135-h)} ${point(x+a,135-h)} ${point(x+b,135+h)} ${point(x-b,135+h)}" fill="#d98643"/>
    <path d="M${x},50 V220" stroke-dasharray="3 4"/>
  </g>
  <g fill="#203e38" text-anchor="middle" font-size="18">
    <text x="122" y="265">${v.segments} segments</text>
    <text x="358" y="36">${f.len(long)}</text>
    <text x="358" y="246">${f.len(short)}</text>
  </g>`;
}

function ringPlan(v, f) {
  const { outside, bore, turning, segments, rings, kerf, stock, reserve } = v;
  if (bore >= outside) throw new Error("The finished opening must be smaller than the outside diameter.");
  if (bore <= 2 * turning) throw new Error("Reduce the radial allowance to leave an opening in the rough ring.");

  // A tangent outer polygon covers the OD. The hole's vertices must clear the bore allowance.
  const angle = Math.PI / segments;
  const d = outside + 2 * turning, hole = bore - 2 * turning;
  const clearanceDiameter = d / Math.cos(angle);
  const long = d * Math.tan(angle);
  const short = hole * Math.sin(angle);
  const width = (d - hole * Math.cos(angle)) / 2;
  const thickness = v.height + 2 * v.facing;

  // Count one full projected kerf beyond each terminal cut. Interior cuts are shared.
  const projected = kerf / Math.cos(angle);
  const pitch = (long + short) / 2 + projected;
  const first = long + 2 * (projected + reserve);
  if (stock + fitTolerance < first) throw new Error(`One segment with both end reserves and kerfs needs about ${f.len(first)}. Enter a longer strip.`);
  const capacity = 1 + Math.floor((stock - first + fitTolerance) / pitch);
  const total = segments * rings;
  const strips = Math.ceil(total / capacity);
  const batch = [];
  function addBatch(quantity, pieces) {
    if (!quantity) return;
    const length = first + (pieces - 1) * pitch;
    batch.push({ quantity, pieces, length, remainder: zeroResidual(stock - length), sawLoss: (pieces + 1) * projected });
  }
  addBatch(Math.floor(total / capacity), capacity);
  if (total % capacity) addBatch(1, total % capacity);

  const raw = { angle, long, short, width, thickness, clearanceDiameter, projected, pitch, first, capacity, total, strips, batch };
  const zeroAllowance = turning === 0 || v.facing === 0;
  return {
    metrics: [["Long edge", f.len(long)], ["Short edge", f.len(short)], ["Strip width", f.len(width)], ["Miter per end", `${f.num(180 / segments, 4)}°`]],
    diagram: ringDiagram(v, raw, f),
    caption: `The dashed circles mark the finished diameters. The orange piece is shown separately on the right. Its long edge faces out. The rough corners sweep a diameter of ${f.len(clearanceDiameter)}.`,
    headers: ["Strips", "Pieces each", "Length used each", "Of which kerf", "Left each"],
    rows: batch.map(b => [String(b.quantity), String(b.pieces), f.len(b.length), f.len(b.sawLoss), f.len(b.remainder)]),
    note: `Prepare ${strips} ${strips === 1 ? "strip" : "strips"} at ${f.len(width)} wide × ${f.len(thickness)} thick × ${f.len(stock)} long for ${total} pieces. Each strip holds up to ${capacity}. The used length includes both end reserves. Keep extra stock for setup tests.`,
    warning: zeroAllowance ? "A zero allowance leaves no material for cleanup on that surface. Confirm the available stock before cutting." : undefined,
    raw
  };
}

const ring = {
  slug: "segmented-ring-calculator",
  name: "Segmented Turning Ring Calculator",
  description: "Size woodturning segments from finished diameters, check the miter and strip width, then plan alternating cuts with kerf and turning allowances.",
  intro: "A ring can cover the outside diameter and still leave gaps around the bore. Check both boundaries and count the strips needed for a batch of identical rings.",
  action: "Plan ring cuts",
  fields: [
    { group: "Finished ring", id: "outside", label: "Outside diameter", type: "length", value: 250, min: 10, max: 3000 },
    { id: "bore", label: "Opening diameter", type: "length", value: 190, min: 1, max: 3000 },
    { id: "height", label: "Ring height", type: "length", value: 18, min: 1, max: 300 },
    { id: "segments", label: "Segments per ring", type: "integer", value: 12, min: 4, max: 96 },
    { id: "rings", label: "Identical rings", type: "integer", value: 2, min: 1, max: 100 },
    { group: "Stock and allowances", id: "turning", label: "Radial allowance", type: "length", value: 3, min: 0, max: 100, hint: "Added outside and retained inside the bore." },
    { id: "facing", label: "Flattening per face", type: "length", value: 1, min: 0, max: 25 },
    { id: "stock", label: "Strip length", type: "length", value: 1000, min: 10, max: 10000 },
    { id: "reserve", label: "Reserve at each end", type: "length", value: 35, min: 0, max: 1000, hint: "Set for your actual jig and stock." },
    { id: "kerf", label: "Blade kerf", type: "length", value: 3.2, min: 0, max: 20, hint: "Measure across the cut, perpendicular to the blade." }
  ],
  solve: ringPlan,
  method: [
    ["Choose the working diameters", "Use the largest outside diameter and smallest bore needed through this layer. For radial allowance a, set D = outside + 2a and B = bore − 2a. The outer flats must touch the D circle. The inner corners must lie on the B circle. Thickness equals finished height plus twice the facing allowance."],
    ["Find the trapezoid", "For n segments, the miter off square is m = 180° / n at each end. The long edge L = D tan(m), short edge S = B sin(m) and strip width = (D − B cos(m)) / 2. The outer corners reach a sweep diameter D / cos(m). Dividing circumference by n would undersize the long edge."],
    ["Budget for alternating cuts", "With square strip ends, projected kerf k = blade kerf / cos(m). The first piece takes L + 2k plus both end reserves. Each additional piece shares the preceding cut and adds (L + S) / 2 + k. This assumes alternating orientation, equal strips and no internal defects. The remainder is a length budget before any further trimming."],
    ["Check one complete ring", "Keep unrounded dimensions for layout. Dry-fit the full sequence and check both circular outlines and joint closure. The strip estimate excludes rip kerfs, rejected pieces and setup trials. Verify jig, workholding and machine limits separately."]
  ],
  example: "Two 250 mm rings with a 190 mm bore and 3 mm radial stock give D = 256 mm and B = 184 mm. Twelve segments put each miter at 15°. The long and short edges are 68.59 and 47.62 mm, on a 39.13 mm wide strip. A 3.2 mm kerf projects to 3.31 mm. With 35 mm reserved at each end, the first 1,000 mm strip holds 14 pieces and the second supplies 10.",
  sources: [["American Association of Woodturners · Andy Chen, Segmenting 101, figure 2", "https://www.woodturner.org/common/Uploaded%20files/WoodFunPub/WF0305-2014.pdf#page=5"]],
  related: [["Check blade loss", "/kerf-calculator/"], ["Plan the glue-up", "/glue-up/"], ["Prepare rough boards", "/solid-wood-milling/"]],
  app: ["WoodCheck", "/apps/woodcheck-carpentry-checklist/", "Record the first ring’s measured diameters and dry-fit photos in WoodCheck before repeating the setup for the rest of the batch."]
};

function archDiagram(raw, f) {
  const { width, height, radius, outerRadius, stations, innerLength, outerLength } = raw;
  const scale = Math.min(430 / width, 180 / height);
  const x = 240 - width * scale / 2, y = 140 + height * scale / 2;
  const edge = (p, side = 1) => point(240 + side * (p.x - width / 2) * scale, y - p.y * scale);
  const { inner, outer } = stations[0];
  const R = radius * scale, Q = outerRadius * scale;
  // Thin the radial lines in dense schedules. The CSV retains every station.
  const step = Math.ceil((stations.length - 1) / 14);
  const lines = stations.map(({ inner, outer }, i) => {
    const crown = i === stations.length - 1;
    if (i % step && !crown) return "";
    return (crown ? [1] : [1, -1]).map(side => `<path d="M${edge(inner, side)} L${edge(outer, side)}"/>`).join("");
  }).join("");
  return `<rect x="${x}" y="${y-height*scale}" width="${width*scale}" height="${height*scale}" fill="none" stroke="#203e38" stroke-dasharray="5 4"/>
  <path d="M${edge(outer)} A${Q} ${Q} 0 0 1 ${edge(outer,-1)} L${edge(inner,-1)} A${R} ${R} 0 0 0 ${edge(inner)} Z" fill="#e9d6af"/>
  <path d="M${edge(inner)} L${edge(inner,-1)} M240,42 V238" stroke="#203e38" stroke-dasharray="5 4"/>
  <g stroke="#203e38" stroke-width="1.4">${lines}</g>
  <path d="M${edge(outer)} A${Q} ${Q} 0 0 1 ${edge(outer,-1)}" fill="none" stroke="#216451" stroke-width="3"/>
  <path d="M${edge(inner)} A${R} ${R} 0 0 1 ${edge(inner,-1)}" fill="none" stroke="#d98643" stroke-width="3"/>
  <g text-anchor="middle" font-size="18" fill="#203e38">
    <text x="240" y="28">Outer arc · ${f.len(outerLength)}</text>
    <text x="240" y="266">Inner arc · ${f.len(innerLength)}</text>
  </g>`;
}

function archPlan(v, f) {
  const { span, rise, band, margin, tolerance, stockWidth, stockHeight } = v;
  if (rise > span / 2 + fitTolerance) throw new Error("For a single arch up to a semicircle, keep the rise at or below half the clear span.");

  const radius = span ** 2 / (8 * rise) + rise / 2;
  const outerRadius = radius + band;
  const halfAngle = 2 * Math.atan(2 * rise / span);
  const width = span + 2 * (band * Math.sin(halfAngle) + margin);
  const height = rise + band + 2 * margin;
  const innerLength = 2 * radius * halfAngle, outerLength = 2 * outerRadius * halfAngle;

  // Invert the outer chord sagitta using the half-angle form to preserve shallow-arc precision.
  const maxStep = 4 * Math.asin(Math.sqrt(tolerance / (2 * outerRadius)));
  const intervals = Math.max(2, Math.ceil(halfAngle / maxStep));
  const deviation = 2 * outerRadius * Math.sin(halfAngle / (4 * intervals)) ** 2;
  const stations = Array.from({ length: intervals + 1 }, (_, i) => {
    const t = halfAngle * (intervals - i) / intervals;
    function xy(r) {
      return {
        x: zeroResidual(width / 2 - r * Math.sin(t)),
        y: zeroResidual(margin + rise + (r - radius) - 2 * r * Math.sin(t / 2) ** 2)
      };
    }
    return { inner: xy(radius), outer: xy(outerRadius) };
  });
  const spareX = zeroResidual(stockWidth - width), spareY = zeroResidual(stockHeight - height);
  const fits = spareX >= 0 && spareY >= 0;
  const raw = { radius, outerRadius, halfAngle, width, height, innerLength, outerLength, intervals, deviation, stations, fits, spareX, spareY };
  const shortage = [];
  if (spareX < 0) shortage.push(`${f.len(-spareX)} across the span`);
  if (spareY < 0) shortage.push(`${f.len(-spareY)} in height`);
  return {
    metrics: [["Inner radius", f.len(radius)], ["Outer radius", f.len(outerRadius)], ["Blank width", f.len(width)], ["Blank height", f.len(height)]],
    diagram: archDiagram(raw, f),
    caption: `Green follows the outer edge and orange follows the opening. The dashed rectangle is the required blank. Radial lines show ${intervals > 14 ? "selected stations" : "the stations"}. The pivot is ${f.len(zeroResidual(radius - rise))} below the inner endpoint line on the centerline.`,
    headers: ["Station", "Inner X", "Inner Y", "Outer X", "Outer Y"],
    rows: stations.map(({ inner, outer }, i) => [
      i === 0 ? "End" : i === intervals ? "Crown" : String(i),
      f.len(inner.x), f.len(inner.y), f.len(outer.x), f.len(outer.y)
    ]),
    note: `${fits ? `The stock allows ${f.len(spareX)} extra width and ${f.len(spareY)} extra height. ` : ""}Measure X inward from each side of the calculated blank and Y up from its bottom. Mirror the marks and share the crown. The ${2 * intervals} intervals limit theoretical chord error to ${f.len(deviation)} before rounding.`,
    warning: fits ? undefined : `The available stock is short by ${shortage.join(" and ")}. Recheck the blank before marking.`,
    raw
  };
}

const arch = {
  slug: "circular-arch-calculator",
  name: "Circular Arch Template Calculator",
  description: "Lay out a curved wood fascia from span and rise. Find both radii, arc lengths, blank size and mirrored marking points for a constant-width arch.",
  intro: "Mark a curved cabinet valance or decorative arch even when the pivot lies off the bench. Size the blank first, then transfer matching points for both edges.",
  action: "Calculate arch marks",
  fields: [
    { group: "Circular opening", id: "span", label: "Clear span", type: "length", value: 1200, min: 50, max: 10000, hint: "Between the inner endpoints." },
    { id: "rise", label: "Rise to inner crown", type: "length", value: 300, min: 1, max: 5000 },
    { id: "band", label: "Radial band width", type: "length", value: 75, min: 1, max: 1000, hint: "The ends point toward the center of the circle." },
    { id: "tolerance", label: "Maximum chord error", type: "length", value: 1, min: 0.05, max: 10, hint: "A smaller value produces closer layout marks." },
    { group: "Blank and offcut check", id: "margin", label: "Margin on each side", type: "length", value: 15, min: 0, max: 500 },
    { id: "stockWidth", label: "Stock along span", type: "length", value: 1400, min: 1, max: 20000 },
    { id: "stockHeight", label: "Stock height", type: "length", value: 450, min: 1, max: 10000 }
  ],
  solve: archPlan,
  method: [
    ["Set the opening", "Measure span s along the straight line joining the inner endpoints. Take rise h perpendicular to it at the center. This template models a symmetric circular arc up to a semicircle, with radial ends. It covers decorative work only. Vertical jamb cuts, joinery and structural design need separate checks."],
    ["Allow for both ends", "The inner radius R = s² / (8h) + h / 2. The half angle α = 2 atan(2h / s) in radians. Each arc length is 2α times its radius. For band width b and margin m, blank width = s + 2b sin(α) + 2m and height = h + b + 2m. The stock check preserves grain direction and assumes a clear rectangle."],
    ["Transfer the schedule", "For each radius r and angle t from the vertical, X = blank width / 2 − r sin(t) and Y = m + h − R + r cos(t). Start at t = α on both ends and finish at t = 0 at the crown. Draw a fair curve through each set of marks. Check the clear span and rise before cutting."],
    ["Choose the station spacing", "With N equal intervals on each half, maximum straight-chord deviation is (R + b) × (1 − cos(α / (2N))). The calculator selects the smallest N of at least two that meets your limit. Allow separately for rounding, layout accuracy and tool offsets. Use the pivot for fine work."]
  ],
  example: "A 1,200 mm cabinet opening with 300 mm rise gives a 750 mm inner radius. A 75 mm band reaches 60 mm beyond each inner endpoint. With 15 mm margins, mark out a 1,350 × 405 mm blank. A 1 mm chord limit gives ten intervals per half and an outer arc length of 1,530.04 mm.",
  sources: [["Wolfram MathWorld · Circular Segment, equations 2–13", "https://mathworld.wolfram.com/CircularSegment.html"]],
  related: [["Check an offcut", "/offcut-planner/"], ["Avoid sheet defects", "/sheet-defect-mapper/"], ["Plan a sheet layout", "/plywood-cut-calculator/"]],
  app: ["CutList", "/apps/cutlist/", "Add the rectangular blank to the rest of your panel sizes in CutList to check sheet placement and kerf. Transfer the curves separately using these marks."]
};

export const tools = [ring, arch];
