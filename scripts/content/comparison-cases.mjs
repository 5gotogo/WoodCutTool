// Each entry contains the matching review notes, a worked example and
// two questions specific to the decision. Prices and project dimensions
// are illustrative inputs, never product ratings or design requirements.
export const comparisonCases = {
  "open-riser-vs-closed-riser-stairs": [
    "stairs", "Count the vertical rises, then count the faces",
    "Picture a stair drawing with eight vertical rises and seven separate treads below the upper landing. Label the lower floor 0 and the upper landing 8. The drawing still has eight height changes whether the space behind each tread is open or covered. Buying seven treads tells you little about how many riser boards belong on the order.",
    "In a closed version, suppose the top vertical face is already part of the landing trim and the other seven need a separate finish. At an example face width of 36 inches, those seven pieces total 252 inches, or 21 linear feet before trim and waste. An open version may still need a closure at a transition or another detail to address openings. Mark each face separately. The width here describes the order only and says nothing about a required stair width.",
    "Is the rise dimension also the clear gap on an open stair?",
    "No. Rise measures the change between finished walking surfaces. The clear opening also depends on tread thickness, the edge profile and any closure. Draw the opening in section and ask the local reviewer how the applicable opening test is measured.",
    "Does a closed riser change the tread order?",
    "The number of step positions can stay the same while the board profile, front projection, rear joint and trim change. Mark those details on the approved section and use the specified finished tread dimension for each position, including the transitions at the landings."
  ],
  "wood-treads-vs-composite-deck-stair-treads": [
    "stairs", "Price the same six treads two ways",
    "Imagine six tread positions below a landing, each drawn with two approved board pieces across the stair. If each piece is 42 inches long, the list has 12 pieces totaling 504 inches, or 42 linear feet. That total alone does not tell you how many boards to buy. These sample lengths serve only to compare purchase quantities.",
    "Allowing for cuts, a 12 foot stock board can yield three 42 inch pieces if the ends are usable. Four boards cover the order. A 16 foot board can yield four, so three boards cover it. At illustrative prices of $28 and $39 per board the two orders are $112 and $117. Repeat the layout with the actual lengths sold for each material, then add the specified supports, connectors, fasteners, trims and finishing work. A different profile or tread arrangement can change the piece count itself.",
    "Can I keep the existing stringer spacing when switching to composite?",
    "Get the exact product’s current stair instructions and have the existing assembly checked. A deck-board span or a specification for another product line is insufficient. Verify permitted profiles, support spacing, fastening, gaps and edge details before pricing the replacement.",
    "Can I count the landing as one more tread?",
    "Identify the walking surfaces and material groups on the drawing. The landing can have different board lengths, orientation, edge pieces and supports. Price it separately unless the approved detail shows exactly the same pieces and attachment requirements."
  ],
  "stair-calculator-vs-stair-chart": [
    "stairs", "What a rounded chart entry hides",
    "Suppose a rough drawing shows 84 inches between finished floors and an early chart lookup uses twelve equal rises. The arithmetic is 84 ÷ 12 = 7 inches. A later survey records 84¾ inches after the upper floor finish changes. With the same rise count the division becomes 7 1/16 inches.",
    "Carrying forward the original 7 inch figure leaves ¾ inch unaccounted for across the flight. Compare the total of the proposed finished rises with the surveyed height before interpreting a run or a stringer drawing. These numbers illustrate the effect of rounding. They do not specify an acceptable rise, count or stair layout.",
    "Why can two calculators give different total runs?",
    "Check whether each counts the upper landing as a walking surface or includes a separate top tread. Compare the horizontal intervals, the definition of going and the treatment of nosing in the two drawings. A matching count of vertical rises can still produce different horizontal distances.",
    "What should I check when the chart shows a different count?",
    "Compare the assumed total rise, whether the chart counts treads or rises and whether the upper landing is included. Preserve the exact measured height while exploring alternative counts. Have the selected geometry assessed with the site dimensions and applicable requirements."
  ],
  "plywood-vs-mdf": [
    "panels", "Price six painted doors with the edges included",
    "Take six plain 18 × 30 inch doors. Each perimeter is 96 inches, so a sample that looks good on a single square foot of face still leaves 48 linear feet of edges to finish. For each option, check the actual door weight against the chosen hinge information and prepare an edge sample with your planned finish.",
    "Suppose the MDF order costs $28 less. Timing the two samples suggests that the MDF edge treatment adds 40 minutes to the full batch and $7 in supplies. At $36 an hour, that extra work costs $24 plus $7. The apparent $28 saving becomes a $3 premium. Change the face finish or cover the plywood edges with a different material and the comparison can reverse.",
    "Can I mix the two in one cabinet?",
    "Yes, if each product fits the design. For example, price painted MDF fronts separately from veneer-core plywood boxes. Check the front thickness, hinge details and finish on the actual samples, then run a separate layout for each stock group.",
    "Why weigh a sample door before pricing all six?",
    "A face coating, decorative profile and different core can change the finished weight. Weigh the sample with its intended finish and record its width and height. Compare the result with the exact hinge specification before multiplying a hardware allowance across all six doors."
  ],
  "mdf-vs-particle-board": [
    "panels", "Compare an unfinished panel with a surfaced one",
    "A cabinet has four 30 × 12 inch shelves. Both faces together cover 20 square feet across the set, and the four exposed front edges add 10 linear feet. A raw MDF quote and a factory-faced particleboard quote cover different amounts of work.",
    "Suppose the faced stock adds $18 to the order. If finishing both sides of the raw shelves uses $12 of material and 30 minutes at $30 an hour, the face preparation and finish cost $27. That leaves a $9 advantage for the faced stock before comparing the two edge treatments. Check whether the supplied surface is acceptable on both faces and whether edge banding, matching color or special fittings change that result.",
    "Is the white face enough to identify the panel?",
    "No. Similar decorative surfaces can cover different cores. Ask for a product label or a cut-edge sample and check the hardware supplier’s requirements for that core. Keep the color code separate from the core specification when reordering.",
    "Should I price one finished face or two?",
    "Mark every shelf as fixed, adjustable or reversible. A shelf that can be turned over later may need two matching faces. A permanently concealed face can have a different appearance requirement, subject to the product specification for a balanced panel."
  ],
  "baltic-birch-vs-plywood": [
    "panels", "Check the longest part before comparing yield",
    "A tall side panel measures 66 × 16 inches and needs the face grain along the 66 inch dimension. The supplier has a 60 × 60 birch-throughout sheet and a 48 × 96 veneer-core sheet. The side uses only 1,056 square inches, well below the area of either sheet, but it exceeds the 60 inch edge of the square one.",
    "Separate the tall sides from the short drawer components and ask whether a second birch format is stocked. If the price for a larger sheet is high, compare a mixed order with consistent visible faces against buying all parts in the larger format. Record any finish or thickness difference that would change the joints. An acceptable exposed edge on a small drawer gives no extra length to the tall side.",
    "Does a birch face mean the core is birch too?",
    "Check the specification for the species used through the panel. A decorative face can cover other veneers, fiberboard or a composite core. Ask for an edge sample when the design depends on the appearance of the layers.",
    "How much of a sheet is really usable for visible parts?",
    "Draw the largest required clear face on the proposed format and mark repairs, damaged corners and trim. Test the required quantity with that usable rectangle. A clean smaller sheet may supply more acceptable fronts than a larger sheet with defects in the wrong locations."
  ],
  "birch-vs-maple": [
    "lumber", "A drawer order with a clear finish",
    "Eight pairs of drawer sides need sixteen matching 18 inch lengths. That is 24 linear feet of clear material before kerf or end trim. If color matching eliminates one length in every four on the sample birch boards, the first estimate becomes 24 ÷ 0.75 = 32 feet. If the selected maple boards yield 90%, the same estimate is 26.7 feet.",
    "Those percentages apply only to these example boards. At $3 per foot for one lot and $3.50 for the other, the rough costs are $96 and about $93. Dividing into purchasable lengths may change the order again. Pick acceptable boards together under the planned finish before multiplying a catalog price by the net length.",
    "Is all maple harder than birch?",
    "The names cover several species. Confirm the species and product form if dent resistance matters. A hardwood veneer on a panel also needs a separate check of its core and surface thickness before you compare it with a solid board.",
    "What if the drawer front is a different species?",
    "Separate the matching requirement for the applied front from the one for the side boards. Compare the two where they touch at an open drawer. You may be able to reserve a small quantity of selected maple for the fronts while buying another lot for the boxes."
  ],
  "oak-vs-maple": [
    "lumber", "Compare two door samples in the room",
    "A run of eight doors has a pale painted face and a clear finished edge. Test one sample of each candidate with the intended preparation, primer and finish. Inspect the face under light from the side and view both edges beside the existing trim. Decide whether a visible grain pattern is part of the brief.",
    "If the approved oak finish needs an additional ten minutes of surface work per door, eight doors add 80 minutes. At an example $36 per hour, that is $48 before supplies. A $35 saving on the oak order would be offset by that step. For a clear finish where open grain is wanted, the extra step may disappear altogether. Write the approved sample number on the quote.",
    "Can I rely on a stain color name across both woods?",
    "Use the color name to select test products. Keep the surface preparation and application consistent on offcuts from both lots. The same finish can reveal different pore patterns and color variation, especially beside a factory-finished adjacent panel.",
    "How do I compare a sample with an existing floor?",
    "Look beside the actual floor in daylight and under the evening lighting. Compare adjoining grain direction, sheen and the color of the end grain. A sample seen under a shop lamp can conceal the mismatch that is most noticeable in the room."
  ],
  "pine-vs-cedar": [
    "lumber", "Compare a small order of visible slats",
    "A screen design calls for 18 slats, each 30 inches long and the same finished width. Under the example kerf and end allowances, three blanks fit along a clear 8 foot board. Six clear boards would cover the list. Sorting the available pine leaves only two suitable slats on each board because several knots land in visible areas.",
    "Nine boards at $8 each cost $72. Six selected cedar boards at $13 cost $78. With a $6 difference, a change in grade, a single rejected board or the required finish could decide the order. Use the actual boards at the yard and check the product’s suitability for its intended exposure before making that cost comparison.",
    "Does the cedar name tell me what finish to use?",
    "Identify the species, surface, exposure and desired appearance over time. Ask the coating supplier which preparation and products are compatible with that stock. Test the finish on an offcut and keep the sample so future replacements can be matched.",
    "How many usable pieces should the quote guarantee?",
    "Ask for the clear dimensions, grade and number of boards or blanks supplied. If you need eighteen interchangeable slats, a price for eighteen rough pieces leaves replacement risk with you. A second quote for eighteen accepted finished blanks may include the sorting and rejection cost."
  ],
  "hardwood-vs-softwood": [
    "lumber", "Compare a priced board foot with a priced length",
    "A hardwood quote lists $6 per board foot and a softwood quote lists $9 for each 8 foot board. Before comparing, write down the billed thickness and width. For an illustrative 1 × 6 inch billing section and 8 foot length, each hardwood board is 1 × 6 × 8 ÷ 12 = 4 board feet, or $24.",
    "Now compare the finished widths and clear lengths. One option might yield a full-width part while the other needs two narrower pieces and a glue line. Include the preparation and matching time, then check whether the selected finish and exposure suit the actual species. A species category gives you no reliable price per finished part.",
    "Does hardwood always resist dents better?",
    "No. Hardwood and softwood describe groups of trees. Check the actual species, grade and surface you intend to use. Where denting would be conspicuous, compare representative finished samples and review appropriate published properties for those species.",
    "What if a supplier prices the order by an entire bundle?",
    "Record how many pieces are in the bundle and how many can meet the finished list. Divide the full delivered price by the acceptable quantity. Count a remaining board as a credit only when you can identify the next part it will supply."
  ],
  "solid-wood-vs-plywood": [
    "lumber", "Build a cost sheet for one wide panel",
    "A 48 × 22 inch top has 7⅓ square feet of face area. Suppose the selected solid boards provide 5 inches of usable width each. Four widths give only 20 inches. Five give 25 inches before final sizing. Each board must also provide the required clear length and preparation allowance.",
    "For plywood, price the smallest usable panel with the right face orientation and include edge treatment. Covering the two long edges and both ends requires 140 inches before trimming. For the solid option, include matching, preparation and glue-up time. Review the attachment design for seasonal movement before choosing either construction. If only part of a full sheet is used, credit its remainder only against a named future part.",
    "Can I make the panel look solid with applied edges?",
    "A matching strip can cover the core. Decide whether the edge thickness is included in the 22 inch finished width. Two finished strips of 1/4 inch each would leave a 21½ inch core before any joint-specific adjustment.",
    "What happens to the cost if I need two tops?",
    "Run both tops on the actual sheet. Two 48 inch lengths placed end to end along a 96 inch panel leave no separating kerf. Turning the pair across the width may work only if the usable width, trim and face direction permit it."
  ],
  "acx-vs-bcx-plywood": [
    "panels", "What changes when only one face is visible?",
    "A job needs three 28 × 24 inch utility panels. Two sit behind doors and one remains visible. Start by checking the grade and bond markings required for the actual use. If both quoted products are suitable, mark the visible face and compare the preparation needed to meet the agreed finish.",
    "Suppose the three parts fit one acceptable sheet of either grade. The A-face quote is $12 higher. If preparing the B face for the visible panel takes an extra 25 minutes at $36 per hour, that line alone is $15. If the sample B face is accepted without additional work, the lower quote stays lower. Check the actual face repairs before assigning a labor allowance.",
    "Does the X prove the sheet can stay exposed to weather?",
    "Do not rely on a yard abbreviation. Look for the panel’s bond classification and verify the intended service with the manufacturer. APA distinguishes temporary construction exposure under Exposure 1 from the longer weather exposure covered by Exterior. Confirm the complete application separately.",
    "If I only need one finished face, can I ignore the back?",
    "Inspect the back for the attachment, finish and appearance required on that side. A panel used as a door can expose its back every time it opens. Make that viewing condition part of the sample approval before choosing a lower-cost grade."
  ],
  "circular-saw-vs-table-saw": [
    "saws", "Check whether the repeat cuts justify the station",
    "A small cabinet order includes two large side blanks and sixteen identical shelf strips. The shop can accept prepared smaller stock from the yard. Ask for the price of that service as a third line on the quote before budgeting for a machine, guide, stand and collection.",
    "Assume the guided circular-saw package costs $230 and the complete table-saw setup costs $680. The difference is $450. If a timed trial on comparable prepared pieces saves fifteen minutes per order at $36 an hour, that is $9 per order. Recovering the extra cost takes 50 similar orders before maintenance or floor space. A one-off build may favor the portable option. A recurring order can change the calculation.",
    "Will a table saw replace the first sheet breakdown?",
    "Check the approved capacity, available support and clear path for the whole sheet before you assume that. Some shops order blanks or separate large-panel work from repeated sizing. Compare the cost of that first stage independently from the repeat work.",
    "How should I value space in a shared garage?",
    "Mark the floor area unavailable between projects and the time required to restore the space after each order. Multiply the setup and return time by the number of sessions. A station that stays ready during a long batch may be expensive to move for a single repair."
  ],
  "track-saw-vs-circular-saw": [
    "saws", "Compare the finished edges on twelve panels",
    "A job needs twelve visible cabinet ends with a long exposed edge. Request comparable sample edges from an approved rail system and a circular saw with a compatible guide. Use the same panel batch and write down the standard the finished face must meet, including whether a narrow chip will be covered by banding.",
    "Suppose the rail package adds $180 to the complete quote. On this one job, avoiding that cost is worth $15 per panel. If the other method needs five additional minutes of preparation per panel at $30 an hour, the extra time is $30 across the order. You would need six similar orders to cover the $180 difference on that assumption alone. Add any measured difference in rejected pieces separately.",
    "Is the nominal rail length the usable cut length?",
    "Confirm usable travel for the exact saw and guide combination in the manufacturer’s documentation. Include any required clearance at both ends. A rail listed at the panel length does not establish that the full operation is supported.",
    "What should a guide quote include?",
    "List the guide lengths, compatible saw base, specified accessories, support arrangements, extraction and storage you actually need. Compare the complete package against the equipment you already own. A bare-tool price can conceal the cost of the longer guide required for your largest panel."
  ],
  "router-vs-planer": [
    "milling", "Separate a thickness problem from an edge detail",
    "A drawing calls for four matching rails at 18 mm thick with a shaped edge. The measured blanks are 19.5, 19, 18.5 and 17.5 mm. Mark the undersize blank before pricing the edge profile. Even if all faces were already suitable, one rail cannot reach the target thickness by removing material.",
    "Request two prices. One covers four matched blanks at the specified thickness. The other adds the edge profile and any special corner detail. If prepared stock costs $8 more per blank but removes a $55 minimum surfacing charge, buying prepared stock saves $23 on four rails. The profile still belongs on the work order in either case.",
    "Will shaping the edges correct mismatched board thickness?",
    "An edge profile only changes the region it touches. Inspect the broad reference faces and thickness separately. A matching decorative edge can hide a step in a photo while the back of the assembly still fails to line up.",
    "Could a prepared board still need more work?",
    "Yes. A prepared blank can meet the thickness requirement while exceeding the finished width or missing the final profile. Ask for the delivered width, thickness range, reference surfaces and edge condition in writing. Mark each outstanding detail on the part drawing before accepting a quote for finished stock."
  ],
  "jointer-vs-planer": [
    "milling", "How much rough stock can you afford to lose?",
    "A four-board top calls for a finished thickness of 22 mm. The thinnest blank reads 25 mm at one corner. That leaves a nominal 3 mm difference for all preparation across both faces. A single corner measurement does not show how much wood would be lost in establishing flat reference surfaces.",
    "Ask the mill to assess each blank for twist, bow and usable width at the target thickness. If only three boards will clean up, compare replacing one board with revising the entire top. A design change to 20 mm may also affect the edge detail, attachment hardware and adjacent rail height. Price those revisions before treating the thinner set as a saving.",
    "Can I skip one machine if I buy prepared boards?",
    "Ask the supplier exactly which faces and edges are prepared and what dimensional tolerance is included. Verify flatness, squareness, final width and thickness on arrival. If the boards already meet the drawing, the project may need neither additional operation.",
    "Why record the length of a warped board as well as thickness?",
    "The clear sections needed for short pieces can differ from the continuous area needed for a long rail. Ask the mill to review the actual finished lengths against the defects and target thickness. Assigning a board to several shorter parts may avoid rejecting the entire piece."
  ],
  "brad-nailer-vs-finish-nailer": [
    "joints", "Compare a visible trim sample before ordering fasteners",
    "A decorative face has twelve short applied strips. The approved trim detail shows three fixing locations per strip, or 36 locations across the face. Ask for a sample of the intended fastening system in the actual molding and backing. Check whether the mark, any splitting and the filled finish remain visible under side lighting.",
    "If one sample needs an extra minute of filling and touch-up per location, that adds 36 minutes. At an example rate of $35 an hour the batch difference is $21. Include the price of compatible fasteners and any required equipment. If either system fails the attachment requirements, leave it out of the time comparison regardless of the appearance of its holes.",
    "Is a smaller fastener always better for thin trim?",
    "No single gauge settles the choice. The molding, substrate, permitted fastener, attachment requirement and approved tool all matter. Obtain the specified system and review the tool instructions and safeguards. A small mark only addresses the finish.",
    "How can I compare the marks after painting?",
    "Label the sample pieces before filling and apply the complete planned finish. View them from the normal viewing distance and again with the light coming from the side. Record any additional sanding or filling time per acceptable sample."
  ],
  "pocket-hole-vs-dowels": [
    "joints", "Compare twelve corners when both faces show",
    "Three open boxes each have four corners. On two boxes one side sits against a wall. The third is freestanding and can be seen from every direction. On the drawing, circle any pocket that would still be visible after installation. Compare a plugged sample with a doweled sample under the same clear finish.",
    "Suppose a doweling setup takes 24 minutes longer to prepare but removes three minutes of plug fitting and touch-up at each visible corner. The time breaks even at eight visible corners. With only four visible corners, the extra setup is still twelve minutes. If the customer rejects any visible plug, that finish decision settles the question before the labor comparison.",
    "Can I change between the two after cutting the panels?",
    "First compare the joint sections, final part sizes, boring clearance, hardware locations and assembly access. Mark every old hole or planned recess on the detail. An unchanged outside dimension alone does not confirm the same blank is usable.",
    "What changes when a flat pack must travel?",
    "Identify which joints are permanent and which need to come apart for delivery. Check the space available for final assembly, access to each fitting and the approved number of reassembly cycles. A fully concealed glued dowel detail may have to be assembled before the unit leaves the shop."
  ],
  "pocket-hole-vs-biscuit-joint": [
    "joints", "Decide whether the problem is alignment or attachment",
    "A wide top consists of five narrow boards, so the drawing contains four long joining lines. The base has a removable rail that needs access later. Alignment across those long edges and a removable attachment at the rail are two different requirements. Price each connection on its own line.",
    "On a sample top, compare the acceptable surface alignment and cleanup time for the specified glue-up with and without registration aids. A ten-minute reduction on each of four seams is forty minutes, but only if the additional layout and preparation take less than that. For the rail, check whether the approved mechanical connection can be reached once the top and drawer are installed.",
    "Can a biscuit be treated as a removable connector?",
    "An ordinary glued biscuit joint is intended to stay together. If access is a requirement, specify a suitable removable fitting and keep its service path clear. Do not assume a glued registration detail supplies a required mechanical connection.",
    "How do I tell whether registration actually saves time?",
    "Keep separate times for preparing the marks, assembling the sample and leveling the resulting face. Compare the complete sequence on equal stock. If alignment saves ten minutes but preparation adds twelve, the finish may still improve while the labor cost rises."
  ],
  "pocket-hole-vs-mortise-and-tenon": [
    "joints", "Compare two ways to specify a frame rail",
    "A sample frame shows 20 inches between the inside faces of its stiles. A butt-ended rail that meets those faces has a 20 inch finished length. A second approved drawing shows a 20 inch shoulder distance with a half-inch tenon beyond each shoulder. That version needs a 21 inch rail blank before any preparation allowance.",
    "Six frames with two identical rails each need twelve rails. The one-inch difference adds twelve inches to the list. On a 96 inch board, four 21 inch blanks and four 20 inch blanks may both fit. On an 82 inch remnant, four 20 inch blanks might fit with room for the cuts while four 21 inch blanks cannot. Check the real stock before assigning a cost to the change.",
    "Does joint strength follow from the joint name?",
    "Strength depends on the geometry, material, grain direction, loads, fasteners or adhesive and workmanship. Have a suitable connection specified for the application. Use the length comparison only to prepare the material order.",
    "Do longer rail blanks make a wider frame?",
    "Only the distance between the assembled reference faces controls that part of the frame width. The projecting portions engage the stiles. Keep the shoulder dimension on the assembly view and the overall blank length on the cutting schedule."
  ],
  "corded-vs-cordless-circular-saw": [
    "saws", "Price the kit you can actually use",
    "A contractor owns one battery platform. A compatible bare tool is quoted at $150. A different cordless model costs $120 without a battery, but the matching batteries and charger add $130. A corded tool is quoted at $105. The three comparable starting costs are $150, $250 and $105 only if the existing equipment is suitable.",
    "For a recurring site, record whether compliant power and charging arrangements are available, whether the battery is needed by another trade and what backup equipment is required. A $45 difference between the first and third quotes equals one hour at a $45 shop rate. Price the time you actually observe on a comparable job instead of converting advertised battery capacity into an assumed number of cuts.",
    "Can I compare runtime from amp-hour ratings alone?",
    "No. Voltage, tool design, battery condition, material and work cycle all affect the result. Use compatible equipment and the manufacturer’s stated conditions when reading runtime claims. Include replacement and charging time in any trial.",
    "How should shared batteries appear in the quote?",
    "List the tools expected to work simultaneously. A compatible battery already assigned to another station is unavailable during that period. Add only the extra capacity and approved charging equipment required for the actual schedule, then compare the complete order again."
  ],
  "table-saw-vs-track-saw-for-cabinet-parts": [
    "saws", "A cabinet run with two different kinds of repetition",
    "A shop has six cases with two sides apiece. Four cases share a depth of 22 inches. Two end cases are 21½ inches deep to clear a return. The list contains twelve sides but only eight belong to the larger repeat group. Mark the four shallower sides as a separate batch.",
    "Compare each workflow against two tasks. The first is breaking the purchased sheets into manageable blanks. The second is producing matched depths within each group. Record the handling, support, verification and changeover time separately. A station that saves 90 seconds on each of eight matching parts saves twelve minutes there. One extra fifteen-minute transfer from the breakdown area can use up that advantage.",
    "Why can a mixed workflow beat either option alone?",
    "The constraints may change between large sheets and smaller repeated parts. Check whether a supported first stage and a separate repeat station reduce handling overall. Include the transfer, labeling and reference check when timing the combination.",
    "How should I label a part that looks almost identical to another?",
    "Use the cabinet location, finished size and orientation as well as a part number. In the example, separate the 22 inch group from the 21½ inch group before either reaches the next station. Keep a matching label on the reference drawing."
  ],
  "track-saw-vs-panel-saw": [
    "saws", "Compare the cost of moving twenty sheets",
    "One quote includes a fixed panel station beside the delivery door. The alternative is a portable rail system in a shared work area. Trace how an incoming sheet reaches the approved support equipment, where the finished blanks are collected and how remnants leave the area. Include the operator and equipment clearances for the exact models.",
    "If the fixed station saves two minutes of handling per sheet on a twenty-sheet order, the gross difference is forty minutes. At a shop rate of $45 an hour that is $30 per order. A $1,800 difference in installed cost would take sixty such orders to recover before maintenance or changes to the floor plan. A smaller project mix changes the calculation quickly.",
    "Does a vertical station always need less shop space?",
    "Check the full loading route, sheet overhang, access for service and the clearance for removing finished pieces. Compare the occupied space during a normal order and the floor area unavailable to other work between orders.",
    "How do I compare a fixed station with buying precut panels?",
    "Ask the supplier for the delivered cost of blanks with agreed size and surface tolerances. Include packaging and the time to inspect them. Compare that total with the installed station, occupied area and measured labor over the number of orders you actually expect."
  ],
  "jigsaw-vs-circular-saw-for-plywood": [
    "saws", "Separate the rectangle from the opening",
    "A 30 × 20 inch plywood cover includes a rounded opening and four straight outside edges. The outside perimeter is 100 inches. The opening starts inside the finished cover and has its own corner radius, edge finish and clearance requirement. Keep the bounding rectangle on the sheet layout and the opening on a separate detail.",
    "A quote for straight panel sizing may cover the rectangular blank while excluding the internal shape. For eight covers, a $6 charge per opening adds $48 to a straight-cut quote. Compare sample curves and straight edges against the drawing and confirm the permitted methods for the actual tool and material. A cheap blank that needs a second visit for every opening may be the more expensive finished piece.",
    "Can I deduct the cutout when buying plywood?",
    "The outer rectangle still has to fit on the sheet. Count the removed center only as a potential offcut after checking its usable dimensions, edge damage, grain direction and the material removed by the cuts.",
    "What should be included in an opening drawing?",
    "Dimension its location from two named reference edges. Show the corner radius, which face will be visible and whether any trim covers the opening. Include the required finished clear space so the supplier can distinguish a rough opening from the finished size."
  ],
  "miter-saw-vs-table-saw-for-crosscuts": [
    "saws", "Sort trim and panel crosscuts into separate lists",
    "A built-in needs twelve narrow rails and four broad shelf blanks trimmed to final length. For each group, record the cross section at the proposed angle, the longest incoming piece and the shortest finished part. Compare those dimensions with the approved work envelope and support requirements for the exact saw and accessories.",
    "If both systems can handle the rails but only one is approved for the shelf width, a one-station plan removes a transfer. Suppose the dedicated rail setup saves 45 seconds on each of twelve rails. That saves nine minutes. If preparing and checking the second station adds fourteen minutes, using two stations still adds five minutes on this particular order.",
    "Does a saw’s advertised blade diameter tell me the crosscut width?",
    "No. The mechanism, workpiece thickness, selected angle, guides and support system determine the usable envelope. Refer to the capacity information and limitations for the exact model and operation before comparing quotes.",
    "What if the rails have an angle at one end?",
    "State which points define the finished dimension and show the angle on the drawing. Verify capacity at that orientation for the selected machine and support arrangement. A length to the long point can differ from a dimension measured along the opposite edge."
  ],
  "router-vs-table-saw-for-dados": [
    "saws", "A stopped housing changes the comparison",
    "Two cabinet sides each carry four shelf housings. Six housings run across the full side and two stop before the visible front. Mark those two ends on the drawing. A quote for eight identical through grooves leaves the visible corners unresolved even if the quoted width and depth match.",
    "Ask for a sample in the measured panel stock. Compare fit, position from the reference edge, corner shape and any finishing work required for the stopped ends. If a shop charges a $30 setup and $4 per through housing, six through housings cost $54. Price the stopped pair separately before comparing that quote with a complete routed order.",
    "Can any table saw accept a dado set?",
    "Check the manufacturer’s explicit approval for the machine, tooling and guarding arrangement and any applicable restrictions. If approval or required safeguards are missing, exclude that method. A shop with suitable equipment may be able to quote the finished parts.",
    "How can I keep stopped and through housings separate on a quote?",
    "Draw the two end conditions and give each a distinct identifier. Mark the reference edge, start and finish positions, specified depth and the shape needed at the end. Request the quantity and setup cost for each identifier so a stopped end cannot be priced as an ordinary through cut."
  ],
  "deck-screws-vs-wood-screws": [
    "outdoor", "Count the approved fastener packs separately",
    "A reviewed material list calls for 420 deck-board fasteners and 64 distinct connector fasteners. The yard offers a 500-count box of the approved deck screws and 50-count boxes of the specified connector fasteners. The package total of 484 required pieces might suggest a single box is enough.",
    "The actual order is one 500-count box and two 50-count boxes. That leaves 80 deck screws and 36 connector fasteners. Keep both product codes on the invoice and label the leftovers separately. A discount on a general wood screw has no bearing on this quote unless a substitution is expressly approved for the specific connection, treatment and exposure.",
    "Is an exterior label enough to use a screw in a metal hanger?",
    "Check the exact connector model, approved fasteners and corrosion requirements with the manufacturer and designer. A coating that suits outdoor exposure does not establish the required head, shank, capacity or fit for a particular connector.",
    "Why count matching fasteners by product code?",
    "Two boxes with the same count and length may have different heads, shanks, finishes or approvals. Keep separate lines for the board attachment and each connector specification, and ask the supplier to identify any proposed substitute before dispatch."
  ],
  "nails-vs-screws": [
    "joints", "A removable access cover changes the labor estimate",
    "Eight decorative covers conceal service points. Each cover has four specified attachment locations. The finish quote for the permanent version includes filling and painting 32 locations. The removable option uses a visible, approved screw-and-cap detail with a matching finish sample.",
    "At an extra $0.40 per location for the removable fittings, the difference is $12.80. If exposing a service point on the permanent version would require half an hour of additional finish repair at $40 an hour, a single service visit can outweigh the upfront difference. Check that the chosen detail actually remains accessible behind the adjacent trim and that the hardware is suitable for repeated service.",
    "Can I replace specified nails with the same length of screw?",
    "Length alone does not establish equivalent performance. For a structural detail or connector, obtain the approved fastening schedule and confirm substitutions with the responsible designer. Keep the approved part numbers separate from decorative trim hardware.",
    "What belongs on the repair list for a removable panel?",
    "Record the fastener type, compatible driver, caps, underlying fitting and access location. Include a small drawing of any concealed locations. Check the assembly after the surrounding finish is complete so the next person can open it without disturbing an adjacent panel."
  ],
  "pressure-treated-vs-cedar": [
    "outdoor", "Separate the hidden structure from visible trim",
    "The project drawing lists eleven concealed members and six exposed trim boards. The designer has already identified the grade, treatment and ratings required for the concealed work. The finish decision concerns only the six trim boards. Asking for two complete material packages without identifying that distinction can obscure the price difference.",
    "Suppose an approved treated trim option costs $14 per board and the selected cedar costs $23. Six boards add $54 for cedar. If the first option also needs an extra $26 of finish preparation, the remaining difference is $28. Compare the approved samples and maintenance requirements at that price. Confirm whether any change also affects compatible hardware or the adjoining finish.",
    "Does a treatment tag tell me the strength grade?",
    "Record the treatment designation and the lumber grade separately. Verify species, service conditions, design values and any applicable treatment adjustments for the intended use. A purchase label for decay protection alone cannot establish the member’s capacity.",
    "How do I compare actual delivery weights?",
    "Ask for the moisture condition and weight of the supplied packs. Use a separate quantity for each species, treatment group and section. If only a dry reference density is available, flag that uncertainty when arranging delivery instead of applying it to every board."
  ],
  "concrete-footing-vs-deck-blocks": [
    "outdoor", "Compare two complete support quotes",
    "A homeowner receives a price for individual blocks and a second price for a completed foundation. Before comparing totals, ask the local reviewer and designer whether both systems are eligible for the site, soil, frost conditions, structure and loads. An ineligible system is no longer a pricing option.",
    "For an illustration, one approved proposal lists $340 in supplied components, $260 in base preparation and $110 in transport. Its subtotal is $710. The alternate quote is $790 installed but includes removing $120 of spoil excluded from the first quote. Adding the same disposal scope brings the first to $830. Reconcile access, anchors, inspections and restoration work as separate items.",
    "Does a freestanding deck automatically qualify for surface blocks?",
    "No. Location, dimensions, soil, support, loading, anchorage and the adopted rules all matter. Ask the authority and designer to confirm the proposed foundation in writing before purchasing. This cost comparison cannot determine suitability.",
    "What should I keep from the site visit?",
    "Keep the approved support layout, the site conditions used for the design and a record of the work included in each price. Confirm access and required inspections before scheduling delivery. A changed location can invalidate a quote even when the deck dimensions stay the same."
  ],
  "2x4-vs-2x6": [
    "lumber", "Calculate the volume difference at equal length",
    "A quote contains ten 8 foot pieces. Suppose the measured sections are 1½ × 3½ inches and 1½ × 5½ inches. Both orders contain 80 linear feet. Multiplying actual thickness by width by total feet and dividing by 12 gives 35 and 55 board feet of physical volume respectively.",
    "The deeper section adds 20 board feet of actual wood at this quantity. Use the supplier’s billing convention to check the invoice, which may use nominal sizes or a price per piece. For weight, apply the relevant material density and moisture condition to the measured volume. For a framed opening, check the extra two inches of depth against the surrounding finishes and hardware.",
    "Can I choose a longer span because the board is deeper?",
    "Depth is only one input. Verify the species, grade, orientation, spacing, design loads, supports, connections and applicable span data with the responsible designer. The volume comparison provides no allowable span or structural substitution.",
    "Does a lower price per board mean less expensive material by volume?",
    "Divide the delivered cost of each group by the comparable measured volume, using the same length unit. Keep the original supplier unit beside that result. A lower price per piece can still be higher per unit of actual volume."
  ],
  "joist-tape-vs-no-tape": [
    "outdoor", "Why roll length changes a small quote",
    "A takeoff for a specified waterproofing detail lists twelve separate 11 foot lengths of compatible tape. The net quantity is 132 feet. The selected product comes in 50 foot rolls. Dividing by 50 and rounding up gives three rolls as a starting estimate.",
    "Four 11 foot runs use 44 feet of each roll. That leaves six feet on each, or 18 feet across the order. Now add a separate 10 foot run that must be continuous under the approved detail. The total is still only 142 feet, yet none of the remnants is long enough. A fourth roll may be required. Recheck overlaps, widths and transitions against the product instructions before budgeting.",
    "Does a strip of tape solve every moisture issue?",
    "No. The full assembly still needs compatible materials, appropriate drainage, drying and flashing details. Verify the product and its intended location in the approved design. An omitted line item is not evidence that a protection detail is optional.",
    "Should I combine several tape widths on one quantity line?",
    "Keep a separate roll plan for each product and width. A remnant intended for one detail may be too narrow or otherwise incompatible with another. Record the longest continuous run and any permitted joint rules before rounding quantities up."
  ],
  "composite-deck-vs-wood-deck": [
    "outdoor", "Compare the whole order over the same period",
    "Two proposals cover the same area. One wood surface package costs $1,850. The composite package is $2,430 plus $160 for compatible trim and fasteners. The initial difference is $740. Ask whether the support and attachment details for the two approved assemblies are priced separately.",
    "For a simple ten-year budget, suppose the wood proposal includes two future maintenance visits at $420 each while the composite proposal includes $180 of scheduled cleaning over the same period. The example totals become $2,690 and $2,770. That leaves $80 before repairs, changes to labor rates or financing. These are hypothetical service budgets, so replace them with written requirements and local quotes.",
    "Can I compare deck boards by price per linear foot?",
    "Only after checking effective coverage, layout direction, stock lengths, board gaps and required accessories. A narrower board can require another row across the same deck. Price full lengths from the layout and include any approved support changes.",
    "How do I account for a future color mismatch?",
    "Ask about replacement profiles, current color codes, batch variation and expected weathering. If keeping matching stock is part of the plan, price it as a separate line and confirm suitable storage. Avoid assuming that a future order will be an exact visual match."
  ],
  "deck-stain-vs-paint": [
    "finish", "When the second coat changes the shopping list",
    "The measured surfaces total 360 square feet for the deck field and 90 for approved matching trim. One example product covers 300 square feet per gallon for a coat. If its instructions require two full coats on both surfaces, the planned coverage is 900 square feet, or three gallons before any additional allowance.",
    "A second specification uses a separate primer on the trim. At a hypothetical coverage of 350 square feet per gallon, the 90 square feet of primer requires about 0.26 gallon. A single quart would fall just short even though it sounds close. Check the available sizes and the product’s actual coverage range. Add the surface preparation quoted for each system before comparing totals.",
    "Can I apply an opaque finish over an existing stain?",
    "Identify the current coating, its condition and the underlying wood. Confirm compatibility, preparation and permitted surfaces with the proposed product’s technical information. Obtain the required adhesion check and sample approval before purchasing the whole order.",
    "Why might nominal coverage be too optimistic?",
    "A rough or absorbent surface and the number of exposed edges can change actual consumption. Compare a measured test area with the product coverage range. Recheck application instructions if the sample falls outside the specified conditions before extrapolating to the entire deck."
  ],
  "cedar-fence-vs-vinyl-fence": [
    "finish", "Check the gate and end sections before pricing a run",
    "A sketch shows 68 feet of boundary, including one planned 4 foot gate opening. That leaves 64 feet of nominal fence line. Exactly eight nominal 8 foot modules might appear to cover it, but the gate divides the remaining line into 30 and 34 foot runs.",
    "With an illustrative 8 foot maximum module for this takeoff, the first run needs four sections and the second needs five. Verify whether any end section can be shortened or reused under the actual system. Price the required gate hardware, posts, end trims and finish separately. A cedar layout using individual pickets may distribute the end adjustment differently. Confirm permitted boundaries, wind requirements and the approved support details before ordering.",
    "What should I ask about replacing a damaged section?",
    "Ask how the profile, color and hardware are identified, whether individual boards or complete sections are sold, and what access replacement needs. Include any finish matching for the wood option and any specialty connector or trim costs for vinyl.",
    "Should gate width be deducted before dividing into panels?",
    "Draw each side of every gate separately and use the specified post centers or clear widths for that particular system. Deduct the opening only once. Check the hinge and latch details, the approach and the required clear travel before finalizing section quantities."
  ],
  "gravel-vs-concrete-shed-foundation": [
    "site", "Compare quotes that include the same finished floor",
    "A shed package lists a prepared aggregate base for $950 and a slab proposal for $1,650. The shed supplier confirms that the first approved option requires a $560 floor kit. The second includes the walking surface but excludes a $125 access charge. The visible $700 difference already changes once both proposals cover a usable floor.",
    "The revised figures are $1,510 and $1,775, a difference of $265. Mark drainage, excavation, displaced material, anchoring, delivery and threshold work as included or excluded. Compare the finished entry elevation with the approach and the door operation. Any needed ramp, step or drainage revision can change the relative totals again.",
    "Can I switch from a pad to a slab after ordering the shed?",
    "Ask the supplier and designer to verify the exact footprint, floor system, anchorage, support points, door threshold and warranty conditions. Confirm the proposed change with the local authority. A shared nominal building size cannot establish compatibility.",
    "Where should I measure the door threshold?",
    "Ask the supplier to identify the reference level on the shed drawing. Record the distance from that level to the finished interior floor and to the outside approach. Confirm who supplies any transition and whether its footprint changes the delivery route, drainage or available space in front of the doors."
  ],
  "plywood-vs-osb": [
    "panels", "Check the price of a covered panel order",
    "The approved drawing calls for twelve panels of a particular performance category. The supplier identifies one suitable plywood product and one suitable OSB product for the specified use. On the illustrative quote plywood is $39 per sheet and OSB is $31, a difference of $96 across the order.",
    "The order also includes two visible utility panels for a separate room. Keep their face finish and edge requirements separate. If an acceptable plywood offcut can supply those blanks, credit only the actual purchase you avoid. A saved $45 utility panel would reduce the difference to $51. Include delivery, protection requirements and any changes to the approved installation detail before treating that amount as a saving.",
    "Do panels with the same thickness label weigh the same?",
    "No. For a specific reference, APA D510F Table 13 gives approximate area weights of 2.2 lb/ft² for 23/32 plywood and 2.4 lb/ft² for 23/32 OSB. That is a difference of about 6.4 lb per 4 × 8 sheet. Check your product data.",
    "What if one quote uses a different sheet format?",
    "Compare usable dimensions and the support layout permitted for each system. A larger sheet can cover more area yet introduce handling or boundary constraints. Reconcile the drawing, required edge treatment and approved details before converting area into a purchase count."
  ],
  "baltic-birch-vs-cabinet-grade-plywood": [
    "panels", "Twelve drawer sides with a fixed grain direction",
    "A drawer order needs twelve clear 22 × 7 inch sides. Consider an available 60 × 60 birch panel and a 48 × 96 decorative panel. With the 22 inch length parallel to the grain, arrange two lengths by six widths on the square sheet. Five gaps at 1/8 inch bring the six widths to 42⅝ inches.",
    "The rectangular sheet can group four lengths by three widths, a footprint of 88⅜ × 21¼ inches before outer trim. In this layout, the remaining width might accommodate a matching set of drawer fronts. Check whether the finish, grain and face grade work for both parts. The value of that second set can outweigh an apparently better edge on the first sheet.",
    "When is a separate birch order worth pricing?",
    "Price it separately if the exposed drawer edges are an approved design feature but a large cabinet side needs another veneer or format. Include minimum order charges and any second delivery. Compare the finished parts that pass your sample check.",
    "How do I compare drawer edges after applying finish?",
    "Place a sample from the actual lot beside the proposed front and view it with the drawer open. Check for gaps, color contrast and the appearance of the corner. Ask whether a filled edge or a band is acceptable before pricing extra preparation."
  ],
  "melamine-vs-plywood-for-cabinets": [
    "panels", "An edge allowance on twenty shelves",
    "Twenty shelves must finish 12 inches deep with a 30 inch front edge. Suppose the selected edge treatment contributes 1 mm to the finished depth of a faced panel. Convert the 12 inches to 304.8 mm and subtract 1 mm once. Each core blank is 303.8 mm deep for this simple detail.",
    "The twenty fronts require 600 inches, or 50 feet, of edge covering before trimming and rejects. Compare that with the specified plywood detail. If both edges of a different part receive the same treatment, subtract the two contributions from that part’s finished measurement. Record whether the shop has already made the deduction so the order does not lose the allowance twice.",
    "Is every melamine panel particleboard inside?",
    "Melamine describes the surface in many retail listings. Request the actual substrate, finished thickness, face colors and edge options. Compare like products, since a prefinished plywood quote may already include a usable surface on both sides.",
    "How much of a full edging roll stays unused?",
    "With a net requirement of 50 feet, a 60 foot roll leaves ten feet before trim and defects. Count the number of starts and ends that need extra material. A single length of edging may have to be continuous even when the total leftover length is sufficient."
  ],
  "mdf-vs-plywood-for-painted-cabinets": [
    "panels", "Time the primer work on a pair of sample fronts",
    "Two 24 × 18 inch samples each provide three square feet on one face and seven linear feet around the perimeter. Use the same color and finish target for the two approved systems. Check the cut edge, any profile, the face under side light and the surface around a fitting.",
    "For ten matching fronts the faces cover 60 square feet if both sides are painted. The edges total 70 linear feet. Suppose the approved MDF sample saves four minutes on the faces but needs six more minutes on the perimeter. The net difference is twenty additional minutes for the batch. At $42 an hour that is $14 before any difference in primer or waste.",
    "Why might the sample door weight change the quote?",
    "A change in core or thickness can change the finished door mass. Check the exact hardware specifications for the door size and finished weight before finalizing the order. Include any approved changes to hinges, drilling or mounting plates.",
    "Can I use a single finish cost for all cabinet parts?",
    "Split fronts, covered sides, edges and interior faces by their required finish. A sanded interior panel might already meet the specification while a profiled front needs additional preparation. Calculate each finish group, then combine only the compatible products when rounding container sizes."
  ],
  "hardwood-plywood-vs-softwood-plywood": [
    "panels", "One display face and three utility panels",
    "A small display needs four 20 × 40 inch blanks. The front receives a clear finish, while the remaining pieces are concealed. Four blanks in two rows with 1/8 inch between them occupy 40⅛ × 80⅛ inches with the long sides aligned. They fit the working area of a suitable 48 × 96 sheet if the chosen faces are acceptable.",
    "Compare a full decorative sheet at $94 with an approved utility sheet at $48 plus a matching decorative half-sheet at $55. The split purchase totals $103 before any saving from useful remnants. A lower utility price can still lead to a higher total when the show face needs a separate purchase. Check core and thickness compatibility before splitting the order.",
    "Does a hardwood face mean hardwood all the way through?",
    "The face description can identify only the outer veneer. Ask for the core specification, back grade and any applicable ratings. The face species cannot establish the interior construction, support capacity or exposure classification.",
    "Can two different face species share the same finish schedule?",
    "Prepare a sample of each under the actual coating system and verify the product instructions. Compare color, pore visibility, edge treatment and the reverse face. Include any extra sealer, surface preparation or matching work in the quote for the relevant group only."
  ],
  "solid-wood-vs-plywood-for-shelves": [
    "lumber", "Include the edge in a set of six shelves",
    "Six shelves finish at 32 × 11 inches. The plywood version has an approved solid front strip that adds 3/4 inch to the depth. Ignoring any joint-specific overlap for this example, the core depth is 10¼ inches. Six front strips require 192 inches, or 16 linear feet before trim.",
    "For the solid version, compare the clear width available after preparation. A 10½ inch board cannot make an 11 inch shelf in one piece. Price a wider board or the additional work for a joined blank. Compare the two options only after checking the required support and load for each assembly. The front strip in this example is a dimension allowance, with no assumed structural benefit.",
    "Will the same side clearance work in both versions?",
    "Review the grain direction and expected movement relative to the cabinet. Check the actual opening, shelf support and installation path. A solid shelf may need a different attachment or movement provision even when the outside dimensions match.",
    "How much of the plywood order belongs to the finished shelves?",
    "Six bare 32 × 10¼ inch cores contain 1,968 square inches. Divide by 144 for about 13.67 square feet. Keep the purchased sheet area, the net core area and the cost of the applied fronts on separate lines so the edge detail stays visible."
  ],
  "prefinished-plywood-vs-raw-plywood": [
    "panels", "Decide which faces actually save finishing time",
    "A cabinet run has twelve identical 30 × 18 inch panels. Eight require two finished faces. Four have a hidden back and need only one. The finish list contains twenty faces, each 3.75 square feet, or 75 square feet in all before edges.",
    "If the approved raw-panel finish uses two coats, the planned work covers 150 square feet of coverage across the two coats. Suppose the prefinished order adds $110 and avoids $48 of supplies. The remaining $62 equals about 1 hour 33 minutes at a $40 hourly rate. Compare that with actual preparation, coating, handling and touch-up time. Include scratch protection and any separate edge treatment for the prefinished option.",
    "Do prefinished sheets need matching banding?",
    "Check a finished sample against the sheet under the intended lighting. The face sheen, edge color and seam visibility matter. Verify that the selected edge method and any bonding surfaces are compatible with the factory finish.",
    "When does one-sided prefinish stop saving labor?",
    "Count which faces must remain visible after installation. A shelf seen from both above and below may still require a separate finish on the underside. Confirm that the reverse-face treatment is compatible with the supplied panel and price the preparation, drying and handling of that second face."
  ],
  "face-frame-vs-frameless-cabinets": [
    "cabinet", "Compare clear access inside a 30 inch box",
    "A 30 inch wide case with two 3/4 inch sides has an interior width of 28½ inches. Suppose a face frame is flush with the outside edges and has two 1½ inch stiles. The clear opening at the front is now 27 inches. The cavity behind it is still 28½ inches wide.",
    "A removable shelf or tray 28 inches wide might fit in the cavity but fail to pass straight through the front. Draw the actual insertion path, hinge positions and any center stile before specifying an accessory. In a frameless version the case edges define the opening until hardware or other fittings reduce it. Check the same accessory against both finished openings. For a tray that needs a 27½ inch clear passage, the framed example falls short by half an inch even before the hinges are installed.",
    "Does the frame replace the front edge allowance?",
    "It changes the detail. A frame can cover the case edges while adding its own thickness to the front. Record whether the stated cabinet depth includes that layer, and calculate the finished depth separately from the interior shelf depth.",
    "Can I order the drawer boxes before the face frame arrives?",
    "First confirm the real clear opening at the narrowest part of the slide path, including frame projections and any mounting blocks. Compare the measured dimensions with the hardware supplier’s formula. For a run of cabinets, check each opening individually before duplicating a drawer width from the first box."
  ],
  "inset-vs-overlay-cabinet-doors": [
    "cabinet", "Size a door against one measured opening",
    "A sample opening measures 500 × 700 mm. The inset drawing specifies a 2 mm gap on each side and at top and bottom. Subtract the opposite gaps once from each dimension to obtain a 496 × 696 mm finished door. Use the clearances specified for your hinges in place of these example gaps.",
    "An alternate overlay drawing calls for 12 mm coverage beyond every edge of the same opening. That gives 524 × 724 mm. Switching between these two examples changes both finished dimensions by 28 mm. Check neighboring fronts, wall clearance, hinge movement and any edge thickness before turning either figure into a cutting size.",
    "What changes with a pair of doors?",
    "For an equal inset pair, subtract the left gap, right gap and center gap from the opening width before halving it. For an overlay pair, include the specified outer overlays and account for the center reveal once. Verify the hardware layout for both leaves.",
    "What if a center stile separates the doors?",
    "Measure each opening independently. For inset work, deduct the specified gaps from each clear opening. For overlay work, draw which portion of the center stile each door covers and what remains visible between them. Check the adjacent swings and confirm the available mounting position on the stile."
  ],
  "drawer-slides-side-mount-vs-undermount": [
    "cabinet", "Read two hardware drawings before sizing the box",
    "A cabinet has a measured clear opening of 500 mm. Imagine one selected slide drawing gives a 13 mm allowance on each side. The outside drawer width would be 500 − 26 = 474 mm. Another drawing defines the inside drawer width as the clear opening minus 42 mm. That number is 458 mm inside.",
    "To compare like dimensions, add the actual side thicknesses to the second inside width. With two 15 mm sides the outside width becomes 488 mm, a 14 mm difference from the first box. These figures are example drawing conventions. Obtain the precise formula, permitted thickness, bottom recess and rear details for the chosen part number.",
    "Can I switch to hidden slides on a finished drawer?",
    "Check all required dimensions against the existing box, including length, lower edge, back clearance and locations for locking devices. The outside width alone cannot verify a retrofit. Ask for the supplier’s drawing for the exact slide and drawer construction.",
    "How can I catch an inside-width formula entered as outside width?",
    "Write the two side thicknesses beside the hardware diagram and perform a reverse calculation. In this example, a box made 458 mm outside with two 15 mm sides would be only 428 mm inside. That is 30 mm less than the required inside dimension. Compare both values before ordering the bottoms."
  ],
  "drawer-box-dovetail-vs-rabbet": [
    "cabinet", "Keep the outside box dimension fixed",
    "A design requires a drawer box exactly 400 mm wide with 12 mm sides. If the front fits entirely between the sides, its span is 376 mm. In a sample rabbet detail the front extends 5 mm into each side. That changes the front blank to 386 mm before any additional fitting allowance.",
    "For a through-dovetailed version, the specified front may extend to both outside faces, giving a 400 mm starting dimension for that detail. Across eight drawer fronts the difference between 386 and 400 mm is 112 mm of blank length. Check the actual joint drawing, any proud ends, trimming and groove positions. A half-blind detail may require a different allowance.",
    "Which dimension should I compare with the slide drawing?",
    "Use the reference named by the slide supplier, often an inside or outside box dimension. Check the finished corner after assembly. An overlong tail or an extra applied front can change clearance even when the row in the original cut list looks correct.",
    "What if I apply a separate decorative front?",
    "Keep the decorative piece on its own line. Its width and height follow the desired overlay or inset reveals, while the structural box front follows the box joints. Add the applied thickness to the front projection and check handle screws, clearances and travel against the finished installation."
  ],
  "applied-vs-captured-cabinet-backs": [
    "cabinet", "Fit the back within a fixed depth",
    "A cabinet must finish 400 mm deep, excluding the doors. A 6 mm applied back that covers the rear edges leaves 394 mm for the side depth when the front references match. If a 400 mm side is ordered first, that same applied panel takes the cabinet to 406 mm.",
    "In a captured version, the side can extend to the rear limit but the back may sit forward of it. If its inside face sits 15 mm forward of the rear edge, the available depth to that face is 385 mm before any front clearance. Check drawer travel and cable space against the actual interior limit.",
    "How do I calculate the width of a captured back?",
    "Measure between the inside faces, add the specified engagement at each side and deduct any required fitting clearance. Check the top and bottom separately. Groove depth and the intended panel engagement can differ.",
    "Does a thicker back always reduce the interior by the same amount?",
    "Check which face is fixed in the section drawing. A thicker applied panel can add outside depth when the cabinet sides stay fixed. A captured panel can reduce usable interior depth when its outside face remains in the same location."
  ],
  "pocket-screws-vs-confirmat-screws": [
    "joints", "Check a corner beside a drawer runner",
    "A four-case order has two identical corners at each end of every case. Mark the sixteen corners and locate the drawer hardware, exposed side panels and planned back grooves. The side against a wall hides one face but may block future access. The side at the end of the run can be seen from the room.",
    "Ask for one approved sample of each alternative in the actual panel core. Compare the location of the pocket or visible head against the hardware drawing. If a change adds four minutes of finishing work to each of eight visible corners, the batch gains 32 minutes. Include any required matching caps, fittings or jig costs on the same quote.",
    "Can I use the same preparation for both screws?",
    "No. Obtain the exact fastener, panel requirements and compatible preparation instructions for the selected system. A matching nominal screw length does not establish the correct joint geometry, tooling or capacity.",
    "How do I compare the finished appearance of the two fasteners?",
    "Assemble a representative corner using each approved detail. Look at the outside panel, inside corner and any visible cap from the installed viewing position. Repeat the check with the planned finish and include any touch-up time in the quote."
  ],
  "cutlist-vs-sketchup": [
    "software", "Follow one changed cabinet through both records",
    "A model has two identical cabinets. Each uses two sides, one bottom and three shelves, so the panel schedule should show twelve pieces. If the model report groups identical components into four rows, check the quantity column before treating those rows as four blanks. Look for nested objects, hardware and duplicate components.",
    "Change one cabinet from three shelves to four. The revised panel count is thirteen. Check that editing a shared component has not changed both cabinets. Resolve that question in the model, then update the cutting list and review the stock layout. If the extra shelf opens a second sheet, compare the new sheet cost with the model change before releasing a drawing.",
    "Does the SketchUp report automatically become a CutList project?",
    "Do not assume a direct transfer. Review the component attributes, units, grain direction and grouped quantities. Enter the verified list in the chosen planner using a supported method. The free browser plywood tool also accepts structured CSV rows for a separate layout check.",
    "How can I spot a grouped component counted only once?",
    "Pick a repeated shelf in the model, count its visible instances in each cabinet and compare that number with the quantity in the report. Check for nested components and hidden alternatives before expanding the rows into individual blanks."
  ],
  "cutlist-vs-cut-optimizer": [
    "software", "Try reopening one sheet after the customer changes it",
    "Start with two 30 × 16 inch sides and two 22 × 16 inch shelves. Save the work using the options available in each product. Close the project, return later and add a fifth piece. Compare how readily you can identify the first version, find the edited quantity and distinguish an old printout from the new plan.",
    "For a concrete browser comparison, the free WoodCutTool plywood calculator can save locally and export CSV or JSON. Keep a file if you will need the rows outside that browser. CutList is a separate subscription app for saved mobile projects. CutList Pro includes PDF export and AirPrint. A project in one workflow does not appear automatically in the other.",
    "What should I check before using an online optimizer for client work?",
    "Read the site’s data handling information and test with invented project labels. Verify how to remove a saved project, whether a shared link exposes data, and how to recover work when changing devices. Different websites handle these steps differently.",
    "What happens if I clear my browser data?",
    "Treat browser-local projects as device-specific unless the service explicitly provides another storage method. Before clearing data, export a copy and verify that you can read the part names, material groups, dimensions and quantities from the file."
  ],
  "cutlist-vs-maxcut": [
    "software", "Follow banded sizes from the desk to the shop",
    "Take six shelf fronts that must finish at a depth of 300 mm. Suppose the approved front edging adds 1 mm to each blank. The required core depth is 299 mm. Mark whether the input column contains the core dimension or the finished dimension before transcribing the list.",
    "Review the dimension shown in the actual layout and on the copy used to identify the panel. If the input is already reduced to 299 mm and a second allowance removes another millimeter, all six cores finish short. Check MaxCut’s edging settings for the version in use and confirm the dimensions carried into CutList. Compare the revised drawings after changing just two shelves to a different edge.",
    "Should I choose by the smaller sheet count in a trial?",
    "First verify that both layouts contain all six shelves with identical blank sizes, quantities, material groups, grain rules and usable stock. Then review kerf, trim and excluded pieces. A missing part or a second edging deduction can make the smaller count misleading.",
    "How should edging appear on a test print?",
    "Show the core size and the edges receiving the treatment in a way the recipient can distinguish from the finished size. Include a marked example part with one covered edge and ask the person preparing the panel to identify the actual blank depth."
  ],
  "cutlist-vs-cutlist-plus": [
    "software", "Reconcile a panel list with a purchasing report",
    "A small project has two identical shelves, two case sides, a back and three lengths of trim. The five panel pieces belong to two thickness groups while the trim is purchased by length. Write the expected output before comparing the applications. One person needs a drawing for the sheets and another needs a complete purchase list.",
    "Check which edition supports the required material types and reports. In a sheet-only trial, keep the three trim pieces on a separate linear list. Add a spare back and verify that the thinner sheet group changes while the trim total stays fixed. Check the revision on the saved layout and any printed report. In CutList, PDF export and AirPrint require Pro.",
    "Are CutList and CutList Plus editions of the same project file?",
    "Treat them as separate products. Verify any required import and export formats using a copy of a small sample. Keep a readable record of part names, quantities, units, grain direction and material codes in case the files cannot be transferred directly.",
    "Does a bill of materials prove the parts fit?",
    "A purchasing report summarizes quantities and costs. Check the cutting diagram separately for actual stock sizes, grain constraints, gaps and unplaced parts. Reconcile the report against the layouts for each material before ordering."
  ],
  "cutlist-vs-paper-cutting-diagram": [
    "software", "Find the extra panel on a marked-up drawing",
    "A paper sketch shows two sides, four shelves and one back. The customer requests six shelves. Before erasing anything, number the original seven pieces and mark the two new ones. Count all nine labels against the material list, then trace which rectangles and kerf gaps change on the sheet.",
    "Repeat the same change in a saved CutList project and compare the drawing with the annotated sketch. Keep the hand-drawn location of a face defect available if the layout does not represent it. The app requires a subscription and its Pro plan includes PDF and AirPrint. For an occasional change, also try the free browser layout and a separate copy of the rows.",
    "What should I keep on the paper copy?",
    "Mark the revision date, sheet identifier, face direction, cut allowance and any areas to avoid. Use stable part names rather than position alone. Cross out superseded drawings and check the number of pieces in each material group against the current list.",
    "How do I keep a hand sketch useful after the layout changes?",
    "Keep the sheet identity, actual usable dimensions and areas to avoid on a master sketch. Mark proposed parts on a separate dated copy. If the layout changes, transfer any relevant defect locations to the new copy and verify that every part stays inside acceptable stock."
  ],
  "cut-list-template-vs-cut-list-calculator": [
    "planning", "Change a bookcase width without changing every part",
    "Start with a template for a 30 inch wide case, two full-height sides at 3/4 inch and three fixed shelves between them. The shelves measure 28½ inches before any joint adjustment. Widen the case to 32 inches. The three shelves now need 30½ inches each, while the side heights remain unchanged.",
    "The shelf total increases by six inches. A template is useful for finding all the related rows, including any top, bottom and back. A stock calculator answers a different question. With an illustrative 1/8 inch allowance per piece, three 30½ inch lengths require 91⅞ inches. A clear 90 inch strip that worked for the first three shelves no longer covers the revised list.",
    "Which calculator should I use after editing the template?",
    "Use a linear calculator when each blank consumes a length of one board. For rectangles that can sit beside each other on a full panel, use a two-dimensional plywood layout. Check the template’s units and thickness groups before transferring quantities.",
    "What happens if I change from a full sheet to a partial sheet?",
    "Keep the finished part list unchanged for the first test. Enter the measured usable piece and review what is left unplaced. If a second sheet is still needed, compare the cost of the entire purchase before assigning a saving to the remnant."
  ],
  "plywood-calculator-vs-wood-waste-calculator": [
    "planning", "A 75 percent area estimate with a missing fit check",
    "Two 36 × 48 inch rectangles have a combined area of 3,456 square inches. A 48 × 96 sheet has 4,608 square inches. The parts occupy 75% of the face by area, leaving 25% before separating reusable offcuts and the cuts themselves.",
    "Now fix the 48 inch side of each piece along the 96 inch grain direction. End to end, two lengths plus one 1/8 inch gap require 96⅛ inches. Side by side, the two 36 inch widths need more than 48 inches. The pair cannot fit that way. If rotation is acceptable, review the alternate layout and any required edge trim. Recalculate waste using the actual number of purchased sheets.",
    "Does a 25% remainder mean I have a reusable quarter sheet?",
    "No. The material can be split across narrow strips, trim and kerf. Measure the largest usable rectangle and identify a future part that fits it. Count a monetary saving only when a later purchase is genuinely avoided.",
    "What would the 25% remainder mean in dollars?",
    "If one sheet costs $64, assigning a quarter of its area to the remainder gives $16 at the original rate. That is an allocation of purchase cost. It becomes a future cash saving only if useful stock actually replaces another purchase."
  ],
  "board-foot-calculator-vs-wood-waste-calculator": [
    "planning", "Why six board feet can still be short",
    "A board with an actual section of 1 × 9 inches and length of 8 feet contains six board feet. The project calls for four 24 inch pieces at the full width and thickness. Their combined volume is also six board feet. At $8 per board foot, the first purchase estimate is $48.",
    "Four 24 inch pieces consume the full 96 inch length before any cuts. Even the three gaps between them would add 3/8 inch at a 1/8 inch kerf. Unless the design or available stock changes, the order is short. Compare longer stock and a second board with a useful remnant. Calculate waste on the order that actually yields all four parts.",
    "Can I use area waste to price boards of different thicknesses?",
    "Keep thickness groups separate. A square foot of two-inch stock contains twice the volume of a square foot of one-inch stock. Apply the appropriate purchase price to each group, then add the cost differences rather than averaging their percentages.",
    "Does the board-foot total include kerf?",
    "The volume of the specified blank dimensions includes only those dimensions. Add the appropriate cut allowance in the length layout, check the actual stock order and then calculate the board feet of what you will buy. Avoid adding the same allowance twice."
  ],
  "metric-vs-imperial-cut-list-calculator": [
    "planning", "How rounding changes a twelve-part list",
    "A drawing lists twelve equal parts at 250 mm. Their net length is 3,000 mm. If each is converted and rounded to 9⅞ inches, every part becomes 250.825 mm and the net length becomes 3,009.9 mm. The difference accumulates before a single kerf is included.",
    "An exact 1/8 inch cut allowance converts to 3.175 mm. Rounding it to 3 mm across twelve cuts removes a further 2.1 mm from that allowance. Keep the original measurement, quantity and exact conversion until the final layout. Verify the units on the drawing and stock list before transferring rows into the same calculator.",
    "Is a 2440 × 1220 mm sheet exactly 8 × 4 feet?",
    "No. A 96 × 48 inch sheet converts to 2438.4 × 1219.2 mm. A small difference can decide a tight fit once edge trim, kerf and actual stock tolerance are included. Enter the usable dimensions of the panels you have.",
    "Should I round the whole order or each repeated measurement?",
    "Keep the original value on each part and the exact conversion while checking the layout. At the marking stage choose a precision you can reproduce, then verify the assembled size and the stock fit using that actual rounded dimension on every repeated piece."
  ],
  "batch-cutting-vs-part-by-part-cutting": [
    "planning", "Release eight matching shelves and hold two",
    "A row of five openings needs two shelves each. Four openings have verified matching dimensions. The last is next to a wall that still needs finishing. Split the list into a confirmed group of eight and two pieces awaiting final measurement.",
    "If the fifth opening finishes 6 mm narrower than expected, only its two labels need revising. Check that the two pending pieces were excluded from the released quantity and that their material remains available. Compare the time saved by grouping the first eight with the cost of reworking a pair made to the wrong size.",
    "What should stop a repeat order?",
    "Pause the group when the reference part, dimensions, material, revision or setup changes. Identify the last accepted piece and separate unverified work. Recheck the sample and remaining quantity against the current drawing before continuing.",
    "What belongs on the pending list?",
    "Include the part name, current estimated quantity, unresolved dimension, person responsible for measuring and the next check. Reserve enough suitable material for the possible range and keep the pending rows off the current cutting drawing."
  ],
  "porcelain-vs-ceramic-tile": [
    "tile", "A carton comparison for a 72 square foot floor",
    "Both samples have been approved for the intended location by the installer. The measured field is 72 square feet, and the actual layout plus agreed spare pieces calls for 81 square feet. One porcelain carton covers 12 square feet at $42. The other ceramic tile comes in 9 square foot cartons at $33.",
    "The first order needs seven cartons, covers 84 square feet and costs $294. The second needs nine cartons, covers 81 square feet and costs $297. The $3 difference is smaller than the price of one spare carton. Reconcile trim pieces, transitions, labor and return rules before selecting a finish. A different carton size could change which option costs less even at the same unit price.",
    "Is water absorption the same as slip resistance?",
    "No. The porcelain classification concerns water absorption. Check the manufacturer’s intended area of use and surface information for the particular finish. A polished and a textured tile can carry the same material description while having different suitability for a location.",
    "Why might two boxes marked the same size need different layouts?",
    "Check the actual dimensions of representative pieces from the supplied lot and the joint specified for each product. Multiply the effective repeat across the full wall. A small difference at each joint can noticeably change the cut at the doorway."
  ],
  "large-format-tile-vs-standard-tile": [
    "tile", "Compare the last cut on a 98 inch wall",
    "The usable wall field is 98 inches wide after the specified boundary allowances. Compare actual tile widths of 23¾ and 11¾ inches, with an illustrative 1/8 inch joint approved for each sample. Four larger tiles and three joints cover 95⅜ inches. Eight smaller tiles and seven joints cover 94⅞ inches.",
    "Starting with a full tile on the left adds one more joint before the last cut. The remaining pieces are 2½ inches and 3 inches respectively. Try a centered drawing as well, with two balanced edges and one fewer full tile where appropriate. Compare both edge widths at the adjoining return and count how many full blanks the boundary pieces consume.",
    "Do fewer grout lines mean fewer cartons?",
    "Count the actual pieces in the field and at each edge. A large tile can use an entire blank for a narrow cut if the remaining fragment has no matching location. Check the pieces per carton and whether the pattern or finish limits rotation.",
    "What counts as a reusable large-tile offcut?",
    "Measure the piece after the first cut and identify an exact second location. Confirm the pattern direction, visible edge quality and space required for the next cut. A long offcut that only fits when reversed may have no place on a directional wall."
  ],
  "straight-lay-vs-diagonal-tile": [
    "tile", "Price two drawings of the same entry",
    "A straight layout on a measured entry uses 42 whole tile positions and ten boundary pieces. The cutting sketch shows that those ten boundary pieces can be recovered from six more tiles. The diagonal drawing uses 36 whole positions and 26 boundary pieces that take 16 additional blanks.",
    "The first plan consumes 48 tiles and the second 52. If each carton holds eight, that is six cartons versus seven. Now add two approved spare tiles to each order. The totals become 50 and 54, so both purchases round to seven cartons. Compare cutting labor, visible triangles at the doorway and the remaining repair stock before treating the diagonal layout as more expensive.",
    "Can opposing triangular cuts come from the same tile?",
    "Check the measured triangle, cut allowance, face pattern and required finished edges. Draw both on one blank and mark orientation explicitly. Two ideal triangles that share a line on paper may not survive the actual cut or meet the edge requirement.",
    "How should I count a tile cut at a doorway?",
    "Show the opening and the finished transition on the layout. Mark the boundary blank, any return and the required visible edges. Count a second piece from the same blank only if the offcut fits the actual adjoining space with the right orientation and cut allowance."
  ],
  "wideback-vs-pieced-quilt-backing": [
    "fabric", "A 72 × 90 inch top with a requested margin",
    "Suppose your quilter requests 4 inches beyond each edge. The backing target is 80 × 98 inches. If the chosen wideback has 106 usable inches after preparation, the 98 inch direction can run across that width if the print permits. The required length is then 80 inches, or 2 2/9 yards before extra allowances.",
    "For regular fabric with 42 inches of usable width, two 98 inch lengths give 84 inches before joining. A half-inch seam allowance on each joining edge leaves 83 inches. The total length is 196 inches, or about 5.44 yards before matching, shrinkage and rounding. At example prices of $24 per yard for wideback and $11 for regular fabric, the quarter-yard orders below cost $54 and $60.50. Include the time to join and press the backing.",
    "What if the wideback print cannot rotate?",
    "Place the 80 inch side across the usable width and price 98 inches of length instead. Check the direction against the top and the quilter’s loading requirements before rounding the yardage to the store’s increment.",
    "How much should I buy if the store sells quarter yards?",
    "With the assumptions above and no other allowances, round 80 inches up to 81 inches, or 2¼ yards. For two 98 inch lengths, round 196 inches up to 198 inches, or 5½ yards. Add any necessary fabric preparation, print matching and end trimming before doing this final rounding."
  ],
  "jelly-roll-vs-layer-cake-quilt-planning": [
    "fabric", "Count 2½ inch squares in the actual bundle",
    "Assume one package has forty strips measuring 2½ × 40 usable inches and the other has forty usable 10 inch squares. The block pattern needs 2½ inch raw squares. A full strip yields sixteen in an ideal row. A 10 inch square yields four across and four down, also sixteen.",
    "Both packages appear to supply 640 small squares before trimming. If each strip has only 39 usable inches, each yields fifteen and the strip total falls to 600. If a large square needs squaring up below 10 inches, four exact 2½ inch widths no longer fit. Inspect the actual bundle and count the colors required in each block before planning around the theoretical yield.",
    "Can the same bundle make a 5 inch square without piecing?",
    "A 2½ inch strip cannot yield a continuous 5 inch square. A sufficiently large 10 inch piece can, subject to trimming and print placement. Count raw dimensions from the pattern and keep seam allowances separate from the finished block size.",
    "How many blocks can I make if each needs two dark squares?",
    "Count the usable dark squares independently from the rest of the bundle. If there are 138 dark squares, that color supports at most 69 blocks with two dark squares each. Check the other required colors and sizes before treating that as the available block count."
  ],
  "quiltfit-vs-graph-paper-for-quilt-planning": [
    "fabric", "Change the border while keeping the same quilt size",
    "A finished quilt should measure 68 × 84 inches. With a 2 inch finished border on every side, the center measures 64 × 80 inches. Blocks finishing at 8 inches form eight columns and ten rows, or 80 blocks. Sketch the light and dark fabric positions before pricing the top.",
    "Increase each border to 6 inches while keeping the same outside dimensions. The center becomes 56 × 72 inches. Seven columns by nine rows need 63 blocks, a reduction of seventeen. Recalculate border fabric separately. Compare the revised layout with the marked paper drawing so that any centered motif and corner treatment survive the change.",
    "When is the browser calculator sufficient?",
    "Use the free browser planner for a quick check of block counts and fabric estimates. Keep the paper sketch for custom motifs. If you want to manage saved quilt projects in the separate QuiltFit app, review its subscription and supported features first.",
    "How much longer does the finished border become when it gets wider?",
    "The outside perimeter stays 304 inches for a 68 × 84 top. The width of the strips and their joins change the fabric requirement. Draw the exact corner arrangement and decide which strips run the full length before calculating the number of strips across the fabric."
  ]
};
