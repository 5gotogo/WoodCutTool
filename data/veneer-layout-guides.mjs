const matching = ["Oakwood Veneer · Veneer matching techniques", "https://oakwoodveneer.com/what-is-wood-veneer/veneer-matching-techniques.html"];
const slicing = ["Decospan · Slicing and jointing patterns", "https://www.decospan.com/en-us/wood-veneer/what-defines-a-wood-look"];
const balance = ["VeneerSupplies · Balance veneer", "https://www.veneersupplies.com/pages/Balance__Veneer.html"];
const pressing = ["VeneerSupplies · Vacuum pressing overview", "https://www.veneersupplies.com/pages/Getting__Started__In__Vacuum__Pressing.html"];
const adhesive = ["Titebond · Cold Press for Veneer application guidelines", "https://www.titebond.com/product/glues/fdb9c5cb-15b3-49b3-b709-5794cc3ae102"];

export const guides = [
  {
    slug: "measure-and-sequence-leaves",
    title: "Measure and Sequence Raw Veneer Leaves",
    description: "Record flitch order, reference faces, and clear rectangles for a flat veneer layup. Follow a four-leaf walnut example.",
    intro: "Keep the pack sequence intact while you find the continuous rectangle each leaf can actually contribute to the face.",
    sections: [
      ["Register the pack before separating it", "Give the panel a face ID and mark a shared reference end on the stack. Number each leaf in original pack order and record which side started up. Use removable labels or marks in a waste area that will be trimmed away. Keep the sequence through unpacking, measuring, and edge preparation. A label such as W02 is more durable than an instruction such as “second from the left” once pieces move."],
      ["Measure net rectangles from a shared end", "Inspect the full length needed at the intended width. Flag splits, missing corners, checks and other features that must stay outside the finished face. Enter a continuous joint-ready width and usable length that both fit within the same rectangle. If the usable band changes along a tapered leaf, use the narrowest width within that band. If avoiding a defect requires sliding a leaf, re-establish the common end and remeasure all affected rows."],
      ["Record the sample walnut pack", "W01 is 151 × 930 mm, W02 is 160 × 927 mm, W03 is 160 × 932 mm, and W04 is 149 × 925 mm. These are usable dimensions after the planned edge cleanup. The 925 mm common length comes from W04. If an end check reduces W04 to 914 mm, the common length becomes 914 mm even though the other leaves remain longer."],
    ],
    stop: "Pause before jointing when a label, face, or reference end is ambiguous. Restore the pack order and confirm the usable rectangle on the actual leaf.",
    sources: [matching, slicing],
    related: [["Review veneer finish samples", "/cabinet-refacing/veneer-ends-and-finish-samples/"]],
  },
  {
    slug: "book-match-or-slip-match",
    title: "Choose Book Match or Slip Match",
    description: "Compare the grain and face orientation of book- and slip-matched veneer before committing to a seam and cutout position.",
    intro: "Dry-lay the same leaves both ways and compare the visible area under the light the finished panel will receive.",
    sections: [
      ["Keep track of what flips", "For book matching, open consecutive leaves across the seam like pages. With four leaves starting reference-side up, the planner shows up, flip, up, flip. Flip side to side while keeping the reference end at the top. For slip matching, keep the reference side up on every leaf and place the leaves next to one another in sequence. The shape of the figure can still shift between neighboring slices."],
      ["Judge the pattern in the finished window", "Frame a 600 × 900 mm window over the example face and compare the walnut figure at the seam between W02 and W03. Step back, then view from both sides in raking light. Alternating faces can read as alternating tones even when the grain mirrors well. Bring the same finish coupon to that comparison rather than trying to predict the result from dry color alone."],
      ["Approve the seam and the face together", "If the book match reads too strongly at the center of a bank of furniture, compare a slip-matched dry layout with the same window. A straight repeat may read more evenly, while sloped figure can look directional. Photograph the favored layout with the window visible and include each leaf label outside the finished area. Record which physical edge and face the bench crew should see at assembly."],
    ],
    stop: "Pause if a flipped leaf exposes damage or a face different from the approved sample. Recheck the actual exposed face and its measured usable dimensions.",
    sources: [matching, slicing],
    related: [["Plan grain across already-faced cabinet doors", "/blog/grain-matching-cabinet-doors-guide/"]],
  },
  {
    slug: "center-a-seam-and-budget-trim",
    title: "Center a Veneer Seam and Budget Trim",
    description: "Check four independent veneer trim reserves. Work through a centered seam, an offset failure, and a common-length check.",
    intro: "Centering a feature seam sets a new trim position. Check the reserve on each edge separately before preparing the panel.",
    sections: [
      ["Calculate the finished window", "In the walnut example the net widths sum to 620 mm. The seam after W02 is 311 mm from the left of the layup. Center the 600 mm finished width on that seam and its boundaries land 11 mm and 611 mm from the left. The available trims are 11 mm left and 9 mm right, which both meet the selected 8 mm minimum. The center seam will sit 300 mm from either finished edge."],
      ["Check the length at both ends", "Use the shortest available length, 925 mm. Set the near edge of the 900 mm panel 10 mm from the reference end. That leaves 15 mm at the far end and passes the 10 mm minimum there. Moving the finished panel 6 mm toward the far end would leave only 9 mm there. The planner fixes the near offset at the entered end trim and assumes the leaves start at the same end."],
      ["Distinguish surplus from placement", "If W03 narrows by 3 mm, total width drops to 617 mm. The fixed seam still sits at 311 mm, leaving 11 mm on the left and just 6 mm on the right. Centering the full layup gives 8.5 mm on each side, with the feature seam 2.5 mm off center. Choose whether that visual shift is acceptable before resizing or replacing material."],
      ["Mark the decision on the stock", "Draw or tape the approved finished window and mark the intended near end. An earlier or later leaf move changes seam coordinates and may change which face goes up in a book match. Reopen the sequence record after any move, and cross-check the marks on the bench against the printed record."],
    ],
    stop: "Hold the layout if any edge misses its minimum or if the verified trim lines cross a defect. Rework the placement or stock before pressing.",
    sources: [matching, pressing],
    related: [["Download the four-leaf sample CSV", "/veneer-layout/sample-layout.csv"]],
  },
  {
    slug: "approve-a-dry-layout",
    title: "Approve a Veneer Dry Layout",
    description: "Prepare a bench record that preserves seam order, reference edge, face orientation and a backup leaf before pressing.",
    intro: "A dry layout makes the drawing verifiable. Use the same panel ID, reference end and visible window on the stock, the photo and the schedule.",
    sections: [
      ["Confirm the physical fit", "Put the actual leaf faces in the scheduled order and bring the prepared seams together under the method you will use to assemble the face. Look for a gap, a riding edge or a damaged end along each seam. Mark the location of any issue and remeasure after correcting the edge. A correction that looks minor at one seam can use up the final millimeter of trim on the far edge."],
      ["Capture the proof in one record", "For the walnut panel, label the view W01 through W04 and keep the reference end at the top of the photograph. Record the selected front face, seam after W02, and four trim reserves of 11, 9, 10 and 15 mm. Include the visible-window marks and label the intended room-facing side. Export the CSV with the same panel ID in the filename and keep the labeled photo beside it."],
      ["Plan a replacement before the job starts", "Identify a spare from the same pack when available. Keep it outside the approved layout until a replacement is needed. If W03 must be replaced, recheck figure and exposed face with both its neighbors. Then measure the replacement, recalculate the seam coordinates, and update the record before the old sheet reaches the bench again."],
    ],
    stop: "Hold approval if the printed face schedule, physical seam order or marked finished window disagree. Correct the physical layout first and export the revised schedule.",
    sources: [matching, pressing],
    related: [["Review assembly before committing material", "/assembly-check/"]],
  },
  {
    slug: "prepare-a-balanced-press-stack",
    title: "Prepare a Balanced Veneer Press Stack",
    description: "Carry the approved face into a flat veneered panel stack with a documented substrate, backer, adhesive and press setup.",
    intro: "Turn the approved face layout into a stack record that specifies the substrate, the balance veneer and the actual press and adhesive.",
    sections: [
      ["Specify face, substrate and balance veneer", "Record the substrate type, thickness, flatness and actual blank dimensions. Choose the backer with the supplier guidance for your face and substrate. For a raw veneer face, the balance veneer supplier recommends a comparable veneer on the other side and favors matching grain orientation. Specify the two faces separately in the record, even when the secondary face is hidden in service. Check that each can cover the actual substrate blank."],
      ["Rehearse the transfer", "The walnut face covers a finished 600 × 900 mm window with usable stock of 620 × 925 mm. The trimmed substrate blank must fit inside that measured footprint when aligned to the marked references. Lay out the front, back and substrate dry with alignment marks visible. Bring the platen or cauls and bag or press into the rehearsal and verify that the complete physical stack fits the equipment."],
      ["Use the adhesive and press documentation for the run", "Copy the actual adhesive name and lot, substrate and veneer preparation requirements, assembly limits, and press requirements into the shop record. Use documentation for the actual product and equipment. Compare the required pressure with the press method and its supported range before committing the full layup. Use a coupon with the same materials and stack to check transfer, bleed-through and surface response."],
    ],
    stop: "Hold the run if the backer or substrate is unspecified, the stack misses a reference mark, or the adhesive and press requirements cannot be met together.",
    sources: [balance, pressing, adhesive],
    related: [["Rehearse actual product timing", "/glue-up/"]],
  },
  {
    slug: "inspect-and-trim-after-pressing",
    title: "Inspect and Trim a Veneered Panel After Pressing",
    description: "Check a pressed veneer panel against the approved face, seam and final window before trimming it to size.",
    intro: "Inspect the conditioned panel and verify the remaining finished window while you still have the reference edges and trim margin.",
    sections: [
      ["Keep the rectangle oversized through inspection", "Follow the adhesive and press instructions for release, handling and conditioning. Let the face and back equilibrate as the system requires. Preserve the reference marks when the panel comes out of the press. If the stack shifted, locate the actual seam in the panel and re-establish the intended finished window before laying out any cut."],
      ["Compare face, seams and flatness with the approved record", "View the front in raking light. Record seam openings, bubbles, glue deposits, surface damage and visible color changes. Check the back for defects, and check the conditioned panel against the project's flatness criterion using the inspection reference chosen for the job. Make a marked photo before attempting a repair or removing an edge."],
      ["Recheck all four final cutlines", "In the sample a center seam was planned at 300 mm from the finished left. If the reference marks show a shift, lay out the 600 mm width again around the actual seam and check both sides against the actual pressed panel. Check both ends in the same way. Reject the original coordinates if a finished cut would cross a defect. Get a signed decision if accepting an off-center seam changes the approved appearance."],
      ["Preserve downstream orientation", "Once the panel meets the agreed checks, label the visible face and reference edge for subsequent drilling, edging or installation. Record the trimmed size and any approved deviation. When one master face is divided into several visible fronts, mark their installed order before cutting them apart."],
    ],
    stop: "Hold final trimming if a bond defect, shifted face or unresolved flatness issue crosses the intended finished area. Inspect the cause while the panel and its reference marks are intact.",
    sources: [balance, pressing],
    related: [["Divide a continuous-grain master blank into fronts", "/blog/continuous-grain-drawer-fronts-master-blank/"], ["Plan sample and finishing checks", "/finishing-planner/"]],
  },
];
