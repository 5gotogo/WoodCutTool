export const published = "2026-12-01";

export const sources = {
  handbook: ["USDA Forest Products Laboratory · Wood Handbook, chapter 13: Drying and Control of Moisture Content and Dimensional Changes", "https://research.fs.usda.gov/treesearch/62261"],
  hardwood: ["Denig, Wengert and Simpson · Drying Hardwood Lumber, FPL-GTR-118", "https://research.fs.usda.gov/treesearch/5710"],
  air: ["USDA Forest Products Laboratory · Air Drying of Lumber, FPL-GTR-117", "https://research.fs.usda.gov/treesearch/5730"],
  gradient: ["Zhiyong Cai · A New Method of Determining Moisture Gradient in Wood", "https://research.fs.usda.gov/treesearch/31110"],
};

export const articles = [
  {
    slug: "why-wood-dries-from-the-outside-in",
    title: "Why Wood Dries From the Outside In",
    summary: "Follow moisture from the core to the surface and see how uneven shrinkage puts a drying board under stress.",
    image: "moisture-gradient",
    alt: "Cross-section of a plank with a blue overlay that fades from a darker core to a paler surface",
    caption: "Darker blue represents a wetter core at one stage of drying. The colors illustrate a possible moisture gradient without assigning measured values.",
    sections: [
      ["Follow the moisture through the board", "A freshly sawn board contains water in cell cavities and in the cell walls. When the air can take up moisture, water evaporates from exposed surfaces while moisture moves outward from within the board. The surface can lose water faster than the interior can supply it. At that point the board has a moisture gradient, with lower moisture content near the surface and higher moisture content deeper inside. The difference depends on the wood, thickness and drying conditions."],
      ["Why the surface can check first", "As a layer of wood dries below its fiber saturation region, loss of water from the cell walls causes that layer to shrink. Early in drying, the wetter core restrains the surface layers as they try to shrink. The surface is pulled into tension and can check if the stress exceeds what the wood can carry. Later, as the core dries and tries to shrink, the stresses can reverse. A surface check may close up at this stage and become harder to see."],
      ["Compare thickness and measurement depth", "Thick stock gives moisture in the center a longer path to the face. Even two boards of the same species in the same stack can be at different stages if their thicknesses differ. A moisture meter reads a volume or depth determined by its sensor. A surface-weighted reading on thick material can miss the wetter center. For a depth comparison, use an instrument and probes suited to the stock and record where and how each reading was taken."],
    ],
    example: ["Compare a shallow and a deeper reading", "On a spare thick blank, suppose an insulated-pin meter reads 9% near the face and 14% deeper in the board, using the same species and temperature settings. The five-percentage-point spread is evidence of a local gradient. Record both depths and readings, then sample more blanks before judging the batch. Averaging those two numbers does not give a measured whole-board moisture content."],
    refs: ["handbook", "hardwood", "gradient"],
    next: ["/wood-drying/how-to-stack-lumber-for-air-drying/", "Read how a stack exposes both faces to air"],
  },
  {
    slug: "how-to-stack-lumber-for-air-drying",
    title: "How a Lumber Stack Lets Boards Dry",
    summary: "See how a level base, aligned stickers and shelter work together to help rough boards dry evenly.",
    image: "stickers",
    alt: "Aligned columns of small spacer sticks separating the courses of a lumber stack",
    caption: "Each sticker separates layers for airflow. Aligning the stickers vertically passes the weight of the pile to the base.",
    sections: [
      ["Give air a path between each course", "A sticker is a narrow strip of wood set across the boards between courses. It opens a passage so the broad faces can exchange moisture with moving air. Use dry, uniform-thickness stickers and sort lumber into groups by thickness and compatible drying behavior. Check that the passages stay open at the sides of the stack. Raising the pile on a stable, level base makes room for air beneath it and keeps the bottom course away from ground moisture."],
      ["Support the boards at the same points", "Place the first sticker rows over the base supports and line up every row above them. If a sticker lands between the rows beneath it, the board below has to bridge the load. Provide support near board ends and along the length. The appropriate spacing depends on board thickness, flexibility and the stack design. After adding a few courses, sight along both sides and correct a shifted row before the stack is too heavy to adjust."],
      ["Protect the ends and keep the sides open", "A roof or raised cover shields a pile from rain and direct sun while leaving the sides open to the air. The exposed end grain can lose moisture rapidly and check before the rest of the board is dry. An end coating intended for green lumber can slow that loss when applied promptly. Outdoor air drying follows local weather. Species, thickness, season and storage conditions affect both the time and the moisture level you can reach before a finishing step indoors or at a kiln."],
    ],
    example: ["Inspect a mixed stack before leaving it to dry", "Suppose a stack contains 25 mm boards and 50 mm blanks. Make separate piles or stack groups so that each course has even bearing and the thick stock can be monitored on its own. Check that the sticker rows sit above the base supports, then tag the groups with their thickness and stacking date. Use the tag to track repeat moisture readings instead of predicting a finish date from a rule of thumb."],
    refs: ["air", "hardwood", "handbook"],
    next: ["/wood-drying/reading-drying-checks/", "See what an end check can tell you"],
  },
  {
    slug: "reading-drying-checks",
    title: "Read End Checks, Surface Checks and Honeycomb",
    summary: "Trace where drying cracks start, why some disappear from view and how to allow for them in a cut list.",
    image: "drying-checks",
    alt: "Narrow crack running inward from one edge of a board’s exposed end grain",
    caption: "A visible end check marks where the crack intersects the end. Its reach along the length of the board can be longer than the exposed opening suggests.",
    sections: [
      ["Start on the face and the end", "A surface check opens on a face as the outside dries and shrinks against the wetter interior. An end check opens at the end grain and can continue along the board. Examine a clean face under raking light and look at both ends. Track where the check is visible, whether it meets an edge and which intended parts cross it. Keep this information alongside face appearance when selecting the stock."],
      ["Look for defects that become visible after a cut", "Honeycomb is internal checking. Some internal checks extend from earlier surface or end checks, which can close at the exterior later in drying. A fresh crosscut or a newly exposed surface can reveal cracks hidden before milling. A sound sacrificial cut tells you about that plane in that board. It does not establish the condition of the rest of the board or of adjacent boards in the lot."],
      ["Translate the defect into usable part length", "Keep rough lengths and final lengths separate while planning. Set aside some stock for test cuts, and mark which blanks have joints or visible faces near an end. When a trim exposes a crack, measure the remaining usable length before committing that board to a part. A surface stain and a crack call for different checks. Color can be a finish issue, while a crack is a separation in the wood and can also affect joinery or service. Load-bearing material needs the appropriate grade and acceptance criteria."],
    ],
    example: ["Reassign a board before cutting a matching set", "A 1,140 mm board is marked for a 1,050 mm furniture rail. After trimming a checked end, only 1,015 mm of verified usable length remains. Move that board to a shorter part and select another for the rail. If its matching rail has the same grain requirement, check both replacement faces together before consuming the spare stock."],
    refs: ["hardwood", "handbook"],
    next: ["/wood-drying/acclimating-lumber-before-milling/", "Check the batch before final milling"],
  },
  {
    slug: "acclimating-lumber-before-milling",
    title: "When Is Lumber Ready to Mill?",
    summary: "Compare moisture readings over time, account for the destination room and decide when to make the final cuts.",
    image: "shop-conditioning",
    alt: "Pin-style moisture meter leaning against a rough board on a workbench",
    caption: "Sample multiple boards at marked locations so that later readings can be compared at the same spots and settings.",
    sections: [
      ["Start with the place the piece will live", "At stable temperature and relative humidity, wood tends toward an equilibrium moisture content, or EMC. The conditions at a covered yard, shop and heated room can differ, so lumber can lose or gain water along that route. A kiln-dried label describes earlier processing. To choose a usable range for an indoor build, consider the destination and its expected humidity, along with any product or project requirements. A stable reading in a damp shop can still be too high for a drier room."],
      ["Take repeat readings you can compare", "Mark several boards across the lot, including thick stock and pieces from different parts of the stack. Use the same locations and sensor depths on later visits, and apply the species, density or temperature settings specified for your meter. Record the date and shop conditions. Pay attention to the spread between boards and to trends over time. A stable surface reading on thick stock leaves open the question of a wetter core."],
      ["Leave room for a second machining pass", "Once the stock is close to the intended conditions, rough-mill a representative piece with extra thickness and width. Store the rough blanks with air access to both faces. Recheck moisture and shape before bringing the pieces to size or cutting joinery. A blank can move after flattening or resawing because the cut exposes wood at a different moisture content or releases internal stress. If a blank moves beyond its remaining allowance, separate it and rethink the part assignment before machining the rest of the set."],
    ],
    example: ["Read the trend in a batch of drawer fronts", "In an illustrative shop log, three blanks read 8%, 9% and 12% on arrival, then 8%, 8% and 10% at the same spots with the same settings. The third blank is still changing compared with the first two. Keep it out of the final sizing pass while you check its trend and depth, and judge the first two against the intended room and project requirements. The example percentages describe a batch comparison rather than a universal target."],
    refs: ["handbook", "hardwood"],
    next: ["/solid-wood-milling/", "Plan the rough and final milling passes"],
  },
];
