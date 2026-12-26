const length = (id, label, value, min, max, group, hint) => ({ id, label, value, min, max, type: "length", group, hint });
const count = (id, label, value, max) => ({ id, label, value, min: 1, max, type: "integer" });

// Each pattern has at most two bands of parallel strips. Swapping sheet axes also
// swaps the grain-locked part axes, so the second pass only changes cut order.
function pattern(length, width, { part, depth, trim, kerf, rotate }) {
  const fit = (span, size) => Math.floor((span + kerf + 1e-8) / (size + kerf));
  let best = { yield: 0, bands: [] };
  for (const across of [false, true]) {
    const x = (across ? width : length) - 2 * trim;
    const y = (across ? length : width) - 2 * trim;
    if (x <= 0 || y <= 0) continue;
    const w = across ? depth : part;
    const h = across ? part : depth;
    const cols = fit(x, w), turned = fit(x, h);
    const maxRows = cols ? fit(y, h) : 0;
    for (let i = maxRows; i >= 0; i--) {
      const offset = i * (h + kerf);
      const j = rotate && turned ? Math.max(0, fit(y - offset, w)) : 0;
      const capacity = cols * i + turned * j;
      if (capacity <= best.yield) continue;
      const bands = [[0, w, h, cols, i], [offset, h, w, turned, j]].filter(b => b[4]);
      best = { yield: capacity, bands, across };
    }
  }
  return { ...best, length, width };
}

function sheetDrawing(sheet, index, { trim, kerf }) {
  const { length, width, bands, across } = sheet;
  const scale = Math.min(205 / length, 179 / width);
  const cx = index ? 355 : 125, label = index ? "B" : "A";
  const group = bands.map(([offset, w, h, cols, rows], i) => {
    const patternId = label + i;
    return `<defs><pattern id="${patternId}" patternUnits="userSpaceOnUse" width="${w + kerf}" height="${h + kerf}">
      <rect width="${w}" height="${h}" fill="${i ? "#d98643" : "#216451"}" stroke="#faf9f3" stroke-width="${Math.min(1 / scale, w / 8, h / 8)}"/>
      </pattern></defs><g transform="translate(0 ${offset})"><rect width="${cols * (w + kerf) - kerf}" height="${rows * (h + kerf) - kerf}" fill="url(#${patternId})"/></g>`;
  }).join("");
  return `<text x="${cx}" y="28" text-anchor="middle" font-size="19" font-weight="700">Sheet ${label}</text>
    <g transform="translate(${cx - length * scale / 2} ${137 - width * scale / 2}) scale(${scale})">
    <rect width="${length}" height="${width}" fill="#e9d6af" stroke="#8b5e34" stroke-width="${1 / scale}"/>
    <g transform="translate(${trim} ${trim}) ${across ? "matrix(0 1 1 0 0 0)" : ""}">${group}</g></g>
    <text x="${cx}" y="258" text-anchor="middle" font-size="18">${sheet.yield ? sheet.yield + " per sheet" : "No fit"}</text>`;
}

const stock = {
  slug: "sheet-stock-cost-calculator",
  name: "Mixed Sheet Stock Cost Calculator",
  description: "Compare two plywood sizes for repeat panels. Check kerf, edge trim and grain, then price whole sheets separately and together for your order.",
  intro: "A cheaper sheet can cost more per usable panel. Enter two supplier sizes of the same material and compare what you actually have to buy for a run of identical blanks.",
  action: "Compare purchases",
  fields: [
    length("part", "Blank length", 595, 10, 6000, "Repeat blank"),
    length("depth", "Blank width", 395, 10, 6000),
    count("qty", "Blanks required", 17, 10000),
    { id: "rotate", label: "Orientation", type: "select", value: 0, options: [[0, "Lock length to grain"], [1, "Allow 90° turns"]] },
    length("kerf", "Kerf", 3, 0, 20), length("trim", "Trim per edge", 5, 0, 500),
    ...["A", "B"].flatMap((key, i) => [
      length("length" + key, "Length " + key, i ? 1220 : 2440, 50, 6000, "Stock " + key),
      length("width" + key, "Width " + key, 1220, 50, 6000),
      { id: "price" + key, label: "Price per sheet " + key, value: i ? 38 : 65, min: 0.01, max: 100000, type: "money" }
    ])
  ],
  solve(v, f) {
    const a = pattern(v.lengthA, v.widthA, v), b = pattern(v.lengthB, v.widthB, v);
    if (!a.yield && !b.yield) throw new Error("Neither stock fits one blank. Check trim, grain and both sheet dimensions.");
    const order = (na, nb) => ({
      na, nb, capacity: na * a.yield + nb * b.yield,
      cents: na * Math.round(v.priceA * 100) + nb * Math.round(v.priceB * 100),
      area: na * a.width * a.length + nb * b.width * b.length
    });
    // For a fixed A count, extra B sheets cannot improve a positive-price quote.
    const maxA = a.yield ? Math.ceil(v.qty / a.yield) : 0;
    const onlyA = a.yield ? order(maxA, 0) : null;
    const onlyB = b.yield ? order(0, Math.ceil(v.qty / b.yield)) : null;
    let best = onlyA || onlyB;
    if (b.yield) for (let i = 0; i <= maxA; i++) {
      const choice = order(i, Math.max(0, Math.ceil((v.qty - i * a.yield) / b.yield)));
      if (choice.cents < best.cents || (choice.cents === best.cents && choice.area < best.area)) best = choice;
    }
    const remainder = Math.max(0, best.area - v.part * v.depth * v.qty);
    const row = (name, entry) => entry ? [name, entry.na, entry.nb, entry.capacity, f.money(entry.cents / 100)] : [name, "—", "—", "No fit", "—"];
    const layout = (label, sheet) => !sheet.yield ? label + " cannot fit this blank." :
      label + " has " + sheet.bands.map(([, , , cols, rows]) => rows + " × " + cols).join(" plus ") +
      (sheet.across ? " (columns × blanks)." : " (rows × blanks).");
    return {
      metrics: [["Lowest order cost", f.money(best.cents / 100)], ["Buy", best.na + " A + " + best.nb + " B"],
        ["Per requested blank", f.money(best.cents / 100 / v.qty)], ["Outside order", f.area(remainder)]],
      diagram: [a, b].map((s, i) => sheetDrawing(s, i, v)).join(""),
      caption: "Full-sheet capacities, scaled separately. Tan includes trim and unused stock. Orange marks a second strip orientation when present.",
      headers: ["Order", "A", "B", "Capacity", "Total"], rows: [row("A only", onlyA), row("B only", onlyB), row("Best buy", best)],
      note: [layout("A", a), layout("B", b), "Cut " + v.qty + " blanks. The order has room for " + (best.capacity - v.qty) + " more at full yield."].join(" "),
      raw: { a, b, best, remainder }
    };
  },
  method: [
    ["Check the stock first", "Lock the blank length to the sheet length for directional grain. Use interchangeable sheets with the same thickness, grade and face. Length follows the grain. Subtract twice the per-edge trim from each sheet dimension. Include all losses at the perimeter in that trim."],
    ["Count strips in both directions", "For usable span S, blank size d and kerf k, n blanks need n × d + (n − 1) × k. The count is floor((S + k) / (d + k)). We try every number of unturned rows, fill the rest with turned rows if allowed, and repeat for columns. More complex nesting can yield a different count."],
    ["Compare whole orders", "For A and B yields p and q, try 0 through ceil(quantity / p) sheets of A. Each trial needs max(0, ceil((quantity − A × p) / q)) of B. Skip zero-yield sizes. Choose the lowest total sheet price, breaking ties by smaller gross area. Add delivery, labor and taxes separately."],
    ["Read the remainder", "Outside order equals gross purchased area less the requested blanks. It includes kerf, trim and any spare capacity. Inspect remnants before treating them as usable stock."]
  ],
  example: "A run of 17 shelf blanks at 595 × 395 mm uses 3 mm kerf and 5 mm trim per edge. The 2440 × 1220 sheet fits 4 × 3 blanks and the 1220 square fits 2 × 3. One of each covers 18 positions for $65 + $38 = $103. Buying only the larger size requires two sheets at $130.",
  sources: [["Festool · Saw blade cutting widths", "https://www.festoolusa.com/blog/know-how/the-new-saw-blades-from-festool"],
    ["SCIP book · Cutting stock and integer patterns", "https://scipbook.readthedocs.io/en/latest/bpp.html"]],
  related: [["Lay out mixed parts", "/plywood-cut-calculator/"], ["Account for edge banding", "/edge-banding/"], ["Record usable drops", "/offcut-planner/"]],
  app: ["CutList", "/apps/cutlist/", "When the job includes backs, shelves and dividers of different sizes, enter the full part list in CutList to review sheet layouts offline."]
};

function pullDiagram(v, fronts) {
  const scale = Math.min((fronts.length === 2 ? 200 : 410) / v.width, 188 / v.height);
  const w = v.width * scale, h = v.height * scale;
  return fronts.map(({ name, pulls }, i) => {
    const cx = fronts.length === 1 ? 240 : i ? 350 : 130;
    return `<g transform="translate(${cx} 139)">
      <text y="-110" font-size="18" text-anchor="middle" font-weight="700">${name}</text>
      <g transform="translate(${-w / 2} ${-h / 2})">
      <rect width="${w}" height="${h}" fill="#f4e5c7" stroke="#8b5e34" stroke-width="1.5"/>
      <path d="M0 12V0H12" fill="none" stroke="#203e38" stroke-width="4"/>
      ${pulls.map(([a, b]) => `<line x1="${a.x * scale}" y1="${a.y * scale}" x2="${b.x * scale}" y2="${b.y * scale}" stroke="#216451" stroke-width="6"/>
        ${[a,b].map(p => `<circle cx="${p.x * scale}" cy="${p.y * scale}" r="${Math.max(5, v.foot * scale / 2)}" fill="#d98643" stroke="#203e38" stroke-width="1.5"/>`).join("")}`).join("")}
      </g></g>`;
  }).join("") + '<text x="240" y="265" text-anchor="middle" font-size="17">Top left on each face · X right, Y down</text>';
}

const pulls = {
  slug: "cabinet-pull-hole-calculator",
  name: "Cabinet Pull Hole Placement Calculator",
  description: "Mark mirrored cabinet handles or one or two drawer pulls. Check mounting feet against finished edges and export drilling centers from a common datum.",
  intro: "Keep left and right fronts straight at the bench. Get a separate hole map for each door in a pair, or mark single and double pulls on a wide drawer.",
  action: "Map pull holes",
  fields: [
    { id: "mode", label: "Layout", type: "select", value: 0, group: "Finished front", options: [[0,"Door pair · top"],[1,"Door pair · bottom"],[2,"Drawer · one pull"],[3,"Drawer · two pulls"]] },
    count("sets", "Pairs or drawers", 3, 250),
    length("width", "Width per front", 396, 40, 3000),
    length("height", "Height per front", 720, 40, 3000),
    length("offset", "Pull center inset", 110, 1, 3000, "Jig settings", "From selected end of door or top of drawer."),
    { ...length("edge", "From meeting edge", 36, 1, 3000), active: v => v.mode < 2 },
    length("pitch", "Hole spacing", 128, 2, 1800, "Hardware", "Measure center to center."),
    length("foot", "Foot diameter", 14, 1, 150),
    length("bore", "Hole diameter", 5, 0.5, 50),
    length("margin", "Clearance at edge", 5, 0, 500, null, "Minimum from foot rim to finished edge.")
  ],
  solve(v, f) {
    const door = v.mode < 2, half = v.pitch / 2;
    if (v.foot < v.bore) throw new Error("The mounting foot must cover the hole diameter.");
    if (v.pitch < v.foot) throw new Error("The mounting feet overlap. Check the pull spacing and foot size.");
    if (v.mode === 3 && v.width / 2 + 1e-8 < v.pitch + v.foot) throw new Error("The inner feet overlap. Use one pull or reduce the spacing.");
    const centerY = v.mode === 1 ? v.height - v.offset : v.offset;
    const pull = x => [-1, 1].map(sign => ({ x: door ? x : x + sign * half, y: door ? centerY + sign * half : centerY }));
    const fronts = door ? [{ name: "Left door", pulls: [pull(v.width - v.edge)] }, { name: "Right door", pulls: [pull(v.edge)] }]
      : [{ name: "Drawer", pulls: v.mode === 2 ? [pull(v.width / 2)] : [pull(v.width / 4), pull(v.width * 3 / 4)] }];
    const points = fronts.flatMap(front => front.pulls.flat());
    const gap = Math.min(...points.map(p => Math.min(p.x, v.width - p.x, p.y, v.height - p.y))) - v.foot / 2;
    const clearance = Math.abs(gap) < 1e-8 ? 0 : gap;
    if (clearance < v.margin - 1e-8) throw new Error("A foot crosses the edge clearance. Increase the inset or check the front size and spacing.");
    const qty = points.length * v.sets;
    return {
      metrics: [["Holes in batch", qty], ["Pulls", qty / 2], ["Closest foot to edge", f.len(Math.max(0, clearance))], ["Center spacing", f.len(v.pitch)]],
      diagram: pullDiagram(v, fronts), caption: "Face view. Orange points show mounting centers, enlarged for visibility. The dark corner is each front’s origin.",
      headers: ["Front", "Hole", "X from left", "Y from top", "Repeat"],
      rows: fronts.flatMap(front => front.pulls.flat().map(({x,y}, i) => [front.name, i + 1, f.len(x), f.len(y), v.sets])),
      note: (door ? `Read the table from each front’s top left. Both pulls should sit ${f.len(v.edge)} from their meeting edges.` :
        "Measure down from the drawer top. Center each pull on its indicated pair of holes.") + " Confirm " + f.len(v.bore) + " holes against the hardware instructions and test on a scrap front.",
      warning: door && v.edge > v.width / 2 ? "The pulls are closer to the hinge edges than the meeting edges. Confirm the handing." : "",
      raw: { fronts, clearance, qty }
    };
  },
  method: [
    ["Establish one origin per front", "Face the installed cabinet. Measure X rightward and Y downward from the top left of each finished front. Use one leaf width W, height H and the screw spacing P measured on the pull. Overall handle length can differ from P."],
    ["Mirror a vertical pair", "With meeting-edge distance E, the left leaf uses X = W − E and the right uses X = E. For inset I the midpoint is Y = I from the top or H − I from the bottom. Place holes at Y ± P/2."],
    ["Center one or two horizontal pulls", "One drawer pull uses X = W/2. Two use W/4 and 3W/4. Mark each pair at X ± P/2 and Y = I. Check the back of the front for box rails and screw access."],
    ["Check bearing space", "The nearest edge distance is min(X, W − X, Y, H − Y) less half the round foot diameter. The check assumes flat faces and circular feet. Confirm molded profiles, pull overhang, door swing, screw length and any existing bores separately."]
  ],
  example: "For three pairs of 396 × 720 mm doors, mark a 128 mm pull 36 mm from each meeting edge and 110 mm down. The two X settings are 360 and 36 mm. The Y marks are 110 ± 64 = 46 and 174 mm. A 14 mm foot leaves 29 mm at the closest edge. Six pulls need 12 holes.",
  sources: [["Kreg · Adjustable guides and edge references", "https://www.kregtool.com/shop/cabinet-solutions/cabinet-drawer-shelf-jigs/cabinet-hardware-jig/KHI-PULL.html"],
    ["Amerock · Door and drawer center spacings", "https://www.amerock.com/cabinet-hardware-installation-template-installation--template"]],
  related: [["Map concealed hinges", "/door-installation/"], ["Check drawer fit", "/drawer-fit/"], ["Size replacement doors", "/cabinet-refacing/"]],
  app: ["Casework", "/apps/casework-cabinet-cut-lists/", "For a whole cabinet order, use Casework to prepare the parts list, sheet layout and purchasing summary. Keep this hole schedule with the finished fronts."]
};

export const tools = [stock, pulls];
