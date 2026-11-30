export const sources = {
  handbook: ["USDA Forest Products Laboratory, Wood Handbook (2021)", "https://research.fs.usda.gov/fpl/wood-handbook"],
  mill: ["USDA Forest Service, Life-Cycle Inventory of Hardwood Lumber Manufacturing", "https://research.fs.usda.gov/download/treesearch/52610.pdf"],
  drying: ["USDA Forest Products Laboratory, Drying and Control of Moisture Content", "https://research.fs.usda.gov/treesearch/download/62261.pdf"],
  nhla: ["National Hardwood Lumber Association, Grading Rules", "https://www.nhla.com/services/nhla-grading-rules"],
  plywood: ["APA, Plywood and Panel Ratings", "https://www.apawood.org/engineered-wood-products/plywood-osb/plywood/"],
  veneer: ["USDA Forest Products Laboratory, Techniques for Peeling, Slicing, and Drying Veneer", "https://www.fpl.fs.usda.gov/documnts/fplrp/fplrp228.pdf"],
  scl: ["APA, Structural Composite Lumber", "https://www.apawood.org/engineered-wood-products/structural-composite-lumber-scl/"],
  glulam: ["APA, Glulam", "https://www.apawood.org/engineered-wood-products/glulam/"],
  clt: ["APA, Cross-Laminated Timber", "https://www.apawood.org/engineered-wood-products/cross-laminated-timber-clt"],
  awpa: ["American Wood Protection Association, Information for Specifiers", "https://awpa.com/info/technical/specifiers"],
  epa: ["US EPA, Composite Wood Formaldehyde Standards for Consumers", "https://www.epa.gov/formaldehyde/frequent-questions-consumers-about-formaldehyde-standards-composite-wood-products-act"],
  fsc: ["Forest Stewardship Council, Chain of Custody Certification", "https://connect.fsc.org/certification/chain-custody-certification"],
  pefc: ["PEFC UK, Chain of Custody Certification", "https://pefc.co.uk/certification/chain-of-custody-certification/"],
};

export const chapters = [
  { id: "forest-and-mill", title: "Forest & sawmill", summary: "Follow a log from sorting to the first saleable boards." },
  { id: "drying-and-grading", title: "Drying & grading", summary: "See why boards move, what defects look like and what a grade actually measures." },
  { id: "manufactured-products", title: "Manufactured products", summary: "Read panel labels and understand what veneers, fibres and laminations do." },
  { id: "purchasing-and-reuse", title: "Purchasing & reuse", summary: "Compare quotes, verify delivery and follow material through its next use." },
];

export const articles = [
  {
    slug: "from-log-to-board", title: "From Log to Board", chapter: "forest-and-mill",
    summary: "Follow a sawlog through sorting, primary breakdown, edging and trimming, and see where the rest of the wood goes.",
    sections: [
      ["What the mill receives", "Bucking divides a stem into logs of useful lengths. A mill sorts those logs by factors such as species, diameter, length and visible defects because a log that suits veneer or long dimension stock may be better directed to a different line. A log scale may estimate volume or expected board-foot output using a specified rule. Record that rule alongside the number when comparing suppliers."],
      ["What the saws do", "A debarker removes bark before primary breakdown. The headrig opens the log into slabs, boards or a cant, which can then be resawn. An edger removes irregular edges to set width. A trimmer cuts the ends to length and may remove damage. Mill equipment and order of operations vary with the product and log mix."],
      ["What remains after sawing", "The line produces rough green lumber alongside bark, slabs, edgings, chips and sawdust. Depending on cleanliness and local buyers, some residues go to fibre products, bedding or energy. Measure recovery at a defined stage because green rough output, dried saleable output and finished parts have different volumes."],
    ],
    example: ["Compare two mill reports", "A mill reports 55% green lumber recovery by solid cubic volume. A cabinet shop reports 70% part yield from purchased dry boards. Keep both numbers with their own inputs and outputs. For a log-to-part calculation, track drying and grading losses between them and bring all volumes to compatible measurement bases."],
    terms: ["bucking", "cant", "log-scale", "lumber-recovery"], refs: ["mill", "handbook"], tool: ["/solid-wood-milling/", "Solid Wood Milling"],
  },
  {
    slug: "growth-rings-and-sawing-patterns", title: "Growth Rings and Sawing Patterns", chapter: "forest-and-mill",
    summary: "Read board ends and recognise how ring orientation changes the figure and across-width movement of solid timber.",
    sections: [
      ["Start with the end grain", "Locate the growth rings and the direction to the pith on the end of a board. Rings that run roughly parallel to a wide face tend to produce a flatsawn face. Rings that meet it steeply tend to produce vertical grain. A single wide board can contain a range of angles, especially when cut close to the log centre."],
      ["How the cut affects appearance", "Flatsawn boards often show cathedral figure on the broad face. Quartersawn oak can display conspicuous ray fleck where the cut exposes rays. Rift-oriented stock is often selected for straighter, quieter figure. Commercial grade and sawing labels can use different angle conventions, so use a sample when visual agreement matters."],
      ["How the cut affects movement", "For many species, shrinkage tangential to the rings exceeds radial shrinkage. A flatsawn board therefore often moves more across its width than a comparable vertical-grain board under the same moisture change. Both move. Species, ring orientation, board width and the range of in-service humidity all affect the result."],
    ],
    example: ["Match a row of oak doors", "If several narrow door stiles need a consistent straight pattern, show the supplier an approved face and specify how much ray fleck and colour variation you can accept. Compare faces and ends from the actual delivery before assigning the longest stiles."],
    terms: ["flatsawn", "quartersawn", "riftsawn", "ray-fleck"], refs: ["handbook"], tool: ["/wood-movement/", "Wood Movement Planner"],
  },
  {
    slug: "species-heartwood-and-sapwood", title: "Species, Heartwood and Sapwood", chapter: "forest-and-mill",
    summary: "Understand what species and colour tell you about a board, and which properties deserve a separate specification.",
    sections: [
      ["A trade name can cover a group", "A common name can refer to several species. Commercial lumber may be sold as a species group, while letters on a structural grade mark identify the grouping used for that grade. Record the exact species or accepted group where appearance, treatability or design values depend on it."],
      ["Read the cross section", "Sapwood is the outer region that conducted water in the living tree. Heartwood forms further inward. Its colour often differs, although the boundary can be subtle. Extractives in the heartwood influence colour and can contribute to natural decay resistance in some species. Durability varies across species and within material."],
      ["Separate appearance and performance", "A shipment can meet a species requirement while showing wide variation in colour and density. Janka hardness describes resistance to indentation in a particular test. Bending stiffness, natural durability and dimensional movement describe other behaviours. Choose the property that corresponds to the part and ask whether the data refer to representative wood or a graded product."],
    ],
    example: ["Specify a visible walnut face", "If the approved sample has a mostly dark face, write down the allowed sapwood on the visible side and agree what the reverse can look like. Check the grade and moisture separately so the colour requirement can be inspected on delivery."],
    terms: ["species-group", "heartwood", "sapwood", "pith"], refs: ["handbook"], tool: ["/wood/", "Wood Species Database"],
  },
  {
    slug: "moisture-from-kiln-to-room", title: "Moisture From Kiln to Room", chapter: "drying-and-grading",
    summary: "Interpret kiln-dried labels, dry-basis moisture readings and equilibrium moisture content through a board’s life.",
    sections: [
      ["What the percentage measures", "Wood moisture content is normally stated on an oven-dry mass basis. Subtract oven-dry mass from the initial mass, divide by oven-dry mass and multiply by 100. A green board can exceed 100% on this basis when its water weighs more than its oven-dry wood."],
      ["What drying controls", "A kiln manages temperature, humidity and air circulation to remove moisture at a rate suited to the species and thickness. Surface layers can dry sooner than the core. Equalising can reduce board-to-board variation and conditioning can relieve some drying stresses, according to the applicable schedule and material."],
      ["What happens after delivery", "Wood exchanges moisture with the surrounding air and approaches an equilibrium that depends chiefly on relative humidity and temperature. A kiln-dried bundle can pick up moisture during transport or storage. Use a meter suited to the stock, account for species and temperature where required by the instrument, and sample multiple boards and positions."],
    ],
    example: ["Interpret a test piece", "A specimen weighs 216 g when sampled and 200 g after oven drying. Its dry-basis moisture content is 8%. Record the original and dry masses and the sample location. One measurement describes that specimen and may miss variations through the thickness or across the load."],
    terms: ["moisture-content", "equilibrium-moisture-content", "kiln-dried", "fiber-saturation-point"], refs: ["handbook", "drying"], tool: ["/wood-movement/", "Wood Movement Planner"],
  },
  {
    slug: "drying-defects-and-lumber-inspection", title: "Drying Defects and Lumber Inspection", chapter: "drying-and-grading",
    summary: "Distinguish cup, bow, crook and twist, then assess what internal drying defects can mean for recovered parts.",
    sections: [
      ["Look along three directions", "Sight the face along its length for bow, and the edge along its length for crook. Lay a straightedge across the face for cup. Place the board on a flat reference surface or use winding sticks to reveal twist. Record the defect and how much thickness or width would have to come off to establish flat, straight references."],
      ["Check faces and ends", "An end check is a separation along the grain near an exposed end. A surface check may run along a face. Severe drying can create internal checking, often called honeycomb, which can appear only after stock is cut or machined. Document suspect cuts and the original board ID when discussing a claim."],
      ["Watch what a cut releases", "Where residual stress exists, ripping or resawing can change the shape of a piece. Removing stock from opposite faces can also expose material at a different moisture content. Trial a board from the lot before committing costly long parts and allow time to verify the rough blanks stay within machining allowances."],
    ],
    example: ["Allocate a cupped board", "A wide board cannot clean up to the required thickness as a single tabletop part. Check whether ripping it into narrower strips before flattening would preserve enough thickness. Account for the saw cut, the straightening allowance and the project's allowable glue lines before reallocating it."],
    terms: ["cup", "bow", "crook", "twist", "casehardening", "honeycomb"], refs: ["drying", "handbook"], tool: ["/solid-wood-milling/", "Solid Wood Milling"],
  },
  {
    slug: "hardwood-grades-and-structural-stamps", title: "Hardwood Grades and Structural Stamps", chapter: "drying-and-grading",
    summary: "Work out whether a grade addresses usable clear cuttings, structural properties or the surface appearance you need.",
    sections: [
      ["Hardwood grade and clear cutting yield", "NHLA rules for North American hardwood lumber consider the size and number of recoverable clear cuttings, among other requirements. FAS generally supports larger clear parts. No. 1 Common may give good recovery for smaller pieces. Check species exceptions, board size, and face requirements in the applicable rules."],
      ["Structural grades and marks", "Structural lumber is assigned properties under a grading and design system. A typical North American grade mark can identify the agency, mill, species or species group, grade and a seasoning designation. Visual and machine grading routes have different methods. For a structural substitution, verify the grade, species group and published values against the specification."],
      ["Appearance is a separate inspectable requirement", "A face can have acceptable strength characteristics and still differ from a finish sample. Conversely, an attractive hardwood board can lack a documented structural grade. Write visible-face acceptance criteria such as sapwood allowance, permitted knots, colour matching and where defects can occur on the part."],
    ],
    example: ["Buy stock for rails and stiles", "Compare two bundles using the longest stiles first, then the short rails. A higher hardwood grade can be worth more if it supplies uninterrupted length. Shorter parts may recover well from a common grade if clear areas can fit around defects."],
    terms: ["fas", "fas-one-face", "number-1-common", "stress-grade", "msr", "grade-stamp"], refs: ["nhla", "handbook"], tool: ["/material-list-generator/", "Material List Generator"],
  },
  {
    slug: "read-a-plywood-panel-mark", title: "How to Read a Plywood Panel Mark", chapter: "manufactured-products",
    summary: "Separate face grade, thickness, span rating, exposure classification and emissions claims on North American panels.",
    sections: [
      ["Read the mark in parts", "A structural panel trademark may show the panel grade, span rating, exposure classification, performance category and product standard. The rating on a typical APA Rated Sheathing panel has two numbers. They refer to roof and floor support spacing under the applicable conditions, with the marked strength axis placed as specified."],
      ["Check the service conditions", "Exposure 1 panels are intended to tolerate moisture during construction and similar limited exposure. Exterior panels use a bond classification for more demanding exposure. Read the actual mark and match the whole assembly and installation instructions to service. An exposure classification alone supplies no decay-retention or outdoor finish specification."],
      ["Inspect the sheet your project will use", "For cabinetry, record face and back requirements, core construction, veneer thickness where relevant, and the measured sheet thickness for grooves or hardware. In the United States, TSCA Title VI addresses emissions from covered products including specified hardwood plywood, MDF and particleboard. An emissions label answers a different question from a structural mark."],
    ],
    example: ["Read a sheathing quote", "A line reading Rated Sheathing 32/16, Exposure 1 and 15/32 Category gives you support-spacing, exposure and nominal category information. Record the manufacturer and standard from the stamp, check the design documents and obtain thickness measurements if you are fitting a machined detail."],
    terms: ["span-rating", "exposure-1", "exterior-bond", "performance-category", "tsca-title-vi"], refs: ["plywood", "epa", "handbook"], tool: ["/material-library/", "Material Library"],
  },
  {
    slug: "veneer-from-log-to-decorative-face", title: "Veneer From Log to Decorative Face", chapter: "manufactured-products",
    summary: "See how peeling, slicing, drying, matching and panel balance influence the finished appearance.",
    sections: [
      ["How a leaf is cut", "A rotary lathe turns a block against a knife, producing a broad ribbon that is clipped into sheets. A slicer takes individual leaves from a prepared flitch. Plain slicing often displays cathedral figure, while quarter slicing can emphasise straighter grain and show rays in some species. The specific log changes the result."],
      ["How leaves become a face", "After drying and sorting, neighbouring leaves can be assembled into a face. A book match flips alternate leaves, mirroring figure across seams. A slip match keeps successive leaves facing the same way. The two faces of a sliced leaf can reflect light differently, so inspect a finished sample under the intended lighting."],
      ["How a face stays flat", "A veneer is usually bonded to a substrate. A compatible back construction helps balance forces as materials respond to moisture. Make the substrate, adhesive, face and back part of the same specification. If several doors share continuous figure, preserve leaf and panel sequence through pressing and sizing."],
    ],
    example: ["Approve a run of three cabinet fronts", "Ask for a layout sample showing the seam, the sequence across the three fronts and the intended finish. Mark the top of each panel on the back and keep offcuts labelled for finish trials. Review the fronts upright, where light can reveal alternating reflection."],
    terms: ["flitch", "rotary-peeled", "plain-sliced", "book-match", "slip-match", "balance-veneer"], refs: ["veneer", "handbook"], tool: ["/veneer-layout/", "Veneer Layout Studio"],
  },
  {
    slug: "engineered-wood-product-families", title: "Engineered Wood Product Families", chapter: "manufactured-products",
    summary: "Compare strand and fibre panels, structural composite lumber, glulam and CLT by their ingredients and orientation.",
    sections: [
      ["Panels made of smaller elements", "OSB arranges elongated strands in oriented layers. Particleboard uses wood particles and MDF uses separated fibres. Each product family includes variants. A cabinet specification might emphasise surface quality and edge fastening, while sheathing depends on marked structural performance and installation details."],
      ["Engineered members", "LVL bonds thin veneers with grain largely along the member. PSL uses long veneer strands, while LSL uses oriented strands. Glulam uses sawn laminations with grain generally parallel to the member length. Product grade, layup, orientation, dimensions and published properties all matter when a member is specified."],
      ["Mass timber panels", "CLT bonds layers in a large panel, commonly with adjacent layers set at right angles. The layup and the marked orientation matter for its performance. Determine which product and documented properties the drawing requires before assigning span, cutting openings or selecting a substitution."],
    ],
    example: ["Compare identical-looking stock lengths", "A supplier has an LVL and a glulam at the same listed depth. Record each manufacturer's product designation, properties, permitted conditions and support or connection instructions. Equal depth alone does not establish equivalence in bearing, bending or connection behaviour."],
    terms: ["osb", "mdf", "lvl", "psl", "lsl", "glulam", "clt"], refs: ["handbook", "scl", "glulam", "clt"], tool: ["/material-library/", "Material Library"],
  },
  {
    slug: "compare-lumber-quotes", title: "How to Compare Lumber Quotes", chapter: "purchasing-and-reuse",
    summary: "Reconcile board feet, nominal sizes, surfacing, machining losses and the dimensions your order must deliver.",
    sections: [
      ["Ask what got measured for billing", "A board foot equals 144 cubic inches, often calculated as thickness in inches × width in inches × length in feet ÷ 12. Commercial hardwood tally can use conventions that differ from the finished dimensions on a tape. Clarify the tally rule, thickness basis and any drying or surfacing adjustment in writing."],
      ["Describe the condition at delivery", "Read quarter thickness as the rough stock designation in the relevant hardwood context. A 4/4 quote and an S4S quote may describe different delivered thicknesses. Ask for actual minimum dimensions after surfacing, usable length and width ranges, and an explicit moisture requirement where the project needs one."],
      ["Price the board allocation", "List the longest and widest clear parts first. Factor out end checks, wane, knots, surfacing stock and saw kerf where they affect recovery. Separate purchased tally from recoverable blanks, and include freight and milling when comparing quotes. Keep long clear parts visible in the tally so short-part yield does not hide a shortage of full lengths."],
    ],
    example: ["Normalize one line item", "A rough board measured at 1 in × 6 in × 8 ft has a geometric volume of 4 board feet. If another quote bills surfaced stock by linear foot, convert both quotes to total delivered cost for enough material to make the same part list. Keep each seller's commercial invoice basis in your notes."],
    terms: ["board-foot", "four-quarter", "nominal-size", "s2s", "s4s", "net-tally"], refs: ["handbook", "nhla"], tool: ["/board-foot-calculator/", "Board Foot Calculator"],
  },
  {
    slug: "preservative-treatment-and-use-categories", title: "Preservative Treatment and Use Categories", chapter: "purchasing-and-reuse",
    summary: "Read a treated-wood tag and carry the intended service exposure into the purchase and receiving check.",
    sections: [
      ["What the category describes", "An AWPA Use Category describes a service environment. UC3B is an above-ground category for exterior exposure and UC4A covers general ground-contact use, including some above-ground situations with comparable hazards. Verify the commodity and application with the appropriate specifications and the product's tag."],
      ["What to retain from the tag", "Record the use category, preservative, retention and inspection or treating information where marked. Retention describes the quantity of preservative in a defined amount of wood under an applicable test and specification. Cross-check the end tag against the order, especially when visually similar bundles carry different categories."],
      ["What changes after production", "An offcut can expose a cross section with different preservative penetration. Keep the supplier's instructions for field cuts, suitable hardware and handling with the order. Where a project uses naturally durable wood or modified wood, check the product's own documented exposure limits and assembly details."],
    ],
    example: ["Receive posts and fence pickets", "Separate the post and picket bundles on arrival and photograph both tags. Compare each label with the intended service conditions. If the post tag is ambiguous or missing, resolve it with the supplier while the bundles and lot records are intact."],
    terms: ["use-category", "uc3b", "uc4a", "retention", "penetration"], refs: ["awpa", "handbook"], tool: ["/checklists/#materials-purchasing", "Purchasing Checklists"],
  },
  {
    slug: "chain-of-custody-and-recovered-wood", title: "Chain of Custody and Recovered Wood", chapter: "purchasing-and-reuse",
    summary: "Trace a certified claim or a recovered lot through the delivery record, then choose a reuse route suited to the material.",
    sections: [
      ["Follow the claim through the transaction", "FSC and PEFC chain-of-custody systems define how claims are carried through supply chains. Ask for the applicable claim on the sales or delivery document and verify that the supplier's certificate and scope cover the product when your order requires certification. Retain that evidence with your own records."],
      ["Give recovered wood a lot identity", "Separate salvage lots by source, dimensions, condition and known treatment or coating history. Mark uncertain stock and keep the inspection record linked when bundles are split. Deconstruction timber can carry old fasteners or coatings, while urban logs can contain embedded foreign objects. A provenance note can guide screening and whether to hold stock for review."],
      ["Choose an outlet by condition", "Keep clean, identifiable lengths available for direct reuse. Smaller clean material may suit other uses where local outlets accept it. Suspect, coated or treated wood needs a route based on local requirements and the receiving facility's criteria. Make the material identity visible at transfer so the next handler can decide with the same evidence."],
    ],
    example: ["Keep a mixed delivery traceable", "Label new certified boards by the supplier's document and recovered boards by their source lot. When a reclaimed bundle is split, give both groups a reference back to the same intake record. Record the finished parts and remaining lengths separately so the next order can distinguish stock available for reuse."],
    terms: ["chain-of-custody", "certification-claim", "controlled-wood", "reclaimed-wood", "lot-id"], refs: ["fsc", "pefc", "handbook"], tool: ["/urban-wood/", "Urban Wood Recovery"],
  },
];
