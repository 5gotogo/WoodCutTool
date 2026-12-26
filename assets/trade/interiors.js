// All geometry in millimetres. Ignore sub-micrometre noise at converted unit boundaries.
const eps = 1e-6;
const ceilCount = (span, pitch) => Math.ceil((span - eps) / pitch);
const green = "#216451", copper = "#d98643", tan = "#e9d6af", ink = "#203e38";
const cartons = (value, quantity) => {
  const reserve = Math.ceil(quantity * value.reserve / 100 - 1e-10);
  const boxes = Math.ceil((quantity + reserve) / value.pack);
  return { boxes, reserve, spare: boxes * value.pack - quantity, cost: boxes * value.price };
};
const purchaseFields = (label, pack, reserve, price) => [
  { id: "pack", label, type: "integer", value: pack, min: 1, max: 500, group: "Purchase" },
  { id: "reserve", label: "Extra stock", type: "percent", value: reserve, min: 0, max: 100, hint: "Added after counting pieces." },
  { id: "price", label: "Price per carton", type: "money", value: price, min: 0, max: 100000 }
];

function planTile(v, f) {
  const { width, depth, recessWidth, recessDepth, tileWidth, tileDepth, joint, trimX, trimY } = v;
  const insideX = width - recessWidth, insideY = depth - recessDepth;
  if (insideX <= joint + eps || insideY <= joint + eps) throw new Error("Reduce the recess so both arms of the L are wider than a joint.");
  if (trimX >= tileWidth - eps || trimY >= tileDepth - eps) throw new Error("Each starting trim must leave part of the first tile.");
  if (joint >= Math.min(tileWidth, tileDepth) - eps) throw new Error("Enter a joint narrower than the tile.");
  const pitchX = tileWidth + joint, pitchY = tileDepth + joint;
  const columns = ceilCount(width + trimX, pitchX), rows = ceilCount(depth + trimY, pitchY);
  if (columns * rows > 3000) throw new Error("This drawing handles up to 3,000 grid positions. Check your units or divide the room at a grid line.");

  const groups = new Map();
  let full = 0, cut = 0, notched = 0, narrow = 0, covered = 0;
  const scale = Math.min(452 / width, 254 / depth);
  const diagram = [`<g transform="translate(${240 - width * scale / 2} ${140 + depth * scale / 2}) scale(${scale} ${-scale})">
    <rect width="${width}" height="${depth}" stroke="${ink}" stroke-width="${1 / scale}" stroke-dasharray="${5 / scale}" fill="none"/>`];
  // Grow the grid from the lower left. Keep a tile spanning the re-entrant corner as one piece.
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      const left = c * pitchX - trimX, bottom = r * pitchY - trimY;
      const x = Math.max(left, 0), y = Math.max(bottom, 0);
      let right = Math.min(left + tileWidth, width), top = Math.min(bottom + tileDepth, depth);
      if (x >= insideX - eps) top = Math.min(top, insideY);
      if (y >= insideY - eps) right = Math.min(right, insideX);
      const w = right - x, h = top - y;
      if (w <= eps || h <= eps) continue;
      const corner = right > insideX + eps && top > insideY + eps;
      const nx = corner ? right - insideX : 0, ny = corner ? top - insideY : 0;
      const whole = !corner && w >= tileWidth - eps && h >= tileDepth - eps;
      if (whole) full++;
      else cut++;
      if (corner) notched++;
      if (w - nx < tileWidth / 2 - eps || h - ny < tileDepth / 2 - eps) narrow++;
      covered += w * h - nx * ny;
      const key = [w, h, nx, ny].map(n => n.toFixed(6)).join("/");
      if (!groups.has(key)) groups.set(key, { w, h, nx, ny, first: `R${r + 1} C${c + 1}`, count: 0 });
      groups.get(key).count++;
      diagram.push(`<path d="M${x} ${y}H${right}V${top - ny}${corner ? `H${insideX}V${top}` : ""}H${x}Z" fill="${whole ? green : corner ? ink : copper}" stroke="white" stroke-width="${Math.min(1.4 / scale, tileWidth / 8, tileDepth / 8)}"/>`);
    }
  }
  const total = full + cut, order = cartons(v, total);
  const size = (x, y) => `${f.len(x)} × ${f.len(y)}`;
  const netArea = width * depth - recessWidth * recessDepth;
  return {
    metrics: [["Cartons", order.boxes], ["Full tiles", full], ["Cut pieces", cut], ["Material cost", f.money(order.cost)]],
    diagram: diagram.join("") + "</g>",
    caption: "Start at the bottom left. Green tiles stay whole, orange tiles need straight cuts and dark tiles wrap the inside corner. The dashed corner is outside the floor.",
    headers: ["First position", "Blank size", "Remove at top right", "Pieces"],
    rows: Array.from(groups.values(), g => [g.first, size(g.w, g.h), g.nx ? size(g.nx, g.ny) : "—", g.count]),
    note: `The ${f.area(netArea)} floor takes ${total} tiles including ${notched} with a corner notch. Order ${order.boxes * v.pack} tiles for ${order.reserve} requested extras and ${order.spare - order.reserve} more from carton rounding. Rows count up and columns count right. Sizes are width × depth.`,
    warning: narrow ? `${narrow} pieces have a section smaller than half a tile along at least one axis. Adjust the starting trims and dry-fit the inside corner before cutting.` : "",
    raw: { ...order, full, cut, total, notched, narrow, netArea, covered, groups: Array.from(groups.values()) }
  };
}

const tile = {
  slug: "l-shaped-tile-calculator",
  name: "L-Shaped Room Tile Calculator",
  description: "Lay a straight tile grid across an L-shaped floor. See full tiles, edge cuts, corner notches and carton cost as you shift the starting tile.",
  intro: "Lay out a kitchen with a missing corner or a hallway that turns. Keep one grout grid through both arms and see which cuts reach the inside corner.",
  action: "Map tile cuts",
  fields: [
    { id: "width", label: "Overall width", type: "length", value: 4180, min: 100, max: 50000, group: "Tiled area", hint: "Use net dimensions after perimeter gaps." },
    { id: "depth", label: "Overall depth", type: "length", value: 2960, min: 100, max: 50000 },
    { id: "recessWidth", label: "Missing width", type: "length", value: 1320, min: 1, max: 49999, hint: "From the top right, measure left." },
    { id: "recessDepth", label: "Missing depth", type: "length", value: 1120, min: 1, max: 49999, hint: "From the top right, measure down." },
    { id: "tileWidth", label: "Tile width", type: "length", value: 597, min: 20, max: 5000, group: "Straight grid" },
    { id: "tileDepth", label: "Tile depth", type: "length", value: 297, min: 20, max: 5000 },
    { id: "joint", label: "Grout joint", type: "length", value: 3, min: 0, max: 25 },
    { id: "trimX", label: "Trim off left edge", type: "length", value: 0, min: 0, max: 5000, hint: "Remove from the first column." },
    { id: "trimY", label: "Trim off bottom edge", type: "length", value: 0, min: 0, max: 5000, hint: "Remove from the first row." },
    ...purchaseFields("Tiles per carton", 6, 8, 42)
  ],
  solve: planTile,
  method: [
    ["Measure the two arms", "Orient the missing rectangle at the upper right. Use the edges of the planned tile field after allowing for perimeter and movement gaps. Floor area equals overall width × depth minus missing width × missing depth."],
    ["Shift one continuous grid", "Each pitch equals the measured tile side plus one grout joint. A tile starts at column index × horizontal pitch − left trim and row index × vertical pitch − bottom trim, counting from zero. A boundary inside a joint can leave a strip up to one joint wide. Check that gap on site."],
    ["Count the pieces", "Clip each tile to the floor outline. A tile crossing both inside edges needs a rectangular notch. The table groups equal sizes by the first position where each occurs. Dry-fit narrow legs and confirm whether a fragile notch needs a split."],
    ["Order whole cartons", "Allow a new tile for each cut piece, without credit for reused scraps. Extras equal pieces × extra percentage rounded up. Divide pieces plus extras by tiles per carton and round up again. Check the actual carton count, shade batch and product joint requirements."]
  ],
  example: "A 4,180 × 2,960 mm kitchen loses a 1,320 × 1,120 mm corner. With 597 × 297 mm tiles and 3 mm joints, the 600 × 300 mm grid gives 48 whole and 16 cut pieces. The corner tile loses 137 × 257 mm. Add 6 extras for 8% and buy 12 cartons of 6 at $42 each, or $504.",
  sources: [["Marazzi · Floor tile layout and cutting", "https://digitalassets.daltile.com/content/dam/Marazzi/website/documents/content/MZ_Installing_Tile_web.pdf"]],
  related: [["Rectangular tile calculator", "/tile-calculator/"], ["Avoid thin edge cuts", "/blog/tile-layout-starting-point-avoid-thin-slivers/"], ["Tile waste allowances", "/learn/tile-waste-allowance-guide/"]],
  app: ["TileFit", "/apps/tilefit-tile-layout-planner/", "Compare tile patterns and group cuts in TileFit when you need a PDF layout for the installer."]
};

function planWallpaper(v, f) {
  const { width, height, rollWidth, rollLength, repeat, offset, trim, leader, extra } = v;
  if (repeat && repeat < 1) throw new Error(`Use zero for free match or a repeat of at least ${f.len(1)}.`);
  if (offset && offset >= repeat - eps) throw new Error("Enter an offset smaller than the repeat. Use zero offset for a free or straight match.");
  const drop = height + 2 * trim, required = ceilCount(width, rollWidth), total = required + extra;
  if (drop + leader > rollLength + eps) throw new Error("One complete drop with trims and initial loss must fit on a roll.");
  if (total > 500) throw new Error("Plan up to 500 drops at once. Check the roll width or split the project.");
  const rolls = [];
  const strips = [];
  let matchLoss = 0;
  for (let i = 0; i < total; i++) {
    // Each new roll begins at the same reference motif after its leader.
    const phase = repeat ? i * offset - Math.floor((i * offset + eps) / repeat) * repeat : 0;
    const base = leader + Math.max(0, phase);
    let roll = rolls.at(-1);
    let start = base;
    if (roll && repeat) start += Math.max(0, ceilCount(roll.cursor - base, repeat)) * repeat;
    if (roll && !repeat) start = roll.cursor;
    if (!roll || start + drop > rollLength + eps) {
      start = base;
      if (start + drop > rollLength + eps) throw new Error(`Drop ${i + 1} cannot fit on a new roll after matching. Check the offset, trim and roll length.`);
      roll = { cursor: 0, strips: [] };
      rolls.push(roll);
    }
    const strip = { id: i + 1, roll: rolls.length, start, end: start + drop, skip: Math.max(0, start - roll.cursor) };
    strips.push(strip);
    roll.strips.push(strip);
    matchLoss += strip.skip;
    roll.cursor = strip.end;
  }
  const tail = rolls.reduce((sum, roll) => sum + Math.max(0, rollLength - roll.cursor), 0);
  const cost = rolls.length * v.price;
  const shown = rolls.slice(0, 6);
  const step = Math.min(54, 250 / shown.length), scale = 386 / rollLength;
  const diagram = shown.map((roll, i) => {
    const y = 140 + (i - shown.length / 2) * step;
    return `<g transform="translate(78,${y})">
      <text x="-10" y="${step / 2 + 6}" font-size="17" text-anchor="end" fill="${ink}">Roll ${i + 1}</text>
      <rect width="386" height="${step - 6}" fill="${tan}"/>
      <rect width="${scale * roll.cursor}" height="${step - 6}" fill="${copper}"/>
      ${roll.strips.map(s => `<rect x="${s.start * scale}" width="${drop * scale}" height="${step - 6}" fill="${s.id % 2 ? green : ink}" stroke="white" stroke-width="0.65"/>`).join("")}</g>`;
  }).join("");
  return {
    metrics: [["Rolls to buy", rolls.length], ["Full drops", total], ["Drop length", f.len(drop)], ["Material cost", f.money(cost)]],
    diagram,
    caption: `${rolls.length > shown.length ? "First six rolls. " : ""}Read from the left end of each roll. Dark and green bands are consecutive drops. Orange shows skipped paper and tan shows the tail.`,
    headers: ["Drop", "Roll", "Skip first", "Start mark", "End mark"],
    rows: strips.map(s => [s.id > required ? `Spare ${s.id - required}` : s.id, s.roll, f.len(s.skip), f.len(s.start), f.len(s.end)]),
    note: `${required} wall drops plus ${extra} spare drops. Measure both marks from the original roll end. Skip ${f.len(matchLoss)} in total for initial loss and alignment. The combined roll tails measure ${f.len(tail)}. The last wall strip covers ${f.len(width - (required - 1) * rollWidth)} before side trimming.`,
    raw: { rolls: rolls.length, required, total, drop, strips, cost, tail, matchLoss }
  };
}

const wallpaper = {
  slug: "wallpaper-roll-calculator",
  name: "Wallpaper Roll and Pattern Match Calculator",
  description: "Plan wallpaper rolls for a feature wall with free, straight or offset matching. Read each drop’s cut marks, alignment loss and roll cost.",
  intro: "Check whether the next strip will fit before starting a fresh roll. Enter the repeat and offset printed on the label to keep the pattern aligned across a single wall.",
  action: "Plan wallpaper drops",
  fields: [
    { id: "width", label: "Wall width", type: "length", value: 5200, min: 50, max: 100000, group: "Feature wall" },
    { id: "height", label: "Tallest height", type: "length", value: 2370, min: 100, max: 20000 },
    { id: "trim", label: "Trim at each end", type: "length", value: 50, min: 0, max: 1000, hint: "Added at both ceiling and floor." },
    { id: "extra", label: "Spare drops", type: "integer", value: 0, min: 0, max: 100, hint: "Continue the sequence after the wall." },
    { id: "rollLength", label: "Roll length", type: "length", value: 10050, min: 100, max: 100000, group: "Roll and pattern" },
    { id: "rollWidth", label: "Usable roll width", type: "length", value: 520, min: 50, max: 5000 },
    { id: "repeat", label: "Vertical repeat", type: "length", value: 640, min: 0, max: 5000, hint: "Zero for free match." },
    { id: "offset", label: "Offset per strip", type: "length", value: 320, min: 0, max: 5000, hint: "Zero for straight or free match." },
    { id: "leader", label: "Initial loss per roll", type: "length", value: 80, min: 0, max: 10000, hint: "To the first reference motif." },
    { id: "price", label: "Price per roll", type: "money", value: 45, min: 0, max: 100000 }
  ],
  solve: planWallpaper,
  method: [
    ["Count full drops", "Use one uninterrupted wall and the tallest measured height. Include any corner returns in the width. Drops equal wall width divided by usable strip width, rounded up, plus spares. Allow full drops across openings. Each cut length equals height + 2 × trim."],
    ["Read the match", "For free match, enter zero repeat and offset. For straight match, enter the repeat and zero offset. A 640/320 label describes a 640 mm repeat with a 320 mm shift. The offset is measured forward down the roll per new strip. Confirm direction by pairing two strips."],
    ["Mark each roll", "Number drops from zero for the formula. The phase is the remainder of drop index × offset divided by repeat. Start at initial loss + phase, then advance by whole repeats to the first mark at or beyond the last cut. For free match use the last cut directly after initial loss."],
    ["Check the order", "Start a fresh roll when the end mark would pass the roll length. This schedule follows hanging order and assumes identical initial loss to reach a shared motif on every roll. Check actual roll starts, batch numbers and pack pricing. Paired A/B designs and reordered cuts are outside this estimate."]
  ],
  example: "A 5,200 mm feature wall takes ten 520 mm strips. With 50 mm at each end, 2,370 mm becomes a 2,470 mm drop. A 640/320 pattern and 80 mm initial loss put the first starts at 80, 2,960 and 5,840 mm. Drop four starts on roll two at 400 mm. Four 10,050 mm rolls at $45 cost $180.",
  sources: [["Graham & Brown · Measuring and offset match", "https://www.grahambrown.com/uk/how-to/measure-your-room/"], ["Wallpaper from the 70s · Cutting strips", "https://www.wallpaperfromthe70s.com/service/wallpapering-instructions/how-to-cut-wallpaper-correctly/"]],
  related: [["Material cost calculator", "/material-cost-calculator/"], ["Multi-room estimating guide", "/learn/multi-room-material-estimate-workflow/"]],
  app: ["Invoice Maker", "/apps/invoice-maker-estimate-pdf/", "Enter the roll order and labor as separate items in Invoice Maker to prepare a PDF estimate for the client."]
};

// Every interior seam occurs at starter + k × plank length. Compare the first
// pair and, when present, the second seam of the row with the earlier joint.
function jointDistance(a, b, length) {
  const [early, late] = a.start <= b.start ? [a, b] : [b, a];
  const delta = late.start - early.start;
  return early.middle ? Math.min(delta, length - delta) : delta;
}

function plankRows(v, run, count) {
  const { length, minEnd, stagger, kerf } = v;
  if (minEnd > length + eps || minEnd > run + eps) throw new Error("The minimum end piece exceeds a plank or the clear run.");
  if (run <= length + eps) {
    return Array.from({ length: count }, () => ({ start: run, middle: 0, end: 0, source: 0, tail: 0, fresh: 1 }));
  }
  function split(start) {
    const middle = ceilCount(run - start, length) - 1;
    const end = run - start - middle * length;
    return { start, middle, end };
  }
  const valid = (row, prev) => row.start >= minEnd - eps && row.start <= length + eps &&
    row.end >= minEnd - eps && (!prev || jointDistance(row, prev, length) >= stagger - eps);
  const remainder = run % length;
  // Try the endpoints of the legal starter ranges, plus the boundaries
  // imposed by the previous row. A valid pair can always alternate again.
  const base = [length, minEnd, remainder, remainder - minEnd, length + remainder - minEnd];
  function options(prev) {
    const x = prev?.start || 0;
    return [...base, x - stagger, x + stagger, x - length + stagger, x + length - stagger]
      .sort((a, b) => b - a).map(split).filter(row => valid(row, prev));
  }
  const rows = [], tails = [];
  for (let i = 0; i < count; i++) {
    const prev = rows.at(-1);
    const reuse = tails.findIndex(t => valid(split(t.len), prev));
    const stock = reuse >= 0 ? tails.splice(reuse, 1)[0] : null;
    let row;
    if (stock) row = split(stock.len);
    else if (!i) row = options().find(choice => count === 1 || options(choice).length);
    else row = options(prev)[0] || rows.at(-2);
    if (!row) throw new Error("No row pair found with these end lengths and stagger. Check the product limits or change the plank size.");
    const tail = Math.max(0, length - row.end - kerf);
    rows.push({
      start: row.start, middle: row.middle, end: row.end,
      source: stock?.row || 0, tail, fresh: (stock ? 0 : 1) + row.middle + 1
    });
    if (tail >= minEnd - eps) tails.push({ len: tail, row: i + 1 });
  }
  return rows;
}

function planPlanks(v, f) {
  const { roomLength, roomWidth, gap, length, width, minWidth } = v;
  const run = roomLength - 2 * gap, span = roomWidth - 2 * gap;
  if (Math.min(run, span) <= eps) throw new Error("The perimeter gap must leave a positive floor area.");
  const count = ceilCount(span, width);
  if (count > 300) throw new Error("Plan up to 300 rows. Check the room and plank widths.");
  const edge = count === 1 ? span : (span - (count - 2) * width) / 2;
  if (edge < minWidth - eps) throw new Error("Even balanced edge rows are too narrow. Check the minimum width or choose another plank.");
  const rows = plankRows(v, run, count);
  const fresh = rows.reduce((sum, row) => sum + row.fresh, 0);
  const reused = rows.filter(row => row.source).length;
  const order = cartons(v, fresh);
  const nearest = count > 1 && rows[0].end
    ? Math.min(...rows.slice(1).map((row, i) => jointDistance(row, rows[i], length))) : null;
  const shown = rows.slice(0, 14);
  const step = Math.min(48, 250 / shown.length), scale = 436 / run;
  const block = (x, w, color) => `<rect x="${x * scale}" width="${w * scale}" height="${step - 2}" fill="${color}" stroke="white" stroke-width="0.9"/>`;
  const diagram = shown.map((row, i) => {
    const y = 140 + (i - shown.length / 2) * step;
    return `<g transform="translate(22,${y})">
      ${block(0, row.start, row.source ? copper : green)}
      ${Array.from({ length: row.middle }, (_, j) => block(row.start + j * length, length, tan)).join("")}
      ${row.end ? block(run - row.end, row.end, ink) : ""}</g>`;
  }).join("");
  const seamNote = nearest === null ? "No adjacent end joints." : `Closest joints on adjacent rows are ${f.len(nearest)} apart.`;
  const edgeNote = count === 1 ? `One row at ${f.len(edge)}.` : `First and last rows are each ${f.len(edge)} wide.`;
  return {
    metrics: [["Cartons", order.boxes], ["New planks", fresh], ["Reused starts", reused], ["Material cost", f.money(order.cost)]],
    diagram,
    caption: `${count > shown.length ? "First 14 rows. " : ""}Row 1 is at the top. Green starts use new planks and orange starts reuse earlier tails. Tan marks full middle boards and dark ends finish the run. Row widths are schematic.`,
    headers: ["Row", "Start", "Full middle", "End", "Tail after kerf"],
    rows: rows.map((row, i) => [i + 1, f.len(row.start) + (row.source ? ` from row ${row.source}` : " new"), row.middle, row.end ? f.len(row.end) : "—", row.end ? f.len(row.tail) : "—"]),
    note: `${count} rows run ${f.len(run)} each. ${edgeNote} ${seamNote} The order includes ${order.reserve} requested extras plus ${order.spare - order.reserve} from carton rounding. Crosscut ends before ripping edge rows to preserve full-width tails.`,
    warning: count > 2 && rows[0].end ? "This check covers adjacent rows. Inspect two-row repeats, stair-step patterns and any additional joint rules in the product instructions." : "",
    raw: { ...order, count, edge, run, rows, fresh, reused, nearest }
  };
}

const planks = {
  slug: "plank-flooring-calculator",
  name: "Plank Flooring Stagger Calculator",
  description: "Plan staggered flooring rows with minimum end lengths and joint offsets. Track reusable offcuts, edge widths, plank counts and carton cost.",
  intro: "Check the starter for each row before cutting a carton of planks. Follow usable tails from one row to another while keeping short end pieces out of the layout.",
  action: "Plan flooring rows",
  fields: [
    { id: "roomLength", label: "Room length", type: "length", value: 4336, min: 100, max: 50000, group: "Rectangular floor", hint: "Along the planks." },
    { id: "roomWidth", label: "Room width", type: "length", value: 3096, min: 100, max: 50000 },
    { id: "gap", label: "Gap at each wall", type: "length", value: 8, min: 0, max: 100 },
    { id: "length", label: "Plank length", type: "length", value: 1200, min: 200, max: 6000, group: "Planks and product limits" },
    { id: "width", label: "Plank width", type: "length", value: 200, min: 30, max: 1000 },
    { id: "stagger", label: "Minimum stagger", type: "length", value: 300, min: 1, max: 6000, hint: "Between adjacent rows." },
    { id: "minEnd", label: "Minimum end length", type: "length", value: 200, min: 1, max: 6000, hint: "At both ends of each row." },
    { id: "minWidth", label: "Minimum row width", type: "length", value: 50, min: 1, max: 1000 },
    { id: "kerf", label: "Crosscut kerf", type: "length", value: 3, min: 0, max: 20 },
    ...purchaseFields("Planks per carton", 8, 5, 52)
  ],
  solve: planPlanks,
  method: [
    ["Balance the edge rows", "Use the installed face dimensions and product-specific limits. Subtract two wall gaps along each axis. Round clear width divided by plank width up to whole rows. Split the width left after full middle rows equally between both edges. A single row takes the entire clear width."],
    ["Check every run", "Starter + full middle count × plank length + end = clear run. Keep both end pieces at least as long as the entered minimum. Each seam sits at starter + a multiple of plank length. Compare the closest seams in each adjacent pair of rows."],
    ["Reuse the correct end", "A row’s tail equals plank length − end − kerf, floored at zero. Try the oldest acceptable tail at its full length before a fresh starter. Keep the factory end that joins the next plank. Verify the locking profile and discard damaged pieces. Leftovers from cutting fresh starters receive no credit."],
    ["Translate cuts into cartons", "For each row, count a new plank for each middle and end piece plus any new starter. A run within one plank uses one new board per row. Add the selected percentage, round up, then round up again to whole cartons. This greedy schedule is one feasible estimate and may use more stock than other layouts."]
  ],
  example: "A 4,336 × 3,096 mm room with 8 mm gaps leaves 4,320 × 3,080 mm. The 16 rows include two 140 mm edges. Row one uses a 1,200 mm starter, two full middle planks and a 720 mm end. After a 3 mm cut, the 477 mm tail starts row two with a 243 mm end. With 60 new planks and 3 extras, buy 8 cartons of 8 for $416.",
  sources: [["Quick-Step · Balancing rows and staggering joints", "https://int.quick-step.com/en/frequently-asked-questions/vinyl/preparation-and-installation/how-to-start-laying-a-vinyl-floor"], ["Quick-Step · Parquet installation and starter offcuts", "https://int.quick-step.com/-/media/imported%20assets/flooring/e/f/e/qsinstallationewfwaterresistantenpdf222536.ashx?filename=Installation+instructions+Quick-Step+Wood+-+Water+resistant.pdf&rev=87b526517f4f4e4796251a4d7ed49d83&type=original"]],
  related: [["Material list generator", "/material-list-generator/"], ["Multi-room estimating guide", "/learn/multi-room-material-estimate-workflow/"], ["Kerf calculator", "/kerf-calculator/"]],
  app: ["FloorQuote", "/apps/floorquote-flooring-quotes/", "Use your room measurements and confirmed material costs in FloorQuote to include labor and prepare a customer PDF quote."]
};

export const tools = [tile, wallpaper, planks];
