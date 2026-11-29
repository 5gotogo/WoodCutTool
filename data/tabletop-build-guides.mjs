const woodHandbook = [
  "USDA Forest Products Laboratory, Wood Handbook chapter 13",
  "https://research.fs.usda.gov/download/treesearch/62261.pdf",
];

export const guides = [
  {
    slug: "select-and-match-boards",
    title: "Select and Match Boards for a Solid-Wood Tabletop",
    description: "Measure clear stock, compare moisture readings, and arrange grain and color before committing boards to a solid-wood tabletop.",
    intro: "Choose boards with enough clear wood for the finished rectangle, then arrange them so the seams work with the grain and color. Record the actual boards you chose and keep their order through milling, dry fit, and glue-up.",
    sections: [
      {
        id: "clear-wood",
        title: "Mark a usable strip on each board",
        paragraphs: [
          "Write the finished length, width, and thickness on your sketch. Give each board an ID and draw one continuous usable strip on its show face. Check both faces and both edges for checks, loose knots, wane, and other defects that would cross a seam or the finished edge. The usable width is the straight width you can carry through the strip, measured at its narrowest point. Check thickness at several places and check how much cup, bow, or twist milling will have to remove.",
          "For the first layout, use the smallest width you realistically expect after cleaning both glue edges. Replace that estimate with measured dimensions after milling. If you plan to slide a board lengthwise to improve a match, mark both ends of its clear segment and recheck the common overlap across the entire layup.",
        ],
      },
      {
        id: "moisture",
        title: "Compare moisture readings across the set",
        paragraphs: [
          "Use your meter’s settings for the species and the stock thickness or measurement depth. Sample several locations on each board and record the readings, the date, and where the top will live. The USDA Wood Handbook explains that wood approaches an equilibrium moisture content conditioned by the surrounding temperature and humidity. Look for stock close to the expected service conditions, and recheck boards with outlying or changing readings before including them in the layup.",
          "Set the boards on supports with air reaching the faces while they acclimate. Repeat the board readings after the next milling stage if fresh surfaces are available and the reading instructions allow it. If one board continues to differ markedly from the rest, hold it aside and measure its replacement. A fixed number of days in the shop gives you less information than a repeatable reading trend.",
        ],
      },
      {
        id: "seam-matching",
        title: "Judge seams from the usual viewing side",
        paragraphs: [
          "Place the boards show face up in the light where you can see the entire top at once. Look first at each pair of neighboring edges. Try moving a dark sapwood or heartwood transition away from a seam, matching quieter grain at adjoining edges, or placing a strong figure where you want it to draw the eye. Look again from the sitting side. A strip that reads as a narrow stripe at the bench can dominate the view from across the room.",
          "Keep an offcut from the intended face for the finish sample. Carry the layup order onto the boards with IDs and a cabinetmaker’s triangle spanning the show faces in a waste area. Add a front-edge mark and a reference-end arrow. Photograph the layout with the marks visible before separating the boards.",
        ],
      },
      {
        id: "cherry-example",
        title: "Worked example for a 60 × 30 in. cherry top",
        paragraphs: [
          "The front of this top faces the room. Set a board with a quiet edge at the front and move a figured board inward so both of its seams can be paired by color. When the boards are milled, the chosen five strips have usable widths of 6, 6¼, 6, 6½, and 6½ in. in that order. Their width sum is 31¼ in. A wider replacement may improve the width budget, but check that its clear length, thickness after flattening, and seam match work before changing the order.",
        ],
        list: [
          "Record the show face, front edge, board order, and reference end.",
          "Compare moisture readings and hold any unresolved outlier.",
          "Feed measured clear lengths and milled widths into the blank plan.",
        ],
      },
    ],
    sources: [
      woodHandbook,
      ["Wagner Meters guide to wood moisture meter use", "https://www.wagnermeters.com/moisture-meters/wood-info/how-to-use/"],
    ],
    related: [
      ["Survey rough boards", "/solid-wood-milling/rough-board-survey/"],
      ["Moisture acclimation checklist", "/checklists/moisture-acclimation-release/"],
      ["Wood Movement Planner", "/wood-movement/"],
    ],
  },
  {
    slug: "size-the-glue-up-blank",
    title: "Size a Tabletop Glue-Up Blank and Plan the Trim",
    description: "Calculate the pre-trim length and width of a tabletop glue-up from milled stock, end alignment, and planned cuts with a worked example.",
    intro: "The blank must contain the whole finished rectangle plus enough wood to straighten the sides and square the ends. Compare that requirement with measured, edge-jointed stock before mixing glue.",
    sections: [
      {
        id: "target-rectangle",
        title: "Work backward from the finished rectangle",
        paragraphs: [
          "Add both side trims to the finished width and both end trims to the finished length. Include blade kerf in the waste from each setup and check the actual cut line against the show face. Determine how much material you need to remove to establish the references before entering an allowance. Splits and wane outside the usable strip are already excluded. Keep the trim budget for squaring, side straightening, rail placement, or cleanup that still needs to happen inside the usable wood.",
          "Keep thickness as a separate measurement. The same width and length can describe a flat panel with surfacing room or a thinner panel with no rescue material. Compare the thinnest milled board with the required finished thickness and check for steps at the dry seams.",
        ],
      },
      {
        id: "joint-and-align",
        title: "Dry-fit the jointed edges and mark the common ends",
        paragraphs: [
          "Use the machined reference face to produce a straight glue edge square to it. Check the full seam with the show faces in their intended orientation and light hand pressure. Check from both faces. If a seam closes at the top and opens at the bottom, verify the edge angle before removing more width. A seam that opens along the middle needs its edge straightness checked. Re-measure the strip after any rework.",
          "Start the sizing check with one marked reference end of each full-length board aligned. For tapered, offset, or staggered stock, lay out the boards physically and find a common clear interval. Its start is the latest usable start and its finish is the earliest usable finish. Only that interval is continuous across the whole width. If you intend to center the surplus trim or shift a board for grain, confirm that both proposed end cuts remain inside this interval and recheck both side cuts before glue-up.",
        ],
      },
      {
        id: "worked-example",
        title: "Worked example for a 60 × 30 in. tabletop",
        paragraphs: [
          "The plan reserves a total of 1 in. for side cleanup and 2 in. for end trimming. The required blank is 62 in. long and 31 in. wide. With the clear strips aligned at the marked end, these measured boards are available.",
        ],
        list: [
          "A has a 6 in. width and a 64 in. clear length.",
          "B has a 6¼ in. width and a 63 in. clear length.",
          "C has a 6 in. width and a 62½ in. clear length.",
          "D has a 6½ in. width and a 64 in. clear length.",
          "E has a 6½ in. width and a 63½ in. clear length.",
        ],
      },
      {
        id: "read-the-result",
        title: "Check where the remaining material sits",
        paragraphs: [
          "The widths sum to 31¼ in. and the shortest aligned clear length is 62½ in. The estimated blank has ¼ in. of extra width and ½ in. of extra length above the trim target. With straight, parallel sides and the reference ends aligned, centering the rectangle within the common usable area would leave ⅝ in. of total waste per side and 1¼ in. per end. Lay out those cuts on the dried blank and adjust them if cleaning a reference side or preserving a grain feature requires more on one edge. A long end on board A gives no extra full-width length beyond the stop at board C.",
          "If a re-jointing pass uses up the width margin, stop and recalculate before glue-up. Replace a strip, or agree on a smaller finished top and recheck base overhangs and hardware locations. Once the dimension check passes, rehearse clamping and use the chosen adhesive’s assembly, clamp, and cure instructions under your actual shop conditions.",
        ],
      },
    ],
    sources: [
      ["Powermatic 54A and 54HH Jointer manual, jointing and reference surfaces", "https://www.powermatic.com/media/akeneo_connector/asset_files/1/7/1791279dxk_man_en_cc30.pdf"],
      ["Titebond wood glue frequently asked questions", "https://titebond.com/resources/use/glues/faqs"],
    ],
    related: [
      ["Milling allowance budget", "/solid-wood-milling/blank-allowance-budget/"],
      ["Glue-Up Planner", "/glue-up/"],
      ["Kerf Calculator", "/kerf-calculator/"],
    ],
  },
  {
    slug: "flatten-and-square",
    title: "Flatten and Square a Glued Tabletop",
    description: "Measure a glued tabletop for twist and thickness, establish straight trim references, and mark the underside for the base dry fit.",
    intro: "A glued blank needs a usable surface, a square outline, and a clear orientation before it meets the base. Check those independently on a stable support so a flat-looking edge or a square-looking corner does not hide a problem somewhere else.",
    sections: [
      {
        id: "check-the-panel",
        title: "Check the panel in its relaxed state",
        paragraphs: [
          "Wait for the adhesive’s specified cure before machining. Remove squeeze-out where it can hold the blank or straightedge away from a face. Support the panel without clamping it into a flatter shape. Check across the width at each end and in the middle, then along the length and on the diagonals. Winding sticks across the ends can reveal twist that is easy to miss with a straightedge aligned down one seam. Mark the high points and take thickness readings around the perimeter and at interior points you can reach.",
          "For a top with a 1 in. finished thickness requirement, a minimum of 1⅛ in. on the cured blank leaves at most ⅛ in. of total material removal at that measured location. Suppose the thinnest area reads 1⅛ in. before cleanup and 1 1/16 in. afterward. That measured point still has 1/16 in. available for the last passes. Recheck the rest of the panel before treating that reading as the minimum.",
        ],
      },
      {
        id: "surface-reference",
        title: "Establish the support face",
        paragraphs: [
          "Choose a flattening method that can support the entire panel in the size and weight you have. If using a slab-flattening fixture, confirm the machine’s capacity, check that rails are coplanar, and shim the panel to stop it rocking without forcing twist out of it. Secure the panel and keep stops out of the cutter path according to the fixture instructions. Check the bearing areas on the underside while there is still thickness to work with. A base should sit against those areas without pulling the panel into shape.",
          "Use the established flat face as the reference for the other face. Stop to reassess if a low corner would require breaking the thickness budget. An agreed revision to thickness may also change the edge profile, fastener depth, and apron reveal. Review those details together before taking another pass.",
        ],
      },
      {
        id: "square-and-trim",
        title: "Square the outline from one straight edge",
        paragraphs: [
          "With the planned rectangle still visible, trim one long edge straight on a stable support. Use that edge to lay out a perpendicular first end, measure the finished length from that end, then trim its opposite end parallel. Measure the finished width at both ends from the same long edge before cutting the second long edge. For guided cuts, support the offcut and place clamps outside the tool path according to the tool instructions.",
          "Measure the two lengths, two widths, corner angles, and diagonals before applying the edge profile. For a 60 × 30 in. rectangle the nominal diagonal is about 67.08 in. Both diagonals should agree within your project’s tolerance, with consistent side measurements and square corners. Compare against the intended base position if a trim correction would move the front seam or change the reveals.",
        ],
      },
      {
        id: "underside-layout",
        title: "Transfer the orientation to the underside",
        paragraphs: [
          "After trimming, transfer the front and reference-end marks to the underside. Mark the lengthwise centerline and cross-grain direction. Place the base on the underside with its front facing the same way, measure all overhangs from the finished edges, and trace the actual bearing footprint. Mark gaps, interference with corner blocks, and restricted driver access. Keep a record of the smallest measured thickness where each screw may land before adding any holes.",
        ],
        list: [
          "Record the measured length, width, minimum thickness, and both diagonals.",
          "Mark the front, reference end, and cross-grain direction on the underside.",
          "Keep the underside dry-fit marks or photograph them before finishing.",
        ],
      },
    ],
    sources: [
      ["Woodpeckers Slab Flattening Mill instructions", "https://www.woodpeck.com/amfile/file/download/file/B4pKyBdVr8COJKB85kg9DE6amJBXxBd9/product/15073/"],
      ["Festool guide-rail systems for straight and angled cuts", "https://www.festool.com/accessory/guide-rail-system/guide-systems/guide-rails"],
    ],
    related: [
      ["Measure diagonals", "/assembly-check/measure-diagonals/"],
      ["Dry-fit release checklist", "/assembly-check/dry-fit-release/"],
      ["Plan finishing before assembly", "/finishing-planner/finish-plan-before-assembly/"],
    ],
  },
  {
    slug: "attach-to-the-base",
    title: "Attach a Solid-Wood Tabletop to Its Base",
    description: "Locate the tabletop on the base, estimate seasonal cross-grain travel, and check actual fastener clearance and screw depth before assembly.",
    intro: "Use the base to support the top and keep it located while letting the wood change width. The attachment layout starts at the underside reference marks and ends with a check of the travel available at each piece of hardware.",
    sections: [
      {
        id: "reference-and-motion",
        title: "Identify the fixed reference and moving direction",
        paragraphs: [
          "With the top supported and underside accessible, center the base using the actual overhangs. Ensure it bears evenly and align its front with the show-side mark. Sketch the grain arrow and mark where your attachment design locates the top across the grain. A center-fixed design lets width change spread to both sides. A design referenced closer to one edge concentrates more travel on the far side. Compare the distance from the fixed reference to each sliding or pivoting attachment point, with the motion oriented across the grain.",
          "A metal leg plate, cross rail, or apron can restrain movement if rigidly fastened at multiple points across the grain. Check the base or fastener specifications before drilling. Verify that corner blocks, decorative trim, drawer hardware, or a nearby wall leave clearance through the expected range as well.",
        ],
      },
      {
        id: "cherry-movement-example",
        title: "Estimate travel for the sample cherry top",
        paragraphs: [
          "Suppose the 30 in. top is predominantly flatsawn black cherry, its width was measured at 10% moisture content, and the expected indoor range is 8% to 12%. For wood moisture contents from 6% to 14%, the USDA Wood Handbook gives black cherry a tangential dimensional change coefficient of 0.00248 per moisture-content percentage point. The full estimated width swing is 30 × 0.00248 × 4, about 0.30 in. Use the coefficient for your wood and grain orientation and a realistic moisture range for the room.",
          "With a fixed centerline, a point 12 in. from the center moves about 12 × 0.00248 × 4, or 0.119 in. over that same range. At the hypothetical 10% installation moisture content, the estimated travel is about 0.060 in. each way. These are wood-movement estimates. Verify actual available travel from the installation position and leave room for measurement uncertainty and the hardware’s fit. An installation near one seasonal extreme may need most of the travel in one direction.",
        ],
      },
      {
        id: "fastener-travel",
        title: "Check clearance at the actual fastener",
        paragraphs: [
          "A compatible apron clip slides while engaged in its groove. Check both the remaining room to move and the engagement left at the opposite travel limit. A compatible figure-eight fastener pivots in its recess. Check the sweep against the actual apron, including room for the screw heads. For a base designed with elongated holes, line up the long axis with the expected motion and check the screw shank’s actual available travel and head or washer bearing area through that range.",
          "Mock up an attachment point with the actual hardware before drilling the tabletop. Confirm the manufacturer’s required orientation, installation details, and fastener sizes. Compare pilot depth and effective screw penetration with the thinnest wood at the hole, including clearance to any profile and allowance for the drill point. The hardware needs to hold the top seated while allowing the specified sliding or pivoting action.",
        ],
      },
      {
        id: "dry-fit-verification",
        title: "Record the underside layout before final attachment",
        paragraphs: [
          "Lay the base in place and check the overhangs again before transferring the pilot marks. Photograph the fixed reference, moving locations, and fastener positions. If a fastener bottoms out short of the expected travel, select a compatible attachment detail with enough movement and recheck the fit. A correctly sized tabletop and free-moving fasteners still require an appropriate base and attachment system for the intended service.",
        ],
        list: [
          "Measure the dry-fit overhangs and confirm the base bears evenly.",
          "Check the available travel in both directions with the actual hardware installed on a mock-up.",
          "Verify screw depth, driver access, and nearby obstructions at each marked attachment point.",
        ],
      },
    ],
    sources: [
      woodHandbook,
      ["Rockler tabletop apron clip instructions", "https://go.rockler.com/tech/tabletop-fastener-instructions.pdf"],
      ["Rockler figure-eight desktop fastener details", "https://www.rockler.com/desk-top-fasteners"],
    ],
    related: [
      ["Wood Movement Planner", "/wood-movement/"],
      ["Assembly Check", "/assembly-check/"],
      ["Furniture Fit and Delivery Route Planner", "/furniture-fit/"],
    ],
  },
];
