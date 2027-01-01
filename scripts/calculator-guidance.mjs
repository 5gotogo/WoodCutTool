// The HTML and JSON-LD use the same answers. Keep each example tied to the
// units, assumptions and limits of that particular calculator.
const questions = {
  "/cut-list-calculator/": [
    ["Can I cut four 24 inch pieces from a 96 inch board?", "Four finished lengths use all 96 inches before any kerf. With a 1/8 inch kerf this planner reserves 24 1/8 inches per piece, so only three fit on the first board. It reserves a cut for every piece, including the last one."],
    ["Can two narrow pieces share the width of a board?", "This is a linear plan. Width screens out pieces that are too wide, but the calculator does not place pieces side by side. Use a sheet layout to test parts in two dimensions."],
    ["/plywood-cut-calculator/", "Check a two-dimensional sheet layout"]
  ],
  "/wood-waste-calculator/": [
    ["Should I enter the cost of one sheet or the full order?", "Enter the total for the stock in this calculation. If two sheets cost $60 each and one quarter of their combined area is unused, enter $120. The unused area accounts for $30 of that purchase."],
    ["Does zero waste mean every part fits?", "No. This tool compares areas and stops the unused area at zero. The parts can still exceed the stock or fail to fit around kerfs, damaged edges or a fixed grain direction. Reusable offcuts also count as unused area here."],
    ["/offcut-planner/", "Check whether a leftover rectangle fits another part"]
  ],
  "/board-foot-calculator/": [
    ["How many board feet are in an 8 foot 4/4 board?", "At 6 inches wide, one 4/4 board measures 1 × 6 × 8 ÷ 12 = 4 board feet. Four such boards total 16 board feet before waste. Enter the length in feet and the width in inches."],
    ["Should I use rough or finished thickness for the price?", "Use the thickness and width your yard bills. An order billed as 4/4 can finish thinner after milling. Keep the finished size separately for joinery, and use a separate price calculation for stock sold at a different rate."],
    ["/compare/board-foot-vs-linear-foot-calculator/", "Compare board feet with linear feet"]
  ],
  "/kerf-calculator/": [
    ["Should I count the pieces or the cuts?", "Count the passes that remove material along the dimension you are tracking. One separation makes two pieces from a strip. An extra end trim adds another pass, plus the length of the discarded end."],
    ["Is the remaining length a single offcut?", "It is the sum of all lengths left after kerf. To estimate the offcut at the end of a strip, also subtract the finished parts and any trimmed ends. Measure the actual kerf before using the number for a tight fit."],
    ["/learn/saw-kerf-explained/", "Measure kerf and check the cut count"]
  ],
  "/stair-stringer-calculator/": [
    ["Why are there fewer treads than risers?", "This layout counts the upper landing as the last walking surface. With 14 rises there are 13 separate treads. A layout with another landing or a different top detail needs its own count."],
    ["Does the diagonal equal the finished stringer length?", "It measures the straight distance across the rise and run. It excludes the end details and connection geometry. Confirm the drawing, support requirements and applicable local rules with a qualified professional before ordering or cutting."],
    ["/compare/stair-calculator-vs-stair-chart/", "See how a change in total rise affects the numbers"]
  ],
  "/tile-calculator/": [
    ["Why can the tile count exceed the room area divided by tile area?", "The calculator rounds up the positions along each edge before multiplying the two counts. A cut tile at the last position still counts as one tile. The calculation does not assume that the opposite edge can reuse the offcut."],
    ["How do I convert tiles to whole boxes?", "Use the coverage printed on the box. For example, 132 tiles of 1 square foot each need 132 ÷ 15 = 8.8 boxes at 15 square feet per box. Round up to nine boxes, then check that all boxes match the required batch."],
    ["/learn/tile-waste-allowance-guide/", "Choose an allowance for the tile pattern"]
  ],
  "/drill-bit-finder/": [
    ["Why are the target diameter and bit size different?", "The target is a calculated diameter. The bit is the closest entry in the fractional size list. Compare its decimal value with the hole specified for your exact fastener, material and joint."],
    ["Can this replace a pilot hole chart?", "No. The finder estimates from a diameter and a material category. It cannot see the thread profile, substrate or hardware listing. Use the fastener maker’s instructions, especially for connectors and load-bearing work."],
    ["/inch-mm-converter/", "Convert a specified bit diameter to millimeters"]
  ],
  "/fraction-calculator/": [
    ["How do I enter 1 1/8 inches?", "Use 1 for whole inches, 1 for the numerator and 8 for the denominator. That is 1.125 inches or 28.575 millimeters before display rounding. For a fraction smaller than one inch, set the whole number to zero."],
    ["Why is the nearest 1/32 different from my fraction?", "A thirty-second scale can only mark multiples of 1/32 inch. For example, 3/64 falls halfway between 1/32 and 2/32. Keep the original fraction for the drawing if the rounded mark loses needed precision."],
    ["/inch-mm-converter/", "Convert a metric dimension back to inches"]
  ],
  "/inch-mm-converter/": [
    ["Is 18 mm plywood the same as 3/4 inch?", "Three quarters of an inch is 19.05 mm. The difference from 18 mm is 1.05 mm per panel. Across two side panels, that changes the remaining opening by 2.1 mm if the outside width stays fixed."],
    ["Which value should I change?", "Select the unit on the drawing as the source, then edit that field. Multiply inches by 25.4 for millimeters, or divide millimeters by 25.4 for inches. Keep the original value through the calculation and round at the end."],
    ["/blog/plywood-thickness-actual-vs-nominal/", "Calculate the opening from measured panel thickness"]
  ],
  "/lumber-calculator/": [
    ["How can two orders have the same length and different volume?", "An 8 foot board measuring 1 × 6 inches has 4 board feet. At 2 × 6 inches it has 8 board feet. Both count as 8 linear feet. Use dimensions that match the supplier’s billing basis."],
    ["Does the waste allowance change the linear feet shown?", "The allowance increases the board feet to buy and the estimated cost. Linear feet show the original combined length. Check the actual lengths available before ordering because a volume total cannot guarantee that a long part fits."],
    ["/cut-list-calculator/", "Place the required lengths on individual boards"]
  ],
  "/material-cost-calculator/": [
    ["Which costs get the waste percentage?", "The allowance applies only to the material line. For $200 of material, $40 of hardware and $10 of finish, a 10% allowance adds $20. That brings the subtotal before tax and labor to $270."],
    ["How does labor affect the estimate?", "Hours times the hourly rate are added after the modeled tax on materials, hardware, finish and waste. Verify the actual tax treatment for the job separately. If your material amount already includes waste, set the allowance to zero."],
    ["/cost-estimator/", "Compare a budget based on project size and rates"]
  ],
  "/material-list-generator/": [
    ["Why does one row represent several panels?", "A row describes one part size. Quantity expands that row for the area calculation. Six shelves at 24 × 12 inches use 1,728 square inches, or 12 square feet, even though they share one line."],
    ["What does a 4 × 8 sheet equivalent mean?", "The total area with allowance is divided by 32 square feet and rounded up. Separate thicknesses and materials first. A sheet equivalent cannot tell whether long parts, kerfs or grain restrictions will force another purchase."],
    ["/plywood-cut-calculator/", "Check the parts against a sheet and kerf"]
  ],
  "/screw-size-finder/": [
    ["What does the load selector change?", "It selects a suggested gauge in this estimating model. The form has no input for actual force, species, edge distance or connection design. A load category cannot establish the capacity of a joint."],
    ["What should I check before choosing a length?", "Check both material thicknesses, the depth available beyond the first piece, any countersink, and the fastener maker’s requirements. The form only receives one thickness and cannot rule out the tip emerging on the far side."],
    ["/drill-bit-finder/", "Compare a specified pilot diameter with available bits"]
  ],
  "/sheet-calculator/": [
    ["Why can a small total area require several sheets?", "Two 50 × 26 inch panels use just 2,600 square inches of a 4,608 square inch sheet. Each needs more than half the sheet in both directions, and turning a panel puts 50 inches across a 48 inch width. Allow at least two sheets for the pair."],
    ["When is a sheet count only an area estimate?", "The calculator checks whether one part fits and catches some one-per-sheet cases. It does not place every rectangle. Use a layout to check trimming, kerf, locked grain and the space between parts."],
    ["/plywood-cut-calculator/", "Test a layout with multiple part sizes"]
  ],
  "/wood-weight-calculator/": [
    ["Why do two 4 × 8 sheets with the same label weigh different amounts?", "A face species or thickness label does not specify the core, moisture or finish. If the supplier lists a weight per square foot for that product, use the area method. When using density, measure the actual thickness."],
    ["Can I calculate the weight of a cut panel from a full sheet?", "For uniform stock, multiply the full sheet weight by the fraction of its area you keep. A 24 × 48 inch panel is one quarter of a 96 × 48 inch sheet. A 72 lb sheet gives an estimated 18 lb panel, before adding edging or hardware."],
    ["/blog/how-much-does-a-sheet-of-plywood-weigh/", "Look up 4 × 8 plywood weights by panel category"]
  ]
};

const esc = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function calculatorQuestions(path) {
  return questions[path]?.slice(0, -1);
}

export function calculatorGuidance(tool, html) {
  if (!tool.howto) return html;
  const entries = questions[tool.path];
  if (!tool.faq?.length) throw Error("Missing calculator questions on " + tool.path);
  const steps = tool.howto.map(([heading, text], index) =>
    `<li id="step-${index + 1}"><strong>${esc(heading)}</strong> — ${esc(text)}</li>`
  ).join("\n        ");
  const block = `<!-- calculator-guidance:start -->
    <section class="section" id="howto" aria-labelledby="howto-heading">
      <h2 id="howto-heading">How to use the ${esc(tool.name)}</h2>
      <ol class="plan-list">
        ${steps}
      </ol>${entries ? `
      <div id="faq" class="faq-list">
        ${tool.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n        ")}
      </div>
      <p><a class="card-link" href="${esc(entries.at(-1)[0])}">${esc(entries.at(-1)[1])}</a></p>` : ""}
    </section>
    <!-- calculator-guidance:end -->`;
  const marker = /<!-- calculator-guidance:start -->[\s\S]*?<!-- calculator-guidance:end -->/g;
  if (!html.includes("</main>")) throw Error("Missing main element on " + tool.path);
  if (html.includes("<!-- calculator-guidance:start -->")) return html.replace(marker, () => block);
  return html.replace("</main>", () => `  ${block}\n  </main>`);
}
