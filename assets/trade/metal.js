// All development lengths are in mm. Never round a mark before locating the next one.
const pi = Math.PI;
// A flush outlet can differ from zero by a few ulps after inch conversion.
const snapZero = n => Math.abs(n) < 1e-9 ? 0 : n;
const degrees = (rad, f) => `${f.num(rad * 180 / pi, rad < 0.01 ? 6 : 4)}°`;
const quantity = { id: "qty", label: "Fittings", type: "integer", value: 2, min: 1, max: 10000 };
const squareToRound = ["Offset square-to-round example", "/apps/ductlab-hvac-duct-layout/square-to-round-example/"];
const ductLab = ["DuctLab", "/apps/ductlab-hvac-duct-layout/"];
const label = (x, y, text) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="19" font-weight="600" fill="#203e38">${text}</text>`;

// Center the cut sector about its bisector. For sweeps over 180° the two
// side extrema are on the outer arc, no longer at the ends of the arc.
function sectorEnvelope(outer, inner, slant, angle) {
  const half = angle / 2;
  const width = 2 * outer * Math.sin(Math.min(pi / 2, half));
  const height = half > pi / 2 ? outer * (1 - Math.cos(half)) : slant + 2 * inner * Math.sin(half / 2) ** 2;
  return { width, height };
}

function sectorDiagram({ outer, inner, slant, angle, netAngle, width, height }, f) {
  const scale = Math.min(424 / width, 192 / height);
  const y = 140 - height * scale / 2;
  // sin²(t/2) avoids cancellation for a nearly cylindrical reducer.
  const point = (r, t) => `${240 + r * scale * Math.sin(t)} ${y + scale * ((r === inner ? slant : 0) + 2 * r * Math.sin(t / 2) ** 2)}`;
  function band(start, end, fill) {
    const large = end - start > pi ? 1 : 0;
    return `<path d="M${point(outer, start)} A${outer * scale} ${outer * scale} 0 ${large} 1 ${point(outer, end)}
      L${point(inner, end)} A${inner * scale} ${inner * scale} 0 ${large} 0 ${point(inner, start)} Z"
      fill="${fill}" stroke="#216451" stroke-width="2" stroke-linejoin="round"/>`;
  }
  const half = angle / 2;
  return `${label(240, 26, `One panel · ${degrees(angle, f)}`)}
    <rect x="${240 - width * scale / 2}" y="${y}" width="${width * scale}" height="${height * scale}" fill="none" stroke="#203e38" stroke-dasharray="6 5"/>
    ${band(-half, netAngle - half, "#e9d6af")}
    ${angle > netAngle ? band(netAngle - half, half, "#d98643") : ""}
    ${label(240, 266, `${f.len(width)} × ${f.len(height)}`)}`;
}

const reducer = {
  slug: "round-reducer-calculator",
  name: "Round Reducer Flat Pattern Calculator",
  description: "Develop a concentric round duct reducer as one or more sectors. Get both swing radii, arc lengths, tapered seam overlap and panel blank size.",
  intro: "Use the two layout diameters and axial length to unfold a concentric taper. Compare one large blank with several identical panels before ordering sheet.",
  action: "Develop reducer pattern",
  fields: [
    { id: "large", label: "Large diameter", value: 400, min: 10, max: 10000, type: "length", group: "Concentric openings" },
    { id: "small", label: "Small diameter", value: 200, min: 5, max: 10000, type: "length" },
    { id: "run", label: "Axial length", value: 240, min: 1, max: 10000, type: "length", hint: "Perpendicular distance between ends" },
    { id: "panels", label: "Panels per fitting", value: 2, min: 1, max: 12, type: "integer", group: "Equal sectors" },
    { id: "lap", label: "Lap at large end", value: 20, min: 0, max: 300, type: "length", hint: "Extra arc per panel. Use 0 for net." },
    quantity
  ],
  solve({ large, small, run, panels, lap, qty }, f) {
    const drop = (large - small) / 2;
    if (drop <= 0) throw new Error("The large diameter must exceed the small one. Equal ends form a cylinder.");
    const slant = Math.hypot(drop, run);
    const outer = large * slant / (2 * drop);
    const inner = small * slant / (2 * drop);
    const largeArc = pi * large / panels;
    const smallArc = pi * small / panels;
    const smallLap = lap * small / large;
    const netAngle = largeArc / outer;
    const angle = netAngle + lap / outer;
    if (netAngle < 1e-8) throw new Error("These ends are too close in size to resolve a sector. Check the taper and diameter precision.");
    if (lap >= largeArc) throw new Error("The lap would cover an entire panel. Reduce the lap or use fewer panels.");
    if (angle >= 2 * pi) throw new Error("The lap would close the full circle. Split the fitting into more panels or reduce the lap.");
    const { width, height } = sectorEnvelope(outer, inner, slant, angle);
    const net = slant * (largeArc + smallArc) / 2;
    const area = net + slant * (lap + smallLap) / 2;
    const count = qty * panels;
    const raw = { outer, inner, slant, netAngle, angle, width, height, largeArc, smallArc, smallLap, count, net, area, total: area * count };
    return {
      metrics: [["Cut angle per panel", degrees(angle, f)], ["Outer radius", f.len(outer)], ["Inner radius", f.len(inner)], ["Batch area", f.area(raw.total)]],
      diagram: sectorDiagram(raw, f),
      caption: `Dashed rectangle shows the stock footprint at this orientation. ${lap ? "Copper marks one tapered lap. Check the smaller overlap at the throat." : "The two radial edges have no lap."}`,
      headers: ["Per panel", "Net", "With lap"],
      rows: [
        ["Sweep", degrees(netAngle, f), degrees(angle, f)],
        ["Large arc", f.len(largeArc), f.len(largeArc + lap)],
        ["Small arc", f.len(smallArc), f.len(smallArc + smallLap)],
        ["Slant edge", f.len(slant), f.len(slant)],
        ["Sheet area", f.area(net), f.area(area)]
      ],
      note: `Plan ${count} ${count === 1 ? "blank" : "identical blanks"}. Round the ${f.len(width)} × ${f.len(height)} footprint up and allow for trim. ${lap ? `The lap narrows to ${f.len(smallLap)} at the small end.` : "Add any required seam stock separately."} Check the pattern against both opening circumferences.`,
      warning: outer > 10000 ? `The swing center is over ${f.len(10000)} away. Check the layout in CAD or use a full-size template before cutting.` : "",
      raw
    };
  },
  method: [
    ["Locate the swing center", "Use developed diameters D and d on the same reference surface, adjusted for your material and joint. For axial run L and radial change Δ = (D − d)/2, slant s = √(L² + Δ²). Similar triangles give outer radius R = Ds/(2Δ) and inner radius r = ds/(2Δ). Both arcs share a center."],
    ["Split and check the seam", "For n panels the net angle in radians is πD/(nR). Add lap/R, then multiply by 180/π for degrees. A radial extension at the large arc gives just lap × d/D at the small arc. Use zero and detail the seam separately for a constant-width lock."],
    ["Check stock before cutting", "Panel area equals slant times the average of its two cut arcs. Batch area multiplies by panels and quantity. The dashed footprint bounds the sector with its bisector vertical. Sheet nesting, end collars, edge trim and cutting losses need separate allowances. Eccentric reducers need a different development."]
  ],
  example: "For two 400 to 200 mm reducers with a 240 mm run, the radial change is 100 mm and the slant is 260 mm. Swing at 520 and 260 mm. Two panels per reducer give 69.2308° each before lap. Adding 20 mm along each outer arc raises that to 71.4345° and adds 10 mm inside. Four cut sectors total about 0.506 m².",
  sources: [
    ["BCcampus · Radial line pattern development", "https://pressbooks.bccampus.ca/pressbookbccampussmlt1/part/radial-line/"],
    ["BCcampus · Frustum of a cone", "https://pressbooks.bccampus.ca/pressbookbccampussmlt1/chapter/frustum-of-a-cone/"]
  ],
  related: [["Duct sizing from CFM", "/duct-size-calculator/"], squareToRound, ["Rectangular duct transition", "/rectangular-duct-transition-calculator/"], ["Sheet calculator", "/sheet-calculator/"]],
  app: [...ductLab, "For jobs that also need elbows or square-to-round fittings, use DuctLab to organize those parts, estimate stock and prepare a job PDF."]
};

// A face's perpendicular displacement sets its true span. The shift along
// the base only moves the outlet start, so it changes edges but not area.
function face(name, inlet, outlet, shift, normal, run) {
  const span = Math.hypot(run, normal);
  const min = Math.min(0, shift);
  const max = Math.max(inlet, shift + outlet);
  return {
    name, inlet, outlet, shift, span, min, width: max - min,
    startEdge: Math.hypot(span, shift), endEdge: Math.hypot(span, shift + outlet - inlet),
    area: (inlet + outlet) * span / 2
  };
}

function transitionDiagram(faces, f) {
  const scale = Math.min(...faces.map(p => Math.min(194 / p.width, 86 / p.span)));
  return faces.map((p, i) => {
    const cx = 120 + 240 * (i % 2);
    const cy = 84 + 138 * Math.floor(i / 2);
    const x = cx - (p.min + p.width / 2) * scale;
    const out = x + p.shift * scale;
    const top = cy - p.span * scale / 2;
    const bottom = cy + p.span * scale / 2;
    return `${label(cx, cy - 56, `${p.name} · ${f.len(p.span)}`)}
      <path d="M${x} ${bottom} h${p.inlet * scale} L${out + p.outlet * scale} ${top} H${out} Z" fill="#e9d6af" stroke="#203e38" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M${x} ${bottom} h${p.inlet * scale}" stroke="#216451" stroke-width="5"/>
      <path d="M${out} ${top} h${p.outlet * scale}" stroke="#d98643" stroke-width="5"/>`;
  }).join("");
}

const transition = {
  slug: "rectangular-duct-transition-calculator",
  name: "Rectangular Duct Transition Calculator",
  description: "Lay out all four faces of an offset rectangular duct transition. Get true spans, outlet marks, corner lengths and sheet area for a batch.",
  intro: "Lay four flat panels side by side to see how an offset changes their shapes. Look from the inlet toward the outlet when entering both center shifts.",
  action: "Lay out four faces",
  fields: [
    { id: "w", label: "Inlet width", value: 600, min: 10, max: 10000, type: "length", group: "Parallel openings" },
    { id: "h", label: "Inlet height", value: 400, min: 10, max: 10000, type: "length" },
    { id: "wo", label: "Outlet width", value: 400, min: 10, max: 10000, type: "length" },
    { id: "ho", label: "Outlet height", value: 300, min: 10, max: 10000, type: "length" },
    { id: "run", label: "Axial length", value: 300, min: 1, max: 20000, type: "length", group: "Outlet position" },
    { id: "x", label: "Horizontal shift", value: 120, min: -10000, max: 10000, type: "length", hint: "Positive right, negative left" },
    { id: "y", label: "Vertical shift", value: -70, min: -10000, max: 10000, type: "length", hint: "Positive up, negative down" },
    { ...quantity, group: "Takeoff" },
    { id: "extra", label: "Extra stock", value: 10, min: 0, max: 100, type: "percent", hint: "Budget only. Verify actual seams." }
  ],
  solve({ w, h, wo, ho, x, y, run, qty, extra }, f) {
    const left = snapZero(x + (w - wo) / 2), right = snapZero(x - (w - wo) / 2);
    const bottom = snapZero(y + (h - ho) / 2), top = snapZero(y - (h - ho) / 2);
    const faces = [
      face("Top", w, wo, left, top, run), face("Bottom", w, wo, left, bottom, run),
      face("Left", h, ho, bottom, left, run), face("Right", h, ho, bottom, right, run)
    ];
    const center = Math.hypot(run, x, y);
    const net = faces.reduce((sum, p) => sum + p.area, 0);
    const total = net * qty * (1 + extra / 100);
    return {
      metrics: [["Net per fitting", f.area(net)], ["Center travel", f.len(center)], ["Panels", String(4 * qty)], ["Batch with extra", f.area(total)]],
      diagram: transitionDiagram(faces, f),
      caption: "All faces use one scale. Green marks the inlet and copper the outlet. Labels give the perpendicular distance between these edges. Measure across top and bottom faces from the left, and across side faces from the bottom.",
      headers: ["Face", "Inlet", "Outlet marks", "True span", "Net area"],
      rows: faces.map(p => [p.name, f.len(p.inlet), `${f.len(p.shift)} → ${f.len(snapZero(p.shift + p.outlet))}`, f.len(p.span), f.area(p.area)]),
      note: `Check paired corner seams before adding allowances. Left to right, the top corners run ${f.len(faces[0].startEdge)} and ${f.len(faces[0].endEdge)}. The bottom pair run ${f.len(faces[1].startEdge)} and ${f.len(faces[1].endEdge)}. The net batch uses ${f.area(net * qty)}.`,
      raw: { faces, net, total, center }
    };
  },
  method: [
    ["Set the outlet marks", "Use parallel, untwisted openings on one reference surface. Set zero at the start of each inlet edge. Measure along a parallel line one true span away. For top and bottom panels the outlet starts at x + (inlet width − outlet width)/2. For side panels it starts at y + (inlet height − outlet height)/2. Add the outlet edge length for the second mark. Negative marks extend past zero."],
    ["Separate span from corner length", "For the top, normal shift p = y + (outlet height − inlet height)/2. Reverse the size term for the bottom. Use x and widths for right and left respectively. With axial length L, span s = √(L² + p²). Each corner joins matching endpoints, so its length is √(s² + endpoint shift²). Center travel is √(L² + x² + y²)."],
    ["Estimate four separate faces", "Each trapezoid contributes (inlet edge + outlet edge) × s/2. Multiply the sum by quantity and (1 + extra/100). This allowance budgets area only. Lay out joint stock, end connections, gauge corrections and sheet nesting separately. Verify the fitting against the approved duct design."]
  ],
  example: "Reduce a 600 × 400 mm duct to 400 × 300 mm over 300 mm. Move the outlet 120 mm right and 70 mm down. The top drops 120 mm, giving a 323.11 mm span. Mark its outlet at 220 and 620 mm. The four faces total 0.5473 m². Two fittings with 10% extra need about 1.204 m² before checking sheet layout.",
  sources: [
    ["BCcampus · Duct fittings, transitions without seams", "https://pressbooks.bccampus.ca/ductfittings/chapter/transitions/"],
    ["BCcampus · True lengths from plan view", "https://pressbooks.bccampus.ca/pressbookbccampussmlt1/part/triangulation/"]
  ],
  related: [["Duct sizing from CFM", "/duct-size-calculator/"], squareToRound, ["Round reducer flat pattern", "/round-reducer-calculator/"], ["U-channel flat pattern", "/u-channel-flat-pattern-calculator/"]],
  app: [...ductLab, "Enter the openings and center offsets in DuctLab to save the transition with the rest of a job, total material costs and share a fitting PDF."]
};

function channelDiagram({ base, left, right, thickness, radius }, { flat, first, second, allowance }, f) {
  const scale = Math.min(408 / base, 110 / Math.max(left, right));
  const w = base * scale, t = thickness * scale;
  const r = radius * scale, outside = r + t;
  const a = left * scale, b = right * scale;
  const flatScale = 424 / flat;
  return `${label(240, 25, `Outside base · ${f.len(base)}`)}
    <g transform="translate(${240 - w / 2} 150)">
      <path d="M0 ${-a} V${-outside} A${outside} ${outside} 0 0 0 ${outside} 0 H${w - outside} A${outside} ${outside} 0 0 0 ${w} ${-outside}
        V${-b} h${-t} V${-outside} A${r} ${r} 0 0 1 ${w - outside} ${-t} H${outside} A${r} ${r} 0 0 1 ${t} ${-outside} V${-a} Z"
        fill="#216451" stroke="#203e38" stroke-width="1.5"/>
    </g>
    <rect x="28" y="183" width="424" height="48" stroke="#216451" stroke-width="2" fill="#e9d6af"/>
    ${[first, second].map(mark => `<g transform="translate(${28 + mark * flatScale} 0)">
       <rect x="${-allowance * flatScale / 2}" y="184" width="${allowance * flatScale}" height="46" fill="#d98643"/>
       <path d="M0 174 V240" stroke="#203e38" stroke-width="2" stroke-dasharray="5 3"/></g>`).join("")}
    ${label(240, 266, `Flat width · ${f.len(flat)}`)}`;
}

const channel = {
  slug: "u-channel-flat-pattern-calculator",
  name: "U-Channel Flat Pattern Calculator",
  description: "Calculate the flat width and both bend marks for a sheet metal U-channel from outside dimensions, K-factor or a measured 90° bend deduction.",
  intro: "Start from the finished outside dimensions of an open channel with two 90° bends. Mark both bends from the same edge and check the blank against a test piece.",
  action: "Calculate flat width",
  fields: [
    { id: "base", label: "Outside base width", value: 100, min: 1, max: 6000, type: "length", group: "Finished profile" },
    { id: "left", label: "Left outside height", value: 45, min: 1, max: 3000, type: "length" },
    { id: "right", label: "Right outside height", value: 35, min: 1, max: 3000, type: "length" },
    { id: "thickness", label: "Sheet thickness", value: 1.5, min: 0.1, max: 25, type: "length", group: "Two matching bends" },
    { id: "radius", label: "Inside radius", value: 2, min: 0.05, max: 500, type: "length" },
    { id: "k", label: "K-factor", active: v => !(v.measured > 0), value: 0.4, min: 0, max: 1, type: "number" },
    { id: "measured", label: "Measured deduction", value: 0, min: 0, max: 300, type: "length", hint: "Per bend. Zero uses K-factor." },
    { id: "run", label: "Channel length", value: 1200, min: 1, max: 20000, type: "length", group: "Batch blanks" },
    { ...quantity, label: "Channels", value: 6 }
  ],
  solve(v, f) {
    const { base, left, right, thickness, radius, k, measured, run, qty } = v;
    const setback = radius + thickness;
    if (Math.min(left, right) <= setback + 1e-9) throw new Error("Both outside heights must exceed inside radius plus thickness. Leave a straight leg after each bend.");
    if (base <= 2 * setback + 1e-9) throw new Error("The outside base needs more than twice the sum of inside radius and thickness for a straight web.");
    const allowance = measured ? 2 * setback - measured : pi / 2 * (radius + k * thickness);
    const effectiveK = measured ? snapZero((2 * allowance / pi - radius) / thickness) : k;
    if (effectiveK < -1e-9 || effectiveK > 1 + 1e-9) throw new Error("This deduction implies a K-factor outside 0–1. Check the single-bend test, radius and thickness.");
    const deduction = 2 * setback - allowance;
    const flat = left + base + right - 2 * deduction;
    const first = left - deduction / 2;
    const second = flat - right + deduction / 2;
    const total = flat * run * qty;
    const raw = { flat, first, second, setback, allowance, deduction, effectiveK, total };
    return {
      metrics: [["Flat width", f.len(flat)], ["Allowance per bend", f.len(allowance)], ["Deduction per bend", f.len(deduction)], ["Batch area", f.area(total)]],
      diagram: channelDiagram(v, raw, f),
      caption: "Folded section above, flat strip below at a separate scale. Copper shows the curved stock developed flat. Dashed lines mark the middle of each bend zone.",
      headers: ["Bend", "Start", "Center", "End"],
      rows: [first, second].map((mark, i) => [i ? "Right" : "Left", f.len(mark - allowance / 2), f.len(mark), f.len(mark + allowance / 2)]),
      note: `${measured ? `The measured deduction overrides the entered K-factor and implies K ≈ ${f.num(effectiveK, 4)}.` : `Using K = ${f.num(k, 4)} with a setback of ${f.len(setback)}.`} Plan ${qty} × ${f.len(flat)} by ${f.len(run)}. Mark both centers from the left edge and check their spacing of ${f.len(second - first)}.`,
      raw
    };
  },
  method: [
    ["Measure to virtual corners", "Extend the outer faces until they intersect. Use those corners for the two leg heights and outside base. Both bends use the same inside radius R and thickness T. Each 90° outside setback S = R + T. The straight web between bends is base − 2S."],
    ["Use one source for bend data", "The neutral line sits K × T from the inside surface. Each bend allowance BA = π(R + KT)/2. Bend deduction BD = 2S − BA. To use a matching 90° test coupon instead, subtract its original flat width from the sum of its two finished outside legs and enter that one-bend deduction."],
    ["Locate both marks", "Flat width F = left + base + right − 2BD. From the flat left edge, mark left − BD/2 and F − right + BD/2. The tangents are BA/2 to either side. Confirm die clearance, minimum flange and springback on the actual brake. The batch area excludes trim and cutting waste."]
  ],
  example: "A 100 mm base with 45 and 35 mm legs totals 180 mm outside. With 1.5 mm sheet, a 2 mm inside radius and K = 0.4, each bend uses 4.084 mm and deducts 2.916 mm. The blank is 174.168 mm wide. Mark 43.542 and 140.626 mm from the left. Six 1200 mm lengths total about 1.254 m².",
  sources: [
    ["SendCutSend · Calculating bend allowance and bend deduction", "https://sendcutsend.com/blog/guide-to-calculating-bend-allowance-and-bend-deduction/"],
    ["SOLIDWORKS · K-factor and bend allowance", "https://help.solidworks.com/2015/English/SolidWorks/sldworks/c_K_Factor.htm"]
  ],
  related: [["Rectangular duct transition", "/rectangular-duct-transition-calculator/"], ["Sheet calculator", "/sheet-calculator/"], ["Conversion calculator", "/conversion/"]],
  app: ["FlashingLab", "/apps/flashinglab-sheet-metal/", "Use FlashingLab to compare a U-channel with a custom profile, add material and labor rates, and share the flat pattern and bend schedule in a PDF."]
};

export const tools = [reducer, transition, channel];
