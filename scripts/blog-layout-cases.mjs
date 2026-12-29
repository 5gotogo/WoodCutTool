import { presets, planCloset } from "../assets/closet-layout-core.js";
import { calculate, sampleProject } from "../assets/drawer-fit-core.js";
import { validateProject } from "../assets/cut-handoff-model.js";
import { handoffMarkup } from "./cut-handoff-data.mjs";
import { mixedCabinet } from "./plywood-examples.mjs";

// All sizes in the list and in the calculator copy come from the same project.
// These are planning exercises, not customer builds or structural designs.
function layout(unit, stock, parts, note) {
  const metric = unit === "mm";
  return validateProject({
    version: 1, scenario: "none", unit,
    groups: stock.map(([id, thickness, material, price = 0, trim = 0]) => ({
      id, material, thickness, sheetLength: metric ? 2440 : 96, sheetWidth: metric ? 1220 : 48,
      kerf: metric ? 3.2 : .125, trim, price, allowRotate: false,
    })),
    parts: parts.map(([label, length, width, qty, group = stock[0][0]]) =>
      ({ label, length, width, qty, group, allowRotate: false })),
    exclusions: [note, "Rectangular panel study only. Verify finished dimensions, grain, joints and edge allowances before ordering."],
  });
}

const reachIn = planCloset(presets["reach-in"]);
const drawer = calculate(sampleProject());
const inchPly = [["case", .75, "Plywood"]];
const mmPly = [["case", 18, "Plywood"]];
export const layoutCases = {
  "closet-shelving-cut-list-planner": {
    label: "Closet · seven shelves", title: "How a 1,810 mm opening gives three different shelf lengths",
    intro: "The reach-in example has readings of 1,824, 1,810 and 1,816 mm. Use the narrowest reading. Reserve 32 mm on the left and 36 mm on the right. Three bays share four 18 mm uprights, so the clear width is 1,810 − 32 − 36 − 72 = 1,670 mm.",
    check: "Assign 620 mm and 450 mm to the first two bays. That leaves 600 mm for the last one. A 2 mm total fitting gap makes the blanks 618, 448 and 598 mm long. The 20 mm setback takes shelf depth from 520 to 500 mm. Counting two sides for every bay would add two unnecessary uprights and shrink the last opening by 36 mm.",
    project: layout("mm", mmPly, reachIn.parts.map(p => [p.part, p.length, p.depth, p.quantity]),
      "Reach-in example. The two wall fillers, hardware, doors, rails and edging are outside this panel list."),
    link: ["/closet-layout/#planner", "Change the reach-in openings and bay widths"],
  },
  "drawer-box-plywood-cut-list": {
    label: "Drawers · three boxes", title: "A 500 mm cabinet opening leaves a 450 mm crosspiece",
    intro: "In the three-drawer example, the opening measures 500 mm at the front, middle and back. The sample slide setup calls for 13 mm on each side. That leaves 474 mm outside the box. Two 12 mm sides run the full 500 mm length, so the pieces between them measure 474 − 24 = 450 mm.",
    check: "A 6 mm bottom sits underneath each box. For a finished height of 150 mm, the four wall pieces are 144 mm high. This gives twelve wall pieces and three bottoms across the three boxes. Keep the decorative fronts separate. If the bottom fits a groove, the applied-bottom dimensions will be wrong. Confirm the slide maker’s clearances and the joint on a test assembly before repeating the box.",
    project: layout("mm", [["walls",12,"Box plywood"],["bottom",6,"Bottom plywood"]],
      drawer.parts.filter(p => p.part !== "Decorative front").map(p => [p.part,p.length,p.width,p.qty,p.thickness === 6 ? "bottom" : "walls"]),
      "Three butt-jointed boxes with applied bottoms. Example slide allowances only. Excludes pulls, slides and separate decorative fronts."),
    link: ["/drawer-fit/#planner", "Check all three slide measurements in Drawer Fit"],
  },
  "cabinet-door-panel-layout-grain": {
    label: "Doors · grain and trim", title: "Will two 604 mm door blanks fit side by side?",
    intro: "Mark the top edge of both 796 × 604 mm blanks along the same sheet end. The first dimension follows the long grain direction. Trimming 4 mm from each side of a 1,220 mm sheet leaves 1,212 mm across. Two 604 mm widths plus one 3.2 mm kerf take 1,211.2 mm. The remaining 0.8 mm is the entire width margin.",
    check: "Increase each blank to 605 mm and the row needs 1,213.2 mm. The pieces can still fit one after another down the sheet, but that loses the original side-by-side pairing. A rotation lock keeps the grain direction. It cannot reserve an adjacent pair or align a figure. Check the actual position and label each blank left or right before relying on the diagram.",
    project: layout("mm", [["doors",18,"Veneered plywood",0,4]], [["Left door",796,604,1],["Right door",796,604,1]],
      "Length follows the sheet grain. The tool cannot enforce adjacency or a continuous figure. Check the pair manually."),
    link: ["/veneer-layout/", "Check matching and trimming for sequenced veneer"],
  },
  "cutlist-first-plywood-project-checklist": {
    label: "First project · open cube", title: "Check a five-panel storage cube against the sketch",
    intro: "Draw a front view 24 inches wide and 18 inches tall. Make the two sides full height and place the top, shelf and bottom between them. For this exercise all five rectangles are 12 inches deep. The two sides use ¾ inch each, leaving 24 − 1½ = 22½ inches across the inside.",
    check: "Read the width back from the list. One left side, one horizontal panel and one right side add up to ¾ + 22½ + ¾ = 24 inches. If the actual stock measures 11/16 inch, the same outside width calls for 22⅝ inch horizontals. Change all three together. A change to the sheet thickness field alone will not recalculate a finished panel length. This exercise covers rectangles only. The back, edge details, joining method and shelf support still need a separate plan.",
    project: layout("in", inchPly, [["Full height side",18,12,2],["Top, shelf and bottom",22.5,12,3]],
      "Open cube geometry only. Butt joints, full sides and three panels between the sides. No back, joinery allowance or hardware."),
    link: ["/examples/bookshelf-cut-list/", "Compare the parts in a bookshelf layout"],
  },
  "one-sheet-plywood-project-planner": {
    label: "One sheet · a tight fit", title: "Why two 48 × 25 inch panels need a second sheet",
    intro: "Both panels cover 2,400 square inches, just over half of a 96 × 48 inch sheet. Keep the 48 inch dimension along the grain. Across the sheet, two 25 inch widths need 50⅛ inches including the kerf. Along the sheet, two 48 inch lengths need 96⅛ inches. Neither pair fits even with no edge trim.",
    check: "If the design allows a shorter length, try 47¾ inches for both panels. The long row now takes 95⅝ inches including the gap, leaving ⅜ inch. A ¼ inch trim at both ends uses ½ inch, so that version fails again. Change one input at a time and record whether the shorter dimension, the trim or the grain rule is fixed by your project.",
    project: layout("in", inchPly, [["Long panel",48,25,2]],
      "Two fixed-orientation panels. Reducing final length changes the design. Verify the revised fit separately."),
    link: ["/one-sheet-projects/", "Browse examples that fit a single sheet"],
  },
  "sheet-goods-estimator-before-home-center": {
    label: "Shopping · two thicknesses", title: "Separate a thin back from the cabinet parts before shopping",
    intro: "Suppose you have two 32 × 15 inch sides and three 22½ × 15 inch horizontals for an open cabinet. They use ¾ inch plywood. The applied 32 × 24 inch back uses ¼ inch stock. The parts have only 2,740.5 square inches of combined area, but a single sheet cannot supply both thicknesses.",
    check: "At example full-sheet prices of $58 and $24, the materials total $82 before tax, hardware and edging. A sound 34 × 26 inch offcut of the correct ¼ inch stock could cover the back. Check its usable edges and orientation. If it qualifies, remove the back from the buying list, label that offcut for this cabinet and keep the part on the build list. The new sheet purchase drops to $58.",
    project: layout("in", [["box",.75,"Cabinet plywood",58],["back",.25,"Backing plywood",24]],
      [["Side",32,15,2],["Top, shelf and bottom",22.5,15,3],["Applied back",32,24,1,"back"]],
      "Illustrative prices in USD per full sheet before tax. Backing is a separate material. No edging or hardware included."),
    link: ["/offcut-planner/", "Check whether an offcut can supply the back"],
  },
  "how-to-batch-cut-repeated-parts": {
    label: "Batching · eight rails", title: "Can eight identical rails come from one strip?",
    intro: "A strip 96 inches long looks like eight 12 inch lengths on paper. Seven internal gaps at ⅛ inch raise the minimum to 96⅞ inches. Even without an end allowance you need at least one rail in a second row. Both rows can still come from a single sheet.",
    check: "Try a design length of 11⅞ inches. Eight lengths plus the same seven gaps use 95⅞ inches. Only ⅛ inch remains across the entire run. If the design must stay at 12 inches, keep the second row and label its rail as part of the same batch. The sheet count alone will not reveal the difference.",
    project: layout("in", inchPly, [["Rail",12,3.5,8]], "Minimum spacing study. Grain locked along the 96 inch direction. A row is a layout check, not a machining sequence."),
    link: ["/kerf-calculator/", "Check the loss on a repeated run"],
  },
  "plywood-cost-breakdown-by-project": {
    label: "Budget · full sheets", title: "Why a $97 sheet purchase uses about $33 in panel area",
    intro: "The calculator’s two-material wall cabinet uses two sides, a top, a bottom, two shelves and a thinner back. The six thicker parts total 1,903.5 square inches. The back adds 900 square inches in its own material. Each stock sheet has 4,608 square inches.",
    check: "At $65 per thick sheet and $32 per thin sheet, the area shares are about $26.85 and $6.25. The $33.10 total is useful for allocating material between jobs only when the rest is genuinely reusable. If you have to buy both full sheets, the checkout amount is $97 before tax. Keep those figures in different columns and record the actual leftovers before crediting a second job.",
    project: mixedCabinet,
    link: ["/examples/wall-cabinet-cut-list/", "Review the original wall cabinet dimensions"],
  },
  "how-thick-plywood-for-shelves": {
    label: "Shelf fit · measured stock", title: "What changes when the sides measure 18 mm?",
    intro: "For a 900 mm outside cabinet width, two 18 mm sides leave an 864 mm inside opening. A removable shelf with a 2 mm total allowance would be 862 mm long. If the actual sides measure 17.5 mm, the same cabinet has an 865 mm opening. That changes the target shelf length to 863 mm.",
    check: "Measure the assembled opening at the shelf position before repeating four blanks. A thickness change in the shelf itself also changes the clear space above it. This comparison addresses fit only. Shelf loading, stiffness, support spacing and edge reinforcement need their own checks.",
    project: layout("mm", mmPly, [["Removable shelf",862,300,4]], "Shelf blanks only, with 2 mm total fitting allowance. Excludes sides, supports, edging and load checks."),
    link: ["/shelf-spacing-calculator/", "Check the clear gaps between shelves"],
  },
};

export function layoutPanel(slug) {
  const item = layoutCases[slug];
  if (!item) return "";
  const { project: p } = item;
  const groups = p.groups.map(g => {
    const rows = p.parts.filter(part => part.group === g.id);
    const stock = `${g.sheetLength} × ${g.sheetWidth} ${p.unit}, ${g.thickness} ${p.unit} thick`;
    return `<h3>${g.material} · ${stock}</h3>
        <ul>${rows.map(row => `<li>${row.label} · ${row.qty} at ${row.length} × ${row.width} ${p.unit}</li>`).join("")}</ul>`;
  }).join("\n");
  const stock = p.groups[0];
  return `<section class="article-application-panel" id="worked-layout" data-worked-layout>
        <p class="eyebrow">Worked layout · ${item.label}</p>
        <h2>${item.title}</h2>
        <p>${item.intro}</p>
        ${groups}
        <p>${stock.kerf} ${p.unit} kerf · ${stock.trim} ${p.unit} trim per edge · ${stock.allowRotate ? "Rotation allowed" : "Rotation locked"}</p>
        <p>${item.check}</p>
        <p><a href="${item.link[0]}">${item.link[1]} →</a></p>
      </section>
      ${handoffMarkup(p)}`;
}
