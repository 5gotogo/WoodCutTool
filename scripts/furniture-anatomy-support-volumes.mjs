import { benches, benchFamilies } from "../data/furniture-anatomy-benches.mjs";
import { shelves, shelfFamilies } from "../data/furniture-anatomy-shelves.mjs";
import { mirrors, mirrorFamilies } from "../data/furniture-anatomy-mirrors.mjs";
import { stands, standFamilies } from "../data/furniture-anatomy-stands.mjs";
import { benchDiagram, shelfDiagram, mirrorDiagram, standDiagram } from "./furniture-anatomy-support-diagrams.mjs";

export const supportVolumes = [
  {
    theme: "benches", label: "Benches and settees", title: "Inside the Wooden Bench", heading: ["Inside the", "Wooden Bench"],
    summary: "Follow eight long seats from seat board to floor. Compare a trestle, a continuous base and the intermediate supports that divide a settee into shorter spans.",
    description: "Compare eight historic benches and settees through museum photographs, structural diagrams and an interactive bearing view.",
    specimens: benches, families: benchFamilies, draw: benchDiagram, color: "#483c2a", hint: "Try Shaker or upholstered",
    collection: "The bench collection", compare: "Compare two seating spans",
    compareIntro: "Switch to Bearings to trace the support lines beneath each seat and see the bays and overhangs they create.",
    pair: ["shaker-meeting-bench", "yellow-pine-trestle-bench"], reading: "Read a long seat from its supports",
    movementLabel: "Bearings", movement: "The bright lines identify representative support positions. The clear distance between supports matters more to this comparison than the total seat length.",
    lessons: [
      ["Count bearing stations", "A middle support creates two shorter openings. Read what the seat has to span between contacts instead of relying on its overall length.", "/wood-mechanics/", "Explore bending and load paths"],
      ["Distinguish spans from ends", "Loads between contacts bend the member through its span. A load on a projecting end also acts through the overhang beside the contact."],
      ["Follow the back separately", "A high back and the seat can share an underframe while putting forces in different directions. Follow the back posts down to the same base."],
    ],
  },
  {
    theme: "shelves", label: "Shelves and brackets", title: "Inside the Wooden Shelf", heading: ["Inside the", "Wooden Shelf"],
    summary: "Compare eight shelves, bookcases and brackets. See where shelf edges bear and how a display changes when its weight returns through a wall, a corner or a standing frame.",
    description: "Study eight historic shelves, bookcases and brackets through museum photographs and side-by-side interactive section views.",
    specimens: shelves, families: shelfFamilies, draw: shelfDiagram, color: "#374a51", hint: "Try corner or display",
    collection: "The shelf collection", compare: "Compare two shelf sections",
    compareIntro: "Use Section to trace the side and rear contacts of a shelf or the return from a bracket into a wall.",
    pair: ["linnell-standing-shelf", "wurzburg-wall-brackets"], reading: "Follow the shelf beyond its front edge",
    movementLabel: "Section", movement: "The cutaway removes part of the visible surface to expose representative bearing lines. Shelf positions and concealed fittings are simplified.",
    lessons: [
      ["Read the clear span", "Locate the actual shelf bearings before reading how much space the board spans. A line visible in the front of a bookcase may belong to glazing.", "/shelf-sag-calculator/", "Explore shelf sag"],
      ["Find the rear plane", "Compare the distance a bracket projects with the height of its return toward the wall. The outer edge can demand a larger reaction from the same support."],
      ["Measure the useful opening", "A corner shelf can be deep at its middle but shallow at its ends. Compare the true object footprint with the opening available between tiers.", "/shelf-spacing-calculator/", "Explore shelf spacing"],
    ],
  },
  {
    theme: "mirrors", label: "Mirrors and frames", title: "Inside the Wooden Frame", heading: ["Inside the", "Wooden Frame"],
    summary: "Look past the reflection in eight museum mirrors and frames. See what holds the plate at the wall, on a dressing box or between the uprights of a floor stand.",
    description: "Compare eight museum mirrors and frames with archival photographs, interactive plate-mounting studies and adjustable-frame diagrams.",
    specimens: mirrors, families: mirrorFamilies, draw: mirrorDiagram, color: "#59443f", hint: "Try oval or walnut",
    collection: "The mirror and frame collection", compare: "Compare two ways to hold a plate",
    compareIntro: "Open Mounting to see the inner edge of a frame or the modeled swing of a floor mirror.",
    pair: ["american-mahogany-cheval-glass", "american-pier-mirror"], reading: "Read the opening and the assembly",
    movementLabel: "Mounting", movement: "Floor mirrors show a representative tilt. Fixed examples reveal the inner edge and mounting plane. The diagrams simplify hardware hidden in the museum view.",
    lessons: [
      ["Separate the outer size and opening", "Glass occupies an opening within the frame. The dimensions of the opening and the area available behind the rim answer different fit questions.", "/picture-framing/", "Explore frame dimensions"],
      ["Trace the bearing point", "A floor-standing mirror may carry weight through side pivots. A hung frame carries its assembly through its connection to the receiving surface."],
      ["Read the moving edge", "A tilt changes the clearance above and below the pivot. Study the sweep of both ends before studying the size of the feet.", "/furniture-fit/", "Explore fitting envelopes"],
    ],
  },
  {
    theme: "stands", label: "Reading and music stands", title: "Inside the Reading Stand", heading: ["Inside the", "Reading Stand"],
    summary: "Study eight lecterns and stands, from a crossed manuscript cradle to an extendable reading head. See how a sloping plane supports a book while leaving the reader's space open.",
    description: "Compare eight historic reading and music stands with museum photos and interactive working-position diagrams.",
    specimens: stands, families: standFamilies, draw: standDiagram, color: "#3d4b38", hint: "Try lacquer or folding",
    collection: "The reading stand collection", compare: "Compare two reading positions",
    compareIntro: "Use Working view to reveal the lower ledge, crossing or column, and compare alternate positions on adjustable examples.",
    pair: ["carlin-multifunction-reading-table", "isfahani-quran-manuscript-stand"], reading: "Read the support beneath a book",
    movementLabel: "Working view", movement: "Fixed examples reveal the support beneath the reading plane. Adjustable examples show a second representative tilt or height.",
    lessons: [
      ["Find the lower ledge", "The inclined plane supports the face of a book. Its edge can also carry the component of weight parallel to the incline."],
      ["Trace the stance", "Compare the two floor contacts of a crossed support with the spread of a tripod. Follow how each sends weight from a narrow point to a larger footprint.", "/wood-mechanics/", "Explore bearing and leverage"],
      ["Read motion one axis at a time", "A reading head can tilt while its stem stays fixed, or it can rise with the stem. Follow the unchanged parts to see what the adjustment is doing."],
    ],
  },
].map((volume) => ({ ...volume, route: `/furniture-anatomy/${volume.theme}/`, published: "2026-12-02" }));
