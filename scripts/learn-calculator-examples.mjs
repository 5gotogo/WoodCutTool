// Each section is [heading, opening paragraph, optional HTML after the paragraph].
export const calculatorArticles = {
  "cabinet-box-cut-list-basics": {
    intro: "A 30 in frameless cabinet with two ¾ in sides leaves 28½ in between them. That dimension sets the width of the top, bottom and shelf in this example. The back covers the full outside width and goes on a separate stock list.",
    sections: [
      [
        "Draw the joints before entering the dimensions",
        'Open the free <a href="/cabinet-cut-list-calculator/">Cabinet Cut List Calculator</a> and choose Imperial units and Base cabinet. Enter a 30 in outside width, 34.5 in height and 24 in depth. Use 0.75 in material, a 0.25 in back, one adjustable shelf and a 12% waste allowance.',
        '<p>Sketch the sides running the full height with the horizontal panels between them. Check that this matches your drawing. The cabinet type names the preset. The calculator uses the same basic box construction for each type, so changing the label alone will leave the cut sizes unchanged.</p>',
      ],
      [
        "Check six parts against the drawing",
        "Subtract both sides from the outside width. The opening is 30 − 2 × 0.75 = 28.5 in. The calculator uses the entire opening for the shelf width. Record any clearance required by the actual shelf hardware separately.",
        `<ul>
          <li><strong>Two sides</strong> — 34.5 × 24 in each.</li>
          <li><strong>One top and one bottom</strong> — 28.5 × 24 in each.</li>
          <li><strong>One shelf</strong> — 28.5 × 23.75 in. Its depth allows for the 0.25 in back.</li>
          <li><strong>One back</strong> — 34.5 × 30 in, cut from the thinner stock.</li>
        </ul>
        <p>The sides keep their full 24 in depth. If the back sits entirely behind them, the assembled depth would reach 24.25 in. Verify where the 24 in dimension ends on your drawing. A <a href="/learn/cabinet-back-construction-dimension-guide/">back fitted into grooves</a> needs its own dimensions.</p>`,
      ],
      [
        "Why a two-sheet estimate can turn into three sheets",
        'The six panels total about 32.89 ft². Adding 12% gives about 36.83 ft². Dividing by 32 ft² per 4 × 8 sheet and rounding up produces the displayed estimate of <strong>two sheets</strong>. This calculation pools the panel areas across thicknesses.',
        '<p>Now enter the same parts in the <a href="/plywood-cut-calculator/">Plywood Cut Calculator</a>. Set up separate 0.75 in and 0.25 in groups with 96 × 48 in sheets, zero trim, 0.125 in kerf and rotation disabled. The five thicker panels take two sheets. Two 24 in widths plus the kerf exceed 48 in. The thinner back takes one more sheet if you have no suitable offcut.</p>',
      ],
      [
        "Trace one change through the list",
        "Change the side material thickness to 0.70 in. The top, bottom and shelf now span 28.6 in. The full-width back stays at 30 in. Compare the two lists before updating the sheet layouts.",
        '<p>If the design uses stretchers in place of a full top, remove that top and list each stretcher from the drawing. Add the toe kick, fillers and nailers as separate lines where needed. Keep the cabinet identifier on each line when combining orders.</p>',
      ],
    ],
  },
  "shelf-span-and-plywood-thickness-guide": {
    intro: "Shelf span is the horizontal distance between supports. Clear opening is the vertical space left for storage. A thicker shelf changes both the calculated sag and the space available above each shelf. Check both dimensions before revising the parts list.",
    sections: [
      [
        "Compare two spans with the same total load",
        'Use the free <a href="/shelf-sag-calculator/">Shelf Sag Calculator</a> to compare two rectangular shelves in a simplified model. Start with a 36 in span, 12 in depth, 0.75 in thickness and a total of 50 lb distributed evenly over the span. Keep the example stiffness value of 1,200,000 psi for both runs.',
        `<ul>
          <li>At <strong>36 in</strong>, the estimated deflection at the middle is 0.060 in.</li>
          <li>At <strong>30 in</strong>, keeping the same total 50 lb, it falls to about 0.035 in.</li>
        </ul>
        <p>The load field takes pounds for the whole shelf. If your notes give pounds per foot, multiply by the span in feet first. For example, 10 lb per foot gives 30 lb over a 36 in span and 25 lb over a 30 in span. That comparison answers a different question from the fixed 50 lb example.</p>`,
      ],
      [
        "Change only the plywood thickness",
        "Restore the 36 in span and 50 lb load, then enter 1 in for the thickness. The estimated deflection falls from 0.060 in to about 0.025 in. In this model the thickness enters the calculation three times as a factor. Multiplying 0.060 by 0.75³ gives roughly 0.025.",
        '<p>Use the actual panel thickness and a stiffness value for the specific material and orientation when comparing products. The sample value is an input for this exercise. The model treats the shelf as simply supported, with a uniform rectangular section. It cannot establish a load rating or predict the effect of a separate front rail, a concentrated load or long-term movement.</p>',
      ],
      [
        "Check the room left for storage",
        'Open the <a href="/shelf-spacing-calculator/">Shelf Spacing Calculator</a>. Enter 60 in of internal height, four shelves and zero bottom offset. Four shelves divide the cabinet into five openings.',
        `<ol>
          <li>Four 0.75 in shelves occupy 3 in. Divide the remaining 57 in by five to get <strong>11.4 in per opening</strong>.</li>
          <li>Four 1 in shelves occupy 4 in. Each opening now measures <strong>11.2 in</strong>.</li>
        </ol>
        <p>Compare a bin measuring 11.3 in high. The first layout leaves 0.1 in of nominal clearance. The second is 0.1 in short, even before allowing space to lift the bin out.</p>`,
      ],
      [
        "Distinguish a shelf centerline from a pin hole",
        'Return to the 0.75 in shelves. The first shelf starts at 11.4 in, ends at 12.15 in and has a centerline at 11.775 in. The nearest 32 mm grid value shown is 288 mm, measured from the calculator’s zero point. Check the <a href="/shelf-pin-layout/32mm-grid-and-setbacks/">grid origin and hardware offsets</a> separately before turning those reference numbers into a hole schedule.',
      ],
    ],
  },
  "quilt-yardage-calculator-inputs": {
    intro: "A target of 60 × 72 in becomes a 64 × 74 in quilt top when you use whole 10 in blocks and a 2 in border on every side. Use the resulting top dimensions to estimate backing, batting and binding. The fabric for the blocks and borders belongs on separate lines.",
    sections: [
      [
        "Round the center to whole blocks",
        'In the free <a href="/quiltfit/">QuiltFit calculator</a>, enter 60 in for target width, 72 in for target length, 10 in for finished block size, 0.25 in for seam allowance and 2 in for border width. All dimensions are in inches.',
        `<ol>
          <li>Subtract two borders from each target dimension. This leaves a 56 × 68 in center.</li>
          <li>Divide by the 10 in finished block size. Round 5.6 columns up to six and 6.8 rows up to seven.</li>
          <li>The <strong>42 blocks</strong> form a 60 × 70 in center. Adding both borders in each direction gives <strong>64 × 74 in</strong>.</li>
        </ol>
        <p>If the finished size must be exactly 60 × 72 in, try a 6 in finished block with zero border. Ten columns and twelve rows give that size with 120 blocks. Restore the original settings for the fabric calculations below.</p>`,
      ],
      [
        "Separate finished size from cutting size",
        "The 10 in block is measured after sewing. For a single square, add 0.25 in at each edge to get a 10.5 in cut square. For a pieced block, 10.5 in is the size of the assembled block before joining it to its neighbors. Each smaller patch needs dimensions from its own pattern.",
        '<p>List the fabrics by color or print. Count the patches of each fabric in one block and multiply by the number of blocks that use it. Work out the <a href="/learn/quilt-border-yardage-planning/">border strips</a> separately, including any joins or print matching.</p>',
      ],
      [
        "Estimate backing panels and batting",
        "Enter 4 in of backing overage per side and 42 in of usable fabric width. The top gains 8 in in each direction, bringing the backing and batting estimates to 72 × 82 in each. Confirm the actual overage needed for your quilting method.",
        '<p>One 42 in fabric width falls short of 72 in. Two lengths of 82 in give 164 linear inches, or <strong>about 4.56 yards of backing</strong>. Check how much usable width remains after joining the panels. Allow separately for straightening the ends, matching the print and any shrinkage you expect.</p>',
      ],
      [
        "Check the binding strip count against usable width",
        "The top perimeter is 2 × (64 + 74) = 276 in. The calculator adds 12 in, bringing the estimate to 288 in. Divide by 42 in of usable width and round up to seven strips. If the usable width drops to 40 in, seven strips give only 280 in, so the estimate rises to eight.",
        '<p>The strip count still needs a cut width to become yardage. For example, seven strips cut 2.5 in wide use 17.5 in along the bolt before any additional allowance. Check the length lost at each join against your pattern before deciding how many strips to cut.</p>',
      ],
    ],
  },
  "tile-calculator-inputs-explained": {
    intro: "A 12 × 10 ft floor takes an estimated 132 square tiles with a 10% allowance in this example. Buying whole boxes brings the order to 135 tiles and $378. Here’s how to check each number against the room, a sample tile and the carton label.",
    sections: [
      [
        "1. Measure the surface in feet",
        'Sketch the outline and mark the limits of the tiled area, including any recess at the doorway. Enter the two sides of the rectangle in the free <a href="/tile-calculator/">Tile Calculator</a>. Use decimal feet for the room. A wall measuring 10 ft 6 in takes an entry of 10.5. Typing 10.6 adds 1.2 in to the length.',
        '<p>For this floor, enter <strong>12 ft long and 10 ft wide</strong>. That gives 120 ft². If a corner is missing, use the <a href="/l-shaped-tile-calculator/">L-shaped room calculator</a> to describe the cutout. Two rooms with the same area can have very different edge cuts.</p>',
      ],
      [
        "2. Count positions across and down",
        "Switch to inches for the tile fields. Measure the face of a sample from the product you plan to order. For this example, enter 12 in for both sides and 0.125 in for the ⅛ in grout joint. The distance from the start of one tile to the start of the next is 12.125 in. A row of twelve tiles has eleven joints. Add one joint to the span before dividing by the spacing to account for the missing joint at the end.",
        `<ol>
          <li>Along the long wall, divide 144.125 in by 12.125. The result is about 11.89, so the row reaches into a twelfth tile.</li>
          <li>Across the short wall, divide 120.125 in by 12.125. About 9.91 rounds up to 10 positions.</li>
          <li>Multiply the rounded counts to get <strong>12 × 10 = 120 field tiles</strong> before the allowance.</li>
        </ol>
        <p>Check a row on the sketch. Twelve full tiles and eleven interior joints span 145⅜ in. The row already exceeds the 144 in wall by 1⅜ in before any perimeter gaps. Mark where the cuts will fall. Shifting the starting line changes the pieces at both ends.</p>`,
      ],
      [
        "3. Turn the field count into a box order",
        "Enter 10 for the waste percentage, 15 for box coverage in ft² and 42 for the price of one box. Each tile face covers 1 ft² in this example. The grout joint affects the spacing, while the tile faces determine how much product to buy.",
        `<ul>
          <li><strong>Tiles with allowance</strong> — 120 × 1.10 = 132 tiles, covering 132 ft².</li>
          <li><strong>Whole boxes</strong> — 132 ÷ 15 = 8.8 boxes. Round up to 9.</li>
          <li><strong>Tile cost</strong> — 9 × $42 = $378. Keep delivery, setting materials and labor on separate lines.</li>
        </ul>
        <p>Confirm the piece count on the carton. At 15 tiles per box, nine boxes contain 135 pieces. The three pieces above the estimate are a consequence of box rounding. The other twelve above the field count are already budgeted for waste.</p>`,
      ],
      [
        "4. Find the point where the order changes",
        'Try a 12.5% allowance. The result reaches 135 tiles and still fits in nine boxes. At 13%, the calculation rounds 135.6 up to 136 tiles. That single extra tile takes the order to <strong>ten boxes and $420</strong> if the supplier sells only full boxes.',
        '<p>Use the <a href="/learn/tile-waste-allowance-guide/">tile waste guide</a> to review the allowance against your pattern. For a staggered layout, sketch two adjacent rows and check whether a leftover end piece can start the next row with the required offset. Count any pieces you want to keep for repairs separately before placing the order.</p>',
      ],
    ],
  },
  "stair-stringer-calculator-inputs-explained": {
    intro: "With 108 in of total rise, 120 in of run and a sample maximum rise of 7.75 in per step, the calculator gives 14 risers and 13 treads. The resulting tread depth is 9.23 in even though the target field says 10 in. The available run explains the difference.",
    sections: [
      [
        "1. Mark both finished levels on a side view",
        'Draw the lower floor, upper landing and the space between them. Use the <a href="/worksheets/stair-opening-field-measurement/">stair opening worksheet</a> to record which surfaces are finished and which still need flooring. The vertical distance between the finished levels is the total rise.',
        '<p>If you measured between unfinished surfaces, add the upper floor build-up and subtract the lower one. For example, a 107.5 in difference between subfloors, with 0.75 in of finish upstairs and 0.25 in downstairs, gives <strong>107.5 + 0.75 − 0.25 = 108 in</strong>. Skip this adjustment if both finishes were already in place.</p>',
      ],
      [
        "2. Mark the horizontal distance available to the flight",
        "On the same sketch, mark the first and last riser positions. Measure the horizontal distance between them. Keep the landing beyond the last riser separate. A tape stretched diagonally between levels would give a longer measurement than the run.",
        '<p>Open the free <a href="/stair-stringer-calculator/">Stair Stringer Calculator</a>. Enter 108 for total rise, 120 for total run, 7.75 for max riser and 10 for target tread. All four fields use inches. These values describe a geometry exercise. Confirm the criteria for your particular project independently.</p>',
      ],
      [
        "3. Count the vertical and horizontal intervals",
        "Start at the lower floor and count each change in level. In this model the final rise ends on the upper floor. That floor serves as the last walking surface, leaving one fewer separate tread than riser.",
        `<ol>
          <li>Divide 108 by 7.75 to get about 13.94. Round up to <strong>14 risers</strong> to stay within the chosen target.</li>
          <li>Divide 108 by 14 to get about 7.71 in per rise.</li>
          <li>Subtract one from 14 to get <strong>13 treads</strong>. Divide the available 120 in by 13 to get about 9.23 in per tread.</li>
        </ol>
        <p>Keep the original totals when comparing layouts. Multiplying the displayed 7.71 in by 14 gives 107.94 in. The apparent 0.06 in discrepancy comes from rounding the intermediate value.</p>`,
      ],
      [
        "4. Test a 10 in tread against the opening",
        'Whenever total run is positive, the calculator divides it among the treads. Changing the target alone leaves that result unchanged. To test the space a given tread would take, open the <a href="/rise-run-calculator/">Rise and Run Calculator</a> and enter 108 in of rise, 14 risers and 10 in of tread depth.',
        '<p>Thirteen intervals of 10 in need <strong>130 in of run</strong>, which exceeds the available space by 10 in. Record that shortfall on the sketch. Keep nosing projection and the physical tread board depth as separate details. Increasing the projection does not move the riser positions farther apart.</p>',
      ],
      [
        "5. Check which triangle each result describes",
        'The pitch of one step uses the unrounded rise per step and depth per tread, giving about 39.89°. The <a href="/stair-angle-calculator/">overall angle</a> from 108 in of rise and 120 in of run is about 41.99°. The two angles differ because the flight has 14 vertical intervals and 13 horizontal ones.',
        '<p>The diagonal across the entire flight is about 161.44 in, the square root of 108² + 120². Treat it as a geometric estimate. End connections, stock dimensions, headroom, landings and structural requirements still need project-specific review before a cut list can be finalized.</p>',
      ],
    ],
  },
  "what-is-cut-list-optimization": {
    intro: "Cut list optimization arranges parts on available stock while accounting for the material lost to the saw. For a board, the main question is which lengths fit end to end. For plywood, each part also needs a rectangle of the right width and orientation.",
    sections: [
      [
        "Start with five parts for a small shelf unit",
        'In the free <a href="/cut-list-calculator/">Cut List Calculator</a>, use a 96 in board, 8 in wide and 0.75 in thick. Set saw kerf to 0.125 in. Kerf is the width of material the blade removes in a pass. Enter the finished lengths once and let the calculator account for the kerf.',
        `<ul>
          <li><strong>Side panels</strong> — 32 × 7.25 in, quantity 2.</li>
          <li><strong>Shelves</strong> — 24 × 7.25 in, quantity 3.</li>
        </ul>
        <p>The parts total 136 in of length. The board planner checks that each width fits, then assigns lengths along the board. It leaves any narrow strip beside a part out of the calculation. Group stock by thickness, material and finish before running separate lists.</p>`,
      ],
      [
        "Read the two boards from left to right",
        "The planner tries longer pieces first. For each piece it looks for the first board with enough room for the length plus one kerf. Follow the labels in the diagram and check the remainder on each board.",
        `<ol>
          <li><strong>Board 1</strong> takes both sides and one shelf. The parts use 32 + 32 + 24 = 88 in. Three kerfs take 0.375 in, leaving 7.625 in.</li>
          <li><strong>Board 2</strong> takes two shelves. The parts use 48 in and two kerfs take 0.25 in, leaving 47.75 in.</li>
        </ol>
        <p>Across both boards, 136 in of parts, 0.625 in of kerf and 55.375 in of remainder add back to 192 in. The displayed waste of 28.84% describes the remaining length. The longer offcut could still supply a future shelf.</p>`,
      ],
      [
        "Why can 72 in boards cost you a third board?",
        "Change only the board length to 72 in. Two boards provide 144 in in total, enough on paper for 136 in of parts and five kerfs. But the three shortest pieces together need 72.375 in. No board can take three pieces, so two boards can hold at most four of the five.",
        '<p>Try 73 in of usable length instead. The two sides fit on one board and all three shelves fit on the other. This is a useful test when comparing stock already in the shop. Measure the sound length after allowing for damaged ends, then compare the result with the lengths actually available.</p>',
      ],
      [
        "Switch to a two-dimensional layout for plywood",
        'Open the <a href="/plywood-cut-calculator/">Plywood Cut Calculator</a> and use inches. Set one material group to a 96 × 48 in sheet with 0.125 in kerf, zero edge trim and rotation off. Replace the sample parts with two 60 × 24 in panels. Together they cover only 20 ft² of a 32 ft² sheet.',
        `<p>End to end, the panels need over 120 in. Side by side, they need 24 + 0.125 + 24 = <strong>48.125 in</strong>. The plan requires two sheets because neither arrangement fits.</p>
        <p>As a comparison, try panels 23.75 in wide. The pair now needs 47.625 in and fits on one sheet. Then set trim per edge to 0.25 in. Usable width drops to 47.5 in, and the second sheet returns. Restore the specified part sizes before pricing the job.</p>`,
      ],
      [
        "Check the plan before comparing waste",
        "Count the placed parts against the original list and look for any excluded or unplaced pieces. A low stock count can hide a missing part. Check the face and grain direction of each visible panel, especially if you enabled rotation. The planner tests arrangements in sequence, so the first layout you see may have alternatives.",
        '<p>When two complete plans use the same stock, compare what you can make from the leftovers. Measure the largest continuous piece and use the <a href="/offcut-planner/">Offcut Planner</a> to check a future part against it. Two short scraps with the same combined length cannot replace one continuous shelf.</p>',
      ],
    ],
  },
};
