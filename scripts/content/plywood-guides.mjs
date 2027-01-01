import { panelSource, panelWeightChart } from "../panel-weights.mjs";

const common = {
  category: "CutList",
  accent: "cutlist",
  modifiedDate: "2027-01-01",
  readTime: "4 min",
  useGenericTranslation: false
};
const apa = ["APA Panel Design Specification", panelSource, "D510F, September 2020. Table 13 lists approximate weights by performance category in separate plywood and OSB columns."];
const gp = ["Georgia-Pacific Plytanium rated sheathing", "https://www.buildgp.com/product/plytanium-plywood-rated-sheathing", "Compare the manufacturer’s performance category with the panel thickness listed for this specific product."];
const columbia = ["Columbia Forest Products core guide", "https://cdn.columbiaforestproducts.com/Columbia-Core-Guide-91224.pdf#page=2", "Compare veneer cores, crossbands, face preparation and the manufacturer’s weight example."];
const lifting = ["NIOSH lifting assessment", "https://www.cdc.gov/niosh/ergonomics/about/RNLE.html", "Why reach, grip, height, twisting and frequency matter for two-handed lifting tasks."];
const handling = ["OSHA materials handling and storage", "https://www.osha.gov/Publications/OSHA2236.pdf", "Planning for bulky materials, assistance, equipment and storage hazards."];
const chart = ["4 × 8 plywood weights by category", "/blog/how-much-does-a-sheet-of-plywood-weigh/#weight-chart", "Start with an area estimate for structural plywood, then replace it with supplier data."];
const thickness = ["Plywood fraction and thickness chart", "/blog/plywood-thickness-chart-guide/", "Keep inch conversions separate from product dimensions."];
const cabinet = ["Cabinet cut list calculator", "/cabinet-cut-list-calculator/", "Compare part dimensions with your opening and panel thickness."];
const weight = ["Wood weight calculator", "/wood-weight-calculator/", "Calculate one piece and the order total from dimensions and material data."];
const transport = ["Mixed plywood order example", "/blog/plywood-weight-calculator-transport-handling/", "Add two product lines without rounding each panel to whole pounds."];
const move = ["Plan a sheet delivery", "/blog/plywood-sheet-weight-and-safe-handling/", "Check the route and handoff before scheduling a load."];
const sheet = ["Plywood layout calculator", "/plywood-cut-calculator/", "Run each sheet format with the same parts, orientation limits and kerf."];

export const weightGuide = {
  ...common,
  slug: "how-much-does-a-sheet-of-plywood-weigh",
  title: "How Much Does a 4 × 8 Sheet of Plywood Weigh?",
  seoTitle: "4×8 Plywood Weight Chart by Thickness (lb and kg)",
  description: "A 4 × 8 sheet of 15/32 plywood weighs about 44.8 lb. Compare 11 APA categories, including 23/32 at 70.4 lb and 1-1/8 at 108.8 lb, or calculate a cut piece.",
  kicker: "Plywood weights",
  action: ["/wood-weight-calculator/", "Calculate a custom sheet weight"],
  opening: panelWeightChart(),
  sections: [
    ["Why 15/32 and 1/2 give different answers", "Read the category on the stamp or product listing before rounding a fraction to a familiar store name. The 15/32 row uses 1.4 lb per square foot. Multiply by 4 × 8 and you get 44.8 lb. The 1/2 row uses 1.5, so the same area gives 48 lb. Rounding up the label adds an estimated 3.2 lb per sheet, or 32 lb to a ten-sheet order."],
    ["What about 3/4 and 1 1/8 plywood?", "A 3/4 category sheet comes to about 73.6 lb (33.4 kg). The nearby 23/32 row gives 70.4 lb (31.9 kg). For 1 1/8 plywood, also written 1-1/8, use 32 × 3.4 = 108.8 lb, about 49.4 kg. If the invoice says 18 mm birch or names a decorative core, ask for that exact product’s weight before choosing a row."],
    ["Scale a sheet down to one part", "Suppose you keep a 30 × 18 inch shelf from a uniform 23/32 panel. Multiply 30 × 18 and divide by 144 for an area of 3.75 ft². At 2.2 lb/ft² the blank weighs about 8.25 lb before edging and finish. Six blanks total 49.5 lb. Their combined weight is useful for the finished project, while the complete purchased sheet still determines the pickup weight."],
    ["When a supplier gives a different number", "A supplier quotes 64 lb for a specific 48 × 96 inch panel. That is 64 ÷ 32 = 2 lb/ft². Select Weight per area in the calculator, enter 2, and use the dimensions of your part. For a 5 × 5 panel of the very same construction, the calculation would be 25 × 2 = 50 lb. Do not transfer that value to a different core just because the face looks similar."],
    ["Missing a thickness?", "The APA table used here starts at 3/8. For a thin back such as 1/4 inch, get the product weight or weigh a sample with known area. A 12 × 24 inch sample covers 2 ft². Dividing its weight by two gives a starting value per square foot. Record whether the sample includes an overlay and whether the whole order will have the same finish."]
  ],
  checklist: ["Copy the category, panel size and core from the same product.", "Check whether the quote is per sheet, per area or per volume.", "Use full purchased quantities for delivery and finished dimensions for individual parts."],
  deepDive: {
    faqs: [
      ["Can I use this for MDF or OSB?", "Use a product value for that material. The chart uses only the plywood column. Even the OSB figures in the same APA table differ."],
      ["Why does the calculator start at 72 lb?", "Its custom density example uses a measured 0.75 inch thickness at 36 lb/ft³. Select a plywood category to calculate from the table’s area value instead."]
    ],
    sources: [apa, columbia, transport, move]
  }
};

export const transportGuide = {
  ...common,
  slug: "plywood-weight-calculator-transport-handling",
  publishedDate: "2026-07-10",
  title: "How to Calculate Plywood Weight for a Mixed Order",
  description: "Three 23/32 sheets and two 15/32 sheets total about 300.8 lb before packaging. Work through the pickup list and replace the estimates with supplier weights.",
  kicker: "Order planning",
  action: ["/wood-weight-calculator/#panel-23-32", "Calculate the first product line"],
  sections: [
    ["Start with what the yard will load", "Imagine an order with three 4 × 8 sheets of 23/32 plywood and two sheets of 15/32. The cabinet drawing also lists a thin back from stock already in your shop. Leave that back out of the pickup calculation. Keep every sheet that will travel, including the spare you plan to return if it stays unused."],
    ["Calculate the first line", "Open the 23/32 example above. The calculator starts with 96 × 48 inches and an area value of 2.2 lb/ft². Change the quantity to 3 and calculate. One sheet covers 32 ft², so three cover 96 ft² and weigh an estimated 211.2 lb. Save the dimensions, product label and subtotal together so you can check them against the invoice."],
    ["Add the second thickness", "Change the plywood example to 15/32 and set quantity to 2. The two sheets cover 64 ft² at 1.4 lb/ft², or 89.6 lb. Add that to 211.2 lb for 300.8 lb, about 136.4 kg. Keep the unrounded numbers until the end. Multiplying a rounded average by five can hide the effect of a substitution."],
    ["Replace one line when the quote changes", "Suppose the yard confirms a weight of 68 lb per sheet for the first line. The new subtotal is 3 × 68 = 204 lb. Keep the other estimate at 89.6 lb for now. The revised order comes to 293.6 lb, a drop of 7.2 lb. Mark the second line as estimated until the yard confirms it too."],
    ["Account for the way it arrives", "Ask whether a pallet, spacers, wrap or other items will travel with the panels. If the supplier gives a gross package weight, find out what it already includes before adding anything. For a split order, keep a separate list per delivery and check which vehicle and equipment will handle each one."],
    ["What the total leaves open", "The sheet subtotal alone cannot establish a vehicle’s remaining payload, axle loads, securement requirements or a safe lift. Review the vehicle labels and manufacturer instructions with the people responsible for transport. Account for passengers, tools and other cargo. If the relevant limits or loading arrangements are unclear, discuss a suitable delivery service with the supplier before collection."]
  ],
  checklist: ["Count spares, offcuts coming home and every other product on the ticket.", "Mark each line as quoted, weighed or estimated.", "Confirm the packed weight, unloading arrangements and final handoff."],
  deepDive: {
    comparisonTitle: "Reconcile the five-sheet order",
    comparisonColumns: ["4 × 8 category", "Count", "lb each", "lb subtotal"],
    comparisonRows: [["23/32", "3", "70.4", "211.2"], ["15/32", "2", "44.8", "89.6"], ["Whole order", "5", "Mixed", "300.8"]],
    faqs: [
      ["Does cutting panels at the yard reduce the order weight?", "Only the material left behind and material removed by the cuts come off the total. If every offcut travels, the load still includes those pieces."],
      ["What if the supplier uses kg/m²?", "Select millimeters and weight per area. A 2440 × 1220 mm sheet has an area of 2.9768 m². Use that area with the supplier’s kg/m² and sheet count."]
    ],
    sources: [apa, chart, move, ["NHTSA cargo guidance", "https://www.nhtsa.gov/drive-safe-secure-your-load", "Review cargo securement with the person responsible for transport."]]
  }
};

export const handlingGuide = {
  ...common,
  slug: "plywood-sheet-weight-and-safe-handling",
  title: "Moving Plywood Sheets From Delivery to Storage",
  description: "Check the route, largest piece, available help and unloading equipment before ordering plywood. Use a worked example to ask for the right delivery service.",
  kicker: "Sheet handling",
  action: ["/wood-weight-calculator/", "Estimate the weight of a sheet"],
  sections: [
    ["Record two separate weights", "The driver needs to know what is in the order. The people receiving it also need to know the dimensions and weight of the largest individual item they may have to move. Ask whether the order arrives as loose sheets, a banded pack or a pallet, and who is responsible for unloading. A quoted per-sheet weight leaves the weight and dimensions of the whole pack unresolved."],
    ["Why a number cannot clear a solo lift", "NIOSH considers grip, reach, lift height, vertical travel, twisting and repetition when assessing two-handed lifts. A large flat sheet can obstruct the view and make it hard to keep a useful grip. A turn, narrow landing or long carry introduces additional concerns. A material calculator cannot assess the people, route or task. Avoid assigning a solo lift based on the thickness label or a pound threshold."],
    ["Walk the route before committing to an order", "Start at the agreed drop point and identify the first place the panel could be set down securely. Check the actual clear opening with the door in position. Note turns, thresholds, slopes, overhead obstructions, floor changes and areas shared with other people. Include space for any handling equipment and its operator. A door wider than a panel is only one measurement."],
    ["Example of a problem to resolve at the yard", "A supplier offers a 48 × 96 inch sheet weighing 64 lb. The project needs four 20 × 42 inch blanks. One blank has 840 square inches of face area, so its estimated weight is 64 × 840 ÷ 4,608 = 11.7 lb. Ask whether the yard can provide those blanks with the right grain direction and finishing allowance. The smaller dimensions change the handling task. They do not establish that any given person can carry the pieces safely."],
    ["Agree on a different handoff when the route fails", "If a delivery stops at the curb and the last turn into the workshop is uncertain, settle that gap before dispatch. Discuss an accessible drop point, a professional moving service, or appropriately rated equipment and trained help. Check the equipment instructions for the shape of the load as well as its weight. Stop if the conditions on arrival differ from the plan."],
    ["Prepare a receiving spot", "Leave aisles and exits clear. Confirm that the intended storage system is suitable for the load and will keep panels stable. Follow the storage instructions for the specific product and rack. If a damaged pack, unstable stack or unsuitable unloading area is apparent, keep clear and ask the supplier or site supervisor to resolve it."]
  ],
  checklist: ["Confirm who unloads and exactly where the service ends.", "Record the dimensions and weight of the largest unit as delivered.", "Resolve route, assistance and storage questions before the truck arrives."],
  deepDive: {
    faqs: [
      ["Can I just divide the sheet weight by two for a team lift?", "No. Grip, coordination, restricted space and an uneven load can change the demands on each person. Arrange suitable help and a task-specific assessment."],
      ["What changes when I accept precut parts?", "Ask how the pieces will be bundled. If they are wrapped together, the first handling task may still involve the full package."]
    ],
    sources: [lifting, handling, transport, weight]
  }
};

export const projectGuide = {
  ...common,
  slug: "plywood-thickness-guide-for-projects",
  title: "Plywood Thickness for Cabinets, Shelves and Drawers",
  description: "Choose plywood by part, check the actual panel with a sample and work through a 30 inch cabinet. See how a thickness change affects shelves, backs and drawers.",
  kicker: "Cabinet dimensions",
  action: ["/cabinet-cut-list-calculator/", "Check a cabinet cut list"],
  sections: [
    ["Start with the part that has to fit", "For a first cabinet sketch, you might put sides and fixed shelves in a 3/4 inch group, drawer sides in a 1/2 inch group and a captured back in a 1/4 inch group. Treat those as shopping labels. Check the cabinet design, shelf supports, drawer hardware and back attachment before buying. Each one can change the panel you need."],
    ["Worked example for a 30 inch cabinet", "Suppose the two sides run full height and a bottom fits between them with plain butt joints. The outside width is fixed at 30 inches. Drawing two 0.750 inch sides leaves 30 − 2 × 0.750 = 28.500 inches for the bottom. The sample from the actual lot measures 0.720 inch. The new bottom is 30 − 2 × 0.720 = 28.560 inches. Keeping the first bottom would leave the assembled case 0.060 inch narrow."],
    ["Which pieces change with those sides?", "A fixed shelf between the same faces follows the new opening. If that shelf seats in two 0.250 inch deep housings, its geometric length becomes 28.560 + 0.500 = 29.060 inches before any fit allowance. An adjustable shelf instead needs space to move past its supports. A full-width cap still follows the 30 inch outside dimension. Mark these relationships on the drawing before editing a batch of parts."],
    ["What determines shelf thickness?", "List the unsupported distance, expected contents, support arrangement, edge detail and exact panel construction. Books distributed along a shelf and one heavy item at the center present different loading conditions. A sheet label alone cannot establish an allowable span. For a loaded or safety-critical installation, use the applicable product data and a qualified design for that assembly."],
    ["Drawer sides, bottoms and backs", "Check the slide instructions for box width, side thickness and bottom location. Once you know the outside box width, subtract the measured side thicknesses for any front or back fitted between them. For a captured bottom, include how far it enters each groove. A cabinet back applied over the rear edges adds to overall depth. A recessed back may instead reduce the interior space."],
    ["Group the shopping list last", "Record the core, face, measured thickness and finish for each group. Run separate layouts when a thin back and thick shelves use different stock. If only the back exceeds the available offcut, price a suitable smaller panel before adding a full sheet. Keep the dimensions of each usable remnant next to its material group."]
  ],
  chart: {
    title: "How the same side measurement affects different parts",
    caption: "Sample side thickness falls from 0.750 to 0.720 inch. In thousandths of an inch, the case opening grows by 60, the thickness of one side drops by 30 and the full-width cap length stays fixed.",
    bars: [["Opening gain", 60], ["Side reduction", 30], ["Cap change", 0]]
  },
  checklist: ["Identify the fixed outside dimensions and the parts fitted between them.", "Measure both sides and check the joint on matching scrap.", "Update the drawer and shelf dimensions before running the layout."],
  deepDive: {
    faqs: [
      ["Can I replace 3/4 inch plywood with 18 mm?", "Recheck the design. An exact 3/4 inch is 19.05 mm. If both actual sides change from 19.05 to 18 mm, the inside width of a fixed case grows by 2.10 mm. Review hardware and support requirements separately."],
      ["Do I change every part when thickness changes?", "Only a dimension tied to the changed faces needs that adjustment. Draw the joint and count which layers lie inside your fixed measurement."]
    ],
    sources: [thickness, cabinet, sheet, ["Measured thickness and joint fit", "/blog/plywood-thickness-actual-vs-nominal/", "Check a sample and size the mating joint before committing the whole batch."]]
  }
};

export const thicknessChartGuide = {
  ...common,
  slug: "plywood-thickness-chart-guide",
  title: "Plywood Thickness Chart in Inches and Millimeters",
  description: "Convert plywood fractions to decimals and mm. Compare exact inch math with published 15/32 and 23/32 panel dimensions before you size a part or joint.",
  kicker: "Measurement reference",
  action: ["/inch-mm-converter/", "Convert another dimension"],
  sections: [
    ["What does the fraction on plywood mean?", "An inch fraction can be a measurement on a drawing or part of a product name. As arithmetic, 23/32 is exactly 0.71875 inch. A 23/32 performance category on a panel identifies a product class. Georgia-Pacific lists a panel thickness of 0.703 inch for its Plytanium 23/32 CAT rated sheathing. Those numbers answer different questions."],
    ["Why the two columns can differ", "The chart converts the fraction itself by dividing the numerator by the denominator and multiplying by 25.4 for millimeters. The last column gives selected dimensions published for one sheathing line. A dash means there is no matching example in that product list. Leave that cell open for the product you actually intend to buy."],
    ["Compare a 15/32 label with a measurement", "Fifteen divided by 32 gives 0.46875 inch, or 11.90625 mm. The same manufacturer lists 0.451 inch for its 15/32 CAT rated sheathing. The difference between the fraction and this published dimension is 0.01775 inch. That difference applies to this product example. Sanded hardwood panels, overlays and metric stock each need their own data."],
    ["Keep a separate column for the lot", "Record the exact label and supplier code when ordering. After delivery, measure the stock in several places using a suitable gauge. Record the range beside the product dimension. A drawing that says only “3/4 plywood” hides whether a number came from a price list, a conversion or a measurement. Keeping all three prevents a later supplier change from silently altering the fit."],
    ["A metric drawing with inch stock", "If a drawing assumes 18 mm panels, 18 ÷ 25.4 gives about 0.70866 inch. A full 3/4 inch would be 19.05 mm. Across two sides the difference would add up to 2.10 mm. Compare the actual received panels before applying that example to your project. Keep full precision in the calculation and round only once for the measuring system you use."],
    ["From a chart to a joint", "Use a sample of the actual panel to test a mating groove. Include the finish if it continues into the joint. Identify the sample by lot and keep it with the drawing. For any structural use, consult the product grade, applicable design data and project requirements separately. This chart only covers dimensions."]
  ],
  checklist: ["Keep the original fraction or metric label on the purchase list.", "Use the decimal and millimeter columns for unit conversion.", "Record the received thickness before sizing parts that touch the panel."],
  deepDive: {
    comparisonTitle: "Fraction equivalents and a manufacturer example",
    comparisonColumns: ["Fraction (in)", "Exact inches", "mm, rounded", "Plytanium CAT panel (in)"],
    comparisonRows: [
      ["1/4", "0.25", "6.35", "—"], ["3/8", "0.375", "9.53", "0.354"],
      ["15/32", "0.46875", "11.91", "0.451"], ["1/2", "0.5", "12.70", "—"],
      ["19/32", "0.59375", "15.08", "0.578"], ["5/8", "0.625", "15.88", "—"],
      ["23/32", "0.71875", "18.26", "0.703"], ["3/4", "0.75", "19.05", "—"],
      ["1", "1.0", "25.40", "—"], ["1-1/8", "1.125", "28.58", "—"]
    ],
    faqs: [
      ["Is 15/32 the same as 1/2 inch?", "The exact fractions differ by 1/32 inch, or 0.79375 mm. Compare the specific panel dimensions when fit matters."],
      ["Is a 12 mm sheet exactly 1/2 inch?", "No. One half inch is 12.7 mm. Confirm the measured thickness of the 12 mm product as well."]
    ],
    sources: [gp, ["Plywood thickness for cabinets", "/blog/plywood-thickness-guide-for-projects/", "Follow the dimensions through a cabinet with fixed outside width."], cabinet, chart]
  }
};

export const birchGuide = {
  ...common,
  slug: "baltic-birch-vs-cabinet-grade-plywood",
  title: "Baltic Birch vs Cabinet-Grade Plywood",
  seoTitle: "Baltic Birch vs Cabinet-Grade Plywood for Furniture",
  description: "Compare face quality, core construction and visible edges. See how a 60 × 60 sheet and a 48 × 96 sheet change the cost of six drawer parts.",
  kicker: "Buying plywood",
  action: ["/plywood-cut-calculator/", "Compare sheet layouts"],
  sections: [
    ["Compare the two panels on the rack", "Start with a birch-throughout panel when the layered edge is part of the design. For a cabinet with covered edges and a particular face veneer, start with a panel whose face and core fit that finish. A supplier may sell both as cabinet grade. Ask for the face and back grades, core description, thickness, sheet size and price of each specific product."],
    ["What does the label tell you?", "A birch face alone tells you very little about the layers underneath it. For example, Latvijas Finieris describes Riga Ply as birch throughout with two sanded faces. Its face grade descriptions address visible defects. Columbia Forest Products describes several different core constructions for decorative panels. Ask to see the product sheet and an edge sample before promising that every cut edge will look alike."],
    ["Inspect an edge and both faces", "Look at a sample from the same panel type and preferably the same lot. Check for gaps at the intended edge, patches on visible faces and variations that show through the proposed finish. A single clean corner cannot establish that the interior of the sheet has no voids. Mark the acceptable faces on your drawing and decide whether to allow for trimming or edge banding."],
    ["Six drawer parts on two sheet formats", "Consider six blanks, each 28 × 14 inches, with the 28 inch direction following the face grain. The yard offers a 60 × 60 sheet and a 48 × 96 sheet, both with enough usable face area. For this example, the long grain direction runs along 60 and 96 inches respectively. Allow 1/8 inch between adjacent blanks."],
    ["Check the rows before comparing prices", "Two lengths need 56⅛ inches and three widths need 42¼ inches. That rectangle fits on either sheet with room for additional edge cuts. The six blanks cover 2,352 square inches. That is 65.3% of the square sheet and 51.0% of the rectangular one. If the square sheet costs $85 and the rectangular one costs $72, the lower-yield purchase costs $13 less today."],
    ["Include any edge treatment in the quote", "If each part needs one 28 inch edge covered, the net banding length is 168 inches, or 14 feet, before trimming. Add your actual banding, finishing and labor costs to the relevant option. An extra $16 for the rectangular panel brings its example total to $88. If the square panel’s exposed edge was approved without extra work, the decision reverses."]
  ],
  checklist: ["Approve a sample with the planned finish and edge treatment.", "Confirm the actual sheet size, face orientation and usable area.", "Include banding and labor, then price complete sheets."],
  deepDive: {
    comparisonTitle: "Questions to ask before accepting a substitute",
    comparisonColumns: ["Detail", "Birch throughout", "Decorative cabinet panel", "Check"],
    comparisonRows: [
      ["Core", "Request the ply specification", "Request the core option", "Look at the cut edge"],
      ["Faces", "Check both grades", "Identify the show veneer", "Finish an offcut"],
      ["Sheet", "Confirm stocking sizes", "Confirm grain direction", "Lay out the same parts"]
    ],
    faqs: [
      ["Does Baltic birch always come in a 5 × 5 sheet?", "No. The square sheet above is a quote example. Manufacturers list other formats, including 1220 × 2440 mm in the Riga Ply range. Ask what your dealer stocks."],
      ["Does a higher ply count prove the panel will carry more weight?", "Ply count alone cannot establish capacity. Use the design data and intended use of the exact product in its specified orientation and support conditions."]
    ],
    sources: [
      ["Riga Ply specifications", "https://www.finieris.com/products/riga-ply/", "Birch construction, finish and sheet dimensions for one product line."],
      ["Riga Wood surface grades", "https://www.finieris.com/products-and-services/rigawood/quality-requirements-for-uncoated-plywood/", "Compare visible veneer qualities before selecting the show face."],
      columbia, sheet
    ]
  }
};
