// A cell is a nominal grid opening. Border panel cut allowances depend on the product.
function axis(span, pitch) {
  const nearest = Math.round(span / pitch);
  // An exact count expressed in decimal inches can pick up a few ulps on conversion.
  if (Math.abs(nearest * pitch - span) <= 8 * Number.EPSILON * span) {
    return { count: nearest, full: nearest, border: 0 };
  }
  if (span < pitch) return { count: 1, full: 0, border: span };
  const full = Math.floor(span / pitch) - 1;
  return { count: full + 2, full, border: (span - full * pitch) / 2 };
}

function diagram({ width, depth, tileWidth, tileDepth }, { x, y }) {
  const scale = Math.min(450 / width, 220 / depth);
  // Draw each grid line once, even for large rooms.
  function lines({ count, border }, pitch, vertical) {
    return Array.from({ length: count - 1 }, (_, i) => {
      const at = (border || pitch) + i * pitch;
      return vertical ? `M${at} 0V${depth}` : `M0 ${at}H${width}`;
    }).join("");
  }
  const grid = lines(x, tileWidth, true) + lines(y, tileDepth, false);
  const stroke = Math.min(1.8 / scale, tileWidth / 10, tileDepth / 10);
  return `<text x="240" y="25" text-anchor="middle" font-size="19" font-weight="600">${x.count} columns × ${y.count} rows</text>
    <g transform="translate(${240 - width * scale / 2} ${154 - depth * scale / 2}) scale(${scale})">
      <rect width="${width}" height="${depth}" fill="#d98643"/>
      ${x.full && y.full ? `<rect x="${x.border}" y="${y.border}" width="${x.full * tileWidth}" height="${y.full * tileDepth}" fill="#216451"/>` : ""}
      ${grid ? `<path d="${grid}" stroke="white" stroke-width="${stroke}"/>` : ""}
    </g>`;
}

function plan(v, f) {
  const { width, depth, tileWidth, tileDepth, pack, reserve } = v;
  const x = axis(width, tileWidth), y = axis(depth, tileDepth);
  const full = x.full * y.full;
  const total = x.count * y.count;
  // For example, 64.4% of 250 evaluates to 161.00000000000003 in binary.
  const allowance = total * reserve / 100;
  const extra = Math.ceil(allowance - 8 * Number.EPSILON * allowance);
  const cartons = Math.ceil((total + extra) / pack);
  const groups = [
    ["Full", tileWidth, tileDepth, full],
    ["Width cut", x.border, tileDepth, (x.count - x.full) * y.full],
    ["Depth cut", tileWidth, y.border, x.full * (y.count - y.full)],
    ["Both cuts", x.border, y.border, (x.count - x.full) * (y.count - y.full)]
  ].filter(([, , , count]) => count);
  const raw = { x, y, full, total, cut: total - full, extra, cartons, groups };
  const edge = ({ border, count }) => !border ? "full modules" : count === 1
    ? `one ${f.len(border)} span` : `${f.len(border)} at each end`;
  return {
    metrics: [["Cartons", cartons], ["Tiles to buy", cartons * pack], ["Full tiles", full], ["Cut tiles", raw.cut]],
    diagram: diagram(v, raw),
    caption: `Across the width, ${edge(x)}. Along the depth, ${edge(y)}. Green shows full tiles and orange shows cuts. Dimensions are nominal grid sizes.`,
    headers: ["Tile group", "Grid width", "Grid depth", "Tiles"],
    rows: groups.map(([label, w, d, count]) => [label, f.len(w), f.len(d), count]),
    note: `The ${f.area(width * depth)} ceiling takes ${total} tiles before extras. Allow ${extra} for reserve and ${cartons * pack - total - extra} more for whole cartons. Check each border against the actual grid and tile edge before cutting.`,
    raw
  };
}

export const tools = [{
  slug: "drop-ceiling-tile-calculator",
  name: "Drop Ceiling Tile Calculator",
  description: "Plan a drop ceiling with equal borders. See the tile grid, count full panels and edge cuts, then round up to whole cartons with your spare allowance.",
  intro: "Enter a rectangular room and the nominal grid size. See how equal borders change the panel count before you order a suspended ceiling.",
  action: "Plan ceiling tiles",
  fields: [
    { id: "width", label: "Room width", type: "length", value: 4300, min: 100, max: 50000, group: "Ceiling area", hint: "Left to right in the drawing" },
    { id: "depth", label: "Room depth", type: "length", value: 3500, min: 100, max: 50000 },
    { id: "tileWidth", label: "Module width", type: "length", value: 600, min: 100, max: 3000, group: "Nominal grid spacing", hint: "For 2 × 4 ft, select inches and enter 24." },
    { id: "tileDepth", label: "Module depth", type: "length", value: 600, min: 100, max: 3000, hint: "Enter 48 in for the long side." },
    { id: "pack", label: "Tiles per carton", type: "integer", value: 8, min: 1, max: 500, group: "Purchase" },
    { id: "reserve", label: "Extra tiles", type: "percent", value: 5, min: 0, max: 100 }
  ],
  solve: plan,
  method: [
    ["Choose the module", "Use the nominal grid spacing for each direction. For a 2 × 4 ft layout, enter 24 × 48 in. Swap the dimensions to compare orientations. Use 600 × 1200 mm only for a grid with those metric spacings."],
    ["Balance opposite borders", "Work along each axis separately. Keep full modules if the span divides evenly. Otherwise, add one module to the remainder and divide by two for equal, wider borders. Subtract one full module from the center count. A span shorter than a module takes a single cut piece across that direction."],
    ["Count each corner once", "Columns × rows gives all tile positions. Multiply the full columns by the full rows to count whole tiles. The difference includes every edge piece and corner. Each cut uses one blank. The estimate covers the entire rectangle with no deductions for lights or diffusers."],
    ["Round up the purchase", "Multiply the tile count by your extra percentage and round up to whole tiles. Add those spares, divide by tiles per carton and round up again. The schedule gives nominal opening sizes for planning. It excludes suspension hardware, edge details and cutting clearances."]
  ],
  example: "For a 4,300 × 3,500 mm room on a 600 mm grid, the 100 mm width remainder becomes two 350 mm borders around six full columns. The depth gives four full rows with 550 mm borders. Count 24 full tiles, 8 side cuts, 12 top and bottom cuts and 4 corners. Allow 3 spares for 5% extra. Buy 7 cartons of 8 for 56 tiles.",
  sources: [
    ["Armstrong Ceilings · Drop ceiling border calculations, page 2", "https://www.armstrongceilings.com/content/dam/armstrongceilings/residential/installation/drop-ceiling-instructions-en.pdf#page=2"],
    ["Armstrong Ceilings · Calculating equal borders, section 3.2.1", "https://www.armstrongceilings.com/content/dam/armstrongceilings/commercial/north-america/installation-and-maintenance/suspended-ceilings-installation-instructions.pdf#page=3"]
  ],
  related: [["How to size drop ceiling border tiles", "/guides/drop-ceiling-border-tiles/"], ["Wallpaper rolls for the walls", "/wallpaper-roll-calculator/"], ["Plank flooring for the room", "/plank-flooring-calculator/"]],
  app: ["CeilingGridFit", "/apps/ceilinggridfit-drop-ceiling/", "Use CeilingGridFit to lay out an L-shaped room, place lights and diffusers, compare grid offsets and price the materials for a quote."]
}];
