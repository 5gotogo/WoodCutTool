// Planning exercises. Sheet counts refer to the linked browser examples.
// These are not timed product trials or a record of a store's services.
export const cutListComparisons = [
  {
    slug: "cutlist-vs-sketchup-for-cut-lists",
    vs: "SketchUp",
    title: "CutList vs SketchUp: From Cabinet Model to Panel List",
    desc: "Trace five parts from a cabinet drawing into a sheet layout. Check quantities, shared sides, material thickness and the inside width before export.",
    intro: "A cabinet that looks right on screen can still produce a parts list with an extra side or a missing shelf. Keep the model for the relationships between pieces. Move to a layout when you have a checked list of finished rectangles and want to know how they fit the stock.",
    rows: [
      ["Starting point", "Panel dimensions, quantities and stock", "An assembly with components and dimensions"],
      ["Counting", "Enter a quantity for each part row", "Review which component instances the report includes"],
      ["Thickness", "Keep sheet materials separate", "Check that the geometry reflects measured stock"],
      ["Revision", "Update affected rows and recalculate", "Change the geometry and regenerate the report"],
      ["Review document", "Layout and part labels", "Model views and an attribute report"],
    ],
    study: [
      ["Count one open cabinet two ways", [
        "Sketch a simple open box 24 inches wide, 18 inches tall and 12 inches deep. Assume butt joints, full-height sides and ¾ inch panels. There is one shelf between the sides. There is no face frame, back or door in this exercise. In an assembly view you should be able to identify five separate panel positions.",
        "The parts list needs just two rows. Record two sides at 18 × 12 inches and three horizontal panels at 22½ × 12 inches. Label the second row top, bottom and shelf so the next reader understands why its quantity is three. The widths add back to the outside dimension because ¾ + 22½ + ¾ = 24 inches. A report containing only two distinct component names could still be correct. Check its quantities before buying stock.",
      ], ["/blog/cutlist-first-plywood-project-checklist/#worked-layout", "Open the five-panel example and calculate a layout"]],
      ["Read the report at the right level", [
        "The SketchUp Generate Report feature can export component information as a CSV. What appears depends on the selected attributes, grouping and nesting levels. A report for the enclosing cabinet can show one object. A report for its parts should let you account for every physical panel. Counting the outer cabinet as a sixth part would overstate the order.",
        "Keep a copy of the original model report. On a working copy, identify the unit, mark the face that must show and confirm which dimension follows the grain. If the report groups the shelf with the top and bottom, split it out before changing its depth. The same size today does not guarantee identical parts after a revision.",
      ], ["https://help.sketchup.com/en/sketchup/generating-attribute-report", "Check report templates and nesting in the SketchUp documentation"]],
      ["Change only the shelf depth", [
        "Suppose the shelf must sit ½ inch behind the front edge. The two sides are unchanged. The top and bottom still measure 22½ × 12 inches, but their quantity becomes two. Add a third row for a single shelf at 22½ × 11½ inches. You still have five pieces, and the net area decreases by 11¼ square inches. If the total fell by three times that amount, the revision also changed the top and bottom.",
        "This is a useful place to decide which file owns each change. Update the shelf in the drawing, regenerate the parts report and check the five positions against the three rows. Then rerun the sheet layout. Keep the revision name on both files. A previous drawing and a new layout can each look plausible on their own.",
      ], ["/blog/cut-list-revision-control-workflow/", "Keep the drawing and cut list on the same revision"]],
    ],
    faqs: [
      ["Should I model every part before making a cut list?", "If a dimension depends on the assembly, resolve that relationship in the drawing first. When you already have verified finished dimensions, try the list directly. A fair time comparison should include the work still missing from your starting file."],
      ["Will a SketchUp report go straight into CutList?", "This example assumes a manual check and transfer. Inspect the columns, units, dimensions and quantities before entering the parts. It does not rely on an automatic connection between the two products."],
      ["What does the sheet layout establish?", "It checks a set of rectangles against the specified sheet and spacing assumptions. It cannot check whether you left room for hardware or whether the cabinet fits the room."],
      ["Can I check the example without a subscription?", "Yes. Use the free browser calculator linked above. The CutList iPhone app requires an active subscription and supports saved projects and PDF output."],
    ],
  },
  {
    slug: "cutlist-vs-cut-optimizer-websites",
    vs: "Free Cut Optimizer Websites",
    title: "CutList App vs Free Cut Optimizers: A Two-Sheet Test",
    desc: "Try a seven-panel wall cabinet with two plywood thicknesses. Check the $97 order, saved revisions and PDF needs before choosing the app or browser.",
    intro: "Start with the free browser planner if you need to price a sheet order today. Consider CutList on iPhone if you will keep revising the job offline and need a PDF for the shop. You can check which workflow fits by using one small cabinet with two materials and a price change.",
    rows: [
      ["Access", "Active subscription required", "The linked WoodCutTool browser calculator is free"],
      ["Example task", "Keep the cabinet as a project", "Calculate this parts list in the current browser"],
      ["Revision", "Reopen a saved job on the device", "Keep a local draft and export a project file"],
      ["Handoff", "Share a PDF cut sheet", "Use CSV for a row check or JSON for a saved copy"],
      ["Offline work", "Plan locally on iPhone", "Check the browser and site before relying on offline access"],
    ],
    study: [
      ["What does a $97 order buy?", [
        "Use a 96 × 48 inch sheet for each material and a ⅛ inch kerf. In the linked wall cabinet, six panels use ¾ inch stock. The seventh panel is a back made of ¼ inch stock. The six thicker parts occupy 1,903.5 square inches. The back uses 900 square inches. Although the combined area is less than the 4,608 square inches in one sheet, these groups cannot share a sheet.",
        "With rotation allowed as in the example, the browser layout places all seven pieces on two sheets. At illustrative prices of $65 and $32, you would pay $97 for the panels before tax, edging and hardware. An area allocation gives a different answer. Multiplying each price by its own occupied share gives about $26.85 and $6.25. Those add to $33.10, which is useful for allocating stock you already own.",
      ], ["/blog/plywood-cost-breakdown-by-project/#worked-layout", "Load the cabinet parts, sheet sizes and two prices"]],
      ["Save a revision that is easy to verify", [
        "Run the example and check the group count before changing a price. Keep an original copy of the project. Raise the price of the thick material from $65 to $72 and leave the back at $32. The revised total should be $104. The number of parts, sheet count and dimensions should be identical in both copies. If the total changed by more than $7, look for another edited input.",
        "Now decide what you need next week. A buyer may only want the two thicknesses, the quantity of each sheet and the current prices. A person reviewing the layout may need the positions of all seven parts. Open the exported file on the device that person will use. Check whether the material groups and revision are clear without your explanation.",
      ], ["/plywood-cut-calculator/", "Try the browser calculator and review its export options"]],
      ["Choose where to keep the job", [
        "A local browser draft is convenient for a quick return on the same device. Browser storage can be cleared. Save a separate copy before changing devices or sharing a computer. A CSV is useful when you want to compare row counts, but it may lack settings needed to resume a layout. Keep the project file alongside it.",
        "For a job that travels between the supplier and the shop, decide whether you need the project while disconnected. Check the saved job and PDF before leaving. If you prefer to carry printed plans, put a revision date beside each material group and retire the previous copy when the price or dimensions change.",
      ], ["/apps/cutlist/", "Review saved projects and PDF output in CutList"]],
    ],
    faqs: [
      ["Do all free optimizers have the same features?", "No. The browser column describes the linked WoodCutTool calculator. For another website, check its material separation, saved files, pricing and export options with the same seven parts."],
      ["Does the cheaper price imply a better layout?", "Only compare totals on the same basis. A full-sheet order, a used-area allocation and a price after applying a leftover are three different amounts."],
      ["Can I open a browser project in the iPhone app?", "Keep a readable copy of the dimensions and settings. This comparison assumes separate workflows and makes no automatic transfer or file compatibility claim."],
      ["Do I need to subscribe to test the two-sheet example?", "No. You can run the entire example on the website. Downloading the iPhone app is free and using it requires an active subscription."],
    ],
  },
  {
    slug: "cutlist-vs-paper-parts-list",
    vs: "a Paper Parts List",
    title: "CutList vs a Paper Parts List: Check a One-Sheet Claim",
    desc: "Check two 48 × 25 inch panels against a 4 × 8 sheet by hand. Then change kerf, trim and part length in an editable layout and compare the results.",
    intro: "A handwritten list works well for collecting measurements. Add a drawing with the grain direction and spaces between parts before calling it a one-sheet plan. Two panels occupying barely half a sheet make a good test of the difference between an area estimate and a layout.",
    rows: [
      ["Capture", "Enter named rows and quantities", "Sketch the opening and mark where each measurement came from"],
      ["Grain", "Set the permitted orientation", "Draw the grain arrow on each outline"],
      ["Cut spacing", "Record a kerf value for the project", "Show the gaps between adjacent pieces"],
      ["Revision", "Edit the size and generate a new layout", "Redraw the affected row and cross out its old total"],
      ["Review copy", "Keep the saved project and a PDF", "Keep a dated sketch beside the original dimensions"],
    ],
    study: [
      ["Write down the two ways the panels could fit", [
        "Use a full 96 × 48 inch sheet with no edge trim for the first trial. Write two identical rectangles on the list. Each is 48 inches long and 25 inches wide. The long dimension of each piece must follow the 96 inch sheet direction. Draw arrows now so a later reader cannot turn one panel to recover space.",
        "Together they occupy 2,400 of the available 4,608 square inches, about 52.1%. Side by side, their widths add to 50 inches before any gap. End to end, the lengths add to exactly 96 inches. A single ⅛ inch gap makes the row 96⅛ inches long. Neither arrangement fits. On a separate line record the reason for the second sheet so a buyer can reproduce it.",
      ], ["/blog/one-sheet-plywood-project-planner/#worked-layout", "Try the two-panel list with the grain locked"]],
      ["Keep three versions on the same page", [
        "Call the original list A. For B, suppose the design allows a finished length of 47¾ inches. Two lengths plus one gap use 95⅝ inches. This leaves ⅜ inch along the sheet, so one row fits in the untrimmed stock. Before accepting the shorter parts, mark which opening or joint will change. A layout saving is only useful if the revised design still works.",
        "For C, keep the shorter length and allow a ¼ inch trim at each edge. The usable length falls to 95½ inches. The same row is now ⅛ inch too long. The browser example goes from two sheets to one and back to two. For your own list, keep the measured sheet size beside the nominal size and record whether you already subtracted the trim.",
      ], ["/blog/plywood-layout-calculator-grain-direction/", "Check which parts can turn before rerunning the layout"]],
      ["Choose a handoff for the next person", [
        "For just two parts, a small dimensioned sketch can show the conflict clearly. Include a line for the sheet, the two part outlines and the gap. Put a check beside the approved version and a date next to the dimension that was confirmed. Keep the rejected versions with the project notes so the next revision does not quietly repeat the mistake.",
        "As the number of distinct parts grows, a saved list is easier to revise consistently. For a batch, compare one label, one quantity and one grain direction against the sketch after each change. Put the revision on the copy you hand over. The CutList app requires a subscription. You can also check all three trials with the linked free browser calculator.",
      ], ["/blog/cut-list-quantity-audit-before-optimization/", "Reconcile repeated parts with the original list"]],
    ],
    faqs: [
      ["Why does a 52% area estimate need two sheets?", "The parts are too wide to overlap along the sheet and too long to share its length with the required gap. The unused area is in the wrong shape for the second part."],
      ["How many gaps should I put between two panels?", "There is one internal gap for two adjacent rectangles in this example. Stock preparation, edge allowances and other operations are separate entries."],
      ["Is reducing each panel by ¼ inch always acceptable?", "No. Check the intended finished dimensions first. Version B is a design change used to illustrate the fit threshold."],
      ["Can I keep using paper with the calculator?", "Yes. The sketch can preserve the reason for a dimension change while the stored project carries the current quantities and sheet assumptions."],
    ],
  },
  {
    slug: "cutlist-vs-home-center-cutting-service",
    vs: "Home Center Cutting Service",
    title: "CutList vs Store Cutting: A Plywood Order and Handoff",
    desc: "Build an $82 two-thickness plywood order. Separate finished parts from transport pieces, record a store quote and check whether a leftover can replace a sheet.",
    intro: "A sheet plan tells you which stock to buy. A store cutting service may help get that stock home. Bring two lists to the counter so a request for smaller transport pieces cannot be mistaken for an order for finished cabinet panels.",
    rows: [
      ["Question to settle", "Which parts fit each sheet?", "Which requested sizes can this location supply?"],
      ["Dimensions", "Finished sizes and grain on the project", "Agreed sizes, tolerance and material on the order"],
      ["Kerf", "Spacing assumed in your saved layout", "Confirm the allowance used by the service"],
      ["Cost", "Stock prices entered for the plan", "Quoted stock, service fees and taxes"],
      ["Record to keep", "Current layout and part names", "Order confirmation and any marked offcuts"],
    ],
    study: [
      ["List the finished pieces first", [
        "For a small open cabinet, write down two 32 × 15 inch sides and three 22½ × 15 inch horizontals. The sides, top, shelf and bottom all use ¾ inch plywood. The 32 × 24 inch back uses ¼ inch plywood. Put the thickness next to every line so that a single combined area cannot turn into an order for the wrong stock.",
        "In the browser example, the five thick panels occupy 1,972½ square inches and the back occupies 768. With 96 × 48 inch sheets, fixed orientation, a ⅛ inch kerf and zero trim, the layout uses one thick sheet and one thin sheet. At sample prices of $58 and $24, the full-sheet purchase is $82 before service fees, tax, hardware or edging. Replace both prices with the supplier’s numbers.",
      ], ["/blog/sheet-goods-estimator-before-home-center/#worked-layout", "Review the six finished panels and edit the sheet prices"]],
      ["Turn a shopping list into a counter request", [
        "On a second page, identify each sheet by thickness and face. Write your actual transport limit beside it. Ask the store which materials, dimensions and tolerances it can offer and whether there is a charge. Record the answer before agreeing to any changes. If the service supplies rough pieces only, keep the finished dimensions on the first page and label each rough piece with the part names it must still contain.",
        "Suppose the supplier proposes two smaller blanks in place of one sheet. Record the actual length and width of each blank. Recheck the assigned parts against those dimensions, keeping the grain constraint and any material already removed in mind. A long panel that fitted the original sheet can fail after a transport split even when plenty of unused area remains.",
      ], ["/blog/home-center-plywood-cut-service-plan/", "Prepare a separate store request and confirm its limits"]],
      ["Check whether you need to buy the back", [
        "A sound 34 × 26 inch remnant from the correct ¼ inch stock could cover the 32 × 24 inch back. Centered on a defect-free rectangle, that leaves one inch on each side before allowances. Measure the usable rectangle and confirm the face, orientation and thickness. Set the piece aside for this job so another project cannot claim it.",
        "If the remnant qualifies and the supplier sells only whole sheets, the example purchase falls from $82 to $58 before extras. This is a change in what you need to buy. Keep the back on the finished parts list and mark its source as existing inventory. The original two-sheet plan remains useful as a record of the material requirement.",
      ], ["/offcut-planner/", "Check the usable rectangle on the remnant"]],
    ],
    faqs: [
      ["Does CutList place a store order?", "The app is a planning tool. Agree on stock, cutting services, tolerances and payment directly with the supplier. A saved PDF can help explain the request."],
      ["Can I use the example for free?", "Yes. The browser calculator lets you revise the panel list and prices. Using the CutList iPhone app for saved projects and PDF export requires an active subscription."],
      ["What if the store uses a different kerf?", "Record its allowance and check the proposed pieces again. For material already divided, begin with the actual remaining sizes instead of subtracting the same loss twice."],
      ["What should I check at pickup?", "Match the thickness, orientation, dimensions and labels to the agreed request. Record any substitutions or missing offcuts so the project reflects the stock you actually have."],
    ],
  },
];
