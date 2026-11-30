export const sources = {
  properties: ["USDA Forest Products Laboratory, Wood Handbook chapter 5: Mechanical Properties of Wood", "https://research.fs.usda.gov/treesearch/62244"],
  moisture: ["USDA Forest Products Laboratory, Wood Handbook chapter 4: Moisture Relations and Physical Properties of Wood", "https://research.fs.usda.gov/treesearch/62243"],
  fastenings: ["USDA Forest Products Laboratory, Wood Handbook chapter 8: Fastenings", "https://research.fs.usda.gov/treesearch/62253"],
  equations: ["USDA Forest Products Laboratory, Wood Handbook chapter 9: Structural Analysis Equations", "https://research.fs.usda.gov/treesearch/62251"],
  adhesives: ["USDA Forest Products Laboratory, Wood Handbook chapter 10: Wood Adhesives", "https://research.fs.usda.gov/treesearch/62250"],
  composites: ["USDA Forest Products Laboratory, Wood Handbook chapter 12: Mechanical Properties of Wood-Based Composite Materials", "https://research.fs.usda.gov/treesearch/62260"],
  plywood: ["APA, Plywood: Panel Strength Axis and Span Ratings", "https://www.apawood.org/engineered-wood-products/plywood-osb/plywood/"],
  shelves: ["Nurgul Denizli, Purdue University: Improving the Strength and Durability of Panel-Based Cabinet Furniture", "https://docs.lib.purdue.edu/dissertations/AAI3075653/"],
  corners: ["Yuksel et al., BioResources: Panel Type, Corner-Joint Moment Resistance and Cabinet Stiffness", "https://bioresources.cnr.ncsu.edu/resources/effect-of-the-panel-type-and-panel-thickness-on-moment-resistance-of-screw-jointed-corner-joints-and-stiffness-of-four-member-cabinets/"],
  backs: ["Janíková et al., Wood Material Science & Engineering: Furniture Carcass Deformation and Back Panels", "https://www.tandfonline.com/doi/full/10.1080/17480272.2025.2571181"],
};

export const chapters = [
  { id: "material-behavior", title: "Wood and panel properties", summary: "Read the direction of the fibres, interpret test numbers and find the working axis of a panel." },
  { id: "bending-and-supports", title: "Bending and supports", summary: "Trace how thickness, span, load placement and support conditions affect movement." },
  { id: "joints-and-frames", title: "Joints and load paths", summary: "See what happens where screws, glue lines and cabinet backs connect parts." },
  { id: "time-and-service", title: "Time and moisture", summary: "Tell elastic sag apart from creep, seasonal movement and changes in the supports." },
];

export const articles = [
  {
    slug: "why-grain-direction-matters", chapter: "material-behavior", title: "Why Grain Direction Matters Under Load",
    summary: "Use the longitudinal, radial and tangential directions to explain why a board bends, splits or crushes differently as you turn it.",
    sections: [
      ["Find the three directions", "Longitudinal follows the fibres. Radial runs across the rings toward or away from the pith. Tangential follows the local tangent to the growth rings. The two cross-grain directions can behave differently because the wood structure is different in each plane. Start at the end grain and then follow the fibre direction on the faces. A board cut out of a log rarely holds a single ring angle across its full width."],
      ["Follow the fibres through the shape", "A straight board loaded along the grain usually resists stretching more stiffly than it does across the grain. In a curved rail sawn from flat stock, the outline can cut across fibres and leave short grain at the narrow end. A force that opens that end can separate a small group of fibres from the rest of the rail. The direction in which a crack can run may be easier to see on an edge than on the decorative face."],
      ["Read knots and slope locally", "Fibres turn around knots. A straight-looking board can therefore have grain that runs out of an edge at a highly stressed location. A clear straight-grain property table describes tested material under specific conditions. A shaped part with holes, curved outlines and grain deviations needs its own assessment."],
    ],
    example: ["Lay out two curved furniture rails", "Trace both blanks on a board and check where the fibres exit the narrow ends. Turn or move the tracing to keep longer fibres through the neck, then check the visible face and where the joinery lands. Record the part orientation before cutting mirrored rails."],
    refs: ["properties"], tool: ["/wood/", "Wood Species Database"],
  },
  {
    slug: "stiffness-strength-and-hardness", chapter: "material-behavior", title: "Stiffness, Strength and Hardness in Wood",
    summary: "Match modulus of elasticity, bending strength and Janka hardness to the behaviour you are trying to compare.",
    sections: [
      ["Stiffness describes movement", "Elastic modulus describes how much a material strains under a given stress in the elastic range. For a shelf, bending stiffness also depends on its cross section, commonly expressed as the product EI. Two shelves made from the same wood can show very different deflection when their thicknesses or orientations differ. Check whether the published modulus describes bending or direct loading along a particular direction."],
      ["Strength describes failure in a test", "Modulus of rupture is a calculated bending stress at maximum load in a bending test. It is useful for comparing results obtained under comparable conditions. A small clear specimen avoids many features found in full-size stock. Grade, stress concentrations, moisture and loading duration affect how tested properties relate to a specific use."],
      ["Hardness describes an indentation", "Janka hardness measures the force to press a steel ball of specified size to a specified depth into the wood. Use it when discussing dents in a surface, with test direction and condition in mind. Wear, scratch resistance and finish damage also depend on the surface system and how it is used."],
    ],
    example: ["Choose evidence for a desktop", "For dents from a hard object, look at indentation results and the proposed finish. For flex between the supports, compare span, construction and bending stiffness. If an arm or vise will be fixed to the edge, review the part of the top and its attachment that actually resist the clamp force."],
    refs: ["properties", "equations"], tool: ["/timber-industry/hardwood-grades-and-structural-stamps/", "Read Hardwood Grades and Structural Stamps"],
  },
  {
    slug: "plywood-strength-axis", chapter: "material-behavior", title: "Plywood Has a Strength Axis",
    summary: "Use the layup and product data to decide which way a plywood shelf or panel should span.",
    sections: [
      ["Read the plies from the outside in", "Adjacent veneers often alternate grain direction, which spreads useful properties across the panel. In bending, material far from the neutral axis experiences more tensile or compressive strain. As a result, the face veneers and nearby layers can contribute strongly to stiffness along their grain. Core type, individual ply thicknesses and layup affect the contribution."],
      ["Identify the axis before nesting", "For marked structural panels, read the strength-axis indication and the appropriate product documentation. Running that axis across supports means running it from support to support. APA plywood guidance describes the long panel dimension as the usual strength-axis direction unless marked otherwise. For decorative sheets and specialty cores, use the data for the specific product when performance matters."],
      ["Keep the axis with the part", "A cut layout can rotate a rectangle without changing its dimensions. A spreadsheet with only length and width can therefore hide a performance change. Add an axis or grain constraint to the part, label offcuts and preserve the orientation through machining. A decorative face direction and a reported bending axis may need separate fields on the drawing."],
    ],
    example: ["Compare two cuts from one sheet", "One cut leaves the marked axis running between the left and right cabinet sides. The rotated cut makes it run from the front edge to the back. Keep track of which published stiffness direction each cut would use and compare the actual support layout before accepting the rotation."],
    refs: ["composites", "plywood"], tool: ["/material-library/", "Material Library"],
  },
  {
    slug: "why-shelf-span-and-thickness-matter", chapter: "bending-and-supports", title: "Why Shelf Span and Thickness Matter",
    summary: "Use a simple beam model to see why a slightly longer span or a thicker section can change sag substantially.",
    sections: [
      ["Start with a simple model", "Model a straight shelf as a rectangular beam with constant stiffness resting on two ideal simple supports. Under a uniform line load w, the midspan bending deflection is 5wL⁴/(384EI), where L is the model span. A pin-and-roller idealisation allows rotation at the ends. Cabinet sides, shelf pins, back ledgers and hardware can depart from those conditions."],
      ["Decide what stays constant", "If the same total load W is spread across each span, w = W/L and the deflection varies with L³. If the load per unit length stays the same, the longer shelf also carries more weight, and deflection varies with L⁴. With all other inputs held fixed, a 20% span increase gives about 1.73 times the deflection in the first case and 2.07 times in the second."],
      ["Thickness acts through the cross section", "For a homogeneous rectangular beam, I = bh³/12, with shelf depth b and vertical thickness h. Increasing only h by 20% gives about 0.58 times the deflection under the same applied load in this model. A taller front edge contributes if it shares bending loads through a connection that transfers shear. Decorative edging alone gives no basis for crediting that effect."],
    ],
    example: ["Compare two 800 mm shelf designs", "With the same material, depth, span and applied load, increasing a uniform rectangular section from 18 to 21 mm gives (18/21)³, or about 0.63 times the bending deflection. The comparison omits self-weight changes, connection compliance and creep. Record those separately for a real shelf."],
    refs: ["equations", "shelves"], tool: ["/shelf-sag-calculator/", "Shelf Sag Calculator"],
  },
  {
    slug: "point-load-or-distributed-load", chapter: "bending-and-supports", title: "Point Loads and Distributed Loads",
    summary: "Explain why a heavy object in the middle of a shelf can produce more sag than the same weight spread across it.",
    sections: [
      ["Put the weight on a sketch", "A row of equally heavy objects spaced regularly along most of a shelf can approximate a uniform line load. A single compact item can behave more like a point load for overall bending, while its feet or corners still introduce local contact stresses. Mark the length and depth over which the item bears. An object at the front edge can also twist a part or load its front supports more heavily."],
      ["Compare equal total loads", "In the bending-only model of a simply supported beam with constant EI, a centre point load P gives PL³/(48EI) midspan deflection. Spreading the same load uniformly over the span gives 5PL³/(384EI). The centre point case gives 1.6 times the midspan deflection. Moving the load toward one end changes the reactions and location of peak deflection."],
      ["Look at the supports too", "For an ideal beam in equilibrium, the reactions sum to the applied weight. At midspan the two reactions are equal. A point load closer to the left support shifts a larger share to that support. Even when the centre flex decreases, one bracket, pin or small bearing area can see more demand."],
    ],
    example: ["Sketch a compact amplifier on a media shelf", "Mark the centre of its weight along the span and where its feet land in depth. Note whether the footprint leaves the front unsupported or spans a partition. Keep the load location with the weight when comparing designs or assessing how the shelf will be used."],
    refs: ["equations"], tool: ["/learn/record-cabinet-shelf-span-guide/", "Record a Cabinet Shelf Span"],
  },
  {
    slug: "simple-fixed-and-cantilever-supports", chapter: "bending-and-supports", title: "Simple Supports, Fixed Ends and Cantilevers",
    summary: "Match the model to what the shelf, bracket or overhang can actually do at its supports.",
    sections: [
      ["Check for rotation and movement", "An ideal simple support restrains vertical movement and lets the beam rotate. A fixed end restrains movement and rotation. A cantilever projects past a fixed end to a free end. Real shelves fall between textbook ideals when their screws, pins, joints or cabinet sides deform. A shelf end touching a side panel does not necessarily prevent end rotation."],
      ["A support changes the internal forces", "For a uniform load on a simply supported beam, bending is greatest at midspan. A uniformly loaded cantilever has its greatest bending moment at the fixed end. Under the cantilever model, the free end travels the most. A connection that supplies rotational restraint must also transfer the resulting moment into a backing part."],
      ["Draw supports that have somewhere to send force", "A full-height partition can shorten a span if it actually bears and continues the load path to the base. A rear cleat only restrains the edge it contacts and may behave differently across the shelf depth. A continuous shelf over three supports differs from two independent planks, especially if the middle support settles or has a gap."],
    ],
    example: ["Review a projecting desktop", "Draw the area that projects beyond the last cabinet and mark where the largest expected load can sit. Trace the resisting forces from the top into the cabinet and its anchorage. Check the connection and the backing part before assuming the cabinet edge behaves as a perfectly fixed support."],
    refs: ["equations", "shelves"], tool: ["/shelf-pin-layout/", "Shelf Pin Layout"],
  },
  {
    slug: "how-wood-screws-transfer-load", chapter: "joints-and-frames", title: "How Wood Screws Transfer Load",
    summary: "Distinguish withdrawal, lateral loading and head pull-through to understand what a screw connection has to resist.",
    sections: [
      ["Name the direction of force", "Withdrawal pulls along the screw axis and mobilises the wood around the engaged threads. Lateral loading acts across the shank and can cause the fastener to bend or the surrounding wood to bear and crush. A screw can also stay engaged in the receiving part while its head pulls through the attached piece. An eccentric bracket can combine several of these actions."],
      ["Inspect the wood as well as the screw", "Thread penetration refers to the engaged length in the receiving member, after allowing for the thickness of the part being attached. Face, edge and end-grain connections present different conditions. A series of holes near a narrow edge can promote splitting. Use product instructions for pilot holes, edge distances, substrate and installation, particularly with a published hardware system."],
      ["Follow the first visible change", "Check for a gap under the head, a screw that rises with the bracket, crushed material or a crack linking holes. On a loose hinge, also check whether the hinge plate moves relative to screws that remain seated. Different observations point to different failure mechanisms and lead to different repair decisions."],
    ],
    example: ["Read the forces in a shelf bracket", "Mark where the shelf bears on the bracket and how far that load is from the wall. A force at the tip tends to rotate the bracket and can pull on the upper attachment while pressing the lower area into the wall. Verify the bracket, fasteners and substrate as one installation system."],
    refs: ["fastenings"], tool: ["/screw-size-finder/", "Screw Size Finder"],
  },
  {
    slug: "what-a-glue-line-carries", chapter: "joints-and-frames", title: "What a Glue Line Carries",
    summary: "Distinguish shear across a bond from the peeling action that can concentrate stress at an edge.",
    sections: [
      ["Draw the direction of relative movement", "In a lap joint, a load parallel to the bond tends to slide the two surfaces past each other. If the parts bend or their loads act on offset lines, the joint can also open at an edge. Peeling concentrates opening stresses near the edge. A larger overlap can change load transfer, but stress need not be uniform over that area."],
      ["Evaluate the material around the bond", "A loaded joint can fail within the adhesive, at the interface, or in the wood. Surface preparation, moisture, adhesive spread, assembly time, pressure and cure affect the bond. Product instructions define the intended substrates and service conditions. A visually continuous glue line alone provides little evidence about cure or how the joint will behave after moisture changes."],
      ["Know what a coupon can reveal", "A small witness coupon made from the same stock and setup can reveal poor fit, dry patches or a surface problem. Compare what remains on both sides after separation. A coupon made with a different grain orientation or clamping access may reproduce the adhesive chemistry and miss the production joint's load path."],
    ],
    example: ["Look at a glued shelf stiffener", "Imagine the shelf bending as the face and lip try to slide along their contact. The connection must transfer shear for the parts to act together. Check that the intended glue faces actually meet along their full length and that the lip geometry leaves room for uniform clamping."],
    refs: ["adhesives", "equations"], tool: ["/glue-up/", "Glue-up Planner"],
  },
  {
    slug: "why-cabinets-rack", chapter: "joints-and-frames", title: "Why Cabinets Rack Sideways",
    summary: "Trace the sideways force through a cabinet and see how a back panel, its joints and the base share the work.",
    sections: [
      ["Watch the rectangle change shape", "A sideways force can make the corners of a flexible rectangular case change angles, turning its outline toward a parallelogram. This is racking. On a stable surface, diagonal measurements at repeatable points can reveal a change in shape. A unit that rocks as a whole on an uneven floor can feel similar while its diagonals stay about the same."],
      ["See where the force enters the back", "A connected back can resist in-plane distortion. Force moves from the frame through the perimeter connection into the panel and back into the case. A loose back can let the frame distort before it engages. Openings and interruptions change the path, as do the panel material, edge details and the way it is attached."],
      ["Treat the base and anchorage separately", "A stiffer case can still slide or tip as a whole. Identify where horizontal and vertical loads reach the floor or wall, and check the cabinet's specific installation and anti-tip instructions. A rigid back inside the cabinet and a connection to the building perform different jobs."],
    ],
    example: ["Compare two diagonals on an empty case", "Measure between identical points on the front opening and check the level and bearing of the base. Look for moving corner joints, gaps around the back or distorted fastener holes. With the case secured and unloaded, compare what moves at the front and at the back and document the observations before adjusting doors."],
    refs: ["corners", "backs"], tool: ["/assembly-check/", "Assembly Check"],
  },
  {
    slug: "creep-under-sustained-load", chapter: "time-and-service", title: "Why a Loaded Shelf Keeps Bending",
    summary: "Distinguish immediate elastic deflection from creep during storage and delayed recovery after unloading.",
    sections: [
      ["Start the clock when the load goes on", "An elastic deflection appears as the weight is applied. Under sustained load, wood and wood-based panels can continue to deform through creep. A brief trial with a known weight can show initial response, while a shelf full of books may spend years under load. The two observations describe different portions of the deformation history."],
      ["Hold the measurement reference", "Mark the supports and measure the centre from a straight line joining repeatable reference points. Record the unloaded shape, initial loaded movement, later readings and room conditions. Humidity changes can influence creep and can also change the unloaded shape through moisture movement. Check the supports for movement between readings."],
      ["Record recovery without forcing an explanation", "After unloading, some deflection can recover immediately, with additional recovery over time. A remaining curve can also reflect prior bow, movement at a support or damage. Long-duration experiments describe the specimens and conditions tested. Keep panel construction and service environment with any comparison."],
    ],
    example: ["Read a four-point measurement history", "A shelf starts with 1 mm of downward bow, reads 3 mm just after books arrive and reads 5 mm several months later. Immediate added deflection was 2 mm. The additional 2 mm is time-dependent change in the measured assembly. Inspect support position and room conditions before attributing all of it to material creep."],
    refs: ["properties", "shelves"], tool: ["/blog/shelf-creep-load-duration-research/", "Read the Shelf Creep Research"],
  },
  {
    slug: "moisture-and-restrained-movement", chapter: "time-and-service", title: "What Happens When Wood Movement Is Restrained",
    summary: "Trace why a solid-wood panel can split, open a joint or bend hardware when surrounding parts prevent seasonal movement.",
    sections: [
      ["Locate the cross-grain dimension", "Wood changes dimensions as its moisture content changes, especially across the grain. For a wide solid top with the grain along the length, the largest dimensional change usually occurs across the width. Use the actual grain direction and ring orientation when looking for where movement accumulates. A panel that has been stable in a conditioned shop can behave differently after installation."],
      ["Decide what is allowed to move", "A fixed point can set a visual datum, such as a centred top on a base. Other attachment points can allow a controlled slide across the grain while still resisting lift, depending on the chosen hardware. Sketch the intended travel, the available clearances and what would stop movement at either end. Pay particular attention to parts whose grain directions cross."],
      ["Inspect the pattern of symptoms", "A crack starting at a rigid attachment, or a screw shifted to the end of a slot, suggests checking for restrained movement. A loose connection or local damage can produce a similar symptom. Record the season, moisture readings where useful, and the location of the fixed points before changing the assembly."],
    ],
    example: ["Review a solid top on a plywood cabinet", "Mark the direction the top is likely to move and consider which edge or centreline should stay aligned. Check that the selected attachment detail and surrounding trim leave travel in that direction, and keep the available clearance with the as-built dimensions."],
    refs: ["moisture", "fastenings"], tool: ["/wood-movement/", "Wood Movement Planner"],
  },
  {
    slug: "diagnose-sag-bow-and-support-movement", chapter: "time-and-service", title: "Diagnose Shelf Sag, Bow and Support Movement",
    summary: "Use three measurement states and independent support marks to separate a bent shelf from a moving cabinet.",
    sections: [
      ["Measure relative to the supports", "Check whether the shelf is curved relative to a straight line between its ends. Then check the heights of both ends against an independent level reference. A tilted but straight shelf points toward a support-height difference. A curved shelf can also have tilted supports. Use the same front or rear line and mark the exact measurement points."],
      ["Compare at rest, in use and after unloading", "Compare the unloaded shape with the shape under its normal load and again after unloading. Follow changes at the ends and centre independently. If both ends move relative to the cabinet, investigate the pins, brackets or side panels. If the centre moves relative to stationary ends, bending of the shelf is plausible. Add front and rear readings when the load sits close to an edge."],
      ["Keep evidence with the part", "Record the measured dimensions, axis, load location, support type and dates. Photograph the part and supports from repeatable angles. Unload and stop using a visibly damaged or unstable assembly until it can be assessed. A comparison of shelf materials only helps once the supports and the condition of the surrounding parts are understood."],
    ],
    example: ["Read a short service note", "The front centre drops 4 mm with the normal load, the rear centre drops 1 mm, and the supports stay in place. Check for a front-biased load and torsion or unequal front-to-back support. If a front pin also drops, record the movement at both points before assigning the full 4 mm to shelf bending."],
    refs: ["equations", "shelves"], tool: ["/troubleshooting/shelf-sagging/", "Troubleshoot a Sagging Shelf"],
  },
];
