export const published = "2026-12-01";

export const sources = {
  handbook: ["USDA Forest Products Laboratory · Wood Handbook, chapter 11", "https://research.fs.usda.gov/treesearch/62258"],
  plywood: ["APA · Plywood", "https://www.apawood.org/engineered-wood-products/plywood-osb/plywood/"],
  osb: ["APA · Oriented Strand Board", "https://www.apawood.org/engineered-wood-products/plywood-osb/osb-oriented-strand-board/"],
  particleboard: ["Composite Panel Association · Particleboard", "https://www.compositepanel.org/products/particleboard/"],
  cpa: ["Composite Panel Association · Physical and mechanical standards", "https://www.compositepanel.org/testing-certification/certification-inspection/physical-mechanical-properties/"],
  veneer: ["Decorative Hardwoods Association · ANSI/HPVA HP-1-2024", "https://www.decorativehardwoods.org/sites/default/files/2024-10/ANSI-HPVA%20HP-1-2024.pdf"],
  hpl: ["Composite Panel Association · High Pressure Laminates", "https://www.compositepanel.org/products/decorative-surfaces/high-pressure-laminates/"],
  tfl: ["Composite Panel Association · Thermally Fused Laminates", "https://www.compositepanel.org/products/decorative-surfaces/thermally-fused-laminates/"],
  overlay: ["APA · MDO and HDO Panels", "https://www.apawood.org/engineered-wood-products/plywood-osb/mdohdo-panels/"],
  stamp: ["APA · How to Read an APA Trademark Stamp", "https://www.apawood.org/guides-tools-training/how-to-read-an-apa-trademark-stamp/"],
  moisture: ["APA · Moisture Exposure Recommendations for Wood Structural Panels", "https://www.apawood.org/guides-tools-training/technical-document-library/technical-topics/moisture-exposure-recommendations-for-wood-structural-panels/"],
  thickness: ["APA · Panel Thickness Tolerances and Labeling", "https://www.apawood.org/guides-tools-training/technical-document-library/technical-topics/panel-thickness-tolerances-and-labeling/"],
};

export const chapters = [
  { id: "panel-cores", title: "Cores and cross-sections", summary: "Start at a clean edge. Compare continuous plies, long strands, small particles and refined fibers." },
  { id: "panel-surfaces", title: "Faces and overlays", summary: "Read the visible surface and the substrate as separate parts of the specification." },
  { id: "panel-specifications", title: "Stamps and specifications", summary: "Read the North American structural-panel marks, then measure the sheets that will actually go into the job." },
];

export const articles = [
  {
    slug: "veneer-core-plywood", chapter: "panel-cores", title: "Veneer-core plywood",
    aliases: "ply plies cross-laminated crossband birch plywood softwood hardwood grain",
    summary: "Recognize continuous veneer layers and see what alternating grain does for a sheet.",
    figure: { samples: [
      ["Typical five-ply layup", ["ply-long", "ply-cross", "ply-long", "ply-cross", "ply-long"], "Adjacent veneers run at right angles."],
    ], caption: "The alternating textures represent grain direction. Ply count and thickness vary by product." },
    sections: [
      ["The visible clue", "A clean edge of veneer-core plywood shows continuous bands. Looking at two edges at right angles helps you see the alternation: a ply that shows end grain on one edge shows side grain on the other. Local gaps, overlaps and repairs can interrupt a band. A dark glue line by itself tells you little about a panel’s grade."],
      ["Why the plies cross", "Wood moves more across its grain than along it. In typical plywood, adjoining veneers restrain one another as moisture changes. The layup also spreads stiffness across the two axes, although the sheet can still behave differently in the two directions. A structural panel’s published strength axis and span information are the right references for orientation."],
      ["What to ask for", "Specify the purpose of the sheet first. On a cabinet panel, ask about the face and back, core construction and actual thickness. For structural work, use the specified grade and the panel mark. The look of the exposed plies cannot verify either structural suitability or bond classification."],
    ],
    example: ["A shelf with a visible edge", "Cut a small sample from the exact sheet before designing around exposed plies. Inspect it for voids, test your finish on the edge and look at the face under the room’s lighting. Those checks help you decide whether to show the edge or cover it."],
    refs: ["handbook", "plywood"], next: ["/plywood-cut-calculator/", "Plan a plywood sheet layout"],
  },
  {
    slug: "oriented-strand-board", chapter: "panel-cores", title: "Oriented strand board",
    aliases: "OSB wood flakes wafers subfloor sheathing roof walls strength axis",
    summary: "Look for long, flat strands and learn why an OSB sheet has a strength axis.",
    figure: { samples: [
      ["Face layer", ["strands-long"], "Long strands favor one axis."],
      ["Typical inner layer", ["strands-cross"], "Strands can favor the cross direction."],
    ], caption: "The two views show strand orientation in the plane of the sheet. A broken or sawn edge reveals compressed strands without reliably showing the layup." },
    sections: [
      ["Read the strands on the face", "The broad face shows long, flat pieces of wood that overlap. Each strand can carry a little wood grain of its own, giving OSB a coarser pattern than particleboard. On many products the face strands tend to run along the panel’s long direction. Inner layers can be oriented across that direction."],
      ["Find the strength axis on the panel", "Factories place the strands in layers and consolidate them under heat and pressure. The resulting strength and stiffness depend in part on direction. Use the mark and the manufacturer’s instructions to identify the strength axis for installation. A pattern in the face offers a visual clue but is too ambiguous to stand in for the instructions."],
      ["Read the grade for the job", "OSB sheets can carry marks for uses such as sheathing or single-layer flooring. Read the application, span rating, thickness category and bond classification on the actual bundle. Check edge profile and installation instructions too, since a square edge and a tongue-and-groove edge make different joints."],
    ],
    example: ["Two sheets that look alike", "One sheet has a square edge and the other interlocks on its long edges. Photograph each stamp and match it to the drawing before distributing the sheets. Mark the strength axis on pieces that will be cut from the sheet while the original orientation is still visible."],
    refs: ["handbook", "osb", "stamp"], next: ["/wood-panel-atlas/read-a-structural-panel-stamp/", "Read a structural panel stamp"],
  },
  {
    slug: "medium-density-fiberboard", chapter: "panel-cores", title: "Medium-density fiberboard",
    aliases: "MDF fiber fibre fiberboard router paint cabinet doors",
    summary: "Identify a fine fiber edge and trace the difference between a factory face and a machined profile.",
    figure: { samples: [
      ["MDF edge", ["fiber-face", "fiber", "fiber-face"], "Fine fibers throughout, usually with denser outer zones."],
      ["Particleboard edge", ["fine-particles", "particles", "fine-particles"], "Individual particles are easier to see in the center."],
    ], caption: "Compare the scale of the wood elements. Color and density depend on the product." },
    sections: [
      ["Look for fine fibers", "MDF begins with refined wood fibers formed into a mat and hot-pressed with a binder. The sawn edge typically looks fine and even, with no obvious plies or large particles. The press can leave the faces denser than the center even though the whole edge looks uniform at a glance."],
      ["A routed profile exposes the core", "The smooth factory surface explains much of MDF’s appeal for painted work. Routing breaks through that surface and exposes fibers that can take up finish differently. A routed edge and a flat face may need different preparation to look alike after painting. Test both areas with the chosen finishing system."],
      ["Keep the exact grade in the purchase record", "Products sold as MDF can differ in weight, machining behavior, fastener performance and intended moisture conditions. A colored sheet or an MDF label cannot settle those questions. Use the exact product datasheet and test the actual joint if screws or inserts will carry repeated loads."],
    ],
    example: ["A painted cabinet door", "Make a sample corner with the same recessed profile and outside edge. Prime and paint both it and a flat offcut. Compare the sheen under raking light before routing the full batch, and include the door hardware in the sample if the edge will hold fasteners."],
    refs: ["handbook", "cpa"], next: ["/finishing-planner/", "Plan the finishing sequence"],
  },
  {
    slug: "particleboard", chapter: "panel-cores", title: "Particleboard",
    aliases: "chipboard PB particles wood chips melamine substrate cabinet",
    summary: "Spot the coarse center behind a smooth face and learn what to check at fittings and exposed edges.",
    figure: { samples: [
      ["Typical particleboard", ["fine-particles", "particles", "fine-particles"], "Finer particles near the faces, coarser material in the center."],
      ["Decorative faced particleboard", ["decor", "fine-particles", "particles", "fine-particles", "decor"], "A thin facing changes what the broad surface looks like."],
    ], caption: "Many particleboards have a graded structure. The visible particles in the core distinguish this example from a fine fiber mat." },
    sections: [
      ["See the granules in the core", "Wood particles such as chips and shavings are sorted, blended with a binder and pressed. In a common panel construction, finer particles near the surfaces produce a flatter face while coarser particles fill the center. Inspect a cut edge, since a decorative surface or factory edge band can conceal the pattern."],
      ["Plan the edge as part of the panel", "The face, core and edge play different roles in a cabinet. A finished surface can wipe clean while a damaged edge or cutout still admits water to the core. Decide how to detail the edges at joints, sink cutouts and appliance openings, and use the product’s service guidance."],
      ["Match fittings to the substrate", "Particleboard grades differ, and a fitting’s performance depends on the complete joint. Face and edge fastening are two different cases. Verify the fitting maker’s approved materials, boring sizes and edge distances, then check the fit on a sample from the same panel as the cabinet."],
    ],
    example: ["A white cabinet side", "Before assuming it matches an older cabinet, inspect an unfinished hole and get a sample. Confirm the core, measure the total thickness, and compare the new face and banding in the same light. Use the actual hinge instructions to locate the boring."],
    refs: ["handbook", "particleboard"], next: ["/edge-banding/", "Plan edges and banding"],
  },
  {
    slug: "hardboard", chapter: "panel-cores", title: "Hardboard",
    aliases: "high density fiberboard fibreboard tempered wet process screen mesh pegboard masonite",
    summary: "Read a dense fiber sheet and understand why some sheets carry a screen pattern on the back.",
    figure: { samples: [
      ["Smooth face of a hardboard sheet", ["hardboard"], "Dense, compact wood fibers."],
      ["Screen-backed example", ["screen"], "A mesh pattern can remain on the back."],
    ], caption: "The screen-backed view shows the broad back surface of one hardboard type. Some hardboards are smooth on both sides." },
    sections: [
      ["A dense sheet made of fibers", "Hardboard is made by consolidating wood fibers into a dense sheet, often sold in thin formats. The edge usually looks compact and fine rather than granular. It is useful to compare a spare offcut with MDF, but the look and thickness alone cannot identify the hardboard grade or process."],
      ["Why the two faces can differ", "In a wet-process route, water carries fibers into a mat and a screen can leave its imprint on one side. A screen-backed sheet therefore gives a clue about how it was formed. Other manufacturing routes and products can give two smooth sides. Ask which surface should be visible or bonded in your application."],
      ["Read the intended-use information", "A plain cabinet back, a prefinished wall panel and a perforated tool board may all have a fiber base. Durability, support and fastening requirements depend on the finished product. For a perforated sheet, look up the hanger and mounting system rather than inferring capacity from the board color or the term tempered."],
    ],
    example: ["A replacement cabinet back", "Measure the groove and compare it with a sample of the new panel. Check whether a finished face makes the sheet thicker, and test end clearance before cutting the full piece. Keep the manufacturer’s installation details if the back is part of the case’s bracing."],
    refs: ["handbook", "cpa"], next: ["/wood-mechanics/why-cabinets-rack/", "See how cabinet backs resist racking"],
  },
  {
    slug: "decorative-wood-veneer", chapter: "panel-surfaces", title: "Decorative wood veneer",
    aliases: "hardwood plywood veneer faced walnut oak maple HP-1 veneer core MDF core bookmatch slip match",
    summary: "Distinguish natural wood on the face from the core underneath and specify both when ordering.",
    figure: { samples: [
      ["Oak veneer over veneer core", ["wood-face", "ply-long", "ply-cross", "ply-long", "wood-face"], "Visible inner bands are veneers too."],
      ["Oak veneer over fiber core", ["wood-face", "fiber", "wood-face"], "A similar face can cover a uniform fiber core."],
    ], caption: "The same decorative species can appear on different substrates. Face thickness is exaggerated here." },
    sections: [
      ["Separate appearance from construction", "Decorative veneer is real wood sliced or peeled thin enough to bond to a substrate. A panel described as oak or walnut may show that species only on its surface. The cut edge reveals whether the core has layers of veneer, refined fibers or another construction. Confirm the core on the order and product sheet."],
      ["Ask how the leaves are arranged", "The way a log is cut affects the pattern in each leaf. The way adjacent leaves are assembled affects the rhythm across a panel. Book matching turns alternate leaves like opening a book, while slip matching places consecutive leaves side by side in the same orientation. The finished sample is the best preview of the visual difference."],
      ["Protect the visible face", "A decorative face can be much thinner than the core plies. Sanding through it is irreversible. Specify the species, cut, match, face and back grade, core and thickness where those details matter. During layout, mark the show face and keep adjacent doors in sequence to carry the pattern across the opening."],
    ],
    example: ["A bank of three drawer fronts", "Lay out all three fronts together on the sample sheet and mark their orientation on the back. Include the intended gaps and grain direction before measuring the cut sequence. Verify the banding and finish on a separate offcut from the same face."],
    refs: ["veneer", "handbook"], next: ["/veneer-layout/", "Plan veneer layout and grain direction"],
  },
  {
    slug: "tfl-versus-hpl", chapter: "panel-surfaces", title: "TFL and HPL",
    aliases: "thermally fused laminate high pressure laminate melamine decorative paper countertop cabinet",
    summary: "Compare a decorative paper fused onto a panel with a separate laminate sheet bonded to a substrate.",
    figure: { samples: [
      ["TFL panel", ["decor", "particles"], "Resin-treated decor paper pressed directly onto the substrate."],
      ["HPL assembly", ["decor", "kraft", "bond", "particles"], "Pre-made laminate, then a bond line to the substrate."],
    ], caption: "Example assemblies with exaggerated layers. Matching decor can appear on both surfaces." },
    sections: [
      ["Follow the layers at the edge", "TFL stands for thermally fused laminate. The maker applies resin-treated decorative paper directly to the substrate under heat and pressure. HPL stands for high-pressure laminate. Its paper layers are consolidated into a separate sheet first. A fabricator can then bond that sheet to a substrate. The edge of an HPL assembly can show a separate layer and a bonding line."],
      ["Compare the product data", "Two products with the same color or printed grain may differ in surface properties, intended uses and edge treatment. Use the exact collection and grade to check where each product can be used, how it can be cleaned, and which supporting materials the supplier specifies. A match in color is useful for coordination across different surfaces."],
      ["Put the substrate on the drawing", "Use a callout that names the face and core, plus treatment of the back and all visible edges. Include the finished thickness when parts must meet across a seam. When applying a separate laminate sheet, follow the fabrication system’s guidance on balancing the opposite face and finishing cutouts."],
    ],
    example: ["Matching a desktop and cabinet", "Ask for samples of the proposed horizontal surface and the cabinet panel. Compare their sheen and texture next to the selected edge band, then label the approved face, substrate and edge treatment separately on the order."],
    refs: ["tfl", "hpl"], next: ["/edge-banding/", "Compare edge treatments"],
  },
  {
    slug: "mdo-and-hdo-plywood", chapter: "panel-surfaces", title: "MDO and HDO plywood",
    aliases: "medium density overlay high density overlay resin impregnated paper signage concrete form plyform",
    summary: "Identify resin-treated overlays on a plywood core and read the grade for the intended use.",
    figure: { samples: [
      ["One-sided overlay example", ["overlay", "ply-long", "ply-cross", "ply-long"], "Resin-treated overlay above the plywood plies."],
      ["Two-sided overlay example", ["overlay", "ply-long", "ply-cross", "ply-long", "overlay"], "Overlay on both broad faces. The edge exposes the plies."],
    ], caption: "The drawings show overlay placement. Read the mark to identify MDO or HDO and the product grade." },
    sections: [
      ["The overlay sits above a plywood core", "Medium Density Overlay and High Density Overlay are plywood products with resin-treated surfaces bonded during manufacture. A clean cut edge can show the surface as a thin, smooth layer over distinct veneer plies. Check whether one face or both faces carry the overlay. The color and sheen vary by product."],
      ["Read the grade along with the abbreviation", "APA describes General and Concrete Form MDO grades, and Industrial and Concrete Form HDO grades. The overlays and panel construction are specified for their intended uses. For instance, a surface supplied for painting and a factory-treated forming surface can demand different handling and preparation."],
      ["Detail edges and penetrations", "Covering the broad faces leaves exposed edges or holes wherever the stock has been cut or drilled. Include those locations in the finishing, sealing and maintenance details supplied for the job. For formwork, use the specified panel type, support layout and instructions from the forming system."],
    ],
    example: ["An opaque painted sign", "Ask for the overlay grade, the number of overlaid faces and the product’s paint and edge preparation guidance. Test the complete finish on an offcut that includes a sawn edge. Record the product identity so replacement blanks can be ordered to match."],
    refs: ["overlay", "plywood"], next: ["/wood-durability/", "Explore exterior exposure and maintenance"],
  },
  {
    slug: "read-a-structural-panel-stamp", chapter: "panel-specifications", title: "Read a structural panel stamp",
    aliases: "APA trademark certification grade mark span rating 32/16 PS 1 PS 2 rated sheathing mill number",
    summary: "Decode the grade, span rating, bond class and product standard on a North American panel mark.",
    figure: { fields: [
      ["Panel grade", "Rated Sheathing"],
      ["Span rating", "32/16"],
      ["Bond classification", "Exposure 1"],
      ["Performance Category", "15/32"],
      ["Product standard", "PS 2"],
      ["Mill number", "Identifies the plant"],
    ], caption: "Illustrative fields from an APA-style structural panel mark. Check the actual mark and project specification before using a panel." },
    sections: [
      ["Start with the grade and standard", "A mark such as Rated Sheathing describes a panel category, and the product standard identifies the framework it meets. PS 1 applies to structural plywood. PS 2 is a performance standard for wood structural panels and can appear on OSB or plywood. A mill number lets the manufacturer or certification agency trace the producer."],
      ["Read the pair in context", "On APA Rated Sheathing, a span rating such as 32/16 gives roof and subfloor support-spacing figures in inches, in that order, under the applicable installation conditions. The panel’s strength axis, continuity, edge support and load also matter. Use the relevant design and installation information to determine whether a layout qualifies."],
      ["Capture the whole mark", "Record the grade, span rating, bond classification, Performance Category, applicable standard and traceability information together. These fields answer different questions. For instance, the bond classification describes moisture durability of the bond and the Performance Category expresses a thickness designation used in specifications."],
    ],
    example: ["A partial stamp on a cut panel", "If you can only read the thickness and the word sheathing, hold the piece for confirmation. Trace it to the original bundle or a full marked sheet with matching documentation. That gives the design reviewer something identifiable to compare against the schedule."],
    refs: ["stamp", "plywood", "osb"], next: ["/timber-dictionary/#span-rating", "Look up the span rating definition"],
  },
  {
    slug: "exposure-1-versus-exterior", chapter: "panel-specifications", title: "Exposure 1 and Exterior",
    aliases: "exposure one bonding classification waterproof wet weather rain CDX decay resistance glue",
    summary: "Read two common bond classifications and separate construction wetting from long-term exposure.",
    figure: { fields: [
      ["Exposure 1", "Temporary construction exposure"],
      ["Exterior", "Long-term weather or moisture exposure"],
      ["Check separately", "Drainage, drying and preservative treatment needs"],
    ], caption: "This is a bond-class comparison for APA structural panels. The expected service and product instructions govern the selection." },
    sections: [
      ["Ask what happens after installation", "Exposure 1 is used for structural panels expected to get wet during construction before they are protected in service. Exterior addresses bonds designed for repeated wetting and drying or long-term exposure. Keep the construction schedule and the completed detail separate when checking the panel mark."],
      ["The bond is only one part of the detail", "A durable adhesive bond can help the layers stay together under wetting. Wood can still swell, weather or decay when the detail holds water and drying is slow. The completed assembly needs a suitable material and a way to manage water. Certain service conditions can also require preservative treatment."],
      ["Verify ambiguous trade names", "A yard abbreviation or verbal description can be less specific than the panel stamp. Read the bond classification actually marked on the sheet, then confirm the grade and manufacturer’s recommendations for the intended use. Use the project specification to resolve substitutions, especially where a face or edge remains exposed."],
    ],
    example: ["Two roof details", "A sheathing sheet exposed briefly before roofing goes on and a panel that remains exposed at the finished edge see different conditions. Trace the path rain takes on each drawing, check the material specified for each location, and raise any mismatch before the sheets are installed."],
    refs: ["stamp", "moisture"], next: ["/wood-durability/", "See how wood takes up and sheds water"],
  },
  {
    slug: "measure-panel-thickness", chapter: "panel-specifications", title: "Measure actual panel thickness",
    aliases: "nominal actual thickness performance category caliper decimal thickness dado groove tolerance 18 mm 3/4",
    summary: "Keep the order label and your shop measurement separate when fitting grooves, backs and edges.",
    figure: { measure: true, samples: [
      ["Dimension across both faces", ["ply-long", "ply-cross", "ply-long", "ply-cross", "ply-long"], "Measure the complete panel at several clean locations."],
    ], fields: [
      ["Specify", "Performance Category or supplier designation"],
      ["Fit", "Measured thickness of the delivered stock"],
    ], caption: "For finish joinery, include any factory laminate, veneer or other facing in the dimension you measure." },
    sections: [
      ["Keep three values in view", "A structural panel can carry both a fractional Performance Category and a decimal thickness declaration, and the actual sheet has manufacturing tolerances. Cabinet stock may use a different naming or grading system. Keep the supplier designation, the declared thickness and your own measurements distinct in the job record."],
      ["Measure the assembly that must fit", "Use a caliper on multiple clean points and on more than one sheet if the batch will share a joinery setup. Remove loose debris and avoid damaged or swollen edges when estimating ordinary thickness. Include face coverings and account for the condition in which the part will be assembled."],
      ["Test a joint before committing the batch", "A groove must fit the stock as well as suit the adhesive and assembly sequence. A snug test piece from one panel does not describe every sheet in a mixed delivery. Group sheets that fit the same setup or adjust the joint design before committing grooves that cannot be moved."],
    ],
    example: ["A back panel that will slide into a groove", "Measure the back material and make a sample groove in an offcut of the side panel. Slide a strip through the full test length and check its fit after the intended finish. Use that verified setup to release the final cut list."],
    refs: ["thickness", "veneer"], next: ["/cabinet-cut-list-calculator/", "Update the cabinet cut list"],
  },
];
