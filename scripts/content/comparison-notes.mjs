// Each group has an inspection method, a second question, and a source
// that describes its scope. The worked examples live with the individual decisions.
const handbook = ["USDA Forest Products Laboratory, Wood Handbook", "https://research.fs.usda.gov/treesearch/62200", "Background on wood properties, moisture, fastening, panel products and finishing. Use the actual grade and manufacturer information for a particular order."];
const guard = ["OSHA woodworking eTool", "https://www.osha.gov/etools/woodworking/", "A guide to woodworking hazards and safeguards. Review the specific manual, local requirements and training before considering an operation."];
const deck = ["American Wood Council DCA 6", "https://web-media.awc.org/wp-content/uploads/2022/02/17210514/AWC-DCA62015-DeckGuide-1804.pdf", "This U.S. residential wood deck example is based on the 2015 IRC and has a limited scope. Check locally adopted requirements and the approved design for your site."];
const panel = ["APA panel questions", "https://www.apawood.org/faq", "Look up panel identification, grade, bond classification and the distinction between Exposure 1 and Exterior."];
const workflow = ["A seven-part cabinet plan", "/guides/how-to-cut-plywood-efficiently/#cabinet-layout", "Compare the drawing with a repeatable example that lists part sizes, kerf, rotation and the material change that adds a sheet."];
const fit = ["Cabinet Studio", "/cabinet-studio/", "Follow a cabinet from outside dimensions through the parts and cut list. Verify hardware clearances with the exact fittings."];
const tile = ["Tile Council of North America", "https://tcnatile.com/resource-center/faq/ceramic-tile/", "Background on tile selection. Check the product specification and applicable installation guidance for the actual surface and use."];
const sewing = ["Quilt planning calculator", "/quiltfit/", "Check fabric quantities for a draft plan. Verify the finished size, usable fabric and backing requirements with your pattern and quilter."];
const stairs = ["Residential stair and guard details", "https://bouldercounty.gov/property-and-land/land-use/building/building-publications/residential-stairways-handrails-ramps-and-guards-b32/", "Boulder County illustrates the types of dimensions and details a local authority may review. The requirements in another location may differ."];

export const comparisonNotes = {
  panels: [
    "Check both sheets against the same part list",
    "Take a drawing of the largest visible part to the supplier. On each quote, mark which face will show, which edges need covering and whether the face direction prevents rotation. A lower price per square foot can disappear when a single door forces another full sheet.",
    "Compare an offcut with the proposed edge and finish on it. Note the core, the measured thickness near each corner and any areas you would cut around. Keep those notes with the product code so a second order can be checked against the same requirements.",
    "Can the two panels share one cutting layout?",
    "Only if the parts are interchangeable for the job. Split the list by thickness, face, core and finish first. Give each group its own sheet dimensions, trim allowance and orientation rules. Check each group’s unplaced parts before adding the sheet counts.",
    panel
  ],
  lumber: [
    "Compare the usable boards at the yard",
    "Select a representative board of each species in the grade you can actually buy. Mark the clear lengths and widths you would keep after defects and preparation. Separate lengths that must be continuous from short pieces you can recover between defects. Compare the price of the boards needed to fill that list.",
    "Prepare two labeled samples using the same surface preparation and finish. View them together where the work will be installed. Include an end and a long edge in the comparison, especially if the piece will be seen from the side.",
    "Which measurement should go into the cost estimate?",
    "Keep the supplier’s billing dimensions and units on one line. Use measured stock and finished sizes on a second line to estimate yield. Reconcile the purchase total with the quote before comparing the cost of each acceptable part.",
    handbook
  ],
  saws: [
    "Map the work before choosing a station",
    "On a shop sketch, mark the largest incoming blank, its destination after each operation and the uninterrupted space the manufacturer requires. Include the support equipment, collection system, material route and operating position. A bare tool footprint leaves most of that space out of the comparison.",
    "For each model, confirm the permitted operation, stock limits, guards, compatible accessories and training with the manufacturer. If the work cannot be supported and guarded as specified, remove that option from the plan and price a suitable shop service instead.",
    "What belongs in a fair accuracy comparison?",
    "Specify a finished dimension, acceptable variation, square reference and face quality before reviewing samples. Inspect both ends of several comparable parts and label rejects separately. A single clean edge on a demonstration piece tells you little about a matched set or the full preparation cost.",
    guard
  ],
  milling: [
    "Mark the references on the drawing",
    "Label a target face, a reference edge and a finished thickness for each part. Ask which of those references the operation needs as an input and which it actually produces. A board can have a consistent measured thickness and still be unsuitable for a flat assembly.",
    "Compare the stock dimensions, defect locations and moisture condition with the finished part list. Include a quote for prepared stock of the required quality. Check the manual for capacity, guarding, extraction and material restrictions before selecting a machine or method.",
    "What if the first board finishes undersize?",
    "Separate it from the matched set. Recalculate the mating dimensions and ask whether the complete group can change together. If the fixed design cannot change, assign the shortfall to replacement stock and retain the piece only for a compatible smaller part.",
    guard
  ],
  joints: [
    "Inspect the joint from both sides",
    "Draw the actual section through the mating pieces. Mark the face that shows, the assembly direction, the edge distances specified for the hardware and the space needed to bring the joint together. Include the adjacent drawer, hinge, groove or trim on the same drawing.",
    "Make a sample from the intended material using the manufacturer’s instructions and compatible equipment. Check face alignment, surface damage, visible holes and access for finishing. A neat sample establishes appearance and fit only. For any load-bearing connection, obtain the appropriate design and fastening specification.",
    "How should I compare time on a short run?",
    "Record setup, marking, preparation, assembly, waiting time and touch-up separately. Divide the total hands-on time by the number of acceptable joints. Keep elapsed curing or clamping time visible if it limits how soon the next assembly can begin.",
    handbook
  ],
  outdoor: [
    "Separate the material order from the design",
    "Start with the approved drawing and the exact product specifications for the site. Identify each component’s role, exposure, attachment and support. Label any proposed substitution before pricing it. A change to one product can also change the compatible fasteners, supports, finishes and inspection details.",
    "Ask the supplier for an itemized quote that includes complete packs, connector accessories, delivery and replacements for stock rejected at inspection. Verify the intended use, local requirements and any design changes with the responsible professional before ordering.",
    "Can an existing detail be reused with a different product?",
    "Check the detail against the new product’s written instructions and the applicable design. Similar outside dimensions say little about capacity, treatment compatibility or permitted attachment. Record who confirmed the change and which revision of the drawing it affects.",
    deck
  ],
  site: [
    "Check the finished elevations and scope",
    "Take the shed model, site plan and proposed floor system to the supplier and local reviewer. Mark the finished floor, door threshold, clear approach, drainage route and any change in grade on one section. Ask which support system, anchorage and inspections are required for the actual site.",
    "Request a breakdown for site preparation, equipment access, base materials, floor structure and restoration. Check whether the quotation includes tax, disposal, delivery and any project-specific engineering. Record which party verifies the final dimensions before delivery.",
    "When can I compare an installed cost per square foot?",
    "Use the same finished area and include all work needed for both options to reach the agreed handoff. A base that extends past the walls and a floor measured inside the walls have different areas. Use the actual priced footprint for each material takeoff.",
    ["Material list generator", "/material-list-generator/", "Keep each quote’s quantities and unit rates separate before combining them into a comparable order."]
  ],
  finish: [
    "Estimate the finish over its service life",
    "Use the same measured faces and edges for each quote. Record the existing surface, required preparation, suitable primer, number of coats, coverage per coat and pack sizes. Confirm the proposed product is intended for that substrate and exposure, including foot traffic where applicable.",
    "Compare samples after the specified drying period. Keep a note of surface preparation, color, sheen and application date. Ask what the next maintenance visit involves. A wash and recoat and a full removal can have very different labor costs even when the containers cost the same.",
    "Which coverage number should I budget for?",
    "Use the manufacturer’s range for the actual surface and verify it on a representative area. Calculate each product and coat separately before rounding to purchasable containers. Follow the label and safety data sheet for use, ventilation, storage and disposal.",
    handbook
  ],
  cabinet: [
    "Follow the dimensions through one opening",
    "Draw a section through the case with all finished surfaces shown. Mark the fixed outside dimension, measure the actual panels and then work inward to the clear opening. Locate every overlay, inset, groove and piece of hardware relative to the same reference face. Keep width, height and depth on separate lines.",
    "Review a single representative opening before copying it down a cabinet run. Check the swing or travel with neighboring fronts, pulls, fillers and appliances present. Record exceptions such as a wall return or a corner separately from the repeated boxes.",
    "Should I round each part to the nearest fraction?",
    "Keep the full values while subtracting panel thicknesses and adding clearances. Round only at the point of marking to a precision your process can reproduce. Add the finished parts and gaps back together and compare the result with the original opening.",
    fit
  ],
  planning: [
    "Test the same revision twice",
    "Give every part a stable name, finished dimensions, material group, quantity and rotation rule. Save a copy of the original list. Change one repeated dimension, then check that the change reaches every intended piece without altering similar parts in a different cabinet.",
    "Compare the part count, unplaced items, purchased stock and waste calculation side by side. Ask another person to point from one label on the drawing back to its row. If they cannot identify the current revision, improve the handoff before using the numbers to buy material.",
    "How do I compare two different waste percentages?",
    "Check the denominator and what each tool subtracts. One figure may count the whole purchased sheet while another uses trimmed stock. Compare the number and cost of complete sheets first, then record the dimensions of reusable pieces and the allowance for cuts separately.",
    workflow
  ],
  software: [
    "Run a small project through both workflows",
    "Choose a project with two identical shelves, a part with a fixed face direction and a back of another thickness. Use the same sheet size, trim and kerf in each layout. Record the time to enter the data, find an oversized part, correct it and produce a legible copy for someone else.",
    "Close the project and reopen it where you plan to work. Check what was saved, how a revision is identified, whether an internet connection is required and what happens to the previous drawing. Confirm the features on the exact version and plan you intend to use.",
    "What costs should I include in the trial?",
    "CutList requires a subscription. Check the current plan for any export feature you need. For the other workflow, include required licenses, extensions, devices and time spent entering the same data twice. Compare the cost over the same period and number of projects.",
    workflow
  ],
  stairs: [
    "Take a dimensioned section to the review",
    "Draw the finished lower surface, each tread surface and the finished upper landing. Keep the vertical change between walking surfaces separate from the thickness of a tread, any gap below it and the length of a board. Mark the proposed supports, edges, guards and handrails on the same section.",
    "Ask the local building authority which rules and amendments apply. Have the responsible designer check the actual site, geometry, supports, connections, openings and clearances. A layout calculator can help organize the measurements. It cannot establish compliance or approve the assembly.",
    "What if the finish changes after the stair was measured?",
    "Revisit both finished levels and every affected step. A new floor covering at one landing can change an end rise even if the intermediate treads stay the same. Have the revised dimensions and transition details checked before ordering materials or proceeding with work.",
    stairs
  ],
  tile: [
    "Test the layout on the actual room",
    "Record the usable field after the specified perimeter and movement details. Mark the most visible edge, doorway, fixtures and transitions. Use the measured tile dimensions from the supplied lot and the planned joint width to draw several repeats. Check the opposite edges before committing to a centerline.",
    "Track full tiles, boundary cuts and usable remnants separately. A leftover can replace a second blank only when its size, edge, pattern direction and cut allowance work at the new location. Round the final order by cartons, including any agreed repair stock.",
    "Can I use the same installation specification for either choice?",
    "Verify the tile, intended service, substrate preparation, setting system, joint requirements and movement details with the manufacturer and installer. For wet areas, confirm the full waterproofing and drainage design. A tile size or surface label alone cannot answer those questions.",
    tile
  ],
  fabric: [
    "Check your fabric before committing to the layout",
    "Write the finished quilt dimensions and the unfinished size of one block on separate lines. Measure the usable fabric after selvages and any preparation your pattern requires. Mark directional prints and pieces that need a particular motif. Set aside any pieces you want to keep together before counting interchangeable units.",
    "Lay out one repeat on paper with seam allowances included. Count the units that actually fit across the available width and round up to whole rows. Compare that number with the fabric or precut packages available. Track binding and backing separately from the quilt top.",
    "How much extra should I leave around the quilt?",
    "Ask your quilter for the required backing and batting overhang on each side, including any difference between the length and width. Add those allowances to the finished top before testing fabric widths. Keep a separate allowance for seams, shrinkage and matching prints.",
    sewing
  ]
};

const birch = ["Latvijas Finieris, Riga Ply", "https://www.finieris.com/products/riga-ply/", "One birch-throughout product with several sheet formats. Confirm the face grades, dimensions and construction on the item you are buying."];
const cores = ["Columbia Forest Products core guide", "https://cdn.columbiaforestproducts.com/Columbia-Core-Guide-91224.pdf#page=2", "Examples of different core constructions and surface preparation under a decorative veneer."];
const takeoff = ["Woodworking estimates", "/estimating/", "Separate the material quantities, rounding, labor and other charges before comparing the two purchase totals."];
const weight = ["Weight by panel category", "/blog/how-much-does-a-sheet-of-plywood-weigh/#weight-chart", "The chart lists area weights for structural plywood. Use actual product data when checking a different type of stock."];
const allowance = ["Measured panel thickness", "/blog/plywood-thickness-chart-guide/", "Check the difference between a label, a converted fraction and the actual panel."];
const joinery = ["Plan a sample corner", "/joinery-lab/", "Coordinate dimensions on a drawing, then use the actual part and fitting instructions to check the sample."];
const revision = ["Cut list revision guide", "/learn/cut-list-revision-workflow/", "Keep the latest part dimensions together with their quantities and identify obsolete copies before sending a revised plan to the shop."];
const details = ["CutList subscription and project features", "/apps/cutlist/", "Review supported devices, local project handling and the features included in the current subscription."];
const measure = ["Wood movement calculator", "/wood-movement/", "Compare a width and moisture change for a selected species before sizing a moving panel."];
const prep = ["Finishing planner", "/finishing-planner/", "Estimate the surface to cover by face and edge, then compare coats, coverage and package sizes."];
export const comparisonSources = {
  "plywood-vs-mdf": cores,
  "mdf-vs-particle-board": prep,
  "baltic-birch-vs-plywood": birch,
  "birch-vs-maple": measure,
  "oak-vs-maple": prep,
  "pine-vs-cedar": prep,
  "hardwood-vs-softwood": measure,
  "solid-wood-vs-plywood": cores,
  "acx-vs-bcx-plywood": prep,
  "circular-saw-vs-table-saw": workflow,
  "track-saw-vs-circular-saw": workflow,
  "router-vs-planer": allowance,
  "jointer-vs-planer": measure,
  "brad-nailer-vs-finish-nailer": guard,
  "pocket-hole-vs-dowels": allowance,
  "pocket-hole-vs-biscuit-joint": joinery,
  "pocket-hole-vs-mortise-and-tenon": measure,
  "corded-vs-cordless-circular-saw": takeoff,
  "deck-screws-vs-wood-screws": handbook,
  "nails-vs-screws": handbook,
  "pressure-treated-vs-cedar": handbook,
  "concrete-footing-vs-deck-blocks": ["Scope of the residential deck guide", "https://awc.org/faq/in-the-dca6-you-specify-a-live-load-40-psf-i-thought-the-live-load-requirement-for-decks-and-balconies-was-100-psf/", "Check the project type, local loading criteria and conditions before applying a prescriptive detail."],
  "2x4-vs-2x6": handbook,
  "joist-tape-vs-no-tape": takeoff,
  "composite-deck-vs-wood-deck": handbook,
  "deck-stain-vs-paint": prep,
  "cedar-fence-vs-vinyl-fence": takeoff,
  "gravel-vs-concrete-shed-foundation": takeoff,
  "plywood-vs-osb": weight,
  "baltic-birch-vs-cabinet-grade-plywood": birch,
  "melamine-vs-plywood-for-cabinets": cores,
  "mdf-vs-plywood-for-painted-cabinets": cores,
  "hardwood-plywood-vs-softwood-plywood": cores,
  "solid-wood-vs-plywood-for-shelves": measure,
  "prefinished-plywood-vs-raw-plywood": cores,
  "face-frame-vs-frameless-cabinets": allowance,
  "inset-vs-overlay-cabinet-doors": joinery,
  "drawer-slides-side-mount-vs-undermount": allowance,
  "drawer-box-dovetail-vs-rabbet": joinery,
  "table-saw-vs-track-saw-for-cabinet-parts": workflow,
  "track-saw-vs-panel-saw": workflow,
  "jigsaw-vs-circular-saw-for-plywood": workflow,
  "miter-saw-vs-table-saw-for-crosscuts": takeoff,
  "router-vs-table-saw-for-dados": allowance,
  "cutlist-vs-sketchup": ["SketchUp attribute reports", "https://help.sketchup.com/en/sketchup/generating-attribute-report", "See how grouping and selected attributes affect a component report before treating it as a list of finished blanks."],
  "cutlist-vs-cut-optimizer": details,
  "cutlist-vs-maxcut": ["MaxCut optimization features", "https://maxcutsoftware.com/features/cutting-optimization/", "Check material settings, optimization options and the output available in the edition being evaluated."],
  "cutlist-vs-cutlist-plus": ["CutList Plus feature chart", "https://cutlistplus.com/Features", "Check limits and available capabilities by edition before comparing a specific report or layout."],
  "cutlist-vs-paper-cutting-diagram": takeoff,
  "cut-list-template-vs-cut-list-calculator": revision,
  "plywood-calculator-vs-wood-waste-calculator": takeoff,
  "board-foot-calculator-vs-wood-waste-calculator": takeoff,
  "metric-vs-imperial-cut-list-calculator": allowance,
  "stair-calculator-vs-stair-chart": deck,
  "open-riser-vs-closed-riser-stairs": ["City of Bloomington stairway and guard examples", "https://www.bloomingtonmn.gov/handouts/building-and-inspections/single-family-stairways/guards-information-sheet", "Compare the measurements identified on a local residential handout, then obtain the applicable rules for your site."],
  "wood-treads-vs-composite-deck-stair-treads": ["Trex deck stair example", "https://uk.trex.com/academy/how-to-guides/all-guides/how-to-build-deck-stairs/", "A manufacturer example showing why tread, stringer and fastener details must be checked together for the selected product."],
  "porcelain-vs-ceramic-tile": ["TCNA porcelain classification", "https://tcnatile.com/resource-center/faq/porcelain-vs-non-porcelain/", "Read the distinction between porcelain and other ceramic products and how absorption is classified."],
  "large-format-tile-vs-standard-tile": ["Understanding the joint width", "https://tcnatile.com/resource-center/faq/grout/", "Review tile variation and joint considerations alongside the actual product measurements."],
  "straight-lay-vs-diagonal-tile": takeoff,
  "wideback-vs-pieced-quilt-backing": ["Backing and binding planning", "/blog/backing-binding-batting-planning/", "Review the backing, batting and binding as separate quantities."],
  "jelly-roll-vs-layer-cake-quilt-planning": ["Fabric yardage estimates", "/blog/fabric-yardage-estimates-with-block-layouts/", "Estimate yardage from the actual block layout and fabric roles."],
  "quiltfit-vs-graph-paper-for-quilt-planning": ["Quilt revisions", "/blog/quilt-project-tracking-from-sketch-to-finish/", "Record which fabric placements, units and quantities changed after the first sketch."],
  "batch-cutting-vs-part-by-part-cutting": guard,
  "applied-vs-captured-cabinet-backs": allowance,
  "pocket-screws-vs-confirmat-screws": cores
};
