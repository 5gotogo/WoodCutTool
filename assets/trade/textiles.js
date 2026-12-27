// Linear dimensions stay in millimetres. Snap only machine noise at a whole
// row, repeat or buying increment, before taking floor or ceiling.
const whole = n => Math.abs(n - Math.round(n)) <= Number.EPSILON * 8 * Math.max(1, n) ? Math.round(n) : n;
const size = (id, label, inches, extra) => ({ id, label, type: "length", value: Number((inches * 25.4).toFixed(2)), min: 1, max: 10000, ...extra });
const amount = (label, value) => ({ id: "qty", label, value, type: "integer", min: 1, max: 500 });
const title = (x, y, text) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="19" font-weight="600">${text}</text>`;
const converter = ["Inches to millimetres", "/inch-mm-converter/"];

function rowPlan({ roll, margin, gap, qty, width, height }, turned) {
  const [across, along] = turned ? [height, width] : [width, height];
  const capacity = Math.floor(whole((roll - 2 * margin + gap) / (across + gap)));
  if (capacity < 1) return null;
  const rows = Math.ceil(qty / capacity);
  const length = 2 * margin + rows * along + (rows - 1) * gap;
  const yards = length / 914.4;
  return { turned, across, along, capacity, rows, length, yards, buy: Math.ceil(whole(yards * 4)) / 4 };
}

function rollDiagram({ roll, gap, margin, qty }, { length, across, along, capacity }) {
  const scale = Math.min(440 / roll, 216 / length);
  const x = 240 - roll * scale / 2, y = 148 - length * scale / 2;
  const w = across * scale, h = along * scale;
  let svg = title(240, 26, "Roll width ↔") +
    `<rect x="${x}" y="${y}" width="${roll * scale}" height="${length * scale}" fill="#f7f1e5" stroke="#925121"/>`;
  for (let i = 0; i < qty; i++) {
    const left = x + (margin + (i % capacity) * (across + gap)) * scale;
    const top = y + (margin + Math.floor(i / capacity) * (along + gap)) * scale;
    svg += `<rect x="${left}" y="${top}" width="${w}" height="${h}" fill="#cce5dc" stroke="#216451"/>`;
    if (w > 40 && h > 24) svg += title(left + w / 2, top + h / 2 + 6, i + 1);
  }
  return svg;
}

const fabric = {
  slug: "fabric-yardage-calculator",
  name: "Fabric Yardage Calculator",
  description: "Estimate fabric yardage for repeated rectangles. See how grain direction, edge margins and gaps change the cutting layout and quarter-yard purchase.",
  intro: "Lay out identical rectangles on a single layer of fabric. Enter the cut size including seams, then check the row layout and how much to buy.",
  action: "Plan the cuts",
  fields: [
    size("roll", "Fabric width", 54, { group: "Fabric and spacing" }),
    size("margin", "Margin per edge", 1, { min: 0, hint: "Both sides and both ends" }),
    size("gap", "Gap between cuts", 0.5, { min: 0 }),
    size("width", "Cut width", 18, { group: "Rectangles" }),
    size("height", "Cut height", 12),
    amount("Pieces", 10),
    { id: "rotate", label: "Direction", type: "select", value: 0, options: [[0, "Keep height along the roll"], [1, "Allow 90° rotation"]] }
  ],
  solve(values, f) {
    const { roll, margin, qty, rotate } = values;
    if (2 * margin >= roll) throw Object.assign(new Error("Reduce the margins to leave usable fabric."), { field: "margin" });
    const straight = rowPlan(values, false);
    const turned = rotate ? rowPlan(values, true) : null;
    const best = !straight || (turned && turned.length < straight.length) ? turned : straight;
    if (!best) throw new Error(rotate ? "Neither orientation fits across the usable fabric." : "The cut width exceeds the usable fabric. Check the margins and grain direction.");
    const { capacity, rows, length, yards, buy } = best;
    const last = qty - capacity * (rows - 1);
    const line = (label, plan) => plan
      ? [label, plan.capacity, plan.rows, f.len(plan.length), plan.buy + " yd"]
      : [label, "No fit", "—", "—", "—"];
    return {
      metrics: [["Buy in ¼ yd steps", buy + " yd"], ["Layout length", f.len(length)], ["Pieces per full row", capacity], ["Rows", rows]],
      diagram: rollDiagram(values, best),
      caption: `${qty} cuts, each ${f.len(best.across)} across and ${f.len(best.along)} along the roll. The last row holds ${last}. Shaded pieces exclude the margins and gaps.`,
      note: `Use ${best.turned ? "the rotated" : "the original"} orientation. The layout needs about ${f.num(yards, 4)} yd before purchase rounding. Allow extra for shrinkage, defects and print matching as needed.`,
      headers: ["Direction", "Across", "Rows", "Length", "Buy"],
      rows: [line("Original", straight), ...(rotate ? [line("Turned 90°", turned)] : [])],
      raw: { straight, turned, best, last }
    };
  },
  example: "Cut ten 18 × 12 in pieces from 54 in fabric with 1 in margins and ½ in gaps. Two fit across the usable 52 in. Five rows use 60 in plus 2 in of gaps and 2 in of end margins. Buy 2 yd for the 64 in layout. If the grain allows rotation, four fit across and three rows use 57 in. That reduces the order to 1¾ yd.",
  method: [
    ["Count full pieces", "Subtract both side margins from the roll width. Add one gap to this usable width and divide by cut width plus gap. Round down. Adding the gap back leaves space only between pieces."],
    ["Count rows", "Divide quantity by row capacity and round up. Multiply rows by cut height, add one gap between consecutive rows and add both end margins. Divide the length in inches by 36 for yards. Each quarter yard is 9 inches."],
    ["Check the grain", "Keep the direction fixed for one-way prints and nap. If rotation is allowed, the calculator compares two uniform layouts by swapping width and height for every piece. Mixing orientations may save more fabric."]
  ],
  sources: [
    ["Generations Quilt Patterns – Calculating fabric yardage", "https://www.generations-quilt-patterns.com/quilt-fabric-yardage.html"],
    ["Michigan State University Extension – Cutting and fabric direction", "https://www.canr.msu.edu/uploads/234/42274/still_projects/Clothing_Construction.pdf#page=16"]
  ],
  related: [["How to calculate yardage for rectangles", "/guides/fabric-yardage-for-rectangles/"], ["Box cushion calculator", "/box-cushion-calculator/"], converter],
  app: ["FabricNest", "/apps/fabricnest-fabric-planner/", "Mix different rectangles, set seam allowances and direction per piece, compare layouts and print a numbered cutting map in FabricNest."]
};

function panelsDiagram(panels, seam) {
  const scale = 138 / Math.max(...panels.flatMap(p => [p.width, p.height]));
  return panels.map(({ width, height, label, count }, i) => {
    const x = 80 + i * 160, w = width * scale, h = height * scale, s = seam * scale;
    return title(x, 30, label) + title(x, 258, "Cut " + count) +
      `<rect x="${x - w / 2}" y="${140 - h / 2}" width="${w}" height="${h}" stroke="#216451" fill="#cce5dc"/>
       <rect x="${x - w / 2 + s}" y="${140 - h / 2 + s}" width="${w - 2 * s}" height="${h - 2 * s}" fill="#f7f1e5" stroke="#925121" stroke-dasharray="5 3"/>`;
  }).join("");
}

const cushion = {
  slug: "box-cushion-calculator",
  name: "Box Cushion Calculator",
  description: "Build a box cushion cut list with seam allowances. Calculate top, bottom and four separate side panel sizes, quantities and fabric area for a batch.",
  intro: "Start with finished cover dimensions for a rectangular cushion. Get a cut list for two faces and four separate boxing strips joined at the corners.",
  action: "Make cut list",
  fields: [
    size("width", "Width", 24, { group: "Finished cover" }),
    size("depth", "Depth", 18),
    size("thickness", "Thickness", 4),
    size("seam", "Seam per edge", 0.5, { group: "Cutting", min: 0, max: 150 }),
    amount("Cushions", 2)
  ],
  solve({ width, depth, thickness, seam, qty }, f) {
    const pair = (label, a, b) => ({ label, width: a + seam * 2, height: b + seam * 2, count: 2 * qty });
    const panels = [pair("Top / bottom", width, depth), pair("Front / back", width, thickness), pair("Left / right", depth, thickness)];
    const area = panels.reduce((sum, p) => sum + p.width * p.height * p.count, 0);
    const strips = panels[1].height;
    return {
      metrics: [["Total pieces", qty * 6], ["Cut area", f.area(area)], ["Strip height", f.len(strips)], ["Face panels", qty * 2]],
      diagram: panelsDiagram(panels, seam),
      caption: `Each pair shares a cut size. The outer edge is the cut line. ${seam ? "The dashed seam line sits " + f.len(seam) + " inside each edge." : "With zero allowance the seam and cut lines coincide."}`,
      note: "The total covers the cut pieces only. Check roll width, grain and spacing for yardage. Adjust the back separately for a zipper or other closure and test one cover before cutting the batch.",
      headers: ["Panel pair", "Cut length", "Cut height", "Pieces"],
      rows: panels.map(p => [p.label, f.len(p.width), f.len(p.height), p.count]),
      raw: { panels, area }
    };
  },
  example: "For two 24 × 18 × 4 in covers with ½ in seams, cut four 25 × 19 in faces, four 25 × 5 in front and back strips, and four 19 × 5 in side strips. The twelve rectangles cover 2,780 in².",
  method: [
    ["Set the seam lines", "Choose the finished dimensions after deciding how snugly the cover should fit. This model adds no extra ease, foam adjustment, piping or zipper allowance."],
    ["Cut the faces", "Add twice the seam allowance to width and depth. Use this rectangle for the top and bottom, keeping the print direction consistent."],
    ["Cut and check the sides", "Add twice the allowance to thickness for all four strip heights. Add twice the allowance to width for the front and back lengths, and to depth for the left and right lengths. After the four corner joins, the loop should measure twice the finished width plus twice the finished depth along its seam line."]
  ],
  sources: [
    ["Kintex – Four-strip box cushion construction", "https://www.kintex.com.my/blog/why-make-diy-cushion/"],
    ["OnlineFabricStore – Panel seams and zipper allowances", "https://www.onlinefabricstore.com/makersmill/how-to-make-box-cushions-with-a-zipper/"]
  ],
  related: [["How to plan a box cushion cut list", "/guides/box-cushion-cut-list/"], ["Fabric yardage calculator", "/fabric-yardage-calculator/"], converter],
  app: ["CushionCut", "/apps/cushioncut-fabric-foam/", "Plan foam boards and fabric layouts together. In CushionCut you can add a zipper or piping, adjust ease, track individual cuts and print piece labels."]
};

// Compare the adjacent positive counts on each side of the target.
// Ties at exactly half a repeat round up, even after an inch conversion.
function gaugeAxis(target, measured, count, step) {
  const units = whole(2 * target * count / (measured * step)) / 2;
  const at = n => ({ count: n * step, length: n * step * measured / count });
  const low = units < 1 ? null : at(Math.floor(units));
  const high = at(Math.ceil(units));
  return { low, high, best: at(Math.max(1, Math.round(units))) };
}

function gaugeDiagram(width, height, across, up) {
  const scale = Math.min(428 / Math.max(width, across.length), 208 / Math.max(height, up.length));
  const w = across.length * scale, h = up.length * scale;
  const x = 240 - Math.max(width * scale, w) / 2;
  // Group fine cells to bound both the SVG size and visual density.
  const dx = Math.ceil(across.count / 30), dy = Math.ceil(up.count / 18);
  let grid = "";
  for (let i = dx; i < across.count; i += dx) grid += `M${x + w * i / across.count} 246v-${h}`;
  for (let i = dy; i < up.count; i += dy) grid += `M${x} ${246 - h * i / up.count}h${w}`;
  return {
    diagram: title(240, 26, `${across.count} stitches × ${up.count} rows`) +
      `<rect x="${x}" y="${246 - h}" width="${w}" height="${h}" fill="#cce5dc" stroke="#216451" stroke-width="2"/>
       <path d="${grid}" stroke="#216451" stroke-opacity=".45"/>
       <rect x="${x}" y="${246 - height * scale}" width="${width * scale}" height="${height * scale}" stroke="#925121" stroke-width="3" stroke-dasharray="7 5" fill="none"/>`,
    caption: `The dashed outline is the target. The grid shows the estimated panel. Vertical lines mark every ${dx} ${dx === 1 ? "stitch" : "stitches"} and horizontal lines every ${dy} ${dy === 1 ? "row" : "rows"}.`
  };
}

const gauge = {
  slug: "knitting-gauge-calculator",
  name: "Knitting Gauge Calculator",
  description: "Convert your measured knitting gauge into stitches and rows for a rectangular panel. Match a stitch repeat and compare finished sizes above and below the target.",
  intro: "Measure stitches across and rows up a blocked swatch. Find the nearest whole repeat for your panel width and the nearest whole row for its height.",
  action: "Calculate stitches",
  fields: [
    size("swatchWidth", "Measured width", 4, { group: "Swatch" }),
    size("swatchHeight", "Measured height", 4),
    { id: "stitches", label: "Stitches across", value: 18, type: "number", min: 0.5, max: 1000 },
    { id: "rows", label: "Rows up", value: 26, type: "number", min: 0.5, max: 1000 },
    size("width", "Target width", 17, { group: "Finished panel" }),
    size("height", "Target height", 15),
    { id: "repeat", label: "Stitches per repeat", type: "integer", value: 4, min: 1, max: 1000, hint: "Enter 1 for plain fabric. Edge stitches are excluded." }
  ],
  solve({ swatchWidth, swatchHeight, stitches, rows, width, height, repeat }, f) {
    const horizontal = gaugeAxis(width, swatchWidth, stitches, repeat);
    const vertical = gaugeAxis(height, swatchHeight, rows, 1);
    const across = horizontal.best, up = vertical.best;
    const show = point => point ? point.count + " → " + f.len(point.length) : "None";
    const chartFits = [across.count, up.count].every(n => n >= 4 && n <= 200);
    return {
      metrics: [["Stitches across", across.count], ["Rows up", up.count], ["Expected width", f.len(across.length)], ["Expected height", f.len(up.length)]],
      ...gaugeDiagram(width, height, across, up),
      note: `Work ${across.count / repeat} horizontal repeats of ${repeat} ${repeat === 1 ? "stitch" : "stitches"}. Compare the nearest counts on either side of each target below. “None” means even the smallest positive count exceeds that target.`,
      warning: chartFits ? "" : "This panel falls outside YarnFit’s chart range of 4–200 stitches by 4–200 rows.",
      headers: ["Dimension", "At or below", "At or above"],
      rows: [["Width (stitches)", show(horizontal.low), show(horizontal.high)], ["Height (rows)", show(vertical.low), show(vertical.high)]],
      raw: { horizontal, vertical }
    };
  },
  example: "Count 18 stitches and 26 rows over 4 × 4 in. A 17 × 15 in panel calls for 76.5 stitches and 97.5 rows. With a four-stitch repeat, 76 stitches are closer than 80. Choose 98 rows. At this gauge the panel should measure about 16.89 × 15.08 in.",
  method: [
    ["Measure the centre", "Work a swatch in the project yarn, stitch pattern and needle size. Wash and block it as you will the final piece. Measure away from the edges and include partial stitches or rows in your count."],
    ["Convert length to count", "Multiply target width by stitches across and divide by measured width. Round to the closest positive multiple of the stitch repeat. Use the corresponding height and row measurements for the row count. Halfway cases round up."],
    ["Check the size", "Multiply each chosen count by the swatch length in that direction and divide by the matching swatch count. The estimate assumes steady tension and a flat rectangle. Plan borders, shaping and vertical pattern repeats separately."]
  ],
  sources: [
    ["Craft Yarn Council – From gauge swatch to pattern writing", "https://www.craftyarncouncil.com/files/CIP/CYC_CIP_Knit_Program.pdf#page=64"],
    ["Knit Picks – A guide to swatching", "https://www.knitpicks.com/learning-center/guide-to-swatching"]
  ],
  related: [["How to turn gauge into a stitch count", "/guides/knitting-gauge-to-stitch-count/"], ["Box cushion calculator", "/box-cushion-calculator/"], converter],
  app: ["YarnFit", "/apps/yarnfit-knit-crochet-charts/", "For panels from 4 to 200 stitches and 4 to 200 rows, draw a colorwork chart, estimate yarn by color, track rows and export a PDF in YarnFit."]
};

export const tools = [fabric, cushion, gauge];
