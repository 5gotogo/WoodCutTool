export const sources = {
  moisture: ["USDA Forest Products Laboratory, Wood Handbook, chapter 4 · Moisture Relations and Physical Properties of Wood", "https://research.fs.usda.gov/treesearch/62243"],
  drying: ["USDA Forest Products Laboratory, Wood Handbook, chapter 13 · Drying and Control of Moisture Content", "https://research.fs.usda.gov/treesearch/62261"],
  decay: ["USDA Forest Products Laboratory, Wood Handbook, chapter 14 · Biodeterioration of Wood", "https://research.fs.usda.gov/treesearch/62262"],
  preservation: ["USDA Forest Products Laboratory, Wood Handbook, chapter 15 · Wood Preservatives", "https://research.fs.usda.gov/treesearch/62259"],
  finish: ["USDA Forest Products Laboratory, Wood Handbook, chapter 16 · Finishing Wood", "https://research.fs.usda.gov/treesearch/62269"],
  inspection: ["USDA Forest Products Laboratory · Wood and Timber Condition Assessment Manual", "https://research.fs.usda.gov/treesearch/47194"],
  exposure: ["American Wood Protection Association · Use Category System", "https://awpa.com/standards/ucs"],
  field: ["American Wood Protection Association · Organization and Usage of AWPA Standards", "https://awpa.com/standards/organization"],
  panels: ["APA · Moisture Exposure Recommendations for Wood Structural Panels", "https://www.apawood.org/guides-tools-training/technical-document-library/technical-topics/moisture-exposure-recommendations-for-wood-structural-panels/"],
  rain: ["Building Science Corporation · Rain Control in Buildings", "https://buildingscience.com/documents/digests/bsd-013-rain-control-in-buildings"],
  ledger: ["Building Science Corporation · Integrating a Deck Ledger with the Drainage Plane", "https://buildingscience.com/documents/information-sheets/integrating-deck-ledger-board-with-drainage-plane"],
  thermal: ["USDA Forest Products Laboratory · Field Performance of Thermally Modified Wood in a Severe Test Site", "https://research.fs.usda.gov/treesearch/66525"],
};

export const chapters = [
  { id: "how-wood-deteriorates", title: "How wood deteriorates", summary: "Follow water into the wood and learn what sun, fungi and insects leave behind." },
  { id: "materials-and-exposure", title: "Materials and exposure", summary: "Match the actual service conditions to what a species, treatment or panel specification can support." },
  { id: "details-that-dry", title: "Details that dry", summary: "Trace where water lands, where it collects and how it can leave an assembly." },
  { id: "inspection-and-maintenance", title: "Inspection and maintenance", summary: "Read moisture patterns and visible damage, then decide what to investigate before refinishing or replacing a part." },
];

export const articles = [
  {
    slug: "why-wood-rots", chapter: "how-wood-deteriorates", title: "Why Wood Rots",
    summary: "See why the time wood spends damp matters more than how wet it looks on the day you inspect it.",
    sections: [
      ["What decay fungi consume", "Wood supplies food for decay fungi. Given enough moisture, oxygen and suitable temperatures, they can break down components of the cell wall. The resulting loss of strength can begin before severe damage is obvious. A board kept dry in service can stay sound for generations even when it comes from a species with low natural decay resistance."],
      ["How wetting becomes persistent", "A short shower can wet a slat that dries from both sides. Water can linger much longer at the same slat’s contact with a rail, especially where debris blocks runoff. Repeated wetting can replenish the moisture before the joint dries. Look at the shaded underside and the contact line as well as the weather-facing surface."],
      ["What drying can change", "Stopping a leak and allowing wood to dry removes a condition fungi need for active decay. Any strength already lost still needs to be accounted for. A low reading after a dry spell records current conditions at the meter’s sensing depth. To understand recurring moisture, compare readings after wet weather and near the suspected entry point."],
    ],
    example: ["Two bench slats after the same storm", "An open slat drains into a gap. Its neighbour lies tight against a horizontal strip that holds wet debris. Mark both at the contact line and compare them again the next day. The different drying paths explain why adjacent parts can age at different rates."],
    refs: ["decay", "moisture", "inspection"], tool: ["/wood-durability/reading-a-moisture-meter/", "Read a moisture meter in context"],
  },
  {
    slug: "mold-stain-and-decay", chapter: "how-wood-deteriorates", title: "Mold, Stain and Decay",
    summary: "Interpret patches, dark streaks and texture changes without relying on colour alone.",
    sections: [
      ["Read the surface and the fibres", "Mold often grows on the surface, while sapstain fungi can colour wood below it. Decay fungi attack the cell wall and can affect strength. These processes can occur together where wood stays damp. Colour is a starting observation. Record whether the wood is firm, whether fibres break down and whether nearby areas show signs of repeated wetting."],
      ["Notice where marks start", "Some dark marks come from iron reacting with compounds in the wood, especially near metal fasteners on tannin-rich species. Other marks follow runoff or appear across boards stored tightly together. A stain centred on a screw and one spread across an enclosure after a leak call for different investigations. Trace each pattern back to its likely source."],
      ["Look beyond the visible patch", "Check accessible edges, joints and the opposite face. Surface observations can miss internal deterioration. When a suspect part carries load, such as a stair tread or railing post, restrict use and have its condition assessed. Removing a stain or applying a new finish gives little information about the remaining sound section."],
    ],
    example: ["A dark streak on an oak bench", "The mark begins under one screw and follows the grain downhill. Check the surrounding wood for softening and compare it with a matching fastener in a drier position. Photograph both and record whether the streak grows after rain."],
    refs: ["decay", "inspection", "finish"], tool: ["/wood-durability/when-to-refinish-repair-or-replace/", "Plan the next step after inspection"],
  },
  {
    slug: "brown-white-and-soft-rot", chapter: "how-wood-deteriorates", title: "Brown Rot, White Rot and Soft Rot",
    summary: "Understand what the three decay patterns describe and how much you can infer from damaged wood.",
    sections: [
      ["Brown rot and cubical cracking", "Brown-rot fungi primarily break down cellulose and related carbohydrates, leaving a modified, lignin-rich residue. Advanced damage can look brown and break into small blocks. Loss of toughness can precede obvious cubical cracking. The presence of cubes helps describe advanced damage, while a clean-looking surface provides limited evidence about early-stage decay."],
      ["White rot and fibrous damage", "White-rot fungi can degrade lignin along with other wall components. Some affected wood becomes pale and stringy, but the pattern depends on the fungus and wood. Compare texture and firmness across the area. A pale surface can also come from weathering, bleaching or the original wood colour."],
      ["Soft rot at persistently wet surfaces", "Soft-rot fungi often attack wood in very wet environments and may leave a softened surface over firmer material. The visible boundary can change as the wood dries. For a field record, describe the location, texture, cracking pattern and moisture history. Identifying an organism or measuring how much sound wood remains requires further assessment."],
    ],
    example: ["A fence rail with a crumbly end", "Cubes appear where the rail enters a sheltered pocket. Record the pattern and check how water reaches the pocket. The remaining rail and the hidden end need separate condition checks before deciding how much material to replace."],
    refs: ["decay", "inspection"], tool: ["/wood-durability/inspect-a-wet-wood-assembly/", "Inspect a wet assembly"],
  },
  {
    slug: "weathering-gray-wood-and-checks", chapter: "how-wood-deteriorates", title: "Why Outdoor Wood Turns Gray and Checks",
    summary: "Connect sunlight, rain and uneven drying to graying, rough grain and shallow cracks.",
    sections: [
      ["What sunlight changes", "Ultraviolet light alters exposed wood at the surface. Rain and abrasion can remove degraded material and leave a rougher texture, while fungi and deposited dirt can also affect colour. Compare a weather-facing surface with wood under an overlap or fitting to see the effect of exposure on the same board."],
      ["How surface checks open", "A wet board can dry at the surface while the interior is still damp. The surface tends to shrink first, and restraint by underlying wood can open cracks along the grain. End grain can lose moisture faster than side grain, so board ends often check first. Repeated weather cycles can change the width of a check."],
      ["When a check deserves a closer look", "Record whether the crack stops at the surface, reaches an end, crosses a fastener group or collects water. A shallow check on a seat slat and a split through a loaded connection have different consequences. Document the location and changes over time, and have a qualified person assess cracks that affect load-bearing connections."],
    ],
    example: ["The two faces of a gate", "The sun-facing side has rough, gray fibres. The sheltered face is darker under the rail and stays damp longer. Record the finish condition on the front and the moisture path on the back before assuming both sides need the same work."],
    refs: ["finish", "moisture", "inspection"], tool: ["/wood-durability/exterior-finish-wear/", "Read exterior finish wear"],
  },
  {
    slug: "natural-durability-heartwood-and-sapwood", chapter: "materials-and-exposure", title: "Natural Durability, Heartwood and Sapwood",
    summary: "Use species durability information for the part of the board and the exposure it actually describes.",
    sections: [
      ["Where resistance comes from", "Some species accumulate extractives in the heartwood that inhibit decay organisms. Resistance differs by species and can vary among trees and across a single stem. Published durability ratings commonly describe heartwood. Sapwood in a board of the same species usually has much lower natural decay resistance."],
      ["Identify what the supplier is selling", "Common trade names can cover different species. Ask for the species name and any sapwood limits when durability matters. Colour can help find the boundary on some boards, but it may be faint or altered by finish, weathering or treatment. Check both ends and individual cut pieces before assigning them to exposed parts."],
      ["Carry the rating into the service detail", "A species rating describes relative resistance under particular conditions. It cannot tell you how long an individual part will last in a shaded pocket or near soil. Group parts by how they will get wet and dry. Conditions around the most exposed edge or fastener hole can govern the choice for the entire piece."],
    ],
    example: ["Sorting boards for a garden bench", "One board has a band of light sapwood along its edge. If the species and appearance confirm the boundary, keep that band out of the especially exposed foot detail. Record which stock goes to the legs, and give those parts a clear drying path."],
    refs: ["decay", "preservation"], tool: ["/wood-database/", "Browse wood species"],
  },
  {
    slug: "above-ground-and-ground-contact", chapter: "materials-and-exposure", title: "Above Ground and Ground Contact",
    summary: "Read a treated-wood specification against soil contact, splash, drainage and replacement access.",
    sections: [
      ["Classify the position in service", "A board crossing soil level sees a different moisture regime from a vertical picket that sheds rain in open air. A sheltered component can also stay damp when wet debris piles against it. Walk the assembly from its top down and note soil, splash, irrigation, trapped water and components that are hard to replace."],
      ["Read the use category and the product", "In the AWPA system used in the United States, UC3 categories cover exterior above-ground exposures, and UC4 categories cover ground-contact exposures of differing severity. The applicable requirement also depends on the commodity and service conditions, including certain difficult-to-replace above-ground uses. Confirm the specific product tag, local requirements and supplier documentation."],
      ["Keep the designation with the part", "Record the category and product identification before discarding the tag or separating the stock. Keep the record near the project material list so a replacement can be specified from the actual service condition. Group stock by exposure when buying both pickets and posts, even if their surface colour looks similar."],
    ],
    example: ["A fence post next to a retaining edge", "The fence pickets dry in open air, but the foot of one post is surrounded by irrigated soil. Check the post’s tag separately and record where the ground line will sit after landscaping. A photo before backfilling helps document the detail."],
    refs: ["exposure", "preservation"], tool: ["/timber-industry/preservative-treatment-and-use-categories/", "Read the treated-wood tag"],
  },
  {
    slug: "treated-and-thermally-modified-wood", chapter: "materials-and-exposure", title: "Pressure-Treated and Thermally Modified Wood",
    summary: "Compare what each process changes and what to check in the product documentation.",
    sections: [
      ["What pressure treatment adds", "Pressure treatment introduces a preservative into the wood. Protection depends on the preservative, how far it penetrates and how much is retained, alongside the species and end use. Treatability varies within a board. For a specified application, use the treatment mark and product documentation to verify those properties."],
      ["What thermal modification changes", "Thermal modification changes wood through controlled heating. It can reduce moisture uptake and swelling and can improve decay resistance. Results depend on the species, process and service exposure. USDA field trials at a severe site found poor performance for most tested thermally modified samples close to the ground without additional protection."],
      ["Compare evidence for the same job", "Request the permitted exposure, fastening guidance and any published structural properties relevant to the actual product. A board marketed for cladding may have little supporting evidence for a ground-contact or load-bearing use. Compare the grade and installation detail alongside the durability claim so that each property is documented independently."],
    ],
    example: ["Cladding above a planter", "A thermally modified board is listed for exterior cladding. Ask how the supplier treats clearance above damp soil and irrigation splash. If the planned bottom edge remains near wet mulch, redesign the clearance or obtain a product documented for that exposure."],
    refs: ["preservation", "thermal", "exposure"], tool: ["/wood-durability/keep-wood-clear-of-wet-surfaces/", "Check clearance and splash paths"],
  },
  {
    slug: "exterior-plywood-and-wet-edges", chapter: "materials-and-exposure", title: "Exterior Plywood and Wet Edges",
    summary: "Read the bond classification, then check how exposed veneer edges and fastener holes will dry.",
    sections: [
      ["Read the bond designation first", "APA distinguishes Exterior panels, intended for more severe or long-term weather exposure, from Exposure 1 panels, intended for limited exposure such as construction delays. The designation speaks to bond performance. Decay resistance, strength properties and requirements for finish or treatment must be obtained separately."],
      ["Inspect the edges and penetrations", "A cut edge exposes several veneer layers and can absorb water. Fastener holes and hardware can also admit or hold water. Work out which edges face upward, which rest against another part, and which remain accessible. Follow the product guidance for edge treatment and give runoff a path out of the joint."],
      ["Describe what changed after wetting", "Look for raised fibres, swelling at a fastener, separation between plies and changes in flatness. These observations describe different possible problems. Track whether they remain after drying. Structural panels with significant damage or uncertain capacity need assessment of the actual panel, fasteners and service history."],
    ],
    example: ["A plywood lid on an outdoor box", "The top face sheds rain but the lower edge rests against a gasket and collects runoff. Draw the lid in section and trace where that water goes when the lid closes. Use the panel specification and the edge detail together when selecting the material."],
    refs: ["panels", "finish", "inspection"], tool: ["/timber-industry/read-a-plywood-panel-mark/", "Read the panel mark"],
  },
  {
    slug: "end-grain-and-capillary-water", chapter: "details-that-dry", title: "End Grain and Capillary Water",
    summary: "Follow liquid water into board ends and through tight joints that look dry from the front.",
    sections: [
      ["Why orientation matters", "Liquid water can wick into wood by capillary action. Flow along the grain is generally much easier than across it because of the orientation of cells. A vertical leg standing on a wet surface exposes its end grain to repeated uptake. A wide face can look dry while the end continues to draw from a puddle."],
      ["Follow the path through the joint", "Water can bridge a tight contact and move toward a sheltered surface. Draw the two mating parts in section, then mark the first spot rain reaches and the last spot it can leave. A detail that sheds bulk water from the face may still hold moisture along the hidden contact line."],
      ["Handle known cut surfaces", "For untreated or naturally durable wood, use the end-grain protection specified for the finish system and keep ends out of standing water. For preservative-treated products, check the supplier’s field-treatment instructions and the applicable standard for field cuts and holes. Plan the sequence while the surfaces are still accessible."],
    ],
    example: ["A planter stand on a patio", "After watering, a thin pool remains under one foot even though the leg face is dry. Compare it with a foot raised above the same surface. Mark any end checks and see which underside dries before the next watering."],
    refs: ["moisture", "finish", "field"], tool: ["/wood-durability/keep-wood-clear-of-wet-surfaces/", "Check how a base drains"],
  },
  {
    slug: "drainage-gaps-and-drying", chapter: "details-that-dry", title: "Drainage Gaps and Drying Paths",
    summary: "Work out where bulk water exits and how the moisture left behind can evaporate.",
    sections: [
      ["Give gravity a continuous route", "Follow runoff from the exposed edge to the bottom of the detail. A gap that ends against a stop or drains onto a horizontal ledge can collect water where it is hardest to see. In a drained wall, the cladding, water-resistive layer, flashing and exits work together. Follow the tested assembly and installation instructions for that system."],
      ["Make room for the remaining moisture to leave", "Drainage removes bulk water. Water can remain on surfaces through surface tension or within wood after absorption. Evaporation then depends on the conditions around those surfaces. In some details a cavity supports ventilation and also breaks capillary contact. Each function depends on geometry and continuity, including at the top and bottom."],
      ["Check the detail in use", "Draw the actual fasteners, sealant lines and backing, including where leaves or dust can build up. On a small nonstructural mock-up, wet the exterior and watch where water pools or emerges. Test the orientation that will be installed. A check on a small mock-up helps explain the local path and leaves whole-wall performance to the specified design."],
    ],
    example: ["Two slats above a broad seat rail", "Water falls between the slats, lands on the rail and stays against their undersides. Look at the slat-to-rail contact from below. The visible slat gap only describes the first part of the path."],
    refs: ["rain", "moisture", "finish"], tool: ["/wood-durability/end-grain-and-capillary-water/", "Follow water through tight joints"],
  },
  {
    slug: "keep-wood-clear-of-wet-surfaces", chapter: "details-that-dry", title: "Keep Wood Clear of Wet Surfaces",
    summary: "Examine splash, landscaping changes and direct contact at feet, trim ends and plinths.",
    sections: [
      ["Look at the surface below the part", "Concrete, soil and paving can deliver water to wood sitting directly on them. Water can collect at a foot, wick into the end grain and stay in the narrow contact zone. The same detail can behave differently beside a sprinkler, in a recess or on a shaded patio."],
      ["Design clearance for the actual assembly", "Clearance can break contact and help water and debris escape. Use the product instructions and local requirements for dimensions, and allow for the finished grade. Structural connections, corrosion resistance, uplift and stability still matter if the part sits above a surface on a rated base."],
      ["Plan for changes near the wood", "Mulch, soil and leaf litter can build up over time. Take a baseline photo that shows the gap and adjacent grade. After weather or landscaping work, check that the gap remains clear and that runoff flows away. For indoor cabinets, check appliance leaks and floor-cleaning water at the same low points."],
    ],
    example: ["A cabinet plinth after a slow leak", "The floor dries quickly in front of the cabinet. Moisture remains under the plinth where the panel edge meets the floor. Once the leak is stopped, compare accessible concealed edges with those on an unaffected unit and assess any persistent swelling."],
    refs: ["rain", "moisture", "inspection"], tool: ["/wood-durability/inspect-a-wet-wood-assembly/", "Find the wettest concealed interface"],
  },
  {
    slug: "flashing-and-hidden-water-paths", chapter: "details-that-dry", title: "Flashing and Hidden Water Paths",
    summary: "Trace rain past laps, penetrations and transitions before it reaches the wood behind them.",
    sections: [
      ["Follow water from above the visible mark", "Water can enter above a wet patch and travel along a layer, fastener or framing surface before it becomes visible. Trace the path in section from the first exposed joint. At transitions, the upper layer needs to direct runoff onto the face of the lower water-control layer and toward an exit."],
      ["Notice interruptions in the drainage plane", "A ledger, mounting block or bracket can interrupt the path behind siding. Integrate flashing with the assembly and account for penetrations, compatible materials and the route below the detail. At a deck ledger, the wall water-control system and the structural connection both need a method appropriate to the actual wall."],
      ["Examine symptoms on both sides", "Look for repeated staining below an attachment, swollen trim at a corner or a wet patch inside after wind-driven rain. Record the weather direction and timing. An exposed lap may be visible from a safe location, while assessing a concealed or potentially load-bearing connection can require opening the assembly by a qualified person."],
    ],
    example: ["A persistent streak below a wall-mounted bracket", "The streak starts below the bracket rather than at the wood’s bottom edge. Check where rain meets the siding above it and how that water gets past the attachment. Photograph the path before making a repair that hides the observation."],
    refs: ["rain", "ledger", "inspection"], tool: ["/learn/deck/", "Explore deck planning guides"],
  },
  {
    slug: "reading-a-moisture-meter", chapter: "inspection-and-maintenance", title: "How to Read a Wood Moisture Meter",
    summary: "Take comparable readings and understand what species, depth and construction do to the result.",
    sections: [
      ["Understand the number", "Wood moisture content is expressed relative to oven-dry wood mass. A handheld meter estimates that quantity indirectly. Pin meters commonly infer moisture from electrical resistance and pinless meters from dielectric properties. Both have sensing limitations that depend on the instrument and the material."],
      ["Make readings comparable", "Follow the instrument instructions for species or density settings, temperature correction and sensing depth. Metal, surface water, preservative salts or a material behind thin stock can affect some readings. Use a nearby comparable dry location, record where and how deeply you measured, and write down the meter mode."],
      ["Build a record across weather or drying", "Mark positions at an exposed edge, a suspect joint and an accessible reference, then repeat readings in comparable conditions. A concealed core can remain wetter than a surface. Readings show moisture at the measured time and location. Condition and capacity assessments also need evidence about the wood, its damage and the assembly."],
    ],
    example: ["A damp cabinet after a plumbing leak", "After stopping the leak, record readings at the bottom edge, a higher point on the same side and an equivalent edge on a dry unit built from the same material. Repeat as the cabinet dries and record whether the swelling changes independently of moisture."],
    refs: ["moisture", "drying", "inspection"], tool: ["/timber-industry/moisture-from-kiln-to-room/", "Read about moisture in service"],
  },
  {
    slug: "inspect-a-wet-wood-assembly", chapter: "inspection-and-maintenance", title: "How to Inspect a Wet Wood Assembly",
    summary: "Record the wetting source, the hidden interfaces and the signs that call for a closer assessment.",
    sections: [
      ["Record the event and exposure", "Note whether the source was rain, irrigation, flooding, condensation or a plumbing leak. Write down when the water was found and how long it may have been present. Photograph the overall assembly and the boundaries of each mark. If the source is hidden, compare when symptoms appear with weather or fixture use."],
      ["Check interfaces with limited drying", "Inspect accessible end grain, feet, undersides, contact lines and panel edges. Record soft or crumbly fibres, open joints, movement, swelling and fastener corrosion. Compare with a similar dry part. Keep observations tied to the part and location so a later inspection can distinguish old stains from active changes."],
      ["Escalate when the load path is affected", "If decay or movement is suspected at a joist, stair, railing, ledger or another critical part, keep the affected area out of use and get a qualified condition assessment. Surface observations can miss concealed loss of section. An assessor can decide what access and measurements are appropriate to establish the extent of damage."],
    ],
    example: ["A loose railing after prolonged wet weather", "The movement is concentrated near a post base where the finish is intact on the face. Restrict access, photograph the connection from a safe location and report the movement and exposure history to the assessor."],
    refs: ["inspection", "decay", "rain"], tool: ["/wood-mechanics/why-cabinets-rack/", "See how connections carry lateral loads"],
  },
  {
    slug: "exterior-finish-wear", chapter: "inspection-and-maintenance", title: "How Exterior Finishes Wear",
    summary: "Read fading, erosion, peeling and wet edges before choosing a maintenance step.",
    sections: [
      ["Identify the finish and surface", "A penetrating finish typically wears through and leaves exposed wood. A film-forming finish can lose adhesion and peel. The formulation, orientation, sun, foot traffic and wood surface all affect wear. Identify the existing product if possible, since the preparation and compatible recoating system depend on it."],
      ["Trace the moisture before recoating", "Peeling at a board end or a joint may correspond to water reaching the back side or entering the end grain. Inspect the nearby overlaps and contact surfaces before treating the visible face. Substrate drying requirements, preparation and application conditions belong to the finish manufacturer’s directions."],
      ["Maintain by condition", "Compare the exposed and sheltered faces and revisit the places that wore first the last time. Record where water collects and where the coating has thinned. This gives a more useful interval for inspection than assigning a calendar date from another project with a different climate, surface orientation or product."],
    ],
    example: ["A handrail loses finish at one end", "The middle remains sound while film curls near a post. Trace water along the rail and assess the end and connection. Repair the moisture path and any damaged material before preparing sound wood for a compatible finish."],
    refs: ["finish", "inspection"], tool: ["/deck-stain-calculator/", "Estimate stain for a deck"],
  },
  {
    slug: "when-to-refinish-repair-or-replace", chapter: "inspection-and-maintenance", title: "When to Refinish, Repair or Replace",
    summary: "Match the response to finish wear, the extent of damage and the part’s role in the assembly.",
    sections: [
      ["Start with the part’s job", "A decorative trim strip and a load-bearing railing post can show similar surface marks while carrying different consequences. Document what the part supports and what would happen if the connection failed. If the condition of a critical part is uncertain, restrict use and obtain a qualified assessment before proceeding."],
      ["Match the work to the evidence", "Sound wood with surface finish wear may only need preparation and recoating after moisture sources are addressed. A replaceable, nonstructural component with swollen or weakened material may be better replaced. For a critical component, determine the extent of sound wood, the condition of adjacent connections and the proper repair or replacement scope through assessment."],
      ["Verify the new drying path", "Before closing the repair, follow where water will enter, where it will drain and which surfaces can dry. Photograph concealed details while they are accessible. Record the replacement material, finish system and the places to inspect after the next wet period. Preserve the earlier photos so you can see whether the original pattern returns."],
    ],
    example: ["A garden storage box with a swollen lower panel", "The edge has expanded where it rested on wet paving. After checking the other parts, replace the damaged nonstructural panel with one specified for the exposure and revise the base detail to keep that edge clear of pooled water."],
    refs: ["inspection", "finish", "panels", "rain"], tool: ["/examples/outdoor-storage-box-cut-list/", "Review an outdoor storage box layout"],
  },
];

export const scenarios = [
  {
    name: "Open bench slat",
    entry: "Rain wets the face and runs through the gaps.",
    drying: "Both faces can dry. Contact with the rail underneath stays wet longer.",
    check: "Look under the slat where it touches the rail after the seat looks dry.",
    guide: "drainage-gaps-and-drying",
  },
  {
    name: "Shaded bench foot",
    entry: "Splash and pooling reach end grain at the paving.",
    drying: "The tight contact below the leg limits evaporation.",
    check: "Look for moisture and debris below the foot after rain.",
    guide: "end-grain-and-capillary-water",
  },
  {
    name: "Fence post beside soil",
    entry: "Soil, irrigation and runoff keep the ground line wet.",
    drying: "Only the section above grade has direct access to air.",
    check: "Verify that the product documentation covers its actual exposure.",
    guide: "above-ground-and-ground-contact",
  },
  {
    name: "Sink cabinet after a leak",
    entry: "Drips can reach the cabinet floor, rear corners and lower panel edges.",
    drying: "Finished faces can look dry while joints or the space under the plinth stay damp.",
    check: "After stopping the leak, compare concealed edges with a dry cabinet of the same material.",
    guide: "inspect-a-wet-wood-assembly",
  },
  {
    name: "Plywood lid in the rain",
    entry: "Rain runs toward exposed edges, hardware and the lid’s underside.",
    drying: "A groove or gasket contact can hold water as the top dries.",
    check: "Read the panel mark and trace the route off the lowest edge.",
    guide: "exterior-plywood-and-wet-edges",
  },
];
