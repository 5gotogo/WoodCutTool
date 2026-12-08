import { boxes, boxFamilies } from "../data/furniture-anatomy-boxes.mjs";
import { vessels, vesselFamilies } from "../data/furniture-anatomy-vessels.mjs";
import { entryDoors, entryFamilies } from "../data/furniture-anatomy-doors.mjs";
import { timberDetails, timberDetailFamilies } from "../data/furniture-anatomy-timber-details.mjs";
import { stringed, stringFamilies } from "../data/furniture-anatomy-stringed.mjs";
import { soundObjects, soundFamilies } from "../data/furniture-anatomy-sound.mjs";
import { textileTools, textileFamilies } from "../data/furniture-anatomy-textile-tools.mjs";
import { clocks, clockFamilies } from "../data/furniture-anatomy-clocks.mjs";
import { gameboards, gameFamilies } from "../data/furniture-anatomy-gameboards.mjs";
import { boatModels, boatFamilies } from "../data/furniture-anatomy-boat-models.mjs";
import { handTools, handToolFamilies } from "../data/furniture-anatomy-hand-tools.mjs";
import { handToolDiagram } from "./furniture-anatomy-hand-tool-diagrams.mjs";
import {
  boxDiagram, vesselDiagram, doorDiagram, timberDiagram, stringDiagram,
  soundDiagram, textileDiagram, clockDiagram, gameDiagram, boatDiagram,
} from "./furniture-anatomy-object-diagrams.mjs";

export const objectVolumes = [
  {
    theme: "boxes", label: "Boxes and caskets", heading: ["Inside the", "Wooden Box"], tint: "wood",
    summary: "Open six small boxes and caskets to find the seam where a lid, shell and enclosure work together.",
    description: "Study six museum boxes and caskets through archival photographs, interactive lid diagrams and side-by-side structural comparisons.",
    specimens: boxes, families: boxFamilies, draw: boxDiagram, hint: "Try pearwood or poplar",
    collection: "The box collection", compare: "Compare two openings",
    compareIntro: "Open the modeled lids to compare a hinged opening with a lid that lifts clear.",
    pair: ["thurston-oak-box", "iranian-pearwood-box"], reading: "Read a box from the seam",
    movementLabel: "Open lid", movement: "Opening positions and fittings are simplified. The diagrams compare the lid, usable mouth and surrounding shell.",
    lessons: [
      ["Find the mouth", "The outside width includes the walls and any overhang. Read the clear opening inside that outline."],
      ["Follow the closing edge", "The same cover can return weight through a rim when shut and through a different connection while open.", "/joinery-lab/", "Explore joinery"],
      ["Read the bottom as structure", "The bottom carries the contents. An ornamental front tells a different story from the connections that enclose the working space."],
    ],
  },
  {
    theme: "vessels", label: "Wooden vessels", heading: ["Inside the", "Wooden Vessel"], tint: "wood",
    summary: "Cut through six wooden vessels to compare stave-built walls, carved bodies, rims and the contacts that carry them.",
    description: "Explore six wooden vessels with museum photographs and interactive cutaways showing the rim, wall and base.",
    specimens: vessels, families: vesselFamilies, draw: vesselDiagram, hint: "Try bowl or stave",
    collection: "The vessel collection", compare: "Compare two vessel sections",
    compareIntro: "Open Cutaway to compare the wall between an open mouth and a smaller base.",
    pair: ["cedar-staved-tankard", "nineteenth-century-burl-bowl"], reading: "Read the outline before the finish",
    movementLabel: "Cutaway", movement: "Cutaways are proportional studies. The wall thickness, hidden joinery and fabrication process are outside the model.",
    lessons: [
      ["Look across the rim", "A rim shows where interior and exterior meet. Its width is separate from the smaller contact at the bottom."],
      ["Follow the wall", "Stave seams and bands create a visible rhythm. A hollowed form gives different clues about how wood continues around the opening.", "/wood-anatomy/", "Read Wood Anatomy"],
      ["Distinguish holding and bearing", "Holding a vessel near its rim loads different parts from resting it on a table with its weight carried at the bottom."],
    ],
  },
  {
    theme: "doors", label: "Doors and panels", heading: ["Inside the", "Wooden Door"], tint: "built",
    summary: "Compare six historic wooden doors and panels by their moving edges, fixed openings and surviving decorative fields.",
    description: "Compare six carved wooden doors and surviving panels with museum images and interactive opening diagrams.",
    specimens: entryDoors, families: entryFamilies, draw: doorDiagram, hint: "Try teak or gilded",
    collection: "The door collection", compare: "Compare two door openings",
    compareIntro: "Use Swing to read the space occupied by a modeled door leaf. Fragments retain a fixed reference.",
    pair: ["iranian-carved-teak-doors", "french-late-medieval-oak-door"], reading: "Read the moving edge",
    movementLabel: "Swing", movement: "The diagrams use representative swing lines. A surviving panel remains a fragment, and its missing hardware is left unspecified.",
    lessons: [
      ["Locate the moving assembly", "Count the physical leaves before counting the panels or decorative fields within each leaf."],
      ["Find the outside support", "The axis determines the path of the free edge through space and connects its weight to the receiving frame.", "/door-installation/", "Explore door fit"],
      ["Keep a fixed reference", "Compare the moving outline against the opening that stays in place. A surviving surface can leave this relationship uncertain."],
    ],
  },
  {
    theme: "timber-details", label: "Architectural woodwork", heading: ["Inside the", "Timber Detail"], tint: "built",
    summary: "Study six pieces of architectural woodwork and trace where lintels, corbels and ceiling modules meet the surrounding structure.",
    description: "Read six museum wood elements with comparative structure diagrams for corbels, ceiling fields, lintels and upright supports.",
    specimens: timberDetails, families: timberDetailFamilies, draw: timberDiagram, hint: "Try ceiling or corbel",
    collection: "The architectural woodwork collection", compare: "Compare two receiving structures",
    compareIntro: "Reveal the bearing zone behind a carved projection or around a ceiling panel.",
    pair: ["granada-artesonado-panel", "french-projected-wooden-corbel"], reading: "Find where the member enters a larger whole",
    movementLabel: "Bearing", movement: "These views explain the relationship of surviving woodwork to generic surrounding geometry. They leave original fixings and capacity unspecified.",
    lessons: [
      ["Locate the bearing zone", "A lintel spans between ends while a corbel projects back toward its support. Compare the location of each bearing."],
      ["Read decoration in context", "Study the visible carving and then look along the edges for evidence of connections."],
      ["Follow a field through its edges", "An overhead field enters a larger assembly at its edges. Read the visible pattern and the underlying assembly separately.", "/wood-mechanics/", "Explore bending and bearing"],
    ],
  },
  {
    theme: "stringed", label: "Stringed instruments", heading: ["Inside the", "Wooden Instrument"], tint: "craft",
    summary: "Follow the string path in six museum instruments and see where an anchor, bridge and wooden body meet.",
    description: "Explore six wooden stringed instruments with museum photography and interactive bridge, body and string-path diagrams.",
    specimens: stringed, families: stringFamilies, draw: stringDiagram, hint: "Try harp or guitar",
    collection: "The stringed instrument collection", compare: "Compare two string paths",
    compareIntro: "Switch to String path to expose the representative courses and compare where they meet the body.",
    pair: ["italian-late-renaissance-lute", "italian-eighteenth-century-harp"], reading: "Trace the string beyond its visible line",
    movementLabel: "String path", movement: "Courses and interfaces are representative. The views describe the supporting geometry and leave stringing, tension settings and original hardware outside the model.",
    lessons: [
      ["Find both ends", "A string acts between two attachments, and the structure helps keep these points in relation to each other."],
      ["Find the bridge", "A bridge transfers vibration at a localized contact. Find what supports that contact before reading the silhouette."],
      ["Compare the structural envelope", "An open harp frame and a necked instrument connect their anchors through different geometries.", "/wood-mechanics/", "Explore load paths"],
    ],
  },
  {
    theme: "sound", label: "Winds and percussion", heading: ["How Wood", "Carries Sound"], tint: "craft",
    summary: "Compare six musical objects to see how a shaped case carries air, a skin head or the timber that sounds.",
    description: "Compare woodwinds and percussion through six museum examples and interactive diagrams of bores, membranes and sounding wood.",
    specimens: soundObjects, families: soundFamilies, draw: soundDiagram, hint: "Try recorder or drum",
    collection: "The winds and percussion collection", compare: "Compare two sounding systems",
    compareIntro: "Use Sound path to locate an air column, a membrane or the timber itself.",
    pair: ["kynseker-alto-recorder", "aneityum-wooden-slit-drum"], reading: "Find what can vibrate",
    movementLabel: "Sound path", movement: "The drawings isolate representative sounding areas. They leave bore dimensions, measured response and original setups unspecified.",
    lessons: [
      ["Locate the air space", "A woodwind's outside diameter describes its envelope. Its enclosed air and openings are separate features to trace."],
      ["Read membrane and shell", "A drum shell carries the membrane around its edge. Identify those two surfaces before looking at decoration."],
      ["Follow a struck wooden member", "Separate bars can have different spans while the support retains their order. A slit leaves parts of one wooden shell freer to move.", "/wood-anatomy/", "Explore timber structure"],
    ],
  },
  {
    theme: "textile-tools", label: "Textile tools", heading: ["Wooden Tools", "for Textiles"], tint: "craft",
    summary: "Follow six wooden textile tools through the directions of winding, carrying and making contact with cloth.",
    description: "Explore six wooden textile tools with museum photographs and interactive views of working edges, shafts and contact zones.",
    specimens: textileTools, families: textileFamilies, draw: textileDiagram, hint: "Try spindle or printing",
    collection: "The textile tool collection", compare: "Compare two working directions",
    compareIntro: "Use Working path to compare a long axis, a narrow opening or a raised printing area.",
    pair: ["coptic-wooden-weavers-shuttle", "egyptian-carved-textile-printing-block"], reading: "Read the working direction",
    movementLabel: "Working path", movement: "The diagrams trace representative axes and contacts. For separately cataloged implements, the complete loom and operation remain unspecified.",
    lessons: [
      ["Read along the longest axis", "A long spindle reserves little area across the shaft. Track where a fiber can wrap around its axis."],
      ["Look inside the outline", "A shuttle has an outer path and can also preserve a working opening. Those two edges constrain different parts of its use."],
      ["Read raised areas as contacts", "On a printing block, surface regions at different depths can behave differently when the block meets cloth.", "/wood-anatomy/", "Explore timber structure"],
    ],
  },
  {
    theme: "clocks", label: "Wooden clock cases", heading: ["Inside the", "Wooden Clock Case"], tint: "wood",
    summary: "Read six clock cases from dial to base and compare where a movement, falling weight or supporting bracket has room to sit.",
    description: "Compare six historic wooden clock cases with museum photographs and interactive views of the space around the movement.",
    specimens: clocks, families: clockFamilies, draw: clockDiagram, hint: "Try banjo or mahogany",
    collection: "The clock case collection", compare: "Compare two clock envelopes",
    compareIntro: "Open Case interior to see what each wooden enclosure leaves room to support.",
    pair: ["duffield-mahogany-tall-case-clock", "gernier-clock-on-bracket"], reading: "Separate the case from the movement",
    movementLabel: "Case interior", movement: "The interior drawings indicate support and working space. They leave gear trains and undocumented mechanisms outside the picture.",
    lessons: [
      ["Read below the dial", "A high dial can sit above a long working space. Find how the width of that lower space changes."],
      ["Follow the external support", "A bracket and a floor base place weight on different receiving surfaces. Study that support independently of the clock face.", "/furniture-anatomy/shelves/", "Explore wall brackets"],
      ["Read surviving evidence", "A surviving case reveals the space originally available for the movement."],
    ],
  },
  {
    theme: "gameboards", label: "Gameboards and cases", heading: ["Inside the", "Wooden Gameboard"], tint: "wood",
    summary: "Compare six gameboards and boxes by their playing surfaces, hinged edges and space for storing pieces.",
    description: "Explore six historic gameboards and boxes, with museum images and interactive studies of grids, folds and storage.",
    specimens: gameboards, families: gameFamilies, draw: gameDiagram, hint: "Try senet or hinged",
    collection: "The gameboard collection", compare: "Compare two playing surfaces",
    compareIntro: "Use Playing face to separate the arrangement of a game from its case and supporting plane.",
    pair: ["taia-wooden-game-box", "italian-chess-and-backgammon-board"], reading: "Read the board and the box together",
    movementLabel: "Playing face", movement: "The illustrated patterns are comparative diagrams. Each article distinguishes the visible face from a reverse, modern reconstruction or fold.",
    lessons: [
      ["Read the border around a game", "A useful playing grid can stop inside a much larger outer frame. Compare both extents before describing an overall size."],
      ["Find what moves", "A case may have a storage drawer while the playing face stays in place. Reversible and folding forms arrange their faces differently.", "/furniture-anatomy/boxes/", "Explore wooden boxes"],
      ["Trace the material layers", "Applied decoration or inlays work as a surface with support beneath. Catalog notes identify modern support where it has replaced an older case."],
    ],
  },
  {
    theme: "boat-models", label: "Boats and canoe models", heading: ["Inside the", "Wooden Boat Model"], tint: "built",
    summary: "Cut through six museum boat models to compare raised ends, narrow hulls and the edge between shell and fitted members.",
    description: "Explore six wooden and birchbark boat models with museum photos and interactive schematic hull sections.",
    specimens: boatModels, families: boatFamilies, draw: boatDiagram, hint: "Try canoe or sycomore",
    collection: "The boat model collection", compare: "Compare two hull sections",
    compareIntro: "Use Hull section to follow the change from the upper edge to the narrow lower profile.",
    pair: ["imhotep-wooden-solar-boat-model", "maliseet-birchbark-and-wood-canoe-model"], reading: "Read a model from more than one side",
    movementLabel: "Hull section", movement: "The cutaways explain model silhouettes and are schematic. They leave full-size construction, fabrication and operating behavior outside the study.",
    lessons: [
      ["Compare end and middle", "A hull outline can rise sharply near an end while retaining a much lower middle edge. Compare it in plan as well as from the side."],
      ["Read the edge of the shell", "A cross section relates the top width to a smaller lower region. A photograph may preserve the outline while leaving thickness unknown."],
      ["Follow fittings to their contacts", "Accessories and fixtures occupy separate spaces above a hull. Trace where each one meets the carrying form.", "/wood-anatomy/", "Explore timber structure"],
    ],
  },
  {
    theme: "hand-tools", label: "Woodworking hand tools", heading: ["Woodworking", "Hand Tools"], tint: "craft",
    summary: "Explore six tools from ancient and Byzantine Egypt. Compare wooden grips, the edges they carry and the surfaces that make contact.",
    description: "Compare six historic woodworking hand tools from The Met with interactive diagrams of adzes, chisels, saws, mallets and a bow-drill fragment.",
    specimens: handTools, families: handToolFamilies, draw: handToolDiagram, hint: "Try mallet or leather",
    collection: "The hand tool collection", compare: "Compare two working ends",
    compareIntro: "Open Working contact to compare where an edge, a mallet head or a drill bearing meets another surface.",
    pair: ["hatshepsut-carpenters-adze", "hatshepsut-wood-handled-chisel"], reading: "Read a tool from grip to contact",
    movementLabel: "Working contact",
    movement: "The alternate views add reference surfaces or axes. The diagrams use representative proportions and treat foundation-deposit models and surviving fragments as museum evidence.",
    lessons: [
      ["Find how the tool meets the work", "The adze has a transverse edge, the chisel projects beyond its handle, and the saw spreads contact along an edge. A mallet uses the broad surface of its head."],
      ["Follow the connection back to the hand", "Look at the bend of the adze, the shoulder of the chisel and the neck of the mallet. Each changes how the moving hand reaches the working end.", "/wood-mechanics/", "Explore force and bearing"],
      ["Compare a fragment with a depiction", "The bow-drill fragment preserves recesses in wood. A museum facsimile from the tomb of Rekhmire shows a chair maker using a bow drill and provides context for the moving parts.", "https://www.metmuseum.org/art/collection/search/544640", "See the chair-making scene at The Met"],
    ],
    published: "2026-12-08",
  },
].map((volume) => ({
  published: "2026-12-02",
  ...volume,
  route: `/furniture-anatomy/${volume.theme}/`,
  title: volume.heading.join(" "),
  series: "objects",
  color: ({ wood: "#524038", built: "#33474c", craft: "#3c4736" })[volume.tint],
}));
