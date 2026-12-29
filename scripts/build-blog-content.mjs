import { articles } from "./content/blog-articles.mjs";
import { readingIndex } from "./reading-index.mjs";
import { blogReadingGroups, topicId } from "./blog-reading-groups.mjs";
import { layoutCases, layoutPanel } from "./blog-layout-cases.mjs";
import { seoTitle, seoDescription } from "./content/blog-seo.mjs";
import { buildBlogTranslationShards } from "./content/blog-translations.mjs";
import { buildRssFeed } from "./content/blog-feed.mjs";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ogTags, breadcrumbJsonLd } from "./seo-meta.mjs";
import { woodworkingImageFor, woodworkingPicture, woodworkingPreload } from "./woodworking-images.mjs";
import { blogBatch20260630 } from "./blog-batch-2026-06-30.mjs";
import { blogBatch20260701 } from "./blog-batch-2026-07-01.mjs";
import { blogBatch20260702 } from "./blog-batch-2026-07-02.mjs";
import { blogBatch20260703 } from "./blog-batch-2026-07-03.mjs";
import { blogBatch20260707 } from "./blog-batch-2026-07-07.mjs";
import { blogBatch20260709 } from "./blog-batch-2026-07-09.mjs";
import { blogBatch20260710 } from "./blog-batch-2026-07-10.mjs";
import { blogBatch20260714 } from "./blog-batch-2026-07-14.mjs";
import { blogBatch20260715 } from "./blog-batch-2026-07-15.mjs";
import { blogBatch20260716 } from "./blog-batch-2026-07-16.mjs";
import { blogBatch20260718 } from "./blog-batch-2026-07-18.mjs";
import { blogBatch20261024 } from "./blog-batch-2026-10-24.mjs";
import { blogScienceBatch20261024 } from "./blog-batch-2026-10-24-science.mjs";
import { defectMappingFeature, writeDefectMappingAssets } from "./blog-feature-2026-10-25.mjs";
import { grainFrontFeature, writeGrainFrontAssets } from "./blog-feature-2026-10-26.mjs";
import { scribeFeature, writeScribeAssets } from "./blog-feature-2026-10-27.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const version = "20260701-nav";
const siteUrl = "https://woodcuttool.com";
const APP_STORE_URL = "https://apps.apple.com/us/app/cutlist-plywood-optimizer/id6768171871";
const appStoreApps = JSON.parse(readFileSync(join(root, "data/app-store-apps.json"), "utf8"));


const oldGuides = [
  {
    href: "/blog/wood-cutting-calculator-guide/",
    title: "Wood Cutting Calculator Guide",
    category: "Classic guide",
    description: "Kerf, stock size, grain direction, and waste reduction."
  },
  {
    href: "/blog/how-to-optimize-material-layout/",
    title: "How To Optimize Material Layout",
    category: "Classic guide",
    description: "Batching, rotation, offcut preservation, and cleaner layouts."
  }
];

const visualPatterns = [
  {
    cols: "repeat(8, 1fr)",
    rows: "34px 34px 34px",
    bg: "linear-gradient(135deg, #f1eee6, #e5ddcd)",
    cells: [
      ["1 / 1 / 2 / 6", "#4f8b63"],
      ["1 / 6 / 2 / 8", "#d7943c"],
      ["1 / 8 / 4 / 9", "#355f8f"],
      ["2 / 1 / 3 / 3", "#2f6f4e"],
      ["2 / 3 / 3 / 5", "#8b5e34"],
      ["2 / 5 / 4 / 7", "#4f8b63"]
    ]
  },
  {
    cols: "repeat(9, 1fr)",
    rows: "28px 28px 28px 28px",
    bg: "repeating-linear-gradient(90deg, rgba(139, 94, 52, 0.12) 0 1px, transparent 1px 24px), #f7efe1",
    cells: [
      ["1 / 1 / 5 / 2", "#243f31"],
      ["1 / 3 / 2 / 8", "#4f8b63"],
      ["2 / 3 / 3 / 6", "#d7943c"],
      ["2 / 6 / 5 / 7", "#355f8f"],
      ["3 / 3 / 5 / 5", "#2f6f4e"],
      ["3 / 8 / 5 / 10", "#8b5e34"]
    ]
  },
  {
    cols: "repeat(7, 1fr)",
    rows: "36px 36px 36px",
    bg: "linear-gradient(135deg, #fff8ec, #eef3ec)",
    cells: [
      ["1 / 1 / 3 / 3", "#d7943c"],
      ["1 / 3 / 2 / 6", "#4f8b63"],
      ["1 / 6 / 4 / 8", "#2f6f4e"],
      ["2 / 3 / 4 / 4", "#8b5e34"],
      ["2 / 4 / 3 / 6", "#355f8f"],
      ["3 / 4 / 4 / 6", "#4f8b63"]
    ]
  },
  {
    cols: "repeat(6, 1fr)",
    rows: "30px 30px 30px 30px",
    bg: "linear-gradient(180deg, #f8f6ef, #eee4d3)",
    cells: [
      ["1 / 1 / 2 / 7", "#d7943c"],
      ["2 / 1 / 3 / 3", "#2f6f4e"],
      ["2 / 3 / 3 / 5", "#4f8b63"],
      ["2 / 5 / 3 / 7", "#355f8f"],
      ["3 / 1 / 5 / 4", "#8b5e34"],
      ["3 / 4 / 5 / 7", "#4f8b63"]
    ]
  },
  {
    cols: "repeat(10, 1fr)",
    rows: "26px 26px 26px 26px",
    bg: "linear-gradient(135deg, #eef3ec, #f7f5ef)",
    cells: [
      ["1 / 1 / 5 / 3", "#2f6f4e"],
      ["1 / 4 / 2 / 11", "#d7943c"],
      ["2 / 4 / 3 / 7", "#4f8b63"],
      ["2 / 7 / 4 / 9", "#355f8f"],
      ["3 / 4 / 5 / 6", "#8b5e34"],
      ["4 / 6 / 5 / 11", "#4f8b63"]
    ]
  },
  {
    cols: "repeat(5, 1fr)",
    rows: "repeat(5, 24px)",
    bg: "linear-gradient(135deg, #fff6fb, #f0edf9)",
    cells: [
      ["1 / 1 / 3 / 3", "#9c4d7a"],
      ["1 / 3 / 2 / 6", "#2f6f4e"],
      ["2 / 3 / 4 / 5", "#d9467c"],
      ["3 / 1 / 6 / 2", "#14b8a6"],
      ["4 / 2 / 6 / 4", "#7c3aed"],
      ["4 / 4 / 6 / 6", "#f97316"]
    ]
  },
  {
    cols: "repeat(8, 1fr)",
    rows: "repeat(4, 28px)",
    bg: "repeating-linear-gradient(45deg, rgba(156, 77, 122, 0.08) 0 10px, transparent 10px 20px), #fff7fb",
    cells: [
      ["1 / 1 / 3 / 3", "#7c3aed"],
      ["1 / 3 / 2 / 7", "#d9467c"],
      ["1 / 7 / 5 / 9", "#2f6f4e"],
      ["2 / 3 / 4 / 5", "#14b8a6"],
      ["2 / 5 / 5 / 7", "#9c4d7a"],
      ["4 / 1 / 5 / 5", "#f97316"]
    ]
  },
  {
    cols: "repeat(6, 1fr)",
    rows: "repeat(4, 30px)",
    bg: "linear-gradient(135deg, #fff6fb, #eef3ec)",
    cells: [
      ["1 / 1 / 2 / 7", "#9c4d7a"],
      ["2 / 1 / 5 / 2", "#2f6f4e"],
      ["2 / 2 / 3 / 4", "#d9467c"],
      ["2 / 4 / 4 / 7", "#7c3aed"],
      ["3 / 2 / 5 / 4", "#14b8a6"],
      ["4 / 4 / 5 / 7", "#f97316"]
    ]
  },
  {
    cols: "repeat(7, 1fr)",
    rows: "repeat(5, 23px)",
    bg: "linear-gradient(135deg, #fdf2f8, #fffaf0)",
    cells: [
      ["1 / 1 / 3 / 4", "#d9467c"],
      ["1 / 4 / 2 / 8", "#2f6f4e"],
      ["2 / 4 / 4 / 6", "#9c4d7a"],
      ["3 / 1 / 6 / 2", "#14b8a6"],
      ["4 / 2 / 6 / 5", "#7c3aed"],
      ["4 / 5 / 6 / 8", "#f97316"]
    ]
  },
  {
    cols: "repeat(8, 1fr)",
    rows: "repeat(4, 28px)",
    bg: "repeating-linear-gradient(90deg, rgba(47, 111, 78, 0.08) 0 1px, transparent 1px 26px), #fff7fb",
    cells: [
      ["1 / 1 / 2 / 3", "#2f6f4e"],
      ["1 / 3 / 3 / 5", "#9c4d7a"],
      ["1 / 5 / 2 / 9", "#d9467c"],
      ["2 / 1 / 5 / 2", "#7c3aed"],
      ["3 / 2 / 5 / 6", "#14b8a6"],
      ["2 / 6 / 5 / 9", "#f97316"]
    ]
  },
  {
    cols: "repeat(7, 1fr)",
    rows: "repeat(4, 30px)",
    bg: "linear-gradient(135deg, #eef4fb, #f7f5ef)",
    cells: [
      ["4 / 1 / 5 / 8", "#8b5e34"],
      ["3 / 2 / 4 / 8", "#355f8f"],
      ["2 / 3 / 3 / 8", "#4f8b63"],
      ["1 / 4 / 2 / 8", "#d7943c"],
      ["1 / 1 / 5 / 2", "#2f6f4e"],
      ["2 / 2 / 5 / 3", "#8b5e34"]
    ]
  },
  {
    cols: "repeat(8, 1fr)",
    rows: "repeat(4, 30px)",
    bg: "linear-gradient(135deg, #eff6ff, #f7f5ef)",
    cells: [
      ["1 / 1 / 5 / 2", "#355f8f"],
      ["1 / 2 / 2 / 5", "#4f8b63"],
      ["2 / 3 / 3 / 6", "#d7943c"],
      ["3 / 4 / 4 / 7", "#8b5e34"],
      ["4 / 5 / 5 / 9", "#2f6f4e"],
      ["1 / 7 / 4 / 9", "#355f8f"]
    ]
  },
  {
    cols: "repeat(9, 1fr)",
    rows: "repeat(4, 28px)",
    bg: "linear-gradient(135deg, #eef4fb, #fff8ec)",
    cells: [
      ["1 / 1 / 5 / 3", "#8b5e34"],
      ["1 / 3 / 2 / 10", "#355f8f"],
      ["2 / 4 / 3 / 10", "#4f8b63"],
      ["3 / 5 / 4 / 10", "#d7943c"],
      ["4 / 6 / 5 / 10", "#2f6f4e"],
      ["2 / 3 / 5 / 4", "#355f8f"]
    ]
  },
  {
    cols: "repeat(8, 1fr)",
    rows: "repeat(5, 24px)",
    bg: "repeating-linear-gradient(0deg, rgba(53, 95, 143, 0.09) 0 1px, transparent 1px 24px), #f7fbff",
    cells: [
      ["1 / 1 / 2 / 9", "#355f8f"],
      ["2 / 1 / 3 / 3", "#2f6f4e"],
      ["2 / 3 / 4 / 5", "#8b5e34"],
      ["3 / 5 / 5 / 7", "#d7943c"],
      ["4 / 7 / 6 / 9", "#4f8b63"],
      ["5 / 1 / 6 / 7", "#355f8f"]
    ]
  },
  {
    cols: "repeat(7, 1fr)",
    rows: "repeat(4, 30px)",
    bg: "linear-gradient(135deg, #f1eee6, #eef4fb)",
    cells: [
      ["1 / 1 / 5 / 2", "#8b5e34"],
      ["1 / 2 / 2 / 5", "#355f8f"],
      ["1 / 5 / 3 / 8", "#4f8b63"],
      ["2 / 2 / 4 / 4", "#d7943c"],
      ["4 / 2 / 5 / 6", "#2f6f4e"],
      ["3 / 6 / 5 / 8", "#8b5e34"]
    ]
  },
  {
    cols: "repeat(6, 1fr)",
    rows: "repeat(5, 24px)",
    bg: "repeating-linear-gradient(90deg, rgba(139, 94, 52, 0.12) 0 1px, transparent 1px 31px), repeating-linear-gradient(0deg, rgba(139, 94, 52, 0.12) 0 1px, transparent 1px 31px), #fffaf0",
    cells: [
      ["1 / 1 / 3 / 3", "#d7943c"],
      ["1 / 3 / 2 / 7", "#2f6f4e"],
      ["2 / 3 / 4 / 5", "#8b5e34"],
      ["3 / 1 / 6 / 2", "#4f8b63"],
      ["4 / 2 / 6 / 5", "#d7943c"],
      ["4 / 5 / 6 / 7", "#355f8f"]
    ]
  },
  {
    cols: "repeat(8, 1fr)",
    rows: "repeat(4, 28px)",
    bg: "linear-gradient(135deg, #fffaf0, #eef3ec)",
    cells: [
      ["1 / 1 / 5 / 2", "#2f6f4e"],
      ["1 / 2 / 2 / 5", "#d7943c"],
      ["1 / 5 / 3 / 7", "#8b5e34"],
      ["1 / 7 / 5 / 9", "#355f8f"],
      ["2 / 2 / 5 / 4", "#4f8b63"],
      ["3 / 4 / 5 / 7", "#d7943c"]
    ]
  },
  {
    cols: "repeat(9, 1fr)",
    rows: "repeat(4, 28px)",
    bg: "repeating-linear-gradient(45deg, rgba(215, 148, 60, 0.12) 0 8px, transparent 8px 16px), #fff8ec",
    cells: [
      ["1 / 1 / 5 / 3", "#d7943c"],
      ["1 / 3 / 2 / 10", "#8b5e34"],
      ["2 / 3 / 4 / 5", "#2f6f4e"],
      ["2 / 5 / 5 / 7", "#355f8f"],
      ["3 / 7 / 5 / 10", "#4f8b63"],
      ["4 / 1 / 5 / 5", "#d7943c"]
    ]
  },
  {
    cols: "repeat(7, 1fr)",
    rows: "repeat(5, 24px)",
    bg: "linear-gradient(135deg, #eef3ec, #fffaf0)",
    cells: [
      ["1 / 1 / 2 / 8", "#355f8f"],
      ["2 / 1 / 4 / 3", "#2f6f4e"],
      ["2 / 3 / 5 / 5", "#d7943c"],
      ["2 / 5 / 4 / 8", "#8b5e34"],
      ["4 / 1 / 6 / 4", "#4f8b63"],
      ["4 / 4 / 6 / 8", "#d7943c"]
    ]
  },
  {
    cols: "repeat(8, 1fr)",
    rows: "repeat(4, 28px)",
    bg: "repeating-linear-gradient(90deg, rgba(47, 111, 78, 0.1) 0 1px, transparent 1px 24px), #fffaf0",
    cells: [
      ["1 / 1 / 2 / 9", "#2f6f4e"],
      ["2 / 1 / 3 / 4", "#d7943c"],
      ["2 / 4 / 5 / 5", "#8b5e34"],
      ["2 / 5 / 4 / 9", "#355f8f"],
      ["3 / 1 / 5 / 3", "#4f8b63"],
      ["4 / 5 / 5 / 9", "#d7943c"]
    ]
  }
];

articles.push(
  {
    slug: "plywood-cut-list-optimizer-for-cabinets",
    category: "CutList",
    title: "Plywood Cut List Optimizer For Cabinets: From Box Parts To Sheet Layout",
    description: "A cabinet-focused guide to using a plywood cut list optimizer for sides, shelves, backs, stretchers, toe kicks, and finished panels before buying sheet goods.",
    kicker: "Cabinet optimizer",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Cabinet Parts Need More Than Area Math", "A cabinet project may look simple in square feet, but the real layout depends on side panels, fixed shelves, adjustable shelves, backs, nailers, stretchers, toe kicks, and fillers. A plywood cut list optimizer helps prove that those rectangles fit on physical sheets instead of only adding up on paper."],
      ["Group Parts By Material And Face Quality", "Finished ends, prefinished interiors, utility backs, and hidden stretchers should not be mixed blindly. Sort the cut list by material, thickness, face quality, and grain direction before optimizing. That keeps visible panels from being sacrificed for a small yield gain."],
      ["Enter Quantities Instead Of Repeating Rows", "Repeated cabinet parts are where mistakes multiply. Enter one clean part with a quantity, then let the optimizer expand the list. This makes duplicate shelves and mirrored sides easier to audit before the layout is trusted."],
      ["Review Sheet Count Before Waste Percent", "Waste percentage is useful, but cabinet makers buy full sheets. A layout that drops the job from four sheets to three is a stronger result than a layout that improves yield by a few points while requiring the same purchase."],
      ["Use The Layout As A Shop Checklist", "After optimization, review cut order, narrow strips, and label names. A good cabinet layout should help the person at the saw identify parts quickly and keep repeated panels from being mixed."]
    ],
    checklist: ["Separate finished and hidden material groups.", "Use quantities for repeated shelves and sides.", "Prioritize sheet count before waste percentage.", "Review grain direction before cutting.", "Label parts directly from the optimized layout."]
  },
  {
    slug: "how-many-plywood-sheets-for-cabinets",
    category: "CutList",
    title: "How Many Plywood Sheets Do I Need For Cabinets?",
    description: "A practical method for estimating plywood sheet count for cabinet boxes, shelves, drawer parts, backs, fillers, and waste before the first cut.",
    kicker: "Sheet count",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Start With A Complete Cabinet Part List", "The sheet count estimate is only as good as the part list. Include sides, bottoms, tops, fixed shelves, adjustable shelves, backs, nailers, stretchers, toe kicks, fillers, drawer box parts, and any test pieces the job requires."],
      ["Use Area As The Lower Bound", "A 4 x 8 sheet contains 32 square feet before kerf, trimming, defects, and layout constraints. Add the area of all parts to estimate the theoretical minimum, but do not stop there. Rectangles still have to fit together on real sheets."],
      ["Add Kerf And Rotation Rules", "Saw kerf consumes material between cuts, and visible grain may prevent rotation. Those two details can turn an area-feasible cabinet project into an extra-sheet project."],
      ["Optimize To Confirm The Purchase", "Run the part list through a plywood layout tool before buying. The output should show required sheet count, yield, and offcuts. If the result is close to the edge, compare a small cabinet depth change or split a material group."],
      ["Keep A Waste Buffer For Real Shops", "Even optimized jobs need room for damaged corners, miscuts, and future repairs. The goal is not to buy zero extra material; it is to avoid buying a full sheet because the plan was never tested."]
    ],
    checklist: ["List every cabinet part, including hidden pieces.", "Use 32 square feet per 4 x 8 sheet as only a starting point.", "Include kerf and grain constraints.", "Optimize before buying.", "Keep a realistic shop buffer."]
  },
  {
    slug: "plywood-cutting-calculator-cost-savings",
    category: "CutList",
    title: "Plywood Cutting Calculator Cost Savings: How To Measure Dollars Saved",
    description: "How to turn plywood layout results into cost savings by comparing sheet count, waste value, reusable offcuts, and revision time.",
    kicker: "Cost savings",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Savings Start With The Sheet Price", "A plywood cutting calculator needs a material price to make savings visible. Enter the real sheet cost for birch plywood, MDF, melamine, or cabinet-grade stock so the layout can translate waste and sheet count into dollars."],
      ["The Clearest Saving Is One Less Sheet", "If optimization moves a project from three sheets to two, the savings are easy: one sheet price, plus less handling and storage. This is the strongest ROI signal because it changes the purchase order."],
      ["Waste Value Still Matters", "When sheet count does not change, compare the optimized waste value against a manual layout benchmark. A cleaner layout may leave larger reusable offcuts, lower scrap value, or reduce the chance of needing emergency replacement material."],
      ["Revision Time Is Also A Cost", "Manual layout changes take time. When a calculator lets you test rotation, sheet size, part count, or cabinet depth in seconds, the saved planning time becomes part of the project economics."],
      ["Use A Consistent Baseline", "Do not compare an optimized layout to a vague memory. Save the manual sheet count, expected waste, and material cost, then compare the optimized result against that baseline."]
    ],
    checklist: ["Enter real price per sheet.", "Track sheets before and after optimization.", "Compare waste value, not only waste percent.", "Count reusable offcuts separately from scrap.", "Save the baseline layout for fair comparison."]
  },
  {
    slug: "cut-list-app-for-cabinet-makers",
    category: "CutList",
    title: "Cut List App For Cabinet Makers: What Features Actually Matter?",
    description: "A feature guide for cabinet makers choosing a cut list app for plywood layouts, saved jobs, kerf, PDF export, and shop-ready part labels.",
    kicker: "App features",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Cabinet Makers Need Saved Jobs", "A cabinet job changes after field measurements, client revisions, hardware choices, and finish decisions. A useful cut list app should save projects so the layout can be reopened instead of rebuilt from memory."],
      ["Kerf And Rotation Must Be Explicit", "Kerf affects fit, and rotation affects grain. The app should let the maker set blade width and control whether parts may rotate. Hidden shelves and visible sides should not follow the same rule automatically."],
      ["Visual Layout Beats A Plain Table", "A table of parts is useful, but it does not show blocked spaces, narrow strips, or offcut quality. Cabinet makers need a sheet preview that makes mistakes visible before stock reaches the saw."],
      ["Export Keeps The Shop Moving", "PDF export, image export, or print support turns the layout into a shop document. The best workflow lets the maker carry the plan to the saw without retyping or screenshotting every detail."],
      ["Offline Privacy Is A Practical Feature", "Many cabinet projects include client dimensions, addresses, and pricing. An offline app keeps sensitive project details on the device and avoids depending on a signal in the shop."]
    ],
    checklist: ["Require saved projects.", "Set kerf per blade.", "Control rotation by material group.", "Review visual sheet layouts.", "Export or print the cut plan."]
  },
  {
    slug: "track-saw-plywood-cut-plan",
    category: "CutList",
    title: "Track Saw Plywood Cut Plan: Optimize Sheets Before Breaking Them Down",
    description: "How to plan plywood cuts for a track saw workflow, including first rips, crosscuts, support, labeling, and offcut decisions.",
    kicker: "Track saw workflow",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["A Track Saw Needs A Breakdown Strategy", "Track saw cutting often starts by reducing a full sheet into safer, smaller panels. The optimized layout should support that first breakdown instead of only chasing the tightest nesting pattern."],
      ["Keep Large Stabilizing Cuts Early", "Long rips and full-width crosscuts are easier when the sheet still has mass and support. Avoid layouts that require fragile narrow strips at the start unless the material is well supported."],
      ["Plan Kerf And Rail Clearance", "A track saw removes kerf and needs room for the rail, clamps, or anti-slip strips. Tight digital layouts should be reviewed for real handling space around the cut line."],
      ["Label Parts As Soon As They Separate", "Cabinet sides, shelves, and backs can look identical during breakdown. Label each piece immediately with the cut number or part name from the layout."],
      ["Use Offcuts Deliberately", "Track saw offcuts are often clean and rectangular. Mark reusable pieces by material and size so they can feed jigs, shelves, or drawer parts later."]
    ],
    checklist: ["Review the first breakdown cuts.", "Avoid fragile strips early.", "Include kerf and rail handling space.", "Label parts immediately.", "Save rectangular offcuts with dimensions."]
  },
  {
    slug: "mdf-cut-list-optimizer",
    category: "CutList",
    title: "MDF Cut List Optimizer: Plan Heavy Sheet Goods With Less Waste",
    description: "A practical guide to optimizing MDF sheets for shelves, painted cabinets, built-ins, templates, and shop fixtures.",
    kicker: "MDF layout",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["MDF Changes The Handling Problem", "MDF is dense, heavy, and unforgiving at corners. A low-waste layout is not enough if it creates awkward pieces that are hard to move safely. Optimization should account for the person lifting and supporting the sheet."],
      ["Painted Projects Can Allow Rotation", "Unlike visible plywood grain, painted MDF often allows more rotation freedom. Use that flexibility to improve yield, but still keep repeated shelves and doors aligned for easier batching."],
      ["Dust And Edge Quality Matter", "MDF creates fine dust and fragile edges. Plan cuts so parts can be supported cleanly, and avoid unnecessary tiny strips that increase sanding and cleanup."],
      ["Use The Optimizer Before Buying", "MDF is usually cheaper than premium plywood, but waste still adds weight, handling time, and disposal work. A cut list optimizer helps compare shelf spacing, cabinet depth, and sheet count before purchase."],
      ["Separate Templates From Final Parts", "Shop templates and painted finished parts may use the same stock but different tolerances. Label them clearly so the layout does not treat every rectangle as equal."]
    ],
    checklist: ["Plan for heavy sheet handling.", "Allow rotation where finish permits.", "Avoid tiny MDF strips.", "Compare sheet count before buying.", "Separate templates from final parts."]
  },
  {
    slug: "melamine-cutting-layout-chipout",
    category: "CutList",
    title: "Melamine Cutting Layout: Reduce Waste, Chipout, And Rework",
    description: "How to plan melamine sheet cuts with face protection, edge quality, kerf, rotation, and clean part labeling.",
    kicker: "Melamine planning",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Melamine Waste Is Often Rework", "Melamine can chip at the face, blow out at exits, or get damaged during handling. A layout that saves a little area but increases risky cuts may cost more in replacement parts."],
      ["Choose Cut Direction Carefully", "Face orientation, blade quality, scoring cuts, and support all affect edge quality. Mark finished edges and visible faces before optimizing so the plan reflects real priorities."],
      ["Batch Similar Rips", "Repeated shelves and cabinet parts are easier when similar widths are grouped. Batching can reduce fence changes and help keep edge quality consistent across the run."],
      ["Keep Labels Off Finished Faces", "A shop-ready plan should label parts without damaging the visible surface. Use removable tape, back-side marks, or a label location rule."],
      ["Compare Replacement Risk To Yield", "For melamine, the cheapest layout may not be the best layout. Leave enough handling room to prevent corner damage and recuts."]
    ],
    checklist: ["Mark visible faces and finished edges.", "Batch repeated widths.", "Use proper blade and support.", "Label without damaging faces.", "Reject layouts that create high rework risk."]
  },
  {
    slug: "garage-cabinet-plywood-cut-list",
    category: "CutList",
    title: "Garage Cabinet Plywood Cut List: Plan Storage Cabinets Without Overbuying",
    description: "A DIY guide to building garage cabinets with a plywood cut list, optimized sheet layout, and realistic offcut strategy.",
    kicker: "Garage cabinets",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Measure The Storage First", "Garage cabinets should start with bins, tools, chargers, and bulky items, not a random cabinet depth. A useful cut list reflects what the storage must hold."],
      ["Use Utility Parts Where They Belong", "Garage cabinets often mix visible doors with hidden structural panels. Use better plywood where it shows and utility material where it does not."],
      ["Optimize Repeated Boxes", "Multiple cabinet boxes create repeated sides, bottoms, tops, shelves, and backs. Enter quantities carefully so the layout can batch same-size parts."],
      ["Leave Useful Offcuts For Cleats", "Garage projects often need cleats, blocks, spacers, and tool holders. Offcuts are not automatically waste if they are large enough and labeled."],
      ["Print Or Save The Cut Plan", "A garage build moves faster when the cut sequence is visible. Use a PDF or image export so the saw station has the same plan as the estimator."]
    ],
    checklist: ["Measure bins and tools first.", "Separate visible and utility stock.", "Enter repeated box parts as quantities.", "Save cleat-sized offcuts.", "Use a printed or saved cut plan."]
  },
  {
    slug: "closet-shelving-cut-list-planner",
    category: "CutList",
    title: "Closet Shelving Cut List Planner: Sheets, Shelves, Dividers, And Waste",
    description: "How to plan a closet shelving project with accurate parts, sheet count, adjustable shelves, vertical dividers, and clean cut layouts.",
    kicker: "Closet shelving",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Closet Openings Are Rarely Perfect", "Measure width, height, depth, out-of-square corners, baseboards, and door trim. A closet shelving cut list should reflect the real opening, not the nominal wall size."],
      ["Separate Fixed And Adjustable Shelves", "Fixed shelves may be structural while adjustable shelves can repeat. Label them differently so quantity changes do not affect the cabinet structure by accident."],
      ["Account For Edge Treatment", "Edge banding, face frames, nosing, and finished fronts can change final dimensions. Include those choices before optimizing the sheet layout."],
      ["Use A Layout To Test Shelf Depth", "A half-inch change in shelf depth can affect sheet count. Run alternatives before buying material, especially when the design is close to a sheet boundary."],
      ["Keep Offcuts For Cleats And Spacers", "Closet projects need cleats, scribes, spacers, and blocking. Save rectangular offcuts that match those support tasks."]
    ],
    checklist: ["Measure the real closet opening.", "Label fixed and adjustable shelves separately.", "Include edge treatment decisions.", "Test shelf depth before buying.", "Reserve useful offcuts for supports."]
  },
  {
    slug: "drawer-box-plywood-cut-list",
    category: "CutList",
    title: "Drawer Box Plywood Cut List: Optimize Sides, Fronts, Backs, And Bottoms",
    description: "A drawer box planning guide for repeated plywood parts, bottom panels, slide clearances, grain rules, and optimized sheet layouts.",
    kicker: "Drawer boxes",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Drawer Boxes Multiply Small Errors", "One drawer mistake is annoying; twelve drawer mistakes are expensive. A drawer box cut list needs exact quantities, clear part roles, and dimensions tied to the slide system."],
      ["Start With Hardware Clearances", "Side-mount, undermount, and specialty slides all require different clearances. Confirm the finished drawer width before turning parts into a sheet layout."],
      ["Group Repeated Sides And Backs", "Drawer sides, fronts, backs, and bottoms repeat across a cabinet run. Use quantities and labels so the optimizer can batch parts without losing part identity."],
      ["Do Not Forget Bottom Panels", "Bottoms may use thinner plywood, captured grooves, or different material. Put them in the correct material group instead of mixing them with side stock."],
      ["Use Labels To Prevent Assembly Mixups", "Drawer parts are similar. A cut plan with numbered parts helps the builder stack, label, and assemble sets without guessing."]
    ],
    checklist: ["Confirm slide clearance first.", "Separate bottom material if needed.", "Use quantities for repeated sides.", "Label drawer sets clearly.", "Verify one sample drawer before batch cutting."]
  },
  {
    slug: "cabinet-door-panel-layout-grain",
    category: "CutList",
    title: "Cabinet Door Panel Layout: Grain Direction, Pairs, And Sheet Yield",
    description: "How to plan cabinet door and panel layouts when grain direction, paired fronts, sheet yield, and visible faces all matter.",
    kicker: "Door panels",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Visible Panels Need A Different Rule", "Door fronts, drawer fronts, and finished side panels are judged by appearance as much as fit. A layout that rotates every piece may improve yield but ruin the visual flow."],
      ["Pair Doors Before Optimizing", "Bookmatched or visually paired doors should be planned together. Treat them as a design group, not separate anonymous rectangles."],
      ["Lock Grain Where It Matters", "Disable rotation for visible grain parts and allow rotation for hidden backs or utility shelves. Mixed rules usually produce a better real-world layout than one global setting."],
      ["Plan Around Defects And Figure", "Plywood veneer varies. Mark defects, attractive figure, and face orientation before final cutting so the optimizer does not become the only decision maker."],
      ["Compare Yield Against Appearance", "A slightly lower yield can be correct if it preserves grain continuity across doors and drawer fronts. The goal is the best finished project, not the highest number."]
    ],
    checklist: ["Group paired doors.", "Lock grain on visible faces.", "Allow rotation only on hidden parts.", "Mark defects before cutting.", "Choose appearance over tiny yield gains."]
  },
  {
    slug: "sheet-goods-estimator-before-home-center",
    category: "CutList",
    title: "Sheet Goods Estimator Before The Home Center: Buy Fewer Wrong Panels",
    description: "A pre-shopping workflow for estimating plywood, MDF, melamine, and project panels before making a home center material run.",
    kicker: "Before buying",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Estimate Before You Stand In The Aisle", "Material choices get worse when the cart is already loaded. Build a cut list at home, optimize the layout, and arrive with sheet count, thickness, and material notes already decided."],
      ["Match Sheet Size To The Vehicle", "A perfect 4 x 8 plan is not useful if the sheet cannot be transported safely. Compare full-size sheets, project panels, and store cutting options before purchase."],
      ["Include The Parts People Forget", "Backs, cleats, spacers, stretchers, test pieces, templates, and shelves often get added after the shopping list is made. Include them in the estimator so the first trip is realistic."],
      ["Price The Actual Material", "Birch plywood, MDF, melamine, and sanded plywood have different costs. Use the correct price per sheet when comparing layout options."],
      ["Keep The Optimized Plan On Your Phone", "A saved layout helps at the store when a panel size is unavailable. You can adjust stock assumptions instead of guessing from memory."]
    ],
    checklist: ["Optimize before shopping.", "Check transport constraints.", "Add hidden support parts.", "Use real price per sheet.", "Keep the plan available at the store."]
  },
  {
    slug: "plywood-offcut-management-system",
    category: "CutList",
    title: "Plywood Offcut Management System: Turn Scraps Into Future Savings",
    description: "A small-shop system for labeling, storing, and reusing plywood offcuts created by optimized sheet layouts.",
    kicker: "Offcut system",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Offcuts Need Rules", "Without rules, offcuts become clutter. Decide the minimum size worth saving by material type, thickness, and common project needs."],
      ["Label Material And Dimensions", "Every saved piece should show material, thickness, length, width, and date. A useful offcut is searchable without pulling every panel from the rack."],
      ["Store By Thickness First", "Thickness mistakes are more costly than small size differences. Group offcuts by thickness and material, then sort by approximate size."],
      ["Feed Offcuts Back Into Planning", "Before buying a new sheet, check whether a saved offcut can cover shelves, drawer parts, jigs, cleats, or templates. The savings appear only when the offcut is used."],
      ["Review The Pile Monthly", "Offcuts that never get used still occupy space. Review and discard pieces below the shop threshold so the system stays honest."]
    ],
    checklist: ["Define minimum save size.", "Label every offcut.", "Sort by thickness and material.", "Check offcuts before buying.", "Clean out unusable scraps regularly."]
  },
  {
    slug: "plywood-layout-mistakes-beginners",
    category: "CutList",
    title: "Plywood Layout Mistakes Beginners Make Before The First Cut",
    description: "Common beginner plywood layout mistakes involving kerf, grain, repeated parts, offcuts, and sheet count, with fixes before cutting.",
    kicker: "Beginner mistakes",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Trusting Area Instead Of Fit", "Beginners often add part areas and assume the project fits. Rectangles must fit on the sheet with real dimensions, not only total square inches."],
      ["Ignoring Kerf", "Saw blades remove material. If kerf is ignored, the last part in a tight layout may be short or may not fit at all."],
      ["Rotating Visible Grain By Accident", "Rotation is helpful for hidden parts, but visible plywood faces may look wrong when rotated. Decide which parts can rotate before optimizing."],
      ["Forgetting Repeated Small Parts", "Stretchers, cleats, supports, backs, and test pieces are easy to forget. Add them before buying material."],
      ["Saving Useless Offcuts", "Tiny scraps feel valuable in the moment but often become clutter. Save offcuts only when they have a realistic future use."]
    ],
    checklist: ["Check physical fit, not just area.", "Enter saw kerf.", "Lock grain on visible parts.", "Add hidden supports and test pieces.", "Save only useful offcuts."]
  },
  {
    slug: "one-sheet-plywood-project-planner",
    category: "CutList",
    title: "One-Sheet Plywood Project Planner: Prove It Fits Before You Buy",
    description: "How to plan one-sheet plywood projects with realistic parts, kerf, useful offcuts, and a visual layout before purchasing material.",
    kicker: "One-sheet planner",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["One-Sheet Projects Need Discipline", "A project is not one-sheet just because the total area is under 32 square feet. The parts must fit around each other after kerf, grain direction, and trimming are considered."],
      ["Start With The Largest Parts", "Large sides, tops, and backs usually decide whether the project is possible. Enter them first, then add shelves, rails, cleats, and smaller details."],
      ["Use Dimensions That Can Actually Be Cut", "Leave room for the saw path and safe handling. A plan that technically fits but creates fragile strips may not be a good one-sheet project."],
      ["Change The Design Before Buying", "If the layout barely fails, adjust depth, shelf count, back construction, or material thickness before purchasing. Small design changes can preserve the one-sheet goal."],
      ["Keep The Final Layout As The Build Plan", "Once the project fits, use the visual layout as the cutting reference. Label parts as they come off the sheet so the project stays organized."]
    ],
    checklist: ["Test physical fit before buying.", "Place large parts first.", "Include kerf and handling room.", "Adjust design if the layout barely fails.", "Use the final layout at the saw."]
  },
  {
    slug: "plywood-shelf-cut-list-calculator",
    category: "CutList",
    title: "Plywood Shelf Cut List Calculator: Plan Shelves, Supports, And Sheet Waste",
    description: "A shelf-building guide for calculating plywood parts, repeated shelf quantities, dividers, cleats, supports, and optimized sheet layouts.",
    kicker: "Shelf calculator",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Shelf Projects Are Repetition Problems", "A simple shelf wall may contain many identical shelves, dividers, side panels, backs, and cleats. A calculator helps turn those repeated parts into a clear sheet plan."],
      ["Measure The Load And Span", "Shelf length and depth should reflect what the shelf will hold. Heavy storage, books, tools, and pantry goods may need different support spacing or material thickness."],
      ["Enter Supports As Real Parts", "Cleats, stretchers, nosing, and dividers consume material. If they are not in the cut list, the sheet count is optimistic."],
      ["Compare Shelf Depth Options", "Changing depth by an inch can change how shelves nest on a sheet. Test alternatives before locking the design."],
      ["Use Offcuts For Blocking", "Shelf projects often need small blocks and spacers. Save rectangular offcuts that match those support tasks."]
    ],
    checklist: ["Use quantities for repeated shelves.", "Check load and span.", "Add cleats and supports.", "Compare depth options.", "Reserve useful offcuts."]
  },
  {
    slug: "cut-list-pdf-for-workshop",
    category: "CutList",
    title: "Cut List PDF For The Workshop: What To Include Before Printing",
    description: "A shop-ready checklist for cut list PDFs, including sheet layouts, part labels, dimensions, kerf, material, and cut sequence.",
    kicker: "PDF cut plan",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["A PDF Should Be More Than A Screenshot", "A useful cut list PDF should include sheet layout, part list, dimensions, quantities, material, kerf, and a cut sequence. The goal is to remove guessing at the saw."],
      ["Make Labels Match The Parts", "The label on the printed plan should match the label on the physical part. Short clear names reduce mixups when repeated shelves and sides stack up."],
      ["Include Material And Thickness", "If a shop cuts plywood, MDF, and melamine in the same day, the PDF must show material and thickness clearly. A correct layout on the wrong stock is still wrong."],
      ["Show Kerf Assumptions", "The saw blade used for the job should match the kerf in the plan. Include the kerf value so the shop can verify the setup before cutting."],
      ["Keep The PDF With The Job Record", "After the build, the cut list PDF becomes useful documentation for repairs, repeat builds, or estimating similar projects."]
    ],
    checklist: ["Include sheet layout and part list.", "Use clear part labels.", "Show material and thickness.", "Print the kerf setting.", "Save the PDF with the job record."]
  },
  {
    slug: "offline-cut-list-app-privacy",
    category: "CutList",
    title: "Offline Cut List App Privacy: Why Local Project Data Matters",
    description: "Why an offline cut list app can protect project dimensions, client notes, pricing assumptions, and shop records while still improving layout speed.",
    kicker: "Offline privacy",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Cut Lists Can Contain Sensitive Details", "A cut list may include client dimensions, room layouts, project names, material prices, and job notes. That information is not always something a builder wants in a cloud account."],
      ["Offline Planning Keeps Work Moving", "Shops, garages, job sites, and lumber areas do not always have reliable internet. An offline cut list app keeps layout review available where the work happens."],
      ["Local Data Reduces Account Friction", "No-login planning is faster for quick projects and safer for users who do not want another account. The project can stay on the device until the user chooses to export it."],
      ["Exports Should Be User-Controlled", "PDF, image, and print export are useful because they happen intentionally. The user decides when a plan leaves the device."],
      ["Privacy Should Not Remove Core Features", "An offline app can still support saved projects, sheet layouts, kerf, rotation, cost estimates, and shop-ready outputs. Privacy is a workflow choice, not a downgrade."]
    ],
    checklist: ["Treat project dimensions as private data.", "Use offline tools at the shop.", "Avoid account friction for quick jobs.", "Export only when needed.", "Keep core layout features local."]
  },
  {
    slug: "plywood-waste-calculator-vs-optimizer",
    category: "CutList",
    title: "Plywood Waste Calculator vs Optimizer: Which One Do You Need?",
    description: "A comparison of plywood waste calculators and sheet optimizers for estimating scrap, sheet count, cost, and physical layout fit.",
    kicker: "Calculator vs optimizer",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["A Waste Calculator Measures A Result", "A plywood waste calculator compares used area against purchased area. It is useful for estimating scrap value, material efficiency, and cost after the stock quantity is known."],
      ["An Optimizer Changes The Result", "A sheet optimizer tries to place parts on sheets and reduce the number of panels or waste. It answers a different question: how should the parts be arranged before cutting?"],
      ["Use Waste Calculators For Baselines", "If you already know the sheet count, use a waste calculator to understand scrap cost. This is helpful for benchmarking project types or comparing estimates."],
      ["Use Optimizers Before Buying", "If you do not know whether the project needs two sheets or three, use an optimizer first. It tests physical fit, kerf, rotation, and sheet boundaries."],
      ["The Best Workflow Uses Both", "Optimize the layout, then calculate waste value and savings. That gives both the physical plan and the business result."]
    ],
    checklist: ["Use waste calculators for known stock quantities.", "Use optimizers before buying sheets.", "Compare sheet count first.", "Calculate waste value after layout.", "Save the optimized plan as the baseline."]
  },
  {
    slug: "optimize-4x8-plywood-cuts-for-built-ins",
    category: "CutList",
    title: "Optimize 4x8 Plywood Cuts For Built-Ins: Shelves, Sides, Backs, And Fillers",
    description: "How to optimize 4x8 plywood cuts for built-in cabinets, bookcases, mudrooms, closets, and wall storage projects.",
    kicker: "Built-ins",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Built-Ins Have Site-Specific Parts", "Built-ins need scribes, fillers, backs, shelves, vertical dividers, face-frame parts, and sometimes odd-depth panels. Measure the site before assuming standard cabinet dimensions."],
      ["A 4x8 Sheet Rewards Repeated Depths", "When shelf depths and cabinet sides share dimensions, a 4x8 layout often becomes cleaner. Random depth changes create awkward offcuts and extra cuts."],
      ["Plan Fillers And Scribes Early", "Fillers are easy to treat as afterthoughts, but they consume material and may need grain or face quality. Include them in the optimized layout."],
      ["Separate Paint-Grade And Stain-Grade Parts", "Paint-grade built-ins can allow more rotation, while stain-grade visible faces need grain planning. Splitting material groups prevents the optimizer from making the wrong visual tradeoff."],
      ["Use The Layout To Adjust The Design", "If the layout creates poor yield, compare small changes in shelf depth, divider count, or back construction. Built-ins often have enough design flexibility to save a sheet."]
    ],
    checklist: ["Measure the site before planning.", "Keep repeated depths consistent.", "Include fillers and scribes.", "Separate paint-grade and stain-grade stock.", "Adjust design when the layout is inefficient."]
  },
  {
    slug: "snaplabel-ai-photo-label-maker-guide",
    category: "Labelary",
    title: "AI Photo Label Maker Guide: Turn Pictures Into Printable Labels With Labelary",
    description: "How to use an AI photo label maker to recognize items, create clean text labels, and print organized labels from iPhone photos.",
    kicker: "AI labels",
    readTime: "8 min",
    accent: "tile",
    sections: [
      ["A Label Starts With A Clear Photo", "The fastest labeling workflow begins with a photo that shows the item, container, or product clearly. Labelary is designed to recognize photo content and suggest label text, so lighting, framing, and contrast still matter."],
      ["Let Recognition Draft The First Label", "AI recognition is useful because it removes the blank page. Instead of typing every label from scratch, start with the suggested name, then edit it into the wording your shelf, bin, folder, or product actually needs."],
      ["Keep Labels Short Enough To Print", "A good printed label is readable at a glance. Use short names, category words, dates, or item counts rather than long sentences. The label should help you identify the object quickly, not become a paragraph."],
      ["Use One Style Per System", "Storage boxes, pantry shelves, office files, and inventory bins work best when labels follow the same naming pattern. Choose a simple style and repeat it so the set looks intentional."],
      ["Review Before Printing", "AI suggestions still need human review. Check spelling, quantities, product names, and category terms before printing so the physical label is correct the first time."]
    ],
    checklist: ["Photograph the item clearly.", "Use AI recognition as the first draft.", "Shorten text for print readability.", "Keep one naming style per label system.", "Proofread before printing."]
  },
  {
    slug: "snaplabel-home-organization-labels",
    category: "Labelary",
    title: "Home Organization Labels From Photos: Storage Boxes, Shelves, And Pantry Items",
    description: "A practical home organization workflow for turning photos of bins, shelves, pantry items, and household supplies into printable labels.",
    kicker: "Home labels",
    readTime: "8 min",
    accent: "tile",
    sections: [
      ["Label The Container, Not The Clutter", "Before making labels, decide what each box, shelf, drawer, or pantry zone is supposed to hold. A label maker is most useful after the category is clear."],
      ["Photograph Representative Items", "Take a photo of the contents or the container front. Labelary can help turn that image into label text, which is faster than typing every household category by hand."],
      ["Use Plain Category Names", "Home labels should be simple: batteries, holiday lights, pasta, cleaning cloths, kids art, guest towels. Plain words are easier for everyone in the house to follow."],
      ["Batch Similar Areas Together", "Do one cabinet, closet, drawer bank, or shelf unit at a time. Batch work creates a consistent style and reduces the chance that half the system is labeled differently."],
      ["Update Labels When The System Changes", "Organization is not finished forever. When a bin changes purpose, make a new label immediately so the system stays trustworthy."]
    ],
    checklist: ["Define the storage category first.", "Take clear photos of containers or contents.", "Use simple household wording.", "Batch one area at a time.", "Replace labels when storage changes."]
  },
  {
    slug: "snaplabel-small-business-product-labels",
    category: "Labelary",
    title: "Photo Label App For Small Business: Product Tags, Bins, And Print-Ready Labels",
    description: "How small businesses can use a photo label app for product tags, stock bins, sample kits, shelves, and print-ready organization labels.",
    kicker: "Business labels",
    readTime: "8 min",
    accent: "tile",
    sections: [
      ["Small Teams Need Fast Labeling", "Retail shelves, market bins, product samples, office supplies, and back-room inventory all become harder to manage when labels are inconsistent. A photo label app keeps the work close to the object."],
      ["Capture The Item Where It Lives", "Take the photo at the shelf, bin, or packing table. Labelary can suggest label text from the image, then you can edit it into the name customers or staff should see."],
      ["Separate Public And Internal Labels", "A customer-facing product tag may need a polished name, while an internal bin label may need SKU, size, color, or reorder note. Do not force one label format to do both jobs."],
      ["Use Batches For Repeated Products", "If you sell variants, group similar items and create labels in one session. Consistent labels help staff restock, pack orders, and find samples without asking."],
      ["Print Only After A Quick Audit", "Before printing, review names, spelling, product variants, and quantities. A five-minute audit prevents a stack of labels from becoming scrap."]
    ],
    checklist: ["Label products where the work happens.", "Edit AI suggestions into business terms.", "Separate customer-facing and internal labels.", "Batch repeated product variants.", "Audit text before printing."]
  },
  {
    slug: "snaplabel-batch-labels-for-inventory",
    category: "Labelary",
    title: "Batch Labels From Photos: A Faster Workflow For Inventory And Storage",
    description: "A batch labeling workflow for inventory rooms, supply closets, product bins, storage boxes, and photo-based label creation.",
    kicker: "Batch labels",
    readTime: "7 min",
    accent: "tile",
    sections: [
      ["Batching Reduces Context Switching", "Making one label at a time feels easy until a storage room has fifty bins. Batch work lets you photograph, review, edit, and print in a cleaner rhythm."],
      ["Shoot In A Consistent Order", "Move left to right or top to bottom through the storage area. The photo sequence becomes a temporary checklist, making it easier to know which bins already have labels."],
      ["Normalize Names Before Printing", "Inventory labels should use the same structure: category, size, variant, or location. Labelary helps create drafts quickly, but consistency comes from reviewing the batch as a set."],
      ["Keep A Short Exception List", "Some labels need extra details, such as fragile, reorder, seasonal, sample, or returns. Add those only where they change behavior."],
      ["Print In Sets That Match The Area", "Print labels for one shelf, aisle, cabinet, or product group at a time. Smaller print batches are easier to install correctly."]
    ],
    checklist: ["Photograph the area in order.", "Review labels as a set.", "Normalize naming patterns.", "Add exceptions only when useful.", "Print labels by storage zone."]
  },
  {
    slug: "snaplabel-printable-label-workflow",
    category: "Labelary",
    title: "Printable Label Workflow: From Camera Roll To Clean Labels In Minutes",
    description: "A simple workflow for creating printable labels from camera roll photos, AI suggestions, edited text, and final print review.",
    kicker: "Print workflow",
    readTime: "7 min",
    accent: "tile",
    sections: [
      ["Start From The Camera Or Album", "A practical label workflow should not require a desktop setup. Labelary supports taking or choosing a photo, so labels can begin from the object in front of you or from images already in your album."],
      ["Treat AI Text As A Draft", "Recognition can identify what is in the picture and suggest clear wording. The final label should still be edited for your naming convention, language, and print size."],
      ["Design For The Printer You Have", "A label that looks good on screen may be too long once printed. Keep text short, avoid unnecessary punctuation, and test one sample before printing a full batch."],
      ["Use Categories For Faster Searching", "If you are labeling household items, office supplies, inventory, or product samples, categories help keep the work organized and easier to repeat later."],
      ["Archive The Workflow, Not Every Mistake", "Once labels are printed and installed, keep the useful naming pattern. Do not preserve rejected drafts unless they help future batches."]
    ],
    checklist: ["Choose a photo from camera or album.", "Edit AI text into final wording.", "Test one print first.", "Group labels by category.", "Keep the naming pattern for future batches."]
  },
  {
    slug: "private-meeting-transcriber-offline-guide",
    category: "Private Meeting",
    title: "Offline Meeting Transcriber Guide: Private Speech To Text Without Uploads",
    description: "How an offline meeting transcriber can turn conversations into searchable notes while keeping audio and transcripts on device.",
    kicker: "Offline meetings",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Private Meetings Need Private Tools", "Meeting audio can contain strategy, client details, finances, hiring decisions, or product plans. An offline transcriber like Private Meeting Transcriber is designed for speech-to-text without sending recordings to a server."],
      ["Record With The Transcript In Mind", "Place the iPhone close enough to the speakers, reduce background noise, and start a new recording for each meeting. Better audio produces better text."],
      ["Use Speaker Labels For Review", "Speaker labeling helps make the transcript useful after the meeting. Rename speakers when needed so the notes show who said what instead of anonymous blocks of text."],
      ["Turn Transcript Text Into Actions", "After the meeting, scan for decisions, owners, deadlines, objections, and follow-up questions. The transcript is the source; the action list is the deliverable."],
      ["Export Only What You Need", "Private workflows work best when sharing is intentional. Export a summary, full transcript, or selected notes only when the recipient actually needs them."]
    ],
    checklist: ["Use on-device transcription for sensitive meetings.", "Record each meeting as its own session.", "Rename speakers during review.", "Extract decisions and action items.", "Share only the needed transcript content."]
  },
  {
    slug: "priviscribe-speaker-labeling-meeting-notes",
    category: "Private Meeting",
    title: "Speaker Labeling For Meeting Notes: Who Said What Without Cloud Uploads",
    description: "A speaker labeling workflow for meeting notes, interviews, lectures, and private transcripts created on device with Priviscribe.",
    kicker: "Speaker labels",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Speaker Labels Add Accountability", "A transcript is easier to trust when it separates voices. Speaker labels help reviewers understand decisions, questions, objections, and commitments in context."],
      ["Name Speakers After The First Pass", "During live recording, speed matters. After transcription, rename speakers into real names or roles so the transcript becomes readable for future review."],
      ["Use Roles When Names Are Sensitive", "Some notes should identify roles rather than personal names, such as Client, Vendor, Manager, Student, or Interviewer. This keeps context while reducing unnecessary exposure."],
      ["Correct Important Attribution", "No transcript system should be treated as perfect. Review speaker turns around decisions, quotes, and commitments before sharing or acting on them."],
      ["Keep The Workflow On Device", "Priviscribe is designed around private, on-device transcription. That matters most when meeting notes contain internal plans, interview material, or confidential conversations."]
    ],
    checklist: ["Use speaker labels for accountability.", "Rename speakers after transcription.", "Use roles when names are sensitive.", "Verify attribution around decisions.", "Keep private transcripts on device."]
  },
  {
    slug: "private-interview-transcription-app",
    category: "Private Meeting",
    title: "Private Interview Transcription App: Record, Transcribe, And Review On Device",
    description: "How to run private interview transcription for research, hiring, journalism, and customer calls without uploading recordings to a cloud service.",
    kicker: "Interview notes",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Interviews Are High-Context Audio", "Interview recordings often include personal stories, customer problems, hiring details, or unpublished research. Keeping transcription on device reduces unnecessary data movement."],
      ["Start With Consent And Context", "Before recording, make sure participants understand the recording purpose and how notes will be used. Clear consent is part of a professional transcription workflow."],
      ["Capture One Interview Per File", "Separate files make review, naming, export, and deletion easier. Mixing interviews into one long recording creates avoidable privacy and organization problems."],
      ["Mark Themes During Review", "After transcription, tag important themes such as pricing, usability, objections, requirements, timeline, or risk. The transcript is easier to analyze when repeated ideas are visible."],
      ["Export A Clean Working Copy", "When sharing with a teammate, send only the transcript or excerpts needed for the project. Keep the original recording and full transcript under your control."]
    ],
    checklist: ["Confirm recording consent.", "Use one file per interview.", "Transcribe on device when privacy matters.", "Tag themes during review.", "Export only the working copy needed."]
  },
  {
    slug: "lecture-transcription-app-for-students",
    category: "Private Meeting",
    title: "Lecture Transcription App For Students: Offline Notes, Review, And Study",
    description: "A student workflow for recording lectures, creating offline transcripts, labeling speakers, and turning class audio into study notes.",
    kicker: "Lecture notes",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Lecture Audio Needs Structure", "A long lecture transcript is useful only if it can be reviewed. Start a new recording per class session and name it with course, topic, and date."],
      ["Record Close Enough To Hear Clearly", "Sit where speech is audible and avoid covering the microphone. Offline transcription can only work with the audio it receives."],
      ["Use Speaker Labels For Discussions", "Lectures with guest speakers, seminars, or class discussion benefit from speaker labeling. Rename speakers by role when exact names are not important."],
      ["Turn Transcript Sections Into Study Blocks", "After class, split the transcript into definitions, examples, formulas, dates, questions, and exam hints. Studying from structured notes is faster than rereading raw text."],
      ["Respect Class And Campus Rules", "Recording rules vary by instructor, school, and situation. Get permission where required and keep transcripts private unless sharing is allowed."]
    ],
    checklist: ["Name recordings by course and date.", "Capture clear lecture audio.", "Use speaker labels for discussions.", "Convert transcript sections into study notes.", "Follow recording and sharing rules."]
  },
  {
    slug: "voice-notes-to-text-private-workflow",
    category: "Private Meeting",
    title: "Voice Notes To Text: A Private Workflow For Ideas, Tasks, And Follow-Up",
    description: "How to convert voice notes into text privately for ideas, meeting follow-ups, task lists, project notes, and personal reminders.",
    kicker: "Voice notes",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Voice Notes Capture Thoughts Quickly", "Ideas often arrive faster than typing. A private voice-to-text workflow lets you record the thought first, then turn it into searchable text when you review."],
      ["Use Short Recordings For Cleaner Notes", "Short clips are easier to transcribe, title, and act on. Separate project ideas, meeting follow-ups, errands, and reminders instead of making one endless recording."],
      ["Review For Actions, Not Perfect Prose", "A transcript does not need to sound polished. Look for tasks, names, dates, decisions, questions, and next steps, then rewrite only the parts that matter."],
      ["Keep Sensitive Ideas Local", "Product ideas, client notes, personal reminders, and business plans may not belong in a cloud transcription account. On-device transcription keeps the workflow private by default."],
      ["Export The Final Note", "When a voice note becomes useful, move the cleaned text into your task manager, document, email, or project notes. The raw transcript is only the bridge."]
    ],
    checklist: ["Record short focused clips.", "Title notes by project or purpose.", "Extract actions during review.", "Keep sensitive notes on device.", "Export cleaned text to the right destination."]
  }
);

const speakerToolsImage = {
  src: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c2/de/a5/c2dea570-fc2b-91ca-00f6-1b10a01b240f/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
  alt: "Speaker Tools Audio Test app icon with waveform and microphone",
  label: "Speaker Tools - Audio Test"
};

const workShiftImage = {
  src: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8f/28/e4/8f28e42f-c02d-248b-b1b2-153b534b2406/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
  alt: "Work Shift Schedule Calendar app icon with shift calendar grid",
  label: "Work Shift Schedule Calendar"
};

const fridgeTrackImage = {
  src: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/19/1d/e8/191de85a-11dd-762c-c509-3cb540ff1506/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
  alt: "FridgeTrack app icon with fridge inventory illustration",
  label: "FridgeTrack - Fridge Inventory"
};

const pantryLabelImage = {
  src: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ac/cf/5a/accf5a1b-fbf9-1bb3-321e-9e9c874be606/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
  alt: "Pantry Label Maker app icon for kitchen labels",
  label: "Pantry Label Maker: Kitchen"
};

const addressLabelImage = {
  src: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d4/ea/8f/d4ea8f80-ace8-9054-3e0f-6f0479f90138/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg",
  alt: "Address Label Maker app icon with mailing label cards",
  label: "Address Label Maker & Envelope"
};

const snapQrImage = {
  src: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dc/93/eb/dc93ebe2-040f-0e9f-96ac-c8a5b9521a83/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg",
  alt: "SnapQR app icon with QR scanner frame",
  label: "SnapQR: QR Generator App"
};

articles.push(
  {
    slug: "best-speaker-test-app-iphone-frequency-generator",
    category: "Speaker Tools",
    title: "Best Speaker Test App For iPhone: Frequency Generator, Channels, And Safe Audio Checks",
    description: "A practical guide to using Speaker Tools as an iPhone speaker test app for frequency generation, stereo channel checks, tone playback, and basic listening experiments.",
    kicker: "Speaker test app",
    readTime: "8 min",
    accent: "cadenza",
    image: speakerToolsImage,
    sections: [
      ["A Speaker Test App Should Be Specific", "People search for a speaker test app when something sounds uneven, quiet, distorted, or confusing. The useful workflow is not a vague play button. It is a set of controlled signals: frequency tones, left and right channel playback, low-frequency sweeps, and a reference sound level view that helps the listener compare changes consistently."],
      ["Use Tones For Listening, Not Repair Claims", "Speaker Tools generates audio signals for listening, experimentation, and basic playback checks. It should not be framed as a repair tool or a hardware diagnostic system. A tone can help reveal what you hear in a room, but it does not certify a speaker, fix a driver, or prove device damage."],
      ["Start Quiet And Increase Slowly", "Any frequency generator should begin at a low volume. Sudden loud tones can be uncomfortable and may be risky, especially with headphones. The safest workflow is to set device volume low, play a short tone, adjust gradually, then stop if the sound is harsh or fatiguing."],
      ["Test One Variable At A Time", "Change frequency, channel, volume, or listening position separately. If everything changes at once, you cannot tell whether the speaker, the room, or your settings caused the difference."]
    ],
    checklist: ["Start at low volume.", "Use short tests, not long exposure.", "Test left and right channels separately.", "Change one variable at a time.", "Avoid claiming hardware diagnosis from listening tests."],
    chart: {
      title: "Typical speaker test workflow time",
      caption: "A simple listening check works best when it moves from basic channel checks to frequency exploration instead of starting with loud sweeps.",
      unit: " min",
      bars: [["Setup", 1], ["Channels", 2], ["Tone range", 4], ["Room check", 3], ["Notes", 2]]
    },
    deepDive: {
      figureTitle: "Signal-first audio testing workflow",
      figureCaption: "Use controlled tones and channel signals to make listening comparisons more repeatable.",
      figureStats: [["20 Hz-20 kHz", "Frequency generator range"], ["2 channels", "Left and right checks"], ["Low volume", "Safe starting point"]],
      comparisonTitle: "Common speaker test methods",
      comparisonColumns: ["Method", "Best for", "Limit", "Safer workflow"],
      comparisonRows: [
        ["Single music track", "Quick subjective check", "Too many variables in the mix", "Use only after tone checks"],
        ["Frequency tone", "Hearing uneven response", "Can become uncomfortable if loud", "Start low and move slowly"],
        ["Left/right channel", "Finding routing or balance issues", "Does not measure quality", "Test one channel at a time"],
        ["Reference meter", "Comparing relative loudness", "Phone mics are not lab meters", "Use for consistency, not certification"]
      ]
    }
  },
  {
    slug: "stereo-channel-test-left-right-speakers",
    category: "Speaker Tools",
    title: "Stereo Channel Test: How To Check Left And Right Speakers On iPhone",
    description: "How to use a stereo channel test to compare left and right speaker output, headphone channels, audio routing, and room placement without overcomplicating the setup.",
    kicker: "Stereo channel test",
    readTime: "7 min",
    accent: "cadenza",
    image: speakerToolsImage,
    sections: [
      ["Channel Checks Catch Simple Problems First", "Before testing frequencies or room acoustics, confirm that left and right output behave as expected. A stereo channel test helps identify swapped channels, one-sided playback, balance settings, or a speaker that is disconnected."],
      ["Use Clear Labels While Testing", "Play left-only and right-only signals separately. Keep the phone screen visible so the person listening knows which channel should be active. This prevents guessing from becoming part of the test."],
      ["Check Headphones And External Speakers Differently", "Headphones make left/right separation obvious, while room speakers introduce reflections and placement effects. If a speaker seems wrong in the room, repeat the same test closer to each speaker before drawing conclusions."],
      ["Document What Changed", "If you adjust a cable, Bluetooth device, app setting, or room position, write it down. Channel problems are easiest to fix when the test has a clear before and after."]
    ],
    checklist: ["Test left-only first.", "Test right-only second.", "Check device balance settings.", "Repeat after cable or Bluetooth changes.", "Do not judge frequency response from a channel test alone."],
    chart: {
      title: "Channel troubleshooting order",
      caption: "Start with the fastest checks before changing hardware or room placement.",
      unit: "",
      bars: [["Balance", 1], ["Left", 2], ["Right", 2], ["Cable", 3], ["Room", 4]]
    },
    deepDive: {
      figureTitle: "Left/right channel verification",
      figureCaption: "A channel test is a routing check before it is an audio-quality check.",
      figureStats: [["L/R", "Core stereo channels"], ["1 at a time", "Cleanest comparison"], ["Before EQ", "Verify routing first"]],
      comparisonTitle: "Channel test scenarios",
      comparisonColumns: ["Scenario", "What it checks", "What it cannot prove", "Next step"],
      comparisonRows: [
        ["Phone speaker", "Basic playback path", "Room speaker placement", "Try external output"],
        ["Headphones", "Left/right routing", "Room behavior", "Check balance settings"],
        ["Bluetooth speaker", "Connection and output", "Speaker health", "Reconnect and retest"],
        ["Stereo pair", "Placement and channel identity", "Flat frequency response", "Use tone tests next"]
      ]
    }
  },
  {
    slug: "low-frequency-tone-generator-guide",
    category: "Speaker Tools",
    title: "Low Frequency Tone Generator Guide: Bass Checks Without Guesswork",
    description: "A guide to low-frequency tone playback for bass response checks, speaker placement experiments, and safer listening habits with Speaker Tools.",
    kicker: "Low frequency",
    readTime: "8 min",
    accent: "cadenza",
    image: speakerToolsImage,
    sections: [
      ["Low Frequencies Are Room-Sensitive", "Bass can change dramatically when a speaker moves a few inches or when the listener changes seats. A low frequency tone generator helps isolate that behavior by playing simple tones instead of complex music."],
      ["Do Not Chase Maximum Loudness", "The goal is not to make the room shake. Use low volume and short tests to understand where bass becomes uneven, weak, or boomy. Long loud low-frequency playback can be tiring and may disturb people nearby."],
      ["Sweep Slowly Through Problem Areas", "Move through low frequencies gradually and listen for sudden dips, peaks, buzzes, or rattles. If something vibrates, lower the volume and identify the object before continuing."],
      ["Compare Positions, Not Just Speakers", "A bass problem may come from placement, furniture, wall distance, or listening position. Test the same frequency at a few positions before blaming the speaker."]
    ],
    checklist: ["Keep bass tests short.", "Start at low volume.", "Listen for peaks, dips, buzzes, and rattles.", "Compare several positions.", "Use music only after tone checks."],
    chart: {
      title: "Bass check focus by frequency band",
      caption: "Low-frequency checks are about room behavior and vibration, not only speaker output.",
      unit: "",
      bars: [["30 Hz", 2], ["50 Hz", 4], ["80 Hz", 5], ["120 Hz", 3], ["200 Hz", 2]]
    },
    deepDive: {
      figureTitle: "Bass test decision path",
      figureCaption: "Low-frequency tones make room changes easier to hear, but they should be used gently.",
      figureStats: [["20 Hz", "Lower generator boundary"], ["Short tests", "Reduce fatigue"], ["Room first", "Placement affects bass"]],
      comparisonTitle: "Low-frequency test signals",
      comparisonRows: [
        ["Fixed tone", "Finding buzzes or rattles", "Can be fatiguing", "Use briefly"],
        ["Slow sweep", "Finding peaks and dips", "Harder to repeat exactly", "Move gradually"],
        ["Music bass line", "Real-world listening", "Too many variables", "Use after tone checks"],
        ["Position comparison", "Placement decisions", "Needs notes", "Repeat same tone"]
      ]
    }
  },
  {
    slug: "audio-test-app-for-speaker-placement",
    category: "Speaker Tools",
    title: "Audio Test App For Speaker Placement: Tones, Channels, And Listening Positions",
    description: "How to use an audio test app to compare speaker placement, stereo balance, listening positions, bass response, and repeatable room checks.",
    kicker: "Speaker placement",
    readTime: "8 min",
    accent: "cadenza",
    image: speakerToolsImage,
    sections: [
      ["Placement Tests Need Repeatable Signals", "Moving speakers while playing random music makes comparison hard. A tone generator and channel playback create a repeatable reference so the listener can judge the room change more clearly."],
      ["Mark The Listening Position", "Sit or stand in the same place for each test. If the listener moves while the speaker moves, the test has two variables and the result becomes confusing."],
      ["Use Channel Tests For Symmetry", "Left and right speakers should be checked separately before stereo playback. This helps reveal whether one side is blocked by furniture, closer to a wall, or aimed differently."],
      ["Finish With Real Content", "Controlled tones are useful, but the final check should use ordinary audio at comfortable volume. The best placement is the one that works for the content the person actually listens to."]
    ],
    checklist: ["Use the same test tone for each placement.", "Keep the listener position fixed.", "Check left and right separately.", "Take notes after each move.", "Confirm with normal audio last."],
    chart: {
      title: "Placement test repeatability score",
      caption: "The more variables you hold steady, the easier placement decisions become.",
      unit: "",
      bars: [["Random song", 2], ["Fixed tone", 5], ["Channel test", 4], ["Same seat", 5], ["Notes", 4]]
    },
    deepDive: {
      figureTitle: "Room placement comparison model",
      figureCaption: "Change one placement variable at a time and keep the test signal consistent.",
      figureStats: [["1 seat", "Fixed listening point"], ["2 channels", "Check symmetry"], ["1 tone", "Repeatable signal"]],
      comparisonTitle: "Placement variables",
      comparisonColumns: ["Variable", "What it changes", "Risk", "Control"],
      comparisonRows: [
        ["Wall distance", "Bass and reflections", "Boom or thinness", "Move in small steps"],
        ["Toe-in", "Stereo image", "Too narrow or too bright", "Compare same track after tones"],
        ["Furniture", "Blockage and reflections", "One-sided sound", "Test channels separately"],
        ["Listener position", "Perceived balance", "False speaker problem", "Mark the seat"]
      ]
    }
  },
  {
    slug: "reference-sound-level-meter-basics",
    category: "Speaker Tools",
    title: "Reference Sound Level Meter Basics: Compare Loudness Without Pretending It Is A Lab",
    description: "How to use a reference sound level meter view for relative loudness checks, safer listening habits, and repeatable audio experiments on iPhone.",
    kicker: "Sound level",
    readTime: "8 min",
    accent: "cadenza",
    image: speakerToolsImage,
    sections: [
      ["A Phone Meter Is A Reference Tool", "A reference sound level view can help compare relative loudness between tests, rooms, or settings. It should not be marketed as a calibrated professional meter unless the hardware and calibration support that claim."],
      ["Use The Same Distance Every Time", "Distance changes level. If the phone is close to one speaker and farther from another, the comparison becomes unfair. Put the phone in the same place for each reading."],
      ["Compare Changes, Not Absolutes", "The practical question is often whether one setup is louder or quieter than another. A consistent phone position can make those relative changes visible even when absolute accuracy is limited."],
      ["Protect Listening Comfort", "If a test feels loud, lower it. The meter is a helper, not a reason to keep listening at an uncomfortable level."]
    ],
    checklist: ["Treat the meter as a reference, not lab calibration.", "Keep phone distance consistent.", "Use relative comparisons.", "Avoid long loud tone tests.", "Stop when sound feels uncomfortable."],
    chart: {
      title: "Consistency factors for loudness comparison",
      caption: "Reference readings become more useful when distance, tone, and device position stay consistent.",
      unit: "",
      bars: [["Distance", 5], ["Tone", 4], ["Position", 5], ["Room noise", 3], ["Notes", 4]]
    },
    deepDive: {
      figureTitle: "Relative loudness check workflow",
      figureCaption: "A consistent setup makes a reference meter useful for comparison even when it is not a certified meter.",
      figureStats: [["Same spot", "Repeatable phone position"], ["Relative", "Compare changes"], ["Comfort", "Volume limit"]],
      comparisonTitle: "Meter use cases",
      comparisonRows: [
        ["Relative room check", "Comparing two placements", "Good fit", "Keep distance fixed"],
        ["Professional calibration", "Certified measurements", "Not the right claim", "Use calibrated gear"],
        ["Listening comfort", "Avoiding harsh levels", "Good fit", "Lower volume if tiring"],
        ["Speaker repair proof", "Hardware diagnosis", "Not supported", "Use service tools"]
      ]
    }
  },
  {
    slug: "work-shift-schedule-calendar-rotating-shifts",
    category: "Work Shift",
    title: "Work Shift Schedule Calendar: Plan Rotating Shifts Without Screenshots",
    description: "A guide to replacing messy roster screenshots with a generated work shift calendar for rotating shifts, days off, and private schedule planning.",
    kicker: "Rotating shifts",
    readTime: "8 min",
    accent: "tile",
    image: workShiftImage,
    sections: [
      ["Shift Workers Need A Live Calendar", "A screenshot of a roster is easy to lose and hard to update. A shift calendar app turns a repeating pattern into a live schedule so the worker can check today, tomorrow, and the next day off without scrolling through messages."],
      ["Start With The Pattern You Actually Work", "Common rotations such as 6x2, 5x2, 4x2, 3x1, 2x1, 1x1, 5x1, and 4x1 work only when the start date is correct. The first day off or first known shift anchors the whole calendar."],
      ["Use Color For Fast Scanning", "Shift calendars are glanced at under time pressure. Colors for day shift, night shift, rest day, vacation, and special notes make the schedule easier to read than plain text."],
      ["Keep The Schedule Private", "Work patterns can reveal where someone is, when they sleep, and when the home is empty. A no-login local schedule is a practical privacy benefit, not just a convenience feature."]
    ],
    checklist: ["Enter the correct rotation pattern.", "Anchor the calendar with a known date.", "Use clear colors for shift types.", "Check upcoming days off.", "Keep private schedules local unless sharing is intentional."],
    chart: {
      title: "Common roster lookup friction",
      caption: "Generated calendars reduce repeated searching through chats, screenshots, and printed schedules.",
      unit: "",
      bars: [["Screenshot", 5], ["Chat photo", 4], ["Paper roster", 3], ["Generated app", 1]]
    },
    deepDive: {
      figureTitle: "From rotation pattern to live calendar",
      figureCaption: "Once the pattern and anchor date are known, the calendar can project future work and rest days.",
      figureStats: [["6x2", "Common rotation"], ["1 anchor", "Known start date"], ["0 login", "Private setup"]],
      comparisonTitle: "Roster tracking methods",
      comparisonRows: [
        ["Screenshot", "Quick capture", "Becomes outdated", "Use only as source input"],
        ["Paper schedule", "Visible at work", "Not always with you", "Copy pattern into app"],
        ["Group chat", "Team updates", "Hard to search", "Confirm changes manually"],
        ["Shift calendar app", "Personal planning", "Needs correct pattern", "Best for recurring rotations"]
      ]
    }
  },
  {
    slug: "6x2-shift-schedule-planner-calendar",
    category: "Work Shift",
    title: "6x2 Shift Schedule Planner: Build A Work And Rest Calendar In Seconds",
    description: "How to plan a 6x2 shift schedule, choose the right anchor date, review rest days, and avoid roster confusion with Work Shift Schedule Calendar.",
    kicker: "6x2 schedule",
    readTime: "8 min",
    accent: "tile",
    image: workShiftImage,
    sections: [
      ["A 6x2 Pattern Is Simple Until You Lose The Anchor", "Six work days followed by two rest days is easy to describe, but the calendar only works when the anchor date is correct. If the first day off is wrong, every future date shifts."],
      ["Set The First Known Day Carefully", "Use a recent confirmed schedule date rather than memory. The app can project forward, but the start point must match the real roster."],
      ["Check Pay Periods And Weekends Separately", "A 6x2 cycle does not follow a normal Monday-Friday week. Review weekends, holidays, and pay periods after the rotation is generated."],
      ["Keep Exceptions Visible", "Overtime, swaps, vacation, sick leave, and training days should be added as visible exceptions so the base rotation does not hide real changes."]
    ],
    checklist: ["Confirm the 6x2 pattern.", "Choose a reliable anchor date.", "Review weekends and holidays.", "Add overtime and swaps as exceptions.", "Check upcoming rest days before making plans."],
    chart: {
      title: "Eight-day 6x2 rotation",
      caption: "A 6x2 schedule repeats across an eight-day cycle, so weekends drift over time.",
      unit: "",
      bars: [["Work 1", 1], ["Work 2", 1], ["Work 3", 1], ["Work 4", 1], ["Work 5", 1], ["Work 6", 1], ["Off 1", 0], ["Off 2", 0]]
    },
    deepDive: {
      figureTitle: "6x2 rotation anchor model",
      figureCaption: "The anchor date is the difference between a useful future calendar and a shifted one.",
      figureStats: [["6 work", "Work block"], ["2 off", "Rest block"], ["8 days", "Full cycle"]],
      comparisonTitle: "6x2 planning checkpoints",
      comparisonColumns: ["Checkpoint", "Why it matters", "Common mistake", "Fix"],
      comparisonRows: [
        ["Anchor date", "Sets every future day", "Using memory", "Use confirmed roster"],
        ["Weekend drift", "Affects family plans", "Assuming fixed weekends", "Review month view"],
        ["Exceptions", "Real shifts change", "Overwriting pattern", "Add visible notes"],
        ["Sharing", "Others need clarity", "Sending old screenshot", "Share current calendar"]
      ]
    }
  },
  {
    slug: "no-login-shift-calendar-privacy",
    category: "Work Shift",
    title: "No-Login Shift Calendar Privacy: Why Your Work Roster Should Stay Local",
    description: "Why shift schedules can reveal private routines, and how an offline no-login shift calendar helps workers plan without handing rosters to a cloud account.",
    kicker: "Shift privacy",
    readTime: "8 min",
    accent: "tile",
    image: workShiftImage,
    sections: [
      ["A Work Schedule Is Personal Data", "A shift calendar can reveal when someone is at work, when they sleep, when they commute, and when they are away from home. That information deserves more care than a casual screenshot in a random app."],
      ["No Login Removes A Barrier", "Shift workers often need a quick answer: am I working today? Account creation slows that down and creates another place where schedule data can live."],
      ["Local Planning Still Supports Sharing", "Privacy does not mean isolation. A local schedule can still be shared intentionally with family or coworkers when needed. The difference is that sharing is a choice, not the default."],
      ["Offline Access Matters On The Job", "Factories, hospitals, warehouses, and transit areas do not always have reliable service. A shift calendar should answer the schedule question without depending on a cloud dashboard."]
    ],
    checklist: ["Treat rosters as private routine data.", "Avoid unnecessary account setup.", "Use local schedule storage where possible.", "Share only when needed.", "Keep access available offline."],
    chart: {
      title: "Privacy exposure by schedule method",
      caption: "A local no-login calendar keeps fewer copies of personal roster data.",
      unit: "",
      bars: [["Cloud account", 5], ["Team chat", 4], ["Shared sheet", 4], ["Local app", 1]]
    },
    deepDive: {
      figureTitle: "Private roster data boundary",
      figureCaption: "The safest workflow keeps the base schedule local and makes sharing intentional.",
      figureStats: [["0 login", "No account required"], ["1 device", "Local roster"], ["Share when needed", "User-controlled export"]],
      comparisonTitle: "Schedule privacy tradeoffs",
      comparisonRows: [
        ["Cloud calendar", "Cross-device sync", "More copies of routine data", "Use only if needed"],
        ["Group chat", "Fast team updates", "Hard to control history", "Avoid as personal archive"],
        ["Paper roster", "Low tech", "Easy to lose", "Use for reference"],
        ["Local shift app", "Private daily lookup", "Device-specific", "Good default"]
      ]
    }
  },
  {
    slug: "shift-calendar-for-nurses-security-drivers",
    category: "Work Shift",
    title: "Shift Calendar For Nurses, Security Staff, Drivers, And Factory Teams",
    description: "How rotating-shift workers can use a private schedule calendar to plan sleep, family time, commutes, overtime, and days off across changing rosters.",
    kicker: "Shift workers",
    readTime: "8 min",
    accent: "tile",
    image: workShiftImage,
    sections: [
      ["Different Jobs Share The Same Planning Problem", "Nurses, security staff, drivers, warehouse teams, plant operators, and retail workers may have different duties, but the schedule problem is similar: shifts rotate, rest days move, and plans depend on knowing the next block clearly."],
      ["Use The Calendar For Life Planning", "A shift calendar is not only for work attendance. It helps plan sleep, appointments, childcare, commute timing, family events, and recovery days."],
      ["Make Overtime And Swaps Visible", "Rotating schedules break when exceptions are hidden. Add overtime, swaps, training, vacation, and sick days as visible entries so the calendar reflects reality."],
      ["Check Fatigue Patterns", "Long runs of early starts, night shifts, or quick turnarounds should be easy to spot. A visual calendar helps workers notice difficult weeks before they arrive."]
    ],
    checklist: ["Use role-specific shift labels.", "Plan sleep and commute around shift blocks.", "Add swaps and overtime as exceptions.", "Review difficult weeks ahead.", "Share the current plan with family when useful."],
    chart: {
      title: "Planning needs by shift-worker group",
      caption: "Different roles use the same calendar foundation but care about different details.",
      unit: "",
      bars: [["Nurses", 5], ["Security", 4], ["Drivers", 4], ["Warehouse", 3], ["Retail", 3]]
    },
    deepDive: {
      figureTitle: "Rotating work-life planning view",
      figureCaption: "A shift calendar becomes useful when work blocks, rest blocks, and exceptions are visible together.",
      figureStats: [["Roles", "Nurses, drivers, security"], ["Exceptions", "Swaps and overtime"], ["Month view", "Long-range planning"]],
      comparisonTitle: "Role-specific schedule priorities",
      comparisonColumns: ["Role", "Key schedule need", "Calendar risk", "Useful view"],
      comparisonRows: [
        ["Nurse", "Night shift and rest recovery", "Quick turnarounds", "Week and month view"],
        ["Security", "Coverage and post changes", "Swapped shifts", "Exception notes"],
        ["Driver", "Start times and route days", "Early fatigue", "Upcoming block"],
        ["Factory team", "Rotation blocks", "Pattern drift", "Cycle view"]
      ]
    }
  },
  {
    slug: "work-shift-reminders-day-off-planning",
    category: "Work Shift",
    title: "Work Shift Reminders And Day-Off Planning: Stop Missing The Pattern",
    description: "A practical workflow for using a shift calendar to see tomorrow's shift, next rest day, overtime blocks, and personal plans without roster confusion.",
    kicker: "Day-off planning",
    readTime: "7 min",
    accent: "tile",
    image: workShiftImage,
    sections: [
      ["The Most Common Question Is Tomorrow", "Shift workers often need one fast answer: what am I working tomorrow? A good calendar should make tomorrow's shift and the next day off visible without digging through the roster."],
      ["Plan From Rest Days Backward", "Instead of only marking work days, use rest days as planning anchors. Appointments, family events, errands, and recovery time fit better when days off are obvious."],
      ["Keep Reminders Simple", "Too many alerts become noise. Use reminders for shift starts, unusual changes, or important days off rather than every normal day in the rotation."],
      ["Review The Week Before It Starts", "A weekly review catches overtime, swaps, and difficult shift sequences early. It takes less time than fixing a missed shift or canceled plan."]
    ],
    checklist: ["Check tomorrow's shift first.", "Use days off as planning anchors.", "Add reminders only for meaningful events.", "Review the coming week.", "Keep exceptions visible on the calendar."],
    chart: {
      title: "High-value shift calendar checks",
      caption: "The most useful checks are the ones workers repeat every week.",
      unit: "",
      bars: [["Tomorrow", 5], ["Next day off", 5], ["Overtime", 4], ["Swap", 4], ["Week review", 3]]
    },
    deepDive: {
      figureTitle: "Day-off planning workflow",
      figureCaption: "A shift calendar is most useful when it makes rest days and exceptions as visible as work days.",
      figureStats: [["Tomorrow", "Fastest lookup"], ["Next off", "Planning anchor"], ["Exceptions", "Prevent surprises"]],
      comparisonTitle: "Reminder strategy",
      comparisonRows: [
        ["Every shift alert", "Simple automation", "Notification fatigue", "Use carefully"],
        ["Exception alerts", "Swaps and overtime", "Needs manual entry", "High signal"],
        ["Day-off planning", "Personal life", "Can be forgotten", "Review weekly"],
        ["Week preview", "Catch conflicts", "Requires habit", "Best recurring check"]
      ]
    }
  }
);

articles.push(
  {
    slug: "fridgetrack-fridge-inventory-app-guide",
    category: "FridgeTrack",
    title: "Fridge Inventory App Guide: Track Food, Expiration Dates, And Grocery Waste",
    description: "A practical guide to using FridgeTrack as a fridge inventory app for food storage, expiration reminders, grocery planning, and reducing forgotten items.",
    kicker: "Fridge inventory",
    readTime: "8 min",
    accent: "tile",
    image: fridgeTrackImage,
    sections: [
      ["A Fridge Inventory Starts With Visibility", "Most household food waste begins when people cannot see what they already bought. A fridge inventory app creates a searchable view of fridge, freezer, and pantry items so meals, shopping, and expiration checks start from the same source of truth."],
      ["Track The Dates That Matter", "Purchase date, opened date, frozen date, and expiration date answer different questions. FridgeTrack works best when the user records the date that affects the next decision: cook it soon, freeze it, finish leftovers, or add it to the next grocery list."],
      ["Use Categories For Fast Meal Planning", "Meat, dairy, produce, beverages, freezer, pantry, and leftovers should be easy to scan. Categories reduce the time spent searching and make it easier to build meals from what is already at home."],
      ["Keep Kitchen Data Private", "A kitchen inventory can reveal diet, household routines, allergies, children’s food, and shopping habits. A local-first, no-account workflow keeps that information useful without turning it into a cloud profile."]
    ],
    checklist: ["Add items when groceries enter the kitchen.", "Record the date that drives action.", "Separate fridge, freezer, and pantry zones.", "Review expiring items before shopping.", "Keep private food routines on device."],
    chart: {
      title: "Fridge inventory checks by value",
      caption: "The highest-value checks happen before shopping and before food reaches the back of the fridge.",
      unit: "",
      bars: [["Expiring soon", 5], ["Freezer items", 4], ["Leftovers", 4], ["Pantry backup", 3], ["Shopping gaps", 5]]
    },
    deepDive: {
      figureTitle: "Kitchen inventory decision loop",
      figureCaption: "A useful fridge inventory turns grocery storage into a repeatable loop: add, categorize, review, cook, and restock.",
      figureStats: [["3 zones", "Fridge, freezer, pantry"], ["4 dates", "Purchase, open, freeze, expire"], ["0 login", "Private inventory"]],
      comparisonTitle: "Fridge tracking methods",
      comparisonColumns: ["Method", "Best for", "Weak spot", "Better workflow"],
      comparisonRows: [
        ["Memory", "Very small households", "Forgotten food and duplicate buying", "Check the inventory before shopping"],
        ["Paper list", "Visible kitchen notes", "Hard to search or update", "Use for quick capture only"],
        ["Photo of fridge", "Fast snapshot", "Dates and quantities are missing", "Turn key items into records"],
        ["FridgeTrack", "Searchable food inventory", "Needs a habit when food enters", "Add items during unpacking"]
      ]
    }
  },
  {
    slug: "fridgetrack-food-expiration-reminders",
    category: "FridgeTrack",
    title: "Food Expiration Reminder Workflow: Use What You Bought Before It Goes Bad",
    description: "How FridgeTrack helps households review expiring food, leftovers, freezer items, and pantry staples before the next grocery trip.",
    kicker: "Expiration reminders",
    readTime: "7 min",
    accent: "tile",
    image: fridgeTrackImage,
    sections: [
      ["Expiration Reminders Need Context", "A reminder is only useful when it helps the user decide what to cook or move. The best workflow groups expiring items by location and type instead of showing a noisy list of dates."],
      ["Review Before The Grocery Trip", "Checking expiring food before shopping prevents duplicate purchases and helps plan meals around what is already at home. This is where a fridge inventory creates immediate savings."],
      ["Treat Leftovers Differently", "Leftovers need shorter review cycles than unopened pantry goods. Marking opened dates and container notes helps households eat cooked food while it is still useful."],
      ["Freeze With A Date", "Freezer storage extends time but can also hide food for months. A frozen date turns the freezer from a mystery box into a real storage zone."]
    ],
    checklist: ["Review expiring items every few days.", "Check the app before grocery shopping.", "Mark opened leftovers clearly.", "Add frozen dates to freezer items.", "Plan meals around soonest-use items first."],
    chart: {
      title: "Reminder urgency by storage zone",
      caption: "Fridge and leftover items usually need faster review than pantry or freezer staples.",
      unit: "",
      bars: [["Leftovers", 5], ["Fridge", 4], ["Produce", 4], ["Freezer", 2], ["Pantry", 2]]
    },
    deepDive: {
      figureTitle: "Expiration review priority",
      figureCaption: "Reminders should help people cook, freeze, or restock before food becomes waste.",
      figureStats: [["Soonest first", "Review order"], ["Before shop", "Best habit"], ["Local data", "Private kitchen"]],
      comparisonTitle: "Expiration reminder signals",
      comparisonRows: [
        ["Expiration date", "Unopened products", "Can be approximate", "Use as a planning signal"],
        ["Opened date", "Sauces, dairy, leftovers", "Often forgotten", "Add when container opens"],
        ["Frozen date", "Freezer rotation", "Hidden items", "Review monthly"],
        ["Category", "Meal planning", "Needs consistent entry", "Use simple labels"]
      ]
    }
  },
  {
    slug: "fridgetrack-meal-planning-grocery-list",
    category: "FridgeTrack",
    title: "Meal Planning From Your Fridge Inventory: Grocery Lists With Less Guesswork",
    description: "A meal planning workflow that starts with FridgeTrack inventory, checks what is already fresh, and turns missing ingredients into a smarter grocery plan.",
    kicker: "Meal planning",
    readTime: "8 min",
    accent: "tile",
    image: fridgeTrackImage,
    sections: [
      ["Start With What You Already Own", "Meal planning often begins with recipes, but a lower-waste plan begins with inventory. Search fridge, freezer, and pantry first, then choose meals that use the ingredients most likely to expire."],
      ["Separate Need From Nice-To-Have", "A grocery list is stronger when it distinguishes missing essentials from optional extras. Inventory helps identify whether the household is truly out of eggs, rice, sauce, or vegetables."],
      ["Use Freezer Items As Backup Meals", "Freezer items are useful when schedules change. Keeping them visible makes weeknight planning more flexible and reduces last-minute takeout decisions."],
      ["Keep The Workflow Light", "A kitchen inventory should not feel like warehouse software. Add enough detail to make decisions, but keep names, categories, and dates simple enough to maintain."]
    ],
    checklist: ["Search inventory before choosing recipes.", "Use expiring items first.", "Mark true grocery gaps.", "Keep freezer meals visible.", "Avoid over-detailing common items."],
    chart: {
      title: "Meal plan inputs that reduce waste",
      caption: "The best meal plans combine expiring food, pantry staples, freezer backup, and missing grocery items.",
      unit: "",
      bars: [["Expiring food", 5], ["Pantry staples", 4], ["Freezer backup", 4], ["Recipe ideas", 3], ["Shopping gaps", 5]]
    },
    deepDive: {
      figureTitle: "Inventory-first meal planning",
      figureCaption: "Planning from inventory turns the fridge into the first menu draft.",
      figureStats: [["Use first", "Expiring items"], ["Buy less", "Duplicate prevention"], ["Plan faster", "Searchable storage"]],
      comparisonTitle: "Meal planning starting points",
      comparisonColumns: ["Starting point", "Strength", "Waste risk", "FridgeTrack role"],
      comparisonRows: [
        ["Recipe first", "Creative meals", "Buys duplicates", "Check ingredients first"],
        ["Store sale first", "Lower unit price", "Overbuying", "Compare with inventory"],
        ["Inventory first", "Uses existing food", "Needs item entry", "Best low-waste base"],
        ["Freezer first", "Fast backup meals", "Hidden old items", "Review dated frozen food"]
      ]
    }
  },
  {
    slug: "pantry-label-maker-kitchen-labels-guide",
    category: "Pantry Label",
    title: "Pantry Label Maker Guide: Clean Kitchen Labels For Jars, Bins, And Freezer Containers",
    description: "How to use Pantry Label Maker to create printable pantry labels, spice labels, snack bin labels, freezer labels, and organized kitchen storage.",
    kicker: "Kitchen labels",
    readTime: "8 min",
    accent: "cutlist",
    image: pantryLabelImage,
    sections: [
      ["Kitchen Labels Should Be Readable First", "A pantry label can be beautiful, but it has to work at a glance. Label names, category cues, dates, and quantities should be readable on shelves, jars, bins, freezer bags, and meal-prep containers."],
      ["Use Templates To Keep Shelves Consistent", "A consistent template makes a kitchen easier to scan. Pantry Label Maker works well when the user chooses one style for pantry jars, another for freezer containers, and a simpler format for temporary leftovers."],
      ["Add Expiry Dates Only Where They Help", "Not every label needs a date. Use dates for leftovers, opened items, freezer bags, baking ingredients, and bulk foods that may sit for a long time."],
      ["Print Or Export When The Label Is Final", "Screen labels are drafts. Before printing, check spelling, size, number of copies, and whether the label will fit the container surface."]
    ],
    checklist: ["Choose one label style per kitchen zone.", "Keep text short and readable.", "Add expiry dates to items that need them.", "Preview label size before printing.", "Keep pantry label data local."],
    chart: {
      title: "Kitchen label usefulness by zone",
      caption: "Permanent pantry jars and freezer containers benefit most from clear printed labels.",
      unit: "",
      bars: [["Pantry jars", 5], ["Spices", 4], ["Freezer bags", 5], ["Snack bins", 3], ["Leftovers", 4]]
    },
    deepDive: {
      figureTitle: "Kitchen label system",
      figureCaption: "A good label system connects the container, item name, category, and useful date without adding clutter.",
      figureStats: [["5 styles", "Template choices"], ["No login", "Fast creation"], ["PDF/Print", "Output options"]],
      comparisonTitle: "Kitchen label types",
      comparisonRows: [
        ["Jar label", "Staples and grains", "Needs durable text", "Use consistent style"],
        ["Freezer label", "Frozen meals and ingredients", "Date is important", "Include freeze date"],
        ["Snack bin label", "Family organization", "Too much text", "Use short names"],
        ["Leftover label", "Temporary food", "Changes often", "Print only when useful"]
      ]
    }
  },
  {
    slug: "pantry-label-maker-expiry-date-labels",
    category: "Pantry Label",
    title: "Expiry Date Labels For Pantry And Freezer: A Simple Kitchen Workflow",
    description: "A practical expiry date label workflow for pantry staples, freezer meals, leftovers, sauces, baking supplies, and family kitchen organization.",
    kicker: "Expiry labels",
    readTime: "7 min",
    accent: "cutlist",
    image: pantryLabelImage,
    sections: [
      ["Date Labels Reduce Mystery Containers", "A container without a date creates hesitation. Expiry date labels help households decide what to use first, what to freeze, and what should not be forgotten at the back of a shelf."],
      ["Match The Label To The Food Type", "Pantry staples need names and categories. Freezer meals need dates and portions. Leftovers need short readable labels that can be changed often."],
      ["Use Categories To Speed Up Restocking", "Pantry, spices, freezer, fridge, baking, drinks, snacks, and other categories make labels useful beyond the individual jar. They also help when planning a grocery list."],
      ["Avoid Making The System Too Heavy", "The best kitchen label workflow is simple enough to maintain after a busy grocery trip or meal-prep session."]
    ],
    checklist: ["Label freezer items with date and name.", "Use expiry dates for opened or bulk goods.", "Keep categories simple.", "Review dated labels before shopping.", "Replace temporary labels when food changes."],
    chart: {
      title: "Expiry label detail by food type",
      caption: "Different kitchen items need different levels of label detail.",
      unit: "",
      bars: [["Leftovers", 5], ["Freezer meals", 5], ["Spices", 2], ["Bulk pantry", 4], ["Drinks", 2]]
    },
    deepDive: {
      figureTitle: "Date label decision model",
      figureCaption: "Use dates where they change behavior; keep stable labels clean.",
      figureStats: [["Opened", "Useful date"], ["Frozen", "Rotation date"], ["Category", "Shelf scanning"]],
      comparisonTitle: "What to include on each label",
      comparisonColumns: ["Item", "Must include", "Optional", "Why"],
      comparisonRows: [
        ["Leftovers", "Name and date", "Portion", "Short shelf life"],
        ["Freezer meal", "Name and frozen date", "Servings", "Avoid mystery bags"],
        ["Spices", "Name", "Refill date", "Readability matters"],
        ["Bulk staples", "Name and category", "Expiry date", "Restocking"]
      ]
    }
  },
  {
    slug: "pantry-label-maker-no-login-private-labels",
    category: "Pantry Label",
    title: "No-Login Pantry Label App: Why Kitchen Labels Should Stay Private",
    description: "Why pantry labels, expiry dates, notes, and kitchen categories can reveal personal routines, and how a no-login label maker keeps the workflow local.",
    kicker: "Private labels",
    readTime: "7 min",
    accent: "cutlist",
    image: pantryLabelImage,
    sections: [
      ["Kitchen Data Can Be Personal", "A pantry list can reveal allergies, children’s food, diet choices, medical needs, religious food habits, shopping routines, and household size. That makes privacy relevant even for a simple label app."],
      ["No Login Keeps The Workflow Fast", "A label maker should not require an account just to print a jar label. Pantry Label Maker is stronger when users can open it, create a label, print or export, and move on."],
      ["On-Device Labels Reduce Cloud Exposure", "Label names, notes, quantities, categories, favorites, and expiry dates are more comfortable when they stay on the iPhone unless the user chooses to export them."],
      ["Privacy Also Improves Trust", "A kitchen app that does not demand a profile feels easier to use for everyday tasks. The user does not have to decide whether a pantry note belongs in someone else’s database."]
    ],
    checklist: ["Avoid account requirements for basic labels.", "Keep label text and dates local.", "Export only when needed.", "Use simple categories instead of profile data.", "Treat kitchen notes as private by default."],
    chart: {
      title: "Kitchen label privacy sensitivity",
      caption: "Some label fields reveal more household information than they appear to at first glance.",
      unit: "",
      bars: [["Food names", 3], ["Allergy notes", 5], ["Child items", 4], ["Expiry dates", 3], ["Favorites", 2]]
    },
    deepDive: {
      figureTitle: "Private pantry label workflow",
      figureCaption: "Create locally, review locally, then print or export only when the user chooses.",
      figureStats: [["Offline", "Core workflow"], ["No login", "Fast start"], ["No cloud", "Local library"]],
      comparisonTitle: "Label app privacy patterns",
      comparisonRows: [
        ["Cloud account", "Sync across devices", "Uploads kitchen data", "Not needed for basic labels"],
        ["Spreadsheet", "Flexible records", "Manual formatting", "Useful for bulk imports"],
        ["No-login app", "Fast private labels", "Single-device workflow", "Best for daily kitchen use"],
        ["Handwritten labels", "No software", "Hard to keep consistent", "Good temporary fallback"]
      ]
    }
  },
  {
    slug: "address-label-maker-envelope-printing-guide",
    category: "Address Label",
    title: "Address Label Maker Guide: Print Mailing Labels, Shipping Labels, And Envelopes",
    description: "How to use Address Label Maker & Envelope for return address labels, mailing labels, shipping labels, envelope layouts, PDFs, and home office printing.",
    kicker: "Address labels",
    readTime: "8 min",
    accent: "cutlist",
    image: addressLabelImage,
    sections: [
      ["Mailing Labels Need Layout Confidence", "Address labels fail when the text is correct but the template, spacing, or print alignment is wrong. A label maker workflow should preview the result before paper is wasted."],
      ["Choose The Output First", "A sheet of return address labels, a single shipping label, and a printed envelope all need different spacing. Start with the output format before editing typography or decoration."],
      ["Use Contacts When It Saves Time", "Importing addresses from Contacts can reduce typing errors, especially for invitations, holiday cards, customer packages, and repeated mailings."],
      ["Export To PDF For Review", "PDF export is useful when the label needs to be checked, shared, archived, or printed from another device."]
    ],
    checklist: ["Choose label sheet or envelope size first.", "Preview alignment before printing.", "Check names and postal details manually.", "Use Contacts for repeated addresses.", "Export PDF when another printer is involved."],
    chart: {
      title: "Mailing label setup effort",
      caption: "The right template and preview step usually save more time than styling changes.",
      unit: "",
      bars: [["Template", 5], ["Address entry", 4], ["Typography", 2], ["Preview", 5], ["Print test", 4]]
    },
    deepDive: {
      figureTitle: "Printable label workflow",
      figureCaption: "A reliable mailing label workflow moves from template to data to preview before printing.",
      figureStats: [["Avery", "Template support"], ["PDF", "Share/export"], ["Envelope", "Mail-ready layout"]],
      comparisonTitle: "Mailing output types",
      comparisonRows: [
        ["Return labels", "Repeated sender address", "Sheet alignment", "Preview full sheet"],
        ["Shipping labels", "Packages", "Address accuracy", "Use larger format"],
        ["Envelopes", "Letters and invites", "Positioning", "Choose envelope size"],
        ["Gift labels", "Decorative use", "Readability", "Keep text clear"]
      ]
    }
  },
  {
    slug: "avery-label-template-iphone-printing",
    category: "Address Label",
    title: "Avery Label Template Printing On iPhone: Avoid Alignment Waste",
    description: "A practical iPhone workflow for choosing Avery label templates, previewing address labels, adjusting spacing, and reducing misprinted label sheets.",
    kicker: "Avery templates",
    readTime: "7 min",
    accent: "cutlist",
    image: addressLabelImage,
    sections: [
      ["Template Numbers Matter", "Avery-style label sheets look similar but differ in dimensions, margins, rows, and columns. Using the wrong template can waste an entire sheet even when the address text is perfect."],
      ["Do A Plain Paper Test First", "Before printing on label stock, print a test on plain paper and hold it against the sheet. This catches margin issues without wasting adhesive labels."],
      ["Keep Decorative Elements Inside The Safe Area", "Stickers, icons, and large fonts can drift too close to the label edge. Leave room for printer variation and trimming tolerance."],
      ["Save The Working Setup", "Once alignment works, keep the template and spacing settings for the next mailing session."]
    ],
    checklist: ["Confirm template number before design.", "Run a plain paper alignment test.", "Keep text inside safe margins.", "Avoid overly large decorations.", "Save the working setup for reuse."],
    chart: {
      title: "Causes of label sheet waste",
      caption: "Most label waste comes from template and alignment mistakes, not from address text itself.",
      unit: "",
      bars: [["Wrong template", 5], ["Printer margin", 4], ["Large design", 3], ["Typo", 3], ["No test print", 5]]
    },
    deepDive: {
      figureTitle: "Avery-style template check",
      figureCaption: "The label sheet should be treated as a physical grid with margins, not just a blank page.",
      figureStats: [["5160+", "Common template family"], ["1 test", "Plain paper check"], ["Safe area", "Print tolerance"]],
      comparisonTitle: "Alignment checks before printing",
      comparisonColumns: ["Check", "Why it matters", "Risk if skipped", "Action"],
      comparisonRows: [
        ["Template number", "Controls grid dimensions", "Every label shifts", "Match sheet package"],
        ["Paper test", "Verifies margins", "Wasted label stock", "Print plain first"],
        ["Safe area", "Allows printer variation", "Cut-off text", "Reduce font or art"],
        ["Preview", "Catches spacing", "Crowded labels", "Review full sheet"]
      ]
    }
  },
  {
    slug: "holiday-card-return-address-labels",
    category: "Address Label",
    title: "Holiday Card Return Address Labels: Faster Envelopes For Family And Small Business Mail",
    description: "How to prepare holiday card return address labels, decorative mailing labels, envelope previews, and PDF exports without rebuilding the layout every year.",
    kicker: "Holiday labels",
    readTime: "7 min",
    accent: "cutlist",
    image: addressLabelImage,
    sections: [
      ["Holiday Mail Needs Repeatable Layouts", "Holiday cards, invitations, gift mail, and customer notes often use the same sender address across many envelopes. Saving a clean return address layout saves time every season."],
      ["Balance Decoration And Readability", "Decorative stickers can make a label feel personal, but the postal information still needs to be clear. Keep the address legible before adding seasonal art."],
      ["Prepare The List Before Printing", "Check spelling, apartment numbers, postal codes, and duplicate recipients before label stock goes into the printer."],
      ["Export A PDF Backup", "A PDF backup makes it easier to reprint a few labels later or send the layout to another device."]
    ],
    checklist: ["Save a reusable return address design.", "Keep postal text larger than decoration.", "Clean the recipient list before printing.", "Print a test page.", "Export a PDF backup."],
    chart: {
      title: "Holiday mailing workflow time",
      caption: "Reusable sender labels reduce the repeated setup cost of seasonal mail.",
      unit: " min",
      bars: [["List cleanup", 20], ["Template setup", 8], ["Decoration", 6], ["Preview", 3], ["Print", 5]]
    },
    deepDive: {
      figureTitle: "Seasonal mailing label system",
      figureCaption: "Holiday labels work best when sender design, recipient list, and print settings are reusable.",
      figureStats: [["Reusable", "Sender layout"], ["PDF", "Backup output"], ["Preview", "Before label stock"]],
      comparisonTitle: "Holiday mailing choices",
      comparisonRows: [
        ["Handwriting", "Small personal batches", "Slow for large lists", "Use for special cards"],
        ["Plain labels", "Fast readable mail", "Less seasonal", "Best default"],
        ["Decorated labels", "Personal style", "Can hurt readability", "Keep address clear"],
        ["Envelope print", "Polished look", "Needs setup", "Preview alignment"]
      ]
    }
  },
  {
    slug: "snapqr-qr-generator-app-guide",
    category: "SnapQR",
    title: "QR Generator App Guide: Create Website, Wi-Fi, Contact, And Text QR Codes",
    description: "A practical SnapQR guide for generating everyday QR codes for websites, Wi-Fi, contacts, notes, labels, business cards, and printed signs.",
    kicker: "QR generator",
    readTime: "8 min",
    accent: "tile",
    image: snapQrImage,
    sections: [
      ["QR Codes Should Match The Real Use Case", "A website poster, Wi-Fi card, contact card, classroom note, and shipping label all need different QR content. SnapQR works best when the user starts by choosing the content type instead of pasting everything into one generic field."],
      ["Preview Before Sharing", "A QR code might be printed, posted, emailed, or saved as an image. Previewing the code and label before export prevents embarrassing mistakes in public materials."],
      ["Use History For Repeated Codes", "People often recreate the same Wi-Fi, contact, app link, or website code many times. History and favorites make repeated codes faster without rebuilding them from scratch."],
      ["Keep Private QR Content Local", "QR codes can contain Wi-Fi passwords, contact cards, internal links, event details, and personal notes. A no-login, on-device workflow keeps those details under the user's control."]
    ],
    checklist: ["Choose the right QR content type.", "Preview the code before export.", "Label important codes clearly.", "Save repeated codes to favorites.", "Avoid uploading private QR content unnecessarily."],
    chart: {
      title: "Everyday QR code demand by type",
      caption: "Website, Wi-Fi, and contact QR codes usually cover most personal and small business needs.",
      unit: "",
      bars: [["Website", 5], ["Wi-Fi", 5], ["Contact", 4], ["Text", 3], ["Location", 3]]
    },
    deepDive: {
      figureTitle: "QR creation workflow",
      figureCaption: "A reliable QR workflow turns content into a scannable code, then labels, saves, and exports it deliberately.",
      figureStats: [["10+ types", "Common QR content"], ["PNG/PDF", "Export options"], ["No login", "Private workflow"]],
      comparisonTitle: "QR code content types",
      comparisonRows: [
        ["Website", "Menus, posters, flyers", "Broken URL", "Test before print"],
        ["Wi-Fi", "Guest access", "Password sensitivity", "Keep local"],
        ["Contact", "Business cards", "Outdated details", "Review fields"],
        ["Text note", "Labels and reminders", "Too much text", "Keep concise"]
      ]
    }
  },
  {
    slug: "snapqr-wifi-qr-code-generator",
    category: "SnapQR",
    title: "Wi-Fi QR Code Generator: Share Network Access Without Typing Passwords",
    description: "How to create Wi-Fi QR codes with SnapQR for home guests, offices, classrooms, rentals, workshops, and event spaces while keeping sensitive details private.",
    kicker: "Wi-Fi QR",
    readTime: "7 min",
    accent: "tile",
    image: snapQrImage,
    sections: [
      ["Wi-Fi Codes Save Repeated Typing", "Guest Wi-Fi is one of the most practical QR code uses. A printed card or saved image lets people join without reading a long password across the room."],
      ["Treat Network Details As Sensitive", "A Wi-Fi QR code contains network access information. Create it locally, share it intentionally, and avoid posting it where the wrong audience can scan it."],
      ["Label The Network Clearly", "If there are several networks, the QR label should show which one it joins: guest, office, classroom, event, or rental unit."],
      ["Test Before Printing", "Scan the finished code with another device before printing or placing it in a public area."]
    ],
    checklist: ["Use the correct network name.", "Confirm password spelling.", "Label the intended audience.", "Test with another device.", "Store private Wi-Fi codes locally."],
    chart: {
      title: "Wi-Fi sharing friction",
      caption: "QR access removes most typing friction, but the code still needs privacy boundaries.",
      unit: "",
      bars: [["Typed password", 5], ["Text message", 3], ["Printed QR", 1], ["Saved QR", 1], ["Public posting", 4]]
    },
    deepDive: {
      figureTitle: "Guest Wi-Fi QR decision path",
      figureCaption: "A Wi-Fi QR code should be easy for the right person to scan and hard for the wrong audience to misuse.",
      figureStats: [["SSID", "Network name"], ["Password", "Sensitive field"], ["Test scan", "Before print"]],
      comparisonTitle: "Wi-Fi QR placement options",
      comparisonRows: [
        ["Home card", "Family guests", "Visible to visitors", "Use guest network"],
        ["Office desk", "Temporary access", "Too public", "Limit placement"],
        ["Classroom", "Student setup", "Frequent changes", "Reprint when changed"],
        ["Rental unit", "Guest convenience", "Old password", "Update between stays"]
      ]
    }
  },
  {
    slug: "snapqr-private-qr-code-scanner-history",
    category: "SnapQR",
    title: "Private QR Code Scanner History: Save Useful Codes Without A Cloud Account",
    description: "Why QR scan history can contain private links, Wi-Fi details, contact cards, locations, and notes, and how SnapQR keeps generation and scanning local.",
    kicker: "Private QR scanner",
    readTime: "7 min",
    accent: "tile",
    image: snapQrImage,
    sections: [
      ["Scan History Can Be Sensitive", "A QR scanner history may include internal links, event pages, Wi-Fi details, customer forms, contact cards, invoices, locations, and temporary instructions. That history deserves the same privacy attention as browser history."],
      ["Favorites Are Better Than Screenshots", "Saving important codes in a QR library is cleaner than keeping screenshots. Labels, favorites, and history make codes easier to find and reuse."],
      ["No Login Reduces Friction", "A QR tool should open quickly for scanning or generation. No-login workflows are useful when the user needs a code during a meeting, class, event, or packing session."],
      ["Export Only What Needs To Leave The Device", "Generated codes can be shared as images or PDFs when needed, but private content should stay local by default."]
    ],
    checklist: ["Review scan history for sensitive items.", "Favorite codes that need reuse.", "Label generated codes clearly.", "Delete codes that are no longer useful.", "Export only intentional QR content."],
    chart: {
      title: "QR history privacy sensitivity",
      caption: "Wi-Fi, contact, location, and internal link codes can reveal more than a normal note.",
      unit: "",
      bars: [["Website", 2], ["Wi-Fi", 5], ["Contact", 4], ["Location", 4], ["Internal link", 5]]
    },
    deepDive: {
      figureTitle: "Local QR library model",
      figureCaption: "Generate, scan, save, favorite, and export QR codes without making every code a cloud record.",
      figureStats: [["History", "Recent scans"], ["Favorites", "Reusable codes"], ["On device", "Private storage"]],
      comparisonTitle: "QR storage patterns",
      comparisonColumns: ["Pattern", "Benefit", "Privacy risk", "SnapQR approach"],
      comparisonRows: [
        ["Screenshot folder", "Simple capture", "Hard to search", "Use labeled history"],
        ["Web generator", "Quick one-off", "Content leaves device", "Use local generation"],
        ["Cloud dashboard", "Team management", "Account dependency", "Only if needed"],
        ["Local QR app", "Private reuse", "Single-device library", "Best everyday default"]
      ]
    }
  }
);

const woodworkingSeoBatch = [
  {
    slug: "plywood-grades-explained-for-woodworkers",
    category: "CutList",
    title: "Plywood Grades Explained for Woodworkers (A, B, C, D)",
    description: "Plywood grades A, B, C, and D explained for woodworking: face and back grades, what to buy for cabinets vs hidden parts, and how grade affects cost and finish.",
    kicker: "Materials",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["What Plywood Grades Actually Mean", "Plywood is graded by the quality of its face and back veneers, usually with two letters like A-C. The first letter is the better face you will show; the second is the back. A is smooth and nearly defect-free, B allows minor repairs, C permits knots and small splits, and D allows the most defects. Understanding the pair tells you which side faces out and how much finishing work a sheet will need."],
      ["Choosing a Grade by Where the Part Shows", "Match grade to visibility. Cabinet doors, finished ends, and anything seen up close want an A or B face. Shelves and interior panels can drop to a B or C back. Utility parts, subfloors, and hidden structure can use C-D or sheathing grade. Paying for an A face on a part nobody sees is wasted money, while a rough face on a visible door means hours of filling."],
      ["Hardwood Plywood vs Softwood Plywood Grades", "Hardwood plywood (birch, oak, maple) uses letter or number grades focused on appearance for furniture and cabinets. Softwood plywood (pine, fir) is graded more for construction. For cut-list planning, the key is that cabinet-grade hardwood plywood gives cleaner edges and faces, while construction-grade softwood is cheaper but rougher and more prone to voids."],
      ["How Grade Affects Cutting and Waste", "Lower grades hide voids and patches that can appear on a cut edge or tear out under the blade. A higher face grade with a solid core cuts cleaner and shows fewer surprises, which matters when a cut list relies on every panel coming out usable. Budget grade can still work if you plan extra material for defects."],
      ["A Simple Buying Rule", "Buy the lowest grade that still looks right for the job. Use one good sheet for visible parts and a cheaper sheet for hidden ones, then plan the cut list so visible parts come from the better stock. That split keeps cost down without compromising the finished look."]
    ],
    checklist: ["Read the face and back grade pair before buying.", "Use A or B faces for visible doors and ends.", "Drop to C-D for hidden structure to save money.", "Expect more defects and tearout on lower grades.", "Split visible and hidden parts across two grades."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Plywood grade by use",
      comparisonColumns: ["Grade", "Look", "Best use", "Cost"],
      comparisonRows: [
        ["A / A-B", "Smooth, few defects", "Visible doors, finished ends", "Highest"],
        ["B / B-C", "Minor repairs", "Shelves, semi-visible parts", "Mid"],
        ["C-D", "Knots, patches", "Hidden structure, backs", "Low"],
        ["Sheathing", "Rough", "Subfloor, utility", "Lowest"]
      ],
      faqs: [
        ["What does a plywood grade like A-C mean?", "The first letter is the face quality (A is best) and the second is the back. A-C means a smooth front and a rougher back with knots allowed."],
        ["What grade of plywood is best for cabinets?", "Cabinet-grade hardwood plywood with an A or B face for visible parts, and a B-C or C back for interior panels and shelves."],
        ["Is cabinet-grade plywood worth the cost?", "For visible furniture and cabinets, yes. It cuts cleaner, shows fewer voids, and needs less finishing than construction-grade plywood."],
        ["Can I mix plywood grades in one project?", "Yes, and you should. Use a better grade for visible parts and a cheaper grade for hidden structure to control cost."],
        ["Does plywood grade affect cutting?", "Yes. Lower grades have more voids and patches that can tear out or appear on a cut edge, so plan extra material for defects."]
      ],
      sources: [
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Plan how many sheets you need once you have chosen a plywood grade."],
        ["Learn: plywood cutting optimization", "/learn/plywood-cutting-optimization/", "Method for laying out parts on graded sheets with low waste."]
      ]
    }
  },
  {
    slug: "how-to-avoid-tearout-cutting-plywood",
    category: "CutList",
    title: "How to Avoid Tearout When Cutting Plywood",
    description: "Stop plywood tearout and splintering: blade choice, scoring, tape, zero-clearance support, and feed-rate tips for clean edges on every cut.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Why Plywood Tears Out", "Tearout happens when the blade lifts and splinters the thin face veneer instead of slicing it cleanly. It is worst where teeth exit the surface: the bottom face on a table saw, the top face on a circular saw or track saw. Thin veneers, dull blades, and fast feed rates all make it worse. The fixes all aim to support the veneer fibers so they cannot lift."],
      ["Use a Fine-Tooth Blade", "A blade with more teeth (60-80 on a 10-inch saw, or a dedicated plywood/laminate blade) takes smaller bites and leaves a cleaner edge. A general-purpose ripping blade with few teeth is fast but tears veneer. A sharp fine-tooth blade is the single biggest improvement for clean plywood cuts."],
      ["Score the Cut Line", "Scoring the veneer before the full cut severs the surface fibers so they cannot splinter. On a track saw, a light scoring pass along the rail does this. By hand, a knife scored along a straightedge on the cut line works. The main cut then follows the pre-cut line cleanly."],
      ["Support the Exit Face", "A zero-clearance insert or a sacrificial backer board supports the veneer right where the blade exits. With no gap under the cut, the fibers have nothing to splinter into. Painter's tape over the cut line adds light support and is a quick help on a circular saw."],
      ["Mind Blade Direction and Feed", "Put the good face where teeth enter: up on a table saw, down on a circular or track saw. Feed steadily without forcing, and let a sharp blade do the work. Rushing a cut or backing up mid-cut both invite tearout. Slow, supported, sharp: that is the whole formula."]
    ],
    checklist: ["Use a sharp fine-tooth or plywood blade.", "Score the veneer before the main cut.", "Support the exit face with zero-clearance or a backer.", "Put the good face where teeth enter the wood.", "Feed steadily and never force the cut."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Tearout fixes ranked",
      comparisonColumns: ["Fix", "Effort", "Effect", "Best for"],
      comparisonRows: [
        ["Fine-tooth blade", "Low", "Large", "All cuts"],
        ["Zero-clearance support", "Medium", "Large", "Table saw"],
        ["Scoring pass", "Low", "Large", "Track saw"],
        ["Painter's tape", "Low", "Moderate", "Circular saw"]
      ],
      faqs: [
        ["Why does plywood splinter when I cut it?", "The blade lifts and tears the thin face veneer as teeth exit the surface, especially with dull or coarse blades and fast feed rates."],
        ["What blade is best for cutting plywood without tearout?", "A sharp fine-tooth blade (60-80 teeth) or a dedicated plywood/laminate blade takes small bites and leaves a clean edge."],
        ["Does painter's tape really reduce tearout?", "Yes, lightly. Tape over the cut line supports surface fibers and helps most on circular-saw cuts."],
        ["Which side tears out, top or bottom?", "Teeth tear the exit face: the bottom on a table saw, the top on a circular or track saw. Put the good face where teeth enter."],
        ["What is a zero-clearance insert?", "A throat plate with no gap around the blade, so it supports the veneer right at the cut and prevents splintering underneath."]
      ],
      sources: [
        ["Guide: how to cut plywood efficiently", "/guides/how-to-cut-plywood-efficiently/", "Full method for breaking down sheets with clean, accurate cuts."],
        ["Learn: saw kerf explained", "/learn/saw-kerf-explained/", "How blade width and cut quality affect your parts."]
      ]
    }
  },
  {
    slug: "baltic-birch-vs-cabinet-grade-plywood",
    category: "CutList",
    title: "Baltic Birch vs Cabinet-Grade Plywood: Which to Use",
    description: "Baltic birch vs standard cabinet-grade plywood: core voids, ply count, strength, edges, and cost. See which plywood to choose for drawers, jigs, and cabinets.",
    kicker: "Materials",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["What Makes Baltic Birch Different", "Baltic birch is built from many thin birch plies with no voids, glued into a stable, strong panel. Standard cabinet-grade plywood has fewer, thicker plies and may hide small voids in the core. The extra plies give Baltic birch cleaner edges, more screw-holding strength, and better stability, which is why it is prized for drawers and jigs."],
      ["Edges Are the Big Difference", "Because Baltic birch has many void-free plies, its edges look clean and can be left exposed as a design feature, especially on drawer boxes. Standard plywood edges often show voids and need edge banding to look finished. If a project shows its edges, Baltic birch saves the banding step."],
      ["Strength and Screw Holding", "More plies mean more glue lines and more cross-grain layers, giving Baltic birch better strength and screw retention, particularly on edges. That makes it the go-to for drawer boxes, shop fixtures, and jigs that take repeated stress. Standard plywood is fine for cabinet boxes and panels that are supported and not heavily fastened on edges."],
      ["Sizes and Cost", "Baltic birch often comes in 5x5 foot sheets rather than 4x8, which changes cut-list planning, and it costs more than standard plywood. Cabinet-grade plywood in 4x8 sheets is cheaper and easier to source for large panels. Many shops use Baltic birch for drawers and jigs and standard plywood for cabinet carcasses."],
      ["Choosing Between Them", "Use Baltic birch where edges show, strength matters, or precision counts: drawers, jigs, small boxes. Use cabinet-grade plywood for large carcass panels and anywhere edges will be banded or hidden. Splitting the two by role gives the best result for the money."]
    ],
    checklist: ["Choose Baltic birch where edges show.", "Use it for drawers, jigs, and high-stress parts.", "Use cabinet-grade plywood for large carcass panels.", "Remember Baltic birch is often 5x5, not 4x8.", "Band or hide standard plywood edges."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Baltic birch vs cabinet-grade plywood",
      comparisonColumns: ["Factor", "Baltic birch", "Cabinet-grade", "Edge"],
      comparisonRows: [
        ["Core voids", "None", "Possible", "Baltic birch"],
        ["Edge appearance", "Clean, show-ready", "Often banded", "Baltic birch"],
        ["Screw holding", "Excellent", "Good", "Baltic birch"],
        ["Large panels / cost", "5x5, pricier", "4x8, cheaper", "Cabinet-grade"]
      ],
      faqs: [
        ["Is Baltic birch better than cabinet-grade plywood?", "For drawers, jigs, and exposed edges, yes. It has no voids, cleaner edges, and better screw holding. For large cheap panels, cabinet-grade is more practical."],
        ["Why is Baltic birch used for drawers?", "Its many void-free plies give clean, strong edges that look good exposed and hold screws and joinery well under repeated drawer use."],
        ["What size is Baltic birch plywood?", "It often comes in 5x5 foot sheets rather than the 4x8 of standard plywood, which affects cut-list planning."],
        ["Is Baltic birch worth the extra cost?", "For high-stress or visible-edge parts, yes. For hidden carcass panels, standard cabinet-grade plywood is more cost-effective."],
        ["Can I mix Baltic birch and standard plywood?", "Yes. Many shops use Baltic birch for drawers and jigs and cabinet-grade plywood for the carcass."]
      ],
      sources: [
        ["WoodCutTool cut list calculator", "/cut-list-calculator/", "Plan drawer and box parts cut from Baltic birch."],
        ["Templates: drawer box cut list", "/templates/drawer-box-cut-list/", "A starting drawer cut list that suits Baltic birch."]
      ]
    }
  },
  {
    slug: "how-thick-plywood-for-shelves",
    category: "CutList",
    title: "How Thick Should Plywood Be for Shelves?",
    description: "Plywood shelf thickness guide: 1/2 vs 3/4 inch, span limits, load, and sag. See what thickness to use for closet, garage, and bookshelf shelves.",
    kicker: "Materials",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Thickness Depends on Span and Load", "There is no single right thickness; it depends on how far the shelf spans unsupported and how much it carries. A short shelf can be thin, a long one needs to be thick or supported. The two enemies are deflection (sag) under load and outright failure. Choose thickness and support together, not in isolation."],
      ["3/4 Inch Is the Workhorse", "Three-quarter-inch plywood is the default for most shelving: bookcases, cabinets, and garage shelves up to roughly 30-36 inches of unsupported span with moderate load. It resists sag well and holds fasteners. If you are unsure, 3/4 inch is rarely wrong for a general shelf."],
      ["When 1/2 Inch Is Enough", "Half-inch plywood works for short spans, light loads, or shelves with a front edge or cleat that stiffens them. Closet shelves under 24 inches, display shelves for light items, and shelves with support every couple of feet can use 1/2 inch and save weight and cost."],
      ["Fighting Sag on Long Shelves", "For spans beyond about 36 inches, even 3/4 inch sags under books. Fixes include adding a center support, gluing a hardwood edge to stiffen the front, doubling the shelf thickness, or shortening the span. A 1-inch-deep solid-wood front edge dramatically increases stiffness for little material."],
      ["Plan Thickness Into the Cut List", "Decide thickness before laying out the cut list, because it changes how shelves nest on a sheet and how many sheets you need. Mixing 3/4-inch load shelves with 1/2-inch light shelves in the same project is fine; just track which parts come from which sheet."]
    ],
    checklist: ["Match thickness to span and load, not habit.", "Use 3/4 inch as the default shelf thickness.", "Use 1/2 inch only for short or supported shelves.", "Add an edge or center support for long spans.", "Set thickness before building the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Shelf thickness by span",
      comparisonColumns: ["Span", "Thickness", "Note", "Support"],
      comparisonRows: [
        ["Under 24 in", "1/2 in", "Light loads", "None needed"],
        ["24-36 in", "3/4 in", "General use", "Optional edge"],
        ["36-48 in", "3/4 in + edge", "Books, tools", "Front edge or center"],
        ["Over 48 in", "Double or support", "Heavy", "Center support"]
      ],
      faqs: [
        ["How thick should plywood shelves be?", "Use 3/4 inch for most shelves up to about 36 inches of span. Use 1/2 inch only for short or supported shelves, and add support or an edge beyond 36 inches."],
        ["Will 1/2 inch plywood sag as a shelf?", "Over short spans with light loads, no. Over 24-30 inches or under books, it will sag and 3/4 inch or support is better."],
        ["How do I stop a long shelf from sagging?", "Add a center support, glue a solid-wood front edge to stiffen it, double the thickness, or shorten the span."],
        ["Is 3/4 inch plywood strong enough for a bookshelf?", "Yes, up to about 36 inches of span. Beyond that, add a stiffening front edge or a center support."],
        ["Does a front edge really help shelf stiffness?", "Yes. A solid-wood front edge a inch or so deep greatly increases stiffness for very little extra material."]
      ],
      sources: [
        ["Templates: closet shelving cut list", "/templates/closet-shelving-cut-list/", "Shelf depths and supports for a closet system."],
        ["Learn: how many sheets of plywood do I need", "/learn/how-many-sheets-of-plywood-do-i-need/", "Turn shelf sizes into a sheet count."]
      ]
    }
  },
  {
    slug: "plywood-shelf-span-and-sag-guide",
    category: "CutList",
    title: "Plywood Shelf Span and Sag: A Practical Guide",
    description: "How far can a plywood shelf span before it sags? Practical span limits by thickness and load, plus fixes like edging, supports, and shorter bays.",
    kicker: "Planning",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Span Is the Number That Matters", "Sag is governed mostly by unsupported span: the distance between supports. Double the span and deflection grows dramatically, far faster than the length suggests. The practical lesson is that shortening a bay, or adding one support in the middle, helps more than adding thickness. Plan supports first, thickness second."],
      ["Typical Span Limits", "As a rough guide for 3/4-inch plywood under household loads: up to about 30-36 inches spans comfortably, 36-42 inches starts to need a stiffening edge, and beyond 42-48 inches wants a center support. Heavier loads like books or tools pull every number shorter. These are starting points to verify against your real load."],
      ["The Power of a Front Edge", "Gluing a solid-wood strip to the front edge of a shelf, even 3/4 by 1-1/2 inches, acts like an I-beam flange and sharply reduces sag. It is the cheapest way to extend a span without thicker plywood or extra supports, and it gives a finished look to the front edge at the same time."],
      ["Designing Bays to Avoid Sag", "When laying out a shelf unit, choose bay widths that keep spans within limits. Two 30-inch bays sag far less than one 60-inch shelf, and the divider gives a place to fasten. If the look calls for a long shelf, plan a hidden center support or a thicker, edged shelf from the start."],
      ["Check It in the Cut List", "Span decisions change shelf dimensions, divider counts, and edge pieces, all of which belong in the cut list before you buy material. Lock the bay widths and supports first, then lay out the parts so the plan reflects the real, sag-free design."]
    ],
    checklist: ["Treat span as the main driver of sag.", "Keep 3/4-inch shelves under about 36 inches.", "Add a solid-wood front edge to extend spans.", "Split long shelves into shorter bays.", "Bake supports and edges into the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Span fixes compared",
      comparisonColumns: ["Fix", "Material cost", "Sag reduction", "Note"],
      comparisonRows: [
        ["Shorter bay", "Divider", "Large", "Adds fastening point"],
        ["Front edge", "Low", "Large", "Finishes the edge too"],
        ["Center support", "Low", "Large", "Hidden mid-span"],
        ["Thicker shelf", "Higher", "Moderate", "Adds weight"]
      ],
      faqs: [
        ["How far can a 3/4 inch plywood shelf span?", "Roughly 30-36 inches under household loads before noticeable sag. A stiffening front edge or center support extends it further."],
        ["Does thickness or span matter more for sag?", "Span matters more. Doubling the span increases sag far more than the equivalent change in thickness, so supports beat thicker plywood."],
        ["What is the cheapest way to stop shelf sag?", "A solid-wood front edge. It acts like a beam flange and sharply reduces sag for very little material."],
        ["Should I use one long shelf or two short ones?", "Two shorter bays sag far less and give a divider to fasten to. Use one long shelf only with an edge or center support."],
        ["How do I plan shelves to avoid sag?", "Set bay widths within span limits, add edges or supports as needed, then build the cut list around that sag-free design."]
      ],
      sources: [
        ["Templates: garage shelving cut list", "/templates/garage-shelving-cut-list/", "Heavy-duty shelving with sag-aware spans."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out shelves and dividers on sheets."]
      ]
    }
  },
  {
    slug: "cabinet-carcass-construction-basics",
    category: "CutList",
    title: "Cabinet Carcass Construction Basics for Beginners",
    description: "Cabinet carcass basics: sides, top, bottom, back, and shelves, how the box goes together, and how to plan the panels into a clean plywood cut list.",
    kicker: "Cabinets",
    readTime: "10 min",
    accent: "cutlist",
    sections: [
      ["What a Carcass Is", "The carcass is the box: two sides, a top and bottom (or stretchers), a back, and any fixed shelves. Everything else, doors, drawers, face frame, hangs on or sits inside it. Get the carcass square and the right size and the rest follows. Most cabinet cut lists start by listing these carcass panels first."],
      ["Sides Drive the Dimensions", "The two side panels set the cabinet's height and depth. Their height is the finished cabinet height (minus top and bottom thickness depending on joinery), and their depth is the cabinet depth minus the door and face-frame allowance. Get the sides right and the box is most of the way there."],
      ["Joining Top, Bottom, and Back", "The top and bottom (or stretchers on a base cabinet) tie the sides together and set the width. They are usually joined with dados, screws, or pocket holes. The back panel, often 1/4-inch plywood in a rabbet or groove, keeps the box square and adds rigidity. A loose or missing back lets a cabinet rack out of square."],
      ["Allowing for Joinery in the Cut List", "Panel sizes depend on the joinery: a dado-and-rabbet box cuts parts differently than a butt-jointed, screwed box. Decide the joinery first, then size the panels so the assembled box hits the target dimensions. This is the single most common source of cabinet cut-list errors."],
      ["From Carcass to Cut List", "Once you know the box dimensions and joinery, listing the parts is straightforward: 2 sides, top and bottom, back, fixed shelves, plus any nailers or stretchers. Group identical parts, set kerf, and lay them on sheets. A template gets you a working list fast."]
    ],
    checklist: ["List the carcass panels before anything else.", "Let the side panels set height and depth.", "Use a back panel to keep the box square.", "Choose joinery before sizing the panels.", "Group identical carcass parts in the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Carcass parts at a glance",
      comparisonColumns: ["Part", "Sets", "Typical material", "Note"],
      comparisonRows: [
        ["Sides (2)", "Height, depth", "3/4 in plywood", "Drive dimensions"],
        ["Top / bottom", "Width", "3/4 in plywood", "Tie sides together"],
        ["Back", "Squareness", "1/4 in plywood", "In a rabbet/groove"],
        ["Fixed shelf", "Rigidity", "3/4 in plywood", "Optional"]
      ],
      faqs: [
        ["What is a cabinet carcass?", "The basic box: two sides, top and bottom or stretchers, a back, and fixed shelves. Doors, drawers, and the face frame attach to it."],
        ["What thickness plywood for a cabinet carcass?", "Usually 3/4 inch for the sides, top, bottom, and shelves, with a 1/4-inch back panel in a rabbet or groove."],
        ["How do I keep a cabinet box square?", "Fit a back panel into a rabbet or groove. It locks the box square and adds rigidity that a loose back cannot."],
        ["Why does joinery change my cut list?", "Dados, rabbets, and butt joints each require different panel sizes to reach the same finished box, so decide joinery before sizing parts."],
        ["What is the fastest way to plan a cabinet cut list?", "Start from a cabinet template, set your dimensions and joinery, then lay the parts out on sheets with a calculator."]
      ],
      sources: [
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "A base and wall cabinet cut list to start from."],
        ["Learn: how to read a cut list", "/learn/how-to-read-a-cut-list/", "Understand the panel list before you cut."]
      ]
    }
  },
  {
    slug: "face-frame-vs-frameless-cabinets",
    category: "CutList",
    title: "Face Frame vs Frameless Cabinets: Which to Build",
    description: "Face frame vs frameless (European) cabinets compared: strength, access, cost, and cut-list impact. See which cabinet style suits your project and skills.",
    kicker: "Cabinets",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Two Ways to Build a Cabinet", "Face-frame cabinets have a solid-wood frame on the front of the box that doors and drawers mount to. Frameless (European) cabinets skip the frame; doors mount directly to the box sides. Both are strong and common; the choice affects look, access, hardware, and how you plan the cut list."],
      ["Face Frame: Traditional and Forgiving", "The face frame stiffens the box, hides panel edges, and forgives small carcass inaccuracies because the frame sets the openings. It is the traditional American style. The trade-offs are a little less interior access and extra solid-wood parts to mill and join, which add to the cut list and build time."],
      ["Frameless: Modern and Accessible", "Frameless cabinets give full access to the interior and a clean, modern look, with slightly more usable space. They rely on precise carcass construction and edge banding since panel edges show. There is no face frame to cut, but the panels must be accurate and the edges finished."],
      ["Cut-List Differences", "A face-frame cut list adds solid-wood rails and stiles plus the plywood box. A frameless cut list is mostly plywood panels with edge banding. Frameless demands tighter panel accuracy; face frame demands extra solid-wood milling. Knowing which you are building changes the parts list from the start."],
      ["Choosing for Your Project", "Pick face frame for a traditional look, a forgiving build, and easy hardware. Pick frameless for modern style, maximum access, and fewer solid-wood parts, if you can cut accurately and band edges. Many beginners find face frame more forgiving; many modern kitchens use frameless."]
    ],
    checklist: ["Decide the style before listing parts.", "Add rails and stiles for face-frame builds.", "Plan edge banding for frameless panels.", "Hold tighter panel accuracy on frameless.", "Match the style to your tools and skills."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Face frame vs frameless",
      comparisonColumns: ["Factor", "Face frame", "Frameless", "Edge"],
      comparisonRows: [
        ["Look", "Traditional", "Modern", "Preference"],
        ["Interior access", "Slightly less", "Full", "Frameless"],
        ["Build forgiveness", "More", "Less", "Face frame"],
        ["Extra parts", "Solid-wood frame", "Edge banding", "Depends"]
      ],
      faqs: [
        ["What is the difference between face frame and frameless cabinets?", "Face-frame cabinets have a solid-wood frame on the box front; frameless cabinets mount doors directly to the box with no frame."],
        ["Are frameless cabinets stronger than face frame?", "Both are strong. Face frames add front stiffness and forgive small errors; frameless relies on precise carcass construction for its strength."],
        ["Which is cheaper to build, face frame or frameless?", "Frameless saves the solid-wood frame but needs edge banding and accuracy. Face frame adds frame parts. Costs are often similar; it depends on materials."],
        ["Which cabinet style is easier for beginners?", "Face frame is generally more forgiving because the frame sets the openings and hides small carcass inaccuracies."],
        ["Does cabinet style change the cut list?", "Yes. Face frame adds rails and stiles; frameless is mostly banded plywood panels with tighter accuracy required."]
      ],
      sources: [
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "Start a cabinet cut list for either style."],
        ["Compare: plywood vs MDF", "/compare/plywood-vs-mdf/", "Choose panel material for doors and boxes."]
      ]
    }
  },
  {
    slug: "how-to-square-a-cabinet-box",
    category: "CutList",
    title: "How to Square a Cabinet Box Every Time",
    description: "How to get a cabinet box square: measure the diagonals, use the back panel, clamp and check, so doors and drawers fit and the cabinet sits flat.",
    kicker: "Technique",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Why Square Matters", "An out-of-square box means doors that do not align, drawers that bind, and cabinets that do not sit flat together. Square is not optional; it is what makes the rest of the build work. The good news is that squaring a box is simple if you check it before the glue or fasteners set."],
      ["Measure the Diagonals", "The fastest square check is to measure both diagonals of the box. If they are equal, the box is square; if not, it is racked. Adjust by gently pushing the long diagonal corners together until the two measurements match. This works on any rectangle and needs only a tape measure."],
      ["Let the Back Panel Set It", "A back panel cut perfectly square and fitted into a rabbet or groove forces the whole box square as you fasten it. This is the most reliable method: cut the back accurately, push the box to match it, and fasten. The back then holds the box square permanently."],
      ["Clamp, Check, Then Fasten", "Dry-clamp the box, check the diagonals, adjust, and only then fasten. Fastening first locks in any racking. Cabinet clamps or a strap clamp pull the box together while you verify square. Re-check after fastening because driving screws can shift things slightly."],
      ["Build Squareness Into the Parts", "Square assembly starts with square parts. Panels cut with parallel sides and accurate dimensions go together square; panels cut crooked fight you the whole way. Accurate cutting, from a good cut list and a square saw setup, is the real foundation of a square box."]
    ],
    checklist: ["Measure both diagonals to check square.", "Adjust until the diagonals match.", "Use a square back panel to lock the box.", "Dry-clamp and check before fastening.", "Cut accurate, square parts to begin with."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Squaring methods",
      comparisonColumns: ["Method", "Tools", "Reliability", "Note"],
      comparisonRows: [
        ["Diagonal check", "Tape measure", "High", "Works on any box"],
        ["Square back panel", "Accurate back", "Highest", "Holds it permanently"],
        ["Framing square", "Square", "Moderate", "Good for corners"],
        ["Eyeball", "None", "Low", "Not for cabinets"]
      ],
      faqs: [
        ["How do I check if a cabinet box is square?", "Measure both diagonals. Equal diagonals mean a square box; unequal means it is racked and needs adjusting before fastening."],
        ["How does a back panel square a cabinet?", "A perfectly square back fitted into a rabbet or groove forces the box to match it as you fasten, holding it square permanently."],
        ["Why is my cabinet out of square?", "Usually crooked parts or fastening before checking diagonals. Cut accurate parts and verify square while dry-clamped."],
        ["Can I fix an out-of-square box after gluing?", "Only slightly, before glue sets, by adjusting the diagonals. After it cures, racking is locked in, so check first."],
        ["Do drawers need a square box?", "Yes. Out-of-square boxes make drawers bind and doors misalign, so squaring is essential before installing hardware."]
      ],
      sources: [
        ["Learn: how to read a cut list", "/learn/how-to-read-a-cut-list/", "Accurate parts are the basis of a square box."],
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "Start with accurately sized carcass panels."]
      ]
    }
  },
  {
    slug: "melamine-vs-laminate-for-cabinets",
    category: "CutList",
    title: "Melamine vs Laminate for Cabinets: What to Know",
    description: "Melamine vs high-pressure laminate for cabinets: durability, cost, cutting, and edges. See which surface fits your cabinet project and how to cut it cleanly.",
    kicker: "Materials",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Two Surfaced Panel Options", "Melamine is a thermally fused resin surface on a particleboard or MDF core, sold as ready-to-use panels. High-pressure laminate (HPL) is a separate sheet glued onto a substrate. Both give a durable, wipe-clean cabinet surface, but they differ in cost, durability, and how you work with them."],
      ["Melamine: Ready and Affordable", "Melamine panels come pre-surfaced, so you cut them to size and build, no laminating step. They are affordable and consistent, common in cabinet interiors and budget builds. The surface is durable for everyday use but can chip on cut edges and is less tough than HPL for heavy wear."],
      ["Laminate: Tougher, More Work", "HPL is harder and more wear-resistant, good for countertops and high-traffic surfaces, but you glue it to a substrate yourself, which adds steps and skill. For cabinet boxes it is often overkill; for work surfaces and heavy-use fronts it earns its extra effort."],
      ["Cutting Surfaced Panels Cleanly", "Both chip on cut edges without care. Use a fine-tooth or specific melamine/laminate blade, score the cut, support the exit face, and consider a scoring blade on a table saw. Clean cuts matter because chips on a visible edge are hard to hide. Edge banding covers the cut edges on the finished piece."],
      ["Planning the Cut List", "Melamine usually comes in standard sheet sizes, so it lays out like plywood in a cut list, with attention to which face shows and where edges will be banded. Plan banding into the part sizes and choose blade and support to keep the chip-prone edges clean."]
    ],
    checklist: ["Use melamine for affordable, ready surfaces.", "Use HPL for high-wear work surfaces.", "Cut with a fine-tooth or laminate blade.", "Score and support edges to avoid chipping.", "Plan edge banding into part sizes."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Melamine vs laminate",
      comparisonColumns: ["Factor", "Melamine", "Laminate (HPL)", "Edge"],
      comparisonRows: [
        ["Ready to use", "Yes", "Glue it yourself", "Melamine"],
        ["Durability", "Good", "Tougher", "Laminate"],
        ["Cost", "Lower", "Higher + labor", "Melamine"],
        ["Edge chipping", "Prone", "Prone", "Tie"]
      ],
      faqs: [
        ["What is the difference between melamine and laminate?", "Melamine is a resin surface fused to a board and sold ready to use; high-pressure laminate is a separate sheet you glue to a substrate."],
        ["Is melamine good for cabinets?", "Yes, especially for interiors and budget builds. It is affordable, consistent, and wipe-clean, though it can chip on cut edges."],
        ["How do I cut melamine without chipping?", "Use a fine-tooth or melamine blade, score the cut line, support the exit face, and band the visible edges afterward."],
        ["Is laminate better than melamine?", "Laminate is tougher and better for high-wear surfaces, but it requires gluing to a substrate. For cabinet boxes, melamine is usually enough."],
        ["Can I edge-band melamine?", "Yes. Edge banding covers the chip-prone cut edges and gives a finished look, so plan it into your part sizes."]
      ],
      sources: [
        ["Compare: MDF vs particle board", "/compare/mdf-vs-particle-board/", "Understand the cores under melamine surfaces."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out surfaced panels like sheet goods."]
      ]
    }
  },
  {
    slug: "edge-banding-plywood-edges-guide",
    category: "CutList",
    title: "Edge Banding Plywood Edges: A Beginner's Guide",
    description: "How to edge band plywood: iron-on vs glue-on banding, trimming, and where edges show. Hide plywood plies for a finished cabinet and shelf look.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Why Band Plywood Edges", "Cut plywood shows its layered plies and any voids on the edge, which looks unfinished and can splinter. Edge banding covers the edge with a thin strip of matching wood veneer or PVC, giving a clean, finished look and protecting the edge. Anywhere an edge shows on a cabinet or shelf is a candidate for banding."],
      ["Iron-On vs Glue-On Banding", "Iron-on veneer banding has heat-activated glue on the back; you press it with a household iron and it bonds. It is easy and cheap, ideal for beginners. Glue-on and PVC banding (often applied with an edgebander) are more durable and used in production. For most DIY work, iron-on veneer is the go-to."],
      ["Applying and Trimming", "Cut the banding slightly long and wide, iron or glue it on, then trim the overhang flush with a banding trimmer, sharp chisel, or sanding block. Work carefully at corners and ease the edges lightly so they are smooth. Clean trimming is what separates a tidy job from a rough one."],
      ["Where to Band and Where to Skip", "Band edges that show: shelf fronts, cabinet side fronts, door and drawer edges if not solid-wood. Skip edges that are hidden inside the carcass or covered by a face frame. Banding everything wastes time and material; band only what the eye will see."],
      ["Plan Banding Into the Cut List", "Banding adds a small amount to a part's finished width, and it is a step to schedule. Note which edges of which parts get banded in your cut list so you cut to the right size and do not forget an edge after assembly, when it is harder to reach."]
    ],
    checklist: ["Band any plywood edge that shows.", "Use iron-on veneer banding for easy DIY jobs.", "Trim the overhang flush and ease the edges.", "Skip hidden or frame-covered edges.", "Note banded edges in the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Edge banding options",
      comparisonColumns: ["Type", "Ease", "Durability", "Best for"],
      comparisonRows: [
        ["Iron-on veneer", "Easy", "Good", "DIY cabinets"],
        ["PVC banding", "Harder", "Tough", "Production"],
        ["Solid-wood edge", "More work", "Toughest", "Show edges"],
        ["No banding", "None", "Low", "Hidden edges"]
      ],
      faqs: [
        ["What is edge banding for plywood?", "A thin strip of veneer or PVC applied to a cut plywood edge to cover the plies, giving a finished look and protecting the edge."],
        ["How do I apply iron-on edge banding?", "Cut it slightly oversize, press it on with a household iron to activate the glue, then trim the overhang flush and ease the edges."],
        ["Do I need to band every plywood edge?", "No. Band only edges that show. Skip edges hidden inside the carcass or covered by a face frame."],
        ["Is iron-on or glue-on banding better?", "Iron-on veneer is easiest for DIY. PVC and glue-on are more durable and common in production. Solid-wood edges are toughest of all."],
        ["Does edge banding change my part sizes?", "Slightly. Banding adds a little to the finished edge, so note banded edges in the cut list and account for it."]
      ],
      sources: [
        ["Templates: bookcase cut list", "/templates/bookcase-cut-list/", "Shelf and side parts with edges that show."],
        ["Compare: plywood vs MDF", "/compare/plywood-vs-mdf/", "Edge behavior differs by panel material."]
      ]
    }
  },
  {
    slug: "cut-list-for-base-cabinets",
    category: "CutList",
    title: "Cut List for Base Cabinets: Parts and Sizes",
    description: "A base cabinet cut list: sides, bottom, stretchers, back, shelf, and toe kick with typical sizes. Plan kitchen base cabinet plywood parts the right way.",
    kicker: "Cabinets",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Standard Base Cabinet Dimensions", "Most kitchen base cabinets are about 34-1/2 inches tall (to fit a 36-inch counter with a 1-1/2-inch top), 24 inches deep, and a chosen width. Those targets set the panel sizes. Starting from standard dimensions keeps your cabinets compatible with counters, appliances, and standard hardware."],
      ["The Core Panels", "A base cabinet needs two sides, a bottom, a back, and usually top stretchers rather than a full top (the counter goes on top). Sizes follow from the cabinet dimensions and joinery: sides set height and depth, the bottom and stretchers set width, and the back keeps it square. Add an adjustable shelf if wanted."],
      ["The Toe Kick", "Base cabinets sit on a recessed toe kick, usually about 4 inches tall and set back 3 inches, so you can stand close to the counter. The toe kick can be part of the sides (notched) or a separate base platform the boxes sit on. Decide which method before cutting, as it changes the side panel shape."],
      ["A Typical Parts List", "For one 24-inch-wide base cabinet in 3/4-inch plywood with a 1/4-inch back: two sides at depth by height, one bottom, two top stretchers, a back panel, an optional shelf, plus toe-kick parts. Multiply by the number of cabinets and batch identical parts so they cut together cleanly."],
      ["From List to Sheets", "Group the repeated parts, set your kerf, and lay them out to see how many sheets a run of base cabinets needs. A template gives you the structure; adjust widths to your kitchen and let the calculator pack the panels onto sheets."]
    ],
    checklist: ["Start from standard 34-1/2 by 24 inch dimensions.", "List sides, bottom, stretchers, back, and shelf.", "Decide the toe-kick method before cutting.", "Batch identical parts across cabinets.", "Lay the parts on sheets to get a sheet count."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Base cabinet parts (one 24-inch cabinet)",
      comparisonColumns: ["Part", "Qty", "Material", "Sets"],
      comparisonRows: [
        ["Side", "2", "3/4 in plywood", "Height, depth"],
        ["Bottom", "1", "3/4 in plywood", "Width"],
        ["Top stretcher", "2", "3/4 in plywood", "Width, racking"],
        ["Back", "1", "1/4 in plywood", "Square"]
      ],
      faqs: [
        ["What are the standard base cabinet dimensions?", "About 34-1/2 inches tall and 24 inches deep, in a chosen width, so a 1-1/2-inch counter lands at 36 inches."],
        ["What parts are in a base cabinet cut list?", "Two sides, a bottom, top stretchers, a back, an optional shelf, and toe-kick parts, sized from the cabinet dimensions and joinery."],
        ["How tall is a kitchen toe kick?", "Usually about 4 inches tall and set back about 3 inches, either notched into the sides or built as a separate base platform."],
        ["Do base cabinets need a full top?", "No. They use top stretchers because the countertop spans the top. A full top is unnecessary and wastes material."],
        ["How many sheets for a run of base cabinets?", "It depends on widths and counts. Batch identical parts and lay them out on sheets with a calculator to get the number."]
      ],
      sources: [
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "A base and wall cabinet starting cut list."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Pack base cabinet panels onto sheets."]
      ]
    }
  },
  {
    slug: "cut-list-for-wall-cabinets",
    category: "CutList",
    title: "Cut List for Wall Cabinets: Parts and Sizes",
    description: "A wall cabinet cut list: sides, top, bottom, back, shelves, and nailer with typical sizes. Plan upper kitchen cabinet plywood parts cleanly.",
    kicker: "Cabinets",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Standard Wall Cabinet Dimensions", "Wall (upper) cabinets are commonly 30, 36, or 42 inches tall, 12 inches deep, and a chosen width, mounted so the bottom clears the counter and backsplash. Unlike base cabinets, they have a full top and bottom because nothing sits on them. Standard depths keep them clear of the counter below."],
      ["The Core Panels", "A wall cabinet needs two sides, a top, a bottom, a back, adjustable shelves, and a nailer (a rail at the back top for screwing into studs). Sides set height and depth; top and bottom set width; the back squares the box and helps carry weight to the wall through the nailer."],
      ["The Hanging Nailer", "Because wall cabinets carry their load into the wall, a sturdy nailer or hanging rail at the back top is essential. It gives a solid place to drive screws into studs. Some designs add a bottom rail too. Plan the nailer into the cut list; skipping it risks a cabinet pulling off the wall."],
      ["A Typical Parts List", "For one 30-inch-wide wall cabinet in 3/4-inch plywood with a 1/4-inch back: two sides, a top, a bottom, a back panel, two adjustable shelves, and a nailer. Multiply by your cabinet count and batch identical parts so the run cuts efficiently."],
      ["Planning the Sheets", "Wall cabinet panels are smaller than base panels, so they often nest efficiently. Group repeats, set kerf, and lay them out to count sheets. A template plus a calculator turns a row of uppers into a tidy sheet plan quickly."]
    ],
    checklist: ["Use 12-inch depth and a standard height.", "Include a full top and bottom.", "Add a sturdy hanging nailer at the back.", "List shelves as adjustable parts.", "Batch repeats and lay out on sheets."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Wall cabinet parts (one 30-inch cabinet)",
      comparisonColumns: ["Part", "Qty", "Material", "Sets"],
      comparisonRows: [
        ["Side", "2", "3/4 in plywood", "Height, depth"],
        ["Top / bottom", "2", "3/4 in plywood", "Width"],
        ["Shelf", "2", "3/4 in plywood", "Storage"],
        ["Nailer", "1", "3/4 in plywood", "Wall mounting"]
      ],
      faqs: [
        ["What depth are wall cabinets?", "Usually 12 inches deep, so they clear the counter below, with heights of 30, 36, or 42 inches and a chosen width."],
        ["What parts are in a wall cabinet cut list?", "Two sides, a top, a bottom, a back, adjustable shelves, and a hanging nailer, sized from the cabinet dimensions."],
        ["Why do wall cabinets need a nailer?", "The nailer is a back rail that gives a solid place to screw into wall studs, carrying the cabinet's load safely into the wall."],
        ["Do wall cabinets have a full top?", "Yes, unlike base cabinets, because nothing sits on top of them. They get both a full top and a full bottom."],
        ["How many shelves go in a wall cabinet?", "Typically one to two adjustable shelves for a 30-36 inch cabinet, more for taller ones, planned as adjustable parts in the cut list."]
      ],
      sources: [
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "Base and wall cabinet cut list to start from."],
        ["Learn: how many sheets of plywood do I need", "/learn/how-many-sheets-of-plywood-do-i-need/", "Turn the parts into a sheet count."]
      ]
    }
  },
  {
    slug: "plywood-needed-for-a-kitchen",
    category: "CutList",
    title: "How Much Plywood Do You Need for a Kitchen?",
    description: "Estimate plywood for a kitchen remodel: how to count sheets for base and wall cabinets, drawers, and panels, plus waste allowance and a quick method.",
    kicker: "Estimating",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Why a Rough Estimate Helps First", "Before a detailed cut list, a rough sheet estimate tells you the order of magnitude and the budget. A typical cabinet run uses more plywood than people expect once you count sides, bottoms, shelves, backs, and drawer parts. A first estimate prevents the surprise of running short mid-project."],
      ["Estimate by Cabinet Count", "A quick method is per-cabinet averages: a base cabinet uses roughly one sheet of 3/4-inch plywood including its share of drawers, and a wall cabinet a bit less. Backs come from thinner stock. Multiply your cabinet count by these averages for a starting sheet number, then refine with a real cut list."],
      ["Don't Forget Drawers, Backs, and Panels", "Drawer boxes, end panels, fillers, and toe kicks add up. Drawers in particular consume more plywood than expected across a kitchen. Add thinner sheets for backs and drawer bottoms. Counting only the cabinet boxes underestimates the total; include every part category."],
      ["Add a Waste Allowance", "Real layouts never use 100 percent of a sheet. Add roughly 15-20 percent for kerf, offcuts, grain direction, and the occasional defect or mistake. A kitchen-sized project benefits from a modest buffer so one bad cut does not mean another trip for material."],
      ["Refine With a Real Cut List", "The estimate gets you to a budget and a shopping plan; a real cut list gets you the exact number. Enter every part, set kerf, and lay them on sheets to replace the rough average with a precise count before you buy."]
    ],
    checklist: ["Start with a rough per-cabinet estimate.", "Count base and wall cabinets separately.", "Add drawers, backs, panels, and toe kicks.", "Include a 15-20 percent waste allowance.", "Refine the number with a real cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Rough plywood estimate per cabinet",
      comparisonColumns: ["Cabinet type", "3/4 in sheets", "Thin sheets", "Note"],
      comparisonRows: [
        ["Base cabinet", "~1", "Share of back", "Includes drawers"],
        ["Wall cabinet", "~0.6", "Share of back", "Smaller panels"],
        ["Tall/pantry", "~1.5-2", "Back", "Large panels"],
        ["Allowance", "+15-20%", "+15-20%", "Waste buffer"]
      ],
      faqs: [
        ["How much plywood does a kitchen need?", "It varies, but roughly one sheet of 3/4-inch plywood per base cabinet including drawers, less per wall cabinet, plus thin sheets for backs, then a 15-20 percent waste buffer."],
        ["How do I estimate plywood for cabinets?", "Multiply cabinet counts by per-cabinet sheet averages, add drawers, backs, and panels, then refine with a real cut list for the exact number."],
        ["Do drawers use a lot of plywood?", "More than people expect. Across a kitchen, drawer boxes and bottoms add up, so include them separately in the estimate."],
        ["How much waste allowance should I add?", "About 15-20 percent for kerf, offcuts, grain direction, and the occasional defect or mistake, so you do not run short."],
        ["Is a rough estimate accurate enough to buy material?", "Use it for budgeting and a first order, then confirm with a detailed cut list before committing to the final purchase."]
      ],
      sources: [
        ["Learn: how many sheets of plywood do I need", "/learn/how-many-sheets-of-plywood-do-i-need/", "Method for turning parts into a sheet count."],
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "A cabinet cut list to refine the estimate."]
      ]
    }
  },
  {
    slug: "how-to-cut-down-plywood-without-a-table-saw",
    category: "CutList",
    title: "How to Cut Down Plywood Without a Table Saw",
    description: "Break down full plywood sheets without a table saw: circular saw and straightedge, track saw, and support tips for straight, safe cuts at home.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["You Don't Need a Table Saw", "Plenty of accurate plywood work happens without a table saw. A circular saw with a straightedge, or a track saw, breaks down full sheets cleanly and safely, often better than wrestling a 4x8 sheet across a table saw. For most home shops, this is the practical way to start a cut list."],
      ["Circular Saw and Straightedge", "Clamp a straight board or a manufactured guide along your cut line, offset by the distance from the saw's blade to the edge of its base. Run the saw base against the guide for a straight cut. A shop-made guide with a fixed offset makes setup fast and repeatable."],
      ["Support the Whole Sheet", "Lay the sheet on rigid foam insulation or several sawhorses with cross supports, so both sides of the cut stay supported and cannot pinch the blade or fall. Cutting through into foam is cheap and keeps the cut flat. Unsupported offcuts bind blades and tear edges."],
      ["Track Saws Make It Easy", "A track saw is a circular saw on a guide rail, giving splinter-free, dead-straight cuts with minimal setup. Drop the rail on the line and cut. It is the cleanest no-table-saw option and excels at breaking down sheets, which is the hardest part of any sheet-goods project."],
      ["Break Down, Then Refine", "Use these methods to break the full sheet into manageable pieces following your cut list's first cuts. Smaller pieces are then easy to trim to final size with the same saw and guide, or on a smaller saw. Plan the cut order so the first cuts free the parts you need."]
    ],
    checklist: ["Use a circular saw with a clamped straightedge.", "Build a guide with a fixed blade offset.", "Support the whole sheet on foam or sawhorses.", "Consider a track saw for the cleanest cuts.", "Follow the cut list's first cuts to break down."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "No-table-saw cutting methods",
      comparisonColumns: ["Method", "Cost", "Cut quality", "Setup"],
      comparisonRows: [
        ["Circular saw + straightedge", "Low", "Good", "Clamp a guide"],
        ["Shop-made guide", "Low", "Good", "Fast, repeatable"],
        ["Track saw", "Higher", "Excellent", "Drop and cut"],
        ["Jigsaw", "Low", "Rough", "Not for straight cuts"]
      ],
      faqs: [
        ["Can I cut plywood without a table saw?", "Yes. A circular saw with a straightedge or a track saw breaks down full sheets cleanly and is often safer than a table saw for big panels."],
        ["How do I cut a straight line with a circular saw?", "Clamp a straightedge offset from the cut line by the saw's base-to-blade distance, and run the saw base against it."],
        ["What should I rest plywood on to cut it?", "Rigid foam insulation or sawhorses with cross supports, so both sides stay supported and the cut does not pinch or drop."],
        ["Is a track saw worth it for plywood?", "For breaking down sheets, yes. It gives splinter-free, straight cuts with little setup and excels at the hardest part of sheet work."],
        ["What is the safest way to break down a full sheet?", "Support it fully on foam or sawhorses and use a circular saw or track saw with a guide, rather than pushing a heavy sheet across a table saw."]
      ],
      sources: [
        ["Compare: track saw vs table saw for sheet goods", "/compare/track-saw-vs-table-saw-sheet-goods/", "Which saw suits breaking down sheets."],
        ["Guide: how to cut plywood efficiently", "/guides/how-to-cut-plywood-efficiently/", "Full breakdown method and cut order."]
      ]
    }
  },
  {
    slug: "straight-cuts-with-a-circular-saw-guide",
    category: "CutList",
    title: "Straight Cuts With a Circular Saw: Guide and Tips",
    description: "Get dead-straight circular saw cuts: build a track guide, set the blade offset, support the work, and cut cleanly for accurate plywood parts.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["A Guide Turns a Circular Saw Into a Track Saw", "Freehand circular-saw cuts wander; a guide makes them straight. A clamped straightedge or a shop-made track gives the saw base something to ride against, producing cuts as straight as the guide. This single upgrade transforms a circular saw into a serious sheet-cutting tool for your cut list."],
      ["Build a Shop-Made Track", "Glue a straight strip onto a wider base of thin plywood or hardboard, then run the saw once to trim the base to the exact blade line. Now the edge of the base is your cut line: align it to your mark, clamp, and cut. No offset math after the first trim."],
      ["Set the Blade Offset (Without a Track)", "Using a plain straightedge, measure from the blade to the edge of the saw's base and clamp the straightedge that distance from your cut line. Keep the saw base firmly against the guide through the whole cut. Measure on both ends so the guide is parallel to the line."],
      ["Support and Feed", "Support both sides of the cut so the offcut cannot pinch the blade or splinter as it falls. Feed steadily at a pace the blade handles without bogging. Let the blade reach full speed before entering the cut and keep moving smoothly to the end for a clean edge."],
      ["Accuracy for the Cut List", "Straight, repeatable cuts are what make a cut list work: parts that are square and the right size assemble cleanly. A good guide plus a sharp blade gives circular-saw cuts the accuracy that earlier required a table saw, all from a portable, affordable setup."]
    ],
    checklist: ["Always cut against a guide, never freehand.", "Build a shop-made track for zero offset math.", "Measure the blade offset on both ends.", "Support both sides of the cut.", "Let the blade reach speed before cutting."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Guide options for a circular saw",
      comparisonColumns: ["Guide", "Setup", "Accuracy", "Note"],
      comparisonRows: [
        ["Shop-made track", "Build once", "High", "Edge is the cut line"],
        ["Clamped straightedge", "Per cut", "Good", "Needs offset"],
        ["Rip fence accessory", "Quick", "Moderate", "Narrow rips only"],
        ["Freehand", "None", "Low", "Avoid for parts"]
      ],
      faqs: [
        ["How do I make a circular saw cut straight?", "Run the saw base against a clamped straightedge or a shop-made track. The cut is as straight as the guide you use."],
        ["What is a shop-made circular saw track?", "A straight strip on a thin base, trimmed once by the saw so the base edge marks the exact cut line for easy alignment."],
        ["How far should the straightedge be from the cut line?", "By the distance from the saw's blade to the edge of its base. Measure it, then clamp the guide that far from your mark on both ends."],
        ["Why does my circular saw wander?", "Cutting freehand and pushing sideways. A guide and steady feed against it fix wandering and give straight, accurate cuts."],
        ["Can a circular saw be as accurate as a table saw?", "With a good guide and sharp blade, yes, for straight cuts in sheet goods, which is what most cut lists need."]
      ],
      sources: [
        ["Compare: circular saw vs table saw", "/compare/circular-saw-vs-table-saw/", "When each saw is the right tool."],
        ["Guide: how to cut plywood efficiently", "/guides/how-to-cut-plywood-efficiently/", "Breaking sheets into accurate parts."]
      ]
    }
  },
  {
    slug: "zero-clearance-insert-for-clean-cuts",
    category: "CutList",
    title: "Zero-Clearance Inserts for Clean Plywood Cuts",
    description: "What a zero-clearance insert is, how it stops tearout, and how to make one. Get splinter-free plywood and melamine cuts on a table saw.",
    kicker: "Technique",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["What a Zero-Clearance Insert Is", "A standard table-saw throat plate has a wide slot around the blade, leaving the veneer unsupported as the blade exits below. A zero-clearance insert closes that gap so the wood is supported right at the cut. The result is clean, splinter-free edges on plywood, melamine, and other tearout-prone materials."],
      ["Why It Reduces Tearout", "Tearout happens where fibers lift into an open gap. With no gap beneath the cut, the fibers cannot splinter downward; they are sliced cleanly and held in place. A zero-clearance insert is one of the most effective, lowest-cost upgrades for cut quality on a table saw."],
      ["Making Your Own", "Cut a blank insert from plywood or MDF to match your saw's throat opening. With the blade lowered, fit the blank, hold it down with a board or the fence, and slowly raise the spinning blade through it. The blade cuts its own zero-width slot. Add a riving knife slot if needed."],
      ["Matching Inserts to Blades", "Each blade thickness and angle wants its own insert slot, so keep a dedicated insert for your main blade, and others for dado stacks or bevel cuts. Label them. A bevel cut needs its own insert because the slot is wider at an angle. Swapping inserts keeps every cut supported."],
      ["Cleaner Parts, Less Finishing", "Splinter-free edges mean less sanding and filling, and parts that look right straight off the saw. For a cut list full of visible plywood parts, a zero-clearance insert pays back quickly in finish quality and time saved at the bench."]
    ],
    checklist: ["Use a zero-clearance insert for plywood and melamine.", "Make one from plywood or MDF to fit your saw.", "Raise the blade through the blank to cut the slot.", "Keep separate inserts for dado and bevel cuts.", "Expect cleaner edges and less finishing."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Insert types",
      comparisonColumns: ["Insert", "Slot", "Use", "Tearout"],
      comparisonRows: [
        ["Standard plate", "Wide", "General", "More"],
        ["Zero-clearance", "Blade-width", "Plywood, melamine", "Least"],
        ["Dado insert", "Wide stack", "Dado cuts", "N/A"],
        ["Bevel insert", "Angled", "Bevel cuts", "Less"]
      ],
      faqs: [
        ["What is a zero-clearance insert?", "A table-saw throat plate with a slot exactly the blade's width, supporting the wood right at the cut to prevent tearout."],
        ["How does a zero-clearance insert reduce tearout?", "It removes the gap beneath the cut, so face fibers cannot lift and splinter; they are sliced cleanly and held in place."],
        ["How do I make a zero-clearance insert?", "Cut a blank to fit the throat, hold it down with the blade lowered, and slowly raise the spinning blade through it to cut its own slot."],
        ["Do I need different inserts for different cuts?", "Yes. Keep separate inserts for your main blade, dado stacks, and bevel cuts, since each needs a different slot width."],
        ["Is a zero-clearance insert worth it?", "Yes. It is a cheap upgrade that sharply improves edge quality on plywood and melamine, saving sanding and filling."]
      ],
      sources: [
        ["Blog: how to avoid tearout cutting plywood", "/blog/how-to-avoid-tearout-cutting-plywood/", "More ways to get clean plywood edges."],
        ["Learn: saw kerf explained", "/learn/saw-kerf-explained/", "How blade width relates to your cuts."]
      ]
    }
  },
  {
    slug: "sawblade-tooth-count-for-plywood",
    category: "CutList",
    title: "What Sawblade Tooth Count for Plywood?",
    description: "Choosing a sawblade for plywood: tooth count, ATB grind, and why 40-80 teeth give clean edges. Pick the right blade for plywood and melamine.",
    kicker: "Materials",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Tooth Count Drives Cut Quality", "More teeth take smaller bites and leave smoother edges; fewer teeth cut faster but rougher. For plywood, where a clean veneer edge matters, a higher tooth count is the right trade-off. A coarse ripping blade is for solid lumber, not finish cuts in sheet goods."],
      ["The Sweet Spot for Plywood", "A 40-tooth combination blade handles plywood reasonably for general work. For the cleanest edges, a 60-80 tooth blade, or a dedicated plywood/laminate blade, is better, especially on visible parts and melamine. On a 10-inch table saw, 60-80 teeth is a common plywood choice."],
      ["Grind Matters Too", "An alternate top bevel (ATB) grind slices veneer cleanly, while a flat-top grind tears it. High-ATB or specific plywood blades are designed to shear the surface fibers. For melamine, a triple-chip or laminate blade resists chipping. The grind, not just the count, affects edge quality."],
      ["Sharp Beats Everything", "A sharp 40-tooth blade cuts cleaner than a dull 80-tooth one. Tooth count helps, but a sharp, clean blade is the foundation. Pitch buildup and dull edges tear veneer regardless of count. Keep blades clean and sharp, and the right tooth count then pushes quality further."],
      ["Match the Blade to the Cut List", "If your cut list is mostly visible plywood and melamine, invest in a good high-tooth or plywood blade. If it is rough breakdown, a combination blade is fine for first cuts, with the finish blade for final sizing. Matching blade to job balances speed and finish."]
    ],
    checklist: ["Use higher tooth counts for clean plywood edges.", "Choose 60-80 teeth for visible parts and melamine.", "Pick an ATB or plywood-specific grind.", "Keep the blade clean and sharp.", "Match the blade to the parts in the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Blade choice for sheet goods",
      comparisonColumns: ["Teeth", "Edge", "Speed", "Best for"],
      comparisonRows: [
        ["24-30 (rip)", "Rough", "Fast", "Solid lumber rips"],
        ["40 (combo)", "Decent", "Medium", "General plywood"],
        ["60-80", "Clean", "Slower", "Visible plywood"],
        ["Laminate/melamine", "Cleanest", "Slower", "Melamine, veneer"]
      ],
      faqs: [
        ["What tooth count is best for cutting plywood?", "60-80 teeth on a 10-inch blade gives clean plywood edges. A 40-tooth combination blade works for general cuts; rougher rip blades tear veneer."],
        ["Is a 40-tooth blade good for plywood?", "It is acceptable for general work, but 60-80 teeth or a plywood-specific blade gives cleaner edges on visible parts and melamine."],
        ["Does blade grind matter for plywood?", "Yes. An alternate top bevel (ATB) grind slices veneer cleanly; flat-top grinds tear it. Melamine wants a triple-chip or laminate grind."],
        ["Why does my plywood tear out even with many teeth?", "Likely a dull or dirty blade. A sharp, clean blade matters more than tooth count; pitch buildup and dull edges tear veneer regardless."],
        ["What blade should I use for melamine?", "A triple-chip or dedicated laminate/melamine blade, which resists the chipping melamine is prone to on cut edges."]
      ],
      sources: [
        ["Blog: how to avoid tearout cutting plywood", "/blog/how-to-avoid-tearout-cutting-plywood/", "Pair the right blade with good technique."],
        ["Learn: saw kerf explained", "/learn/saw-kerf-explained/", "How blade kerf affects your cut list."]
      ]
    }
  },
  {
    slug: "how-to-rip-narrow-strips-safely",
    category: "CutList",
    title: "How to Rip Narrow Strips Safely",
    description: "Safely rip narrow strips of plywood and lumber: push sticks, a thin-rip jig, and which side to keep. Avoid kickback and get consistent narrow parts.",
    kicker: "Safety",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Narrow Rips Are Where Accidents Happen", "Ripping thin strips near the blade is one of the riskier table-saw tasks: hands get close, offcuts can bind, and kickback is a real danger. With the right jigs and habits, narrow rips are safe and accurate. The goal is to keep hands clear and the cut consistent."],
      ["Use Push Sticks and a Push Block", "Never push a narrow piece with your fingers near the blade. A push stick or push block keeps hands safely back while maintaining downward and forward pressure. Keep one within reach whenever ripping. For very narrow strips, a push block that rides over the fence is safer still."],
      ["Keep the Strip on the Right Side", "Decide whether the narrow strip falls between the blade and fence or on the outside. Often it is safer to keep the wide piece against the fence and let the strip fall to the outside, using a thin-rip jig to set width, so the narrow piece is not trapped against the fence near the blade."],
      ["A Thin-Rip Jig for Consistency", "A thin-rip jig sets the strip width on the outside of the blade, so you move the fence over for each cut and the strips come out identical without a trapped offcut. It makes repeated narrow strips, like edging or face-frame stock, both safer and more consistent."],
      ["Plan Narrow Parts in the Cut List", "Edging, cleats, and face-frame parts are often narrow. Plan them in the cut list to come from safe, manageable pieces rather than ripping tiny strips off a full sheet. Breaking the sheet down first gives shorter, safer stock for the narrow rips."]
    ],
    checklist: ["Always use a push stick or push block.", "Keep hands well clear of the blade.", "Avoid trapping the narrow strip against the fence.", "Use a thin-rip jig for consistent strips.", "Plan narrow parts from manageable stock."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Narrow-rip aids",
      comparisonColumns: ["Aid", "Keeps hands safe", "Consistency", "Note"],
      comparisonRows: [
        ["Push stick", "Yes", "N/A", "Basic must-have"],
        ["Push block", "Yes", "N/A", "Better control"],
        ["Thin-rip jig", "Yes", "High", "Strip on outside"],
        ["Bare hands", "No", "Low", "Never near blade"]
      ],
      faqs: [
        ["How do I rip narrow strips safely?", "Use a push stick or push block, keep the narrow strip from being trapped against the fence, and use a thin-rip jig for consistent width."],
        ["Why are narrow rips dangerous?", "Hands get close to the blade and thin offcuts can bind and kick back. Jigs and push sticks keep hands clear and the cut controlled."],
        ["What is a thin-rip jig?", "A jig that sets strip width on the outside of the blade, so you move the fence over for each cut and the strips fall free, not trapped."],
        ["Should the strip fall inside or outside the blade?", "Often outside is safer, keeping the wide piece against the fence so the narrow strip is not trapped near the blade."],
        ["Can I avoid narrow rips altogether?", "Often you can plan narrow parts from manageable stock and break the sheet down first, giving safer, shorter pieces to rip."]
      ],
      sources: [
        ["Learn: how to read a cut list", "/learn/how-to-read-a-cut-list/", "Plan narrow parts safely into the list."],
        ["Guide: how to cut plywood efficiently", "/guides/how-to-cut-plywood-efficiently/", "Break sheets down before fine rips."]
      ]
    }
  },
  {
    slug: "crosscut-sled-basics-for-sheet-goods",
    category: "CutList",
    title: "Crosscut Sled Basics for Sheet Goods",
    description: "Why a crosscut sled gives square, safe cuts on plywood and small parts, how it works, and when to use one over the miter gauge or fence.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["What a Crosscut Sled Does", "A crosscut sled rides in the table-saw miter slots and carries the workpiece past the blade on a flat platform with a fence. It gives dead-square crosscuts, supports the work fully, and keeps hands away from the blade. For small parts and accurate crosscuts in sheet goods, it is a major upgrade over the miter gauge."],
      ["Square Cuts, Every Time", "Once a sled's fence is dialed in square to the blade, every crosscut comes out square without re-checking. This consistency matters for cabinet parts that must be square to assemble cleanly. A sled removes the variability of a loose miter gauge or freehand crosscutting."],
      ["Safer Handling of Small Parts", "Cutting small pieces freehand or against the fence is risky; a sled holds them on a stable platform so hands stay clear and the part cannot rotate into the blade. Stops on the sled fence let you cut repeated parts to identical length safely, which is ideal for batches of cabinet or drawer pieces."],
      ["Sled vs Miter Gauge vs Fence", "The rip fence is for long rips with the grain; never crosscut a wide panel against it alone, as the offcut can bind. A miter gauge crosscuts but supports less. A sled supports the whole piece and gives the best accuracy and safety for crosscutting sheet goods and parts."],
      ["Fitting the Sled to the Cut List", "Use the sled for squaring panels to final length and for repeated short parts with a stop block. Break the sheet down first with a circular saw or track saw, then bring the manageable pieces to the sled for accurate, square final cuts that match the cut list."]
    ],
    checklist: ["Use a sled for square, supported crosscuts.", "Dial the fence square to the blade once.", "Add a stop block for repeated lengths.", "Never crosscut wide panels on the rip fence alone.", "Break sheets down before final sled cuts."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Crosscut options",
      comparisonColumns: ["Tool", "Support", "Square", "Best for"],
      comparisonRows: [
        ["Crosscut sled", "Full", "Highest", "Panels, small parts"],
        ["Miter gauge", "Partial", "Good", "Narrow crosscuts"],
        ["Rip fence alone", "Risky", "N/A", "Rips only"],
        ["Circular saw + guide", "Full", "Good", "Sheet breakdown"]
      ],
      faqs: [
        ["What is a crosscut sled used for?", "Making dead-square, supported crosscuts on a table saw, especially for panels and small repeated parts, more safely than a miter gauge."],
        ["Is a crosscut sled safer than a miter gauge?", "Generally yes for small and wide parts, because it supports the whole piece on a platform and keeps hands away from the blade."],
        ["Can I crosscut plywood on the rip fence?", "Not a wide panel against the fence alone; the offcut can bind and kick back. Use a sled, miter gauge, or a circular saw with a guide."],
        ["How do I cut repeated parts to the same length?", "Add a stop block to the sled fence so each part registers at the same length, giving identical pieces safely."],
        ["Do I still need a track saw with a sled?", "Often yes. Break the full sheet down with a track or circular saw, then use the sled for accurate, square final cuts."]
      ],
      sources: [
        ["Blog: how to batch cut repeated parts", "/blog/how-to-batch-cut-repeated-parts/", "Use stops for identical parts."],
        ["Guide: how to cut plywood efficiently", "/guides/how-to-cut-plywood-efficiently/", "Breakdown then final cuts."]
      ]
    }
  },
  {
    slug: "plywood-storage-and-flattening-tips",
    category: "CutList",
    title: "Plywood Storage and Flattening Tips",
    description: "Store plywood flat to prevent warping: flat stacking, vertical leaning, climate, and how to flatten a bowed sheet. Keep sheets straight for clean cuts.",
    kicker: "Workshop",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Why Storage Matters", "Plywood that warps or bows is hard to cut accurately and harder to assemble flat. Good storage keeps sheets flat and stable so your cut list produces straight parts. Poor storage, leaning a sheet against a wall for weeks, can bow it permanently and waste material."],
      ["Flat Is Best", "The ideal is to store sheets flat and fully supported, stacked on a level platform off the floor. Flat storage resists sagging and bowing. If you must lean sheets vertically, keep them as close to vertical as possible and supported along their length, not at an angle that encourages a bow."],
      ["Mind Moisture and Climate", "Plywood moves with humidity. Storing it in a damp garage or against a cold concrete wall invites moisture uptake and warping. Keep sheets off concrete, in a stable, dry environment, and let new plywood acclimate to the shop for a day or two before cutting precise parts."],
      ["Flattening a Bowed Sheet", "A mildly bowed sheet can sometimes be improved by laying it flat with weight on it for a few days, or stickering it flat in a stable climate. Cutting a bowed sheet into smaller parts also reduces the bow's effect, since shorter pieces are flatter. Badly warped sheets are best relegated to small parts."],
      ["Storage and the Cut List", "Plan to cut from flat, acclimated stock. If a sheet has a slight bow, lay out the cut list so large flat parts come from the flattest areas and smaller parts absorb the curve. Good material handling makes the difference between a clean build and a fight."]
    ],
    checklist: ["Store sheets flat and fully supported.", "Keep plywood off concrete floors and walls.", "Maintain a dry, stable climate.", "Let new sheets acclimate before precise cuts.", "Cut large flat parts from the flattest areas."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Storage methods",
      comparisonColumns: ["Method", "Warp risk", "Space", "Note"],
      comparisonRows: [
        ["Flat, supported", "Lowest", "More floor", "Best"],
        ["Near-vertical, supported", "Low", "Less floor", "Acceptable"],
        ["Leaning at an angle", "High", "Less", "Avoid"],
        ["Against concrete", "High", "N/A", "Moisture risk"]
      ],
      faqs: [
        ["How should I store plywood to prevent warping?", "Flat and fully supported on a level platform off the floor, in a dry, stable climate. If leaning, keep it near vertical and supported."],
        ["Does leaning plywood against a wall warp it?", "At an angle over time, yes. Keep leaned sheets near vertical and supported along their length, or store them flat."],
        ["Can I flatten a warped sheet of plywood?", "A mild bow may improve under flat weight over days or by cutting into smaller, flatter parts. Badly warped sheets are best used for small pieces."],
        ["Should plywood acclimate before cutting?", "Yes. Let new sheets sit in the shop a day or two to reach a stable moisture content before cutting precise parts."],
        ["Why does plywood warp?", "Uneven moisture and poor support. Concrete floors, damp air, and angled leaning all encourage bowing over time."]
      ],
      sources: [
        ["Learn: how to reduce plywood waste", "/learn/how-to-reduce-plywood-waste/", "Get the most from every sheet."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out parts from your stock."]
      ]
    }
  },
  {
    slug: "how-to-read-plywood-dimensions",
    category: "CutList",
    title: "How to Read Plywood Dimensions and Sizing",
    description: "Understand plywood dimensions: nominal vs actual thickness, sheet sizes, and grain direction. Read sheet sizing correctly for an accurate cut list.",
    kicker: "Materials",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Sheet Size Basics", "The standard plywood sheet is nominally 4 by 8 feet (48 by 96 inches), though some sheets are slightly oversized for trimming. Other sizes exist, like 5x5 Baltic birch. Knowing the real sheet dimensions, not just the nominal name, is the starting point for any accurate cut-list layout."],
      ["Nominal vs Actual Thickness", "Plywood thickness is often nominal: a sheet sold as 3/4 inch may actually measure about 23/32 inch (around 0.72 inch), and 1/2 inch may be 15/32. This matters for joinery like dados, where the groove must match the real thickness. Always measure the actual sheet before cutting mating joints."],
      ["Grain Direction", "The face grain of plywood usually runs the long way (parallel to the 8-foot dimension). Grain direction affects appearance on visible parts and, slightly, stiffness. For a cut list, note grain direction on visible panels so parts are cut with the grain running the right way, and lock rotation for those parts."],
      ["Usable vs Nominal Area", "A 4x8 sheet is 32 square feet nominally, but trimming damaged edges, kerf, and grain-locked layouts mean you never use all of it. Reading dimensions correctly includes accounting for this gap, so your sheet count reflects real usable area, not the arithmetic maximum."],
      ["Applying It to the Cut List", "Enter the actual sheet size and real thickness into your cut list, mark grain direction where it matters, and let the layout reflect reality. Getting these basics right prevents the classic errors of dados that do not fit and parts that run the wrong grain direction."]
    ],
    checklist: ["Use the real sheet size, not just the nominal name.", "Measure actual thickness before cutting joints.", "Note face grain direction on visible parts.", "Account for trim, kerf, and grain in usable area.", "Enter real dimensions into the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Nominal vs actual plywood",
      comparisonColumns: ["Nominal", "Actual (approx)", "Matters for", "Note"],
      comparisonRows: [
        ["3/4 in", "~23/32 in", "Dados, joinery", "Measure it"],
        ["1/2 in", "~15/32 in", "Backs, drawers", "Measure it"],
        ["1/4 in", "~7/32 in", "Backs, panels", "Measure it"],
        ["4x8 sheet", "48x96 in (often +)", "Layout", "Some oversize"]
      ],
      faqs: [
        ["Why is 3/4 inch plywood not actually 3/4 inch?", "Plywood thickness is nominal; a 3/4-inch sheet often measures about 23/32 inch. Measure the actual thickness before cutting mating joints like dados."],
        ["What size is a standard plywood sheet?", "Nominally 4 by 8 feet (48 by 96 inches), sometimes slightly oversized for trimming. Baltic birch is often 5x5 feet."],
        ["Which way does plywood grain run?", "The face grain usually runs the long way, parallel to the 8-foot length. Note it for visible parts so grain runs correctly."],
        ["How much usable area is in a 4x8 sheet?", "Nominally 32 square feet, but trimming, kerf, and grain-locked layouts mean you use less, so plan sheet counts on real usable area."],
        ["Why does actual thickness matter for joinery?", "Dados and grooves must match the real panel thickness. Using the nominal size makes joints loose or tight, so always measure first."]
      ],
      sources: [
        ["Blog: nominal vs actual lumber sizes", "/blog/nominal-vs-actual-lumber-sizes/", "The same idea for solid lumber."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Enter real sizes for an accurate layout."]
      ]
    }
  },
  {
    slug: "nominal-vs-actual-lumber-sizes",
    category: "CutList",
    title: "Nominal vs Actual Lumber Sizes Explained",
    description: "Why a 2x4 is not 2x4: nominal vs actual lumber dimensions, a quick reference, and how to plan cut lists and projects around real sizes.",
    kicker: "Materials",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["The Classic Surprise", "A 2x4 does not measure 2 by 4 inches; it is actually about 1-1/2 by 3-1/2 inches. The nominal size names the rough-sawn dimension before drying and planing; the actual size is what you buy. Every dimensional lumber size has this gap, and ignoring it throws off projects and cut lists."],
      ["Why the Difference Exists", "Lumber is sawn to a nominal size, then dried and planed smooth, removing material. The nominal name stuck for convenience. So a nominal 1x6 is actually about 3/4 by 5-1/2 inches. The reduction is roughly 1/2 inch on dimensions of 2 inches and up, and proportionally less on thin stock."],
      ["A Quick Reference", "Common conversions: 1x2 is 3/4 by 1-1/2, 1x4 is 3/4 by 3-1/2, 1x6 is 3/4 by 5-1/2, 2x4 is 1-1/2 by 3-1/2, 2x6 is 1-1/2 by 5-1/2. Widths of 6 inches and up lose a bit more (5-1/2 not 6). Keep a chart handy until the numbers are second nature."],
      ["Planning Around Real Sizes", "Design and cut-list with actual dimensions, not nominal. A bookcase built assuming a 1x12 is 12 inches wide will be 3/4 inch off (it is 11-1/4). Stack-ups of several boards multiply the error. Always do the math on actual sizes so parts and openings come out right."],
      ["Mixing Lumber and Sheet Goods", "Projects often combine dimensional lumber and plywood. Plywood thickness is also nominal (a 3/4-inch sheet is about 23/32). When boards meet panels, use the real measurements of both so joints fit. A cut list built on actual sizes avoids the cumulative errors that nominal sizes hide."]
    ],
    checklist: ["Remember nominal names are not actual sizes.", "A 2x4 is really 1-1/2 by 3-1/2 inches.", "Keep a nominal-to-actual chart handy.", "Design and cut-list with actual dimensions.", "Use real sizes where lumber meets plywood."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Nominal to actual lumber",
      comparisonColumns: ["Nominal", "Actual", "Nominal", "Actual"],
      comparisonRows: [
        ["1x2", "3/4 x 1-1/2", "2x4", "1-1/2 x 3-1/2"],
        ["1x4", "3/4 x 3-1/2", "2x6", "1-1/2 x 5-1/2"],
        ["1x6", "3/4 x 5-1/2", "2x8", "1-1/2 x 7-1/4"],
        ["1x12", "3/4 x 11-1/4", "4x4", "3-1/2 x 3-1/2"]
      ],
      faqs: [
        ["Why is a 2x4 not 2 by 4 inches?", "The nominal name is the rough-sawn size before drying and planing. The actual planed size is about 1-1/2 by 3-1/2 inches."],
        ["What is the actual size of a 1x6?", "About 3/4 by 5-1/2 inches. Nominal widths of 6 inches and up lose a bit more than thinner boards."],
        ["Do I design with nominal or actual sizes?", "Always actual. Designing or cut-listing on nominal sizes makes parts and openings off by the difference, which compounds across a project."],
        ["Is plywood thickness nominal too?", "Yes. A 3/4-inch sheet is often about 23/32 inch. Use real measurements where boards and plywood meet so joints fit."],
        ["How much smaller is actual lumber?", "Roughly 1/2 inch under nominal on dimensions of 2 inches and up, and proportionally less on thinner stock."]
      ],
      sources: [
        ["Blog: how to read plywood dimensions", "/blog/how-to-read-plywood-dimensions/", "The same idea for sheet goods."],
        ["WoodCutTool board foot calculator", "/board-foot-calculator/", "Estimate lumber by real volume."]
      ]
    }
  },
  {
    slug: "sheet-goods-vs-solid-wood-projects",
    category: "CutList",
    title: "Sheet Goods vs Solid Wood: Choosing for a Project",
    description: "Sheet goods vs solid wood: stability, cost, strength, and look. Decide when plywood beats boards and how to mix them in one woodworking project.",
    kicker: "Materials",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Two Material Families", "Most furniture and cabinet projects choose between sheet goods (plywood, MDF) and solid wood (boards), or combine them. Sheet goods give large, stable panels; solid wood gives strength, workable edges, and traditional looks. Knowing each one's strengths guides both the design and the cut list."],
      ["Stability Favors Sheet Goods", "Plywood's cross-laminated layers stay flat and resist the seasonal movement that makes wide solid-wood panels cup and split. For large panels, cabinet sides, tabletops, big doors, sheet goods are more stable and predictable. Solid wood moves with humidity, which must be designed around on wide parts."],
      ["Strength and Edges Favor Solid Wood", "Solid wood takes joinery, holds an edge profile, and resists wear better at edges and corners. Face frames, drawer fronts, table legs, and trim are usually solid wood. It also shows real grain and can be shaped, where plywood edges need banding and cannot be profiled deeply."],
      ["Cost and Workability", "Plywood gives a lot of stable panel area per dollar and cuts fast into large parts. Solid wood costs more per usable area for wide panels (you glue boards up) but is unmatched for small, strong, shaped parts. Many projects use plywood for panels and solid wood for frames and edges to balance cost and quality."],
      ["Designing the Mix", "A common, effective approach: plywood carcasses and panels, solid-wood face frames, edges, and drawer fronts. The cut list then has a sheet-goods section and a solid-wood section. Deciding the mix up front keeps the material list and the budget clear from the start."]
    ],
    checklist: ["Use sheet goods for large stable panels.", "Use solid wood for edges, frames, and joinery.", "Design wide solid-wood parts for movement.", "Balance cost with a plywood-plus-solid mix.", "Split the cut list into sheet and solid sections."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Sheet goods vs solid wood",
      comparisonColumns: ["Factor", "Sheet goods", "Solid wood", "Edge"],
      comparisonRows: [
        ["Panel stability", "High", "Moves seasonally", "Sheet goods"],
        ["Edge & joinery", "Needs banding", "Excellent", "Solid wood"],
        ["Cost per panel area", "Lower", "Higher", "Sheet goods"],
        ["Shaping & profiles", "Limited", "Easy", "Solid wood"]
      ],
      faqs: [
        ["Should I use plywood or solid wood?", "Use plywood for large, stable panels and solid wood for edges, frames, and joinery. Many projects mix both for the best result."],
        ["Is plywood more stable than solid wood?", "For wide panels, yes. Plywood's layers resist the cupping and seasonal movement that affect wide solid-wood boards."],
        ["When is solid wood better than plywood?", "For edges, face frames, drawer fronts, legs, and anywhere you profile, shape, or stress an edge, solid wood outperforms plywood."],
        ["Is plywood cheaper than solid wood?", "Per panel area for wide parts, usually yes, since you would glue up boards for the same width. Solid wood wins for small, strong parts."],
        ["Can I combine plywood and solid wood?", "Yes, and it is common: plywood carcasses and panels with solid-wood frames, edges, and drawer fronts, listed in separate cut-list sections."]
      ],
      sources: [
        ["Compare: plywood vs MDF", "/compare/plywood-vs-mdf/", "Choosing among sheet materials."],
        ["WoodCutTool cut list calculator", "/cut-list-calculator/", "Plan solid-wood board parts."]
      ]
    }
  },
  {
    slug: "how-much-does-a-sheet-of-plywood-weigh",
    category: "CutList",
    title: "How Much Does a Sheet of Plywood Weigh?",
    description: "Plywood sheet weight by thickness and type: 1/4, 1/2, and 3/4 inch, hardwood vs softwood vs MDF. Plan handling, transport, and shelf loads.",
    kicker: "Materials",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Why Weight Matters", "Plywood weight affects how you transport, lift, and handle sheets, and how much a shelf or panel adds to a structure. A full 3/4-inch sheet is heavier than many expect, which is why breaking sheets down before fine work is safer and easier. Knowing rough weights helps plan handling and loads."],
      ["Typical Sheet Weights", "Rough figures for a 4x8 sheet: 1/4-inch plywood around 22-25 lb, 1/2-inch around 40-50 lb, and 3/4-inch around 60-70 lb depending on species and core. These are approximate; actual weight varies with wood type, glue, and moisture. Treat them as planning estimates, not exact values."],
      ["Type Changes the Number", "MDF is significantly heavier than plywood for the same thickness, a 3/4-inch MDF sheet can exceed 90 lb. Hardwood plywood is heavier than softwood. Particleboard is also heavy. If weight matters for transport or a wall cabinet's load, the panel type is as important as the thickness."],
      ["Handling Heavy Sheets Safely", "A 60-70 lb sheet is awkward more than heavy; its size makes it hard to control. Break sheets down to manageable pieces early, get help or use a cart for full sheets, and support both sides when cutting. Planning the first breakdown cuts reduces the heavy, awkward handling."],
      ["Weight in the Project Plan", "For wall-mounted cabinets and shelves, panel weight adds to the load on fasteners and walls. Heavier MDF doors, for instance, stress hinges more than plywood. Factor panel weight into both your handling plan and the structural side of the design."]
    ],
    checklist: ["Expect a 3/4-inch sheet around 60-70 lb.", "Remember MDF is much heavier than plywood.", "Break sheets down early for safer handling.", "Get help or a cart for full sheets.", "Factor panel weight into wall-mounted loads."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Approximate 4x8 sheet weight",
      comparisonColumns: ["Material", "1/2 in", "3/4 in", "Note"],
      comparisonRows: [
        ["Softwood plywood", "~40 lb", "~60 lb", "Lightest"],
        ["Hardwood plywood", "~45 lb", "~70 lb", "Heavier"],
        ["MDF", "~60 lb", "~95 lb", "Heaviest"],
        ["Particleboard", "~55 lb", "~85 lb", "Heavy"]
      ],
      faqs: [
        ["How much does a 4x8 sheet of 3/4 plywood weigh?", "Roughly 60-70 lb depending on species and core. Hardwood plywood is heavier; softwood is lighter."],
        ["Is MDF heavier than plywood?", "Yes, significantly. A 3/4-inch MDF sheet can exceed 90 lb, versus about 60-70 lb for plywood, which matters for doors and handling."],
        ["How much does 1/2 inch plywood weigh?", "About 40-50 lb for a 4x8 sheet, varying with species, glue, and moisture content."],
        ["Why does plywood weight matter?", "It affects transport, lifting, and the load panels add to shelves and wall cabinets. Heavier panels stress fasteners and walls more."],
        ["How do I handle heavy plywood sheets safely?", "Break them down to smaller pieces early, get help or use a cart for full sheets, and support both sides of every cut."]
      ],
      sources: [
        ["Compare: plywood vs MDF", "/compare/plywood-vs-mdf/", "Weight differences between panel types."],
        ["Blog: plywood shelf span and sag guide", "/blog/plywood-shelf-span-and-sag-guide/", "How weight relates to shelf loads."]
      ]
    }
  },
  {
    slug: "diy-floating-shelves-cut-list",
    category: "CutList",
    title: "DIY Floating Shelves Cut List and Plan",
    description: "Build floating shelves: a plywood cut list for the shelf box and hidden cleat, sizes, and how to mount them strong. A clean, modern shelf project.",
    kicker: "Projects",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["How Floating Shelves Work", "A floating shelf hides its support, usually a cleat screwed to the wall studs, inside a hollow shelf box that slides over it. The look is clean and modern with no visible brackets. The build is simple: a hidden cleat plus a wrap-around plywood box. The cut list covers both parts."],
      ["The Hidden Cleat", "The cleat is a solid-wood or plywood strip fastened firmly to the wall studs; it carries all the load. It must hit studs, not just drywall, for any real weight. Size the cleat to fit snugly inside the shelf box. The strength of a floating shelf is entirely in the cleat and its fasteners."],
      ["The Shelf Box", "The visible shelf is a hollow box: a top, a bottom, a front edge, and short end caps, built to slide over the cleat. Plywood with banded or solid-wood front edges looks clean. Keep the box depth and the cleat depth matched so the shelf sits level and tight when pushed home."],
      ["A Typical Cut List", "For one 30-inch floating shelf in 3/4-inch plywood: a top and bottom at shelf depth by 30 inches, a front edge, two end caps, plus a solid-wood cleat sized to fit inside. Adjust the length and depth to your space, and band the front edge for a finished look. Multiply for several shelves."],
      ["Mounting Strong", "Find and mark the studs, fasten the cleat level with appropriate screws into framing, then slide the box on and secure it to the cleat from beneath or the back. Keep loads sensible for the stud spacing and fasteners. A well-anchored cleat is what makes a floating shelf safe and solid."]
    ],
    checklist: ["Build a hidden cleat plus a wrap-around box.", "Anchor the cleat into wall studs, not drywall.", "Match the box depth to the cleat depth.", "Band or edge the visible front for a clean look.", "Secure the box to the cleat once mounted."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Floating shelf parts (one 30-inch shelf)",
      comparisonColumns: ["Part", "Qty", "Material", "Note"],
      comparisonRows: [
        ["Top / bottom", "2", "3/4 in plywood", "Shelf depth x length"],
        ["Front edge", "1", "Plywood/solid", "Banded or solid"],
        ["End cap", "2", "3/4 in plywood", "Close the box"],
        ["Cleat", "1", "Solid wood", "Into studs"]
      ],
      faqs: [
        ["How do floating shelves stay up?", "A cleat fastened to the wall studs carries the load, hidden inside a hollow shelf box that slides over it, so no brackets show."],
        ["What plywood for floating shelves?", "3/4-inch plywood for the box, with a banded or solid-wood front edge. The hidden cleat is solid wood or plywood anchored to studs."],
        ["How much weight can a floating shelf hold?", "It depends on the cleat, fasteners, and stud spacing. Anchor the cleat into studs and keep loads sensible; the cleat is the strength."],
        ["How deep should a floating shelf be?", "Match the box depth to the cleat and your needs, commonly 6-10 inches. Match cleat and box depth so the shelf sits level and tight."],
        ["Can I build floating shelves from one sheet?", "Several short shelves can come from one sheet. Lay out the tops, bottoms, edges, and caps with a calculator to confirm."]
      ],
      sources: [
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out the shelf box parts on a sheet."],
        ["Templates: closet shelving cut list", "/templates/closet-shelving-cut-list/", "Related shelving cut list to adapt."]
      ]
    }
  }
];

articles.push(...woodworkingSeoBatch);

const woodworkingSeoBatch2 = [
  {
    slug: "plywood-workbench-build-cut-list",
    category: "CutList",
    title: "Plywood Workbench Build: Cut List and Plan",
    description: "Build a sturdy plywood workbench: a full cut list for the top, legs, shelf, and aprons, plus sizing and assembly tips for a rock-solid shop bench.",
    kicker: "Projects",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["A Bench Anyone Can Build", "A plywood workbench is one of the best first shop projects: flat, heavy, and simple. A doubled plywood top on a sturdy base gives a stable surface for everything else you build. This plan covers the parts and sizes so you can cut, assemble, and start working with confidence."],
      ["Sizing the Bench", "A common bench is about 60 inches long, 24 inches deep, and 34 inches tall, comfortable for general work. Adjust to your space and height; a taller person may want 36 inches. The top, shelf, and aprons come from plywood, with the legs from plywood or 2x4 lumber. Set the size before cutting."],
      ["The Doubled Top", "Two layers of 3/4-inch plywood glued together make a flat, heavy, rack-resistant top that shrugs off use. A single layer works for light tasks, but the doubled top is what makes a bench feel solid. Cut both layers the same size and glue them with even clamping pressure."],
      ["A Typical Cut List", "For the bench: two top layers at 24 by 60 inches, a lower shelf around 22 by 56, two long aprons and two short aprons, plus four legs (plywood or 2x4). The aprons brace the legs and the shelf stiffens the base. Lay these on a sheet or two to confirm the material."],
      ["Assembly and Stiffness", "Build a strong leg-and-apron base, add the lower shelf to resist racking, then attach the doubled top. Glue and screws make rigid joints. A bench earns its keep by being heavy and immovable, so do not skimp on the base bracing and the shelf that ties it together."]
    ],
    checklist: ["Size the bench to your space and height.", "Double the plywood top for stiffness.", "Cut both top layers identical and glue flat.", "Brace the base with aprons and a lower shelf.", "Use glue and screws for rigid joints."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Workbench parts",
      comparisonColumns: ["Part", "Qty", "Size (in)", "Note"],
      comparisonRows: [
        ["Top layer", "2", "24 x 60", "Doubled 3/4 plywood"],
        ["Lower shelf", "1", "22 x 56", "Stiffens base"],
        ["Apron", "4", "4 x varies", "Braces legs"],
        ["Leg", "4", "33-1/4", "Plywood or 2x4"]
      ],
      faqs: [
        ["What plywood for a workbench top?", "Two layers of 3/4-inch plywood glued together make a flat, heavy, rack-resistant top. A single layer works only for light tasks."],
        ["How tall should a workbench be?", "About 34 inches for general work, or 36 for a taller person. Set the height to what is comfortable for your typical tasks."],
        ["How big should a plywood workbench be?", "A common size is 60 by 24 inches, adjustable to your space. Bigger benches need more support to stay flat and stiff."],
        ["How do I make a workbench rigid?", "Brace the legs with aprons, add a lower shelf to resist racking, and use glue and screws. A heavy doubled top adds stability."],
        ["How much plywood does a workbench need?", "Roughly one to two sheets for the top, shelf, and aprons. Lay the parts out with a calculator to confirm the count."]
      ],
      sources: [
        ["Templates: workbench cut list", "/templates/workbench-cut-list/", "A ready workbench cut list to adapt."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out bench parts on sheets."]
      ]
    }
  },
  {
    slug: "garage-storage-wall-cut-list",
    category: "CutList",
    title: "Garage Storage Wall: Cut List and Layout",
    description: "Plan a full garage storage wall: cabinets, open shelving, and a workbench in plywood. A cut list approach to maximize wall storage efficiently.",
    kicker: "Projects",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Designing a Storage Wall", "A garage storage wall combines cabinets, open shelving, and often a bench into one efficient run. Planning it as a system, rather than piece by piece, lets you standardize part sizes, batch cuts, and use sheets efficiently. Start by sketching the wall zones, then turn each into a cut list."],
      ["Standardize for Efficiency", "Pick a common cabinet width and shelf depth and repeat them across the wall. Repeated parts cut faster and nest better on sheets, lowering waste. A wall of identical-width cabinets with matching shelves is far more material-efficient than a row of one-off sizes."],
      ["Mixing Closed and Open Storage", "Closed cabinets hide clutter and protect contents; open shelves give quick access to bins and bulky items. A practical wall uses lower cabinets for heavy or hidden items, open shelving above for bins, and a bench section for work. Plan each zone's parts into one combined cut list."],
      ["Building the Cut List", "List the cabinet carcasses, shelves, and any bench parts together, group identical pieces, and set your kerf. A storage wall uses several sheets, so an optimized layout matters. Choosing shelf depths that divide a sheet evenly (12 or 16 inches) keeps waste low across the whole wall."],
      ["Anchoring to the Wall", "Heavy garage storage must anchor into studs. Plan nailers on cabinets and cleats on shelves to carry load into framing. A storage wall holds real weight, so the mounting is as important as the boxes. Build the anchoring into both the design and the parts list."]
    ],
    checklist: ["Plan the wall as one system, not pieces.", "Standardize cabinet widths and shelf depths.", "Mix closed cabinets and open shelving by need.", "Combine all zones into one optimized cut list.", "Anchor heavy storage into wall studs."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Storage wall zones",
      comparisonColumns: ["Zone", "Best for", "Parts", "Note"],
      comparisonRows: [
        ["Lower cabinets", "Heavy, hidden items", "Carcass, doors", "Anchor to studs"],
        ["Open shelving", "Bins, quick access", "Shelves, cleats", "Sheet-friendly depth"],
        ["Bench section", "Work surface", "Top, base", "Doubled top"],
        ["Upper cabinets", "Light, seasonal", "Carcass, nailer", "Strong mounting"]
      ],
      faqs: [
        ["How do I plan a garage storage wall?", "Sketch the wall into zones (cabinets, shelves, bench), standardize sizes, then combine everything into one optimized plywood cut list."],
        ["How do I make garage storage material-efficient?", "Standardize cabinet widths and shelf depths so parts repeat and nest well, and choose shelf depths that divide a sheet evenly."],
        ["Should garage storage be open or closed?", "Both. Closed cabinets hide clutter and heavy items; open shelves give quick access to bins. Mix them by what each zone holds."],
        ["How do I anchor heavy garage cabinets?", "Plan nailers and cleats that screw into wall studs. Heavy storage must carry its load into framing, not just drywall."],
        ["How many sheets for a garage storage wall?", "It depends on the wall length and zones. Combine all parts into one cut list and lay them out with a calculator."]
      ],
      sources: [
        ["Templates: garage shelving cut list", "/templates/garage-shelving-cut-list/", "Heavy-duty shelving to include in the wall."],
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "Adapt cabinet parts for the garage."]
      ]
    }
  },
  {
    slug: "under-stair-storage-cut-list",
    category: "CutList",
    title: "Under-Stair Storage: Cut List and Approach",
    description: "Turn under-stair space into storage: drawers, cabinets, or shelves in the angled void. How to measure the slope and build a fitting plywood cut list.",
    kicker: "Projects",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Awkward Space, Great Storage", "The triangular void under a staircase is prime storage if you work with its slope. Options include pull-out drawers, a small cabinet, or angled shelving. The challenge is the diagonal: parts must fit the rising ceiling. Careful measuring turns an awkward space into useful, custom storage."],
      ["Measuring the Slope", "Measure the height at several points along the run, plus the depth and width, to capture the angle. The under-stair line follows the stair pitch, so parts at the tall end differ from the short end. Record these measurements precisely; the slope is what makes or breaks the fit."],
      ["Choosing Drawers or Shelves", "Pull-out drawers use the deep space best and keep contents accessible without crawling in. A hinged cabinet door suits the taller end. Fixed shelves are simplest but reach into the space is limited. Many builds combine a tall cabinet at the high end with pull-outs along the run."],
      ["Building the Angled Cut List", "Parts that meet the sloped ceiling need angled cuts; box parts in the usable lower zone are square. List the square carcass and drawer parts first, then the angled face and trim pieces sized to the measured slope. Confirm the angles before cutting the sloped parts, as they are unforgiving."],
      ["Fitting and Trim", "Build the storage slightly smaller than the opening and trim it out to hide gaps along the irregular stair line. A face frame or trim board scribed to the slope gives a clean finished look. Plan that trim into the cut list so the final fit looks intentional, not improvised."]
    ],
    checklist: ["Measure heights along the slope precisely.", "Choose drawers for deep access, cabinets for the tall end.", "List square parts and angled parts separately.", "Confirm slope angles before cutting.", "Plan scribed trim to hide the stair line."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Under-stair options",
      comparisonColumns: ["Option", "Access", "Build", "Best zone"],
      comparisonRows: [
        ["Pull-out drawers", "Excellent", "More work", "Deep run"],
        ["Hinged cabinet", "Good", "Medium", "Tall end"],
        ["Fixed shelves", "Limited", "Simple", "Any"],
        ["Combination", "Best", "Most work", "Whole void"]
      ],
      faqs: [
        ["How do I build under-stair storage?", "Measure the slope at several points, choose drawers or a cabinet, then build a cut list with square box parts and angled face parts to fit."],
        ["What is the best under-stair storage?", "Pull-out drawers use the deep space best and stay accessible. A hinged cabinet suits the tall end; many builds combine both."],
        ["How do I measure the under-stair slope?", "Record the height at multiple points along the run plus depth and width. The angled ceiling follows the stair pitch, so capture it precisely."],
        ["Do under-stair parts need angled cuts?", "The parts meeting the sloped ceiling do; the lower box parts are square. List and cut them separately and confirm angles first."],
        ["How do I hide gaps along the stair line?", "Build slightly undersized and add scribed trim or a face frame fitted to the slope for a clean, intentional finish."]
      ],
      sources: [
        ["WoodCutTool cut list calculator", "/cut-list-calculator/", "Plan box and drawer parts."],
        ["Templates: drawer box cut list", "/templates/drawer-box-cut-list/", "Pull-out drawer parts to adapt."]
      ]
    }
  },
  {
    slug: "plywood-platform-bed-cut-list",
    category: "CutList",
    title: "Plywood Platform Bed: Cut List and Plan",
    description: "Build a plywood platform bed: a cut list for the platform, supports, and frame by mattress size, plus storage options. A clean, sturdy DIY bed.",
    kicker: "Projects",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["A Simple, Sturdy Bed", "A platform bed is a flat, supported surface for a mattress, no box spring needed. Plywood makes a clean, strong platform, and the build is straightforward: a supported platform on a frame or legs. It is a great project for a first piece of plywood furniture, with optional storage underneath."],
      ["Size to the Mattress", "Start from the mattress size: a queen is about 60 by 80 inches, a king about 76 by 80, a full about 54 by 75, a twin about 38 by 75. The platform should match or slightly exceed the mattress, with the frame sized accordingly. Confirm your mattress dimensions before cutting, as sizes vary."],
      ["Platform and Support", "The platform is one or more plywood panels supported so they cannot sag under load. Center support rails and legs (or a perimeter frame with cross slats) carry the weight. A solid, well-supported platform is what keeps the bed quiet and stable; under-support leads to sagging and creaks."],
      ["A Typical Cut List", "For a queen platform in 3/4-inch plywood: the platform panel(s) at about 60 by 80 inches (often split for handling), perimeter frame pieces, center support rails, and legs. Splitting a large platform into two panels makes it easier to move and cut. Add storage boxes underneath if desired."],
      ["Adding Storage", "The space under a platform bed suits drawers or open cubbies. Build storage boxes into the frame, or add pull-out drawers on the open sides. Plan these as a separate cut-list section. Under-bed storage turns dead space into a real benefit, especially in small rooms."]
    ],
    checklist: ["Size the platform to the mattress.", "Support the platform so it cannot sag.", "Split a large platform for easier handling.", "Use center rails and legs or a frame with slats.", "Add under-bed drawers or cubbies if wanted."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Platform bed by mattress",
      comparisonColumns: ["Size", "Mattress (in)", "Platform", "Note"],
      comparisonRows: [
        ["Twin", "38 x 75", "Single panel", "Light"],
        ["Full", "54 x 75", "May split", "Center support"],
        ["Queen", "60 x 80", "Split panels", "Center support"],
        ["King", "76 x 80", "Split panels", "Extra support"]
      ],
      faqs: [
        ["What plywood for a platform bed?", "3/4-inch plywood for the platform and frame, well supported with center rails and legs so it carries the mattress and sleeper without sagging."],
        ["How big is a queen platform bed?", "About 60 by 80 inches to match a queen mattress, often built as two panels for easier handling. Confirm your mattress size first."],
        ["Do platform beds need a box spring?", "No. A solid, supported plywood platform replaces the box spring, which is part of the appeal of a platform bed."],
        ["How do I keep a platform bed from sagging?", "Support the platform with center rails and legs or a perimeter frame with cross slats, so the panel cannot deflect under load."],
        ["Can I add storage under a platform bed?", "Yes. Build drawers or cubbies into the frame, planned as a separate cut-list section, to use the under-bed space."]
      ],
      sources: [
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out platform and frame parts."],
        ["Templates: drawer box cut list", "/templates/drawer-box-cut-list/", "Under-bed drawer parts."]
      ]
    }
  },
  {
    slug: "plywood-desk-build-cut-list",
    category: "CutList",
    title: "Plywood Desk Build: Cut List and Plan",
    description: "Build a plywood desk: a cut list for the top, legs or supports, and a drawer or shelf. Sizing for comfort and a clean modern look from one or two sheets.",
    kicker: "Projects",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["A Desk From Plywood", "A plywood desk is a satisfying, quick build: a flat top on sturdy supports, with optional storage. Plywood gives a large, stable top and a modern look with banded edges. Whether a simple writing desk or a larger work surface, the build comes down to a top and a base, with a cut list to match."],
      ["Comfortable Dimensions", "A common desk height is about 29-30 inches; the top depth around 24-30 inches and width to suit your space. A standing desk runs higher (around 40-42 inches). Set the height to your chair and comfort before cutting, since a desk at the wrong height is a daily annoyance."],
      ["Top and Base", "The top is a plywood panel, often with a doubled or edged front for a thicker look and stiffness. The base can be plywood end panels, a trestle, or legs with aprons. Plywood end panels are simplest and very stable. Match the base style to the look you want and the tools you have."],
      ["A Typical Cut List", "For a 48-inch desk in 3/4-inch plywood: a top at about 24 by 48 inches, two end panels or legs with aprons, a modesty panel or stretcher for rigidity, plus a drawer or shelf if wanted. Band the visible edges. One sheet often covers a simple desk; add a second for storage."],
      ["Adding a Drawer or Shelf", "A shallow drawer under the top or an open shelf adds function. Build the drawer as a small box on slides, or fix a shelf between the supports. Plan these parts into the cut list. Keep the drawer shallow so knees still fit; comfort beats maximizing storage in a desk."]
    ],
    checklist: ["Set the height to your chair and comfort.", "Use a plywood top with a banded or doubled edge.", "Choose end panels, trestle, or legs for the base.", "Add a stretcher or modesty panel for rigidity.", "Keep any drawer shallow for knee room."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Desk base options",
      comparisonColumns: ["Base", "Stability", "Build", "Look"],
      comparisonRows: [
        ["Plywood end panels", "High", "Simple", "Modern"],
        ["Trestle", "High", "Medium", "Classic"],
        ["Legs + aprons", "Good", "More parts", "Traditional"],
        ["Metal legs", "Good", "Buy them", "Minimal"]
      ],
      faqs: [
        ["What height should a desk be?", "About 29-30 inches for a seated desk, set to your chair and comfort. A standing desk runs around 40-42 inches."],
        ["What plywood for a desk top?", "3/4-inch plywood, often with a doubled or edged front for a thicker look and extra stiffness, with banded visible edges."],
        ["Can I build a desk from one sheet of plywood?", "A simple desk often fits on one sheet. Add a second sheet if you want a drawer, shelf, or larger top."],
        ["What is the simplest desk base?", "Plywood end panels are simplest and very stable, joined by a stretcher or modesty panel for rigidity."],
        ["Should a desk have a drawer?", "Optional. A shallow drawer or open shelf adds function; keep a drawer shallow so knee room is preserved under the top."]
      ],
      sources: [
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out the top and base parts."],
        ["Blog: how to hide plywood edges", "/blog/how-to-hide-plywood-edges/", "Finish the visible desk edges cleanly."]
      ]
    }
  },
  {
    slug: "cabinet-door-styles-explained",
    category: "CutList",
    title: "Cabinet Door Styles Explained for Builders",
    description: "Cabinet door styles compared: slab, shaker, raised panel, and inset vs overlay. How each affects the cut list, material, and the look of your cabinets.",
    kicker: "Cabinets",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Doors Define the Look", "Cabinet boxes are mostly hidden; the doors set the style. The main choices are slab, shaker, and raised panel, plus how the door sits on the box (inset or overlay). Each affects material, the cut list, and the build difficulty. Choosing the style early shapes the whole parts plan."],
      ["Slab Doors: Simple and Modern", "A slab door is a single flat panel, often plywood or MDF with banded edges. It is the simplest to make, fast to cut, and gives a clean, modern look. For a plywood project, slab doors keep the cut list short, just rectangular panels, and suit a contemporary kitchen or built-in."],
      ["Shaker Doors: The Popular Middle", "A shaker door is a flat center panel inside a frame of rails and stiles, a classic, versatile look. It needs solid-wood or plywood frame parts plus a panel, so the cut list grows. Shaker is the most popular style for its balance of simplicity and traditional appeal."],
      ["Raised Panel and Beyond", "Raised-panel doors have a shaped, contoured center panel in a frame, a traditional, more involved build needing router or shaper work. They give a richer, formal look. For most DIY plywood projects, slab or shaker is more practical; raised panel suits traditional kitchens and more advanced shops."],
      ["Inset vs Overlay", "Beyond the door face, the door either sits inside the opening (inset) or over it (overlay). Inset is precise and traditional but unforgiving; overlay is forgiving and common. This choice affects door sizing in the cut list, so decide it alongside the door style before sizing the doors."]
    ],
    checklist: ["Choose the door style early; it shapes the plan.", "Use slab doors for the simplest plywood build.", "Pick shaker for a popular, versatile look.", "Reserve raised panel for advanced shops.", "Decide inset vs overlay before sizing doors."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Cabinet door styles",
      comparisonColumns: ["Style", "Difficulty", "Parts", "Look"],
      comparisonRows: [
        ["Slab", "Easy", "One panel", "Modern"],
        ["Shaker", "Medium", "Frame + panel", "Versatile"],
        ["Raised panel", "Hard", "Frame + shaped panel", "Traditional"],
        ["Glass frame", "Medium", "Frame + glass", "Display"]
      ],
      faqs: [
        ["What are the main cabinet door styles?", "Slab (flat panel), shaker (flat panel in a frame), and raised panel (shaped panel in a frame), plus inset or overlay mounting."],
        ["What is the easiest cabinet door to make?", "A slab door, a single flat panel with banded edges. It is fast to cut and keeps the cut list short for a modern look."],
        ["Why are shaker doors so popular?", "They balance a simple flat center panel with a traditional framed look, suiting both modern and classic kitchens, and are moderate to build."],
        ["What is the difference between inset and overlay doors?", "Inset doors sit inside the cabinet opening; overlay doors sit over it. Inset is precise and traditional; overlay is forgiving and common."],
        ["Does door style change the cut list?", "Yes. Slab doors are one panel each; shaker and raised panel add frame parts. Inset versus overlay changes door sizing too."]
      ],
      sources: [
        ["Blog: face frame vs frameless cabinets", "/blog/face-frame-vs-frameless-cabinets/", "How the box style pairs with doors."],
        ["Compare: plywood vs MDF", "/compare/plywood-vs-mdf/", "Material choices for door panels."]
      ]
    }
  },
  {
    slug: "how-to-calculate-sheets-for-a-project",
    category: "CutList",
    title: "How to Calculate How Many Sheets You Need",
    description: "A clear method to calculate plywood sheets for any project: list parts, account for kerf and grain, add waste, and verify with a layout. Stop over- or under-buying.",
    kicker: "Estimating",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Why Area Math Isn't Enough", "Dividing total part area by sheet area gives a floor, not the real answer. Parts are rectangles that must physically fit, with kerf between them and grain direction limiting rotation. Two projects with the same total area can need different sheet counts depending on how the parts pack. A layout, not just arithmetic, gives the true number."],
      ["Step 1: List Every Part", "Write down every part with its size and quantity, including hidden ones like backs, cleats, and stretchers. Missing parts is the top cause of running short. A complete list is the foundation; everything after depends on it being accurate and total."],
      ["Step 2: Account for Kerf and Grain", "Each cut removes a blade-width of material (kerf), and grain-locked parts cannot rotate to fit better. Both reduce how tightly parts pack. Set your real kerf and mark grain-locked parts so the count reflects how the sheet actually cuts, not an ideal packing."],
      ["Step 3: Add a Waste Allowance", "Real layouts leave offcuts and trim. Add roughly 15-20 percent over the theoretical minimum for kerf, edges, grain, and the occasional mistake. This buffer is the difference between finishing the project and a second trip for one more sheet."],
      ["Step 4: Verify With a Layout", "The reliable way to get the count is to lay the parts out on sheets, by hand or with a calculator, and see how many sheets it actually takes. The layout catches a part that does not fit and finds a tighter arrangement. That number, not the area math, is what you buy."]
    ],
    checklist: ["Do not trust area math alone for the count.", "List every part, including hidden ones.", "Set real kerf and mark grain-locked parts.", "Add a 15-20 percent waste allowance.", "Verify the count with an actual layout."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Estimating methods",
      comparisonColumns: ["Method", "Effort", "Accuracy", "Note"],
      comparisonRows: [
        ["Area math", "Low", "Rough floor", "Underestimates"],
        ["Area + 20% buffer", "Low", "Better", "Quick estimate"],
        ["Hand layout", "Medium", "Good", "Catches misfits"],
        ["Calculator layout", "Low", "Best", "Optimizes packing"]
      ],
      faqs: [
        ["How do I calculate how many sheets of plywood I need?", "List every part, set kerf and grain, add a 15-20 percent waste allowance, then lay the parts out on sheets to get the real count."],
        ["Why isn't total area divided by sheet area enough?", "Parts are rectangles that must physically fit with kerf between them, and grain limits rotation, so packing, not area, sets the count."],
        ["How much waste should I add to a sheet estimate?", "About 15-20 percent over the theoretical minimum, covering kerf, trim, grain direction, and the occasional mistake."],
        ["What is the most accurate way to count sheets?", "Lay the parts out on sheets with a calculator. The layout finds the tightest packing and catches parts that do not fit."],
        ["What causes running short on plywood?", "Usually missing parts from the list or ignoring kerf and grain. A complete list and a real layout prevent it."]
      ],
      sources: [
        ["Learn: how many sheets of plywood do I need", "/learn/how-many-sheets-of-plywood-do-i-need/", "The full sheet-count method."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay parts out to get the real count."]
      ]
    }
  },
  {
    slug: "reducing-cost-on-a-plywood-project",
    category: "CutList",
    title: "Reducing Cost on a Plywood Project",
    description: "Cut plywood project costs without cutting quality: smart grade choices, tighter layouts, less waste, and reusing offcuts. Practical ways to spend less.",
    kicker: "Cost",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Cost Hides in Waste and Grade", "Most plywood project cost is the sheets, and most overspend comes from buying too many or buying too good a grade for the job. Trimming both, through tighter layouts and smarter grade choices, lowers cost without lowering the finished quality where it matters. The savings are in planning, not corner-cutting."],
      ["Buy the Right Grade for Each Part", "Paying for an A-grade face on hidden parts wastes money. Use a good grade only where it shows, doors, finished ends, and a cheaper grade for backs, interiors, and structure. Splitting grades across visible and hidden parts is one of the easiest ways to cut cost with no visible difference."],
      ["Tighten the Layout", "A better sheet layout fits more parts per sheet and may save a whole sheet. Place large parts first, group repeats, and test arrangements. One saved sheet on a multi-sheet project is real money. A calculator that optimizes the layout often finds that extra sheet's worth of parts."],
      ["Reuse Offcuts", "Keep usable offcuts and design later parts around them. Small parts, drawer bottoms, cleats, and backs can come from leftovers instead of new sheets. A simple offcut shelf turns waste into free material. Over several projects, reused offcuts add up to real savings."],
      ["Design for the Sheet", "Choosing part dimensions that divide a sheet evenly (like 16-inch shelves from a 48-inch width) wastes almost nothing. Designing with the 4x8 sheet in mind, rather than forcing odd sizes, lowers waste from the start. Sheet-friendly design is the cheapest saving of all."]
    ],
    checklist: ["Use good grade only where it shows.", "Tighten the layout to save whole sheets.", "Keep and reuse usable offcuts.", "Choose sheet-friendly part dimensions.", "Plan cost savings before buying material."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Where to save",
      comparisonColumns: ["Lever", "Saving", "Effort", "Quality impact"],
      comparisonRows: [
        ["Grade split", "Large", "Low", "None visible"],
        ["Tighter layout", "Whole sheets", "Low", "None"],
        ["Reuse offcuts", "Ongoing", "Low", "None"],
        ["Sheet-friendly sizes", "Large", "Design time", "None"]
      ],
      faqs: [
        ["How do I reduce the cost of a plywood project?", "Use good grade only where it shows, tighten the sheet layout, reuse offcuts, and choose sheet-friendly part sizes to cut waste."],
        ["Does plywood grade affect cost much?", "Yes. Higher grades cost more, so use them only on visible parts and cheaper grades on hidden structure to save without a visible difference."],
        ["How does a better layout save money?", "Fitting more parts per sheet can save a whole sheet on a multi-sheet project, which is real money on every build."],
        ["Are plywood offcuts worth keeping?", "Yes. Usable offcuts become drawer bottoms, cleats, and small parts on later projects, turning waste into free material."],
        ["What is sheet-friendly design?", "Choosing part dimensions that divide a 4x8 sheet evenly, like 16-inch shelves, so layouts waste almost nothing from the start."]
      ],
      sources: [
        ["Learn: how to reduce plywood waste", "/learn/how-to-reduce-plywood-waste/", "Detailed waste-reduction method."],
        ["WoodCutTool wood waste calculator", "/wood-waste-calculator/", "See the cost of waste in your project."]
      ]
    }
  },
  {
    slug: "plywood-offcut-storage-ideas",
    category: "CutList",
    title: "Plywood Offcut Storage Ideas That Work",
    description: "Organize plywood offcuts so you actually reuse them: sorting by size, vertical racks, a usable-size threshold, and labeling. Turn scrap into free material.",
    kicker: "Workshop",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Offcuts Are Free Material, If You Can Find Them", "A pile of plywood scraps is only useful if you can find the right piece when you need it. Most offcuts get wasted not because they are useless but because they are disorganized. A simple storage system turns that pile into a usable inventory that saves real money over time."],
      ["Set a Usable-Size Threshold", "Decide a minimum size worth keeping, say, anything larger than a notebook, and recycle or toss smaller bits. Keeping every sliver fills the shop with unusable scrap. A clear threshold keeps the offcut store to genuinely useful pieces you will actually reach for."],
      ["Sort by Size, Store Vertically", "Sort offcuts into a few size ranges (large panels, medium pieces, small usable bits) and store them vertically in a rack or bin so you can flip through and grab one. Vertical storage saves floor space and lets you see what you have, unlike a flat pile where good pieces hide at the bottom."],
      ["Label Material and Thickness", "Mark each piece or bin with the material and thickness, since a 3/4-inch birch offcut and a 1/2-inch MDF scrap are not interchangeable. A quick pencil note saves digging and prevents grabbing the wrong stock. Labeling is the difference between a system and a pile."],
      ["Design Projects to Use Them", "When planning a new cut list, check the offcut store first and design small parts, backs, drawer bottoms, cleats, around what you have. Using offcuts deliberately, rather than only when convenient, is what makes the storage pay off and keeps new-sheet purchases down."]
    ],
    checklist: ["Set a minimum size worth keeping.", "Recycle or toss unusable small bits.", "Sort by size and store vertically.", "Label material and thickness.", "Plan small parts from offcuts first."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Offcut storage methods",
      comparisonColumns: ["Method", "Findability", "Space", "Note"],
      comparisonRows: [
        ["Vertical rack", "High", "Efficient", "See and grab"],
        ["Sorted bins", "High", "Medium", "By size range"],
        ["Flat pile", "Low", "Wasteful", "Good pieces hide"],
        ["No threshold", "Low", "Cluttered", "Fills with scrap"]
      ],
      faqs: [
        ["How should I store plywood offcuts?", "Set a usable-size threshold, sort by size range, store vertically so you can see and grab pieces, and label material and thickness."],
        ["What size offcut is worth keeping?", "Set your own threshold, often anything larger than a notebook. Recycle or toss smaller bits so the store stays genuinely useful."],
        ["Why store offcuts vertically?", "Vertical storage saves floor space and lets you flip through and see every piece, unlike a flat pile where good pieces hide at the bottom."],
        ["Should I label offcuts?", "Yes. Mark material and thickness, since different species and thicknesses are not interchangeable, saving digging and wrong-stock mistakes."],
        ["How do I actually use my offcuts?", "When planning a cut list, check the offcut store first and design small parts, backs, and cleats around what you already have."]
      ],
      sources: [
        ["Learn: how to reduce plywood waste", "/learn/how-to-reduce-plywood-waste/", "Make the most of every sheet and offcut."],
        ["Blog: reducing cost on a plywood project", "/blog/reducing-cost-on-a-plywood-project/", "Offcuts as a cost-saving lever."]
      ]
    }
  },
  {
    slug: "best-glue-for-plywood-joints",
    category: "CutList",
    title: "Best Glue for Plywood Joints (and How to Use It)",
    seoTitle: "Wood Glue for Plywood Faces, Edges and Dados",
    description: "For a close-fitting joint between bare plywood surfaces indoors, start with interior PVA wood glue. Check the face finish and edge fit first.",
    kicker: "Joint preparation",
    modifiedDate: "2026-12-29",
    useGenericTranslation: false,
    readTime: "4 min",
    accent: "cutlist",
    researchBrief: {
      question: "Will the glue touch bare wood on both sides of the joint?",
      insight: "A plywood shelf may have a bare edge, a coated face and a loose groove. Each calls for a different check. Dry-fit a sample from the actual panel before choosing the glue.",
      metrics: ["Surface coating", "Contact along the joint", "Moisture exposure", "Assembly time"]
    },
    sections: [
      ["Bare plywood faces", "For a dry indoor project, check that both faces are clean, porous and close fitting. A wood glue rated for that use is a reasonable first choice. Paint, melamine and factory finishes change the bonding surface. Check the product label for both materials and test the same finish on scrap."],
      ["A plywood edge in a dado", "Slide a short offcut into a test groove without glue. Check for rocking and inspect the shoulder along both faces. If the groove is loose, correct the fit before assembling the cabinet. For a joint that relies on an exposed edge, verify that the joint design provides the support the project needs."],
      ["Worked example with a shelf offcut", "A ¾ in groove is 24/32 in wide. If the shelf measures 23/32 in, the difference is 1/32 in, about 0.79 mm. That is the total clearance across the slot. Adding more glue leaves the geometry unchanged. Use a second test piece to check the corrected fit."],
      ["When a different adhesive makes sense", "For a damp location, check the exposure rating of both the adhesive and the plywood. An expanding polyurethane product can still require a tight fit. With an epoxy system, use the specified resin, hardener and filler for the joint. Follow that system’s mixing and clamping instructions. Seek a qualified design for structural or load-bearing work."],
      ["Rehearse before opening the bottle", "Lay out the clamps and dry-fit the assembly in order. Time the rehearsal from the first simulated spread to the last clamp. Compare that time with the label limits for your conditions. Break the work into smaller assemblies if necessary. Follow the product’s clamp and cure times before handling or loading the joint."]
    ],
    checklist: ["Identify both bonding surfaces.", "Check a sample from the same sheet.", "Confirm indoor or wet exposure limits.", "Time a dry assembly and prepare clamps.", "Follow the product instructions through full cure."],
    deepDive: {
      comparisonTitle: "Choose by surface and fit",
      comparisonColumns: ["Joint", "First check", "Possible choice", "Stop if"],
      comparisonRows: [
        ["Bare face to face", "Dry indoor use", "Interior PVA", "The faces rock or are coated"],
        ["Edge in a groove", "Fit of the actual panel", "Wood glue rated for the surfaces", "The groove is oversized"],
        ["Coated panel", "Exact coating and mating face", "A compatible adhesive", "The label excludes that surface"],
        ["Exposed to water", "Panel and adhesive ratings", "Product rated for that exposure", "The application falls outside either rating"]
      ],
      faqs: [
        ["Can I use regular wood glue on plywood?", "For dry indoor work, many interior wood glues suit clean, bare, well-fitting wood surfaces. Check the label and test the actual materials."],
        ["Does expanding glue fix a loose plywood joint?", "Foam can hide the space while the joint remains loose. Correct the fit and follow the specific adhesive instructions."],
        ["Is a little squeeze-out proof of a good bond?", "It shows where some adhesive escaped. Check surface preparation, coverage, fit, pressure and cure separately."],
        ["How long should I clamp plywood?", "Use the product instructions for your material and conditions. Clamp time, assembly time and full cure are different limits."]
      ],
      sources: [
        ["Titebond Original Wood Glue", "https://www.titebond.com/print/product/d4d28015-603f-4dfc-a7d9-f684acc71207", "Interior-use limits, clamping and assembly conditions."],
        ["Original Gorilla Glue", "https://gorillatough.com/product/original-gorilla-glue", "Surface preparation and fit for an expanding polyurethane product."],
        ["WEST SYSTEM bonding and clamping", "https://www.westsystem.com/us/instruction/epoxy-basics/bonding-and-clamping/", "Product-specific epoxy wetting, thickening and clamping."],
        ["Plan a glue-up rehearsal", "/glue-up/#planner", "Check your dry run against the time available."],
        ["Measure actual plywood thickness", "/blog/plywood-thickness-actual-vs-nominal/", "Calculate the fit before gluing the shelf."]
      ]
    }
  },
  {
    slug: "pocket-hole-joinery-for-plywood",
    category: "CutList",
    title: "Pocket Hole Joinery for Plywood: A Practical Guide",
    description: "Use pocket holes with plywood: screw length, hole settings, where they work, and where to avoid them. Fast, strong cabinet joints for DIY builds.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Why Pocket Holes Suit Plywood", "Pocket-hole joinery drives an angled screw through one part into another, with the help of a jig, giving fast, strong joints with no clamping while glue cures. For plywood cabinets and shelves, it is a quick, accessible way to assemble boxes and face frames, popular with DIY builders for good reason."],
      ["Set the Jig for Material Thickness", "Pocket-hole jigs adjust for material thickness; set it to your plywood's actual thickness (remember 3/4-inch plywood is about 23/32). The right setting places the screw correctly so it pulls the joint tight without blowing out. Using the wrong thickness setting is the main cause of poor pocket-hole joints."],
      ["Choose the Right Screw", "Use the screw length the jig recommends for your thickness, and coarse-thread screws for plywood and softwoods (fine-thread is for hardwood). The screw must reach into the mating part without poking through. Match screw length and thread to the material for a strong, clean joint."],
      ["Where Pocket Holes Shine", "Pocket holes excel at face frames, attaching stretchers, joining cabinet parts, and quick boxes where the holes are hidden inside. They are fast and strong for these jobs. Add glue for extra strength and to keep the joint from shifting. For most plywood cabinet work, pocket holes plus glue are plenty."],
      ["Where to Be Careful", "Pocket holes into the thin edge of plywood can be weaker because the screw bites into the layered edge; reinforce with glue or choose a different joint there. Visible pocket holes look unfinished, so place them where they hide. Used thoughtfully, they are a great tool; used everywhere, they can disappoint."]
    ],
    checklist: ["Set the jig to the plywood's actual thickness.", "Use the recommended screw length.", "Choose coarse-thread screws for plywood.", "Add glue for stronger joints.", "Hide pocket holes and avoid weak edge joints."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Pocket holes vs other joints",
      comparisonColumns: ["Joint", "Speed", "Strength", "Best for"],
      comparisonRows: [
        ["Pocket holes", "Fast", "Good + glue", "Face frames, boxes"],
        ["Dados", "Medium", "Strong", "Shelves, sides"],
        ["Biscuits", "Medium", "Moderate", "Alignment, edges"],
        ["Screws only", "Fast", "Lower", "Quick utility"]
      ],
      faqs: [
        ["Are pocket holes good for plywood?", "Yes, for face frames, stretchers, and cabinet boxes. Set the jig to actual thickness, use the right screws, and add glue for strong, fast joints."],
        ["What screw length for pocket holes in 3/4 plywood?", "Use the length your jig recommends for that thickness, with coarse-thread screws, so the screw reaches the mating part without poking through."],
        ["Can I pocket-screw into a plywood edge?", "It is weaker because the screw bites into the layered edge. Reinforce with glue or choose a different joint for edge connections."],
        ["Do pocket-hole joints need glue?", "Glue is not strictly required but adds strength and keeps the joint from shifting. For furniture, glue plus pocket screws is a strong combination."],
        ["Where should I avoid pocket holes?", "On visible surfaces, since the holes look unfinished, and in thin plywood edges where they are weaker. Hide them inside the assembly."]
      ],
      sources: [
        ["Blog: best glue for plywood joints", "/blog/best-glue-for-plywood-joints/", "Pair pocket screws with the right glue."],
        ["Blog: cabinet carcass construction basics", "/blog/cabinet-carcass-construction-basics/", "Where joints go in a cabinet box."]
      ]
    }
  },
  {
    slug: "dado-joints-for-shelving-guide",
    category: "CutList",
    title: "Dado Joints for Shelving: A How-To Guide",
    description: "Cut strong dado joints for shelves and cabinets: matching the groove to plywood thickness, depth, and methods with a table saw or router.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Why Dados for Shelves", "A dado is a flat-bottomed groove that a shelf or panel sits in, giving a strong, self-aligning, load-bearing joint. For fixed shelves and cabinet sides, dados beat screws alone: the groove carries weight and holds the part square. They are a hallmark of solid cabinet construction."],
      ["Match the Dado to Real Thickness", "The groove must match the actual plywood thickness, and since 3/4-inch plywood is really about 23/32, a 3/4-inch dado is too loose. Use an undersized or adjustable dado set, or measure and cut to the real thickness, for a snug fit. A sloppy dado defeats the joint's purpose."],
      ["Setting Depth", "A dado is typically cut about one-third to one-half of the panel thickness deep, deep enough to hold and locate the part without weakening the side. Too shallow and it does not hold; too deep and it weakens the panel. Around 1/4 inch deep in 3/4-inch plywood is a common, solid choice."],
      ["Cutting Methods", "A dado stack on a table saw cuts dados quickly and accurately, ideal for repeated shelf grooves. A router with a straight bit and guide works too, especially for stopped dados or away from a table saw. Either way, test the fit on scrap first, as a too-tight or too-loose dado is hard to fix later."],
      ["Planning Dados in the Cut List", "Dados affect part sizing: a shelf in a dado must be cut wider by twice the dado depth to seat fully. Note which parts have dados and add the depth to their length. Forgetting this is a common cut-list error that leaves shelves too short for the grooves."]
    ],
    checklist: ["Use dados for strong, self-aligning shelves.", "Match the groove to actual plywood thickness.", "Cut dados about 1/4 inch deep in 3/4 plywood.", "Test the fit on scrap before the real parts.", "Add dado depth to shelf lengths in the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Dado methods",
      comparisonColumns: ["Method", "Speed", "Best for", "Note"],
      comparisonRows: [
        ["Dado stack (table saw)", "Fast", "Repeated grooves", "Test fit first"],
        ["Router + guide", "Medium", "Stopped dados", "Versatile"],
        ["Multiple saw passes", "Slow", "No dado set", "Tedious"],
        ["Loose fit + screws", "Fast", "Utility only", "Weaker"]
      ],
      faqs: [
        ["What is a dado joint?", "A flat-bottomed groove cut across a panel that a shelf or part sits in, giving a strong, self-aligning, load-bearing joint for shelves and cabinets."],
        ["Why doesn't a 3/4 inch dado fit 3/4 plywood?", "Plywood is undersized, about 23/32 inch, so a true 3/4-inch dado is loose. Cut to the real thickness with an adjustable or undersized dado set."],
        ["How deep should a dado be?", "About one-third to one-half the panel thickness, commonly around 1/4 inch in 3/4-inch plywood, deep enough to hold without weakening the side."],
        ["Can I cut dados with a router?", "Yes. A router with a straight bit and guide cuts dados, especially stopped ones, and works without a table saw or dado stack."],
        ["Do dados change my part sizes?", "Yes. A shelf must be cut wider by twice the dado depth to seat fully, so add the depth to shelf lengths in the cut list."]
      ],
      sources: [
        ["Blog: plywood shelf span and sag guide", "/blog/plywood-shelf-span-and-sag-guide/", "Dados help support load-bearing shelves."],
        ["Blog: how to read plywood dimensions", "/blog/how-to-read-plywood-dimensions/", "Why actual thickness matters for dados."]
      ]
    }
  },
  {
    slug: "how-to-finish-plywood-edges",
    category: "CutList",
    title: "How to Finish Plywood Edges Cleanly",
    description: "Finish exposed plywood edges: edge banding, solid-wood lipping, filler, and paint. Make cut plywood edges look intentional on cabinets and shelves.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["The Edge Is the Tell", "A cut plywood edge shows its plies and any voids, the detail that marks a project as homemade if left raw. Finishing the edge is what makes plywood look like furniture. There are several ways, from quick banding to solid-wood lipping, each suiting a different look and effort level."],
      ["Edge Banding for Speed", "Iron-on veneer banding is the fastest finished edge: press it on, trim flush, and the edge matches the face. It suits cabinets, shelves, and most visible edges. PVC banding is more durable. Banding is the go-to when you want a clean edge with minimal work."],
      ["Solid-Wood Lipping for Durability", "Gluing a strip of solid wood to the edge gives the toughest, most furniture-like result, and lets you round over or profile the edge. It is more work than banding but far more durable, ideal for table edges, shelf fronts, and anywhere that takes wear or wants a shaped edge."],
      ["Filler and Paint for Paint-Grade Work", "If the piece will be painted, you can fill the edge voids with wood filler, sand smooth, and paint over it for a solid-looking edge without banding. This works only for paint-grade projects; the filled edge would show under a clear finish. It is quick and cheap for painted cabinets."],
      ["Choosing by Project", "Match the method to the piece: banding for most cabinets and shelves, solid-wood lipping for tables and high-wear edges, filler and paint for painted work. Plan the chosen method into the cut list, since lipping adds to part size and banding is a finishing step to schedule."]
    ],
    checklist: ["Never leave a visible plywood edge raw.", "Use iron-on banding for fast finished edges.", "Use solid-wood lipping for durable, shaped edges.", "Fill and paint edges on paint-grade work.", "Plan the edge method into the cut list."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Edge finishing methods",
      comparisonColumns: ["Method", "Effort", "Durability", "Finish"],
      comparisonRows: [
        ["Veneer banding", "Low", "Good", "Clear or paint"],
        ["PVC banding", "Low", "Tough", "Color match"],
        ["Solid-wood lipping", "Higher", "Toughest", "Shapeable"],
        ["Filler + paint", "Low", "Moderate", "Paint only"]
      ],
      faqs: [
        ["How do I finish exposed plywood edges?", "Use iron-on veneer banding for speed, solid-wood lipping for durability and shaping, or filler and paint for paint-grade pieces."],
        ["What is the easiest way to cover plywood edges?", "Iron-on veneer banding: press it on with a household iron, trim flush, and the edge matches the face with minimal effort."],
        ["When should I use solid-wood edging?", "For table edges, shelf fronts, and high-wear or shaped edges, where banding would not hold up or you want to round or profile the edge."],
        ["Can I just fill and paint plywood edges?", "Yes, for painted projects. Fill the void edge, sand, and paint. Under a clear finish the filled edge would show, so this is paint-only."],
        ["Does edge finishing change part sizes?", "Solid-wood lipping adds to the part size; banding is a finishing step. Plan the chosen method into the cut list."]
      ],
      sources: [
        ["Blog: edge banding plywood edges guide", "/blog/edge-banding-plywood-edges-guide/", "Detailed banding how-to."],
        ["Blog: how to hide plywood edges", "/blog/how-to-hide-plywood-edges/", "More ways to disguise edges."]
      ]
    }
  },
  {
    slug: "sanding-and-finishing-plywood-guide",
    category: "CutList",
    title: "Sanding and Finishing Plywood: A Guide",
    description: "Sand and finish plywood without sanding through the veneer: grit progression, sealing, and oil vs poly vs paint. Get a smooth, durable plywood finish.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["The Veneer Is Thin", "Plywood's face is a thin veneer, so finishing it is different from solid wood: you can sand right through it. The goal is to smooth and finish without cutting through the surface ply. With a light touch and the right steps, plywood takes a beautiful finish."],
      ["Sand Lightly, Progress Grits", "Start at a moderate grit (around 120-150) and progress to 180-220; going much coarser or pressing hard risks sanding through. Plywood often arrives fairly smooth, so it needs less sanding than solid wood. Light, even passes with the grain are all most plywood faces need."],
      ["Seal Before Finishing", "Plywood and its edges absorb finish unevenly, leading to blotchiness. A sanding sealer or a thinned first coat seals the surface so the topcoat goes on evenly. Edges especially drink finish; seal them well. Sealing is the step that separates a blotchy finish from an even one."],
      ["Oil, Poly, or Paint", "Penetrating oil gives a natural look and is easy to apply but offers less protection. Polyurethane (oil or water-based) builds a durable, protective film, good for tabletops and high-wear surfaces. Paint covers everything and suits paint-grade plywood. Choose by the look and the wear the piece will see."],
      ["Finishing the Edges", "Whatever the face finish, the edges need attention: band or fill them first (raw plywood edges finish poorly), then finish to match. A well-finished face with raw edges looks unfinished. Treat the edges as part of the finishing plan, not an afterthought."]
    ],
    checklist: ["Sand lightly to avoid cutting through the veneer.", "Progress from about 120-150 to 180-220 grit.", "Seal the surface before the topcoat.", "Seal edges well; they drink finish.", "Finish the edges to match the face."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Finish options",
      comparisonColumns: ["Finish", "Look", "Protection", "Ease"],
      comparisonRows: [
        ["Penetrating oil", "Natural", "Lower", "Easy"],
        ["Polyurethane", "Built film", "High", "Medium"],
        ["Paint", "Opaque", "High", "Medium"],
        ["Wax over oil", "Soft sheen", "Low", "Easy"]
      ],
      faqs: [
        ["How do I sand plywood without sanding through?", "Use a light touch and moderate grits (120-150 up to 180-220), sand with the grain, and avoid pressing hard or going too coarse on the thin veneer."],
        ["Why seal plywood before finishing?", "Plywood and its edges absorb finish unevenly, causing blotchiness. A sanding sealer or thinned first coat evens out absorption for a smooth topcoat."],
        ["What is the best finish for plywood?", "Oil for a natural easy finish, polyurethane for durable protection on high-wear surfaces, or paint for paint-grade work. Choose by look and wear."],
        ["Do plywood edges need finishing too?", "Yes. Band or fill the edges first, then finish to match. Raw edges finish poorly and make a good face look unfinished."],
        ["How smooth does plywood need to be sanded?", "Often less than solid wood, since it arrives fairly smooth. Light sanding to 180-220 grit is usually enough for a good finish."]
      ],
      sources: [
        ["Blog: how to finish plywood edges", "/blog/how-to-finish-plywood-edges/", "Edge treatment before finishing."],
        ["Blog: plywood paint grade vs stain grade", "/blog/plywood-paint-grade-vs-stain-grade/", "Choosing plywood for your finish."]
      ]
    }
  },
  {
    slug: "plywood-paint-grade-vs-stain-grade",
    category: "CutList",
    title: "Plywood Paint Grade vs Stain Grade: Which to Buy",
    description: "Paint-grade vs stain-grade plywood: face quality, species, cost, and finish. Choose the right plywood depending on whether you will paint or stain.",
    kicker: "Materials",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Finish Decides the Grade", "Whether you plan to paint or stain a project should decide which plywood you buy. Paint hides the surface, so a cheaper face works; stain and clear finishes show every detail, so the face species and quality matter. Buying the wrong one means either wasted money or a disappointing finish."],
      ["Paint-Grade Plywood", "Paint-grade plywood has a smooth, paintable face but the species and grain are not important since paint covers them. Birch or a smooth utility face is common. It is cheaper than premium stain-grade and ideal for painted cabinets, shaker panels, and anything getting an opaque finish."],
      ["Stain-Grade Plywood", "Stain-grade (or veneer-grade) plywood has an attractive face veneer of a specific species, oak, maple, walnut, chosen for its grain and color under a clear or stained finish. It costs more and demands careful handling to avoid scratches, but it is what gives plywood furniture a real-wood look."],
      ["Matching Species and Grain", "For stain-grade work, the face species must match your design (oak for oak furniture) and ideally the grain should be considered across adjacent parts. Paint-grade frees you from species matching. This is why deciding paint vs stain first simplifies the whole material choice."],
      ["Cost and the Cut List", "Stain-grade plywood costs more, so you may use it only for visible parts and a cheaper paint-grade or utility sheet for hidden structure. Plan the cut list so stain-grade sheets go to visible faces and cheaper sheets to interiors, balancing finish quality and budget."]
    ],
    checklist: ["Decide paint or stain before buying plywood.", "Use paint-grade for opaque, painted finishes.", "Use stain-grade for clear or stained finishes.", "Match the face species for stain-grade work.", "Reserve stain-grade for visible parts to save cost."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Paint-grade vs stain-grade",
      comparisonColumns: ["Factor", "Paint-grade", "Stain-grade", "Edge"],
      comparisonRows: [
        ["Face quality", "Smooth, paintable", "Attractive veneer", "Depends"],
        ["Species matters", "No", "Yes", "Stain-grade"],
        ["Cost", "Lower", "Higher", "Paint-grade"],
        ["Best finish", "Paint", "Stain/clear", "Depends"]
      ],
      faqs: [
        ["What is the difference between paint-grade and stain-grade plywood?", "Paint-grade has a smooth paintable face where species does not matter; stain-grade has an attractive veneer of a specific species for clear or stained finishes."],
        ["Which plywood should I buy if I'm painting?", "Paint-grade plywood. It has a smooth, paintable face at lower cost, since paint hides the species and grain."],
        ["Which plywood for a stained finish?", "Stain-grade (veneer-grade) plywood in the species you want, since a clear or stained finish shows the face grain and color."],
        ["Is stain-grade plywood worth the extra cost?", "For visible parts getting a clear finish, yes. For painted or hidden parts, paint-grade or utility plywood saves money with no visible difference."],
        ["Can I mix paint-grade and stain-grade in a project?", "Yes. Use stain-grade for visible faces and cheaper paint-grade or utility sheets for hidden structure to balance quality and budget."]
      ],
      sources: [
        ["Blog: plywood grades explained for woodworkers", "/blog/plywood-grades-explained-for-woodworkers/", "How face grades work."],
        ["Blog: sanding and finishing plywood guide", "/blog/sanding-and-finishing-plywood-guide/", "Finishing each grade well."]
      ]
    }
  },
  {
    slug: "how-to-hide-plywood-edges",
    category: "CutList",
    title: "How to Hide Plywood Edges: 5 Methods",
    description: "Five ways to hide plywood edges: veneer banding, solid-wood lipping, a applied face frame, filler and paint, and design tricks. Make edges disappear.",
    kicker: "Technique",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Why Edges Give Plywood Away", "The layered, sometimes voided edge is what makes plywood read as plywood rather than solid wood. Hiding it is the key to a professional look. There are several methods, and the best choice depends on the piece, the finish, and how much effort you want to spend."],
      ["1. Veneer Edge Banding", "The most common method: iron-on or glue-on veneer banding covers the edge with a thin matching strip. Trim it flush and it disappears into the face. Fast, cheap, and effective for cabinets and shelves. PVC banding is a durable alternative for high-wear edges."],
      ["2. Solid-Wood Lipping", "Glue a strip of solid wood to the edge for the toughest, most seamless result, especially under a clear finish where it blends with the face species. It also lets you round or profile the edge. More work than banding but the highest-quality hide."],
      ["3. An Applied Face Frame", "On cabinets, a solid-wood face frame covers all the front edges at once, hiding them and adding a traditional look. The frame becomes the visible front, and the plywood edges sit behind it. This is the face-frame cabinet style, which solves edge-hiding by design."],
      ["4. Filler and Paint, or 5. Design Around It", "For painted work, fill the edge voids, sand, and paint for a solid look. Or design so edges are not seen, facing them to a wall, downward, or into a joint. Choosing a layout that hides edges, plus one finishing method, makes plywood look fully intentional."]
    ],
    checklist: ["Hide every visible plywood edge.", "Use veneer banding as the quick default.", "Use solid-wood lipping for the best hide.", "Let a face frame cover cabinet edges.", "Fill and paint, or design edges out of sight."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Edge-hiding methods",
      comparisonColumns: ["Method", "Effort", "Quality", "Best for"],
      comparisonRows: [
        ["Veneer banding", "Low", "Good", "Cabinets, shelves"],
        ["Solid-wood lipping", "Higher", "Best", "Tables, clear finish"],
        ["Face frame", "Medium", "Good", "Cabinets"],
        ["Filler + paint", "Low", "Moderate", "Painted work"]
      ],
      faqs: [
        ["How do I hide plywood edges?", "Use veneer edge banding, solid-wood lipping, an applied face frame, filler and paint on painted work, or design so edges are not seen."],
        ["What is the easiest way to hide plywood edges?", "Iron-on veneer banding, pressed on and trimmed flush, hides edges quickly and cheaply for most cabinets and shelves."],
        ["What hides plywood edges best under a clear finish?", "Solid-wood lipping in the matching species, which blends seamlessly and can be shaped, gives the most invisible result under clear finishes."],
        ["Do face frames hide plywood edges?", "Yes. A solid-wood face frame covers all the front cabinet edges at once, hiding them by design in the face-frame style."],
        ["Can I hide plywood edges with paint?", "On painted work, fill the void edges, sand, and paint for a solid look. Under a clear finish, banding or lipping is needed instead."]
      ],
      sources: [
        ["Blog: edge banding plywood edges guide", "/blog/edge-banding-plywood-edges-guide/", "Banding step by step."],
        ["Blog: face frame vs frameless cabinets", "/blog/face-frame-vs-frameless-cabinets/", "Face frames hide edges by design."]
      ]
    }
  },
  {
    slug: "estimating-plywood-for-built-ins",
    category: "CutList",
    title: "Estimating Plywood for Built-Ins and Bookcases",
    description: "Estimate plywood for built-in shelving and bookcases: counting carcass, shelves, backs, and trim, plus waste. Plan material for a wall of built-ins.",
    kicker: "Estimating",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Built-Ins Use More Than You Think", "A wall of built-in bookcases or cabinets adds up fast: sides, shelves, tops, bottoms, backs, and face trim across several bays. Estimating before you buy prevents both running short and overbuying. Built-ins reward careful counting because the part list is long and repetitive."],
      ["Count by Bay", "Break the built-in into bays (vertical sections) and count one bay's parts, then multiply by the number of bays, adding shared parts like a continuous top or base. Standardizing bay widths makes this multiplication clean and the cutting efficient. Per-bay counting keeps a big project manageable."],
      ["Don't Forget Backs and Trim", "Backs (often 1/4-inch plywood) cover the whole wall and add up. Face-frame or trim parts, usually solid wood, are a separate count. Adjustable shelves multiply quickly. Listing every category, carcass, shelves, backs, trim, prevents the classic underestimate that counts only the visible boxes."],
      ["Add Waste and Verify", "Built-ins use several sheets, so a tight layout and a 15-20 percent waste buffer matter. The reliable estimate comes from laying all the parts out on sheets. With many repeated parts, an optimized layout can save sheets, so verifying with a calculator pays off on a project this size."],
      ["From Estimate to Cut List", "Use the estimate to budget and buy, then refine into a full cut list for cutting. Group identical shelves and sides so they cut together, and plan the cut order so long carcass parts come off the sheet first. A built-in is really many repeated cabinets, so batching is the key to efficiency."]
    ],
    checklist: ["Count parts per bay, then multiply.", "Standardize bay widths for clean math.", "Include backs, trim, and adjustable shelves.", "Add a 15-20 percent waste buffer.", "Verify the count with a sheet layout."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Built-in part categories",
      comparisonColumns: ["Category", "Material", "Counts fast", "Note"],
      comparisonRows: [
        ["Carcass sides", "3/4 plywood", "Per bay", "Standardize width"],
        ["Shelves", "3/4 plywood", "Multiply up", "Adjustable"],
        ["Backs", "1/4 plywood", "Whole wall", "Easy to forget"],
        ["Trim / face", "Solid wood", "Separate", "Finishing"]
      ],
      faqs: [
        ["How do I estimate plywood for built-ins?", "Count one bay's parts, multiply by the bays, add shared parts, include backs and trim, add 15-20 percent waste, then verify with a layout."],
        ["Why do built-ins use so much plywood?", "They have long, repetitive part lists, sides, shelves, tops, bottoms, and backs, across several bays, so the totals add up faster than expected."],
        ["Should I standardize bay widths?", "Yes. Equal bay widths make the part-count multiplication clean and let identical parts batch-cut efficiently with less waste."],
        ["Do I count the backs separately?", "Yes. Backs, often 1/4-inch plywood covering the whole wall, are easy to forget but add up, so list them as their own category."],
        ["How accurate is a built-in plywood estimate?", "Good enough to budget and buy when you count all categories and add waste. Refine into a full cut list and layout before final cutting."]
      ],
      sources: [
        ["Templates: bookcase cut list", "/templates/bookcase-cut-list/", "A bookcase cut list to scale up."],
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out all the built-in parts."]
      ]
    }
  },
  {
    slug: "cut-list-for-a-bookshelf-wall",
    category: "CutList",
    title: "Cut List for a Bookshelf Wall (Wall of Shelves)",
    description: "Plan a full bookshelf wall: a repeating cut list of sides, shelves, and backs across bays, with span-safe shelves. Build a wall of books cleanly.",
    kicker: "Projects",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["A Wall of Books, Planned Right", "A floor-to-ceiling bookshelf wall is a striking project and a repetitive one: the same bay repeated across the wall. Planning it as a repeating unit, rather than one giant piece, makes the cut list manageable and the cutting efficient. Get one bay right and the rest follow."],
      ["Design the Repeating Bay", "Choose a bay width that keeps shelves within span limits (around 30-36 inches for 3/4-inch plywood with books) and divides the wall evenly. Each bay is two sides (shared between neighbors), a set of shelves, a top, a bottom, and a back. Repeating this unit across the wall sets the whole parts list."],
      ["Span-Safe Shelves for Books", "Books are heavy, so shelf span matters. Keep bays narrow enough that 3/4-inch shelves do not sag, or add a stiffening front edge to each shelf. A sagging book shelf is the classic failure of an over-wide bookcase, so design the bay width around the load from the start."],
      ["The Repeating Cut List", "For each bay in 3/4-inch plywood: two sides (or one shared between bays), several shelves at bay width, a top, a bottom, and a 1/4-inch back. Multiply by the bay count, subtracting shared sides. Batch the identical shelves and sides so they cut together. A template plus a calculator turns this into a sheet plan fast."],
      ["Assembly and Anchoring", "Build the bays, join them into a wall unit, and anchor the top to the wall studs so a tall bookcase cannot tip, an important safety step. Scribe trim to the wall and ceiling for a built-in look. The repeating structure makes a big wall achievable from a clear, repeated cut list."]
    ],
    checklist: ["Design one repeating bay and multiply it.", "Set bay width within shelf span limits.", "Add a front edge for heavy book loads.", "Batch identical shelves and sides.", "Anchor a tall bookcase wall to studs."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Bookshelf wall per bay",
      comparisonColumns: ["Part", "Qty/bay", "Material", "Note"],
      comparisonRows: [
        ["Side", "1-2", "3/4 plywood", "Shared between bays"],
        ["Shelf", "5-7", "3/4 plywood", "Span-safe width"],
        ["Top / bottom", "2", "3/4 plywood", "Per bay"],
        ["Back", "1", "1/4 plywood", "Squares the bay"]
      ],
      faqs: [
        ["How do I plan a bookshelf wall?", "Design one repeating bay within shelf span limits, then multiply its parts across the wall, batching identical shelves and sides for efficient cutting."],
        ["How wide should bookshelf bays be?", "Keep 3/4-inch plywood shelves within about 30-36 inches of span for books, or add a stiffening front edge, so they do not sag under load."],
        ["How do I stop book shelves from sagging?", "Keep bays narrow enough for the load or glue a solid-wood front edge to each shelf to stiffen it against the weight of books."],
        ["Do bookshelf bays share sides?", "They can. Adjacent bays can share a common side panel, which you account for when multiplying the per-bay parts across the wall."],
        ["Do I need to anchor a bookshelf wall?", "Yes. Anchor the top into wall studs so a tall, heavy bookcase cannot tip, an important safety step for floor-to-ceiling units."]
      ],
      sources: [
        ["Templates: bookcase cut list", "/templates/bookcase-cut-list/", "A single bookcase to repeat across a wall."],
        ["Blog: plywood shelf span and sag guide", "/blog/plywood-shelf-span-and-sag-guide/", "Set span-safe shelf widths."]
      ]
    }
  },
  {
    slug: "plywood-toy-box-cut-list",
    category: "CutList",
    title: "Plywood Toy Box Cut List and Safe Build",
    description: "Build a plywood toy box: a simple cut list for the box, lid, and base, plus safety tips like a soft-close or stay hinge. A quick, sturdy kids' project.",
    kicker: "Projects",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["A Great Beginner Project", "A toy box is a simple, rewarding plywood build: a box with a lid. It uses little material, goes together fast, and teaches the basics of cutting and assembly. With a couple of safety touches, it is a sturdy, useful piece kids will fill in minutes. One sheet usually covers it."],
      ["Simple Box Construction", "The box is four sides and a bottom, joined with glue and screws, dados, or pocket holes. Round over or soften the top edges for little hands. Keep proportions friendly, not too deep for a child to reach the bottom. A simple, solid box is all the structure a toy box needs."],
      ["The Lid and Safe Hinges", "A flat plywood lid on top finishes the box, but the hinge matters for safety: use a soft-close or a lid-stay hinge that holds the lid open and lowers it gently, so it cannot slam on fingers. Avoid a plain hinge that lets the lid drop. Ventilation gaps are also wise in case a child climbs in."],
      ["A Typical Cut List", "For a roughly 30 by 16 by 16 inch toy box in 3/4-inch plywood: two long sides, two short sides, a bottom, and a lid, plus optional base trim or feet. Band or soften the visible edges. Adjust the size to the space and the toys. The whole box fits easily on a single sheet."],
      ["Finish for Kids", "Use a child-safe, durable finish, a water-based poly or a kid-safe paint, and sand all edges smooth. Round sharp corners. A toy box takes abuse, so a tough, easy-clean finish pays off. Safe materials and smooth edges turn a simple box into a piece you are happy to hand to a child."]
    ],
    checklist: ["Build a simple four-sided box with a bottom.", "Round over the top edges for small hands.", "Use a soft-close or lid-stay hinge.", "Add ventilation gaps for safety.", "Finish with a durable, child-safe coating."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Toy box parts",
      comparisonColumns: ["Part", "Qty", "Size (in)", "Note"],
      comparisonRows: [
        ["Long side", "2", "30 x 16", "Box walls"],
        ["Short side", "2", "16 x 16", "Box ends"],
        ["Bottom", "1", "~28 x 14", "Inside box"],
        ["Lid", "1", "~31 x 17", "Safe hinge"]
      ],
      faqs: [
        ["What plywood for a toy box?", "3/4-inch plywood for a sturdy box and lid, with banded or softened edges and a child-safe finish. One sheet usually covers a toy box."],
        ["How do I make a toy box lid safe?", "Use a soft-close or lid-stay hinge that holds the lid open and lowers it gently, so it cannot slam on a child's fingers."],
        ["Should a toy box have ventilation?", "Yes, ventilation gaps are wise in case a child climbs inside, along with a non-locking lid that opens easily from within."],
        ["How big should a toy box be?", "Around 30 by 16 by 16 inches is common, but size it to the space and toys, and not so deep that a child cannot reach the bottom."],
        ["What finish is safe for a toy box?", "A child-safe, durable finish like water-based poly or kid-safe paint, with all edges sanded smooth and corners rounded."]
      ],
      sources: [
        ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Lay out the toy box parts on a sheet."],
        ["Blog: best glue for plywood joints", "/blog/best-glue-for-plywood-joints/", "Strong glue for a kid-proof box."]
      ]
    }
  },
  {
    slug: "plywood-cabinet-shop-workflow",
    category: "CutList",
    title: "Plywood Cabinet Shop Workflow: Bid to Install",
    description: "A small cabinet shop workflow with plywood: from bid and cut list to batch cutting, assembly, and install. Organize a project for speed and accuracy.",
    kicker: "Workflow",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["A Workflow Beats Improvising", "A small cabinet job goes smoother with a repeatable workflow: bid, cut list, material, batch cut, assemble, finish, install. Each stage feeds the next. Improvising leads to forgotten parts and wasted sheets; a workflow keeps the project on time and on budget, even for a one-person shop."],
      ["Bid and Cut List First", "Start with measurements and a bid, then turn the design into a complete cut list before buying anything. The cut list drives the material order and the schedule. Nailing this stage, every part listed, kerf and grain set, prevents the expensive surprises that derail a job mid-build."],
      ["Order Material and Batch Cut", "From the cut list, order the right number of sheets plus a buffer. Then batch-cut: break all sheets down, then cut all identical parts together. Batching by part type is far faster than building cabinets one at a time, and it keeps repeated parts consistent across the job."],
      ["Assemble in a Logical Order", "Assemble carcasses, then doors and drawers, then hang hardware. Working in stages, all boxes, then all doors, keeps setups efficient. Label parts as they are cut so assembly is sorting, not puzzling. A clear assembly order turns a pile of parts into finished cabinets quickly."],
      ["Finish and Install", "Finish before or after assembly depending on the method, then deliver and install, anchoring to studs and scribing to walls. A final checklist, hardware, adjustment, touch-up, closes the job. The workflow that began with a careful cut list pays off in a smooth install with no missing parts."]
    ],
    checklist: ["Bid from real measurements first.", "Build a complete cut list before buying.", "Order sheets plus a waste buffer.", "Batch-cut all identical parts together.", "Assemble and install in a logical order."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Workflow stages",
      comparisonColumns: ["Stage", "Output", "Key tool", "Note"],
      comparisonRows: [
        ["Bid", "Price, scope", "Measurements", "Accuracy first"],
        ["Cut list", "Part list", "Calculator", "Drives material"],
        ["Batch cut", "All parts", "Saw + layout", "Group by type"],
        ["Assemble/install", "Cabinets", "Hardware", "Anchor to studs"]
      ],
      faqs: [
        ["What is a good cabinet shop workflow?", "Bid, complete cut list, order material, batch-cut by part type, assemble in stages, finish, then install. Each stage feeds the next for a smooth job."],
        ["Why batch-cut cabinet parts?", "Cutting all identical parts together is far faster and more consistent than building cabinets one at a time, and it keeps repeated parts uniform."],
        ["Should I make the cut list before ordering material?", "Yes. The cut list tells you exactly how many sheets to order plus a buffer, preventing both shortages and overbuying."],
        ["In what order do I assemble cabinets?", "Carcasses first, then doors and drawers, then hardware, working in stages so setups stay efficient and labeled parts sort easily."],
        ["How does a workflow save time on a cabinet job?", "It prevents forgotten parts and wasted sheets, keeps cutting and assembly efficient through batching, and makes the install predictable."]
      ],
      sources: [
        ["Learn: best woodworking calculator workflow", "/learn/best-woodworking-calculator-workflow/", "Tools across the workflow."],
        ["Templates: kitchen cabinet cut list", "/templates/kitchen-cabinet-cut-list/", "Cut list to drive the job."]
      ]
    }
  },
  {
    slug: "how-to-batch-cut-repeated-parts",
    category: "CutList",
    title: "How to Batch Cut Repeated Parts Accurately",
    description: "Batch-cut identical woodworking parts: stop blocks, ganging, and a cut order that keeps repeats consistent. Speed up shelves, sides, and drawer parts.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Why Batch Cutting Wins", "Most cabinet and shelving projects have many identical parts: shelves, sides, drawer pieces. Cutting them one at a time is slow and invites inconsistency. Batch cutting, making all identical parts in one setup, is faster and keeps every repeat the same size, which is what makes assembly fit."],
      ["Use Stop Blocks for Length", "A stop block clamped to a fence or sled sets a repeatable length: register each part against the stop and cut, and every piece comes out identical without re-measuring. This is the single most effective batch-cutting technique. Set the stop once and produce a stack of matching parts quickly and accurately."],
      ["Gang Parts Where Safe", "Cutting two or three thin parts stacked (ganged) at once can speed some operations, where the setup is safe and the parts stay aligned. It is common for sanding or routing matching parts together. For sawing, gang only when it is safe and the stack cannot shift; otherwise use a stop block on single parts."],
      ["Set Up Once, Cut Many", "The efficiency of batching comes from minimizing setups. Cut all parts of one width before changing the fence, all parts of one length before moving the stop. Group the cut list by dimension so the saw setup changes as few times as possible. Fewer setups means faster, more consistent cutting."],
      ["Plan Batches in the Cut List", "Organize the cut list by part type and dimension so identical parts are grouped and obvious. Then cut in that order: break down sheets, cut all the sides, all the shelves, all the backs. A cut list sorted for batching turns a long parts list into a fast, consistent cutting session."]
    ],
    checklist: ["Cut identical parts in one setup.", "Use a stop block for repeatable lengths.", "Gang parts only where safe and aligned.", "Minimize setup changes by grouping dimensions.", "Sort the cut list by part type for batching."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Batch-cutting aids",
      comparisonColumns: ["Aid", "Use", "Benefit", "Note"],
      comparisonRows: [
        ["Stop block", "Repeat length", "Identical parts", "Set once"],
        ["Sled + stop", "Crosscuts", "Square repeats", "Safe handling"],
        ["Fence setting", "Repeat width", "Consistent rips", "Group widths"],
        ["Ganging", "Multiple parts", "Speed", "Only when safe"]
      ],
      faqs: [
        ["How do I cut many identical parts accurately?", "Use a stop block to set a repeatable length, register each part against it, and cut all identical parts in one setup for consistent sizes."],
        ["What is a stop block?", "A block clamped to a fence or sled that each part registers against, so every cut is the same length without re-measuring each piece."],
        ["Is it safe to gang-cut parts?", "Sanding and routing matching parts together is common. For sawing, gang only when the stack is secure and aligned; otherwise cut single parts against a stop."],
        ["How do I minimize saw setups when batching?", "Cut all parts of one dimension before changing the fence or stop, grouping the cut list by width and length so setups change as little as possible."],
        ["Why does batch cutting improve accuracy?", "All identical parts come from one setup, so they match exactly, which is what makes repeated cabinet and shelf parts assemble cleanly."]
      ],
      sources: [
        ["Blog: crosscut sled basics for sheet goods", "/blog/crosscut-sled-basics-for-sheet-goods/", "Sled and stops for repeats."],
        ["Learn: how to read a cut list", "/learn/how-to-read-a-cut-list/", "Sort a cut list for batching."]
      ]
    }
  },
  {
    slug: "grain-matching-cabinet-doors-guide",
    category: "CutList",
    title: "Grain Matching Cabinet Doors: A Guide",
    description: "Grain matching plywood cabinet doors and panels: sequence matching, layout for continuous grain, and when it matters. Get a professional cabinet look.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Grain Matching Sets Quality Apart", "On stained or clear-finished cabinets, how the grain flows across doors and panels separates a professional job from a homemade one. Grain matching, arranging parts so the grain looks continuous or coordinated, takes planning at the cut-list stage. It costs some extra material but transforms the finished look."],
      ["Plan Grain at Layout Time", "Grain matching has to be planned before cutting, when you lay parts on the sheet. You cannot match grain after the fact. Mark which parts must coordinate, lock their rotation to keep grain direction, and lay them out from the same area of a sheet so their grain relates. This is why grain-locked parts limit how tightly a sheet packs."],
      ["Sequence and Continuous Grain", "For a run of doors, sequence matching cuts them in order from the same sheet so the grain flows from one door to the next, like a book. For a single wide panel made of two pieces, book-matching mirrors the grain. Decide the effect you want, then lay out the parts to achieve it."],
      ["The Cost in Material", "Grain matching uses more material because you cannot freely rotate or nest grain-locked parts; they must come from specific areas with the right grain direction. Budget extra plywood for visible, grain-matched parts. The trade-off, more material for a better look, is worth it on visible faces and not on hidden parts."],
      ["When It Matters and When It Doesn't", "Grain matching matters on stained or clear-finished visible doors and panels. It does not matter on painted work (paint hides grain) or hidden parts. Spend the effort and material only where the grain shows. Knowing where to bother keeps the cost of matching focused on the parts that benefit."]
    ],
    checklist: ["Plan grain matching before cutting.", "Lock rotation on grain-matched parts.", "Lay coordinated parts from the same sheet area.", "Budget extra material for matched parts.", "Skip matching on painted or hidden parts."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Grain matching approaches",
      comparisonColumns: ["Approach", "Effect", "Material cost", "Use"],
      comparisonRows: [
        ["Sequence match", "Grain flows across doors", "Higher", "Door runs"],
        ["Book match", "Mirrored grain", "Higher", "Wide panels"],
        ["Direction lock only", "Consistent direction", "Moderate", "General"],
        ["No matching", "Random", "Lowest", "Painted/hidden"]
      ],
      faqs: [
        ["What is grain matching on cabinets?", "Arranging doors and panels so the grain looks continuous or coordinated across them, giving stained or clear-finished cabinets a professional look."],
        ["When does grain matching matter?", "On visible, stained or clear-finished doors and panels. It does not matter on painted work, which hides grain, or on hidden parts."],
        ["Does grain matching use more plywood?", "Yes. Grain-locked parts cannot be freely rotated or nested, so they need specific sheet areas, using more material than an unrestricted layout."],
        ["How do I get continuous grain across doors?", "Sequence-match: cut the doors in order from the same sheet so the grain flows from one to the next, planned at layout time."],
        ["Can I grain match after cutting?", "No. It must be planned before cutting, when laying parts on the sheet, by locking rotation and choosing which areas parts come from."]
      ],
      sources: [
        ["Worked feature: continuous-grain drawer fronts", "/blog/continuous-grain-drawer-fronts-master-blank/", "Calculate a master blank, kerf, reveals, and ordered front coordinates."],
        ["Blog: cabinet door styles explained", "/blog/cabinet-door-styles-explained/", "Door styles that show grain."],
        ["Learn: sheet layout optimization", "/learn/sheet-layout-optimization/", "Lay out grain-locked parts."]
      ]
    }
  },
  {
    slug: "plywood-thickness-chart-guide",
    category: "CutList",
    title: "Plywood Thickness Chart and What Each Is For",
    description: "A plywood thickness guide: 1/4, 1/2, 3/4 inch and more, their actual sizes, and what each thickness is used for in cabinets, shelves, and backs.",
    kicker: "Materials",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Thickness Drives the Job", "Plywood comes in a range of thicknesses, each suited to different parts. Choosing the right one balances strength, weight, and cost. Knowing what each thickness is for, and that the actual size is less than nominal, lets you spec parts correctly and avoid both flimsy and over-built results."],
      ["The Common Thicknesses", "The workhorses are 1/4, 1/2, and 3/4 inch (actually about 7/32, 15/32, and 23/32). Quarter-inch suits backs and panels, half-inch suits drawers and light shelves, three-quarter-inch is the default for carcasses, shelves, and structure. Thinner (1/8) and thicker (1, 1-1/8) sheets exist for special uses."],
      ["What Each Is For", "1/4 inch: cabinet backs, drawer bottoms, panels. 1/2 inch: drawer sides, light shelves, smaller boxes. 3/4 inch: cabinet sides, tops, bottoms, shelves, most structure. The thicker the part's job, the thicker the plywood, with 3/4 inch covering the majority of furniture and cabinet structure."],
      ["Mixing Thicknesses in One Project", "A typical cabinet uses 3/4-inch for the carcass and shelves, 1/2-inch for drawer boxes, and 1/4-inch for the back, three thicknesses in one piece. Plan the cut list by thickness so you order the right sheets of each and cut them in their own groups."],
      ["Remember Actual vs Nominal", "Because plywood is undersized, joinery must use the actual thickness. A dado for a 3/4-inch shelf is cut to about 23/32. Measure your specific sheets, as thickness can vary slightly by source. A thickness chart gets you close; your calipers confirm the real number for joinery."]
    ],
    checklist: ["Match thickness to each part's job.", "Use 1/4 inch for backs and drawer bottoms.", "Use 1/2 inch for drawers and light shelves.", "Use 3/4 inch for carcasses and structure.", "Cut joinery to actual, not nominal, thickness."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Plywood thickness uses",
      comparisonColumns: ["Nominal", "Actual", "Common use", "Note"],
      comparisonRows: [
        ["1/4 in", "~7/32", "Backs, bottoms, panels", "Light"],
        ["1/2 in", "~15/32", "Drawers, light shelves", "Mid"],
        ["3/4 in", "~23/32", "Carcass, shelves, structure", "Default"],
        ["1 in+", "~ varies", "Workbench tops, heavy", "Special"]
      ],
      faqs: [
        ["What plywood thicknesses are there?", "Common ones are 1/4, 1/2, and 3/4 inch (actually about 7/32, 15/32, 23/32), with thinner and thicker sheets for special uses."],
        ["What thickness plywood for cabinet backs?", "1/4-inch plywood is standard for cabinet backs and drawer bottoms, set into a rabbet or groove to square and stiffen the box."],
        ["What thickness for cabinet sides and shelves?", "3/4-inch plywood is the default for carcass sides, tops, bottoms, and shelves, giving the strength and screw holding structure needs."],
        ["Can I use different thicknesses in one cabinet?", "Yes, and you usually should: 3/4-inch carcass, 1/2-inch drawers, 1/4-inch back, planned by thickness in the cut list."],
        ["Why measure thickness for joinery?", "Plywood is undersized and varies slightly, so dados and grooves must match the actual thickness, around 23/32 for nominal 3/4-inch."]
      ],
      sources: [
        ["Blog: how to read plywood dimensions", "/blog/how-to-read-plywood-dimensions/", "Nominal vs actual sizing."],
        ["Blog: how thick plywood for shelves", "/blog/how-thick-plywood-for-shelves/", "Choosing shelf thickness."]
      ]
    }
  },
  {
    slug: "common-plywood-cutting-mistakes",
    category: "CutList",
    title: "Common Plywood Cutting Mistakes (and Fixes)",
    description: "Avoid the common plywood cutting mistakes: forgetting kerf, ignoring grain, miscounting parts, tearout, and bad cut order. Fixes for cleaner results.",
    kicker: "Technique",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Most Mistakes Are Predictable", "Plywood cutting goes wrong in a handful of repeatable ways: forgotten kerf, ignored grain, miscounted parts, tearout, and a bad cut order. Each is avoidable with a little planning. Knowing the common mistakes ahead of time is the easiest way to avoid wasting expensive sheets."],
      ["Forgetting Kerf", "Every cut removes a blade-width of material. Plan a layout ignoring kerf and parts will not fit; the last piece comes up short. Set your real kerf in the cut list so the layout accounts for the material each cut removes. Forgotten kerf is the most common reason a layout that looks right fails on the saw."],
      ["Ignoring Grain Direction", "On visible parts, grain direction matters for looks; cut a door with the grain running the wrong way and it looks off. Mark grain-locked parts and keep their rotation fixed in the layout. Ignoring grain saves material but ruins the appearance of stained or clear-finished work."],
      ["Miscounting and Tearout", "Missing a part, especially hidden ones like backs and cleats, means running short or rebuilding. List every part. Tearout from a dull or coarse blade ruins edges; use a sharp fine-tooth blade and support the cut. These two mistakes, miscounting and tearout, account for a lot of wasted material and time."],
      ["Bad Cut Order", "Cutting in the wrong order can trap a part you need or leave a piece too small to handle safely. Plan the cut sequence so the first cuts free the large parts and keep offcuts usable. A good cut order, large parts first, repeats grouped, is the difference between a smooth session and a frustrating one."]
    ],
    checklist: ["Set real kerf so parts actually fit.", "Mark and lock grain on visible parts.", "List every part, including hidden ones.", "Use a sharp blade and support cuts to avoid tearout.", "Plan the cut order before starting."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Common mistakes and fixes",
      comparisonColumns: ["Mistake", "Result", "Fix", "Note"],
      comparisonRows: [
        ["Forgot kerf", "Parts short", "Set real kerf", "Most common"],
        ["Ignored grain", "Looks wrong", "Lock rotation", "Visible parts"],
        ["Miscounted", "Run short", "List all parts", "Include hidden"],
        ["Tearout", "Ruined edges", "Sharp blade + support", "Fine-tooth"]
      ],
      faqs: [
        ["What are common plywood cutting mistakes?", "Forgetting kerf, ignoring grain direction, miscounting parts, tearout from dull blades, and a bad cut order that traps parts or leaves unsafe offcuts."],
        ["Why do my plywood parts come up short?", "Usually forgotten kerf. Each cut removes a blade-width; set your real kerf in the layout so parts account for it and fit."],
        ["How do I avoid tearout on plywood?", "Use a sharp fine-tooth blade, support the exit face, and consider scoring the cut, so the veneer is sliced cleanly rather than splintered."],
        ["What is a bad cut order?", "A sequence that traps a needed part or leaves pieces too small to handle safely. Cut large parts first and group repeats to avoid it."],
        ["How do I stop miscounting parts?", "List every part, including hidden ones like backs, cleats, and stretchers, before cutting, since missing parts is a top cause of running short."]
      ],
      sources: [
        ["Learn: saw kerf explained", "/learn/saw-kerf-explained/", "Why kerf matters in every cut."],
        ["Blog: how to avoid tearout cutting plywood", "/blog/how-to-avoid-tearout-cutting-plywood/", "Detailed tearout fixes."]
      ]
    }
  },
  {
    slug: "how-to-plan-a-plywood-project",
    category: "CutList",
    title: "How to Plan a Plywood Project From Start to Finish",
    description: "Plan any plywood project: from design and dimensions to parts list, sheet count, cut order, and assembly. A clear process for first-timers and pros.",
    kicker: "Planning",
    readTime: "9 min",
    accent: "cutlist",
    sections: [
      ["Planning Prevents Problems", "A plywood project goes far smoother with a plan: design, dimensions, parts list, material, cut order, assembly. Skipping straight to cutting wastes sheets and creates mistakes. A clear planning process, the same one pros use, turns an idea into a finished piece with fewer surprises and less waste."],
      ["Start With Design and Dimensions", "Settle the design and the finished dimensions first, accounting for joinery and how parts meet. Sketch it, even roughly, and decide the construction method. Everything downstream depends on accurate dimensions, so get these right before listing a single part. Use actual material thicknesses, not nominal."],
      ["Build the Parts List", "Turn the design into a complete parts list: every piece, its size, quantity, and material. Include hidden parts like backs and cleats. This list is the heart of the plan; a complete, accurate parts list is what makes the material order and the cutting reliable. Group parts by material and thickness."],
      ["Count Sheets and Plan the Cut Order", "Lay the parts out on sheets to get the real sheet count, add a waste buffer, and order material. Then plan the cut order, large parts first, repeats grouped, so the breakdown is smooth and offcuts stay usable. A calculator handles both the count and the layout quickly."],
      ["Cut, Assemble, Finish", "With material and a plan in hand, break down sheets, batch-cut parts, assemble in a logical order, and finish. Label parts as you cut so assembly is sorting, not guessing. The plan that began with careful dimensions and a complete parts list pays off in a smooth build with no missing pieces."]
    ],
    checklist: ["Settle design and dimensions first.", "Use actual material thicknesses.", "Build a complete parts list, including hidden parts.", "Count sheets and add a waste buffer.", "Plan the cut order before cutting."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Project planning stages",
      comparisonColumns: ["Stage", "Output", "Key point", "Tool"],
      comparisonRows: [
        ["Design", "Dimensions", "Use actual sizes", "Sketch"],
        ["Parts list", "Every part", "Include hidden parts", "Cut list"],
        ["Material", "Sheet count", "Add waste buffer", "Calculator"],
        ["Cut & build", "Finished piece", "Batch and label", "Saw"]
      ],
      faqs: [
        ["How do I plan a plywood project?", "Settle the design and dimensions, build a complete parts list, count sheets with a buffer, plan the cut order, then batch-cut, assemble, and finish."],
        ["What comes first in planning a project?", "The design and finished dimensions, using actual material thicknesses and accounting for joinery, since everything downstream depends on them."],
        ["Why is the parts list so important?", "It drives the material order and the cutting. A complete, accurate list, including hidden parts, prevents running short and rebuilding."],
        ["How do I know how many sheets to buy?", "Lay the parts out on sheets to get the real count, add a 15-20 percent waste buffer, then order. A calculator does the layout quickly."],
        ["What is the right cut order?", "Large parts first, repeated parts grouped, so the breakdown is smooth, offcuts stay usable, and no early cut traps a part you need."]
      ],
      sources: [
        ["Learn: what is cut list optimization", "/learn/what-is-cut-list-optimization/", "The idea behind planning cuts."],
        ["Compare: best way to create a wood cut list", "/compare/best-way-to-create-a-wood-cut-list/", "The cut-list workflow in detail."]
      ]
    }
  },
  {
    slug: "when-to-use-plywood-vs-osb",
    category: "CutList",
    title: "When to Use Plywood vs OSB",
    description: "Plywood vs OSB compared: strength, moisture, screw holding, finish, and cost. Know when oriented strand board works and when plywood is worth it.",
    kicker: "Materials",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Two Structural Sheet Goods", "Plywood and OSB (oriented strand board) are both engineered structural panels, common in construction. They overlap for sheathing and subfloors but differ for finish work, moisture, and edges. Knowing when OSB's lower cost is fine and when plywood is worth the premium guides both construction and project choices."],
      ["OSB: Strong and Cheap for Structure", "OSB is made of compressed wood strands and is strong, consistent, and cheaper than plywood, widely used for wall sheathing, roof decking, and subfloors. For hidden structural panels where appearance does not matter, OSB often does the job at lower cost. It is an engineered, code-accepted structural material."],
      ["Where Plywood Wins", "Plywood holds screws better on edges, resists moisture damage better, has a smoother face for finishing, and has cleaner edges. For furniture, cabinets, finished surfaces, and damp areas, plywood is the better choice. OSB swells more at the edges when wet and does not take a fine finish, so it stays in structural roles."],
      ["Moisture Is the Dividing Line", "Both can suffer from water, but OSB tends to swell at cut edges and stay swollen, while plywood handles wetting and drying better. For anything exposed to moisture or that must stay dimensionally crisp, plywood is safer. In dry, hidden structural uses, OSB's moisture limitation matters less."],
      ["Choosing for the Job", "Use OSB for hidden structural sheathing and subfloors where cost matters and appearance does not. Use plywood for furniture, cabinets, visible or finished surfaces, edges that show, and anywhere damp. The two are not interchangeable for finish work, so match the panel to whether the part is structural or seen."]
    ],
    checklist: ["Use OSB for hidden structural sheathing.", "Use plywood for furniture and finished surfaces.", "Choose plywood where edges or faces show.", "Prefer plywood in damp or moisture-prone areas.", "Match the panel to structural vs visible use."],
    deepDive: {
      figureCaption: "",
      comparisonTitle: "Plywood vs OSB",
      comparisonColumns: ["Factor", "Plywood", "OSB", "Edge"],
      comparisonRows: [
        ["Cost", "Higher", "Lower", "OSB"],
        ["Edge screw holding", "Better", "Weaker", "Plywood"],
        ["Moisture handling", "Better", "Swells at edges", "Plywood"],
        ["Finish / appearance", "Smoother", "Rough", "Plywood"]
      ],
      faqs: [
        ["What is the difference between plywood and OSB?", "Plywood is glued wood veneers; OSB is compressed wood strands. OSB is cheaper for structure; plywood holds screws, resists moisture, and finishes better."],
        ["Is OSB as strong as plywood?", "For structural sheathing and subfloors, OSB is strong and code-accepted. Plywood holds edge screws better and handles moisture better."],
        ["Can I use OSB for furniture?", "Generally no for finished furniture. OSB has a rough face, weaker edges, and swells when wet. Plywood is the choice for cabinets and visible work."],
        ["Which handles moisture better, plywood or OSB?", "Plywood. OSB tends to swell at cut edges and stay swollen, while plywood handles wetting and drying better, so plywood suits damp areas."],
        ["When should I use OSB?", "For hidden structural panels, wall sheathing, roof decking, and subfloors where cost matters and appearance and edges do not show."]
      ],
      sources: [
        ["Compare: plywood vs MDF", "/compare/plywood-vs-mdf/", "Plywood against another sheet material."],
        ["Blog: sheet goods vs solid wood projects", "/blog/sheet-goods-vs-solid-wood-projects/", "Choosing materials by role."]
      ]
    }
  }
];

articles.push(...woodworkingSeoBatch2);
articles.push(...blogBatch20260630);
articles.push(...blogBatch20260701);

const generatedBlogExpansionDefinitions = [
  {
    category: "Contacts Backup",
    zhCategory: "通讯录备份",
    appSlug: "export-backup-all-contacts-pro",
    accent: "tile",
    sectionId: "contacts-backup",
    sectionDescription: "Contact backup, Excel export, CSV, vCard, duplicate cleanup, import, restore, and private address book workflows.",
    relatedDescription: "Open the Export Backup All Contacts Pro app detail page for contact export, backup, restore, duplicate cleanup, CSV, Excel, vCard, JSON, and private address book control.",
    posts: [
      ["contact-backup-app-iphone-excel-csv-vcard", "Contact Backup App For iPhone: Export To Excel, CSV, vCard, And JSON", "How to back up iPhone contacts with clean exports for spreadsheets, address books, CRM handoff, migration, and private local records.", "Contact backup", "address book backup", ["Full backup", "Selected export", "Excel", "vCard", "Restore"]],
      ["export-contacts-to-excel-csv-workflow", "Export Contacts To Excel Or CSV: A Cleaner Workflow For Phonebook Data", "A practical workflow for exporting selected contacts, custom fields, photos, groups, tags, and cleaned contact lists into spreadsheet-ready files.", "Excel export", "spreadsheet export", ["Field choice", "Duplicates", "Photos", "CSV", "Review"]],
      ["merge-duplicate-contacts-private-backup", "Merge Duplicate Contacts Before Backup: Privacy-First Cleanup Checklist", "How to find duplicate contacts, incomplete records, invalid emails, and messy phone numbers before creating a private backup file.", "Duplicate cleanup", "contact cleanup", ["Duplicates", "Invalid email", "Missing names", "Tags", "Backup"]]
    ]
  },
  {
    category: "MarketVendor",
    zhCategory: "摊位销售",
    appSlug: "marketvendor-sales-and-profit",
    accent: "cutlist",
    sectionId: "marketvendor",
    sectionDescription: "Market stall sales ledgers, profit tracking, cash and card totals, menu item insights, locations, PDF reports, and private vendor records.",
    relatedDescription: "Open the MarketVendor app detail page for daily sales, costs, profit margin, cash/card split, menu items, locations, charts, CSV export, and private vendor records.",
    posts: [
      ["market-vendor-sales-tracker-daily-ledger", "Market Vendor Sales Tracker: Daily Cash, Card, Costs, And Profit", "How a private daily ledger helps market vendors, food trucks, and pop-up sellers record sales and understand real profit after costs.", "Sales tracker", "daily sales ledger", ["Cash", "Card", "Costs", "Profit", "Notes"]],
      ["food-truck-profit-margin-app", "Food Truck Profit Margin App: Track Ingredients, Fees, And Real Daily Profit", "A practical profit workflow for sellers who need to compare revenue against ingredient costs, stall fees, fuel, and other daily expenses.", "Profit margin", "food truck profit", ["Revenue", "Ingredients", "Fees", "Fuel", "Margin"]],
      ["market-stall-best-sellers-location-report", "Market Stall Best Sellers And Location Reports: Know Which Spots Pay Off", "How to review top-selling items, compare locations, and export market sales history for bookkeeping without heavy POS software.", "Location reports", "vendor reports", ["Locations", "Best sellers", "Weekdays", "CSV", "PDF"]]
    ]
  },
  {
    category: "SnapCleaner",
    zhCategory: "照片清理",
    appSlug: "snapcleaner-clean-photos",
    accent: "tile",
    sectionId: "snapcleaner",
    sectionDescription: "iPhone storage cleanup, duplicate photos, similar images, video compression, file cleanup, contact cleanup, and private on-device scans.",
    relatedDescription: "Open the SnapCleaner app detail page for duplicate photo cleanup, similar image detection, video compression, file scanning, contact cleanup, and private iPhone storage management.",
    posts: [
      ["iphone-photo-cleaner-duplicate-similar-pictures", "iPhone Photo Cleaner: Find Duplicate And Similar Pictures Before Storage Runs Out", "How SnapCleaner helps review duplicate photos, similar shots, blurry images, screenshots, and media clutter with an on-device cleanup flow.", "Photo cleaner", "duplicate photo cleanup", ["Duplicates", "Similar", "Screenshots", "Blurry", "Review"]],
      ["video-compression-cleanup-iphone-storage", "Video Compression Cleanup: Reclaim iPhone Storage Without Losing Important Clips", "A workflow for finding large videos, compressing files, checking quality, and saving space before travel, work, or another photo-heavy week.", "Video cleanup", "video compression", ["Large videos", "Compress", "Preview", "Save", "Delete"]],
      ["private-iphone-storage-cleanup-ai-scan", "Private iPhone Storage Cleanup: AI Scans Without Uploading Your Photos", "Why photo cleanup, contact cleanup, file scans, and metadata removal should stay on device when personal media is involved.", "Private cleanup", "on-device cleanup", ["On device", "No login", "Metadata", "Contacts", "Files"]]
    ]
  },
  {
    category: "PhotoSafe",
    zhCategory: "照片保险箱",
    appSlug: "photosafe-private-photo-vault",
    accent: "cutlist",
    sectionId: "photosafe",
    sectionDescription: "Private photo vaults, encrypted media, Face ID locks, PIN protection, decoy vaults, intruder alerts, and local photo privacy.",
    relatedDescription: "Open the PhotoSafe app detail page for encrypted private photo vaults, Face ID, PIN, fake vault, intruder alerts, disguised icon, local storage, and no cloud upload.",
    posts: [
      ["private-photo-vault-iphone-guide", "Private Photo Vault For iPhone: Keep Sensitive Photos Out Of The Camera Roll", "How to use a private photo vault for personal media, ID scans, receipts, screenshots, travel documents, and local encrypted storage.", "Photo vault", "private photo vault", ["Import", "Lock", "Encrypt", "Delete original", "Browse"]],
      ["encrypted-video-photo-vault-local-storage", "Encrypted Photo And Video Vault: Why Local Storage Matters For Private Media", "A privacy-first explanation of on-device encryption, PIN access, Face ID, media separation, and no-cloud vault workflows.", "Encrypted vault", "encrypted photo vault", ["AES vault", "PIN", "Face ID", "No cloud", "Local files"]],
      ["fake-pin-disguised-icon-intruder-alert-photo-vault", "Fake PIN, Disguised Icon, And Intruder Alert: Extra Layers For A Photo Vault", "How optional privacy layers help reduce casual exposure without turning a private gallery into a complicated security system.", "Vault privacy", "fake PIN vault", ["Fake PIN", "Disguise", "Intruder", "Log", "Control"]]
    ]
  },
  {
    category: "Printer App",
    zhCategory: "手机打印",
    appSlug: "printer-app-print-pdf-docs",
    accent: "tile",
    sectionId: "printer-app",
    sectionDescription: "Mobile printing, AirPrint, PDF documents, photos, web pages, scan-to-print workflows, page preview, and private local print jobs.",
    relatedDescription: "Open the Printer App detail page for printing PDFs, documents, photos, web pages, scan-to-PDF, AirPrint, page preview, layouts, and private mobile printing.",
    posts: [
      ["print-pdf-documents-iphone-airprint-guide", "Print PDF Documents From iPhone: AirPrint Workflow For Work, School, And Home", "A practical guide to printing PDFs, Word files, text documents, tickets, forms, and confirmations from iPhone with page preview and settings.", "Print PDF", "iPhone PDF printing", ["Import", "Preview", "Page range", "Copies", "Print"]],
      ["scan-to-print-app-iphone-paperwork", "Scan To Print App: Turn Paperwork Into Clean PDFs And Printed Pages", "How to scan receipts, forms, notes, IDs, and documents with a camera, review pages, then print or save a PDF locally.", "Scan to print", "scan and print", ["Scan", "Crop", "PDF", "Preview", "Print"]],
      ["print-photos-web-pages-iphone-layouts", "Print Photos And Web Pages On iPhone: Layouts, Captions, And Cleaner Output", "How to print photo sheets, web pages, image grids, and multi-image layouts without wasting paper or uploading files to a server.", "Photo printing", "mobile print layouts", ["Photos", "Web page", "Grid", "Captions", "Save PDF"]]
    ]
  },
  {
    category: "PickOne",
    zhCategory: "随机选择",
    appSlug: "pickone-random-choice-picker",
    accent: "cadenza",
    sectionId: "pickone",
    sectionDescription: "Random choice picker, weighted decisions, spin wheel lists, decision history, reflection prompts, and private everyday choice workflows.",
    relatedDescription: "Open the PickOne app detail page for random choice picking, weighted decisions, spin wheel lists, daily reflection prompts, decision history, insights, and private on-device records.",
    posts: [
      ["random-choice-picker-app-daily-decisions", "Random Choice Picker App: Make Daily Decisions Without Overthinking", "How a random choice picker helps decide meals, errands, routines, study tasks, family options, and group choices while keeping a record.", "Random picker", "random choice picker", ["Options", "Spin", "Result", "History", "Review"]],
      ["weighted-decision-maker-app", "Weighted Decision Maker: When Random Choices Need Priority And Probability", "How weighted decisions can make options feel fairer when some choices matter more than others but you still want a quick result.", "Weighted choices", "weighted decision maker", ["Weight", "Priority", "Probability", "Result", "Adjust"]],
      ["decision-history-insights-private-choice-tracker", "Decision History And Insights: A Private Choice Tracker For Everyday Patterns", "Why decision history, option lists, and reflection prompts can help people notice patterns without turning choices into a cloud profile.", "Choice tracker", "decision history", ["History", "Patterns", "Prompts", "Privacy", "No login"]]
    ]
  },
  {
    category: "SnapStock",
    zhCategory: "库存扫描",
    appSlug: "snapstock-inventory-scanner",
    accent: "tile",
    sectionId: "snapstock",
    sectionDescription: "Inventory scanner workflows, barcode counts, low-stock alerts, quantity history, product photos, notes, CSV export, and private stock control.",
    relatedDescription: "Open the SnapStock app detail page for barcode inventory scanning, quantity updates, low-stock thresholds, stock history, product photos, notes, CSV export, and no-login local records.",
    posts: [
      ["inventory-scanner-app-small-business", "Inventory Scanner App For Small Business: Count Products Without Heavy Stock Software", "How a simple inventory scanner helps small shops, pop-up stores, workshops, classrooms, and storage rooms count products quickly.", "Inventory scanner", "small business inventory", ["Scan", "Create item", "Quantity", "Search", "Export"]],
      ["barcode-stock-count-app-low-stock-alerts", "Barcode Stock Count App: Scan, Update Quantity, And Catch Low Stock Early", "A barcode workflow for adding products, increasing and decreasing quantities, setting low-stock thresholds, and reviewing activity history.", "Barcode stock", "barcode inventory", ["Barcode", "Plus/minus", "Threshold", "History", "Search"]],
      ["private-inventory-csv-export-no-login", "Private Inventory CSV Export: No-Login Stock Records You Control", "Why product names, barcodes, quantities, supplier notes, and CSV exports should stay under user control for small inventory workflows.", "CSV export", "private inventory", ["Local data", "CSV", "Notes", "Photos", "No cloud"]]
    ]
  },
  {
    category: "Magnifier Reader",
    zhCategory: "放大阅读",
    appSlug: "magnifier-reader-big-text",
    accent: "cutlist",
    sectionId: "magnifier-reader",
    sectionDescription: "Magnifier, big text reader, read aloud, high contrast, medicine label reading, reminders, senior-friendly controls, and private local reading help.",
    relatedDescription: "Open the Magnifier Reader app detail page for camera magnifier, big text reader, read aloud, high contrast settings, simple reminders, and private on-device reading help.",
    posts: [
      ["magnifier-reader-app-small-print-guide", "Magnifier Reader App: Read Small Print, Labels, Menus, And Notices More Comfortably", "How a phone magnifier and big text reader can help with small print, packaging, bills, menus, appliance panels, and everyday reading.", "Magnifier", "small print reader", ["Zoom", "Flashlight", "Contrast", "Reader", "Read aloud"]],
      ["big-text-reader-for-seniors-iphone", "Big Text Reader For Seniors: Larger Type, Read Aloud, And Simple Controls", "A senior-friendly reading workflow for pasted text, long messages, reminders, contrast modes, and fewer confusing app screens.", "Big text", "reader for seniors", ["Large type", "Line spacing", "Read aloud", "Contrast", "Simple home"]],
      ["medicine-label-reminder-helper-privacy", "Medicine Label And Reminder Helper: Clearer Reading Without A Cloud Account", "A practical, non-medical workflow for reading labels, copying notes, and setting simple reminders while keeping personal text on device.", "Reminder helper", "medicine label reader", ["Label", "Note", "Reminder", "Privacy", "Offline"]]
    ]
  },
  {
    category: "MindNest",
    zhCategory: "私密日记",
    appSlug: "mindnest-secret-journal",
    accent: "tile",
    sectionId: "mindnest",
    sectionDescription: "Private journaling, offline diary entries, secure thoughts, writing prompts, mood reflection, search, themes, and no-login local notes.",
    relatedDescription: "Open the MindNest app detail page for private offline journaling, secure local entries, writing prompts, mood-guided reflection, themes, search, and no-login diary workflows.",
    posts: [
      ["secret-journal-app-private-offline-writing", "Secret Journal App: Private Offline Writing Without Accounts Or Cloud Sync", "How a private journal app helps protect thoughts, daily notes, reflections, and personal writing on device without requiring an account.", "Secret journal", "private journal app", ["Write", "Store local", "Search", "Theme", "Reflect"]],
      ["offline-diary-app-for-stress-reflection", "Offline Diary App For Reflection: Clear Your Mind With A Local Journal", "A calm journaling workflow for organizing thoughts, recording emotions, using prompts, and reviewing entries without uploading private writing.", "Offline diary", "offline journal", ["Prompt", "Entry", "Mood", "Review", "Privacy"]],
      ["journal-prompts-mood-search-private-notes", "Journal Prompts, Mood Notes, And Search: Make Private Writing Easier To Revisit", "Why prompts, themes, search, and organization tools matter when a journal becomes a long-term personal record.", "Journal prompts", "mood journal", ["Prompts", "Mood", "Search", "Themes", "History"]]
    ]
  },
  {
    category: "Ritualix",
    zhCategory: "习惯打卡",
    appSlug: "ritualix-habits-and-streaks",
    accent: "cadenza",
    sectionId: "ritualix",
    sectionDescription: "Habit tracking, streaks, Pomodoro focus sessions, AI habit plans, streak freeze, widgets, weekly review, and private routine building.",
    relatedDescription: "Open the Ritualix app detail page for habit tracking, streaks, AI habit plans, Pomodoro focus, streak freeze, widgets, weekly review, and privacy-first routine building.",
    posts: [
      ["habit-tracker-app-streaks-without-stress", "Habit Tracker App: Build Streaks Without Turning Routines Into Stress", "How a lightweight habit tracker helps build small actions, maintain streaks, and review consistency without noisy dashboards.", "Habit tracker", "habit tracker app", ["Tiny action", "Check-in", "Streak", "Reminder", "Review"]],
      ["pomodoro-habit-planner-focus-sessions", "Pomodoro Habit Planner: Use Focus Sessions To Support Daily Routines", "A workflow for pairing habits with focus timers, study blocks, deep work sessions, and simple reminders that keep momentum visible.", "Focus sessions", "Pomodoro habit", ["Plan", "Timer", "Check-in", "Break", "Repeat"]],
      ["streak-freeze-weekly-review-habit-system", "Streak Freeze And Weekly Review: A More Forgiving Habit System", "Why streak protection, weekly reflection, trends, widgets, and bite-size habit plans can support consistency without all-or-nothing pressure.", "Streak freeze", "weekly habit review", ["Freeze", "Widget", "Trend", "Weekly review", "Adjust"]]
    ]
  },
  {
    category: "Invoice Maker",
    zhCategory: "发票报价",
    appSlug: "invoice-maker-estimate-pdf",
    accent: "cutlist",
    sectionId: "invoice-maker",
    sectionDescription: "Invoice maker workflows, estimate PDFs, client billing, paid status tracking, taxes, discounts, item lines, and private small-business records.",
    relatedDescription: "Open the Invoice Maker app detail page for invoices, estimates, client billing, PDF export, payment status tracking, line items, tax, discounts, and private business records.",
    posts: [
      ["invoice-maker-app-freelancers-contractors", "Invoice Maker App For Freelancers And Contractors: Create Clean PDF Bills Fast", "How a private invoice maker helps service providers create invoices, add line items, track totals, and send professional PDF bills.", "Invoice maker", "invoice app", ["Client", "Line items", "Tax", "PDF", "Send"]],
      ["estimate-pdf-app-small-business-quotes", "Estimate PDF App: Send Small Business Quotes Before The Job Starts", "A practical estimate workflow for quotes, project scopes, materials, labor, taxes, discounts, and converting accepted estimates into invoices.", "Estimate PDF", "estimate app", ["Scope", "Materials", "Labor", "Discount", "Approve"]],
      ["paid-status-invoice-tracking-private-billing", "Paid Status Tracking: Keep Invoice Records Private And Easy To Review", "Why paid, unpaid, overdue, client history, and PDF export records matter for freelancers without requiring a cloud billing account.", "Paid tracking", "invoice tracking", ["Unpaid", "Paid", "Overdue", "Client", "Archive"]]
    ]
  },
  {
    category: "Expense Report",
    zhCategory: "报销报告",
    appSlug: "expensereportmaker-and-receipts",
    accent: "tile",
    sectionId: "expense-report",
    sectionDescription: "Expense report making, receipt capture, reimbursement reports, travel spending, client visits, PDF export, CSV handoff, and private records.",
    relatedDescription: "Open the Expense Report Maker app detail page for receipt capture, expense organization, reimbursement-ready reports, travel records, PDF export, CSV export, and private local expense workflows.",
    posts: [
      ["expense-report-maker-receipts-workflow", "Expense Report Maker: Turn Receipts Into Reimbursement-Ready Reports", "How to capture receipts, categorize expenses, review totals, and create clean reports for reimbursement without building a spreadsheet.", "Expense report", "expense report maker", ["Receipt", "Category", "Project", "Total", "Report"]],
      ["business-travel-expense-report-app", "Business Travel Expense Report App: Track Meals, Transport, Hotels, And Client Visits", "A travel expense workflow for keeping receipts, notes, dates, categories, and report exports organized during busy work trips.", "Travel expenses", "business travel report", ["Meals", "Transport", "Hotel", "Client", "Export"]],
      ["receipt-report-pdf-csv-private-records", "Receipt Report PDF And CSV Export: Private Records For Admin Handoff", "Why reimbursement records should be reviewed locally, exported deliberately, and organized by trip, client, project, or month.", "PDF and CSV", "receipt report export", ["PDF", "CSV", "ZIP", "Review", "Share"]]
    ]
  },
  {
    category: "SignatureMark",
    zhCategory: "水印签名",
    appSlug: "signaturemark-brand-mark",
    accent: "cadenza",
    sectionId: "signaturemark",
    sectionDescription: "Watermark design, signature marks, creator branding, logo overlays, photo protection, batch export, and consistent visual identity.",
    relatedDescription: "Open the SignatureMark app detail page for creator watermarks, signature marks, brand overlays, logo placement, batch export, and private photo branding workflows.",
    posts: [
      ["watermark-app-creators-signature-brand", "Watermark App For Creators: Add A Signature Brand Mark To Photos", "How SignatureMark helps creators add readable watermarks, signatures, logos, and brand marks before sharing images online.", "Watermark app", "creator watermark", ["Signature", "Logo", "Opacity", "Position", "Export"]],
      ["photo-signature-logo-overlay-workflow", "Photo Signature And Logo Overlay Workflow: Keep Branding Consistent", "A practical branding workflow for choosing placement, sizing, color, transparency, and export settings across repeated creator images.", "Logo overlay", "photo signature", ["Placement", "Scale", "Color", "Template", "Batch"]],
      ["protect-creator-photos-private-watermarking", "Protect Creator Photos With Private Watermarking Before Posting", "Why watermarking should happen before public sharing, with local image handling and consistent exports for portfolios, products, and social posts.", "Photo protection", "private watermarking", ["Local edit", "Template", "Preview", "Export", "Archive"]]
    ]
  },
  {
    category: "GlowFeel",
    zhCategory: "压力舒缓",
    appSlug: "glowfeel-stress-ease",
    accent: "tile",
    sectionId: "glowfeel",
    sectionDescription: "Stress ease workflows, private journaling, breathing, grounding exercises, emotion expression, daily messages, and gentle self-reflection.",
    relatedDescription: "Open the GlowFeel app detail page for private stress-ease journaling, breathing, grounding exercises, emotion expression, daily messages, and offline on-device reflection.",
    posts: [
      ["stress-ease-app-private-journal-breathing", "Stress Ease App: Private Journaling, Breathing, And A Quieter Daily Reset", "A non-clinical self-reflection workflow for breathing, naming emotions, writing a short note, and keeping personal entries local.", "Stress ease", "stress ease app", ["Breathe", "Name feeling", "Journal", "Ground", "Review"]],
      ["grounding-exercises-app-daily-calm", "Grounding Exercises App: Small Steps For A Calmer Moment", "How a grounding workflow can help users slow down, notice their surroundings, and return to the day without medical or treatment claims.", "Grounding", "grounding exercises", ["Notice", "Breathe", "Prompt", "Message", "Reset"]],
      ["private-mood-journal-no-cloud-upload", "Private Mood Journal: Keep Feelings, Notes, And Reflections On Device", "Why emotional notes, daily messages, expression history, and privacy settings should stay under user control in a wellness app.", "Mood journal", "private wellness journal", ["Mood", "Entry", "History", "Privacy", "No cloud"]]
    ]
  },
  {
    category: "Fast Rhythm",
    zhCategory: "轻断食睡眠",
    appSlug: "fast-rhythm-fasting-and-sleep",
    accent: "cutlist",
    sectionId: "fast-rhythm",
    sectionDescription: "Fasting timers, sleep rhythm logs, weekly reports, metabolic rhythm score, streaks, private health-adjacent routines, and no-login tracking.",
    relatedDescription: "Open the Fast Rhythm app detail page for fasting timers, sleep logs, weekly rhythm reports, streaks, achievements, on-device records, and privacy-first routine tracking.",
    posts: [
      ["fasting-timer-sleep-rhythm-app", "Fasting Timer And Sleep Rhythm App: Track Routine Consistency Without A Cloud Account", "A non-medical routine-tracking workflow for fasting windows, sleep logs, rhythm awareness, and weekly review on device.", "Fasting timer", "fasting sleep tracker", ["Fast", "Sleep", "Score", "Report", "Review"]],
      ["16-8-fasting-timer-weekly-report", "16:8 Fasting Timer Workflow: Use Weekly Reports Instead Of One-Day Judgments", "How weekly rhythm reports can help users compare fasting completion, sleep duration, sleep quality, and routine consistency over time.", "16:8 fasting", "weekly fasting report", ["16:8", "Completed", "Sleep", "Score", "Week"]],
      ["private-fasting-sleep-tracker-no-login", "Private Fasting And Sleep Tracker: Keep Routine Data On Your iPhone", "Why fasting sessions, sleep times, hunger notes, streaks, achievements, and rhythm scores should be treated as private lifestyle data.", "Private tracker", "private fasting tracker", ["No login", "On device", "Notes", "Streak", "History"]]
    ]
  },
  {
    category: "Image Compressor",
    zhCategory: "图片压缩",
    appSlug: "image-compressor-and-zip",
    accent: "tile",
    sectionId: "image-compressor",
    sectionDescription: "Image compression, batch photo resizing, ZIP export, quality comparison, storage savings, upload-size limits, and private on-device processing.",
    relatedDescription: "Open the Image Compressor & ZIP app detail page for batch photo compression, quality comparison, resizing, JPEG/PNG output, ZIP export, history, and private on-device processing.",
    posts: [
      ["image-compressor-app-iphone-storage", "Image Compressor App For iPhone: Shrink Photos And Reclaim Storage Privately", "How to compress large iPhone photos, compare quality, choose JPEG or PNG, and reduce file size without uploading images to a server.", "Image compressor", "iPhone photo compressor", ["Pick photos", "Quality", "Resize", "Compare", "Save"]],
      ["batch-photo-compression-zip-export", "Batch Photo Compression And ZIP Export: Send Many Images Without Huge Files", "A workflow for compressing dozens of photos, reviewing savings, bundling files into ZIP, and sharing cleaner batches for work or travel.", "ZIP export", "batch photo compression", ["Batch", "Compress", "ZIP", "Share", "History"]],
      ["photo-quality-comparison-psnr-ssim-guide", "Photo Quality Comparison: Use Before-And-After Checks Before Export", "Why quality previews, PSNR/SSIM-style scores, resolution choices, and compression levels help avoid blurry or oversized exports.", "Quality check", "photo compression quality", ["Preview", "PSNR", "SSIM", "Resolution", "Export"]]
    ]
  },
  {
    slug: "garage-cabinet-cut-list-planning",
    category: "CutList",
    title: "Garage Cabinet Cut List Planning For Durable Shop Storage",
    description: "Plan a garage cabinet cut list with plywood thickness, shelf spans, door sizing, toe space, and sheet layout choices that hold up in a working shop.",
    kicker: "Garage storage",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Start With What The Cabinet Must Survive", "Garage storage usually carries heavier and less predictable loads than a living-room cabinet. Paint cans, tools, fasteners, seasonal bins, and chargers all create different shelf stresses. Before optimizing sheets, define cabinet height, depth, shelf span, and the heaviest items each bay must hold. That keeps the cut list grounded in real use instead of only matching an attractive wall elevation."],
      ["Separate Carcass Parts From Doors And Shelves", "A clean garage cabinet list separates sides, tops, bottoms, fixed shelves, adjustable shelves, backs, doors, stretchers, and toe parts. Doors and adjustable shelves often have different grain, edge treatment, or material quality than hidden cabinet boxes. Grouping those parts before layout makes it easier to choose the right plywood grade and avoid wasting finished faces on hidden components."],
      ["Plan Around Sheet Handling In A Small Shop", "Large cabinet sides are easier to cut accurately when the first breakdown leaves stable panels. A layout that saves a narrow strip but forces awkward handling may not be worth it. Review the CutList output for repeated rip widths, manageable crosscuts, and offcuts large enough to become extra shelves or cleats."],
      ["Leave Room For Installation Reality", "Garage floors slope, walls wave, and concrete edges are rarely perfect. Add scribe allowance where the cabinet meets a wall, keep toe or leveling details visible in the list, and label any fillers separately. The finished plan should be clear enough that you can buy sheets, cut parts, and still adjust on site without guessing."]
    ],
    checklist: ["Define load and shelf span before layout.", "Group carcass, door, shelf, back, and toe parts.", "Use durable plywood where fasteners and weight matter.", "Review cut order for safe sheet handling.", "Label fillers and scribe parts separately."]
  },
  {
    slug: "laundry-room-shelving-cut-list",
    category: "CutList",
    title: "Laundry Room Shelving Cut List: Tight Storage Without Wasted Plywood",
    description: "Build a practical laundry room shelving cut list for detergent, baskets, appliances, wall clearances, and moisture-aware plywood planning.",
    kicker: "Laundry storage",
    readTime: "6 min",
    accent: "cutlist",
    sections: [
      ["Measure The Appliances First", "Laundry rooms become difficult because machines, hoses, vents, lids, doors, and drain access all compete for the same space. Measure the washer, dryer, required service clearance, and any lid swing before deciding shelf depth. A cut list that ignores maintenance access can look efficient on paper and still fail the first time a hose needs to be checked."],
      ["Use Shelf Depths That Match Real Items", "Detergent bottles, baskets, folded linens, and cleaning supplies do not need the same shelf depth. A shallow upper shelf may be easier to reach and may free enough plywood for another divider. Treat every depth change as a deliberate design choice, then enter those parts as separate rows so the optimizer can arrange them honestly."],
      ["Plan Cleats And Supports With The Shelves", "Shelves need support parts, not just flat panels. Include wall cleats, vertical dividers, front lips, and any side returns in the same cut list as the shelves. Those smaller parts often nest well around larger panels and prevent a second trip for material that should have been counted at the start."],
      ["Account For Moisture And Finish", "Laundry spaces see humidity, splashes, and cleaning chemicals. Choose a material and finish that can tolerate that environment, and avoid leaving raw plywood edges near wet zones. Add edge banding or sealed lips to the planning notes so finishing is not separated from the cutting workflow."]
    ],
    checklist: ["Measure machines, hoses, vents, and access panels.", "Match shelf depth to baskets and bottles.", "Include cleats, dividers, lips, and side returns.", "Choose material with moisture exposure in mind.", "Keep maintenance access visible in the layout."]
  },
  {
    slug: "home-office-built-in-desk-cut-list",
    category: "CutList",
    title: "Home Office Built-In Desk Cut List For Plywood Workstations",
    description: "Plan a plywood built-in desk with desktop spans, cable access, wall scribes, storage bays, and sheet optimization for a cleaner home office build.",
    kicker: "Office built-in",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Start With The Working Surface", "A desk cut list begins with the desktop, not the cabinets under it. Decide the finished width, depth, thickness, support spacing, and whether the front edge will be banded, doubled, or framed. Long spans need support from side cabinets, cleats, aprons, or legs, and those support parts belong in the same material plan as the visible surface."],
      ["Map Storage Before You Optimize", "File drawers, printer bays, keyboard clearance, shelves, and cable zones all change the part list. A shallow shelf tower and a deep file base may use the same plywood but should not be treated as identical boxes. Name each bay in the cut list so the layout remains connected to the room plan."],
      ["Make Cable Access A Cut Part Decision", "Cable holes, rear notches, grommet panels, and removable backs affect both cutting and installation. If those details are only remembered after assembly, the builder may weaken a panel or create a messy opening. Add cable parts and notched backs to the plan before the sheet layout is accepted."],
      ["Leave Scribe And Wall Tolerance", "Built-ins must meet walls, baseboards, and corners that may not be square. Add scribes, fillers, and trim strips intentionally instead of hoping the main desk panels fit perfectly. These narrow pieces can often be nested in offcuts, but they need names and quantities before optimization."]
    ],
    checklist: ["Size the desktop and support spacing first.", "Label each storage bay in the cut list.", "Include cable holes, backs, and access panels.", "Add scribes and fillers for wall fit.", "Protect visible grain and edge-banding faces."]
  },
  {
    slug: "media-console-plywood-cut-list",
    category: "CutList",
    title: "Media Console Plywood Cut List: Shelves, Doors, Venting, And Cable Paths",
    description: "Create a media console cut list that balances plywood yield with electronics ventilation, cable routing, adjustable shelves, and clean front reveals.",
    kicker: "Media furniture",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Design Around The Electronics", "Receivers, game consoles, routers, and speakers generate heat and need cable access. Measure the actual devices and include breathing room before setting internal bay dimensions. A media console cut list should treat ventilation slots, removable backs, and cable openings as functional parts of the design rather than afterthoughts."],
      ["Keep Front Reveals Consistent", "Doors, drawer fronts, open shelves, and face frames need consistent gaps to look intentional. Those reveals change the finished size of fronts and dividers, so record them before building the part list. A small mismatch across several bays can make an otherwise accurate plywood layout look uneven."],
      ["Separate Visible And Hidden Panels", "The top, sides, doors, and shelf fronts may need better faces than backs, stretchers, or internal dividers. Grouping visible parts helps preserve grain direction and face quality. Hidden parts can often rotate or move into offcuts, which improves sheet yield without compromising the piece people actually see."],
      ["Review The Layout For Long Low Parts", "Media consoles often include long tops, bottoms, and shelves. These pieces can dominate a sheet and leave awkward strips. Use CutList to test whether splitting internal shelves, changing bay width, or adjusting console depth saves a sheet while still keeping the visual proportions intact."]
    ],
    checklist: ["Measure electronics and heat clearance.", "Include backs, vents, and cable paths.", "Set door and shelf reveals before sizing fronts.", "Group visible panels by face and grain needs.", "Test console depth and bay width for sheet yield."]
  },
  {
    slug: "router-table-cabinet-cut-list",
    category: "CutList",
    title: "Router Table Cabinet Cut List For A Stable Plywood Base",
    description: "Plan a router table cabinet cut list with torsion, dust collection, bit storage, fence clearance, and plywood parts that resist vibration.",
    kicker: "Shop fixture",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Treat Stability As The First Requirement", "A router table cabinet is a shop fixture, not just a storage box. The base should resist vibration, support the top, and keep the tool at a comfortable working height. Before laying out plywood, decide cabinet width, depth, top overhang, caster use, and whether the router lift or plate needs extra support below."],
      ["Include Dust Collection Parts", "Dust collection changes the cut list. A closed lower box, hose port, internal baffles, removable door, and rear access panel all add small plywood parts that are easy to forget. Add them early so the optimizer can nest them around cabinet sides and shelves instead of forcing a separate scrap hunt later."],
      ["Plan Bit And Accessory Storage", "Router bits, wrenches, inserts, featherboards, and setup blocks need shallow storage that does not interfere with the motor. Drawer boxes, pullouts, or vertical trays may be more useful than deep shelves. Label those parts clearly so hardware clearances and slide allowances do not get mixed with main cabinet dimensions."],
      ["Check The Cut Order Against Accuracy", "Shop fixtures reward square, repeatable cuts. Review the sheet plan for paired sides, equal drawer parts, and repeated shelf widths that can be cut together. Saving material matters, but a router table base also needs consistent geometry so fences, drawers, and doors line up cleanly."]
    ],
    checklist: ["Set height, overhang, and router plate support.", "Add dust box, hose port, and access panels.", "Include bit storage and accessory trays.", "Account for drawer slide or door hardware clearance.", "Batch equal parts for a square cabinet."]
  },
  {
    slug: "cabinet-toekick-cut-list",
    category: "CutList",
    title: "Cabinet Toekick Cut List: Bases, Rips, Leveling, And Installation Notes",
    description: "Plan cabinet toekicks as real cut-list parts, including base rips, ladder frames, finished skins, leveling strips, and site-fit allowances.",
    kicker: "Cabinet bases",
    readTime: "6 min",
    accent: "cutlist",
    sections: [
      ["Do Not Leave The Toekick Until The End", "Toekicks determine cabinet height, stance, cleaning access, and how the run meets the floor. If they are not counted in the cut list, the project can consume unexpected plywood or force weak site-built scraps. Decide whether the job uses integral kicks, ladder bases, separate platforms, or adjustable levelers before optimizing the cabinet boxes."],
      ["Separate Structural Parts From Finished Skins", "A toekick may include rough base strips plus a finished front skin. Those parts often use different material or finish treatment. Structural rips can be utility plywood, while exposed faces may need a better veneer or paint-grade surface. Keeping them separate improves both cost control and visual consistency."],
      ["Plan Leveling And Scribe Allowance", "Floors are rarely level across a long cabinet run. Include shims, leveling rails, or oversized skins if the installation strategy requires them. A perfectly optimized set of base strips is less useful if there is no allowance for the actual floor."],
      ["Use Repeated Rips To Save Setup Time", "Toekick components are often long, narrow, and repetitive. A good CutList layout should reveal whether those rips can be batched safely from larger strips. Review cut order so narrow pieces are produced after the sheet has been broken down into stable sections."]
    ],
    checklist: ["Choose integral kick, ladder base, platform, or levelers.", "Separate structural rips from finished skins.", "Add scribe and leveling allowance.", "Batch repeated long rips where safe.", "Label exposed kick faces clearly."]
  },
  {
    slug: "drawer-slide-clearance-cut-list",
    category: "CutList",
    title: "Drawer Slide Clearance In A Cut List: Avoiding Box And Opening Mistakes",
    description: "Use drawer slide clearance rules in your cut list so drawer boxes, openings, faces, and plywood parts match the hardware you actually bought.",
    kicker: "Drawer planning",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Hardware Decides The Drawer Box Width", "Drawer slides are not interchangeable after the cabinet is cut. Side-mount, undermount, and wood runners all need different clearances. Record the exact hardware family before entering drawer box sides, fronts, backs, and bottoms. The cut list should reflect the slide requirement, not a generic drawer formula remembered from another project."],
      ["Separate Box Size From Face Size", "The drawer box fits the opening and hardware. The drawer face fits the visual reveal. Mixing those two dimensions creates common errors: a box that rubs, a face with uneven gaps, or hardware that cannot be installed. Use separate rows for box parts and applied fronts, with labels that make the distinction impossible to miss."],
      ["Count Bottom Grooves And Joinery Allowances", "A drawer bottom captured in grooves has a different size than a bottom screwed under the box. Rabbeted, dadoed, pocket-screwed, and dovetailed boxes also change part lengths. The cut list should include the construction method so material optimization does not hide a joinery assumption."],
      ["Batch Drawers By Exact Size", "Cabinet projects often include several nearly identical drawers. Group exact matches to catch quantity errors and reduce saw setup changes. If two drawers differ by only a small amount, check whether the cabinet design really requires that difference before cutting."]
    ],
    checklist: ["Pick drawer slide hardware before sizing boxes.", "Separate drawer box parts from drawer faces.", "Include bottom groove or joinery allowances.", "Group exact drawer sizes and quantities.", "Verify opening width before cutting repeated boxes."]
  },
  {
    slug: "face-frame-vs-frameless-cut-list",
    category: "CutList",
    title: "Face-Frame vs Frameless Cabinets: How The Cut List Changes",
    description: "Compare face-frame and frameless cabinet cut lists, including box sizing, reveals, finished ends, hardware clearance, and plywood yield.",
    kicker: "Cabinet systems",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["The Cabinet System Changes The Box", "Face-frame cabinets and frameless cabinets can look similar after installation, but their cut lists are different. Face-frame boxes may have more flexibility at the front edge because the frame covers some construction details. Frameless boxes rely on the plywood carcass itself for clean reveals, square openings, and precise hardware placement."],
      ["Face Frames Add Parts And Hide Some Edges", "A face-frame plan needs stiles, rails, end stiles, mid rails, and often separate finished end decisions. Those parts may be solid wood rather than plywood, but they still affect cabinet dimensions. The plywood list must account for how the frame overlays or inset-mounts to the box."],
      ["Frameless Layouts Demand Edge Discipline", "Frameless cabinets expose more panel edges and depend on accurate side, top, bottom, and shelf sizing. Edge banding, drilling patterns, hinge plates, and reveal gaps should be connected to the cut list. A slightly inaccurate panel can make several doors or drawers harder to align."],
      ["Choose Based On Workflow, Not Just Style", "Face-frame construction can be forgiving for uneven walls and traditional looks. Frameless construction can maximize interior space and streamline repeatable boxes. For material planning, the best choice is the one your shop can cut, edge, assemble, and install consistently."]
    ],
    checklist: ["Decide face-frame or frameless before sizing boxes.", "List frame stiles and rails outside plywood parts if needed.", "Track exposed edges and banding for frameless panels.", "Set reveals and hardware clearances early.", "Review finished end requirements by cabinet run."]
  },
  {
    slug: "melamine-vs-plywood-cut-list",
    category: "CutList",
    title: "Melamine vs Plywood Cut Lists: Material Choices That Change The Layout",
    description: "Compare melamine and plywood cut-list planning for cabinets, closets, shelves, edge treatment, chipout risk, weight, and sheet optimization.",
    kicker: "Material choice",
    readTime: "8 min",
    accent: "cutlist",
    sections: [
      ["Material Is Not Just A Price Line", "Melamine and plywood behave differently at the saw, during assembly, and in finished use. Melamine offers a ready interior surface but can chip and needs careful edge treatment. Plywood is lighter for many builds and takes fasteners differently. The cut list should reflect those properties instead of treating every sheet as a blank rectangle."],
      ["Edge Treatment Drives Part Labels", "Melamine parts usually need edge banding on exposed edges. Plywood may need solid edging, veneer tape, or painted edges depending on the design. Add edge notes to shelves, doors, dividers, and finished ends so the cutting plan supports the finishing plan."],
      ["Weight And Handling Affect Layout Review", "Heavy panels are harder to flip, carry, and cut safely. A low-waste layout may be less attractive if it requires awkward full-sheet handling or fragile narrow pieces. Review the optimizer output with the actual material weight in mind, especially for tall closets or long cabinet sides."],
      ["Use Mixed Materials Deliberately", "Many projects work best with a mix: melamine interiors, plywood finished ends, hardboard backs, or solid edging. Separate each material group before optimizing. Combining them into one list may create a sheet count that looks efficient but cannot be purchased or finished correctly."]
    ],
    checklist: ["Choose material by use, finish, weight, and fasteners.", "Label exposed edges and banding needs.", "Separate melamine, plywood, backs, and trim materials.", "Review heavy-sheet handling before accepting a layout.", "Protect finished faces from chipout in the cut order."]
  },
  {
    slug: "sheet-goods-delivery-storage-planning",
    category: "CutList",
    title: "Sheet Goods Delivery And Storage Planning Before The First Cut",
    description: "Plan plywood delivery, storage, acclimation, labeling, and staging so a cut list stays accurate from purchase through shop breakdown.",
    kicker: "Material staging",
    readTime: "6 min",
    accent: "cutlist",
    sections: [
      ["A Cut List Is Only Useful If The Material Arrives Usable", "Plywood planning often focuses on the optimizer and forgets delivery. Damaged corners, bowed sheets, mixed thicknesses, or unlabeled grades can undermine a perfect layout. Check sheet count, size, thickness, face quality, and damage before the material disappears into the shop stack."],
      ["Store Sheets Flat And Identifiable", "Flat storage helps prevent sag and twist, but identification matters too. Label species, thickness, grade, purchase date, and job name if multiple projects share the rack. A sheet selected from the wrong stack can make the cut list look wrong even when the dimensions are correct."],
      ["Stage Sheets In Cut Order", "When possible, place the first sheets to be cut where they can be reached without restacking the entire pile. This is especially useful when the project uses several materials. Staging reduces handling time and lowers the chance that a finished-face sheet is accidentally used for hidden parts."],
      ["Track Offcuts As Inventory", "The job does not end when the main parts are cut. Large offcuts should be labeled with material, thickness, and dimensions immediately. If they are entered back into future planning, the shop can reduce purchases on small shelves, drawer parts, templates, and repair pieces."]
    ],
    checklist: ["Verify sheet count, thickness, grade, and damage on arrival.", "Store sheets flat with clear labels.", "Stage material by cut order and job.", "Protect finished faces during handling.", "Label reusable offcuts immediately."]
  },
  {
    slug: "plywood-cabinet-door-sizing",
    category: "CutList",
    title: "Plywood Cabinet Door Sizing: Reveals, Overlay, Grain, And Cut Lists",
    description: "Size plywood cabinet doors with overlay, inset gaps, grain direction, hinge clearance, edge treatment, and sheet layout in the same workflow.",
    kicker: "Door sizing",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Door Size Starts With The Opening Strategy", "Inset, full overlay, partial overlay, and sliding doors all produce different cut sizes. Measure the cabinet opening and decide the reveal before entering door dimensions. If the reveal is adjusted later, every door in the run may need to be recalculated."],
      ["Grain Direction Can Override Yield", "Plywood slab doors often look best when grain direction is consistent across a run. That may prevent rotation and increase waste, but it protects the final appearance. In CutList, treat rotation permission as a visible-design decision for each door rather than a global convenience setting."],
      ["Hinges And Pulls Need Edge Awareness", "Concealed hinges, surface hinges, pulls, and finger pulls all need clear edges and predictable thickness. If edge banding changes final size or if a pull requires a routed edge, note it in the door part list. Hardware should not be discovered after the doors are already cut to finished size."],
      ["Sequence Doors With Other Visible Parts", "Doors, finished sides, and visible shelves often share the best sheets. Group those parts so face quality and grain continuity can be reviewed together. Hidden shelves and backs can be optimized more aggressively after the visible parts are protected."]
    ],
    checklist: ["Choose inset, overlay, or sliding door strategy first.", "Set reveals before calculating door sizes.", "Lock grain direction on visible slab doors.", "Add hinge, pull, and edge-banding notes.", "Group doors with other visible-face parts."]
  },
  {
    slug: "cut-list-change-order-workflow",
    category: "CutList",
    title: "Cut List Change Order Workflow: Updating Parts Without Losing Control",
    description: "Handle cut-list changes from clients, site measurements, hardware swaps, and material shortages without corrupting the final plywood plan.",
    kicker: "Revision control",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Treat Every Dimension Change As A Revision", "Small project changes can create large material consequences. A deeper cabinet, taller toe, wider drawer stack, or different appliance can change several parts and sometimes the sheet count. Keep a named revision instead of editing the cut list silently, so the final plan can be traced back to the decision that changed it."],
      ["Separate Design Changes From Production Fixes", "A client-requested size change is different from correcting a typo or replacing damaged material. Label the reason for the change so cost, schedule, and responsibility are clear. That discipline matters even on personal projects because it prevents old measurements from resurfacing during cutting."],
      ["Re-Optimize After Material Or Hardware Swaps", "Changing from plywood to melamine, swapping drawer slides, or choosing a different sheet size can invalidate a previous layout. Re-run the optimizer after those swaps and compare sheet count, offcut quality, and cut order before releasing the new plan to the shop."],
      ["Archive The Approved Plan", "Once a revision is approved, keep the exported PDF or final record with the project. If questions come up during assembly or installation, the approved cut list becomes the source of truth. Without that archive, the shop may cut from memory or from an older draft."]
    ],
    checklist: ["Name each cut-list revision clearly.", "Record why dimensions changed.", "Re-optimize after material, hardware, or quantity swaps.", "Compare sheet count and offcuts against the prior plan.", "Archive the approved PDF or final record."]
  },
  {
    slug: "scrap-plywood-projects-cut-list",
    category: "CutList",
    title: "Scrap Plywood Projects: Turning Offcuts Into A Practical Cut List",
    description: "Use saved plywood offcuts for small projects by measuring scraps, grouping material, setting minimum sizes, and building a cut list around real inventory.",
    kicker: "Offcut reuse",
    readTime: "6 min",
    accent: "cutlist",
    sections: [
      ["Start With The Scrap You Actually Have", "Scrap projects fail when the design assumes ideal offcuts. Measure each usable piece, record thickness and material, and discard pieces too warped or damaged to trust. A realistic inventory is the difference between a clever reuse plan and an afternoon of trying to force parts out of unsuitable leftovers."],
      ["Group Offcuts By Material And Face Quality", "A drawer divider, wall cleat, shop jig, and visible shelf do not need the same plywood quality. Group scraps by thickness, species, finish, and face condition before building the cut list. That lets you reserve clean pieces for visible parts and use rough scraps where appearance does not matter."],
      ["Design Small Projects Around Available Rectangles", "Offcut projects work best when dimensions are flexible: tool trays, router templates, closet spacers, sanding blocks, small shelves, drawer inserts, or paint racks. Enter the must-fit dimensions first, then adjust noncritical lengths to match the stock on hand."],
      ["Record The New Offcuts Too", "Even a scrap project creates smaller scraps. Decide the minimum size worth keeping and label any piece that survives. Without that rule, the shop slowly fills with material too small to use and too emotionally expensive to throw away."]
    ],
    checklist: ["Measure saved offcuts before designing.", "Group scraps by thickness, material, and face quality.", "Use flexible project dimensions where possible.", "Reserve clean faces for visible parts.", "Set a minimum size for scraps worth keeping."]
  },
  {
    slug: "utility-room-storage-cut-list",
    category: "CutList",
    title: "Utility Room Storage Cut List For Brooms, Tools, And Household Supplies",
    description: "Plan a utility room storage cut list with tall compartments, cleaning-tool clearance, adjustable shelves, wall fit, and plywood yield in mind.",
    kicker: "Utility storage",
    readTime: "6 min",
    accent: "cutlist",
    sections: [
      ["Inventory The Awkward Items First", "Utility rooms hold tall brooms, vacuums, mops, extension cords, paper goods, pet supplies, and tools that do not fit normal cabinet proportions. Measure those items before deciding the storage layout. A tall compartment may use more plywood, but it prevents the finished cabinet from becoming a collection of shelves that cannot hold the things it was built for."],
      ["Mix Tall Bays With Adjustable Shelves", "A useful utility cabinet usually combines one tall bay with smaller shelves or cubbies. Enter dividers, fixed shelves, adjustable shelves, backs, and door parts separately. The optimizer can often nest shelf parts around tall side panels if the list is complete."],
      ["Plan Wall Attachment And Safety", "Tall narrow storage needs secure wall attachment. Include cleats, nailers, or mounting rails in the cut list, and note where they sit relative to studs or masonry. These support parts are small, but forgetting them can delay installation or lead to unsafe improvisation."],
      ["Leave Space For Doors And Handles", "Utility rooms are often tight. Check door swing, handle clearance, and the path for removing a vacuum or tall tool. A cabinet that fits the wall opening may still be frustrating if the door hits a machine, sink, or opposite wall."]
    ],
    checklist: ["Measure brooms, vacuums, mops, and bulky supplies.", "Combine tall bays with adjustable shelves.", "Include cleats, nailers, and mounting rails.", "Check door swing and handle clearance.", "Review tall side panels for sheet layout efficiency."]
  },
  {
    slug: "closet-drawer-tower-cut-list",
    category: "CutList",
    title: "Closet Drawer Tower Cut List: Shelves, Boxes, Faces, And Clearances",
    description: "Plan a closet drawer tower with plywood sides, shelves, drawer boxes, drawer fronts, slide clearances, closet depth, and sheet count.",
    kicker: "Closet drawers",
    readTime: "7 min",
    accent: "cutlist",
    sections: [
      ["Closet Depth Controls The Whole Tower", "A closet drawer tower has to work with hanging clothes, doors, trim, and reach depth. Measure usable closet depth and decide whether drawer fronts will sit proud, flush, or behind sliding doors. That decision sets drawer box depth and determines whether full-extension slides make sense."],
      ["Separate Tower Carcass From Drawer Parts", "The side panels, top, bottom, fixed shelves, and backs form the tower. Drawer sides, fronts, backs, bottoms, and applied faces form a second part family. Keeping those groups separate prevents box dimensions from being confused with face dimensions and makes quantity errors easier to catch."],
      ["Plan For Repeated Drawer Sizes", "Drawer towers often repeat the same box size several times. Group exact matches and check whether any small difference is intentional. Repetition is good for cutting accuracy and sheet yield, but only if the hardware clearance and opening sizes are consistent."],
      ["Account For Installation In A Tight Closet", "Tall closet parts may need to be assembled in place. Confirm whether the tower can be carried through the opening, tilted upright, and fastened to the wall. Add fillers, scribes, and toe parts if the closet floor or side walls are uneven."]
    ],
    checklist: ["Measure usable depth with doors and clothes in mind.", "Separate carcass parts from drawer boxes and faces.", "Choose slide hardware before sizing drawer boxes.", "Group repeated drawer parts by exact size.", "Add fillers and wall attachment parts."]
  },
  {
    slug: "stair-landing-layout-measurements",
    category: "Stairs",
    title: "Stair Landing Layout Measurements For Safer Rise And Run Planning",
    description: "Measure stair landings, total rise, available run, headroom, and transitions before laying out stringers for decks, basements, and remodels.",
    kicker: "Landing layout",
    readTime: "7 min",
    accent: "stairs",
    sections: [
      ["A Landing Changes The Stair Problem", "A landing breaks one stair run into two or more decisions. Instead of only dividing total rise by a target riser height, you also need to place the landing where it supports traffic, door swing, headroom, and available floor space. Measure the full vertical rise and the horizontal area before deciding whether the landing is necessary, helpful, or required by the project."],
      ["Measure Finished Surfaces, Not Rough Framing Alone", "Tread thickness, finished flooring, decking, tile, and landing surface material all affect final riser height. Measure to the finished walking surfaces whenever possible. If finishes are not installed yet, include their thickness in the layout notes so the final step does not become taller or shorter than the rest."],
      ["Check Headroom And Door Clearances Early", "Landings often sit near doors, basement ceilings, deck rails, or turns in a stairwell. Headroom and swing clearance can invalidate a layout that looks good in plan view. Mark those constraints before calculating stringer cuts so you do not design a comfortable run that cannot be used safely."],
      ["Keep Each Flight Consistent", "Once the landing is placed, calculate each flight as its own consistent rise and run. Avoid small leftover adjustments that create an odd step at the landing. If the math does not divide cleanly, adjust the landing position, tread depth, or number of risers before cutting."]
    ],
    checklist: ["Measure total rise between finished walking surfaces.", "Locate the landing before cutting stringers.", "Include finish thickness in the layout notes.", "Check headroom, door swing, and traffic path.", "Keep riser heights consistent within each flight."]
  },
  {
    slug: "deck-stair-code-planning",
    category: "Stairs",
    title: "Deck Stair Code Planning: Measurements To Verify Before Cutting",
    description: "Plan deck stairs with rise, run, landing, guard, handrail, nosing, and local-code verification before committing to stringer cuts.",
    kicker: "Deck stairs",
    readTime: "8 min",
    accent: "stairs",
    sections: [
      ["Use Code As A Verification Step", "Deck stairs must satisfy local rules, and those rules can vary by jurisdiction and project type. Before cutting, verify maximum riser height, minimum tread depth, landing size, handrail requirements, guard details, and any inspection notes with the authority that applies to the property. A calculator can help with geometry, but it does not replace local approval."],
      ["Measure From Finished Decking To Finished Landing", "Exterior stairs connect two surfaces that may both change during the build. Deck boards, landing pavers, concrete pads, and threshold details can shift final height. Use finished-surface measurements or record finish allowances clearly so the first and last risers match the rest of the run."],
      ["Plan Water, Movement, And Support", "Outdoor stairs face rain, frost, seasonal movement, and fastener corrosion. Stringer layout is only one part of the plan. Include landing bearing, stringer support, drainage, treated material choices, and hardware compatibility in the project notes before material is purchased."],
      ["Review Comfort After Compliance", "A stair can meet a minimum rule and still feel awkward. After confirming local requirements, review the rise-run rhythm, tread surface, nosing, and traffic path. A comfortable deck stair is usually the result of both code verification and careful field layout."]
    ],
    checklist: ["Verify local deck stair requirements before cutting.", "Measure finished deck and landing surfaces.", "Include landing support and drainage planning.", "Check handrail, guard, tread, and nosing details.", "Review comfort after compliance is confirmed."]
  },
  {
    slug: "basement-stair-remodel-measurements",
    category: "Stairs",
    title: "Basement Stair Remodel Measurements Before Replacing Stringers",
    description: "Measure basement stair openings, headroom, total rise, landing depth, wall clearance, and finish thickness before remodeling an existing stair.",
    kicker: "Basement remodel",
    readTime: "7 min",
    accent: "stairs",
    sections: [
      ["Existing Stairs Hide Constraints", "Basement stair remodels often reveal framing, pipes, ducts, headroom limits, and floor changes that were not visible in the original finish. Before replacing stringers, document the current stair, the opening, the ceiling path, and any mechanical obstacles. The replacement stair must fit the house, not just a clean drawing."],
      ["Measure Total Rise After Flooring Decisions", "Basement floors may receive tile, vinyl, carpet, underlayment, or leveling compound. Upstairs flooring may change too. Those finish layers affect the first and last risers, so record them before calculating the new layout. A small finish change across a stair can create a noticeable step height problem."],
      ["Check Headroom Along The Walking Line", "Headroom is not a single point. Measure along the expected walking line and through the tightest part of the opening. A new layout with deeper treads or a shifted landing can improve comfort but reduce headroom in a critical location."],
      ["Plan Demolition And Temporary Access", "Replacing basement stairs affects movement between floors. Think through demolition sequence, temporary access, dust control, and whether large stringers can be carried into the stairwell. The cut list and material plan should support the work sequence, not just the finished stair."]
    ],
    checklist: ["Document existing rise, run, headroom, and opening size.", "Include planned flooring thickness in measurements.", "Check ducts, pipes, walls, and framing constraints.", "Measure headroom along the walking path.", "Plan demolition and temporary access before cutting."]
  },
  {
    slug: "open-riser-stair-planning",
    category: "Stairs",
    title: "Open Riser Stair Planning: Layout, Visibility, And Safety Checks",
    description: "Plan open riser stairs with consistent geometry, tread thickness, structural support, visibility, local-code checks, and finish coordination.",
    kicker: "Open risers",
    readTime: "7 min",
    accent: "stairs",
    sections: [
      ["Open Risers Expose More Of The Build", "An open riser stair shows the underside, stringers, brackets, tread thickness, and finish quality. That visibility makes layout accuracy and material choice more important. Before cutting, decide how the stair will look from below and from the side, not only how it feels underfoot."],
      ["Verify Safety Requirements Locally", "Open riser rules can be stricter than standard closed-riser details, especially around allowable openings, guards, and handrails. Check local requirements before committing to a design. The layout process should include compliance notes so appearance does not override safety."],
      ["Coordinate Tread Thickness And Support", "Thicker treads, metal brackets, housed stringers, or center stringers all change the final geometry. Record the finished tread thickness and support method before calculating riser heights. Otherwise, the stair may be accurate in rough math but wrong after finish materials are installed."],
      ["Plan Finish Before Assembly", "Open stairs are harder to hide after installation. Sanding, staining, sealing, edge profiles, and fastener concealment should be part of the workflow. A clean cut list can group visible tread parts and support pieces so finish work happens in the right order."]
    ],
    checklist: ["Design the stair from side, top, and underside views.", "Verify local open-riser and guard requirements.", "Record finished tread thickness before layout.", "Coordinate stringers, brackets, and fasteners.", "Plan finish sequence before assembly."]
  },
  {
    slug: "handrail-height-layout-planning",
    category: "Stairs",
    title: "Handrail Height Layout Planning For Stairs And Landings",
    description: "Plan handrail height, bracket spacing, landing returns, wall clearance, and local-code verification before drilling into finished stair walls.",
    kicker: "Handrail layout",
    readTime: "6 min",
    accent: "stairs",
    sections: [
      ["Measure Along The Stair Pitch", "Handrail layout follows the slope of the stairs, not a level line across the wall. Mark a consistent height above the tread nosings or walking surface according to the local requirement that applies. Use the same reference method from bottom to top so the rail does not wander visually or functionally."],
      ["Verify Requirements Before Drilling", "Handrail height, graspability, returns, wall clearance, continuity, and bracket spacing can be governed by local code. Confirm those details before making holes in finished walls. A rail that feels solid but misses a required return or clearance may need rework."],
      ["Locate Structure Before Choosing Brackets", "Brackets need reliable attachment. Find studs, blocking, masonry anchors, or guard-post connections before deciding bracket count and placement. The prettiest spacing pattern is not useful if it misses structure where the rail carries load."],
      ["Coordinate Landings And Turns", "Landings, turns, and transitions can interrupt a simple rail line. Plan where the rail starts, ends, returns, and changes direction. If the stair has multiple flights, treat each flight and landing as one continuous user path rather than isolated pieces."]
    ],
    checklist: ["Use a consistent measurement reference along the stair.", "Verify local handrail height and return rules.", "Locate studs, blocking, or anchors before drilling.", "Plan brackets around structure and load.", "Coordinate rail continuity across landings and turns."]
  },
  {
    slug: "tile-backsplash-layout-planning",
    category: "Tile",
    title: "Tile Backsplash Layout Planning Before Cutting The First Row",
    description: "Plan a tile backsplash with outlets, countertop level, focal points, edge trim, pattern repeats, and waste allowance before mixing thinset.",
    kicker: "Backsplash layout",
    readTime: "7 min",
    accent: "tile",
    sections: [
      ["Start With The Sightlines", "A backsplash is viewed at eye level and often has strong visual anchors: range centers, sink centers, windows, shelves, and cabinet edges. Choose the focal point before drawing the grid. A layout centered on the wrong reference can create tiny slivers near outlets or leave the most visible area feeling slightly off."],
      ["Check Countertops And Cabinets For Level", "Backsplashes meet existing surfaces that may not be perfectly level or square. Measure countertop variation and cabinet underside height before deciding where the first row starts. A small bottom cut may be better than following a wavy counter with full tiles that expose the problem."],
      ["Plan Around Outlets And Switches", "Outlets, switches, cover plates, and under-cabinet lighting can disrupt tile rhythm. Mark their locations on the layout and check whether cuts fall too close to tile edges. Moving the starting point slightly can sometimes avoid fragile U-shaped cuts or tiny pieces at cover plates."],
      ["Select Edge Trim Before Layout Ends", "Open ends, window returns, and exposed sides need a trim strategy. Bullnose, metal profile, finished edge tile, or caulked termination all affect final dimensions. Include trim thickness and reveal in the plan before ordering tile."]
    ],
    checklist: ["Choose a focal point before setting the grid.", "Measure countertop and cabinet level variation.", "Map outlets, switches, and cover plates.", "Avoid tiny slivers at visible ends.", "Choose edge trim before calculating final quantities."]
  },
  {
    slug: "tile-niche-layout-planning",
    category: "Tile",
    title: "Shower Tile Niche Layout Planning For Cleaner Cuts And Lines",
    description: "Plan a shower niche around tile module size, grout lines, waterproofing, shelf thickness, trim, and field tile alignment.",
    kicker: "Shower niche",
    readTime: "7 min",
    accent: "tile",
    sections: [
      ["Design The Niche With The Tile Module", "A shower niche looks cleaner when its edges align with the field tile grid. Before framing or waterproofing, compare the niche size with tile height, width, grout joint, trim, and shelf thickness. A niche that ignores the tile module often forces small cuts around the most visible feature in the shower."],
      ["Waterproofing Comes Before Decoration", "Layout decisions must respect the waterproofing system. Slope the shelf, protect corners, and follow the manufacturer requirements for membranes, boards, sealants, and fasteners. The visual layout should fit the waterproofed opening, not compromise it."],
      ["Plan Trim And Inside Corners", "Metal profiles, bullnose, miters, stone shelves, and picture-frame trim all change the size of niche cuts. Decide how the inside corners and front edge will finish before cutting tile. That choice determines whether the field tile dies into trim or wraps into the opening."],
      ["Mock Up The Eye-Level View", "A niche is often at eye level in a shower. Dry-lay or sketch the wall pattern, shelf line, and accent tile before installation. If the niche interrupts a decorative band or large-format tile, adjust early rather than solving it with thin pieces later."]
    ],
    checklist: ["Size the niche around tile plus grout joints.", "Respect the waterproofing system and shelf slope.", "Choose trim, bullnose, or miter details early.", "Align niche edges with field tile where possible.", "Mock up the eye-level wall before cutting."]
  },
  {
    slug: "laundry-room-tile-layout",
    category: "Tile",
    title: "Laundry Room Tile Layout: Appliances, Drains, Thresholds, And Waste",
    description: "Plan laundry room tile around washers, dryers, floor drains, thresholds, visible rows, movement joints, and realistic waste allowance.",
    kicker: "Laundry tile",
    readTime: "6 min",
    accent: "tile",
    sections: [
      ["Layout Around What Stays Visible", "Most laundry room tile disappears under machines, cabinets, baskets, and rugs. Still, the visible area at the doorway and in front of appliances matters. Establish a layout that looks clean from the entrance, then use hidden zones to absorb less attractive cuts when possible."],
      ["Account For Appliances And Service Access", "Washers and dryers are heavy and may need to move for service. Plan tile installation, cure time, and appliance path before starting. Avoid a layout that leaves fragile slivers under appliance feet or at the exact path where machines will roll back into place."],
      ["Check Drains, Slopes, And Thresholds", "Laundry rooms may include floor drains, pans, utility sinks, or transitions to other flooring. Those features can require slope, trim, or movement accommodation. Mark them on the plan before calculating tile quantities so cuts and waste are realistic."],
      ["Order Waste For The Pattern And Room Shape", "A small rectangular laundry room with straight lay may need modest waste. Diagonal layouts, patterned tile, closets, drain cuts, and thresholds need more. Estimate based on actual cuts, not a generic percentage copied from a different room."]
    ],
    checklist: ["Prioritize the doorway and visible appliance-front rows.", "Plan appliance movement and service access.", "Map drains, pans, thresholds, and slopes.", "Avoid tiny pieces under appliance feet.", "Set waste allowance by pattern and cut complexity."]
  },
  {
    slug: "fireplace-tile-layout-planning",
    category: "Tile",
    title: "Fireplace Tile Layout Planning For Surrounds, Hearths, And Mantels",
    description: "Plan fireplace tile with centered sightlines, hearth transitions, mantel clearances, edge trim, heat-aware materials, and balanced cuts.",
    kicker: "Fireplace tile",
    readTime: "7 min",
    accent: "tile",
    sections: [
      ["Center The Layout On The Firebox", "A fireplace surround has a clear focal point: the firebox opening. Center the tile grid on that opening unless the room architecture gives a stronger reason not to. Balanced side cuts and a clean top row usually matter more than maximizing full tiles at one edge."],
      ["Coordinate Surround And Hearth", "The vertical surround and horizontal hearth meet in a highly visible line. Plan both surfaces together so grout joints, edge trim, thickness transitions, and overhangs make sense. Treating them as separate tile jobs can create a mismatch exactly where the eye lands."],
      ["Check Heat And Clearance Requirements", "Fireplaces have material and clearance requirements that depend on appliance type, fuel, manufacturer instructions, and local rules. Verify tile, substrate, mantel, and trim choices before installation. A layout plan should never override heat safety or required clearances."],
      ["Resolve Edges Before Setting Tile", "Outside corners, mantel returns, floor transitions, and open side edges need a finish strategy. Bullnose, profiles, stone trim, or mitered edges change the layout dimensions. Decide those details while the grid is still adjustable."]
    ],
    checklist: ["Center the layout on the firebox or chosen focal axis.", "Plan surround and hearth together.", "Verify heat, substrate, and clearance requirements.", "Choose edge trim before cutting.", "Balance visible side and top cuts."]
  },
  {
    slug: "tile-transition-threshold-planning",
    category: "Tile",
    title: "Tile Transition And Threshold Planning Between Rooms",
    description: "Plan tile thresholds with floor height changes, door swing, trim profiles, movement joints, grout lines, and clean transitions to nearby rooms.",
    kicker: "Thresholds",
    readTime: "6 min",
    accent: "tile",
    sections: [
      ["Transitions Are Part Of The Tile Layout", "A tile field does not end cleanly by accident. Doorways, hallways, carpet edges, wood floors, vinyl, and exterior thresholds all need decisions about height, trim, and cut position. Mark transitions before setting the first tile so the room does not finish with an awkward sliver at the doorway."],
      ["Measure Finished Floor Heights", "Tile thickness, mortar bed, underlayment, uncoupling membrane, and adjacent flooring all affect transition height. Measure the expected finished heights and choose a reducer, profile, saddle, or flush detail accordingly. The wrong height can create a trip edge or a weak tile edge."],
      ["Coordinate With Door Swing And Trim", "Door slabs, jambs, casing, and base trim shape what people see at a threshold. Decide whether tile stops under the closed door, aligns with casing, or continues into another room. That visual line should be intentional, especially in bathrooms and laundry rooms."],
      ["Respect Movement And Material Changes", "Different flooring materials expand, move, and handle moisture differently. Threshold planning should include movement joints, sealant, or profiles where required by the assembly. A tight hard grout joint at the wrong transition can fail even if the tile layout looks neat."]
    ],
    checklist: ["Mark every doorway and floor transition before layout.", "Calculate finished floor heights by layer.", "Choose reducer, profile, saddle, or flush detail.", "Coordinate stop lines with doors and casing.", "Allow movement where materials change."]
  },
  {
    slug: "quilt-border-math-planning",
    category: "QuiltFit",
    title: "Quilt Border Math Planning: Size, Yardage, And Visual Balance",
    description: "Plan quilt borders with finished size targets, strip widths, piecing seams, yardage, directional prints, and balanced proportions.",
    kicker: "Border math",
    readTime: "7 min",
    accent: "quiltfit",
    sections: [
      ["Borders Should Solve A Size Problem And A Design Problem", "A quilt border can bring a top to the desired finished size, frame the center design, or calm a busy block layout. Start by deciding which job the border must do. A border chosen only for leftover fabric may make the quilt bigger, but it may not improve the design."],
      ["Calculate Finished Width Before Cutting Width", "Finished border width is not the same as cut strip width. Add seam allowances consistently and account for whether multiple borders will stack. Recording both finished and cut dimensions prevents a common mistake: adding the seam allowance twice or forgetting it entirely."],
      ["Measure The Quilt Top Before Attaching Borders", "Pieced tops can vary from the plan. Measure through the center and across multiple points, then cut borders to a controlled length rather than stretching them to fit an edge. This helps keep the quilt square and avoids wavy borders."],
      ["Plan Yardage Around Directional Prints", "Stripes, florals, text, and directional motifs can require lengthwise cuts or extra matching allowance. QuiltFit planning should record fabric role, strip direction, and whether piecing seams are acceptable. That turns border fabric from a guess into a structured shopping decision."]
    ],
    checklist: ["Define the border purpose before choosing width.", "Track finished width and cut width separately.", "Measure the quilt top before cutting borders.", "Account for directional print orientation.", "Record whether pieced borders are acceptable."]
  },
  {
    slug: "fat-quarter-quilt-planning",
    category: "QuiltFit",
    title: "Fat Quarter Quilt Planning: Turning Bundles Into A Real Layout",
    description: "Plan a fat quarter quilt by mapping fabric roles, block counts, cutting efficiency, contrast, leftovers, and backing or binding decisions.",
    kicker: "Fat quarters",
    readTime: "7 min",
    accent: "quiltfit",
    sections: [
      ["A Bundle Is Not Yet A Quilt Plan", "Fat quarter bundles feel organized because the fabrics coordinate, but they still need a layout strategy. Decide which fabrics carry the design, which become background, and which should repeat sparingly. Without roles, the cutting plan can consume favorite prints too early and leave awkward leftovers."],
      ["Match Blocks To Fat Quarter Yield", "Different blocks use fabric differently. Large squares, strips, half-square triangles, and fussy-cut pieces produce different leftovers from the same fat quarter. Build the block plan around realistic cutting yield instead of assuming every bundle piece can contribute equally."],
      ["Protect Contrast Across The Layout", "Coordinated fabrics can still blend together once cut into small pieces. Use digital planning to test value contrast, color rhythm, and repeated placements before cutting. A fat quarter quilt often needs deliberate separation between busy prints and quiet support fabrics."],
      ["Plan What The Bundle Does Not Include", "A bundle may not cover background, border, backing, binding, or error allowance. Record those extra yardage needs in the same project plan so shopping does not happen in disconnected trips. The goal is to turn a beautiful stack into a complete quilt, not just a pile of cut pieces."]
    ],
    checklist: ["Assign fabric roles before cutting.", "Choose blocks that match fat quarter yield.", "Test contrast and color rhythm digitally.", "Track leftover pieces by fabric.", "Add background, backing, border, and binding yardage."]
  },
  {
    slug: "baby-quilt-size-yardage-planning",
    category: "QuiltFit",
    title: "Baby Quilt Size And Yardage Planning For A Practical Gift",
    description: "Plan a baby quilt with usable finished size, block count, fabric roles, batting, backing, binding, washability, and gift timing.",
    kicker: "Baby quilt",
    readTime: "6 min",
    accent: "quiltfit",
    sections: [
      ["Choose A Finished Size For Real Use", "Baby quilts can be decorative, stroller-sized, crib-adjacent, playmat-friendly, or keepsake-focused. Decide the use before choosing block count. A practical gift should be easy to wash, comfortable to handle, and sized for the family rather than only matching a pattern photo."],
      ["Keep The Layout Simple Enough To Finish", "Gift quilts often have deadlines. A clean block layout with a limited fabric palette may be more successful than a complex design that runs late. QuiltFit planning can help compare block count, cutting steps, and assembly time before fabric is cut."],
      ["Plan Softness, Durability, And Washing", "Fabric, batting, quilting density, and binding choice all affect how the quilt feels after washing. Record those choices alongside yardage. A baby quilt should tolerate repeated laundering, so finishing materials are part of the design, not a separate errand."],
      ["Build The Shopping List From Fabric Roles", "Background, feature prints, accent fabrics, backing, binding, batting, and label fabric should be listed separately. Role-based yardage reduces the chance of buying enough total fabric but not enough of the fabric that frames the quilt."]
    ],
    checklist: ["Pick a finished size based on intended use.", "Choose a layout that fits the gift timeline.", "Plan washable fabric, batting, and binding.", "Separate feature, background, accent, backing, and binding yardage.", "Save the plan for future sibling or repeat gifts."]
  },
  {
    slug: "tshirt-quilt-stabilizer-planning",
    category: "QuiltFit",
    title: "T-Shirt Quilt Stabilizer Planning Before Cutting Memory Shirts",
    description: "Plan a T-shirt quilt with stabilizer, block sizes, logo placement, fabric stretch, sashing, backing, and preservation notes before cutting.",
    kicker: "Memory quilt",
    readTime: "7 min",
    accent: "quiltfit",
    sections: [
      ["Do Not Cut Sentimental Shirts Without A Map", "T-shirt quilts often use irreplaceable material. Photograph each shirt, measure the printable area, and decide block sizes before cutting. A digital layout protects the design from impulse cuts and helps identify which shirts need larger blocks or special placement."],
      ["Stabilizer Changes The Cutting Plan", "Knit fabric stretches, curls, and distorts without support. Stabilizer adds structure but can change feel, weight, and final block behavior. Plan stabilizer type, application method, and block trimming size before cutting shirt panels to final dimensions."],
      ["Use Sashing To Solve Size Differences", "Shirt graphics are rarely the same size. Sashing, borders, and filler blocks can make varied panels look intentional. In QuiltFit, map those spacer fabrics as real roles with yardage needs, not as leftover strips added after the main blocks are cut."],
      ["Plan Backing And Quilting Density", "T-shirt quilts can become heavy. Backing fabric, batting choice, and quilting density affect drape and comfort. Record those finish decisions early so the quilt is both meaningful and usable."]
    ],
    checklist: ["Photograph and measure every shirt before cutting.", "Choose stabilizer and trimming size early.", "Map logo placement in a digital layout.", "Use sashing or fillers for varied panel sizes.", "Plan backing, batting, and quilting density together."]
  },
  {
    slug: "quilt-backing-piecing-layout",
    category: "QuiltFit",
    title: "Quilt Backing Piecing Layout: Yardage, Seams, And Directional Prints",
    description: "Plan pieced quilt backing with overhang, seam placement, directional fabric, wideback alternatives, label panels, and longarm requirements.",
    kicker: "Backing layout",
    readTime: "6 min",
    accent: "quiltfit",
    sections: [
      ["Backing Needs More Than The Quilt Top Size", "A backing plan should include quilting overhang, trimming allowance, and the requirements of the quilting method. Longarm, domestic machine, and hand quilting workflows may need different margins. Record the needed overhang before calculating yardage."],
      ["Place Seams Deliberately", "Backing seams can be centered, offset, horizontal, vertical, or built into a pieced design. Avoid placing bulky seams where they will distract or create unnecessary quilting difficulty. A planned backing looks intentional even when it uses leftover fabric."],
      ["Consider Directional Prints And Wideback Fabric", "Directional prints may require extra yardage or a different seam direction. Wideback fabric can reduce piecing but may limit design choices. Compare both options in the planning stage so the backing decision balances cost, labor, and appearance."],
      ["Include Labels And Memory Panels", "A quilt label, signature block, or leftover feature fabric can be integrated into the backing. Treat those pieces as part of the layout with size and placement, rather than sewing them on at the last minute."]
    ],
    checklist: ["Add quilting overhang before calculating backing size.", "Choose seam direction and placement intentionally.", "Compare pieced backing with wideback fabric.", "Account for directional prints.", "Include labels or memory panels in the layout."]
  }
];

const seoExpansionArticles = generatedBlogExpansionDefinitions.filter((config) => config.slug);
const appBlogDefinitions = generatedBlogExpansionDefinitions.filter((config) => config.appSlug && config.posts);
const generatedAppBlogByCategory = new Map(appBlogDefinitions.map((config) => [config.category, config]));

const focusedSeoArticleDefinitions = [
  ["pantry-cabinet-plywood-cut-list", "CutList", "Pantry Cabinet Plywood Cut List For Deep Kitchen Storage", "Plan a pantry cabinet cut list with shelf depth, adjustable holes, door clearance, face quality, and plywood sheet yield before cutting.", "Pantry cabinet", "7 min", "cutlist", "pantry cabinet plywood planning", "a tall kitchen storage run", "shelf depth, door swing, and adjustable storage", "overloaded shelves, hidden backs, and filler mistakes"],
  ["under-stair-storage-cut-list", "CutList", "Under-Stair Storage Cut List For Awkward Triangular Spaces", "Turn under-stair space into a realistic plywood cut list with angled sides, drawer boxes, shelves, scribes, and access clearance.", "Under-stair storage", "7 min", "cutlist", "under-stair storage layout", "a sloped stair opening", "angled panels, drawer access, and wall fit", "out-of-square walls, stair slope, and hard-to-reach corners"],
  ["window-seat-bench-cut-list", "CutList", "Window Seat Bench Cut List: Plywood Boxes, Lids, And Face Frames", "Plan a plywood window seat bench with storage boxes, lift lids, dividers, finished ends, cushion overhang, and sheet optimization.", "Window seat", "7 min", "cutlist", "window seat bench storage", "a built-in bench below windows", "lid support, dividers, and finished faces", "blocked vents, uneven walls, and weak lid spans"],
  ["entryway-shoe-cabinet-cut-list", "CutList", "Entryway Shoe Cabinet Cut List For Narrow Hallways", "Create a shoe cabinet cut list with shallow shelves, angled storage, door clearance, wall scribes, and plywood parts sized for tight entries.", "Entryway storage", "6 min", "cutlist", "entryway shoe cabinet planning", "a narrow hallway or mudroom", "shoe depth, traffic clearance, and shelf spacing", "doors that hit trim, shelves too deep, and wasted narrow offcuts"],
  ["craft-room-storage-cut-list", "CutList", "Craft Room Storage Cut List For Paper, Fabric, Tools, And Bins", "Plan craft room plywood storage around bin sizes, cubbies, drawer stacks, sheet yield, labels, and flexible shelves.", "Craft storage", "7 min", "cutlist", "craft room storage layout", "a hobby or sewing room wall", "bin modules, drawer sizes, and visible labels", "mixed material sizes, sagging shelves, and poor future flexibility"],
  ["murphy-bed-plywood-cut-list", "CutList", "Murphy Bed Plywood Cut List Planning Before Hardware Installation", "Plan plywood parts for a Murphy bed cabinet with hardware clearances, face panels, side towers, wall attachment, and sheet count.", "Murphy bed", "8 min", "cutlist", "Murphy bed cabinet planning", "a guest room or studio wall", "hardware clearance, cabinet depth, and wall attachment", "unsafe mounting, wrong face sizes, and hardware conflicts"],
  ["floating-desk-cut-list", "CutList", "Floating Desk Cut List: Wall Cleats, Tops, Cable Paths, And Supports", "Build a floating desk cut list with plywood tops, cleats, side panels, cable openings, support spacing, and visible edge planning.", "Floating desk", "6 min", "cutlist", "floating desk cut planning", "a compact work wall", "support spacing, cable access, and finished edges", "weak cleats, long spans, and hidden wall structure"],
  ["bookcase-with-cabinet-base-cut-list", "CutList", "Bookcase With Cabinet Base Cut List For Built-In Storage Walls", "Plan a bookcase and cabinet base cut list with tall sides, adjustable shelves, lower doors, backs, fillers, and material groups.", "Bookcase base", "7 min", "cutlist", "bookcase cabinet base planning", "a built-in storage wall", "upper shelves, lower doors, and continuous reveals", "wall waves, shelf sag, and mismatched cabinet bases"],
  ["corner-shelf-plywood-cut-list", "CutList", "Corner Shelf Plywood Cut List For Dead Space And Small Rooms", "Plan corner shelves with triangular or L-shaped parts, wall fit, support cleats, edge treatment, and plywood offcut reuse.", "Corner shelves", "6 min", "cutlist", "corner shelf plywood layout", "an unused room corner", "wall angle, shelf projection, and support method", "unsquare corners, weak cleats, and tiny unusable scraps"],
  ["rolling-shop-cart-cut-list", "CutList", "Rolling Shop Cart Cut List For Plywood Tools And Supplies", "Create a rolling shop cart cut list with cabinet sides, shelves, caster blocking, handle parts, tool bays, and durable plywood layout.", "Shop cart", "7 min", "cutlist", "rolling shop cart planning", "a small workshop floor", "caster loads, tool access, and shelf spacing", "top-heavy storage, weak caster blocks, and awkward handles"],
  ["drill-press-stand-cut-list", "CutList", "Drill Press Stand Cut List For Stable Plywood Shop Storage", "Plan a drill press stand with a stable plywood base, bit drawers, shelf parts, weight distribution, and sheet-efficient panels.", "Drill press stand", "7 min", "cutlist", "drill press stand cabinet", "a dedicated shop machine stand", "stability, drawer clearance, and bit storage", "vibration, narrow stance, and poor weight placement"],
  ["miter-saw-station-cut-list", "CutList", "Miter Saw Station Cut List: Wings, Cabinets, Fence Height, And Dust Space", "Plan a miter saw station cut list with plywood cabinets, side wings, fence alignment, dust collection space, and repeated parts.", "Miter station", "8 min", "cutlist", "miter saw station planning", "a wall-mounted shop station", "wing height, fence alignment, and cabinet modules", "saw clearance, dust space, and mismatched support heights"],
  ["outdoor-storage-box-cut-list", "CutList", "Outdoor Storage Box Cut List For Cushions, Garden Gear, And Tools", "Plan an outdoor plywood storage box with lid support, drainage, weather exposure, fasteners, finish, and practical sheet layout.", "Outdoor box", "7 min", "cutlist", "outdoor storage box layout", "a patio or garden storage need", "lid span, drainage, and weather-resistant detailing", "trapped water, heavy lids, and exposed raw edges"],
  ["garden-tool-rack-cut-list", "CutList", "Garden Tool Rack Cut List For Long Handles And Wall Storage", "Build a plywood garden tool rack cut list with long-handle slots, shelves, wall cleats, wet-tool clearance, and offcut-friendly parts.", "Tool rack", "6 min", "cutlist", "garden tool rack planning", "a shed or garage wall", "handle spacing, wall support, and small shelves", "crowded slots, weak mounting, and damp storage"],
  ["pet-feeding-station-cut-list", "CutList", "Pet Feeding Station Cut List With Bowl Openings And Storage", "Plan a plywood pet feeding station with bowl cutouts, storage cubbies, height, cleanup access, finish protection, and sheet layout.", "Pet station", "6 min", "cutlist", "pet feeding station cabinet", "a kitchen or mudroom pet zone", "bowl openings, storage, and washable surfaces", "wrong bowl diameter, water exposure, and hard-to-clean corners"],
  ["record-storage-cabinet-cut-list", "CutList", "Record Storage Cabinet Cut List For Heavy Shelves And Clean Dividers", "Plan plywood record storage with shelf spans, divider spacing, face quality, finished backs, weight support, and sheet count.", "Record storage", "7 min", "cutlist", "record storage cabinet planning", "a media room or studio", "heavy shelf loads, divider spacing, and front reveals", "shelf sag, overloaded bays, and poor album access"],
  ["laundry-folding-counter-cut-list", "CutList", "Laundry Folding Counter Cut List Over Washer And Dryer", "Plan a plywood folding counter with side supports, removable access, appliance clearance, edge finish, and wall fit.", "Folding counter", "6 min", "cutlist", "laundry folding counter planning", "a washer and dryer wall", "counter span, appliance clearance, and service access", "blocked hoses, vibration, and unsupported long panels"],
  ["garage-sliding-door-cabinet-cut-list", "CutList", "Garage Sliding Door Cabinet Cut List For Dusty Shop Walls", "Plan a garage cabinet with sliding doors, plywood tracks, deep shelves, tool clearance, and sheet layout that avoids door swing conflicts.", "Sliding cabinet", "7 min", "cutlist", "garage sliding door cabinet", "a tight garage shop wall", "sliding track clearance, shelf depth, and tool access", "binding doors, dusty tracks, and shelves too deep to reach"],
  ["plywood-room-divider-cut-list", "CutList", "Plywood Room Divider Cut List For Shelves, Privacy, And Open Storage", "Plan a freestanding plywood room divider with shelf modules, stability, finished faces, base support, and repeatable cut parts.", "Room divider", "7 min", "cutlist", "plywood room divider planning", "a studio or shared room", "open shelves, privacy, and anti-tip stability", "top-heavy layouts, unfinished backs, and weak base parts"],
  ["closet-island-cut-list", "CutList", "Closet Island Cut List: Drawers, Shelves, Tops, And Finished Sides", "Plan a plywood closet island with drawer boxes, shelf bays, finished panels, countertop overhang, walking clearance, and sheet count.", "Closet island", "8 min", "cutlist", "closet island cabinet planning", "a walk-in closet center area", "drawer banks, top overhang, and aisle clearance", "tight walkways, wrong drawer depths, and unfinished side panels"],
  ["camper-bed-platform-cut-list", "CutList", "Camper Bed Platform Cut List For Storage, Access Panels, And Weight", "Plan a camper bed platform with plywood panels, storage lids, ventilation, support ribs, weight control, and practical sheet breakdown.", "Camper platform", "7 min", "cutlist", "camper bed platform layout", "a van or small camper interior", "storage access, ventilation, and support ribs", "heavy panels, trapped moisture, and inaccessible compartments"],
  ["kitchen-island-plywood-cut-list", "CutList", "Kitchen Island Plywood Cut List For Cabinets, Panels, And Overhangs", "Plan a kitchen island cut list with cabinet boxes, finished backs, seating overhang, toe space, end panels, and sheet optimization.", "Kitchen island", "8 min", "cutlist", "kitchen island cabinet planning", "a freestanding kitchen island", "seating overhang, finished backs, and cabinet modules", "weak overhangs, exposed backs, and mismatched end panels"],
  ["mudroom-wall-hooks-shelf-cut-list", "CutList", "Mudroom Wall Hooks And Shelf Cut List For Everyday Drop Zones", "Plan a plywood mudroom hook wall with backing panels, cubbies, upper shelves, bench tie-ins, finished edges, and sheet yield.", "Mudroom wall", "6 min", "cutlist", "mudroom hook wall planning", "an entry drop zone", "hook backing, shelf depth, and cubby spacing", "weak hook mounting, cramped cubbies, and unfinished edges"],
  ["workshop-clamp-rack-cut-list", "CutList", "Workshop Clamp Rack Cut List From Plywood Offcuts", "Build a plywood clamp rack cut list with cleats, slots, French cleat backs, spacing, load support, and scrap-friendly parts.", "Clamp rack", "6 min", "cutlist", "workshop clamp rack planning", "a shop wall with mixed clamps", "slot spacing, wall mounting, and load distribution", "crowded handles, weak cleats, and awkward clamp removal"],
  ["bathroom-vanity-plywood-cut-list", "CutList", "Bathroom Vanity Plywood Cut List For Sink Openings And Moisture", "Plan a bathroom vanity cut list with sink clearance, drawers, plumbing gaps, finished sides, moisture protection, and sheet layout.", "Bathroom vanity", "8 min", "cutlist", "bathroom vanity plywood planning", "a small bathroom cabinet run", "sink openings, plumbing access, and sealed edges", "pipe conflicts, water exposure, and drawer interference"],
  ["stair-riser-height-calculator-check", "Stairs", "Stair Riser Height Calculator Check Before Cutting Stringers", "Use a stair riser height check to compare total rise, finish thickness, number of risers, landing height, and code verification before cutting.", "Riser check", "7 min", "stairs", "stair riser height checking", "a new stair or replacement stringer", "total rise, finish layers, and consistent risers", "uneven first steps, finish changes, and rushed stringer math"],
  ["stair-tread-depth-planning", "Stairs", "Stair Tread Depth Planning For Comfort, Footing, And Available Run", "Plan stair tread depth with available run, nosing, landing position, walking rhythm, and local requirements before final layout.", "Tread depth", "7 min", "stairs", "stair tread depth planning", "a stair layout with limited floor space", "comfortable footing, total run, and landing fit", "shallow treads, awkward rhythm, and poor nosing decisions"],
  ["stair-headroom-measurement-guide", "Stairs", "Stair Headroom Measurement Guide For Remodel Layouts", "Measure stair headroom through the walking line, ceiling slope, landings, finish layers, and structural constraints before changing a stair.", "Headroom", "7 min", "stairs", "stair headroom measurement", "a basement, attic, or remodel stair", "walking line, ceiling clearance, and opening limits", "tight ceilings, hidden framing, and finish thickness changes"],
  ["stair-nosing-layout-planning", "Stairs", "Stair Nosing Layout Planning For Treads, Risers, And Finish Floors", "Plan stair nosing with tread depth, overhang, finish flooring, visibility, and consistent measurement references before installation.", "Nosing layout", "6 min", "stairs", "stair nosing layout", "a finished stair upgrade", "tread overhang, finish thickness, and visual alignment", "inconsistent overhangs, trip edges, and confusing reference lines"],
  ["exterior-stair-landing-drainage", "Stairs", "Exterior Stair Landing Drainage Planning Before Layout", "Plan exterior stair landings with drainage slope, finished height, stringer bearing, material exposure, and safe transitions.", "Landing drainage", "7 min", "stairs", "exterior stair landing drainage", "a deck, porch, or garden stair", "landing slope, water movement, and stringer support", "standing water, frost movement, and mismatched landing heights"],
  ["attic-stair-opening-planning", "Stairs", "Attic Stair Opening Planning: Rise, Run, Headroom, And Access", "Plan an attic stair opening with total rise, headroom, landing space, door swing, framing limits, and practical access clearances.", "Attic stairs", "7 min", "stairs", "attic stair opening planning", "an attic conversion or storage access", "opening size, headroom, and landing access", "tight hatch locations, steep runs, and framing conflicts"],
  ["stair-railing-post-layout", "Stairs", "Stair Railing Post Layout Before Treads And Landings Are Final", "Plan stair railing posts with tread positions, landing corners, guard height, attachment points, and local-code checks before drilling.", "Post layout", "7 min", "stairs", "stair railing post layout", "a deck stair or interior guard", "post spacing, attachment, and rail continuity", "missed structure, awkward returns, and noncompliant openings"],
  ["stair-renovation-budget-materials", "Stairs", "Stair Renovation Material Planning For Treads, Risers, Rails, And Trim", "Estimate stair renovation materials by separating treads, risers, skirts, rails, trim, finish layers, and waste before buying.", "Stair materials", "7 min", "stairs", "stair renovation material planning", "an existing stair update", "parts, finishes, and waste allowance", "underbuying trim, mismatched finishes, and ignored demolition damage"],
  ["kitchen-floor-tile-layout-planning", "Tile", "Kitchen Floor Tile Layout Planning Around Cabinets And Islands", "Plan kitchen floor tile around cabinet runs, islands, appliance paths, sightlines, thresholds, and realistic cut waste.", "Kitchen tile", "7 min", "tile", "kitchen floor tile layout", "a kitchen floor with cabinets or an island", "sightlines, appliance paths, and visible cuts", "slivers at cabinets, crooked islands, and bad threshold lines"],
  ["entryway-tile-pattern-waste", "Tile", "Entryway Tile Pattern Waste Planning For High-Traffic Floors", "Plan entryway tile quantities with pattern direction, door thresholds, mud zones, edge cuts, and extra waste for breakage.", "Entry tile", "6 min", "tile", "entryway tile pattern planning", "a front door or mudroom floor", "pattern direction, threshold lines, and durable edges", "tiny doorway cuts, slippery transitions, and underestimated waste"],
  ["shower-curb-tile-layout", "Tile", "Shower Curb Tile Layout For Waterproofing, Slope, And Clean Edges", "Plan shower curb tile with waterproofing, slope, inside corners, outside edges, glass placement, and trim before setting tile.", "Shower curb", "7 min", "tile", "shower curb tile layout", "a tiled shower entry", "slope, waterproofing, and edge finish", "flat curbs, exposed edges, and glass conflicts"],
  ["tile-around-toilet-flange-planning", "Tile", "Tile Around Toilet Flange Planning For Cleaner Bathroom Cuts", "Plan bathroom tile around the toilet flange with layout centerlines, flange height, waste, closet bolts, and visible cut control.", "Toilet flange", "6 min", "tile", "toilet flange tile planning", "a bathroom floor layout", "flange location, centerlines, and covered cuts", "fragile U-cuts, wrong flange height, and visible slivers"],
  ["herringbone-tile-layout-waste", "Tile", "Herringbone Tile Layout And Waste Planning Before Installation", "Plan herringbone tile with starting lines, pattern direction, border strategy, cut waste, and dry-layout checks before install.", "Herringbone", "8 min", "tile", "herringbone tile waste planning", "a patterned floor or backsplash", "starting line, border cuts, and pattern direction", "pattern drift, high waste, and confusing edge cuts"],
  ["large-room-tile-grid-squareness", "Tile", "Large Room Tile Grid Squareness: Control Lines Before Thinset", "Plan tile grid squareness in large rooms with control lines, reference walls, expansion gaps, and balanced cuts.", "Grid squareness", "7 min", "tile", "large room tile grid layout", "an open floor area", "control lines, reference walls, and balanced edges", "out-of-square rooms, drifting joints, and narrow perimeter cuts"],
  ["tile-baseboard-trim-planning", "Tile", "Tile Baseboard And Trim Planning For Finished Room Edges", "Plan tile baseboards and trim with height, corners, profiles, grout lines, transitions, and waste before cutting wall edges.", "Tile trim", "6 min", "tile", "tile baseboard trim planning", "a bathroom, laundry, or mudroom edge", "base height, inside corners, and trim profiles", "misaligned joints, bulky corners, and awkward terminations"],
  ["heated-floor-tile-layout-planning", "Tile", "Heated Floor Tile Layout Planning Around Mats, Sensors, And Cuts", "Plan tile over heated floor systems with mat coverage, sensor location, floor height, layout lines, and safe cutting zones.", "Heated floor", "8 min", "tile", "heated floor tile planning", "a bathroom or kitchen heated floor", "mat coverage, sensor placement, and tile pattern", "damaged wires, wrong floor height, and cold uncovered zones"],
  ["queen-size-quilt-yardage-planning", "QuiltFit", "Queen Size Quilt Yardage Planning With Blocks, Borders, And Backing", "Plan a queen size quilt with finished dimensions, block count, border width, backing overhang, binding, and fabric roles.", "Queen quilt", "7 min", "quiltfit", "queen size quilt yardage", "a bed-size quilt project", "finished size, block count, and backing needs", "underestimated backing, heavy borders, and confusing fabric roles"],
  ["quilt-binding-strip-calculator", "QuiltFit", "Quilt Binding Strip Calculator Workflow For Cleaner Finishing", "Plan quilt binding strips with perimeter, width, joining allowance, bias or straight grain, corners, and extra length.", "Binding strips", "6 min", "quiltfit", "quilt binding strip planning", "a quilt finishing session", "perimeter, strip width, and joining allowance", "short binding, bulky seams, and mismatched fabric direction"],
  ["scrappy-quilt-color-balance", "QuiltFit", "Scrappy Quilt Color Balance Before Cutting From The Stash", "Plan a scrappy quilt with value contrast, color repeats, fabric scale, block placement, and stash limits before cutting.", "Scrappy quilt", "7 min", "quiltfit", "scrappy quilt color balance", "a stash-based quilt layout", "value contrast, repeat rhythm, and fabric scale", "muddy contrast, overused prints, and scattered focal fabrics"],
  ["quilt-block-resizing-planning", "QuiltFit", "Quilt Block Resizing Planning Without Breaking The Layout", "Resize quilt blocks by tracking finished size, seam allowance, grid math, border impact, and yardage changes before cutting.", "Block resizing", "7 min", "quiltfit", "quilt block resizing", "a pattern adaptation", "finished block size, grid math, and total quilt dimensions", "lost seam allowance, distorted proportions, and wrong yardage"],
  ["quilt-label-and-gift-note-planning", "QuiltFit", "Quilt Label And Gift Note Planning Before The Final Stitch", "Plan quilt labels with names, dates, fabric, placement, care notes, gift messages, and backing integration.", "Quilt labels", "6 min", "quiltfit", "quilt label planning", "a gift or memory quilt", "label text, placement, and backing integration", "forgotten dates, awkward placement, and labels added too late"],
  ["seasonal-wall-quilt-planning", "QuiltFit", "Seasonal Wall Quilt Planning For Small Spaces And Fast Finishes", "Plan a seasonal wall quilt with finished size, hanging method, fabric palette, borders, backing, and repeatable project notes.", "Wall quilt", "6 min", "quiltfit", "seasonal wall quilt planning", "a small decorative quilt", "hanging method, size, and seasonal colors", "overbuilt backing, weak hanging sleeves, and rushed fabric choices"],
  ["quilt-fabric-stash-inventory-planning", "QuiltFit", "Quilt Fabric Stash Inventory Planning For Better Yardage Decisions", "Plan quilt projects from fabric stash inventory by tracking yardage, color, role, scale, leftovers, and shopping gaps.", "Fabric stash", "7 min", "quiltfit", "quilt fabric stash inventory", "a sewing room fabric shelf", "yardage records, fabric roles, and shopping gaps", "lost yardage, duplicate purchases, and mismatched fabric scale"],
  ["beginner-quilt-sampler-layout", "QuiltFit", "Beginner Quilt Sampler Layout Planning For Blocks That Fit", "Plan a beginner sampler quilt with block sizes, sashing, borders, fabric roles, assembly order, and manageable yardage.", "Sampler quilt", "7 min", "quiltfit", "beginner sampler quilt layout", "a first multi-block quilt", "consistent block size, sashing, and assembly order", "blocks that finish unevenly, weak contrast, and yardage confusion"],
  ["quilt-row-assembly-tracking", "QuiltFit", "Quilt Row Assembly Tracking From Design Wall To Finished Top", "Track quilt row assembly with block order, labels, photos, pressing notes, seam matching, and progress checkpoints.", "Row tracking", "6 min", "quiltfit", "quilt row assembly tracking", "a pieced quilt top in progress", "row order, labels, and seam matching", "rotated blocks, lost row order, and inconsistent pressing"],
  ["plywood-toy-box-cut-list", "CutList", "Plywood Toy Box Cut List With Safe Lid Support And Storage", "Plan a plywood toy box with panel sizes, lid support, finger clearance, rounded edges, finish notes, and sheet-efficient parts.", "Toy box", "6 min", "cutlist", "plywood toy box planning", "a playroom or bedroom storage build", "lid support, finger clearance, and safe storage depth", "heavy lids, pinched fingers, and sharp unfinished edges"],
  ["garage-bike-rack-cut-list", "CutList", "Garage Bike Rack Cut List For Wall Storage And Floor Clearance", "Build a garage bike rack cut list with wheel slots, wall cleats, helmet shelves, spacing, and plywood offcut use.", "Bike rack", "6 min", "cutlist", "garage bike rack layout", "a garage wall with multiple bikes", "wheel spacing, handlebar clearance, and wall support", "crowded handlebars, weak cleats, and blocked walkways"],
  ["fold-down-workbench-cut-list", "CutList", "Fold-Down Workbench Cut List For Compact Workshops", "Plan a fold-down workbench with plywood tops, wall cleats, legs, hinge clearance, latch points, and safe load support.", "Fold-down bench", "7 min", "cutlist", "fold-down workbench planning", "a small garage or apartment shop", "hinge placement, wall support, and folded clearance", "weak wall attachment, sagging tops, and blocked storage"],
  ["mobile-lumber-rack-cut-list", "CutList", "Mobile Lumber Rack Cut List For Sheet Goods And Offcuts", "Plan a mobile lumber rack with plywood sides, dividers, caster blocks, offcut bins, and safe weight distribution.", "Lumber rack", "7 min", "cutlist", "mobile lumber rack planning", "a shop that stores sheet goods and scraps", "weight distribution, caster support, and offcut access", "top-heavy loads, undersized casters, and buried material"],
  ["closet-laundry-hamper-cabinet-cut-list", "CutList", "Closet Laundry Hamper Cabinet Cut List With Tilt-Out Storage", "Plan a plywood hamper cabinet with tilt-out fronts, basket clearance, airflow, drawer slides, finished faces, and closet depth.", "Hamper cabinet", "7 min", "cutlist", "tilt-out hamper cabinet planning", "a closet or laundry corner", "basket clearance, airflow, and tilt-out movement", "binding fronts, poor ventilation, and wrong basket sizes"],
  ["craft-cutting-table-cut-list", "CutList", "Craft Cutting Table Cut List For Fabric, Mats, And Storage Cubes", "Plan a craft cutting table with plywood tops, cubbies, mat support, standing height, storage bins, and sheet yield.", "Cutting table", "7 min", "cutlist", "craft cutting table planning", "a sewing or craft room work island", "standing height, mat size, and cubby modules", "wobbly tops, awkward reach, and storage cubes that do not fit"],
  ["kids-bookshelf-plywood-cut-list", "CutList", "Kids Bookshelf Plywood Cut List With Low Shelves And Anti-Tip Planning", "Create a child-friendly bookshelf cut list with shelf heights, rounded edges, backs, wall attachment, and stable plywood parts.", "Kids bookshelf", "6 min", "cutlist", "kids bookshelf planning", "a bedroom, classroom, or playroom wall", "low shelf access, anti-tip support, and soft edges", "top-heavy shelves, sharp corners, and weak backs"],
  ["fireplace-built-in-cabinet-cut-list", "CutList", "Fireplace Built-In Cabinet Cut List For Symmetrical Alcoves", "Plan fireplace built-ins with lower cabinets, open shelves, face frames, scribes, heat clearances, and balanced plywood layouts.", "Fireplace built-ins", "8 min", "cutlist", "fireplace built-in cabinet planning", "two alcoves around a fireplace", "symmetry, heat clearance, and wall scribes", "uneven alcoves, heat conflicts, and mismatched shelf heights"],
  ["alcove-cabinet-cut-list", "CutList", "Alcove Cabinet Cut List For Walls That Are Not Square", "Plan an alcove cabinet with scribe strips, fillers, floating shelves, base cabinets, backs, and plywood parts that fit real walls.", "Alcove cabinet", "7 min", "cutlist", "alcove cabinet planning", "a recessed wall niche or old-house alcove", "scribe allowance, filler strategy, and shelf depth", "out-of-square corners, bowed walls, and overly tight panels"],
  ["plywood-headboard-storage-cut-list", "CutList", "Plywood Headboard Storage Cut List For Shelves, Cubbies, And Lights", "Plan a plywood storage headboard with side shelves, cable holes, reading light space, finished edges, and sheet layout.", "Storage headboard", "7 min", "cutlist", "plywood headboard storage", "a bedroom wall behind the bed", "cubby depth, cable access, and finished visible faces", "blocked outlets, heavy panels, and awkward bedside reach"],
  ["bedside-table-plywood-cut-list", "CutList", "Bedside Table Plywood Cut List For Drawers, Shelves, And Chargers", "Plan plywood bedside tables with drawer boxes, open shelves, cable holes, matched pairs, and efficient sheet breakdown.", "Bedside table", "6 min", "cutlist", "bedside table plywood planning", "a matched pair of nightstands", "drawer clearance, charger access, and repeated parts", "mismatched pairs, weak small drawers, and missing cable paths"],
  ["entry-bench-drawer-cut-list", "CutList", "Entry Bench Drawer Cut List For Shoes, Bags, And Daily Gear", "Plan an entry bench with plywood drawers, cubbies, seat panels, dividers, toe space, and high-traffic finish notes.", "Entry bench drawers", "7 min", "cutlist", "entry bench drawer planning", "a front entry or mudroom bench", "drawer depth, seat support, and shoe clearance", "sticky drawers, weak seat spans, and scuffed unfinished edges"],
  ["workshop-finishing-cart-cut-list", "CutList", "Workshop Finishing Cart Cut List For Paint, Sandpaper, And Supplies", "Build a plywood finishing cart cut list with shallow drawers, vertical storage, caster blocking, tray lips, and labeled supplies.", "Finishing cart", "7 min", "cutlist", "workshop finishing cart planning", "a mobile shop supply cart", "supply access, caster support, and tray lips", "spilled finishes, narrow drawers, and unstable rolling loads"],
  ["router-bit-drawer-cabinet-cut-list", "CutList", "Router Bit Drawer Cabinet Cut List For Small Shop Organization", "Plan a router bit cabinet with shallow drawers, insert trays, bit spacing, dust protection, labels, and compact plywood parts.", "Router bit drawers", "6 min", "cutlist", "router bit drawer cabinet", "a router station or tool wall", "shallow drawer depth, bit spacing, and labels", "crowded bits, loose trays, and drawers too deep to organize"],
  ["table-saw-outfeed-table-cut-list", "CutList", "Table Saw Outfeed Table Cut List For Support, Storage, And Accuracy", "Plan an outfeed table cut list with top panels, cabinet base, leveling feet, miter slots, storage, and sheet-goods support.", "Outfeed table", "8 min", "cutlist", "table saw outfeed table planning", "a table saw workstation", "top height, support area, and storage base", "misaligned surfaces, blocked miter slots, and sagging tops"],
  ["ceiling-mounted-garage-shelf-cut-list", "CutList", "Ceiling-Mounted Garage Shelf Cut List For Seasonal Storage", "Plan overhead garage shelves with plywood decks, joists, brackets, load limits, clearance, and safe sheet breakdown.", "Overhead shelf", "7 min", "cutlist", "ceiling-mounted garage shelf", "a garage ceiling storage zone", "ceiling attachment, load limits, and clearance", "overloaded shelves, blocked doors, and unsafe mounting points"],
  ["utility-sink-cabinet-cut-list", "CutList", "Utility Sink Cabinet Cut List With Plumbing Access And Wet Edges", "Plan a utility sink cabinet with sink cutout, pipe clearance, removable panels, moisture protection, and plywood part layout.", "Utility sink", "7 min", "cutlist", "utility sink cabinet planning", "a laundry, garage, or mudroom sink", "plumbing access, sink support, and sealed edges", "pipe conflicts, swollen raw edges, and blocked shutoffs"],
  ["office-printer-cabinet-cut-list", "CutList", "Office Printer Cabinet Cut List For Paper, Cables, And Pull-Out Shelves", "Plan a plywood printer cabinet with paper storage, pull-out shelf clearance, cable routing, ventilation, and sheet-efficient parts.", "Printer cabinet", "6 min", "cutlist", "office printer cabinet planning", "a home office storage nook", "printer clearance, paper storage, and cable paths", "blocked trays, poor ventilation, and weak pull-out shelves"],
  ["pantry-pull-out-shelf-cut-list", "CutList", "Pantry Pull-Out Shelf Cut List For Deep Cabinet Access", "Plan pull-out pantry shelves with slide clearance, tray lips, shelf depth, face frames, loads, and plywood sheet layout.", "Pull-out pantry", "7 min", "cutlist", "pantry pull-out shelf planning", "a deep kitchen pantry cabinet", "slide clearance, tray lips, and load capacity", "binding slides, overloaded trays, and items lost in deep shelves"],
  ["kitchen-banquette-bench-cut-list", "CutList", "Kitchen Banquette Bench Cut List With Storage Lids And Corner Fit", "Plan a kitchen banquette bench with plywood boxes, corner returns, lift lids, finished panels, cushion depth, and wall scribes.", "Banquette bench", "8 min", "cutlist", "kitchen banquette bench planning", "a breakfast nook or dining corner", "seat depth, corner fit, and storage lids", "tight table clearance, heavy lids, and unsquare walls"],
  ["plywood-planter-bench-cut-list", "CutList", "Plywood Planter Bench Cut List For Outdoor Seating And Soil Boxes", "Plan a planter bench with seat panels, planter liners, drainage, exterior finish, fasteners, and safe support parts.", "Planter bench", "7 min", "cutlist", "plywood planter bench planning", "a patio seating project", "seat support, planter liners, and drainage", "trapped moisture, soil weight, and exposed plywood edges"],
  ["closet-shoe-cubby-cut-list", "CutList", "Closet Shoe Cubby Cut List For Repeatable Small Compartments", "Plan plywood shoe cubbies with repeated dividers, shelf spacing, toe clearance, labels, and efficient small-part cutting.", "Shoe cubbies", "6 min", "cutlist", "closet shoe cubby planning", "a closet floor or entry shelf", "repeat spacing, shoe height, and divider accuracy", "tiny cubbies, drifting dividers, and wasted small offcuts"],
  ["art-supply-rolling-cabinet-cut-list", "CutList", "Art Supply Rolling Cabinet Cut List For Paper, Paint, And Tools", "Plan a rolling art cabinet with flat paper trays, paint shelves, brush holders, caster blocks, and plywood cut parts.", "Art cabinet", "7 min", "cutlist", "art supply rolling cabinet", "a studio or classroom storage area", "flat paper storage, small supply shelves, and mobility", "warped paper trays, leaking paint storage, and unstable casters"],
  ["bed-drawer-storage-cut-list", "CutList", "Under-Bed Drawer Storage Cut List With Low Clearances", "Plan under-bed plywood drawers with low side height, caster or glide clearance, handles, dust protection, and repeatable parts.", "Bed drawers", "6 min", "cutlist", "under-bed drawer storage", "a bedroom with unused low storage", "drawer height, handles, and rolling clearance", "drawers too tall, hidden dust, and hard-to-grab fronts"],
  ["cabinet-filler-strip-cut-list", "CutList", "Cabinet Filler Strip Cut List Planning For Cleaner Installations", "Plan cabinet filler strips with wall scribes, appliance gaps, finished faces, grain direction, and offcut use before installation.", "Filler strips", "6 min", "cutlist", "cabinet filler strip planning", "a kitchen, closet, or built-in cabinet run", "scribe width, appliance gaps, and visible grain", "uneven walls, too-narrow fillers, and mismatched face material"],
  ["winder-stair-layout-planning", "Stairs", "Winder Stair Layout Planning Before Framing A Turn", "Plan winder stairs with walking line, tread shape, landing alternatives, headroom, handrail continuity, and local-code checks.", "Winder stairs", "8 min", "stairs", "winder stair layout planning", "a stair turn with limited floor space", "walking line, tread shape, and rail continuity", "unsafe narrow treads, poor headroom, and confusing turns"],
  ["deck-stair-footing-layout", "Stairs", "Deck Stair Footing Layout For Stringer Bearing And Landing Support", "Plan deck stair footings with landing position, stringer bearing, soil conditions, frost depth checks, and finished height.", "Deck footings", "7 min", "stairs", "deck stair footing layout", "an exterior deck stair landing", "footing position, stringer bearing, and finished landing height", "settling landings, unsupported stringers, and water around footings"],
  ["stair-skirt-board-measurement", "Stairs", "Stair Skirt Board Measurement Before Cutting Trim", "Measure stair skirt boards with tread nosings, riser lines, wall waves, finish flooring, and trim reveal before cutting.", "Skirt board", "6 min", "stairs", "stair skirt board measurement", "an interior stair trim upgrade", "tread lines, wall fit, and trim reveal", "gapped skirts, wrong angles, and walls that are not straight"],
  ["stair-lighting-placement-planning", "Stairs", "Stair Lighting Placement Planning For Safer Night Use", "Plan stair lighting with tread visibility, wall height, switch access, wiring paths, landings, and local electrical requirements.", "Stair lighting", "7 min", "stairs", "stair lighting placement", "a dark interior or exterior stair", "tread visibility, switch access, and wiring path", "glare, shadowed treads, and poorly placed fixtures"],
  ["stair-landing-handrail-return", "Stairs", "Stair Landing Handrail Return Planning For Continuous Support", "Plan handrail returns at stair landings with height, clearance, brackets, corners, wall structure, and local-code verification.", "Rail returns", "7 min", "stairs", "stair landing handrail return", "a stair with one or more landings", "rail continuity, return shape, and bracket locations", "awkward hand transitions, missed blocking, and noncompliant endings"],
  ["uneven-stair-troubleshooting", "Stairs", "Uneven Stair Troubleshooting: Measurements Before Rework", "Troubleshoot uneven stairs by checking total rise, finish layers, stringer layout, landing height, tread thickness, and repair options.", "Uneven stairs", "7 min", "stairs", "uneven stair measurement", "an existing stair that feels inconsistent", "riser comparison, finish layers, and repair scope", "mystery height changes, hidden shims, and partial repairs that create new errors"],
  ["porch-step-replacement-measurements", "Stairs", "Porch Step Replacement Measurements For Safer Exterior Entries", "Measure porch step replacement with finished threshold height, landing depth, drainage, tread material, rail needs, and local rules.", "Porch steps", "7 min", "stairs", "porch step replacement planning", "an exterior entry stair", "threshold height, drainage, and landing depth", "water pooling, uneven first risers, and undersized landings"],
  ["stair-stringer-template-transfer", "Stairs", "Stair Stringer Template Transfer Without Copying Old Mistakes", "Use a stair stringer template carefully by checking total rise, tread depth, old wear, finish changes, and layout accuracy.", "Stringer template", "6 min", "stairs", "stair stringer template transfer", "a replacement stair stringer", "template accuracy, finish changes, and final rise", "copying worn parts, repeating old errors, and ignoring new flooring"],
  ["subway-tile-backsplash-layout", "Tile", "Subway Tile Backsplash Layout: Centerlines, Outlets, And Edge Cuts", "Plan subway tile backsplash layout with centerlines, staggered joints, outlet cuts, cabinet edges, trim, and waste.", "Subway tile", "7 min", "tile", "subway tile backsplash layout", "a kitchen backsplash wall", "centerlines, outlets, and staggered joints", "tiny end cuts, outlet slivers, and crooked stagger lines"],
  ["diagonal-tile-layout-waste", "Tile", "Diagonal Tile Layout Waste Planning For Floors And Backsplashes", "Plan diagonal tile layout with reference lines, border cuts, pattern waste, room squareness, and dry-layout checks.", "Diagonal tile", "7 min", "tile", "diagonal tile layout waste", "a floor or wall with a 45-degree pattern", "reference lines, border strategy, and cut waste", "high waste, drifting diagonals, and fragile edge triangles"],
  ["tile-shower-bench-layout", "Tile", "Tile Shower Bench Layout For Slope, Waterproofing, And Seat Edges", "Plan a tiled shower bench with waterproofing, slope, top slab or tile, front face alignment, trim, and grout lines.", "Shower bench", "7 min", "tile", "tile shower bench layout", "a built-in shower seat", "waterproofing, seat slope, and front alignment", "flat bench tops, exposed corners, and awkward face cuts"],
  ["bathroom-floor-tile-centerline", "Tile", "Bathroom Floor Tile Centerline Planning Around Vanity And Tub", "Plan bathroom floor tile centerlines around vanities, tubs, toilets, doorways, thresholds, and visible cut balance.", "Bathroom centerline", "6 min", "tile", "bathroom floor centerline planning", "a bathroom floor layout", "door view, vanity line, and fixture cuts", "toilet slivers, crooked door views, and unbalanced tub cuts"],
  ["tile-expansion-joint-planning", "Tile", "Tile Expansion Joint Planning For Movement And Long-Term Finish", "Plan tile movement joints with room size, sun exposure, substrate changes, thresholds, grout color, and trim decisions.", "Movement joints", "8 min", "tile", "tile expansion joint planning", "a larger floor or sun-exposed tile area", "movement space, substrate changes, and joint placement", "cracked grout, tented tile, and joints hidden too late"],
  ["mosaic-tile-sheet-layout", "Tile", "Mosaic Tile Sheet Layout: Avoiding Sheet Lines And Tiny Cuts", "Plan mosaic tile sheets with seam blending, edge cuts, niche fit, shower floors, drain alignment, and extra sheet waste.", "Mosaic tile", "7 min", "tile", "mosaic tile sheet layout", "a shower floor, niche, or accent wall", "sheet seam blending, drain alignment, and edge cuts", "visible sheet lines, tiny mosaics, and lumpy transitions"],
  ["outdoor-patio-tile-drainage", "Tile", "Outdoor Patio Tile Drainage Planning Before Setting Tile", "Plan outdoor patio tile with slope, drainage, substrate, expansion joints, freeze exposure, thresholds, and edge profiles.", "Patio tile", "8 min", "tile", "outdoor patio tile drainage", "an exterior patio or balcony", "slope, drainage path, and material exposure", "standing water, freeze damage, and high thresholds"],
  ["tile-shower-valve-cut-planning", "Tile", "Tile Shower Valve Cut Planning For Cleaner Trim Plates", "Plan tile cuts around shower valves, trims, body sprays, niches, and grout lines before setting the surrounding field.", "Valve cuts", "6 min", "tile", "shower valve tile cut planning", "a shower control wall", "valve location, trim coverage, and grout line placement", "off-center plates, fragile round cuts, and trim that does not cover mistakes"],
  ["king-size-quilt-yardage-planning", "QuiltFit", "King Size Quilt Yardage Planning With Borders And Backing", "Plan a king size quilt with block counts, border math, backing overhang, binding strips, fabric roles, and realistic cutting allowance.", "King quilt", "8 min", "quiltfit", "king size quilt yardage", "a large bed quilt", "finished size, backing overhang, and block count", "underestimated backing, heavy quilt weight, and yardage shortcuts"],
  ["quilt-sashing-layout-planning", "QuiltFit", "Quilt Sashing Layout Planning For Blocks That Need Breathing Room", "Plan quilt sashing with strip width, cornerstone options, block spacing, fabric contrast, assembly order, and yardage.", "Sashing", "7 min", "quiltfit", "quilt sashing layout", "a block quilt with separated units", "strip width, cornerstones, and contrast", "overpowering sashing, wrong strip counts, and assembly confusion"],
  ["half-square-triangle-trimming-plan", "QuiltFit", "Half-Square Triangle Trimming Plan For Accurate Quilt Blocks", "Plan half-square triangle trimming with oversized cutting, final unit size, layout direction, fabric contrast, and batch tracking.", "HST trimming", "6 min", "quiltfit", "half-square triangle trimming", "a triangle-heavy quilt", "oversized cutting, final unit size, and direction", "stretched bias edges, inconsistent units, and lost orientation"],
  ["quilt-border-audition-color", "QuiltFit", "Quilt Border Color Audition Before Buying Extra Yardage", "Audition quilt border color with digital layouts, fabric roles, scale, contrast, finished size, and backing coordination.", "Border audition", "6 min", "quiltfit", "quilt border color audition", "a quilt top needing a frame", "border color, scale, and finished proportion", "borders that dominate, low contrast, and yardage bought too early"],
  ["charity-quilt-batch-planning", "QuiltFit", "Charity Quilt Batch Planning For Repeatable Sizes And Fabric Use", "Plan charity quilt batches with standard sizes, block repeats, fabric inventory, backing, binding, labels, and progress tracking.", "Charity quilts", "7 min", "quiltfit", "charity quilt batch planning", "a group sewing or donation project", "standard sizes, repeat blocks, and fabric inventory", "mixed sizes, missing backing, and hard-to-track progress"],
  ["quilt-retreat-cutting-checklist", "QuiltFit", "Quilt Retreat Cutting Checklist Before Packing Fabric", "Prepare quilt retreat projects with cut lists, fabric roles, thread, backing needs, tools, blocks, and portable progress notes.", "Retreat prep", "7 min", "quiltfit", "quilt retreat cutting checklist", "a sewing retreat or weekend workshop", "precut parts, portable notes, and supply readiness", "forgotten tools, missing background fabric, and projects too complex for the trip"],
  ["applique-quilt-fabric-planning", "QuiltFit", "Applique Quilt Fabric Planning For Shapes, Backgrounds, And Placement", "Plan applique quilts with shape counts, background size, fusible needs, placement maps, fabric contrast, and edge finish.", "Applique planning", "7 min", "quiltfit", "applique quilt fabric planning", "an applique wall quilt or throw", "shape count, placement map, and background size", "lost small pieces, weak contrast, and crowded placement"],
  ["quilt-backing-from-leftovers", "QuiltFit", "Quilt Backing From Leftovers: Piecing A Useful Reverse Side", "Plan quilt backing from leftover fabric with seam placement, overhang, label panels, directional prints, and balanced weight.", "Leftover backing", "6 min", "quiltfit", "quilt backing from leftovers", "a finished top with extra fabrics", "backing overhang, seam placement, and leftover balance", "bulky seams, directional print conflicts, and not enough overhang"],
  ["memory-quilt-photo-map", "QuiltFit", "Memory Quilt Photo Map Before Cutting Sentimental Fabric", "Create a memory quilt photo map with garment photos, fabric notes, block sizes, placement, stabilizer, and family review.", "Memory map", "7 min", "quiltfit", "memory quilt photo map", "a sentimental clothing quilt", "photo records, block sizes, and placement review", "cutting irreplaceable fabric too soon, missing labels, and family changes after cutting"],
  ["wall-mounted-tool-cabinet-cut-list", "CutList", "Wall-Mounted Tool Cabinet Cut List For Small Shop Storage", "Plan a wall-mounted plywood tool cabinet with shallow doors, French cleats, bit drawers, layout zones, and safe hanging weight.", "Tool cabinet", "9 min", "cutlist", "wall-mounted tool cabinet planning", "a compact workshop wall", "door depth, hanging load, internal trays, and tool access", "overloaded cleats, doors too deep to close, and tools that hide behind one another"],
  ["plywood-audio-rack-cut-list", "CutList", "Plywood Audio Rack Cut List For Receivers, Records, And Cable Airflow", "Build a plywood audio rack cut list around shelf spans, component heat, cable access, record storage, and visible grain.", "Audio rack", "9 min", "cutlist", "plywood audio rack planning", "a listening room or media corner", "component height, cable paths, ventilation, and heavy shelf support", "trapped heat, sagging shelves, and backs that block wiring"],
  ["sewing-machine-table-cut-list", "CutList", "Sewing Machine Table Cut List With Insert Opening And Fabric Support", "Plan a sewing table cut list with machine opening, support ledges, side leaves, storage bays, and plywood sheet efficiency.", "Sewing table", "9 min", "cutlist", "sewing machine table planning", "a sewing room work surface", "machine insert size, fabric support, table height, and storage clearance", "wrong insert openings, vibration, and fabric falling off a short support surface"],
  ["garage-recycling-station-cut-list", "CutList", "Garage Recycling Station Cut List For Bins, Labels, And Sorting Bays", "Plan a plywood recycling station with bin openings, pull-out trays, labels, wall cleats, and wipeable garage-ready surfaces.", "Recycling station", "8 min", "cutlist", "garage recycling station planning", "a garage wall or utility corner", "bin size, sorting labels, pull-out clearance, and cleanup access", "bins that cannot be removed, messy labels, and shelves that collect spills"],
  ["modular-cube-storage-cut-list", "CutList", "Modular Cube Storage Cut List For Repeatable Plywood Compartments", "Create a modular cube storage cut list with repeated dividers, shelf grids, backs, base options, and efficient batch cutting.", "Cube storage", "8 min", "cutlist", "modular cube storage planning", "a kids room, closet, or studio wall", "repeatable cube size, divider thickness, backing, and base support", "grid drift, small accumulated errors, and cubes that do not fit bins"],
  ["hidden-litter-box-cabinet-cut-list", "CutList", "Hidden Litter Box Cabinet Cut List With Venting And Cleaning Access", "Plan a hidden litter box plywood cabinet with pet entry, removable tray access, ventilation, storage shelves, and protected edges.", "Litter cabinet", "8 min", "cutlist", "hidden litter box cabinet planning", "a laundry room or hallway pet zone", "pet entry size, tray removal, airflow, and washable interior surfaces", "poor ventilation, tray doors that bind, and raw edges exposed to moisture"],
  ["folding-room-screen-cut-list", "CutList", "Folding Room Screen Cut List For Lightweight Plywood Panels", "Plan a folding room screen with panel sizes, hinge spacing, stability feet, fabric inserts, and plywood parts that stay light.", "Room screen", "8 min", "cutlist", "folding room screen planning", "a studio, guest room, or shared workspace", "panel width, hinge gaps, stability feet, and finished faces", "heavy panels, tipping screens, and hinges installed without clearance"],
  ["plywood-bar-cart-cut-list", "CutList", "Plywood Bar Cart Cut List For Shelves, Rails, Wheels, And Glassware", "Plan a plywood bar cart with bottle shelves, glass rails, caster blocks, handle parts, tray lips, and durable finish notes.", "Bar cart", "8 min", "cutlist", "plywood bar cart planning", "a dining room, patio, or entertaining area", "bottle height, tray lips, wheel support, and glassware clearance", "unstable casters, bottles that tip, and shelves without spill control"],
  ["workshop-sanding-station-cut-list", "CutList", "Workshop Sanding Station Cut List For Dust, Drawers, And Discs", "Build a sanding station cut list with abrasive drawers, dust collection space, tool shelves, cord paths, and plywood cabinet parts.", "Sanding station", "9 min", "cutlist", "workshop sanding station planning", "a small workshop finishing area", "abrasive storage, dust hose space, tool access, and cord routing", "dusty drawers, hoses that kink, and sandpaper mixed beyond use"],
  ["home-gym-storage-cabinet-cut-list", "CutList", "Home Gym Storage Cabinet Cut List For Weights, Mats, And Bands", "Plan a plywood home gym cabinet with heavy lower shelves, mat slots, hooks, door clearance, and safe wall attachment.", "Gym storage", "8 min", "cutlist", "home gym storage cabinet planning", "a basement, garage, or spare-room gym", "weight loads, mat storage, hook positions, and tip resistance", "overloaded shelves, rolling weights, and cabinets that are too light for the load"],
  ["seasonal-decoration-storage-cut-list", "CutList", "Seasonal Decoration Storage Cut List For Totes, Wreaths, And Lights", "Plan plywood storage for holiday totes, wreath boxes, light reels, labels, and deep shelves without wasting sheet goods.", "Seasonal storage", "8 min", "cutlist", "seasonal decoration storage planning", "a garage, attic, or basement storage wall", "tote modules, label visibility, wreath depth, and shelf span", "deep shelves that hide bins, crushed wreaths, and unlabeled seasonal clutter"],
  ["kids-art-desk-cut-list", "CutList", "Kids Art Desk Cut List With Paper Rolls, Supplies, And Rounded Edges", "Plan a plywood kids art desk with paper roll support, crayon trays, washable shelves, stool clearance, and safe edge treatment.", "Kids art desk", "8 min", "cutlist", "kids art desk planning", "a playroom or homeschool corner", "paper roll width, supply trays, child height, and rounded edges", "wobbly worktops, sharp corners, and supplies stored out of reach"],
  ["linen-closet-shelving-cut-list", "CutList", "Linen Closet Shelving Cut List For Towels, Baskets, And Deep Reach", "Plan plywood linen closet shelves with basket spacing, adjustable holes, back cleats, folded towel depth, and sheet layout.", "Linen closet", "8 min", "cutlist", "linen closet shelving planning", "a hallway or bathroom linen closet", "towel stack height, basket depth, adjustable shelves, and wall cleats", "shelves too deep to reach, sagging towel spans, and baskets that do not clear the door"],
  ["aquarium-stand-plywood-cut-list", "CutList", "Aquarium Stand Plywood Cut List For Heavy Loads And Water Exposure", "Plan an aquarium stand cut list with load paths, plywood panels, leveling, sealed edges, access doors, and cautious support notes.", "Aquarium stand", "9 min", "cutlist", "aquarium stand plywood planning", "a living room or hobby aquarium setup", "load transfer, leveling, sealed edges, and equipment access", "unsafe load assumptions, water-swollen edges, and doors that block filters"],
  ["closet-valet-rod-shelf-cut-list", "CutList", "Closet Valet Rod And Shelf Cut List For Outfit Planning Zones", "Plan a closet valet area with plywood shelves, pull-out rod support, accessory trays, lighting space, and closet-depth checks.", "Valet closet", "8 min", "cutlist", "closet valet rod shelf planning", "a walk-in closet or wardrobe wall", "pull-out rod support, accessory trays, shelf height, and door clearance", "rods without backing, cramped accessory trays, and shelves that block hanging clothes"],
  ["split-level-stair-measurement-planning", "Stairs", "Split-Level Stair Measurement Planning For Two Short Runs", "Measure split-level stairs with two rises, intermediate landing height, finished floors, rail returns, and headroom checks.", "Split-level stairs", "9 min", "stairs", "split-level stair measurement planning", "a split-entry or mid-century remodel", "two short runs, landing height, finish changes, and rail continuity", "uneven transitions, landing assumptions, and headroom checked only after framing"],
  ["stair-baluster-spacing-layout", "Stairs", "Stair Baluster Spacing Layout Before Drilling Rails Or Treads", "Plan stair baluster spacing with guard requirements, tread positions, rake angle, landing posts, and visual rhythm.", "Baluster layout", "8 min", "stairs", "stair baluster spacing layout", "an interior stair or guard upgrade", "opening limits, tread rhythm, post locations, and rake rail angle", "uneven spacing, missed code limits, and holes drilled before the layout is proven"],
  ["concrete-step-overlay-measurements", "Stairs", "Concrete Step Overlay Measurements For Tile, Wood, Or Stone Treads", "Measure concrete step overlays with riser consistency, tread build-up, nosing, drainage, bonding layers, and final height.", "Step overlay", "8 min", "stairs", "concrete step overlay measurement", "an existing concrete entry stair", "overlay thickness, final riser height, drainage, and nosing detail", "first risers that change height, trapped water, and finish layers ignored in the plan"],
  ["exterior-stair-handrail-layout", "Stairs", "Exterior Stair Handrail Layout For Porches, Decks, And Garden Steps", "Plan exterior handrails with post locations, slope, returns, grip height, weather exposure, and local-code verification.", "Exterior rail", "8 min", "stairs", "exterior stair handrail layout", "a porch, deck, or garden stair", "post attachment, rail height, return details, and weather-ready hardware", "rails mounted into weak structure, awkward returns, and hardware that corrodes outdoors"],
  ["stair-run-calculator-remodel", "Stairs", "Stair Run Calculator Workflow For Remodels With Tight Floor Space", "Use a stair run planning workflow to test total run, tread depth, landing options, headroom, and finished-floor changes.", "Stair run", "9 min", "stairs", "stair run calculator workflow", "a remodel with limited horizontal space", "available run, tread depth, landing alternatives, and comfort", "stairs made too steep, headroom traded away, and landings squeezed into unsafe corners"],
  ["mudroom-tile-layout-durable-entry", "Tile", "Mudroom Tile Layout For Durable Entry Floors And Boot Zones", "Plan mudroom tile with door sightlines, boot trays, thresholds, grout width, durable edges, and realistic waste.", "Mudroom tile", "8 min", "tile", "mudroom tile layout planning", "a high-traffic entry floor", "door sightlines, boot zones, threshold height, and edge durability", "slippery transitions, tiny doorway cuts, and grout lines that fight the room shape"],
  ["kitchen-backsplash-outlet-layout", "Tile", "Kitchen Backsplash Outlet Layout Before Cutting Tile", "Plan backsplash tile around outlets, switches, under-cabinet lights, trim pieces, focal lines, and cover plate clearance.", "Outlet layout", "8 min", "tile", "kitchen backsplash outlet planning", "a kitchen backsplash with several electrical boxes", "box positions, cover plate size, focal line, and trim termination", "fragile U-cuts, cover plates that do not hide cuts, and patterns broken at eye level"],
  ["shower-floor-mosaic-drain-layout", "Tile", "Shower Floor Mosaic Drain Layout For Slope And Clean Sheet Lines", "Plan shower floor mosaic around drain position, slope, sheet seams, perimeter cuts, waterproofing, and extra waste.", "Drain layout", "8 min", "tile", "shower floor mosaic drain planning", "a tiled shower floor", "drain alignment, slope breaks, sheet seams, and perimeter cuts", "visible sheet lines, poor slope, and tiny mosaics around the drain"],
  ["tile-cut-waste-budget-planning", "Tile", "Tile Cut Waste Budget Planning Before Ordering Material", "Estimate tile cut waste with room shape, pattern type, breakage, attic stock, trim pieces, and installation sequence.", "Waste budget", "8 min", "tile", "tile cut waste budget planning", "a remodel with multiple tiled surfaces", "pattern waste, breakage allowance, trim pieces, and attic stock", "underordering discontinued tile, overbuying without a plan, and ignoring pattern-specific cuts"],
  ["tile-layout-photo-documentation", "Tile", "Tile Layout Photo Documentation For Better Remodel Decisions", "Document tile layouts with photos, measurements, dry-fit images, batch labels, grout choices, and before-cut notes.", "Tile photos", "7 min", "tile", "tile layout photo documentation", "a DIY or contractor tile planning workflow", "photo records, dry layout notes, batch labels, and measurement checks", "forgetting dry-fit decisions, mixing tile batches, and losing the reason a layout shifted"],
  ["quilt-pattern-repeat-planning", "QuiltFit", "Quilt Pattern Repeat Planning For Balanced Fabric Rhythm", "Plan quilt pattern repeats with block placement, fabric scale, color rhythm, directional prints, and layout review before cutting.", "Pattern repeat", "8 min", "quiltfit", "quilt pattern repeat planning", "a quilt with repeating blocks or motifs", "repeat rhythm, fabric scale, directional prints, and block placement", "accidental clusters, rotated directional fabrics, and repeats that drift across rows"],
  ["quilt-backing-wideback-vs-pieced", "QuiltFit", "Quilt Backing: Wideback vs Pieced Yardage Planning", "Compare wideback and pieced quilt backing with seam placement, overhang, cost, fabric direction, labels, and quilting method.", "Backing choice", "8 min", "quiltfit", "wideback versus pieced quilt backing", "a quilt ready for backing decisions", "backing width, seam placement, overhang, and quilting method", "not enough overhang, seams in awkward places, and directional fabric bought without a plan"],
  ["quilt-binding-corner-miter-planning", "QuiltFit", "Quilt Binding Corner And Miter Planning For Cleaner Finishes", "Plan quilt binding corners with strip width, seam placement, joining angle, miter folds, labels, and extra length.", "Binding corners", "7 min", "quiltfit", "quilt binding corner planning", "a quilt finishing workflow", "strip width, corner folds, seam joins, and extra length", "bulky corners, joins landing at corners, and binding that runs short"],
  ["quilt-fabric-prewash-planning", "QuiltFit", "Quilt Fabric Prewash Planning Before Cutting Yardage", "Plan prewashing decisions by fabric type, color risk, shrinkage, starch, pressing, storage, and project timing.", "Prewash planning", "7 min", "quiltfit", "quilt fabric prewash planning", "a fabric preparation workflow before cutting", "color risk, shrinkage, pressing, and storage", "mixed shrinkage, color bleed, and fabric cut before preparation choices are made"],
  ["quilt-project-budget-planning", "QuiltFit", "Quilt Project Budget Planning For Fabric, Batting, Backing, And Time", "Plan a quilt project budget with fabric roles, backing, batting, thread, longarm costs, tools, and realistic time.", "Quilt budget", "8 min", "quiltfit", "quilt project budget planning", "a gift, bed quilt, or long-term quilt project", "fabric roles, finishing costs, batting, thread, and schedule", "underestimated backing, forgotten quilting costs, and projects started without finish materials"]
];

function focusedSeoDeepDive(item) {
  const sourceSets = {
    CutList: [
      ["US EPA: Sustainable Management of Construction and Demolition Materials", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "EPA's source-reduction framing supports planning material use before scraps are created."],
      ["AP: home repair and remodeling cost trends", "https://apnews.com/article/79211b2a68477edb0f9129dc8ffd3821", "Remodeling cost coverage gives context for why sheet mistakes, rework, and extra material matter."],
      ["WoodCutTool plywood cut calculator", "/plywood-cut-calculator/", "Internal calculator for checking sheet count, kerf, stock size, and layout feasibility."]
    ],
    Stairs: [
      ["WoodCutTool stair stringer calculator", "/stair-stringer-calculator/", "Internal stair tool for rise, run, tread count, and stringer planning checks."],
      ["WoodCutTool stringer guide", "/stringer/", "Internal reference page for stair-stringer workflow and measurement discipline."],
      ["ICC Digital Codes", "https://codes.iccsafe.org/", "Model-code access point; final stair requirements still depend on adopted local code and amendments."]
    ],
    Tile: [
      ["AP: home repair and remodeling cost trends", "https://apnews.com/article/79211b2a68477edb0f9129dc8ffd3821", "Repair and remodeling cost reporting provides market context for tile, bath, and flooring rework."],
      ["WoodCutTool tile calculator", "/tile-calculator/", "Internal calculator for tile quantity, room area, pattern waste, and material estimates."],
      ["US EPA: C&D material management", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "Source reduction and planning are relevant when tile cuts, breakage, and demolition waste are avoidable."]
    ],
    QuiltFit: [
      ["WoodCutTool QuiltFit app page", "/apps/quiltfit/", "Internal app page for digital quilt layout, project planning, fabric decisions, and saved records."],
      ["WoodCutTool QuiltFit guide", "/quiltfit/", "Internal guide for quilt planning workflows, fabric roles, and project structure."],
      ["WoodCutTool blog: fabric yardage estimates", "/blog/fabric-yardage-estimates-with-block-layouts/", "Related article on translating block layouts into more reliable fabric estimates."]
    ]
  };

  return {
    figureTitle: `${item.kicker} planning model`,
    figureCaption: `A strong ${item.focus} workflow turns the idea into named decisions, measured constraints, and a saved plan before material is cut or installed.`,
    figureStats: [["1 plan", "Saved decision record"], ["4 checks", "Fit, material, sequence, waste"], ["0 guesses", "Critical dimensions named"]],
    comparisonTitle: `${item.kicker} planning layers`,
    comparisonColumns: ["Layer", "What it controls", "Risk reduced", "Output"],
    comparisonRows: [
      ["Use case", item.setting, "Wrong project assumptions", "Clear project goal"],
      ["Dimensions", item.decision, "Parts that do not fit", "Measured inputs"],
      ["Constraints", item.risks, "Late rework", "Review checklist"],
      ["Final record", "Exported or saved plan", "Memory-based cutting", "Repeatable workflow"]
    ],
    faqs: [
      [`Why plan ${item.focus} before buying material?`, `Because ${item.risks} are easier to fix while the project is still a plan. Once material is bought or cut, every small assumption becomes more expensive.`],
      ["Should the lowest-waste layout always win?", "No. A plan also has to be safe to cut, clear to assemble, and appropriate for the visible finish. Waste matters, but it is only one decision metric."]
    ],
    sources: sourceSets[item.category] || []
  };
}

function createFocusedSeoArticles() {
  const templates = {
    CutList: {
      sections: (item) => [
        [`Start With The Real Use Case`, `${item.title} should begin with the way the project will actually be used. For ${item.setting}, the useful cut list is not only a list of rectangles; it is a record of clearances, load paths, hardware needs, and the order a person can follow at the saw. Defining ${item.decision} before layout keeps the plywood plan connected to the finished build.`],
        [`Turn The Design Into Named Parts`, `Break ${item.focus} into named panels, shelves, backs, dividers, cleats, doors, fillers, and visible faces. Named parts make the layout easier to review because each rectangle still carries a job. When a part is hidden, visible, structural, or adjustable, label it that way so material choice and grain rules do not disappear inside the optimizer.`],
        [`Review Sheet Yield Against Shop Reality`, `A low-waste sheet layout still has to be cut safely. Review repeated rips, long panels, narrow strips, and offcuts before accepting the plan. If ${item.risks} are likely, adjust the design while it is still digital instead of forcing the fix during assembly.`],
        [`Finish With A Cut-Ready Record`, `Export or save the final plan only after checking quantities, kerf, rotation permission, and installation notes. The goal is a cut-ready record that answers what to cut, where it fits, and which details need attention after the plywood leaves the sheet.`]
      ],
      checklist: (item) => ["Measure the space and real items before optimizing.", "Name every panel by job, not just by size.", "Separate visible, hidden, structural, and filler parts.", "Review cut order for safe handling and repeated setups.", `Check ${item.risks} before buying material.`]
    },
    Stairs: {
      sections: (item) => [
        [`Measure Finished Conditions First`, `${item.title} starts with finished-surface measurements. For ${item.setting}, rough framing can mislead the layout if flooring, decking, trim, or landing material will change the final height. Record those finish layers before deciding the stair geometry.`],
        [`Connect The Math To The Walking Path`, `Stair planning is not only division. ${item.focus} has to support a consistent walking rhythm, usable footing, and enough space at the top and bottom. Review ${item.decision} together so one improvement does not create a new problem elsewhere in the run.`],
        [`Flag Site Constraints Before Cutting`, `The common failure points are ${item.risks}. Mark walls, ceilings, posts, doors, rails, landings, and structural attachment points before any stringer or finish part is committed. Field constraints are easier to solve while the layout is still adjustable.`],
        [`Verify Requirements Locally`, `Use calculators and guides as planning tools, then verify local code and inspection expectations for the actual project. Stairs affect safety, so final dimensions, rails, guards, and landings should be checked against the rules that apply where the stair is built.`]
      ],
      checklist: (item) => ["Measure to finished walking surfaces.", "Record finish thickness before calculations.", "Check headroom, landing, and traffic path together.", "Verify rail, guard, and nosing details locally.", `Resolve ${item.risks} before cutting.`]
    },
    Tile: {
      sections: (item) => [
        [`Choose The Visible Reference Line`, `${item.title} should start from the view people notice first. In ${item.setting}, the best layout may be centered on a doorway, fixture, island, wall, or feature rather than on the room's raw dimensions. Pick that reference before calculating cuts.`],
        [`Map Obstacles And Assembly Layers`, `Tile layout depends on more than tile size. Underlayment, membranes, trim profiles, fixtures, drains, heat systems, thresholds, and adjacent floors all affect the finished plan. For ${item.focus}, record ${item.decision} before ordering material or mixing thinset.`],
        [`Estimate Waste From Real Cuts`, `Waste should follow the pattern and room shape. Straight lay, diagonal, herringbone, niches, flanges, curbs, and thresholds all create different cut patterns. If ${item.risks} are likely, add waste and dry-layout time instead of relying on a flat percentage.`],
        [`Finish Edges Before The Field Is Locked`, `Open edges, corners, transitions, and trims should be chosen while the grid can still move. A neat field tile layout can still look unfinished if the doorway, curb, base, or edge profile is solved too late.`]
      ],
      checklist: (item) => ["Pick the main sightline or focal point first.", "Measure fixtures, thresholds, drains, and trim.", "Dry-layout risky cuts before installation.", "Set waste by pattern and cut complexity.", `Plan around ${item.risks}.`]
    },
    QuiltFit: {
      sections: (item) => [
        [`Define The Finished Purpose`, `${item.title} works best when the finished purpose is clear. For ${item.setting}, decide the target size, use, deadline, and visual priority before fabric is cut. That keeps ${item.focus} from becoming disconnected yardage math.`],
        [`Assign Fabric Roles`, `Fabric planning becomes easier when each fabric has a job: background, feature, accent, border, backing, binding, label, or scrap support. For this project, ${item.decision} should be visible in the plan so the shopping list and cutting list agree.`],
        [`Check The Cutting Assumptions`, `Finished size, cut size, seam allowance, directional prints, fabric scale, and leftovers all affect the final layout. If ${item.risks} are likely, test the block or row plan digitally before cutting the fabric that is hardest to replace.`],
        [`Save The Project Logic`, `A saved QuiltFit plan is useful because it preserves the decisions behind the quilt: sizes, roles, quantities, progress, and finish notes. That record makes it easier to pause, shop, restart, or repeat the project later.`]
      ],
      checklist: (item) => ["Define finished size and purpose first.", "Assign fabric roles before cutting.", "Track finished size and cut size separately.", "Review directional prints, leftovers, and backing needs.", `Watch for ${item.risks}.`]
    }
  };

  return focusedSeoArticleDefinitions.map(([slug, category, title, description, kicker, readTime, accent, focus, setting, decision, risks]) => {
    const item = { slug, category, title, description, kicker, readTime, accent, focus, setting, decision, risks };
    const template = templates[category];
    return {
      ...item,
      sections: template.sections(item),
      checklist: template.checklist(item),
      deepDive: focusedSeoDeepDive(item)
    };
  });
}

function appStoreAppBySlug(slug) {
  const app = appStoreApps.find((candidate) => candidate.slug === slug);
  if (!app) {
    throw new Error(`Missing app-store data for ${slug}`);
  }
  return app;
}

function appArticleImage(config) {
  const app = appStoreAppBySlug(config.appSlug);
  return {
    src: app.artworkUrl512,
    alt: `${app.name} app icon`,
    label: app.name
  };
}

function createGeneratedAppBlogArticles() {
  return appBlogDefinitions.flatMap((config) => {
    const app = appStoreAppBySlug(config.appSlug);
    return config.posts.map(([slug, title, description, kicker, keyword, bars], index) => {
      const action = index === 0 ? "set up the core workflow" : index === 1 ? "review the repeatable process" : "protect the final records";
      const output = index === 0 ? "daily use" : index === 1 ? "repeatable review" : "private export";
      return {
        slug,
        category: config.category,
        title,
        description,
        kicker,
        readTime: index === 0 ? "8 min" : "7 min",
        accent: config.accent,
        image: appArticleImage(config),
        sections: [
          [`Why ${keyword} Needs A Focused Workflow`, `${app.name} is built for people who need ${keyword} without turning a simple job into a spreadsheet, cloud dashboard, or account setup. The useful habit is to capture the right input, review it while it is still fresh, and keep the result easy to find later.`],
          [`Start With The Smallest Reliable Input`, `The best ${keyword} workflow begins with the smallest piece of information that can drive action: a file, scan, photo, note, item, amount, option, routine, or record. Add enough detail to make the next step clear, but avoid turning quick capture into busywork.`],
          [`Use ${app.name} As A Review Point`, `Treat the app as the place to ${action}. Review names, dates, quantities, settings, labels, exports, or notes before you share or act. A short review step prevents most avoidable mistakes because the user can still correct the record before it leaves the device.`],
          [`Keep The ${output} Private Until You Choose To Share`, `Many everyday workflows contain personal or business details. A no-login, on-device workflow keeps the default boundary simple: create and review locally, then export, print, share, or save only when the result is ready.`]
        ],
        checklist: [
          `Choose the ${keyword} workflow before adding data.`,
          "Capture only the fields that help the next decision.",
          "Review the result before export, sharing, printing, or deletion.",
          "Use labels, history, or categories so records stay searchable.",
          "Keep sensitive content on device unless sharing is intentional."
        ],
        chart: {
          title: `${kicker} workflow value map`,
          caption: `A ${keyword} workflow becomes more valuable when capture, review, export, and privacy are handled together.`,
          unit: "",
          bars: bars.map((label, barIndex) => [label, [5, 4, 4, 3, 5][barIndex] || 3])
        },
        deepDive: {
          figureTitle: `${app.name} workflow model`,
          figureCaption: `A practical ${keyword} workflow moves from capture to review to action, while keeping private data local until the user chooses otherwise.`,
          figureStats: [["No login", "Fast start"], ["On device", "Private processing"], ["Export", "User-controlled output"]],
          comparisonTitle: `${kicker} workflow comparison`,
          comparisonColumns: ["Workflow", "Best for", "Weak spot", "Better habit"],
          comparisonRows: [
            ["Memory or screenshots", "Very fast capture", "Hard to search or audit", "Turn important items into records"],
            ["Spreadsheet or notes", "Flexible manual tracking", "More setup and formatting", "Use only for final summaries"],
            [app.name, `Focused ${keyword}`, "Needs a simple review habit", "Capture, review, then export"],
            ["Cloud dashboard", "Team collaboration", "Account and upload dependency", "Use only when sharing is required"]
          ]
        }
      };
    });
  });
}

articles.push(...createGeneratedAppBlogArticles(), ...seoExpansionArticles, ...createFocusedSeoArticles());

const longResearchArticleDefinitions = [
  {
    slug: "sheet-yield-research-benchmark",
    category: "CutList",
    title: "Sheet Yield Research Benchmark: How To Measure Plywood Waste Before Cutting",
    description: "A research-style benchmark for measuring plywood sheet yield, waste cost, kerf loss, reusable offcuts, and layout quality before buying material.",
    kicker: "Yield research",
    readTime: "12 min",
    accent: "cutlist",
    subject: "plywood sheet yield",
    context: "cabinet boxes, closets, garage storage, and built-in plywood projects",
    question: "How should a builder measure whether a plywood layout is actually efficient before a sheet is purchased or cut?",
    thesis: "The useful benchmark is not a single waste percentage. It is a decision model that compares sheet count, kerf loss, offcut quality, material grade, and whether the cut sequence can be followed without creating fragile strips too early.",
    evidence: "A 4 x 8 sheet gives a nominal area baseline, but real yield depends on rectangular fit, blade kerf, face orientation, trim cuts, defects, and the storage value of leftovers. The benchmark should therefore record area and shape together.",
    method: "Run the same part list through a manual sketch, a spreadsheet area estimate, and a visual optimizer. Keep sheet size, kerf, grain rules, and minimum save-worthy offcut size identical across methods, then compare the result by sheets purchased and usable offcuts.",
    caveat: "A lower waste percentage can still be the wrong decision when it creates unsafe narrow rips, awkward handling, or offcuts that nobody will label and reuse. Treat the benchmark as a shop review tool, not a contest for the lowest number.",
    action: "Use CutList to save each scenario, compare sheet count and waste side by side, export the final layout, and keep the chosen plan with the project record.",
    appHref: "/apps/cutlist/",
    appName: "CutList",
    metrics: [["Sheet count", 5], ["Kerf loss", 3], ["Offcut value", 4], ["Cut review", 5]],
    comparisonRows: [
      ["Area estimate", "Fast material range", "Misses physical fit", "Use only for first-pass budgeting"],
      ["Manual sketch", "Simple one-sheet projects", "Hard to revise consistently", "Compare against an optimized version"],
      ["Optimizer", "Repeated parts and material groups", "Still needs human review", "Use for purchase and shop planning"],
      ["Post-cut audit", "Learning from real scraps", "Happens after money is spent", "Record actual leftovers for the next job"]
    ],
    sources: [
      ["US EPA: C&D material management", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "Source reduction framing supports planning material use before waste is created."],
      ["APA - The Engineered Wood Association", "https://www.apawood.org/plywood", "Plywood reference for panel material behavior, grades, and construction use."],
      ["CutList app detail", "/apps/cutlist/", "WoodCutTool app page for saved plywood layouts, kerf-aware planning, and PDF export."]
    ]
  },
  {
    slug: "cabinet-shop-waste-audit-research",
    category: "CutList",
    title: "Cabinet Shop Waste Audit: A Research Method For Sheet Goods And Rework",
    description: "A cabinet-shop audit framework for tracking sheet-goods waste, duplicate parts, rework, offcuts, and estimate-to-cut variance across real projects.",
    kicker: "Shop audit",
    readTime: "13 min",
    accent: "cutlist",
    subject: "cabinet shop waste",
    context: "small cabinet shops, built-in installers, remodel crews, and solo makers who repeat plywood boxes",
    question: "Where does sheet-goods waste enter a cabinet workflow before the saw ever touches the first panel?",
    thesis: "Most cabinet waste is created upstream: unclear scope, duplicated quantities, mixed material groups, late hardware changes, and layouts accepted without review. A waste audit should measure the workflow, not only the scrap pile.",
    evidence: "The most expensive waste events are not always visible as trash. They include a finished end cut from the wrong grade, a drawer bank rebuilt after slide clearance changed, or an extra sheet bought because backs and stretchers were added late.",
    method: "For each job, record the estimate sheet count, optimized sheet count, purchased sheet count, re-cut parts, reusable offcuts, and actual leftovers. Tag the reason for each variance: measurement change, design change, hardware conflict, grain rule, defect, or operator error.",
    caveat: "A tiny sample can mislead. One unusual job with many finished ends may look inefficient but be completely reasonable. Compare jobs by project type and material group instead of flattening every cabinet job into one average.",
    action: "Build a repeatable CutList project template for base cabinets, wall cabinets, finished ends, drawer parts, backs, and fillers so the audit starts from the same structure each time.",
    appHref: "/apps/cutlist/",
    appName: "CutList",
    metrics: [["Estimate gap", 4], ["Re-cut count", 5], ["Offcut reuse", 3], ["Job notes", 4]],
    comparisonRows: [
      ["Scrap-bin audit", "Fast visual check", "Misses upstream causes", "Use as a rough signal only"],
      ["Sheet-count audit", "Purchase accuracy", "Can hide rework", "Pair with re-cut counts"],
      ["Part-level audit", "Finding duplicate and missing parts", "More data entry", "Best for repeated cabinet jobs"],
      ["Template audit", "Comparing similar jobs", "Needs naming discipline", "Best for ongoing improvement"]
    ],
    sources: [
      ["US EPA: Sustainable Management of C&D Materials", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "Source reduction and planning are relevant to reducing avoidable material waste."],
      ["OSHA: Woodworking eTool", "https://www.osha.gov/etools/woodworking", "Safety guidance supports reviewing cut order and material handling, not only yield."],
      ["Cabinet cut list mistakes", "/blog/cabinet-cut-list-mistakes/", "Internal guide on recurring cut-list errors that create rework."]
    ]
  },
  {
    slug: "offcut-inventory-roi-research",
    category: "CutList",
    title: "Offcut Inventory ROI: When Saved Plywood Scraps Actually Pay Back",
    description: "A research framework for deciding which plywood offcuts to save, label, reuse, or discard so scrap storage becomes an asset instead of clutter.",
    kicker: "Offcut ROI",
    readTime: "11 min",
    accent: "cutlist",
    subject: "offcut inventory return",
    context: "small shops that save plywood, MDF, melamine, and finished-panel leftovers",
    question: "When does saving plywood offcuts reduce future purchases, and when does it simply turn the shop into a storage problem?",
    thesis: "An offcut has value only when it is large enough, identifiable enough, and reachable enough to replace a future purchase. Offcut ROI is therefore a storage and retrieval problem as much as a cutting problem.",
    evidence: "Many shops keep scraps emotionally but buy new material anyway because the leftover pile is hard to search. Material, thickness, finish side, grain direction, size, and date matter more than the fact that the piece once looked useful.",
    method: "Set a minimum save size by material type, label every saved piece with width, length, thickness, and material, and record how often saved pieces replace new purchases. Review the pile monthly and discard pieces below the threshold.",
    caveat: "Offcut value is project-specific. A narrow prefinished strip may be useful for a filler but useless for shelves. A large rough plywood rectangle may be valuable for shop fixtures but wrong for a visible cabinet side.",
    action: "Use the optimizer to preview offcut shape before cutting and keep only leftovers that fit the shop's minimum size and labeling standard.",
    appHref: "/apps/cutlist/",
    appName: "CutList",
    metrics: [["Label quality", 5], ["Search time", 2], ["Reuse rate", 4], ["Storage cost", 3]],
    comparisonRows: [
      ["Save everything", "Feeling prepared", "Creates clutter", "Only useful with strict sorting"],
      ["Save by area", "Fast decisions", "Misses shape and material", "Add thickness and finish notes"],
      ["Save by threshold", "Predictable storage", "May discard rare useful pieces", "Best default for small shops"],
      ["Save by project need", "Highest relevance", "Requires planning ahead", "Best for scheduled batches"]
    ],
    sources: [
      ["US EPA: C&D material management", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "Reuse and source reduction concepts support deliberate offcut management."],
      ["Plywood offcut management system", "/blog/plywood-offcut-management-system/", "Internal guide on labeling, storing, and reusing plywood offcuts."],
      ["Wood waste calculator", "/wood-waste-calculator/", "Internal calculator for estimating waste area and material cost."]
    ]
  },
  {
    slug: "kerf-allowance-error-research",
    category: "CutList",
    title: "Kerf Allowance Error Study: Why Cut Lists Drift From Real Sheets",
    description: "A research-style study of how blade kerf, trim cuts, repeated cuts, and reference-line mistakes make accurate cut lists drift from real plywood sheets.",
    kicker: "Kerf study",
    readTime: "12 min",
    accent: "cutlist",
    subject: "kerf allowance error",
    context: "plywood layouts, board cut lists, table saw setups, track saw workflows, and repeated cabinet parts",
    question: "How large does kerf error become when a cut list ignores the material removed by the blade?",
    thesis: "Kerf is small per cut but structural across a layout. The error grows with cut count, repeated parts, trim allowances, and whether the operator measures from the wrong side of the blade.",
    evidence: "A layout that looks possible when rectangles touch edge to edge can fail after only a few saw lines. The problem is not the arithmetic of part sizes; it is the missing space consumed by every blade pass and every cleanup cut.",
    method: "Compare three plans for the same project: no kerf, nominal kerf, and measured blade kerf. Count total cut lines, trim cuts, and repeated rips. Then compare whether the last part in each row still fits with a realistic safety margin.",
    caveat: "Kerf is not the only spacing variable. Track saw blade choice, material tearout, scoring cuts, factory-edge trimming, and human measurement habits also change final fit. Use measured kerf as a baseline, then leave room for the shop's real process.",
    action: "Enter actual blade kerf into CutList before optimizing, then review narrow strips and row endings where accumulated kerf usually appears.",
    appHref: "/apps/cutlist/",
    appName: "CutList",
    metrics: [["Cut count", 5], ["Kerf width", 4], ["Trim cuts", 3], ["Fit margin", 5]],
    comparisonRows: [
      ["No kerf", "Fast concept sketch", "Overstates fit", "Never use for final purchase"],
      ["Nominal kerf", "Common blade estimate", "May miss real blade setup", "Good early baseline"],
      ["Measured kerf", "Final shop planning", "Needs a quick test cut", "Best for tight layouts"],
      ["Measured plus margin", "High-value materials", "May buy a little more", "Best for expensive jobs"]
    ],
    sources: [
      ["OSHA: Table saw safety", "https://www.osha.gov/etools/woodworking/table-saws", "Table saw guidance reinforces the need for safe handling and realistic cut planning."],
      ["Saw kerf waste by cut count", "/blog/saw-kerf-waste-by-cut-count/", "Internal guide explaining how repeated cuts accumulate material loss."],
      ["Cut list calculator", "/cut-list-calculator/", "Internal calculator for board-stock cut lists with kerf-aware planning."]
    ]
  },
  {
    slug: "stair-remodel-measurement-risk-research",
    category: "Stairs",
    title: "Stair Remodel Measurement Risk: A Research Checklist Before Stringer Layout",
    description: "A stair remodel research checklist for total rise, finish layers, headroom, landing geometry, tread depth, and stringer layout risk before cutting.",
    kicker: "Stair risk",
    readTime: "12 min",
    accent: "stairs",
    subject: "stair remodel measurement risk",
    context: "basement stairs, deck stairs, attic conversions, porch steps, and replacement stringer projects",
    question: "Which measurements create the highest rework risk before a stair stringer is laid out?",
    thesis: "Stair risk is concentrated in reference points: total rise, finished floor thickness, landing height, available run, headroom, and where the top and bottom cuts actually bear. A correct formula cannot rescue a wrong reference line.",
    evidence: "Every riser repeats the original total-rise assumption. A small finish-layer mistake can create an uneven first or last step, while a headroom or landing oversight may make a technically calculated stair impossible to use safely.",
    method: "Measure finished-floor to finished-floor height, available run, landing size, ceiling clearance along the walking line, tread thickness, and attachment conditions. Recheck the same numbers before cutting the first stringer and before duplicating it.",
    caveat: "Local rules vary, and a calculator is not a permit review. Treat code checks as planning aids and verify final dimensions with local requirements, especially when structure, guards, handrails, or public access are involved.",
    action: "Use the Stringer calculator workflow to compare riser counts, tread run, pitch, and layout marks before committing material.",
    appHref: "/apps/stringer/",
    appName: "Stringer",
    metrics: [["Total rise", 5], ["Headroom", 5], ["Landing fit", 4], ["Finish layers", 4]],
    comparisonRows: [
      ["Rough opening only", "Early feasibility", "Misses finish layers", "Use before design, not before cutting"],
      ["Finished-surface measurement", "Stringer layout", "Needs site access", "Best for final geometry"],
      ["Template stringer", "Batch duplication", "Only as good as first layout", "Verify before copying"],
      ["Post-install correction", "Small trim fixes", "Cannot fix major geometry", "Avoid through measurement"]
    ],
    sources: [
      ["OSHA: Stairways and Ladders", "https://www.osha.gov/stairways-ladders", "Official stair safety context for dimensions and safe access planning."],
      ["Stair stringer calculator", "/stair-stringer-calculator/", "Internal calculator for rise, run, riser count, and stringer layout checks."],
      ["Stringer app detail", "/apps/stringer/", "WoodCutTool app page for code-checked riser options and printable stringer cut sheets."]
    ]
  },
  {
    slug: "tile-layout-waste-pattern-research",
    category: "Tile",
    title: "Tile Layout Waste By Pattern: Research Notes For Floors And Walls",
    description: "Research notes on how straight lay, diagonal, herringbone, large-format, mosaic, and wet-area tile patterns change waste allowance and cut risk.",
    kicker: "Tile waste",
    readTime: "12 min",
    accent: "tile",
    subject: "tile layout waste by pattern",
    context: "bathrooms, kitchens, entryways, shower niches, fireplace surrounds, and large floor layouts",
    question: "Why do two rooms with the same square footage need different tile waste allowances?",
    thesis: "Tile waste is driven by pattern geometry, perimeter length, focal alignment, tile size, breakage risk, and whether cut pieces can be reused elsewhere in the same layout.",
    evidence: "Straight lay usually creates predictable edge cuts. Diagonal and herringbone patterns create more angled cuts and more unusable triangles. Large-format tile concentrates risk because one broken or miscut piece represents a larger unit of cost.",
    method: "Estimate room area, then add a pattern factor based on diagonal cuts, perimeter complexity, tile size, repeat module, and wet-area details. Dry-lay the focal area and review edge cuts before ordering the final box count.",
    caveat: "A waste percentage is a planning number, not a guarantee. Out-of-square walls, substrate repairs, lot variation, broken tiles, and layout changes can all move the final order quantity.",
    action: "Use the tile calculator as a baseline, then adjust waste by pattern and room complexity before buying.",
    appHref: "/tile-calculator/",
    appName: "Tile Calculator",
    metrics: [["Pattern cuts", 5], ["Perimeter", 4], ["Tile size", 4], ["Reuse cuts", 3]],
    comparisonRows: [
      ["Straight lay", "Simple rooms and walls", "Still needs edge planning", "Lowest complexity"],
      ["Diagonal", "Visual movement", "More angled waste", "Add more allowance"],
      ["Herringbone", "Feature areas", "High cut density", "Dry-lay first"],
      ["Large format", "Modern surfaces", "High breakage cost", "Check flatness and handling"]
    ],
    sources: [
      ["US EPA: C&D material management", "https://www.epa.gov/smm/sustainable-management-construction-and-demolition-materials", "Waste reduction framing applies to tile ordering, cutting, and demolition avoidance."],
      ["Tile material calculator", "/tile-calculator/", "Internal calculator for tile count, box count, waste allowance, and cost planning."],
      ["Tile waste estimation by pattern", "/blog/tile-waste-estimation-by-pattern/", "Internal guide on pattern-specific tile waste planning."]
    ]
  },
  {
    slug: "quilt-yardage-variance-research",
    category: "QuiltFit",
    title: "Quilt Yardage Variance Research: Why Fabric Estimates Drift",
    description: "A research-style guide to quilt yardage variance across block count, seam allowance, fabric roles, directional prints, backing, binding, and cutting waste.",
    kicker: "Yardage variance",
    readTime: "12 min",
    accent: "quiltfit",
    subject: "quilt yardage variance",
    context: "baby quilts, throws, bed quilts, memory quilts, guild projects, and fabric-shop buying decisions",
    question: "Why do quilt fabric estimates drift even when the finished quilt size is correct?",
    thesis: "Yardage variance comes from the path between finished design and cut fabric: block count, seam allowance, fabric role, directional print limits, repeated units, backing overhang, binding width, and the maker's safety margin.",
    evidence: "A finished-size estimate can hide fabric-role shortages. A quilt may have enough total fabric but not enough background, sashing, border, or backing fabric because each role has different cutting rules and waste behavior.",
    method: "Map the quilt by block, row, and fabric role before shopping. Convert finished patch sizes to cut sizes, group repeated shapes, apply role-specific rounding, and separate top yardage from backing, batting, and binding decisions.",
    caveat: "Quilt planning cannot remove creative changes. Makers often swap fabrics, add borders, change block size, or use stash substitutions. The plan should preserve the assumptions so the effect of each change is visible.",
    action: "Use QuiltFit to keep design, fabric roles, yardage, shopping list, cut list, and project progress in the same planning record.",
    appHref: "/apps/quiltfit/",
    appName: "QuiltFit",
    metrics: [["Block count", 5], ["Fabric roles", 5], ["Direction", 3], ["Backing", 4]],
    comparisonRows: [
      ["Finished-size estimate", "Very early concept", "Hides fabric roles", "Use only for rough planning"],
      ["Block-level estimate", "Patchwork tops", "Needs pattern structure", "Best for top fabric"],
      ["Role-based estimate", "Shopping lists", "Requires naming discipline", "Best for reducing shortages"],
      ["Full project plan", "Start-to-finish workflow", "Needs updates as design changes", "Best for real quilts"]
    ],
    sources: [
      ["QuiltFit app detail", "/apps/quiltfit/", "WoodCutTool app page for quilt planning, fabric roles, yardage, and project progress."],
      ["Fabric yardage estimates with block layouts", "/blog/fabric-yardage-estimates-with-block-layouts/", "Internal guide on estimating fabric from repeated block layouts."],
      ["Backing, binding, and batting planning", "/blog/backing-binding-batting-planning/", "Internal guide on finishing-material planning."]
    ]
  },
  {
    slug: "private-pdf-scanning-workflow-research",
    category: "PDF Scan",
    title: "Private PDF Scanning Workflow Research: Capture, OCR, Lock, And Export",
    description: "Research notes on building a private scan-to-PDF workflow for receipts, contracts, IDs, forms, OCR search, signatures, locked files, and exports.",
    kicker: "PDF workflow",
    readTime: "12 min",
    accent: "tile",
    subject: "private PDF scanning workflow",
    context: "receipts, invoices, contracts, IDs, forms, class notes, signatures, and business documents",
    question: "What makes a scan-to-PDF workflow reliable enough for everyday paperwork without turning every document into a cloud upload?",
    thesis: "A reliable private workflow has four review gates: capture quality, page order, searchable text, and export boundary. Privacy is not a single setting; it is the default path the document follows from camera to PDF.",
    evidence: "Most scanning failures happen before export. The page is skewed, the edge is cropped, OCR sees the wrong text, a signature page is missing, or a sensitive file is shared before review.",
    method: "Scan with enough light, confirm edge detection, review page order, run OCR only when search matters, add signatures or locks when needed, and export only the final version. Keep local copies organized by project or document type.",
    caveat: "OCR is helpful but not authoritative. Small fonts, handwriting, glare, stamps, and folded paper can produce errors. Important amounts, names, dates, and IDs still need human review before submission.",
    action: "Use a private scanner workflow that keeps capture and review on device, then export the PDF intentionally when the document is ready.",
    appHref: "/apps/pdf-scan-scanner-and-reader/",
    appName: "PDF Scan",
    metrics: [["Capture", 5], ["Page order", 4], ["OCR review", 4], ["Export control", 5]],
    comparisonRows: [
      ["Photo roll only", "Fast capture", "Hard to organize as documents", "Convert important scans to PDFs"],
      ["Cloud scanner", "Sync across devices", "Uploads sensitive documents", "Use only when cloud sharing is needed"],
      ["Private scanner", "Personal and business paperwork", "Needs local organization", "Best default for sensitive files"],
      ["Paper filing", "Original retention", "Hard to search", "Keep only when originals matter"]
    ],
    sources: [
      ["FTC privacy and security guidance", "https://www.ftc.gov/business-guidance/privacy-security", "General privacy guidance supports minimizing unnecessary exposure of sensitive information."],
      ["PDF Scan app detail", "/apps/pdf-scan-scanner-and-reader/", "WoodCutTool app page for private document scanning, OCR, PDF export, and file organization."],
      ["OCR PDF scanner guide", "/blog/ocr-pdf-scanner-searchable-documents-guide/", "Internal guide on searchable document workflows."]
    ]
  },
  {
    slug: "receipt-mileage-recordkeeping-research",
    category: "SnapReceipt",
    title: "Receipt And Mileage Recordkeeping Research For Small Business Workflows",
    description: "A research-style workflow for combining receipts, mileage logs, expense categories, job tags, exports, and privacy controls for small businesses.",
    kicker: "Records research",
    readTime: "12 min",
    accent: "cutlist",
    subject: "receipt and mileage recordkeeping",
    context: "contractors, makers, market vendors, freelancers, and small business owners who buy materials and drive for work",
    question: "How should small businesses keep receipt and mileage records so tax time becomes a review process instead of a reconstruction project?",
    thesis: "The strongest recordkeeping workflow is contemporaneous, job-tagged, and export-ready. The record should be captured when the spending or driving happens, then grouped by project, category, and reporting need.",
    evidence: "Receipts fade, paper gets lost, and mileage reconstructed from memory is weak. A phone workflow works because the device is present at the purchase, in the vehicle, and at the moment a job tag is still obvious.",
    method: "Capture receipts at purchase, tag them to a job or category, log business trips when they happen, and review records weekly. Keep the export format simple enough for bookkeeping or tax preparation.",
    caveat: "Recordkeeping apps do not replace tax advice. Categories, deduction rules, mileage methods, and retention requirements depend on jurisdiction and business structure. The app should organize evidence, not interpret every rule.",
    action: "Use SnapReceipt to keep receipts, mileage, and expense notes together without forcing every record into a cloud account.",
    appHref: "/apps/snapreceipt-expenses-and-tax/",
    appName: "SnapReceipt",
    metrics: [["Capture timing", 5], ["Job tags", 4], ["Mileage log", 5], ["Export ready", 4]],
    comparisonRows: [
      ["Paper envelope", "Original receipts", "Easy to lose and hard to search", "Scan at purchase"],
      ["Spreadsheet", "Custom summaries", "Manual entry burden", "Use for final review"],
      ["Bank feed only", "Payment trail", "Misses item details and mileage", "Attach receipt records"],
      ["Receipt plus mileage app", "Contemporaneous evidence", "Needs routine", "Best everyday workflow"]
    ],
    sources: [
      ["IRS: Recordkeeping for Businesses", "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping", "Official recordkeeping context for business deductions and supporting documents."],
      ["IRS: Standard Mileage Rates", "https://www.irs.gov/tax-professionals/standard-mileage-rates", "Official standard mileage rate reference and vehicle deduction context."],
      ["SnapReceipt app detail", "/apps/snapreceipt-expenses-and-tax/", "WoodCutTool app page for receipts, expenses, mileage, and private records."]
    ]
  },
  {
    slug: "offline-app-privacy-workflow-research",
    category: "Private Meeting",
    title: "Offline App Privacy Workflow Research: Local Capture, Review, And Export",
    description: "Research notes on offline app privacy workflows for meeting transcripts, notes, scans, labels, receipts, journals, and other sensitive local records.",
    kicker: "Privacy research",
    readTime: "12 min",
    accent: "tile",
    subject: "offline app privacy workflow",
    context: "private meeting notes, interviews, receipts, scans, labels, journals, schedules, and personal utilities",
    question: "What does privacy-first design mean in a practical app workflow, beyond saying that an app has no account?",
    thesis: "Privacy is a workflow property. The safest default path captures locally, reviews locally, stores locally, and exports only when the user deliberately chooses a destination.",
    evidence: "Sensitive records often reveal more than their title suggests. A transcript can include client names, a receipt can reveal location and spending, a label can reveal inventory, and a schedule can reveal daily routines.",
    method: "Map the data lifecycle: capture, temporary processing, saved record, search, export, deletion, and backup. For each step, ask whether the data must leave the device. If not, keep the default path local.",
    caveat: "Offline-first is not the same as impossible to share. Users still need PDF export, text export, printing, AirDrop, email, and backups. The privacy question is who initiates the transfer and whether the app uploads by default.",
    action: "Design app pages and workflows around user-controlled output: capture locally, review clearly, then export only the final artifact.",
    appHref: "/apps/private-meeting-transcriber/",
    appName: "Private Meeting Transcriber",
    metrics: [["Local capture", 5], ["Local review", 5], ["User export", 4], ["Deletion clarity", 4]],
    comparisonRows: [
      ["Cloud-first app", "Cross-device sync", "Uploads by default", "Use only when collaboration requires it"],
      ["Offline-first app", "Sensitive personal workflows", "Needs local backup habits", "Best default for private records"],
      ["Manual notes", "Low-tech capture", "Hard to search or export", "Use for simple cases"],
      ["Hybrid workflow", "Selective sharing", "Needs clear boundaries", "Export only finished records"]
    ],
    sources: [
      ["FTC privacy and security guidance", "https://www.ftc.gov/business-guidance/privacy-security", "General privacy guidance supports limiting exposure and controlling personal information."],
      ["Private Meeting Transcriber", "/apps/private-meeting-transcriber/", "WoodCutTool app page for offline speech to text, speaker labels, and private transcripts."],
      ["Private meeting transcriber guide", "/blog/private-meeting-transcriber-offline-guide/", "Internal guide on private offline meeting transcription."]
    ]
  }
];

function createLongResearchArticles() {
  return longResearchArticleDefinitions.map((item) => ({
    slug: item.slug,
    category: item.category,
    title: item.title,
    description: item.description,
    kicker: item.kicker,
    readTime: item.readTime,
    accent: item.accent,
    sections: [
      ["Research Question And Scope", `${item.question} This article treats ${item.subject} as a measurable workflow rather than a vague best practice. The scope is ${item.context}. The goal is to identify the inputs that change cost, time, risk, privacy, or rework before the user commits to a purchase, a cut, an export, or a final plan.`],
      ["Working Thesis", `${item.thesis} A research-style article should separate a number from a decision. A number can say that material use, time, risk, or privacy exposure changed. A decision asks whether that change is meaningful enough to alter the workflow. That distinction keeps the analysis practical for a builder, maker, installer, musician, household organizer, or small business owner using WoodCutTool's app and calculator ecosystem.`],
      ["Evidence Model", `${item.evidence} The evidence model should use stable inputs that a user can inspect: dimensions, quantities, dates, categories, page counts, part labels, workflow steps, exported files, saved records, and user-controlled sharing. Where external guidance is cited, it is used as context for the planning method rather than as a promise that one app or calculator can solve every edge case.`],
      ["Measurement Method", `${item.method} The cleanest method is to compare scenarios with the same starting assumptions. Change one variable at a time, record the output, and keep the winning scenario with the project. This makes the article useful after reading because the user can repeat the method with their own measurements instead of copying an example that may not match their shop, room, document stack, quilt, stair, or daily workflow.`],
      ["Risk And Interpretation", `${item.caveat} The interpretation step matters because many optimization tools can make a bad result look precise. Precision is not the same as truth. A realistic research workflow asks what was not measured, which assumptions could change, and whether a slightly less efficient result might be safer, more private, easier to review, or more likely to be finished.`],
      ["Practical Workflow", `${item.action} The practical workflow is capture, review, compare, save, and export only when the result is ready. For physical projects, that means no cutting before the plan is checked. For app workflows, it means no sharing before the record is reviewed. Keep the assumptions with the saved result so you can repeat the comparison later.`]
    ],
    charts: [
      {
        title: `${item.kicker} metric importance`,
        caption: `Relative importance scores for the main variables in this ${item.subject} research model.`,
        unit: "",
        bars: item.metrics
      },
      {
        title: "Decision confidence by workflow stage",
        caption: "Confidence rises when the workflow moves from rough capture to reviewed plan, saved record, and controlled output.",
        unit: "",
        bars: [["Capture", 2], ["Review", 3], ["Compare", 4], ["Save", 5], ["Export", 4]]
      }
    ],
    deepDive: {
      figureTitle: `${item.kicker} research model`,
      figureCaption: `${item.subject} should be measured as a chain of inputs, review points, and decisions, not as a single isolated number.`,
      figureStats: [["6 sections", "Research flow"], ["4 metrics", "Review model"], ["1 action", "Next step"]],
      comparisonTitle: `${item.kicker} workflow comparison`,
      comparisonColumns: ["Workflow", "Best for", "Weak spot", "Recommended use"],
      comparisonRows: item.comparisonRows,
      faqs: [
        [`What is the main research question for ${item.subject}?`, item.question],
        ["What metric should I review first?", `Start with ${item.metrics[0][0].toLowerCase()}, then compare it with ${item.metrics[1][0].toLowerCase()} and ${item.metrics[2][0].toLowerCase()} so the decision does not depend on one number.`],
        ["How should I use this article?", "Use it as a repeatable checklist: capture the same inputs, change one assumption at a time, compare scenarios, and save the final record before acting."],
        ["Which WoodCutTool page is most relevant?", `${item.appName} is the closest action page for this workflow because it connects the research model to a tool, calculator, or app users can actually open.`]
      ],
      sources: item.sources
    },
    checklist: [
      `Define the ${item.subject} question before collecting data.`,
      "Use the same assumptions when comparing scenarios.",
      `Track ${item.metrics[0][0].toLowerCase()}, ${item.metrics[1][0].toLowerCase()}, and ${item.metrics[2][0].toLowerCase()} together.`,
      "Review risk before choosing the most efficient-looking answer.",
      `Open ${item.appName} when the research needs to become an action plan.`
    ]
  }));
}

articles.push(...createLongResearchArticles());
articles.push(...blogBatch20260702);
articles.push(...blogBatch20260703);
articles.push(...blogBatch20260707);
articles.push(...blogBatch20260709);
articles.push(...blogBatch20260710);
articles.push(...blogBatch20260714);
articles.push(...blogBatch20260715);
articles.push(...blogBatch20260716);
articles.push(...blogBatch20260718);
articles.push(...blogBatch20261024);
articles.push(...blogScienceBatch20261024);
articles.push(defectMappingFeature);
writeDefectMappingAssets(root);
articles.push(grainFrontFeature);
writeGrainFrontAssets(root);
articles.push(scribeFeature);
writeScribeAssets(root);

// These three legacy routes had later replacements in the same source list.
// Preserve the article that was previously written last and the existing art
// selection. The library, related links, feed and translations now agree.
const replacements = new Set(["face-frame-vs-frameless-cabinets", "plywood-toy-box-cut-list", "under-stair-storage-cut-list"]);
const visualPositions = new Map();
const chartNumbers = new Map();
let chartNumber = 0;
const chartsFor = article => (article.charts || (article.chart ? [article.chart] : [])).filter(c => c?.bars?.length);
const publishedBySlug = new Map();
for (const [index, article] of articles.entries()) {
  if (!visualPositions.has(article.slug)) visualPositions.set(article.slug, index);
  else if (!replacements.delete(article.slug)) throw new Error("Duplicate article route: " + article.slug);
  chartNumbers.set(article, chartsFor(article).map(() => ++chartNumber));
  publishedBySlug.set(article.slug, article);
}
articles.splice(0, articles.length, ...articles.filter(item => publishedBySlug.get(item.slug) === item));
for (const slug of Object.keys(layoutCases)) {
  if (!publishedBySlug.has(slug)) throw new Error("Missing worked layout article: " + slug);
}

const researchBriefs = {
  "plywood-waste-cost-benchmark-manual-vs-optimizer": {
    question: "How should a builder prove that plywood optimization is saving money instead of just making a prettier layout?",
    insight: "The benchmark has to compare sheet count, usable offcuts, kerf assumptions, and cut order across the same part list. A lower waste percentage is useful only when it leads to fewer purchased sheets, reusable offcuts, or fewer layout revisions.",
    metrics: ["Sheets purchased", "Waste percentage", "Usable offcut area", "Kerf-included fit", "Revision time before cut"]
  },
  "best-plywood-cutting-workflow-2026": {
    question: "Which planning workflow fits the job: manual sketch, spreadsheet, browser calculator, CutList optimizer, or CNC nesting?",
    insight: "Each tool answers a different question. Spreadsheets are strong for quantity logic, calculators are strong for fast feasibility, CutList is strong for visual sheet review, and CNC nesting is strongest when geometry must become machine-ready toolpaths.",
    metrics: ["Decision speed", "Layout visibility", "Saved project record", "Kerf and rotation handling", "Machine-readiness"]
  },
  "cutlist-shop-workflow-from-bid-to-cut": {
    question: "Where does material waste enter the cabinet workflow before anyone reaches the saw?",
    insight: "Most waste is created upstream: ambiguous estimating assumptions, mixed material groups, and unreviewed sheet layouts. The optimizer is most valuable when it sits between estimating and production as a verification layer.",
    metrics: ["Estimate-to-cut variance", "Sheet yield by material", "Rework parts per job", "Reusable offcut recovery"]
  },
  "plywood-optimization-kerf-grain-offcuts": {
    question: "Why do mathematically compact layouts still fail in real shops?",
    insight: "The optimization target has to include shop constraints, not just area utilization. Grain direction, kerf, trim cuts, handling order, and offcut usefulness can outweigh a small percentage-point gain in yield.",
    metrics: ["Kerf assumption error", "Rotation-locked part count", "Offcut size distribution", "Cut sequence handling risk"]
  },
  "cabinet-cut-list-mistakes": {
    question: "Which cut list errors produce the highest downstream cost?",
    insight: "The expensive errors are rarely arithmetic alone. They come from unclear dimension conventions, quantity duplication, edge treatment omissions, and nonstandard back or stretcher rules that multiply across the run.",
    metrics: ["Duplicate-size anomalies", "Finished vs rough dimension mismatches", "Edgebanding exceptions", "Standard part reuse rate"]
  },
  "reducing-sheet-good-waste-on-small-shops": {
    question: "How can a small shop build a material-control system without enterprise software?",
    insight: "Small shops gain leverage from standard material naming, reusable stock libraries, offcut labeling, and project-type baselines. The operating system matters as much as the optimizer.",
    metrics: ["Named material consistency", "Saved offcut usage", "Waste by job type", "Sheets purchased vs planned"]
  },
  "cutlist-vs-spreadsheets-for-cabinetmakers": {
    question: "Where should spreadsheets stop and spatial optimization begin?",
    insight: "Spreadsheets are strong for estimating logic and quantity derivation. They become fragile when the problem becomes spatial: kerf, rotation, sheet boundaries, and visual review belong in a layout interface.",
    metrics: ["Formula error rate", "Manual layout time", "Parts exported per project", "Layout revisions before approval"]
  },
  "quiltfit-digital-quilt-planning-workflow": {
    question: "What changes when quilt design is treated as a planning system instead of a sketch?",
    insight: "A digital quilt plan preserves relationships between finished size, block count, fabric roles, and yardage. That reduces the gap between creative exploration and purchasing decisions.",
    metrics: ["Block count stability", "Fabric role coverage", "Revision count", "Yardage variance after cutting"]
  },
  "fabric-yardage-estimates-with-block-layouts": {
    question: "Why do yardage estimates drift even when the quilt dimensions are correct?",
    insight: "The hidden variables are repeat count, seam allowance conversion, directional print restrictions, and role-specific rounding. A block-level estimate exposes those assumptions earlier.",
    metrics: ["Pieces per fabric role", "Cut-size conversion checks", "Directional-print allowance", "Unused yardage by fabric"]
  },
  "backing-binding-batting-planning": {
    question: "Why do finishing materials create late-stage project friction?",
    insight: "Backing, binding, and batting are often treated as afterthoughts, but they are driven by perimeter, overhang, quilting method, and material behavior. Planning them early prevents stalled finishes.",
    metrics: ["Backing overhang margin", "Binding length buffer", "Batting shrinkage allowance", "Finish-stage delay days"]
  },
  "quilt-project-tracking-from-sketch-to-finish": {
    question: "What project information is most likely to disappear during a long quilt build?",
    insight: "Fabric sources, design intent, quantity changes, and partial cutting status are the fragile records. Tracking them turns a creative project into a resumable workflow.",
    metrics: ["Documented fabric sources", "Cut piece completion", "Block assembly status", "Finish notes captured"]
  },
  "color-and-repeat-planning-for-modern-quilts": {
    question: "How can makers evaluate color rhythm before committing fabric?",
    insight: "Digital layouts reveal contrast, repetition, negative space, and focal balance at a distance. The strongest signal is often the zoomed-out composition, not the individual fabric choice.",
    metrics: ["Palette size", "Contrast bands", "Negative-space ratio", "Block variation count"]
  },
  "stair-stringer-design-rise-run-basics": {
    question: "Why do small stair measurement errors compound so quickly?",
    insight: "A stair is a repeated geometry system. Total rise, riser count, tread depth, and finished-floor assumptions distribute across every step, so a small input error becomes a repeated comfort and safety issue.",
    metrics: ["Total rise source", "Riser height deviation", "Total run fit", "Top and bottom finish adjustment"]
  },
  "comfortable-stair-layout-rules": {
    question: "What separates a stair that is legal from one that feels good?",
    insight: "Comfort comes from rhythm, consistency, and predictability. Code compliance is the floor; perceived safety depends on equal risers, sufficient run, landing logic, and uninterrupted headroom.",
    metrics: ["Riser consistency", "Tread depth comfort", "Landing interval", "Headroom clearance path"]
  },
  "deck-stair-stringer-field-measurements": {
    question: "Which field conditions most often break a deck stair layout?",
    insight: "Exterior stairs depend on finished surfaces and real landing slope. A stringer drawn from rough framing can fail once decking, pads, drainage, and attachment hardware enter the system.",
    metrics: ["Finished deck elevation", "Landing slope", "Attachment height", "Bottom riser deviation"]
  },
  "stair-opening-planning-for-remodels": {
    question: "Why are stair openings hard to redesign late in a remodel?",
    insight: "The opening is constrained by structure, walking line, headroom envelope, door swings, and guardrail landings. These constraints must be studied together, not as separate details.",
    metrics: ["Opening length", "Walking-line clearance", "Headroom envelope", "Door and guardrail conflicts"]
  },
  "avoiding-common-stringer-layout-errors": {
    question: "Which stringer layout mistakes are most expensive to recover from?",
    insight: "Uneven top or bottom risers, forgotten tread thickness, over-notched stringers, and untested duplicated cuts can ruin a full batch. One verified template is cheaper than repeated confidence.",
    metrics: ["Top/bottom riser delta", "Tread thickness adjustment", "Notch depth ratio", "Template verification status"]
  },
  "tile-layout-planning-before-install": {
    question: "How does layout planning change perceived tile quality?",
    insight: "Tile quality is read through sightlines, symmetry, edge cuts, and transitions. A technically sound install can still look poor if visual center and focal-wall relationships are ignored.",
    metrics: ["Edge cut width", "Focal-line alignment", "Dry-lay variance", "Transition conflict count"]
  },
  "tile-waste-estimation-by-pattern": {
    question: "Why is square footage a weak predictor of tile waste?",
    insight: "Waste is pattern-dependent. Diagonal, herringbone, mixed-size, and perimeter-heavy rooms generate different cut distributions even when total area is identical.",
    metrics: ["Pattern module size", "Perimeter cut count", "Unusable cutoffs", "Attic stock percentage"]
  },
  "large-format-tile-cut-planning": {
    question: "What makes large-format tile planning materially different from standard tile?",
    insight: "Large units concentrate cost, handling risk, substrate flatness requirements, and lippage visibility. One bad cut or bowed substrate is more consequential than in small-format installs.",
    metrics: ["Substrate flatness readings", "Large cut count", "Breakage risk zones", "Staging area availability"]
  },
  "bathroom-tile-layout-slope-and-drain": {
    question: "How should drainage geometry shape bathroom tile layout?",
    insight: "Drain type creates slope planes, and slope planes decide tile size and cut strategy. Visual layout must support water movement before it supports decorative symmetry.",
    metrics: ["Drain location", "Slope plane count", "Tile size vs plane complexity", "Wall-floor grout alignment"]
  },
  "grout-joint-layout-and-visual-balance": {
    question: "Why should grout be planned as part of the design system?",
    insight: "Grout lines are visible geometry. Width, color, alignment, and tile variation determine whether the installation reads as calm surface, graphic grid, or uneven field.",
    metrics: ["Joint width tolerance", "Tile size variation", "Feature alignment", "Grout contrast level"]
  }
};

const extraPalettes = [
  ["#2f6f4e", "#d7943c", "#355f8f", "#8b5e34", "#4f8b63", "#243f31"],
  ["#9c4d7a", "#14b8a6", "#f97316", "#7c3aed", "#d9467c", "#2f6f4e"],
  ["#355f8f", "#d7943c", "#2f6f4e", "#8b5e34", "#4f8b63", "#9c4d7a"],
  ["#d7943c", "#2f6f4e", "#8b5e34", "#355f8f", "#4f8b63", "#f97316"]
];

const extraLayouts = [
  ["1 / 1 / 3 / 3", "1 / 3 / 2 / 7", "2 / 3 / 5 / 4", "2 / 4 / 4 / 8", "4 / 4 / 6 / 6", "4 / 6 / 6 / 9"],
  ["1 / 1 / 2 / 9", "2 / 1 / 5 / 2", "2 / 2 / 3 / 5", "2 / 5 / 4 / 7", "3 / 2 / 5 / 5", "4 / 5 / 5 / 9"],
  ["1 / 1 / 5 / 2", "1 / 2 / 3 / 4", "1 / 4 / 2 / 9", "2 / 4 / 5 / 5", "3 / 5 / 5 / 8", "2 / 8 / 5 / 9"],
  ["1 / 1 / 3 / 5", "1 / 5 / 2 / 9", "3 / 1 / 5 / 3", "2 / 5 / 5 / 6", "2 / 6 / 4 / 9", "4 / 3 / 5 / 9"],
  ["1 / 1 / 2 / 4", "1 / 4 / 4 / 5", "1 / 5 / 3 / 9", "2 / 1 / 5 / 2", "3 / 2 / 5 / 5", "4 / 5 / 5 / 9"]
];

function createGeneratedPattern(index) {
  const palette = extraPalettes[index % extraPalettes.length];
  const layout = extraLayouts[index % extraLayouts.length];
  const rotated = palette.map((_, colorIndex) => palette[(colorIndex + index) % palette.length]);
  const bg =
    index % 2 === 0
      ? `linear-gradient(135deg, rgba(247, 245, 239, 0.96), rgba(238, 243, 236, 0.94)), repeating-linear-gradient(90deg, rgba(47, 111, 78, 0.09) 0 1px, transparent 1px ${22 + (index % 6) * 3}px)`
      : `linear-gradient(135deg, rgba(255, 250, 240, 0.96), rgba(241, 238, 230, 0.96)), repeating-linear-gradient(45deg, rgba(139, 94, 52, 0.1) 0 8px, transparent 8px ${16 + (index % 5) * 2}px)`;

  return {
    cols: "repeat(8, 1fr)",
    rows: "repeat(5, 24px)",
    bg,
    cells: layout.map((area, cellIndex) => [area, rotated[cellIndex]])
  };
}

function getVisualPattern(articleIndex) {
  return visualPatterns[articleIndex] || createGeneratedPattern(articleIndex);
}

function fallbackResearchBrief(article) {
  if (article.category === "CutList") {
    return {
      question: `How can a personal builder use CutList to finish ${article.title.toLowerCase()} with fewer mistakes?`,
      insight: "The hobby workflow is strongest when the app is used as a planning checkpoint: define the project, enter accurate stock and parts, generate a visual layout, then use cost, waste, grain, kerf, PDF export, project history, and offline access to control the real cutting session.",
      metrics: ["Sheet count before purchase", "Waste percentage", "Part-label accuracy", "Cuts completed from sequence"]
    };
  }

  if (article.category === "QuiltFit") {
    return {
      question: `How can a personal quilter use QuiltFit to move ${article.title.toLowerCase()} from idea to finished project?`,
      insight: "The hobby workflow is strongest when design, fabric planning, shopping, cutting, sewing sequence, and progress tracking stay connected. QuiltFit keeps those decisions in one project so a maker can preview the quilt, estimate yardage, build a shopping list, export cut information, and return to the work later.",
      metrics: ["Block layout stability", "Yardage variance", "Shopping-list completion", "Block progress tracked"]
    };
  }

  if (relatedAppDetails[article.category]) {
    return {
      question: `What makes ${article.title.toLowerCase()} useful enough to become a repeatable app workflow?`,
      insight: "The strongest app workflows reduce setup, keep private records local, make the next decision visible, and export or share only when the user is ready. The article focuses on the capture-review-output loop behind the app use case.",
      metrics: ["Capture speed", "Review clarity", "Export readiness", "Privacy boundary"]
    };
  }

  return null;
}

const relatedCutListLinks = [
  ["/plywood-cut-calculator/", "Try the plywood cut calculator"],
  ["/cut-list-calculator/", "Use the board cut list calculator"],
  ["/blog/kitchen-cabinet-plywood-sheet-count/", "Estimate kitchen cabinet plywood sheet count"],
  ["/blog/plywood-cut-list-for-client-quotes/", "Build a plywood cut list for client quotes"],
  ["/blog/plywood-optimization-kerf-grain-offcuts/", "Study kerf, grain, and offcut strategy"],
  ["/blog/cabinet-cut-list-mistakes/", "Avoid common cabinet cut list mistakes"]
];

const relatedAppDetails = {
  CutList: {
    href: "/apps/cutlist/",
    name: "CutList: Plywood Optimizer",
    description: "Open the CutList app detail page for saved plywood layouts, local projects, cost estimates, PDF export, and shop-ready cut plans."
  },
  QuiltFit: {
    href: "/apps/quiltfit/",
    name: "QuiltFit: Quilt Design Planner",
    description: "Open the QuiltFit app detail page for quilt planning, fabric roles, yardage, shopping lists, and project progress."
  },
  "PDF Scan": {
    href: "/apps/pdf-scan-scanner-and-reader/",
    name: "PDF Scan - Scanner & Reader",
    description: "Open the PDF Scan app detail page for private document scanning, OCR, PDF export, signatures, and file organization."
  },
  SnapReceipt: {
    href: "/apps/snapreceipt-expenses-and-tax/",
    name: "SnapReceipt: Expenses & Tax",
    description: "Open the SnapReceipt app detail page for receipt capture, expense tracking, mileage logs, and private business records."
  },
  Labelary: {
    href: "/apps/snaplabel-photo-text-label/",
    name: "Labelary - Photo Text Label",
    description: "Open the Labelary app detail page for AI photo labels, printable labels, batch labeling, and home or business organization."
  },
  "Private Meeting": {
    href: "/apps/private-meeting-transcriber/",
    name: "Private Meeting Transcriber",
    description: "Open the Private Meeting Transcriber app detail page for offline speech to text, speaker labels, meetings, interviews, lectures, and voice notes."
  },
  "Speaker Tools": {
    href: "/apps/speaker-tools-audio-test/",
    name: "Speaker Tools - Audio Test",
    description: "Open the Speaker Tools app detail page for frequency generation, low-frequency tones, stereo channel playback, and reference sound level checks."
  },
  "Work Shift": {
    href: "/apps/work-shift-schedule-calendar/",
    name: "Work Shift Schedule Calendar",
    description: "Open the Work Shift Schedule Calendar app detail page for rotating shifts, 6x2 schedules, days off, private calendars, and work roster planning."
  },
  FridgeTrack: {
    href: "/apps/fridgetrack-fridge-inventory/",
    name: "FridgeTrack - Fridge Inventory",
    description: "Open the FridgeTrack app detail page for fridge inventory, food expiration reminders, freezer tracking, pantry records, and private kitchen organization."
  },
  "Pantry Label": {
    href: "/apps/pantry-label-maker-kitchen/",
    name: "Pantry Label Maker: Kitchen",
    description: "Open the Pantry Label Maker app detail page for pantry jar labels, freezer labels, expiry dates, printable PDFs, and private no-login kitchen labeling."
  },
  "Address Label": {
    href: "/apps/address-label-maker-and-envelope/",
    name: "Address Label Maker & Envelope",
    description: "Open the Address Label Maker app detail page for mailing labels, Avery templates, return address labels, shipping labels, envelopes, PDF export, and printing."
  },
  SnapQR: {
    href: "/apps/snapqr-qr-generator-app/",
    name: "SnapQR: QR Generator App",
    description: "Open the SnapQR app detail page for QR generation, scanning, Wi-Fi codes, contact cards, local history, favorites, PNG export, and PDF sharing."
  },
  Cadenza: {
    href: "/apps/cadenza-metronome-and-tuner/",
    name: "Cadenza: Metronome & Tuner",
    description: "Open the Cadenza app detail page for metronome, tuner, setlists, drone tones, BPM notes, and private practice workflows."
  },
  Tinnitus: {
    href: "/apps/tinnitus-relief-sound-masking/",
    name: "Tinnitus Relief: Sound Masking",
    description: "Open the Tinnitus Relief app detail page for offline sound masking, white noise, rain, ocean, fan sounds, saved presets, sleep timer, and private on-device use."
  },
  "Atomic Clock": {
    href: "/apps/atomic-clock-precision-time/",
    name: "Atomic Clock - Precision Time",
    description: "Open the Atomic Clock - Precision Time app detail page for NTP time sync, offset and latency readings, UTC and local time, clock styles, and private on-device use."
  },
  Stairs: {
    href: "/apps/stringer/",
    name: "Stringer: Stair Layout",
    description: "Open the Stringer app detail page for riser and tread options, IRC/NCC/Doc K code checks, stringer layout, elevation preview, and a printable stair cut sheet."
  }
};

for (const config of appBlogDefinitions) {
  const app = appStoreAppBySlug(config.appSlug);
  relatedAppDetails[config.category] = {
    href: `/apps/${app.slug}/`,
    name: app.name,
    description: config.relatedDescription
  };
}

const cutlistArticleEnhancements = {
  "cutlist-shop-workflow-from-bid-to-cut": {
    scenario: "A two-person cabinet shop is quoting a laundry room with four base cabinets, six adjustable shelves, two finished end panels, and drawer boxes. Before a sheet is opened, the estimator needs to know whether prefinished plywood and shop-grade backs should be purchased together or separated into different material groups.",
    calculation: "If the visible cabinet parts use three 4 x 8 sheets at roughly 78% yield and backs use one cheaper sheet at 62% yield, mixing the groups hides the real cost. Running them separately in CutList makes the buying decision clearer and keeps offcuts matched to material quality.",
    mistake: "The common mistake is sending the first spreadsheet total straight to the saw. It usually misses finished ends, duplicate left/right parts, or the extra trim cut needed to square factory edges.",
    cta: "Use the online plywood calculator for a quick sheet count, then move the approved job into CutList for iPhone when the shop needs saved local projects and PDF output."
  },
  "plywood-optimization-kerf-grain-offcuts": {
    scenario: "A maker is building a maple plywood media cabinet with visible side panels and hidden internal shelves. The layout must preserve grain direction on finished faces while still using offcuts for shelves and stretchers.",
    calculation: "With a 1/8 inch kerf, ten rip cuts consume 1.25 inches of material before any trimming. On a tight sheet layout, that can be the difference between a shelf fitting cleanly and a part coming out undersized.",
    mistake: "The common mistake is allowing every part to rotate because the waste percentage looks better. For visible panels, grain direction can matter more than saving a few square inches.",
    cta: "Check the layout with the free plywood cutting calculator, then use CutList when the project needs grain rules, saved layouts, and a shop-ready cut record."
  },
  "cabinet-cut-list-mistakes": {
    scenario: "A DIY builder is making two garage cabinets and copies the same shelf size into every box. One cabinet is deeper because it sits beside a utility pipe, but the copied cut list does not show that exception.",
    calculation: "Six shelves at 30 x 18 inches use 3,240 square inches before kerf. If two shelves should actually be 30 x 21 inches, the missing 180 square inches can force a different sheet layout late in the job.",
    mistake: "The common mistake is mixing opening dimensions, finished dimensions, and oversized trim dimensions in one list. The optimizer can only solve the dimensions it receives.",
    cta: "Use a visual cut list optimizer to group duplicate sizes and catch quantity errors before buying plywood."
  },
  "reducing-sheet-good-waste-on-small-shops": {
    scenario: "A small shop builds mudroom benches, closet inserts, and shop cabinets from the same 3/4 inch plywood. Without a shared stock library, every project starts with slightly different material names and offcuts are hard to reuse.",
    calculation: "Saving one usable 18 x 30 inch offcut is 540 square inches, or about 7.8% of a 4 x 8 sheet. Labeling three similar offcuts can prevent buying an extra project panel later.",
    mistake: "The common mistake is treating every leftover piece as useful. Thin strips without labels usually become clutter instead of inventory.",
    cta: "Use CutList to keep local project records and compare planned waste against real shop scraps after the job is cut."
  },
  "cutlist-vs-spreadsheets-for-cabinetmakers": {
    scenario: "A cabinet maker uses a spreadsheet to calculate box quantities, then manually sketches parts on paper to see whether they fit on plywood. The estimate is fast, but the spatial layout is still guesswork.",
    calculation: "A spreadsheet can total five shelves at 30 x 18 inches, but it does not show whether those shelves fit beside two 34.5 x 23.25 inch side panels after kerf and grain restrictions.",
    mistake: "The common mistake is using area totals as proof that a sheet will work. Rectangles can have enough total area and still fail because of shape, rotation, or cut order.",
    cta: "Keep formulas in the spreadsheet if they help estimating, then move dimensions into the CutList app or online calculator for sheet layout."
  },
  "cutlist-garage-shelf-weekend-project": {
    scenario: "A homeowner wants garage shelves from two sheets of plywood and needs the side panels, shelves, and braces ready before Saturday afternoon assembly.",
    calculation: "Four shelves at 48 x 15 inches consume 2,880 square inches before kerf, close to 42% of one 4 x 8 sheet. The side panels and braces decide whether the project needs another sheet.",
    mistake: "The common mistake is measuring shelf openings after buying material, then discovering that support strips or side panels were not included.",
    cta: "Use the plywood cut calculator before the store trip, then save the final layout in CutList for offline reference."
  },
  "cutlist-bookcase-from-one-sheet": {
    scenario: "A maker is trying to build a simple bookcase from one sheet and wants to know whether fixed shelves, side panels, and a toe kick can all fit.",
    calculation: "Two sides at 72 x 11.25 inches already use 1,620 square inches. Add four shelves at 30 x 11.25 inches and the layout is tight enough that kerf and rip order matter.",
    mistake: "The common mistake is assuming a one-sheet project works because the arithmetic area fits. Long parts can block efficient placement.",
    cta: "Preview the sheet layout online, then use CutList if the design needs saved revisions."
  },
  "cutlist-closet-organizer-diy": {
    scenario: "A DIY closet organizer has tower sides, adjustable shelves, shoe shelves, and narrow cleats. The project looks simple until every small support piece is added.",
    calculation: "A 96 x 48 sheet has 4,608 square inches. If the visible panels consume 3,600 square inches before kerf, the remaining area may not be shaped well enough for long cleats.",
    mistake: "The common mistake is leaving cleats, fillers, and nailers out of the first cut list because they feel minor.",
    cta: "Use CutList to keep all small parts labeled so the layout and assembly sequence stay connected."
  },
  "cutlist-drawer-boxes-for-beginners": {
    scenario: "A beginner is cutting drawer box sides, fronts, backs, and bottoms for a small workbench. The repeated parts make the job ideal for a cut list, but labels matter.",
    calculation: "Six drawers need twelve sides and twelve fronts or backs. A 1/16 inch dimension mistake repeated 24 times turns into a project-wide fit problem.",
    mistake: "The common mistake is cutting one part from memory and batching it before checking the assembled drawer size.",
    cta: "Enter every drawer part in a cut list optimizer, review quantities, then export or save the plan in CutList."
  },
  "cutlist-plywood-workbench-top": {
    scenario: "A builder is laminating plywood for a workbench top and needs a clean plan for top layers, stretchers, and utility shelves from sheet goods.",
    calculation: "Two 72 x 30 inch top layers consume 4,320 square inches, almost a full 4 x 8 sheet before kerf. The remaining parts need a second sheet or a design adjustment.",
    mistake: "The common mistake is pricing only the top surface and forgetting lower shelves, braces, and sacrificial strips.",
    cta: "Run the layout before buying material, then keep the final cut sequence in the CutList iPhone app."
  },
  "kitchen-cabinet-plywood-sheet-count": {
    scenario: "A homeowner is planning a small kitchen with base cabinets, wall cabinets, a pantry face, and two finished ends. The question is not just how much plywood area exists, but how many sheets each material group needs.",
    calculation: "Six base cabinet sides at 34.5 x 23.25 inches use about 4,813 square inches before kerf. That is already more than one 4 x 8 sheet, so shelves, bottoms, backs, and finished ends must be planned as real rectangles.",
    mistake: "The common mistake is counting cabinet boxes but forgetting backs, fillers, toe-kick parts, nailers, and finished ends until the material order is short.",
    cta: "Use the kitchen cabinet template to build the part list, then test the layout with the plywood cut calculator or CutList app."
  },
  "laundry-room-cabinet-cut-list": {
    scenario: "A laundry room needs wall cabinets over the machines, a narrow broom cabinet, and a counter support panel beside the washer.",
    calculation: "A 12 inch deep wall cabinet may save enough material and clearance compared with a 24 inch kitchen-style depth, but the filler strips and side panels still decide the sheet count.",
    mistake: "The common mistake is planning cabinets from generic kitchen dimensions and discovering late that hoses, vents, lids, or outlets need service space.",
    cta: "Measure the machines first, enter room-specific parts, and save the final cut plan locally in CutList before cutting."
  },
  "plywood-cut-list-for-client-quotes": {
    scenario: "A small shop is quoting a built-in from a rough sketch and needs a defensible material number before the client approves final dimensions.",
    calculation: "If the first layout uses 3.1 sheets, the quote should usually carry four sheets or a clear revision note. A slight depth change may move the job below or above that buying threshold.",
    mistake: "The common mistake is quoting from total square footage and treating waste as a fixed percentage instead of reviewing how the actual rectangles fit on sheets.",
    cta: "Use CutList to save quote versions, show assumptions, and turn the approved estimate into a production cut plan."
  }
};

function cutlistApplicationPanel(article) {
  const detail = cutlistArticleEnhancements[article.slug];
  if (!detail) {
    return "";
  }

  return `<section class="article-application-panel">
        <h2>Project Application</h2>
        <div class="application-grid">
          <div><strong>Real scenario</strong><p>${escapeHtml(detail.scenario)}</p></div>
          <div><strong>Quick calculation</strong><p>${escapeHtml(detail.calculation)}</p></div>
          <div><strong>Common mistake</strong><p>${escapeHtml(detail.mistake)}</p></div>
          <div><strong>Tool CTA</strong><p>${escapeHtml(detail.cta)}</p></div>
        </div>
      </section>`;
}

function relatedToolsAndGuides(article) {
  const app = relatedAppDetails[article.category];
  const resourceLinks = article.category === "CutList" ? relatedCutListLinks : [];

  if (!app && resourceLinks.length === 0) {
    return "";
  }

  const cards = [
    ...(app ? [[app.href, "App detail page", app.name, app.description]] : []),
    ...resourceLinks.map(([href, label]) => [href, "Related resource", label, ""])
  ];

  return `<section class="related-tools-guides">
        <h2>${app ? "Related app and resources" : "Related tools and guides"}</h2>
        <div class="related-grid">${cards
          .map(([href, label, title, description]) => `<a href="${href}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(title)}</strong>${description ? `<em>${escapeHtml(description)}</em>` : ""}</a>`)
          .join("")}</div>
      </section>`;
}

const performanceResponseDetails = {
  "best-pdf-scanner-app-iphone-private-documents": {
    kicker: "Document checklist",
    title: "Check a scan before filing it",
    body: "Check the page edges and reading order, then search for a word from the original. If the scan includes several documents, separate them before sharing a copy.",
    links: [
      ["/apps/pdf-scan-scanner-and-reader/", "PDF Scan app page", "Open the private scanner app detail page"],
      ["/blog/ocr-pdf-scanner-searchable-documents-guide/", "OCR PDF scanner guide", "Make scanned documents searchable"],
      ["/blog/scan-to-pdf-workflow-receipts-invoices-signatures-lock/", "Scan to PDF workflow", "Receipts, signatures, locks, and projects"],
      ["/apps/compare/pdf-scan-vs-photographing-documents/", "PDF Scan vs photos", "Compare scanner app output with camera photos"]
    ]
  },
  "address-label-maker-envelope-printing-guide": {
    kicker: "Print checklist",
    title: "Test a label sheet before printing the batch",
    body: "Choose the label format, confirm alignment on plain paper and compare the test print with your label sheet. Check the first and last rows before printing the full list.",
    links: [
      ["/apps/address-label-maker-and-envelope/", "Address Label Maker app page", "Create labels, envelopes, and printable PDFs"],
      ["/blog/avery-label-template-iphone-printing/", "Avery template printing", "Avoid alignment waste on label sheets"],
      ["/blog/address-label-maker-small-batch-mailing/", "Small-batch mailing", "Print modest mail runs without desktop mail merge"],
      ["/apps/compare/address-label-maker-vs-word-mail-merge/", "Address Label Maker vs Word mail merge", "Compare a focused app with desktop mail merge"]
    ]
  }
};

const indexRecoveryDetails = {
  "cutlist-drawer-boxes-for-beginners": {
    title: "Turn the drawer opening into a buildable cut list",
    paragraphs: [
      "Start with the measured cabinet opening, not the nominal cabinet width. Record the opening at the front and back, then use the smaller width. The slide manufacturer's required side clearance is a design input: subtract the combined left-and-right clearance from the opening before sizing the drawer box. Keep that calculation beside the cut list so a later slide change does not silently invalidate every side and end panel.",
      "Choose the joint before finalizing front and back lengths. A butt joint places those parts between the sides, while a rabbet or dovetail changes the material captured by the joint. The bottom also needs an explicit rule: note whether it fits in grooves or attaches beneath the box, and record the groove setback and depth if used. Those decisions determine the finished outside dimensions; they are not shop-floor details to improvise after cutting.",
      "For a repeatable workflow, build one test box from the same stock and slide hardware. Dry-fit it, check both diagonals, install the slides, and test the full travel in the actual opening. Only after that verification should the quantity be multiplied for the remaining drawers. In CutList, name parts by cabinet and drawer position so paired sides and fronts stay together through cutting, edge treatment, assembly, and installation."
    ],
    checks: [
      "Measure the real opening at more than one depth and use the limiting dimension.",
      "Write the slide clearance and joint deduction next to the calculated box width.",
      "Verify one complete drawer before releasing the repeated batch."
    ]
  },
  "quiltfit-half-square-triangle-throw": {
    title: "Plan the half-square-triangle grid before buying fabric",
    paragraphs: [
      "A half-square-triangle throw is easiest to control when the plan separates finished block size, unfinished trim size, and raw square size. The finished size describes the block after it is sewn into the quilt. The unit must be larger while it is being assembled so the outer seam allowances remain available, and the starting squares need additional room for the diagonal seam and trimming. Record all three values instead of treating one number as interchangeable.",
      "Next, choose the quilt grid. Multiply columns by rows to get the number of finished HST units, then translate the color layout into fabric pairs. If a two-at-a-time method is used, each paired set produces two mirrored units; an odd color count therefore needs a deliberate extra pair or a layout revision. In QuiltFit, place the units into the actual row-and-column arrangement before calculating yardage so the estimate reflects the design rather than a generic block total.",
      "Make two or four test units with the intended fabric, thread, pressing direction, and trimming ruler. Measure them only after pressing. If they finish small or distorted, adjust the starting-square allowance or sewing setup before cutting the full batch. The same test confirms contrast and orientation: a strong pair on the cutting table can read very differently once repeated across an entire throw. Keep a few spare units in the plan for trimming errors and final layout substitutions.",
      "Lay out the finished test units in both planned orientations and photograph the preferred arrangement. Add row labels before stacking the pieces, especially when the design uses directional prints or a gradient. Pressing direction also belongs in the plan: alternating seam direction between neighboring rows can make intersections easier to nest, while open seams may suit a different quilting workflow. The important point is consistency across the batch and a written reference that survives movement from cutting table to sewing machine."
    ],
    checks: [
      "Label finished, unfinished, and starting dimensions separately.",
      "Convert the visual grid into color-pair counts before calculating yardage.",
      "Test, press, and trim sample units before batch cutting."
    ]
  },
  "tile-waste-estimation-by-pattern": {
    title: "Estimate layout loss separately from breakage and attic stock",
    paragraphs: [
      "Tile waste is not one universal percentage. Begin with the net tiled area, then model the layout loss created by the chosen pattern. A straight layout usually creates offcuts at room edges; diagonal, herringbone, and offset layouts can create more direction-specific pieces that are harder to reuse. Sketch the module across the room dimensions, mark the perimeter cuts, and identify which offcuts can return on the opposite side before adding any contingency.",
      "Keep three quantities separate in the worksheet: pattern and perimeter loss, installation breakage, and unopened matching stock reserved for future repair. Combining them into a single unexplained allowance makes it impossible to review the order later. For a 100-square-foot room, for example, first calculate the whole and partial tiles required by the dry layout. Then add a small, documented number of replacements for cuts or damage and a separately labeled quantity to retain after installation. Convert the result into full boxes only after checking the manufacturer's pieces-per-box coverage.",
      "Before ordering, dry-lay a representative row through the room's most visible axis and around one difficult obstruction. Move the starting line if the first plan creates narrow slivers or an awkward repeat at a doorway. Record dye lot, caliber, box coverage, and return policy with the estimate. That evidence makes the allowance defensible and reduces the temptation to solve a poor layout simply by buying a much larger blanket percentage.",
      "List trim pieces separately from field tile. Bullnose, edge profiles, mosaics, and threshold pieces may have different dimensions, box quantities, and reuse rules, so their waste cannot be inferred from the field-tile area. Door jambs, niches, drains, and valve penetrations should also be counted as specific cuts in the layout review. A short cut schedule for these interruptions exposes risky pieces early and shows whether an offcut is genuinely reusable or only looks large enough on paper."
    ],
    checks: [
      "Map edge cuts and reusable offcuts for the actual pattern.",
      "Track layout loss, breakage, and repair stock as separate line items.",
      "Round to full boxes only after verifying printed box coverage and lot details."
    ]
  }
};

function indexRecoveryPanel(article) {
  const detail = indexRecoveryDetails[article.slug];
  if (!detail) return "";

  return `<section class="article-application-panel index-recovery-panel">
        <p class="eyebrow">Worked planning method</p>
        <h2>${escapeHtml(detail.title)}</h2>
        ${detail.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        <h3>Verification before the full batch</h3>
        <ul>${detail.checks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>`;
}

function performanceResponsePanel(article) {
  const detail = performanceResponseDetails[article.slug];
  if (!detail) return "";

  return `
      <section class="article-application-panel">
        <p class="eyebrow">${escapeHtml(detail.kicker)}</p>
        <h2>${escapeHtml(detail.title)}</h2>
        <p>${escapeHtml(detail.body)}</p>
        <div class="related-grid">${detail.links
          .map(([href, title, description]) => `<a href="${href}"><span>Recommended next step</span><strong>${escapeHtml(title)}</strong><em>${escapeHtml(description)}</em></a>`)
          .join("")}</div>
      </section>`;
}

function deepDiveFigure(article) {
  const detail = article.deepDive;
  if (!detail?.figureTitle) return "";
  const labels = detail.figureStats || [];
  if (article.category === "Tinnitus") {
    return tinnitusDeepFigure(article, labels);
  }
  if (article.category === "PDF Scan") {
    return pdfScanDeepFigure(article, labels);
  }

  return `<section class="deep-figure-section">
        <div class="deep-figure-copy">
          <p class="eyebrow">Visual model</p>
          <h2>${escapeHtml(detail.figureTitle)}</h2>
          <p>${escapeHtml(detail.figureCaption || "")}</p>
        </div>
        <figure class="deep-layout-figure ${escapeHtml(article.accent)}">
          <div class="sheet-diagram" aria-hidden="true">
            <span class="sheet-part part-a">A</span>
            <span class="sheet-part part-b">B</span>
            <span class="sheet-part part-c">C</span>
            <span class="sheet-part part-d">D</span>
            <span class="sheet-offcut offcut-one">usable offcut</span>
            <span class="sheet-offcut offcut-two">scrap</span>
            <span class="kerf-line kerf-one"></span>
            <span class="kerf-line kerf-two"></span>
          </div>
          <figcaption>${escapeHtml(detail.figureCaption || "")}</figcaption>
          <div class="deep-stat-row">${labels.map(([value, label]) => `<span><strong>${escapeHtml(value)}</strong><em>${escapeHtml(label)}</em></span>`).join("")}</div>
        </figure>
      </section>`;
}

function pdfScanVisualVariant(article) {
  const variants = {
    "best-pdf-scanner-app-iphone-private-documents": "capture",
    "ocr-pdf-scanner-searchable-documents-guide": "ocr",
    "scan-to-pdf-workflow-receipts-invoices-signatures-lock": "workflow"
  };
  return variants[article.slug] || "capture";
}

function pdfScanDeepModel(article) {
  const variant = pdfScanVisualVariant(article);
  const models = {
    capture: `<div class="pdf-capture-stage">
            <span class="pdf-phone-shell">
              <span class="pdf-phone-speaker"></span>
              <span class="pdf-camera-frame">
                <span class="pdf-page-shape">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
                <span class="pdf-scan-beam"></span>
                <span class="pdf-corner corner-one"></span>
                <span class="pdf-corner corner-two"></span>
                <span class="pdf-corner corner-three"></span>
                <span class="pdf-corner corner-four"></span>
              </span>
            </span>
            <span class="pdf-side-note note-a">Edge detect</span>
            <span class="pdf-side-note note-b">Private PDF</span>
          </div>`,
    ocr: `<div class="pdf-ocr-stage">
            <span class="pdf-doc-card">
              <span class="ocr-badge">OCR</span>
              <span class="ocr-photo-block"></span>
              <span class="ocr-line line-one"></span>
              <span class="ocr-line line-two"></span>
              <span class="ocr-line line-three"></span>
              <span class="ocr-highlight"></span>
            </span>
            <span class="pdf-search-panel">
              <span>Searchable PDF</span>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </div>`,
    workflow: `<div class="pdf-workflow-stage">
            <span class="pdf-flow-step step-scan">Scan</span>
            <span class="pdf-flow-step step-review">Review</span>
            <span class="pdf-flow-step step-sign">Sign</span>
            <span class="pdf-flow-step step-lock">Lock</span>
            <span class="pdf-secure-card">
              <span class="pdf-lock-mark"></span>
              <span>Private PDF</span>
            </span>
          </div>`
  };
  return models[variant] || models.capture;
}

function pdfScanDeepFigure(article, labels) {
  const detail = article.deepDive;
  const variant = pdfScanVisualVariant(article);

  return `<section class="deep-figure-section">
        <div class="deep-figure-copy">
          <p class="eyebrow">Visual model</p>
          <h2>${escapeHtml(detail.figureTitle)}</h2>
          <p>${escapeHtml(detail.figureCaption || "")}</p>
        </div>
        <figure class="deep-layout-figure pdf-scan-deep-figure pdf-scan-deep-${variant} ${escapeHtml(article.accent)}">
          <div class="pdf-scan-deep-model" aria-hidden="true">${pdfScanDeepModel(article)}</div>
          <figcaption>${escapeHtml(detail.figureCaption || "")}</figcaption>
          <div class="deep-stat-row">${labels.map(([value, label]) => `<span><strong>${escapeHtml(value)}</strong><em>${escapeHtml(label)}</em></span>`).join("")}</div>
        </figure>
      </section>`;
}

function tinnitusVisualVariant(article) {
  const variants = {
    "tinnitus-relief-app-sound-masking-night-guide": "night",
    "white-noise-tinnitus-sleep-sound-app": "noise",
    "why-tinnitus-feels-louder-at-night-sleep-masking": "sleep",
    "offline-tinnitus-app-privacy-on-device-sound-masking": "privacy",
    "frequency-matching-notch-filter-tinnitus-personalization": "frequency"
  };
  return variants[article.slug] || "night";
}

function tinnitusArticleVisual(article, articleIndex) {
  const variant = tinnitusVisualVariant(article);
  const number = String(articleIndex + 1).padStart(2, "0");
  const images = {
    night: {
      src: "https://upload.wikimedia.org/wikipedia/commons/3/35/Girl_in_headphones_%28cropped%29.jpg",
      alt: "Person wearing headphones for a calm tinnitus sound masking routine",
      label: "Night relief"
    },
    noise: {
      src: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Rain_on_window_%28Unsplash%29.jpg",
      alt: "Rain on a window for white noise and sleep sound masking",
      label: "Rain and white noise"
    },
    sleep: {
      src: "https://upload.wikimedia.org/wikipedia/commons/c/cb/A_Bedroom_with_a_wooden_bed.jpg",
      alt: "Quiet bedroom setting for nighttime tinnitus awareness",
      label: "Sleep and silence"
    },
    privacy: {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Smartphone_lock_screen_enter_PIN.jpg",
      alt: "Smartphone lock screen representing offline private on-device sound masking",
      label: "Offline privacy"
    },
    frequency: {
      src: "https://upload.wikimedia.org/wikipedia/commons/f/f1/API_Console_-_VU_Meter_Bridge%2C_API560_10_Band_EQ%2C_API550A_3_Band_EQ_%282017-01-05_19.45.22_piqsels.com_en%29.jpg",
      alt: "Audio equalizer controls representing frequency matching and notch filtering",
      label: "Frequency tuning"
    }
  };
  const image = images[variant] || images.night;

  return `<figure class="blog-article-visual tinnitus-photo-visual tinnitus-photo-${variant} visual-${number}">
          <img src="${image.src}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async">
          <figcaption>${escapeHtml(image.label)}</figcaption>
        </figure>`;
}

function articlePhotoVisual(article, articleIndex, { card = false } = {}) {
  const number = String(articleIndex + 1).padStart(2, "0");
  const image = article.image;
  if (image.kind === "diagram") {
    return `<figure class="article-wood-photo${card ? "" : " article-wood-photo-hero"}">
          <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt || article.title)}" width="${image.width}" height="${image.height}" style="aspect-ratio: auto; object-fit: contain;" ${card ? 'loading="lazy"' : 'loading="eager" fetchpriority="high"'} decoding="async">
          <figcaption>${escapeHtml(image.label || article.category)}</figcaption>
        </figure>`;
  }
  return `<figure class="blog-article-visual blog-photo-visual visual-${number}">
          <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt || article.title)}" loading="lazy" decoding="async">
          <figcaption>${escapeHtml(image.label || article.category)}</figcaption>
        </figure>`;
}

function tinnitusDeepModel(article) {
  const variant = tinnitusVisualVariant(article);
  const models = {
    night: `<div class="masking-contrast">
            <span class="contrast-before">Silent room</span>
            <span class="contrast-after">Sound layer</span>
            <span class="contrast-line"></span>
          </div>
          <div class="masking-flow">
            <span>Open app</span>
            <span>Choose preset</span>
            <span>Set timer</span>
          </div>`,
    noise: `<div class="noise-choice-grid">
            <span class="noise-card white">White</span>
            <span class="noise-card pink">Pink</span>
            <span class="noise-card brown">Brown</span>
            <span class="noise-card rain">Rain</span>
          </div>
          <div class="noise-wave-row">
            <span></span>
            <span></span>
            <span></span>
          </div>`,
    sleep: `<div class="awareness-loop">
            <span>Silence</span>
            <span>Notice</span>
            <span>Stress</span>
            <span>Mask</span>
          </div>
          <div class="sleep-softener">
            <span></span>
            <span></span>
            <span></span>
          </div>`,
    privacy: `<div class="local-stack">
            <span class="local-phone">iPhone</span>
            <span class="local-lock">Local</span>
            <span class="local-chip">No cloud</span>
            <span class="local-chip">No account</span>
          </div>`,
    frequency: `<div class="personalization-ladder">
            <span>Mask</span>
            <span>Tune</span>
            <span>Notch</span>
          </div>
          <div class="notch-curve">
            <span class="notch-curve-line"></span>
            <span class="notch-dip"></span>
          </div>`
  };
  return models[variant] || models.night;
}

function tinnitusDeepFigure(article, labels) {
  const detail = article.deepDive;
  const variant = tinnitusVisualVariant(article);

  return `<section class="deep-figure-section">
        <div class="deep-figure-copy">
          <p class="eyebrow">Visual model</p>
          <h2>${escapeHtml(detail.figureTitle)}</h2>
          <p>${escapeHtml(detail.figureCaption || "")}</p>
        </div>
        <figure class="deep-layout-figure tinnitus-deep-figure tinnitus-deep-${variant} ${escapeHtml(article.accent)}">
          <div class="tinnitus-deep-model" aria-hidden="true">${tinnitusDeepModel(article)}</div>
          <figcaption>${escapeHtml(detail.figureCaption || "")}</figcaption>
          <div class="deep-stat-row">${labels.map(([value, label]) => `<span><strong>${escapeHtml(value)}</strong><em>${escapeHtml(label)}</em></span>`).join("")}</div>
        </figure>
      </section>`;
}

function deepComparison(article) {
  const detail = article.deepDive;
  if (!detail?.comparisonRows?.length) return "";
  const columns = detail.comparisonColumns || ["Option", "Best for", "Limit", "Decision"];

  return `<section class="deep-compare-section">
        <p class="eyebrow">Compare</p>
        <h2>${escapeHtml(detail.comparisonTitle || "Workflow comparison")}</h2>
        <div class="deep-table-wrap">
          <table class="deep-compare-table">
            <thead><tr>${columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr></thead>
            <tbody>${detail.comparisonRows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </section>`;
}

function deepFaq(article) {
  const faqs = article.deepDive?.faqs || [];
  if (!faqs.length) return "";

  return `<section class="deep-faq-section">
        <p class="eyebrow">FAQ</p>
        <h2>Common questions</h2>
        <div class="deep-faq-grid">${faqs.map(([question, answer]) => `<div class="deep-faq-item"><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></div>`).join("")}</div>
      </section>`;
}

function deepSources(article) {
  const sources = article.deepDive?.sources || [];
  if (!sources.length) return "";

  return `<section class="deep-sources-section">
        <p class="eyebrow">Sources</p>
        <h2>Data and references</h2>
        <div class="deep-source-grid">${sources.map(([label, href, note]) => {
          const rel = /^https?:\/\//.test(href) ? ' rel="nofollow noopener"' : "";
          return `<a href="${escapeHtml(href)}"${rel}><strong>${escapeHtml(label)}</strong><span>${escapeHtml(note)}</span></a>`;
        }).join("")}</div>
      </section>`;
}

// Inline SVG bar chart — vector, zero external assets, no copyright risk.
// chart = { title, caption, unit, bars: [[label, value], ...], source? }
// Renders one inline SVG bar chart (vector, no external assets).
function renderBarChart(chart, accent, number) {
  if (!chart?.bars?.length) return "";
  const bars = chart.bars;
  const chartId = `chart${number}`;
  const max = Math.max(...bars.map(([, v]) => Number(v) || 0)) || 1;
  const W = 720, H = 300, padL = 44, padR = 16, padT = 16, padB = 54;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const slot = plotW / bars.length;
  const barW = Math.min(72, slot * 0.6);

  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + plotH - f * plotH;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" class="chart-grid"/>` +
      `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" class="chart-axis" text-anchor="end">${Math.round(f * max)}</text>`;
  }).join("");

  const rects = bars.map(([label, value], i) => {
    const v = Number(value) || 0;
    const h = (v / max) * plotH;
    const x = padL + i * slot + (slot - barW) / 2;
    const y = padT + plotH - h;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" rx="4" class="chart-bar chart-bar-c${i % 6}"/>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="chart-value" text-anchor="middle">${escapeHtml(String(value))}${chart.unit ? escapeHtml(chart.unit) : ""}</text>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${(H - padB + 20).toFixed(1)}" class="chart-label" text-anchor="middle">${escapeHtml(label)}</text>`;
  }).join("");

  return `<figure class="deep-chart-figure ${escapeHtml(accent)}">
          <figcaption class="chart-title">${escapeHtml(chart.title)}</figcaption>
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${chartId}-t ${chartId}-d" preserveAspectRatio="xMidYMid meet">
            <title id="${chartId}-t">${escapeHtml(chart.title)}</title>
            <desc id="${chartId}-d">${escapeHtml(chart.caption || chart.title)} Values: ${bars.map(([l, v]) => `${escapeHtml(l)} ${escapeHtml(String(v))}${chart.unit ? escapeHtml(chart.unit) : ""}`).join(", ")}.</desc>
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" class="chart-axis-line"/>
            <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" class="chart-axis-line"/>
            ${grid}
            ${rects}
          </svg>
          ${chart.caption ? `<figcaption>${escapeHtml(chart.caption)}</figcaption>` : ""}
        </figure>`;
}

// Supports article.charts (array, multiple charts) or article.chart (single).
function chartFigure(article) {
  const valid = chartsFor(article);
  if (!valid.length) return "";
  const accent = article.accent || "cutlist";
  return `<section class="deep-chart-section">
        <p class="eyebrow">Data charts</p>
        <div class="deep-chart-grid">${valid.map((c, i) => renderBarChart(c, accent, chartNumbers.get(article)[i])).join("")}</div>
      </section>`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function usesWoodworkingImages(article) {
  return article.category === "CutList" || article.category === "Stairs";
}

function woodworkingArticleFigure(article, offset = 0, placement = "inline") {
  if (!usesWoodworkingImages(article)) return "";
  const topic = `${article.slug} ${article.title} ${article.description}`;
  const image = woodworkingImageFor(topic, offset);
  // Keep the true hero on the critical path. Supporting images remain lazy and
  // low priority so they cannot compete with the hero on constrained networks.
  const loading = placement === "hero"
    ? 'loading="eager" fetchpriority="high"'
    : 'loading="lazy" fetchpriority="low"';
  return `<figure class="article-wood-photo article-wood-photo-${placement}">
          ${woodworkingPicture(`<img src="${escapeHtml(image.src)}" srcset="${escapeHtml(image.src.replace(/\.webp$/, "-480.webp"))} 480w, ${escapeHtml(image.src)} 960w" sizes="(max-width: 760px) calc(100vw - 32px), 760px" width="960" height="720" alt="${escapeHtml(`${image.alt} for ${article.title}`)}" ${loading} decoding="async">`, image.src)}
          <figcaption>${escapeHtml(image.caption)}</figcaption>
        </figure>`;
}

function blogArticleSections(article) {
  return article.sections.map(([heading, body], index) => {
    const section = `<section><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(body)}</p></section>`;
    const image = index === 1 ? woodworkingArticleFigure(article, 1) : "";
    return image ? `${section}\n      ${image}` : section;
  }).join("\n      ");
}

function header(active = "Blogs") {
  return `<div data-site-header></div>`;
}

function footer() {
  return `<div data-site-footer></div>`;
}

function head({ title, description, canonical, ogType = "website", jsonLd = "", preloadImage = "", runtime = "app" }) {
  const runtimes = (Array.isArray(runtime) ? runtime : [runtime])
    .map((name) => `  <script defer src="/assets/${name}.js"></script>`)
    .join("\n");
  const preload = !preloadImage
    ? ""
    : preloadImage.startsWith("/assets/images/woodworking/")
      ? `  ${woodworkingPreload(preloadImage)}\n`
      : `  <link rel="preload" as="image" href="${escapeHtml(preloadImage)}" fetchpriority="high">\n`;
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="application/rss+xml" title="WoodCutTool Blog" href="/feed.xml">
  ${ogTags({ title, description, canonical, type: ogType })}
  ${jsonLd}
  <link rel="icon" href="/favicon.ico?v=rounded-mask-20260619" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png?v=rounded-mask-20260619">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png?v=rounded-mask-20260619">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png?v=rounded-mask-20260619">
  <link rel="manifest" href="/site.webmanifest?v=rounded-mask-20260619">
  <meta name="theme-color" content="#1e2a23">
${preload}  <style>.mega-menu{display:none}</style>
  <link rel="stylesheet" href="/assets/editorial.css">
  <script defer src="/assets/site-chrome.js"></script>
${runtimes}
</head>`;
}

function getArticleIndex(article) {
  return visualPositions.get(article.slug) ?? -1;
}

function articleHeroImage(article) {
  if (article.image?.src) return article.image.src;
  if (!usesWoodworkingImages(article)) return "";
  return woodworkingImageFor(`${article.slug} ${article.title} ${article.description}`, 0).src;
}

function articleVisual(article, { card = false } = {}) {
  const articleIndex = Math.max(0, getArticleIndex(article));
  if (article.image) {
    return articlePhotoVisual(article, articleIndex, { card });
  }
  if (article.category === "Tinnitus") {
    return tinnitusArticleVisual(article, articleIndex);
  }
  if (card && usesWoodworkingImages(article)) {
    const image = woodworkingImageFor(`${article.slug} ${article.title} ${article.description}`, 0);
    return `<figure class="blog-article-visual blog-wood-cover ${article.accent}">
          <img src="${escapeHtml(image.src)}" srcset="${escapeHtml(image.src.replace(/\.webp$/, "-480.webp"))} 480w, ${escapeHtml(image.src)} 960w" sizes="(max-width: 760px) calc(100vw - 32px), 360px" width="960" height="720" alt="" loading="lazy" decoding="async">
        </figure>`;
  }
  if (!card && usesWoodworkingImages(article)) {
    return woodworkingArticleFigure(article, 0, "hero");
  }
  const pattern = getVisualPattern(articleIndex);
  const style = `--visual-cols: ${pattern.cols}; --visual-rows: ${pattern.rows}; --visual-bg: ${pattern.bg};`;
  const cells = pattern.cells
    .map(([area, color]) => `<span style="grid-area: ${area}; background: ${color};"></span>`)
    .join("");

  return `<div class="blog-article-visual ${article.accent} visual-${String(articleIndex + 1).padStart(2, "0")}" style="${style}" aria-hidden="true">${cells}</div>`;
}

function articleCard(article) {
  const articleIndex = Math.max(0, getArticleIndex(article));
  const searchText = [article.title, article.description, article.category, article.kicker, article.readTime, article.slug].join(" ");
  return `<article class="blog-card ${article.accent}" data-blog-card data-blog-category="${escapeHtml(article.category)}" data-blog-search="${escapeHtml(searchText.toLowerCase())}">
        <a href="/blog/${article.slug}/" aria-label="Read ${escapeHtml(article.title)}">
          <span class="blog-card-number">${String(articleIndex + 1).padStart(2, "0")}</span>
          <span class="blog-card-category">${escapeHtml(article.category)}</span>
          ${articleVisual(article, { card: true })}
          <h2>${escapeHtml(article.title)}</h2>
          <p>${escapeHtml(article.description)}</p>
          <span class="blog-card-meta">${escapeHtml(article.kicker)} · ${escapeHtml(readTimeLabel(article.readTime))}</span>
        </a>
      </article>`;
}

function topicPreviewCard(article) {
  const searchText = [article.title, article.description, article.category, article.kicker, article.readTime, article.slug].join(" ");
  return `<article class="blog-card blog-topic-card ${article.accent}" data-blog-card data-blog-category="${escapeHtml(article.category)}" data-blog-search="${escapeHtml(searchText.toLowerCase())}">
        <a href="/blog/${article.slug}/" aria-label="Read ${escapeHtml(article.title)}">
          <span class="blog-topic-visual" aria-hidden="true"></span>
          <span class="blog-card-category">${escapeHtml(article.category)}</span>
          <h3>${escapeHtml(article.title)}</h3>
          <span class="blog-card-meta">${escapeHtml(article.kicker)} · ${escapeHtml(readTimeLabel(article.readTime))}</span>
        </a>
      </article>`;
}

const BLOG_SECTION_CARD_LIMIT = 1;
const BLOG_INDEX_JSONLD_LIMIT = 40;

function categoryArticles(category) {
  return articles.filter((article) => article.category === category);
}

function categoryPreview(category) {
  const matches = categoryArticles(category);
  const visible = matches.slice(-BLOG_SECTION_CARD_LIMIT).reverse().map(topicPreviewCard).join("\n        ");
  const remaining = matches.length - BLOG_SECTION_CARD_LIMIT;
  const moreLink = remaining > 0
    ? `\n        <a class="blog-section-more" href="/blog/archive/#${topicId(category)}">Browse all ${matches.length} ${escapeHtml(category)} articles</a>`
    : "";
  return `${visible}${moreLink}`;
}

function directoryLink(article) {
  const articleIndex = Math.max(0, getArticleIndex(article));
  const searchText = [article.title, article.description, article.category, article.kicker, article.slug].join(" ");
  return `<a href="/blog/${article.slug}/" data-blog-directory-item data-blog-category="${escapeHtml(article.category)}" data-blog-search="${escapeHtml(searchText.toLowerCase())}">
              <span>${String(articleIndex + 1).padStart(2, "0")}</span>
              <strong>${escapeHtml(article.title)}</strong>
              <em>${escapeHtml(article.category)}</em>
            </a>`;
}

function generatedAppBlogSections() {
  return appBlogDefinitions
    .map((config) => `<section class="blog-section" id="${config.sectionId}" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">${escapeHtml(config.category)}</p><h2>${escapeHtml(config.sectionDescription)}</h2></div>
      <div class="blog-grid">${categoryPreview(config.category)}</div>
    </section>`)
    .join("\n\n    ");
}

function blogIndexJsonLd() {
  const itemListElement = articles.slice(-BLOG_INDEX_JSONLD_LIMIT).reverse().map((article, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: article.title,
    url: `https://woodcuttool.com/blog/${article.slug}/`
  }));
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://woodcuttool.com/blog/#collection",
        name: "WoodCutTool Blog",
        url: "https://woodcuttool.com/blog/",
        description: "Guides for plywood cut lists, woodworking calculators, maker apps, labeling, scanning, audio tools, shift calendars, QuiltFit, tile, and stairs.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://woodcuttool.com/blog/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://woodcuttool.com/" },
          { "@type": "ListItem", position: 2, name: "Blogs", item: "https://woodcuttool.com/blog/" }
        ]
      }
    ]
  };
  return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>`;
}

function blogIndex() {
  const featured = ["CutList", "Stairs", "Tile", "QuiltFit"]
    .map((category) => categoryArticles(category).at(-1))
    .filter(Boolean);
  const categories = [
    ["CutList", "cutlist"],
    ["QuiltFit", "quiltfit"],
    ["Stairs", "stairs"],
    ["Tile", "tile"],
    ["PDF Scan", "pdf-scan"],
    ["SnapReceipt", "snapreceipt"],
    ["Labelary", "snaplabel"],
    ["Private Meeting", "private-meeting"],
    ["Speaker Tools", "speaker-tools"],
    ["Work Shift", "work-shift"],
    ["FridgeTrack", "fridgetrack"],
    ["Pantry Label", "pantry-label"],
    ["Address Label", "address-label"],
    ["SnapQR", "snapqr"],
    ...appBlogDefinitions.map((config) => [config.category, config.sectionId]),
    ["Cadenza", "cadenza"],
    ["Tinnitus", "tinnitus"],
    ["Atomic Clock", "atomic-clock"],
    ["Tech", "tech"]
  ];
  const categoryLinks = categories
    .map(([label, id]) => {
      const count = articles.filter((article) => article.category === label).length;
      return `<a href="#${id}" data-blog-category-link="${escapeHtml(label)}"><span>${label}</span><strong data-blog-category-count>${count}</strong></a>`;
    })
    .join("\n          ");

  return `<!doctype html>
<html lang="en">
${head({
    title: "WoodCutTool Blog | CutList, Maker Apps & Project Guides",
    description: "Guides for plywood cut lists, woodworking calculators, maker apps, labeling, scanning, audio tools, shift calendars, QuiltFit, tile, and stairs.",
    canonical: "https://woodcuttool.com/blog/",
    jsonLd: blogIndexJsonLd(),
    runtime: ["content-page", "blog-index"]
  })}
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Blogs")}
  <main id="main" class="blog-home" data-blog-index data-blog-count="${articles.length + oldGuides.length}">
    <div class="blog-shell">
      <aside class="blog-directory" aria-label="Blog directory">
        <details class="blog-directory-panel" data-blog-directory-panel>
          <summary class="blog-directory-summary">
            <span>
              <span class="eyebrow">Directory</span>
              <strong>Find articles faster.</strong>
            </span>
            <span class="blog-directory-count">${articles.length + oldGuides.length} articles</span>
          </summary>
          <div class="blog-directory-content">
          <label class="blog-search">
            <span>Search the library</span>
            <input type="search" data-blog-search-input autocomplete="off" placeholder="Search plywood, cabinets, stairs, apps...">
          </label>
          <nav class="blog-directory-nav" aria-label="Blog topic shortcuts">
            ${categoryLinks}
            <a href="#core-guides" data-blog-category-link="Classic guide"><span>Guides</span><strong data-blog-category-count>${oldGuides.length}</strong></a>
          </nav>
          <div class="blog-directory-status" data-blog-search-status>${articles.length + oldGuides.length} articles</div>
          <div class="blog-directory-list" id="blog-directory-list" data-blog-search-results aria-label="Article search results">
            <a href="/blog/archive/"><span>All</span><strong>Browse the complete article archive</strong><em>${articles.length + oldGuides.length} articles</em></a>
          </div>
          <p class="blog-search-empty" data-blog-search-empty hidden>No matching articles.</p>
          </div>
        </details>
      </aside>

      <div class="blog-main">
        <section class="blog-hero">
      <div class="blog-hero-copy">
        <p class="breadcrumb"><a href="/">Home</a> / Blogs</p>
        <p class="eyebrow">Industry research library</p>
        <h1>Practical guides for CutList projects and maker workflows.</h1>
        <p class="lead">Browse focused articles on plywood cut lists, woodworking calculators, maker apps, labeling, scanning, audio tools, shift calendars, QuiltFit planning, tile layouts, and stair stringer geometry.</p>
      </div>
      <div class="blog-console" aria-label="Blog topic map">
        <div class="console-top"><span></span><span></span><span></span></div>
        <div class="console-grid" aria-hidden="true">
          <span class="cut"></span><span class="quilt"></span><span class="stairs"></span><span class="tile"></span>
          <span class="tile"></span><span class="cut"></span><span class="quilt"></span><span class="stairs"></span>
          <span class="stairs"></span><span class="tile"></span><span class="cut"></span><span class="quilt"></span>
        </div>
        <div class="console-stats">
          <strong>${articles.length}</strong><span>research briefs</span>
          <strong>${categories.length}</strong><span>topic areas</span>
        </div>
      </div>
    </section>

    <section class="blog-strip" aria-label="Blog categories">
      <a href="#cutlist">CutList</a>
      <a href="#quiltfit">QuiltFit</a>
      <a href="#stairs">Stairs</a>
      <a href="#tile">Tile</a>
      <a href="#pdf-scan">PDF Scan</a>
      <a href="#snapreceipt">SnapReceipt</a>
      <a href="#snaplabel">Labelary</a>
      <a href="#private-meeting">Private Meeting</a>
      <a href="#speaker-tools">Speaker Tools</a>
      <a href="#work-shift">Work Shift</a>
      <a href="#fridgetrack">FridgeTrack</a>
      <a href="#pantry-label">Pantry Label</a>
      <a href="#address-label">Address Label</a>
      <a href="#snapqr">SnapQR</a>
      ${appBlogDefinitions.map((config) => `<a href="#${config.sectionId}">${escapeHtml(config.category)}</a>`).join("\n      ")}
      <a href="#cadenza">Cadenza</a>
      <a href="#tinnitus">Tinnitus</a>
      <a href="#tech">Tech</a>
    </section>

    <section class="blog-featured-block" aria-labelledby="blog-featured-title">
      <div class="blog-collection-head">
        <div><p class="eyebrow">Featured reads</p><h2 id="blog-featured-title">Start with the latest practical guides.</h2></div>
        <a href="/blog/archive/">View all ${articles.length + oldGuides.length} articles <span aria-hidden="true">→</span></a>
      </div>
      <div class="blog-featured" aria-label="Featured blog articles" data-blog-featured>
        ${featured.map(articleCard).join("\n        ")}
      </div>
    </section>

    <section class="blog-featured-block" aria-labelledby="blog-layouts-title">
      <div class="blog-collection-head">
        <div><p class="eyebrow">Editable examples</p><h2 id="blog-layouts-title">Check a cut list with your measurements</h2></div>
        <a href="/plywood-cut-calculator/">Open the plywood calculator →</a>
      </div>
      <div class="blog-layout-list">
        ${Object.entries(layoutCases).map(([slug, item]) => `<a href="/blog/${slug}/#worked-layout"><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.title)}</strong></a>`).join("\n        ")}
      </div>
    </section>

    <section class="blog-topic-intro" aria-labelledby="blog-topic-title">
      <p class="eyebrow">Browse by topic</p>
      <h2 id="blog-topic-title">Latest guidance from every collection.</h2>
      <p>Open a recent guide, or jump to the full filtered directory for that topic.</p>
    </section>

    <div class="blog-topic-grid">
    <section class="blog-section" id="cutlist" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">CutList</p><h2>Sheet optimization and shop workflow.</h2></div>
      <div class="blog-grid">${categoryPreview("CutList")}</div>
    </section>

    <section class="blog-section" id="quiltfit" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">QuiltFit</p><h2>Digital quilt planning and fabric decisions.</h2></div>
      <div class="blog-grid">${categoryPreview("QuiltFit")}</div>
    </section>

    <section class="blog-section" id="stairs" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Stairs</p><h2>Stringer geometry, comfort, and remodel planning.</h2></div>
      <div class="blog-grid">${categoryPreview("Stairs")}</div>
    </section>

    <section class="blog-section" id="tile" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Tile</p><h2>Tile layout, waste, joints, and wet-area planning.</h2></div>
      <div class="blog-grid">${categoryPreview("Tile")}</div>
    </section>

    <section class="blog-section" id="pdf-scan" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">PDF Scan</p><h2>Private document scanning, OCR, scan to PDF workflows, signatures, and file organization.</h2></div>
      <div class="blog-grid">${categoryPreview("PDF Scan")}</div>
    </section>

    <section class="blog-section" id="snapreceipt" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">SnapReceipt</p><h2>Receipt tracking, mileage logs, and private expense records for contractors, makers, and small business.</h2></div>
      <div class="blog-grid">${categoryPreview("SnapReceipt")}</div>
    </section>

    <section class="blog-section" id="snaplabel" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Labelary</p><h2>AI photo label making, printable labels, batch labels, and organization workflows.</h2></div>
      <div class="blog-grid">${categoryPreview("Labelary")}</div>
    </section>

    <section class="blog-section" id="private-meeting" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Private Meeting</p><h2>Private meeting transcription, speaker labels, offline notes, interviews, lectures, and voice-to-text workflows.</h2></div>
      <div class="blog-grid">${categoryPreview("Private Meeting")}</div>
    </section>

    <section class="blog-section" id="speaker-tools" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Speaker Tools</p><h2>Frequency generation, stereo channel checks, speaker placement, low-frequency tones, and reference sound level workflows.</h2></div>
      <div class="blog-grid">${categoryPreview("Speaker Tools")}</div>
    </section>

    <section class="blog-section" id="work-shift" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Work Shift</p><h2>Rotating shifts, 6x2 schedules, day-off planning, private roster calendars, and shift-worker workflows.</h2></div>
      <div class="blog-grid">${categoryPreview("Work Shift")}</div>
    </section>

    <section class="blog-section" id="fridgetrack" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">FridgeTrack</p><h2>Fridge inventory, expiration reminders, freezer tracking, meal planning, and private kitchen records.</h2></div>
      <div class="blog-grid">${categoryPreview("FridgeTrack")}</div>
    </section>

    <section class="blog-section" id="pantry-label" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Pantry Label</p><h2>Printable pantry labels, expiry date labels, freezer labels, no-login kitchen organization, and label templates.</h2></div>
      <div class="blog-grid">${categoryPreview("Pantry Label")}</div>
    </section>

    <section class="blog-section" id="address-label" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Address Label</p><h2>Mailing labels, Avery templates, return address labels, envelopes, holiday cards, and printable PDFs.</h2></div>
      <div class="blog-grid">${categoryPreview("Address Label")}</div>
    </section>

    <section class="blog-section" id="snapqr" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">SnapQR</p><h2>QR code generation, Wi-Fi QR codes, scanning history, private QR libraries, PNG export, and PDF sharing.</h2></div>
      <div class="blog-grid">${categoryPreview("SnapQR")}</div>
    </section>

    ${generatedAppBlogSections()}

    <section class="blog-section" id="cadenza" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Cadenza</p><h2>Metronome, tuner, rhythm, intonation, and private music practice workflows.</h2></div>
      <div class="blog-grid">${categoryPreview("Cadenza")}</div>
    </section>

    <section class="blog-section" id="tinnitus" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Tinnitus</p><h2>Sound masking, sleep sounds, privacy, and evidence-aware app positioning.</h2></div>
      <div class="blog-grid">${categoryPreview("Tinnitus")}</div>
    </section>

    <section class="blog-section" id="atomic-clock" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Atomic Clock</p><h2>NTP time sync, precision clock styles, and private on-device timing.</h2></div>
      <div class="blog-grid">${categoryPreview("Atomic Clock")}</div>
    </section>

    <section class="blog-section" id="tech" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Tech</p><h2>AI agents, security, infrastructure, browser compute, and practical 2026 technology workflows.</h2></div>
      <div class="blog-grid">${categoryPreview("Tech")}</div>
    </section>
    </div>

    <section class="blog-section" id="core-guides" data-blog-section>
      <div class="blog-section-head"><p class="eyebrow">Core guides</p><h2>Existing WoodCutTool guides.</h2></div>
      <div class="blog-grid legacy-guides">${oldGuides.map((guide, index) => `<article class="blog-card classic" data-blog-card data-blog-category="${guide.category}" data-blog-search="${escapeHtml([guide.title, guide.description, guide.category].join(" ").toLowerCase())}"><a href="${guide.href}"><span class="blog-card-number">G${index + 1}</span><span class="blog-card-category">${guide.category}</span><h2>${guide.title}</h2><p>${guide.description}</p><span class="blog-card-meta">Read guide</span></a></article>`).join("\n        ")}</div>
    </section>
      </div>
    </div>
  </main>
  ${footer()}
</body>
</html>
`;
}

function blogArchive() {
  const directory = readingIndex({
    label: "Filter articles by title or topic",
    placeholder: "Try drawer, closet or quilt",
    groups: blogReadingGroups(blogSearchIndex()),
  });
  const archiveJsonLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "WoodCutTool Article Archive",
    url: "https://woodcuttool.com/blog/archive/",
    mainEntity: { "@type": "ItemList", numberOfItems: articles.length + oldGuides.length },
  })}</script>`;
  return `<!doctype html>
<html lang="en">
${head({
    title: "Complete Article Archive | WoodCutTool",
    description: `Browse ${articles.length + oldGuides.length} articles by topic or title. Find cabinet plans, plywood layouts, cut lists, quilting and stair examples, and practical app guides.`,
    canonical: "https://woodcuttool.com/blog/archive/",
    jsonLd: archiveJsonLd,
    runtime: "content-page",
  })}
<body><a class="skip-link" href="#main">Skip to content</a>${header("Blogs")}
  <main id="main" class="article-shell"><article class="article-body"><p class="breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blogs</a> / Archive</p><p class="eyebrow">Complete directory</p><h1>WoodCutTool Article Archive</h1><p class="lead">Choose a topic to browse titles, or start with <a href="/blog/#blog-layouts-title">editable cut list examples</a> and try your own measurements.</p>${directory}</article></main>${footer()}
</body></html>\n`;
}

function blogSearchIndex() {
  return [
    ...articles.map((article) => ({
      title: article.title,
      url: `/blog/${article.slug}/`,
      category: article.category,
      search: [article.title, article.category, article.kicker, article.slug].join(" ").toLowerCase(),
    })),
    ...oldGuides.map((guide) => ({
      title: guide.title,
      url: guide.href,
      category: guide.category,
      search: [guide.title, guide.category].join(" ").toLowerCase(),
    })),
  ];
}

function readTimeLabel(readTime) {
  return /\bread\b/i.test(readTime) ? readTime : `${readTime} read`;
}

function articleDates(article) {
  return {
    published: article.publishedDate || null,
    modified: layoutCases[article.slug] ? "2026-12-29" : article.modifiedDate || (performanceResponseDetails[article.slug] ? "2026-07-08" : "2026-06-23")
  };
}

function formatArticleDate(isoDate, locale = "en-US") {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function articleMetaLine(article) {
  const dates = articleDates(article);
  const published = dates.published
    ? `<span>Published ${escapeHtml(formatArticleDate(dates.published))}</span>`
    : "";
  return `<div class="article-meta-line"><span>${escapeHtml(article.category)}</span>${published}<span>Updated ${escapeHtml(formatArticleDate(dates.modified))}</span><span>${escapeHtml(readTimeLabel(article.readTime))}</span></div>`;
}

function blogPostingJsonLd(article) {
  const url = `https://woodcuttool.com/blog/${article.slug}/`;
  const dates = articleDates(article);
  const graph = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    image: usesWoodworkingImages(article)
      ? `${siteUrl}${woodworkingImageFor(`${article.slug} ${article.title} ${article.description}`).src}`
      : `${siteUrl}/assets/og/woodcuttool-og.png`,
    ...(dates.published ? { datePublished: dates.published } : {}),
    dateModified: dates.modified,
    inLanguage: "en",
    articleSection: article.category,
    author: { "@type": "Organization", name: "WoodCutTool Editorial Team", url: "https://woodcuttool.com/about/" },
    publisher: {
      "@type": "Organization",
      name: "WoodCutTool",
      url: "https://woodcuttool.com/",
      logo: { "@type": "ImageObject", url: "https://woodcuttool.com/assets/icons/icon-512.png" }
    }
  };
  return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>`;
}

function relatedArticles(article, count = 4) {
  const related = [];
  const seen = new Set([article.slug]);
  const addRing = (peers, targetCount) => {
    const currentIndex = peers.findIndex((candidate) => candidate.slug === article.slug);
    if (currentIndex === -1 || peers.length < 2) return;
    for (let distance = 1; related.length < targetCount && distance < peers.length; distance += 1) {
      for (const direction of [1, -1]) {
        const candidate = peers[(currentIndex + direction * distance + peers.length) % peers.length];
        if (!candidate || seen.has(candidate.slug)) continue;
        seen.add(candidate.slug);
        related.push(candidate);
        if (related.length >= targetCount) break;
      }
    }
  };

  addRing(articles.filter((candidate) => candidate.category === article.category), Math.min(2, count));
  if (related.length < count) addRing(articles.filter((candidate) => candidate.accent === article.accent), count);
  if (related.length < count) addRing(articles, count);

  return related;
}

function articlePage(article) {
  const related = relatedArticles(article);
  const research = article.researchBrief || researchBriefs[article.slug] || fallbackResearchBrief(article);
  const planningAction = article.slug === "best-glue-for-plywood-joints"
    ? '<p><a class="button" href="/glue-up/#planner">Time a glue-up rehearsal</a></p>'
    : article.slug === "plywood-thickness-actual-vs-nominal"
      ? '<p><a class="button" href="/cabinet-cut-list-calculator/">Check cabinet parts with your thickness</a></p>'
      : "";
  const bookcaseAction = article.slug === "cutlist-bookcase-from-one-sheet"
    ? '\n          <p><a class="button" href="/cabinet-studio/?project=bookcase#cs-workspace">Use my dimensions for this bookcase</a></p>'
    : "";

  return `<!doctype html>
<html lang="en">
${head({
    title: seoTitle(article),
    description: seoDescription(article.description, article),
    canonical: `https://woodcuttool.com/blog/${article.slug}/`,
    ogType: "article",
    jsonLd: blogPostingJsonLd(article),
    preloadImage: articleHeroImage(article),
    runtime: "content-page"
  })}
<body>
  ${breadcrumbJsonLd([["Home", "/"], ["Blogs", "/blog/"], [article.title, `/blog/${article.slug}/`]])}
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Blogs")}
  <main id="main" class="article-shell blog-article-shell">
    <article class="article-body blog-article">
      <p class="breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blogs</a> / ${escapeHtml(article.category)}</p>
      <div class="blog-article-head">
        <div>
          <p class="eyebrow">${escapeHtml(article.kicker)}</p>
          <h1>${escapeHtml(article.title)}</h1>
          <p class="lead">${escapeHtml(article.description)}</p>${bookcaseAction}${planningAction}
          <p class="article-byline">By <a href="/about/">WoodCutTool Editorial Team</a> · Practical planning guidance, reviewed against the tools and workflows described on this site.</p>
          ${articleMetaLine(article)}
        </div>
        ${articleVisual(article)}
      </div>
      ${research ? `<section class="research-panel"><h2>Research Lens</h2><div class="research-grid"><div><strong>Question</strong><p>${escapeHtml(research.question)}</p></div><div><strong>Working Insight</strong><p>${escapeHtml(research.insight)}</p></div></div></section><section class="metric-panel"><h2>Decision Metrics</h2><div class="metric-pill-grid">${research.metrics.map((metric) => `<span>${escapeHtml(metric)}</span>`).join("")}</div></section>` : ""}
      ${layoutPanel(article.slug)}${deepDiveFigure(article)}
      ${blogArticleSections(article)}${indexRecoveryPanel(article)}
      ${chartFigure(article)}
      ${deepComparison(article)}
      <section class="article-checklist">
        <h2>Field Checklist</h2>
        <ul>${article.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>${performanceResponsePanel(article)}
      ${deepFaq(article)}
      ${deepSources(article)}
      ${cutlistApplicationPanel(article)}
      ${relatedToolsAndGuides(article)}
      <section class="related-articles">
        <h2>Related Articles</h2>
        <p><a href="/blog/archive/">Browse the complete article archive</a></p>
        <div class="related-grid">${related.map((item) => `<a href="/blog/${item.slug}/"><span>${escapeHtml(item.category)}</span><strong>${escapeHtml(item.title)}</strong></a>`).join("")}</div>
      </section>
    </article>
  </main>
  ${footer()}
</body>
</html>
`;
}

const minimumGeneratedBlogWords = 500;

function visibleWordCount(html) {
  const text = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--([\s\S]*?)-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:[a-z]+|#\d+|#x[0-9a-f]+);/gi, " ");
  return text.match(/[a-z0-9]+(?:[-'][a-z0-9]+)*/gi)?.length || 0;
}

function applyGeneratedBlogIndexability(html) {
  if (visibleWordCount(html) >= minimumGeneratedBlogWords) return html;
  return html.replace(
    '<meta name="robots" content="index,follow">',
    '<meta name="robots" content="noindex,follow">'
  );
}

const zhArticleTitles = {
  "plywood-waste-cost-benchmark-manual-vs-optimizer": "胶合板浪费成本基准：手工排版 vs CutList 优化器",
  "best-plywood-cutting-workflow-2026": "2026 胶合板切割工作流对比：计算器、表格、优化器还是 CNC",
  "cutlist-shop-workflow-from-bid-to-cut": "CutList 工坊流程：从报价到第一刀",
  "plywood-optimization-kerf-grain-offcuts": "胶合板优化：锯缝、纹理与余料策略",
  "cabinet-cut-list-mistakes": "浪费板材的常见橱柜切割清单错误",
  "reducing-sheet-good-waste-on-small-shops": "小型木工店如何减少板材浪费",
  "cutlist-vs-spreadsheets-for-cabinetmakers": "橱柜制作者该用 CutList 还是电子表格",
  "quiltfit-digital-quilt-planning-workflow": "现代拼布制作者的数字化 QuiltFit 规划流程",
  "fabric-yardage-estimates-with-block-layouts": "从拼布块布局估算布料用量",
  "backing-binding-batting-planning": "不用猜的背布、包边和铺棉规划",
  "quilt-project-tracking-from-sketch-to-finish": "从草图到完成的拼布项目追踪",
  "color-and-repeat-planning-for-modern-quilts": "现代拼布的色彩与重复节奏规划",
  "stair-stringer-design-rise-run-basics": "楼梯梁设计：踏步高、踏面深度与总高度",
  "comfortable-stair-layout-rules": "设计师真正会用的舒适楼梯布局规则",
  "deck-stair-stringer-field-measurements": "露台楼梯梁的现场测量方法",
  "stair-opening-planning-for-remodels": "改造项目中的楼梯洞口规划",
  "avoiding-common-stringer-layout-errors": "避免常见楼梯梁放样错误",
  "tile-layout-planning-before-install": "搅拌薄贴砂浆前的瓷砖排版规划",
  "tile-waste-estimation-by-pattern": "按铺贴图案估算瓷砖损耗",
  "large-format-tile-cut-planning": "大规格瓷砖切割规划",
  "bathroom-tile-layout-slope-and-drain": "围绕坡度与排水的浴室瓷砖排版",
  "grout-joint-layout-and-visual-balance": "美缝线布局与视觉平衡",
  "cutlist-garage-shelf-weekend-project": "用 CutList 周末完成车库置物架",
  "cutlist-bookcase-from-one-sheet": "用一张板做书柜的 CutList 规划",
  "cutlist-closet-organizer-diy": "用 CutList 规划 DIY 衣柜收纳系统",
  "cutlist-drawer-boxes-for-beginners": "新手抽屉盒：用 CutList 避免数量错误",
  "cutlist-plywood-workbench-top": "用 CutList 规划胶合板工作台面",
  "cutlist-mudroom-bench-cubbies": "DIY 玄关长凳和储物格规划",
  "cutlist-kids-toy-storage-plywood": "儿童玩具收纳家具的胶合板 CutList 流程",
  "cutlist-small-apartment-furniture": "小户型家具的 CutList 规划",
  "cutlist-backyard-planter-boxes": "后院花箱：户外板材切割规划",
  "cutlist-van-storage-camper-conversion": "房车和露营车收纳板件规划",
  "cutlist-first-plywood-project-checklist": "第一个胶合板项目的 CutList 检查清单",
  "cutlist-ocr-for-handwritten-project-notes": "用 CutList OCR 把手写笔记变成切割方案",
  "cutlist-pdf-plan-for-home-center-cuts": "为建材店或共享工坊导出 CutList PDF",
  "kitchen-cabinet-plywood-sheet-count": "厨房柜胶合板张数：实用规划方法",
  "laundry-room-cabinet-cut-list": "洗衣房柜切割清单：小型内嵌柜规划",
  "plywood-cut-list-for-client-quotes": "客户报价用胶合板切割清单",
  "quiltfit-first-baby-quilt-plan": "用 QuiltFit 规划第一条婴儿被",
  "quiltfit-tshirt-memory-quilt": "用 QuiltFit 规划 T 恤纪念被",
  "quiltfit-scrap-quilt-from-stash": "用布料库存规划碎布拼布被",
  "quiltfit-weekend-table-runner": "用 QuiltFit 做一个周末桌旗项目",
  "quiltfit-guild-challenge-project": "用 QuiltFit 管理拼布社群挑战项目",
  "quiltfit-gift-quilt-shopping-list": "礼物拼布：从想法到 QuiltFit 购物清单",
  "quiltfit-log-cabin-color-study": "用 QuiltFit 做木屋拼布色彩研究",
  "quiltfit-flying-geese-wall-hanging": "用 QuiltFit 规划飞雁壁挂拼布",
  "quiltfit-half-square-triangle-throw": "用 QuiltFit 规划半方三角盖毯",
  "quiltfit-quilt-retreat-prep": "用 QuiltFit 准备拼布营项目",
  "quiltfit-restart-unfinished-quilt-project": "用 QuiltFit 重启未完成的拼布项目",
  "quiltfit-fabric-shop-decision-workflow": "在布料店用 QuiltFit 做购买决策",
  "best-pdf-scanner-app-iphone-private-documents": "iPhone 最佳 PDF 扫描 App：私密扫描文档、收据、证件和合同",
  "ocr-pdf-scanner-searchable-documents-guide": "OCR PDF 扫描指南：把扫描件变成可搜索文档",
  "scan-to-pdf-workflow-receipts-invoices-signatures-lock": "Scan To PDF 工作流：收据、发票、签名、PDF 加锁和项目整理",
  "best-metronome-app-daily-practice-cadenza": "日常练习最佳节拍器 App：速度、Tap Tempo、重音和曲目单",
  "guitar-tuner-app-cents-a4-reference-cadenza": "吉他调音器 App 指南：音分、A4 参考音、半音阶调音和 Drone",
  "music-practice-tracker-setlist-metronome-tuner-cadenza": "音乐练习追踪流程：曲目单、速度笔记、调音和日常重复",
  "snaplabel-ai-photo-label-maker-guide": "AI 照片标签制作指南：用 Labelary 把图片变成可打印标签",
  "snaplabel-home-organization-labels": "从照片制作家庭收纳标签：储物箱、架子和食品柜",
  "snaplabel-small-business-product-labels": "小企业照片标签 App：商品标签、库存盒和可打印标签",
  "snaplabel-batch-labels-for-inventory": "从照片批量制作标签：库存和收纳的更快流程",
  "snaplabel-printable-label-workflow": "可打印标签流程：从相册到清晰标签只需几分钟",
  "private-meeting-transcriber-offline-guide": "离线会议转写指南：不上传的私密语音转文字",
  "priviscribe-speaker-labeling-meeting-notes": "会议笔记中的说话人标记：不上传也能知道谁说了什么",
  "private-interview-transcription-app": "私密采访转写 App：在设备端录音、转写和复盘",
  "lecture-transcription-app-for-students": "学生课堂转写 App：离线笔记、复盘和学习",
  "voice-notes-to-text-private-workflow": "语音备忘录转文字：想法、任务和跟进的私密流程",
  "fridgetrack-fridge-inventory-app-guide": "冰箱库存 App 指南：跟踪食物、保质期和浪费",
  "fridgetrack-food-expiration-reminders": "食物过期提醒流程：先用掉已经买回家的食材",
  "fridgetrack-meal-planning-grocery-list": "从冰箱库存做 meal plan：更少猜测的购物清单",
  "pantry-label-maker-kitchen-labels-guide": "Pantry Label Maker 指南：罐子、收纳盒和冷冻盒标签",
  "pantry-label-maker-expiry-date-labels": "Pantry 和冷冻食物的过期日期标签流程",
  "pantry-label-maker-no-login-private-labels": "无需登录的 pantry 标签 App：厨房标签也应该保持私密",
  "address-label-maker-envelope-printing-guide": "Address Label Maker 指南：打印邮寄标签、快递标签和信封",
  "avery-label-template-iphone-printing": "iPhone 上打印 Avery 标签模板：减少对齐浪费",
  "holiday-card-return-address-labels": "节日贺卡回邮地址标签：更快处理家庭和小企业邮件",
  "snapqr-qr-generator-app-guide": "QR 生成器 App 指南：创建网站、Wi-Fi、联系人和文本二维码",
  "snapqr-wifi-qr-code-generator": "Wi-Fi 二维码生成器：不用手输密码也能分享网络",
  "snapqr-private-qr-code-scanner-history": "私密二维码扫描历史：不用云账号也能保存有用二维码"
};

const zhCategory = {
  CutList: "CutList",
  QuiltFit: "QuiltFit",
  Stairs: "楼梯",
  Tile: "瓷砖",
  "PDF Scan": "PDF 扫描",
  SnapReceipt: "SnapReceipt",
  Labelary: "Labelary",
  "Private Meeting": "私密会议转写",
  "Speaker Tools": "Speaker Tools",
  "Work Shift": "排班日历",
  FridgeTrack: "冰箱库存",
  "Pantry Label": "厨房标签",
  "Address Label": "地址标签",
  SnapQR: "二维码",
  Cadenza: "Cadenza",
  Tinnitus: "耳鸣",
  Tech: "技术趋势",
  "Classic guide": "经典指南"
};

for (const config of appBlogDefinitions) {
  zhCategory[config.category] = config.zhCategory;
}

function generatedAppZhTemplate(category) {
  const config = generatedAppBlogByCategory.get(category);
  if (!config) return null;
  return {
    headings: ["先明确使用场景", "只记录会影响下一步的信息", "把 app 当作复盘点", "准备好之后再导出或分享"],
    bodies: [
      `${config.zhCategory}类工具最重要的是把常见任务变成清晰流程。先判断这次要解决什么问题，再选择对应的记录、扫描、导出、打印、追踪或整理方式。`,
      "输入内容不需要越多越好。只记录会影响下一步判断的字段，比如名称、日期、金额、数量、标签、设置、备注或导出格式。",
      "保存、打印、导出或删除之前先快速复盘。这个步骤可以提前发现拼写、数量、日期、文件、隐私和格式问题。",
      "很多日常 app 数据都包含个人或业务细节。默认在设备端处理，确认无误后再由用户主动分享、打印或导出。"
    ],
    checklist: ["先选择具体工作流。", "只填写有用字段。", "导出或分享前复盘结果。", "用分类、历史或标签保持可查找。", "敏感内容默认保留在设备端。"]
  };
}

const zhSectionTemplates = {
  CutList: {
    headings: ["明确项目约束", "输入真实材料参数", "检查可视化排版", "保存并复盘切割计划"],
    bodies: [
      "先把项目尺寸、零件数量、材料类型和可见面要求写清楚。CutList 只有拿到真实约束，才能生成可以落地的板材排版。",
      "输入实际板材尺寸、锯缝、纹理方向和是否允许旋转。对个人项目来说，提前把这些参数设准，比开锯后返工更省时间。",
      "生成方案后不要只看利用率，还要检查窄条、余料、切割顺序和容易混淆的重复零件。可视化布局是开工前的最后审核点。",
      "把项目保存到历史记录，必要时导出 PDF 或打印切割清单。完成后对比实际余料，下次类似项目会规划得更准。"
    ],
    checklist: ["确认所有零件名称和数量。", "设置真实板材尺寸与锯缝。", "检查纹理方向和可见面。", "保存或导出最终切割方案。"]
  },
  QuiltFit: {
    headings: ["先确定成品目标", "把设计拆成可计算的块", "用购物清单控制布料", "追踪裁剪与缝制进度"],
    bodies: [
      "先确定成品尺寸、用途和想要的视觉风格。QuiltFit 的规划从目标尺寸开始，避免边做边猜布料是否足够。",
      "把草图转成拼布块、行列和布料角色。块尺寸稳定之后，布料用量、裁片数量和安全余量才更容易判断。",
      "使用布料名称、颜色、数量和可选价格生成购物清单。去布料店之前先有计划，能减少漏买和重复购买。",
      "把裁片、区块、行列、压线、包边等步骤放进同一个项目里追踪。暂停一段时间后，也能知道下一步该做什么。"
    ],
    checklist: ["确定成品尺寸。", "选择拼布块和布料角色。", "生成并核对购物清单。", "追踪裁剪、拼接和收尾进度。"]
  },
  Stairs: {
    headings: ["从完成面测量", "平衡踏步高和踏面深度", "检查空间与净空", "切割前验证放样"],
    bodies: [
      "楼梯尺寸应从完成后的地面到完成后的地面测量。忽略地板、平台或铺面厚度，会让第一步或最后一步不一致。",
      "踏步高、踏面深度和总进深共同决定楼梯是否舒适。一个小误差会重复到整段楼梯上，所以需要先算清楚。",
      "在决定楼梯梁之前，要检查水平空间、洞口、转角、门扇、扶手和净空。能走通的楼梯不一定安装得下。",
      "对复杂现场，先画一根样板楼梯梁并现场核对，再批量切割。一次验证比整批返工便宜得多。"
    ],
    checklist: ["测量完成面到完成面。", "核对踏步数和每步高度。", "检查总进深与净空。", "批量切割前验证样板。"]
  },
  Tile: {
    headings: ["先找视觉基准线", "避免边缘小窄条", "把损耗按图案估算", "铺贴前确认细节"],
    bodies: [
      "瓷砖排版不只是面积计算，还要考虑门口、墙面、浴缸、地漏和主要视线。视觉中心往往比几何中心更重要。",
      "边缘太窄的切片看起来像失误，也更难施工。提前移动基准线，可以让周边切片更均衡。",
      "直铺、斜铺、人字铺和混合规格图案的损耗不同。按图案估算，比只按平方英尺加固定百分比更可靠。",
      "正式铺贴前确认美缝宽度、过门石、伸缩缝、排水坡度和关键对线。排版规划越早，现场返工越少。"
    ],
    checklist: ["确定视觉中心和主基准线。", "检查边缘切片宽度。", "按图案增加损耗预留。", "铺贴前干铺关键区域。"]
  },
  "PDF Scan": {
    headings: ["先确定最终文件用途", "拍清楚再做 OCR", "按项目整理扫描件", "导出前检查隐私"],
    bodies: [
      "扫描前先判断文件要用于提交、报销、存档、签名还是分享。用途不同，PDF 质量、页面顺序、OCR、签名和加锁需求也不同。",
      "OCR 的效果取决于原始扫描质量。尽量让纸张平整、光线均匀、边缘完整，再用裁切、透视校正和增强工具提高可读性。",
      "把合同、收据、发票、证件、课堂资料、旅行文件和保修单分项目保存。扫描不是终点，之后能不能找回来同样重要。",
      "包含身份证件、签名、金额、地址、客户信息或医疗表格的文件要谨慎分享。需要时使用 PDF 加锁，并优先选择离线、无登录、设备端处理的流程。"
    ],
    checklist: ["确认文件要 PDF、图片、OCR 还是 CSV。", "检查裁切、方向和页面顺序。", "重要字段要人工复核。", "敏感 PDF 分享前考虑加锁。"]
  },
  Labelary: {
    headings: ["先拍清楚物品", "把 AI 建议当作初稿", "按场景统一命名", "打印前做最后检查"],
    bodies: [
      "标签流程从清楚的照片开始。物品、容器或商品越清晰，Labelary 越容易生成有用的标签初稿。",
      "AI 识别可以先给出名称建议，但最终标签要按照你的收纳、商品、库存或办公场景修改成可读、可打印的文字。",
      "家庭收纳、小企业库存、商品样品和办公文件都需要一致的命名规则。统一格式比单个标签更漂亮重要。",
      "打印前检查拼写、数量、型号、类别和长度。实体标签一旦贴上去，修改成本比屏幕上高。"
    ],
    checklist: ["拍摄清楚的物品或容器照片。", "把 AI 识别结果改成最终标签。", "保持同一套命名规则。", "先测试一张再批量打印。"]
  },
  "Private Meeting": {
    headings: ["先明确录音边界", "用清晰音频提高转写质量", "用说话人标记复盘", "只导出需要分享的内容"],
    bodies: [
      "会议、采访、课堂和语音备忘录可能包含客户信息、内部计划或个人内容。Priviscribe / Private Meeting Transcriber 的核心价值是设备端私密转写。",
      "把手机放在能清楚收音的位置，每次会议或采访单独录制。清晰、分段的音频更容易复盘，也更容易管理。",
      "转写后检查并重命名说话人。知道是谁提出问题、承诺事项或做出决定，会议笔记才真正可用。",
      "分享前先判断对方需要摘要、动作项还是完整转写。私密工作流的重点是由用户决定哪些内容离开设备。"
    ],
    checklist: ["确认录音许可和用途。", "每场会议单独录制。", "复盘时重命名说话人。", "提取决定、问题和行动项。", "只导出必要内容。"]
  },
  FridgeTrack: {
    headings: ["先看清现有库存", "记录真正影响决策的日期", "按厨房区域分类", "购物前先复盘"],
    bodies: [
      "冰箱管理最怕看不见已经买了什么。FridgeTrack 把冰箱、冷冻室和 pantry 里的食物放进同一个可搜索清单，减少重复购买和遗忘。",
      "购买日期、开启日期、冷冻日期和保质期各自回答不同问题。只记录能帮助你决定先吃、冷冻、补货或丢弃的日期。",
      "把食材按肉类、乳制品、蔬果、饮料、剩菜、冷冻和 pantry 分类，做饭和补货时会更快找到重点。",
      "去超市前查看即将过期和真正缺货的食材。这个小习惯能让购物清单更准确，也能减少冰箱后排的浪费。"
    ],
    checklist: ["食物进厨房时及时添加。", "记录保质期、开启日期或冷冻日期。", "区分冰箱、冷冻和 pantry。", "购物前检查即将过期的食物。", "把厨房库存保留在设备端。"]
  },
  "Pantry Label": {
    headings: ["先保证标签可读", "按区域统一模板", "只在需要时添加日期", "打印前检查尺寸"],
    bodies: [
      "厨房标签可以漂亮，但首先要一眼读懂。罐子、香料瓶、零食盒、冷冻袋和剩菜盒上的名称、分类和日期都要清楚。",
      "同一个厨房区域使用一致模板，会让架子更容易扫描。Pantry Label Maker 适合为 pantry、冷冻、冰箱和临时剩菜分别建立简单规则。",
      "不是所有标签都需要日期。剩菜、开启后的调料、冷冻食物和大包装分装食品更值得加上日期。",
      "打印前检查拼写、份数、标签大小和容器表面。实体标签贴上去以后，修改成本比屏幕上高。"
    ],
    checklist: ["每个厨房区域使用统一样式。", "保持标签文字短而清晰。", "给需要追踪的食物添加日期。", "打印前预览尺寸和份数。", "不需要账号也能制作标签。"]
  },
  "Address Label": {
    headings: ["先选择输出格式", "用模板控制对齐", "打印前核对地址", "保存可复用设计"],
    bodies: [
      "邮寄标签、快递标签、回邮地址标签和信封布局需要不同格式。先决定输出类型，再调整字体、间距和装饰。",
      "Avery 等标签纸对边距、行列和尺寸很敏感。模板选错会让整张标签纸偏移，所以预览和测试打印很重要。",
      "姓名、门牌号、公寓号、邮编和收件人列表要在打印前人工核对。标签工具可以减少排版错误，但不能替你确认地址真实性。",
      "节日卡片、小企业发货和家庭邮件经常复用同一套发件人信息。保存设计和 PDF 备份，下次会更快。"
    ],
    checklist: ["先选择标签纸或信封尺寸。", "确认模板编号和安全边距。", "打印普通纸测试对齐。", "核对地址和邮编。", "保存 PDF 或可复用布局。"]
  },
  SnapQR: {
    headings: ["先选择二维码类型", "分享前先预览和测试", "用历史和收藏减少重复", "把敏感内容留在本地"],
    bodies: [
      "网站、Wi-Fi、联系人、文本、位置和邮件二维码承载的信息不同。SnapQR 的工作流应从内容类型开始，而不是把所有内容塞进一个通用输入框。",
      "二维码经常会被打印、贴到墙上或发给别人。导出前先预览并用另一台设备扫描，能避免错误链接或不可扫的成品。",
      "常用的 Wi-Fi、网站、联系人和 app 链接不应该反复重建。历史记录、标签和收藏可以让重复使用更快。",
      "二维码可能包含 Wi-Fi 密码、联系人、内部链接、地点和私人备注。无需登录、设备端生成和本地历史更适合日常私密二维码。"
    ],
    checklist: ["选择网站、Wi-Fi、联系人或文本等类型。", "导出前测试扫描。", "给重要二维码命名。", "把常用码加入收藏。", "敏感二维码只在需要时导出。"]
  },
  Cadenza: {
    headings: ["先保存练习目标", "用节拍器稳定节奏", "用调音器确认音准", "把设置留给下一次"],
    bodies: [
      "先把曲名、作曲者、调性、目标 BPM、拍号和一句练习笔记保存下来。Cadenza 的价值不只是发出节拍声，而是让下一次练习能马上接上。",
      "用清晰的 BPM、Tap Tempo、拍号和重音点建立稳定节奏。对日常练习来说，慢速准确比快速硬冲更有价值。",
      "练习前用调音器检查最近音名、频率和音分偏差，需要时选择 A4 参考音或使用 Drone 音训练听感。",
      "结束时只更新真正影响下一次练习的信息，比如新的工作速度、容易抢拍的小节、需要对 drone 检查的音程。"
    ],
    checklist: ["保存曲目和 BPM。", "设置拍号与重音。", "确认 A4 参考音和调音状态。", "留下下一次练习要做的短笔记。"]
  }
};

function zhTitle(article) {
  return zhArticleTitles[article.slug] || article.title;
}

function zhReadTime(readTime) {
  const minutes = readTime.match(/\d+/)?.[0];
  return minutes ? `阅读约 ${minutes} 分钟` : readTime;
}

function zhKicker(article) {
  if (article.category === "CutList") return "切割规划";
  if (article.category === "QuiltFit") return "拼布规划";
  if (article.category === "Stairs") return "楼梯设计";
  if (article.category === "Tile") return "瓷砖排版";
  if (article.category === "PDF Scan") return "PDF 扫描";
  if (article.category === "SnapReceipt") return "费用记录";
  if (article.category === "Labelary") return "标签制作";
  if (article.category === "Private Meeting") return "会议转写";
  if (article.category === "Speaker Tools") return "音频测试";
  if (article.category === "Work Shift") return "排班规划";
  if (article.category === "FridgeTrack") return "冰箱库存";
  if (article.category === "Pantry Label") return "厨房标签";
  if (article.category === "Address Label") return "地址标签";
  if (article.category === "SnapQR") return "二维码";
  if (generatedAppBlogByCategory.has(article.category)) return zhCategory[article.category] || "App 指南";
  if (article.category === "Cadenza") return "音乐练习";
  return "指南";
}

function zhDescription(article) {
  if (article.category === "CutList") {
    return `围绕“${zhTitle(article)}”的实用流程，帮助个人木工和小型工坊在购买板材前看清零件、排版、余料和切割顺序。`;
  }
  if (article.category === "QuiltFit") {
    return `围绕“${zhTitle(article)}”的拼布规划方法，帮助制作者把尺寸、布料、购物清单、裁片和缝制进度放在同一个项目里管理。`;
  }
  if (article.category === "Stairs") {
    return `围绕“${zhTitle(article)}”的楼梯设计笔记，帮助在切割楼梯梁之前核对高度、进深、净空、洞口和现场条件。`;
  }
  if (article.category === "Tile") {
    return `围绕“${zhTitle(article)}”的瓷砖排版研究，帮助在施工前判断视觉基准、损耗、切割和关键节点。`;
  }
  if (article.category === "PDF Scan") {
    return `围绕“${zhTitle(article)}”的 PDF 扫描流程，帮助用户把纸质文档、收据、发票、合同、证件、签名和 OCR 文本整理成私密、可分享的文件。`;
  }
  if (article.category === "Labelary") {
    return `围绕“${zhTitle(article)}”的标签制作流程，帮助用户把照片、AI 识别、文字编辑、分类和打印串成更快的收纳或商品标签工作流。`;
  }
  if (article.category === "Private Meeting") {
    return `围绕“${zhTitle(article)}”的私密会议转写流程，帮助用户在设备端处理会议、采访、课堂和语音备忘录，并复盘说话人与行动项。`;
  }
  if (article.category === "Speaker Tools") {
    return `围绕“${zhTitle(article)}”的音频测试流程，帮助用户用频率发生器、左右声道、低频音和参考音量读数做更可重复的听感检查。`;
  }
  if (article.category === "Work Shift") {
    return `围绕“${zhTitle(article)}”的排班日历流程，帮助轮班工作者规划 6x2 等循环班表、休息日、加班、换班和私密本地日历。`;
  }
  if (article.category === "FridgeTrack") {
    return `围绕“${zhTitle(article)}”的冰箱库存流程，帮助用户管理食物、保质期、冷冻物品、购物清单和更私密的厨房记录。`;
  }
  if (article.category === "Pantry Label") {
    return `围绕“${zhTitle(article)}”的厨房标签流程，帮助用户制作 pantry、香料、冷冻、剩菜和收纳盒标签，并保持无需登录的本地工作流。`;
  }
  if (article.category === "Address Label") {
    return `围绕“${zhTitle(article)}”的地址标签流程，帮助用户制作邮寄标签、Avery 模板、回邮地址、信封、节日卡片和可打印 PDF。`;
  }
  if (article.category === "SnapQR") {
    return `围绕“${zhTitle(article)}”的二维码工作流，帮助用户生成网站、Wi-Fi、联系人、文本和位置二维码，并管理本地扫描历史。`;
  }
  if (generatedAppBlogByCategory.has(article.category)) {
    const config = generatedAppBlogByCategory.get(article.category);
    const app = appStoreAppBySlug(config.appSlug);
    return `围绕“${zhTitle(article)}”的 ${app.name} 使用流程，帮助用户完成${config.zhCategory}相关任务，同时保持无需登录、设备端处理和可控导出。`;
  }
  if (article.category === "Cadenza") {
    return `围绕“${zhTitle(article)}”的音乐练习流程，帮助演奏者把节拍器、调音器、曲目单、速度笔记和离线隐私放在同一个练习工具里。`;
  }
  return article.description;
}

function toTraditional(text) {
  const map = {
    这: "這", 个: "個", 为: "為", 与: "與", 业: "業", 东: "東", 丝: "絲", 丢: "丟", 两: "兩", 严: "嚴", 丧: "喪",
    临: "臨", 举: "舉", 义: "義", 乌: "烏", 乐: "樂", 习: "習", 书: "書", 买: "買", 乱: "亂", 争: "爭",
    于: "於", 云: "雲", 亚: "亞", 产: "產", 亩: "畝", 亲: "親", 亵: "褻", 亿: "億", 仅: "僅", 从: "從",
    仑: "侖", 仓: "倉", 仪: "儀", 们: "們", 优: "優", 会: "會", 传: "傳", 伤: "傷", 伦: "倫", 伪: "偽",
    体: "體", 余: "餘", 佛: "佛", 作: "作", 你: "你", 佣: "傭", 侠: "俠", 侣: "侶", 侥: "僥", 侦: "偵",
    侧: "側", 侨: "僑", 侩: "儈", 侪: "儕", 侬: "儂", 俣: "俁", 俦: "儔", 俨: "儼", 俩: "倆", 俪: "儷",
    俭: "儉", 债: "債", 倾: "傾", 偿: "償", 储: "儲", 儿: "兒", 兑: "兌", 党: "黨", 兰: "蘭", 关: "關",
    兴: "興", 养: "養", 内: "內", 冈: "岡", 册: "冊", 写: "寫", 军: "軍", 农: "農", 冲: "衝", 决: "決",
    况: "況", 冻: "凍", 净: "淨", 准: "準", 凉: "涼", 减: "減", 凑: "湊", 几: "幾", 凤: "鳳", 凭: "憑",
    凯: "凱", 击: "擊", 凿: "鑿", 划: "劃", 刘: "劉", 则: "則", 刚: "剛", 创: "創", 删: "刪", 别: "別",
    刬: "剗", 刭: "剄", 刹: "剎", 刽: "劊", 刿: "劌", 剀: "剴", 剂: "劑", 剐: "剮", 剑: "劍", 剧: "劇",
    劝: "勸", 办: "辦", 务: "務", 动: "動", 励: "勵", 劲: "勁", 劳: "勞", 势: "勢", 勋: "勳", 匀: "勻",
    匦: "匭", 区: "區", 医: "醫", 华: "華", 协: "協", 单: "單", 卖: "賣", 卢: "盧", 卤: "鹵", 卧: "臥",
    卫: "衛", 厂: "廠", 厅: "廳", 历: "歷", 厉: "厲", 压: "壓", 厌: "厭", 厕: "廁", 厢: "廂", 厣: "厴",
    厦: "廈", 厨: "廚", 厩: "廄", 县: "縣", 参: "參", 双: "雙", 发: "發", 变: "變", 叙: "敘", 叠: "疊",
    叶: "葉", 号: "號", 后: "後", 向: "向", 吓: "嚇", 吗: "嗎", 启: "啟", 吴: "吳", 员: "員", 呙: "咼",
    呛: "嗆", 呜: "嗚", 咏: "詠", 咙: "嚨", 咛: "嚀", 咝: "噝", 咤: "吒", 咴: "噅", 咸: "鹹", 响: "響",
    哑: "啞", 哒: "噠", 哓: "嘵", 哔: "嗶", 哕: "噦", 哗: "嘩", 哙: "噲", 哜: "嚌", 哝: "噥", 哟: "喲",
    唤: "喚", 唿: "呼", 啧: "嘖", 啬: "嗇", 啭: "囀", 啮: "嚙", 啴: "嘽", 啸: "嘯", 喷: "噴", 喽: "嘍",
    嗫: "囁", 嗳: "噯", 嘘: "噓", 嘤: "嚶", 嘱: "囑", 噜: "嚕", 团: "團", 园: "園", 围: "圍", 国: "國",
    图: "圖", 圆: "圓", 圣: "聖", 场: "場", 坏: "壞", 块: "塊", 坚: "堅", 坛: "壇", 坜: "壢", 坝: "壩",
    坞: "塢", 坟: "墳", 坠: "墜", 垄: "壟", 垅: "壟", 垆: "壚", 垒: "壘", 垦: "墾", 垩: "堊", 垫: "墊",
    垭: "埡", 垱: "壋", 垲: "塏", 垴: "堖", 埘: "塒", 埙: "塤", 埚: "堝", 埯: "垵", 堑: "塹", 堕: "墮",
    墙: "牆", 壮: "壯", 声: "聲", 壳: "殼", 壶: "壺", 处: "處", 备: "備", 复: "複", 头: "頭", 夹: "夾",
    夺: "奪", 奁: "奩", 奂: "奐", 奋: "奮", 奖: "獎", 奥: "奧", 妆: "妝", 妇: "婦", 妈: "媽", 妩: "嫵",
    妪: "嫗", 妫: "媯", 姗: "姍", 姹: "奼", 娄: "婁", 娅: "婭", 娆: "嬈", 娇: "嬌", 娈: "孌", 娱: "娛",
    娲: "媧", 娴: "嫻", 婳: "嫿", 婴: "嬰", 婵: "嬋", 婶: "嬸", 媪: "媼", 嫒: "嬡", 嫔: "嬪", 嫱: "嬙",
    嬷: "嬤", 孙: "孫", 学: "學", 孪: "孿", 宁: "寧", 宝: "寶", 实: "實", 宠: "寵", 审: "審", 宪: "憲",
    宫: "宮", 宽: "寬", 宾: "賓", 寝: "寢", 对: "對", 寻: "尋", 导: "導", 寿: "壽", 将: "將", 尔: "爾",
    尘: "塵", 尝: "嘗", 尧: "堯", 尴: "尷", 尽: "盡", 层: "層", 屉: "屜", 届: "屆", 属: "屬", 屡: "屢",
    屦: "屨", 岁: "歲", 岂: "豈", 岖: "嶇", 岗: "崗", 岘: "峴", 岚: "嵐", 岛: "島", 岭: "嶺", 岳: "嶽",
    岿: "巋", 峃: "嶨", 峄: "嶧", 峡: "峽", 峣: "嶢", 峤: "嶠", 峥: "崢", 峦: "巒", 崂: "嶗", 崃: "崍",
    崄: "嶮", 崭: "嶄", 嵘: "嶸", 嵚: "嶔", 嵝: "嶁", 巅: "巔", 巩: "鞏", 巯: "巰", 币: "幣", 帅: "帥",
    师: "師", 帐: "帳", 带: "帶", 帧: "幀", 帮: "幫", 帱: "幬", 帻: "幘", 帼: "幗", 幂: "冪", 干: "乾",
    并: "並", 广: "廣", 庄: "莊", 庆: "慶", 庐: "廬", 庑: "廡", 库: "庫", 应: "應", 庙: "廟", 庞: "龐",
    废: "廢", 开: "開", 异: "異", 弃: "棄", 张: "張", 弥: "彌", 弪: "弳", 弯: "彎", 弹: "彈", 强: "強",
    归: "歸", 当: "當", 录: "錄", 彦: "彥", 彻: "徹", 径: "徑", 徕: "徠", 御: "禦", 忆: "憶", 忏: "懺",
    志: "誌", 忧: "憂", 忾: "愾", 怀: "懷", 态: "態", 怂: "慫", 怃: "憮", 怄: "慪", 怅: "悵", 怆: "愴",
    怜: "憐", 总: "總", 怼: "懟", 恋: "戀", 恳: "懇", 恶: "惡", 恸: "慟", 恹: "懨", 恺: "愷", 恻: "惻",
    恼: "惱", 恽: "惲", 悦: "悅", 悫: "愨", 悬: "懸", 悭: "慳", 悮: "誤", 悯: "憫", 惊: "驚", 惧: "懼",
    惨: "慘", 惩: "懲", 惫: "憊", 惬: "愜", 惭: "慚", 惮: "憚", 惯: "慣", 愠: "慍", 愤: "憤", 愦: "憒",
    愿: "願", 慑: "懾", 慭: "憖", 懑: "懣", 懒: "懶", 懔: "懍", 戆: "戇", 戋: "戔", 戏: "戲", 戗: "戧",
    战: "戰", 戬: "戩", 户: "戶", 扑: "撲", 执: "執", 扩: "擴", 扪: "捫", 扫: "掃", 扬: "揚", 扰: "擾",
    抚: "撫", 抛: "拋", 抟: "摶", 抠: "摳", 抡: "掄", 抢: "搶", 护: "護", 报: "報", 担: "擔", 拟: "擬",
    拢: "攏", 拣: "揀", 拥: "擁", 拦: "攔", 拧: "擰", 拨: "撥", 择: "擇", 挂: "掛", 挚: "摯", 挛: "攣",
    挜: "掗", 挝: "撾", 挞: "撻", 挟: "挾", 挠: "撓", 挡: "擋", 挢: "撟", 挣: "掙", 挤: "擠", 挥: "揮",
    挦: "撏", 挽: "輓", 捞: "撈", 损: "損", 捡: "撿", 换: "換", 捣: "搗", 据: "據", 掳: "擄", 掴: "摑",
    掷: "擲", 掸: "撣", 掺: "摻", 掼: "摜", 揽: "攬", 揿: "撳", 搀: "攙", 搁: "擱", 搂: "摟", 搅: "攪",
    携: "攜", 摄: "攝", 摅: "攄", 摆: "擺", 摇: "搖", 摈: "擯", 摊: "攤", 撄: "攖", 撑: "撐", 撵: "攆",
    撷: "擷",撸:"擼", 撺: "攛", 擞: "擻", 攒: "攢", 敌: "敵", 敛: "斂", 数: "數", 斋: "齋", 斓: "斕",
    斗: "鬥", 斩: "斬", 断: "斷", 无: "無", 旧: "舊", 时: "時", 旷: "曠", 昙: "曇", 昼: "晝", 显: "顯",
    晋: "晉", 晒: "曬", 晓: "曉", 晔: "曄", 晕: "暈", 晖: "暉", 暂: "暫", 暧: "曖", 术: "術", 朴: "樸",
    机: "機", 杀: "殺", 杂: "雜", 权: "權", 条: "條", 来: "來", 杨: "楊", 杩: "榪", 杰: "傑", 极: "極",
    构: "構", 枞: "樅", 枢: "樞", 枣: "棗", 枥: "櫪", 枧: "梘", 枨: "棖", 枪: "槍", 枫: "楓", 枭: "梟",
    柜: "櫃", 栀: "梔", 栅: "柵", 标: "標", 栈: "棧", 栉: "櫛", 栊: "櫳", 栋: "棟", 栌: "櫨", 栎: "櫟",
    栏: "欄", 树: "樹", 栖: "棲", 样: "樣", 栾: "欒", 桠: "椏", 桡: "橈", 桢: "楨", 档: "檔", 桤: "榿",
    桥: "橋", 桦: "樺", 桧: "檜", 桨: "槳", 桩: "樁", 梦: "夢", 梼: "檮", 梾: "棶", 梿: "槤", 检: "檢",
    棂: "欞", 椁: "槨", 椟: "櫝", 椠: "槧", 椤: "欏", 椭: "橢", 楼: "樓", 榄: "欖", 榅: "榲", 榇: "櫬",
    榈: "櫚", 榉: "櫸", 槚: "檟", 槛: "檻", 槟: "檳", 槠: "櫧", 横: "橫", 樯: "檣", 樱: "櫻", 橥: "櫫",
    橱: "櫥", 橼: "櫞", 檩: "檁", 欢: "歡", 欤: "歟", 欧: "歐", 欲: "欲", 歼: "殲", 殁: "歿", 殇: "殤",
    残: "殘", 殒: "殞", 殓: "殮", 殚: "殫", 殡: "殯", 殴: "毆", 毁: "毀", 毂: "轂", 毕: "畢", 毙: "斃",
    毡: "氈", 气: "氣", 氢: "氫", 氩: "氬", 氲: "氳", 汇: "匯", 汉: "漢", 汤: "湯", 汹: "洶", 沟: "溝",
    没: "沒", 沣: "灃", 沤: "漚", 沥: "瀝", 沦: "淪", 沧: "滄", 沨: "渢", 沩: "溈", 沪: "滬", 泞: "濘",
    泪: "淚", 泶: "澩", 泷: "瀧", 泸: "瀘", 泺: "濼", 泻: "瀉", 泼: "潑", 泽: "澤", 泾: "涇", 洁: "潔",
    洒: "灑", 洼: "窪", 浅: "淺", 浆: "漿", 浇: "澆", 浈: "湞", 浊: "濁", 测: "測", 浍: "澮", 济: "濟",
    浏: "瀏", 浐: "滻", 浑: "渾", 浒: "滸", 浓: "濃", 浔: "潯", 涛: "濤", 涝: "澇", 涞: "淶", 涟: "漣",
    涠: "潿", 涡: "渦", 涣: "渙", 涤: "滌", 润: "潤", 涧: "澗", 涨: "漲", 涩: "澀", 渊: "淵", 渌: "淥",
    渍: "漬", 渎: "瀆", 渐: "漸", 渑: "澠", 渔: "漁", 渖: "瀋", 渗: "滲", 温: "溫", 湾: "灣", 湿: "濕",
    溃: "潰", 溅: "濺", 溆: "漵", 溇: "漊", 滗: "潷", 滚: "滾", 滞: "滯", 滟: "灩", 滠: "灄", 满: "滿",
    滢: "瀅", 滤: "濾", 滥: "濫", 滦: "灤", 滨: "濱", 滩: "灘", 滪: "澦", 漤: "灠", 潆: "瀠", 潇: "瀟",
    潋: "瀲", 潍: "濰", 潜: "潛", 潴: "瀦", 澜: "瀾", 濑: "瀨", 濒: "瀕", 灏: "灝", 灭: "滅", 灯: "燈",
    灵: "靈", 灾: "災", 灿: "燦", 炀: "煬", 炉: "爐", 炖: "燉", 炜: "煒", 炝: "熗", 点: "點", 炼: "煉",
    炽: "熾", 烁: "爍", 烂: "爛", 烃: "烴", 烛: "燭", 烟: "煙", 烦: "煩", 烧: "燒", 烨: "燁", 烩: "燴",
    烫: "燙", 烬: "燼", 热: "熱", 焕: "煥", 焖: "燜", 焘: "燾", 爱: "愛", 爷: "爺", 牍: "牘", 牦: "氂",
    牵: "牽", 牺: "犧", 犊: "犢", 状: "狀", 犷: "獷", 犸: "獁", 犹: "猶", 狈: "狽", 狞: "獰", 独: "獨",
    狭: "狹", 狮: "獅", 狯: "獪", 狰: "猙", 狱: "獄", 狲: "猻", 猃: "獫", 猎: "獵", 猕: "獼", 猡: "玀",
    猪: "豬", 猫: "貓", 猬: "蝟", 献: "獻", 獭: "獺", 玑: "璣", 玙: "璵", 玚: "瑒", 玛: "瑪", 玮: "瑋",
    环: "環", 现: "現", 玱: "瑲", 玺: "璽", 珉: "珉", 珏: "玨", 珐: "琺", 珑: "瓏", 珰: "璫", 珲: "琿",
    琏: "璉", 琐: "瑣", 琼: "瓊", 瑶: "瑤", 瑷: "璦", 璎: "瓔", 瓒: "瓚", 瓯: "甌", 电: "電", 画: "畫",
    畅: "暢", 畴: "疇", 疖: "癤", 疗: "療", 疟: "瘧", 疠: "癘", 疡: "瘍", 疬: "癧", 疭: "瘲", 疮: "瘡",
    疯: "瘋", 疱: "皰", 疴: "痾", 痈: "癰", 痉: "痙", 痒: "癢", 痖: "瘂", 痨: "癆", 痪: "瘓", 痫: "癇",
    瘅: "癉", 瘗: "瘞", 瘘: "瘻", 瘪: "癟", 瘫: "癱", 瘾: "癮", 瘿: "癭", 癞: "癩", 癣: "癬", 癫: "癲",
    皑: "皚", 皱: "皺", 皲: "皸", 盏: "盞", 盐: "鹽", 监: "監", 盖: "蓋", 盗: "盜", 盘: "盤", 着: "著",
    睁: "睜", 睐: "睞", 睑: "瞼", 瞒: "瞞", 瞩: "矚", 矫: "矯", 矶: "磯", 矾: "礬", 矿: "礦", 码: "碼",
    砖: "磚", 砗: "硨", 砚: "硯", 砜: "碸", 砺: "礪", 砻: "礱", 砾: "礫", 础: "礎", 硁: "硜", 硕: "碩",
    硖: "硤", 硗: "磽", 硙: "磑", 硚: "礄", 确: "確", 碍: "礙", 碛: "磧", 碜: "磣", 碱: "鹼", 礼: "禮",
    祢: "禰", 祯: "禎", 祷: "禱", 祸: "禍", 禀: "稟", 禄: "祿", 禅: "禪", 离: "離", 秃: "禿", 秆: "稈",
    种: "種", 积: "積", 称: "稱", 秽: "穢", 税: "稅", 稣: "穌", 稳: "穩", 穷: "窮", 窃: "竊", 窍: "竅",
    窑: "窯", 窜: "竄", 窝: "窩", 窥: "窺", 窦: "竇", 竖: "豎", 竞: "競", 笃: "篤", 笋: "筍", 笔: "筆",
    笕: "筧", 笺: "箋", 笼: "籠", 笾: "籩", 筚: "篳", 筛: "篩", 筜: "簹", 筝: "箏", 筹: "籌", 签: "簽",
    简: "簡", 箓: "籙", 箦: "簀", 箧: "篋", 箨: "籜", 箩: "籮", 箪: "簞", 箫: "簫", 篑: "簣", 篓: "簍",
    篮: "籃", 篱: "籬", 簖: "籪", 籁: "籟", 籴: "糴", 类: "類", 籼: "秈", 粜: "糶", 粝: "糲", 粤: "粵",
    粪: "糞", 粮: "糧", 糁: "糝", 糇: "餱", 糍: "餈", 糕: "糕", 糠: "糠", 紧: "緊", 累: "累", 絷: "縶",
    纟: "糹", 纠: "糾", 纡: "紆", 红: "紅", 纣: "紂", 纤: "纖", 纥: "紇", 约: "約", 级: "級", 纨: "紈",
    纩: "纊", 纪: "紀", 纫: "紉", 纬: "緯", 纭: "紜", 纯: "純", 纰: "紕", 纱: "紗", 纲: "綱", 纳: "納",
    纴: "紝", 纵: "縱", 纶: "綸", 纷: "紛", 纸: "紙", 纹: "紋", 纺: "紡", 纽: "紐", 纾: "紓", 线: "線",
    绀: "紺", 绁: "紲", 绂: "紱", 练: "練", 组: "組", 绅: "紳", 细: "細", 织: "織", 终: "終", 绉: "縐",
    绊: "絆", 绋: "紼", 绌: "絀", 绍: "紹", 绎: "繹", 经: "經", 绐: "紿", 绑: "綁", 绒: "絨", 结: "結",
    绔: "絝", 绕: "繞", 绗: "絎", 绘: "繪", 给: "給", 绚: "絢", 绛: "絳", 络: "絡", 绝: "絕", 绞: "絞",
    统: "統", 绠: "綆", 绡: "綃", 绢: "絹", 绣: "繡", 绥: "綏", 绦: "絛", 继: "繼", 绨: "綈", 绩: "績",
    绪: "緒", 绫: "綾", 续: "續", 绮: "綺", 绯: "緋", 绰: "綽", 绱: "緔", 绲: "緄", 绳: "繩", 维: "維",
    绵: "綿", 绶: "綬", 绷: "繃", 绸: "綢", 绹: "綯", 绺: "綹", 绻: "綣", 综: "綜", 绽: "綻", 绾: "綰",
    绿: "綠", 缀: "綴", 缁: "緇", 缂: "緙", 缃: "緗", 缄: "緘", 缅: "緬", 缆: "纜", 缇: "緹", 缈: "緲",
    缉: "緝", 缊: "縕", 缋: "繢", 缌: "緦", 缍: "綞", 缎: "緞", 缏: "緶", 缐: "線", 缑: "緱", 缒: "縋",
    缓: "緩", 缔: "締", 缕: "縷", 编: "編", 缗: "緡", 缘: "緣", 缙: "縉", 缚: "縛", 缛: "縟", 缜: "縝",
    缝: "縫", 缟: "縞", 缠: "纏", 缡: "縭", 缢: "縊", 缣: "縑", 缤: "繽", 缥: "縹", 缦: "縵", 缧: "縲",
    缨: "纓", 缩: "縮", 缪: "繆", 缫: "繅", 缬: "纈", 缭: "繚", 缮: "繕", 缯: "繒", 缰: "韁", 缱: "繾",
    缲: "繰", 缳: "繯", 缴: "繳", 缵: "纘", 网: "網", 罗: "羅", 罚: "罰", 罢: "罷", 罴: "羆", 羁: "羈",
    羟: "羥", 羡: "羨", 翘: "翹", 耧: "耬", 耸: "聳", 耻: "恥", 聂: "聶", 聋: "聾", 职: "職", 聍: "聹",
    联: "聯", 聩: "聵", 聪: "聰", 肃: "肅", 肠: "腸", 肤: "膚", 肮: "骯", 肴: "餚", 肾: "腎", 肿: "腫",
    胀: "脹", 胁: "脅", 胆: "膽", 胜: "勝", 胧: "朧", 胨: "腖", 胪: "臚", 胫: "脛", 胶: "膠", 脉: "脈",
    脍: "膾", 脏: "臟", 脐: "臍", 脑: "腦", 脓: "膿", 脔: "臠", 脚: "腳", 脱: "脫", 脶: "腡", 脸: "臉",
    腊: "臘", 腌: "醃", 腘: "膕", 腭: "齶", 腻: "膩", 腼: "靦", 腾: "騰", 膑: "臏", 臜: "臢", 舆: "輿",
    舣: "艤", 舰: "艦", 舱: "艙", 艰: "艱", 艳: "艷", 艺: "藝", 节: "節", 芈: "羋", 芗: "薌", 芜: "蕪",
    芦: "蘆", 苁: "蓯", 苇: "葦", 苈: "藶", 苋: "莧", 苌: "萇", 苍: "蒼", 苎: "苧", 苏: "蘇", 苘: "檾",
    范: "範", 茎: "莖", 茏: "蘢", 茑: "蔦", 茔: "塋", 茕: "煢", 茧: "繭", 荆: "荊", 荐: "薦", 荙: "薘",
    荚: "莢", 荛: "蕘", 荜: "蓽", 荞: "蕎", 荟: "薈", 荠: "薺", 荡: "蕩", 荣: "榮", 荤: "葷", 荥: "滎",
    荦: "犖", 荧: "熒", 荨: "蕁", 荩: "藎", 荪: "蓀", 荫: "蔭", 荬: "蕒", 荭: "葒", 荮: "葤", 药: "藥",
    莅: "蒞", 莜: "蓧", 莱: "萊", 莲: "蓮", 莳: "蒔", 莴: "萵", 莶: "薟", 获: "獲", 莸: "蕕", 莹: "瑩",
    莺: "鶯", 莼: "蓴", 萚: "蘀", 萝: "蘿", 萤: "螢", 营: "營", 萦: "縈", 萧: "蕭", 萨: "薩", 葱: "蔥",
    蒇: "蕆", 蒉: "蕢", 蒋: "蔣", 蒌: "蔞", 蓝: "藍", 蓟: "薊", 蓠: "蘺", 蓣: "蕷", 蓥: "鎣", 蓦: "驀",
    蔷: "薔", 蔹: "蘞", 蔺: "藺", 蔼: "藹", 蕲: "蘄", 蕴: "蘊", 薮: "藪", 藓: "蘚", 虏: "虜", 虑: "慮",
    虚: "虛", 虫: "蟲", 虬: "虯", 虮: "蟣", 虽: "雖", 虾: "蝦", 虿: "蠆", 蚀: "蝕", 蚁: "蟻", 蚂: "螞",
    蚕: "蠶", 蛊: "蠱", 蛎: "蠣", 蛏: "蟶", 蛮: "蠻", 蛰: "蟄", 蛱: "蛺", 蛲: "蟯", 蛳: "螄", 蛴: "蠐",
    蜕: "蛻", 蜗: "蝸", 蜡: "蠟", 蝇: "蠅", 蝈: "蟈", 蝉: "蟬", 蝼: "螻", 蝾: "蠑", 螀: "螿", 螨: "蟎",
    蟏: "蠨", 衅: "釁", 衔: "銜", 补: "補", 表: "表", 衬: "襯", 衮: "袞", 袄: "襖", 袅: "裊", 袜: "襪",
    袭: "襲", 袯: "襏", 装: "裝", 裆: "襠", 裢: "褳", 裣: "襝", 裤: "褲", 裥: "襇", 褛: "褸", 褴: "襤",
    襁: "繈", 见: "見", 观: "觀", 规: "規", 觅: "覓", 视: "視", 觇: "覘", 览: "覽", 觉: "覺", 觊: "覬",
    觋: "覡", 觌: "覿", 觎: "覦", 觏: "覯", 觐: "覲", 觑: "覷", 觞: "觴", 触: "觸", 言: "言", 誊: "謄",
    计: "計", 订: "訂", 讣: "訃", 认: "認", 讥: "譏", 讦: "訐", 讧: "訌", 讨: "討", 让: "讓", 讪: "訕",
    讫: "訖", 训: "訓", 议: "議", 讯: "訊", 记: "記", 讲: "講", 讳: "諱", 讴: "謳", 讵: "詎", 讶: "訝",
    讷: "訥", 许: "許", 讹: "訛", 论: "論", 讼: "訟", 讽: "諷", 设: "設", 访: "訪", 诀: "訣", 证: "證",
    诂: "詁", 诃: "訶", 评: "評", 诅: "詛", 识: "識", 诈: "詐", 诉: "訴", 诊: "診", 诋: "詆", 诌: "謅",
    词: "詞", 诎: "詘", 诏: "詔", 译: "譯", 诒: "詒", 诓: "誆", 诔: "誄", 试: "試", 诖: "詿", 诗: "詩",
    诘: "詰", 诙: "詼", 诚: "誠", 诛: "誅", 诜: "詵", 话: "話", 诞: "誕", 诟: "詬", 诠: "詮", 诡: "詭",
    询: "詢", 诣: "詣", 诤: "諍", 该: "該", 详: "詳", 诧: "詫", 诨: "諢", 诩: "詡", 诫: "誡", 诬: "誣",
    语: "語", 诮: "誚", 误: "誤", 诰: "誥", 诱: "誘", 诲: "誨", 诳: "誑", 说: "說", 诵: "誦", 诶: "誒",
    请: "請", 诸: "諸", 诹: "諏", 诺: "諾", 读: "讀", 诼: "諑", 诽: "誹", 课: "課", 诿: "諉", 谀: "諛",
    谁: "誰", 谂: "諗", 调: "調", 谄: "諂", 谅: "諒", 谆: "諄", 谇: "誶", 谈: "談", 谊: "誼", 谋: "謀",
    谌: "諶", 谍: "諜", 谎: "謊", 谏: "諫", 谐: "諧", 谑: "謔", 谒: "謁", 谓: "謂", 谔: "諤", 谕: "諭",
    谖: "諼", 谗: "讒", 谘: "諮", 谙: "諳", 谚: "諺", 谛: "諦", 谜: "謎", 谝: "諞", 谟: "謨", 谠: "讜",
    谡: "謖", 谢: "謝", 谣: "謠", 谤: "謗", 谥: "諡", 谦: "謙", 谧: "謐", 谨: "謹", 谩: "謾", 谪: "謫",
    谫: "譾", 谬: "謬", 谭: "譚", 谮: "譖", 谯: "譙", 谰: "讕", 谱: "譜", 谲: "譎", 谳: "讞", 谴: "譴",
    谵: "譫", 谶: "讖", 谷: "穀", 豆: "豆", 豮: "豶", 贝: "貝", 贞: "貞", 负: "負", 贡: "貢", 财: "財",
    责: "責", 贤: "賢", 败: "敗", 账: "賬", 货: "貨", 质: "質", 贩: "販", 贪: "貪", 贫: "貧", 贬: "貶",
    购: "購", 贮: "貯", 贯: "貫", 贰: "貳", 贱: "賤", 贲: "賁", 贳: "貰", 贴: "貼", 贵: "貴", 贶: "貺",
    贷: "貸", 贸: "貿", 费: "費", 贺: "賀", 贻: "貽", 贼: "賊", 贽: "贄", 贾: "賈", 贿: "賄", 赀: "貲",
    赁: "賃", 赂: "賂", 赃: "贓", 资: "資", 赅: "賅", 赆: "贐", 赇: "賕", 赈: "賑", 赉: "賚", 赊: "賒",
    赋: "賦", 赌: "賭", 赍: "齎", 赎: "贖", 赏: "賞", 赐: "賜", 赑: "贔", 赒: "賙", 赓: "賡", 赔: "賠",
    赕: "賧", 赖: "賴", 赗: "賵", 赘: "贅", 赙: "賻", 赚: "賺", 赛: "賽", 赜: "賾", 赝: "贗", 赞: "贊",
    赠: "贈", 赡: "贍", 赢: "贏", 赣: "贛", 赵: "趙", 赶: "趕", 趋: "趨", 趱: "趲", 趸: "躉", 跃: "躍",
    跄: "蹌", 跞: "躒", 践: "踐", 跷: "蹺", 跸: "蹕", 跹: "躚", 跻: "躋", 踊: "踴", 踌: "躊", 踪: "蹤",
    踬: "躓", 踯: "躑", 蹑: "躡", 蹒: "蹣", 蹰: "躕", 蹿: "躥", 躏: "躪", 躜: "躦", 车: "車", 轧: "軋",
    轨: "軌", 轩: "軒", 轪: "軑", 轫: "軔", 转: "轉", 轭: "軛", 轮: "輪", 软: "軟", 轰: "轟", 轱: "軲",
    轲: "軻", 轳: "轤", 轴: "軸", 轵: "軹", 轶: "軼", 轷: "軤", 轸: "軫", 轹: "轢", 轺: "軺", 轻: "輕",
    轼: "軾", 载: "載", 轾: "輊", 轿: "轎", 辂: "輅", 较: "較", 辄: "輒", 辅: "輔", 辆: "輛", 辇: "輦",
    辈: "輩", 辉: "輝", 辊: "輥", 辋: "輞", 辍: "輟", 辎: "輜", 辏: "輳", 辐: "輻", 辑: "輯", 输: "輸",
    辔: "轡", 辕: "轅", 辖: "轄", 辗: "輾", 辙: "轍", 辚: "轔", 辞: "辭", 辟: "闢", 辣: "辣", 办: "辦",
    边: "邊", 辽: "遼", 达: "達", 迁: "遷", 过: "過", 迈: "邁", 运: "運", 还: "還", 这: "這", 进: "進",
    远: "遠", 违: "違", 连: "連", 迟: "遲", 迩: "邇", 迳: "逕", 迹: "跡", 适: "適", 选: "選", 逊: "遜",
    递: "遞", 逻: "邏", 遗: "遺", 遥: "遙", 邓: "鄧", 邝: "鄺", 邬: "鄔", 邮: "郵", 邹: "鄒", 邺: "鄴",
    邻: "鄰", 郁: "鬱", 郄: "郤", 郏: "郟", 郐: "鄶", 郑: "鄭", 郓: "鄆", 郦: "酈", 郧: "鄖", 郸: "鄲",
    酝: "醞", 酦: "醱", 酱: "醬", 酽: "釅", 酾: "釃", 酿: "釀", 释: "釋", 里: "裡", 鉴: "鑑", 銮: "鑾",
    钆: "釓", 钇: "釔", 针: "針", 钉: "釘", 钊: "釗", 钋: "釙", 钌: "釕", 钍: "釷", 钎: "釺", 钏: "釧",
    钐: "釤", 钑: "鈒", 钒: "釩", 钓: "釣", 钔: "鍆", 钕: "釹", 钖: "鍚", 钗: "釵", 钘: "鈃", 钙: "鈣",
    钚: "鈈", 钛: "鈦", 钜: "鉅", 钝: "鈍", 钞: "鈔", 钟: "鐘", 钠: "鈉", 钡: "鋇", 钢: "鋼", 钣: "鈑",
    钤: "鈐", 钥: "鑰", 钦: "欽", 钧: "鈞", 钨: "鎢", 钩: "鉤", 钪: "鈧", 钫: "鈁", 钬: "鈥", 钭: "鈄",
    钮: "鈕", 钯: "鈀", 钰: "鈺", 钱: "錢", 钲: "鉦", 钳: "鉗", 钴: "鈷", 钵: "缽", 钶: "鈳", 钷: "鉕",
    钸: "鈽", 钹: "鈸", 钺: "鉞", 钻: "鑽", 钼: "鉬", 钽: "鉭", 钾: "鉀", 钿: "鈿", 铀: "鈾", 铁: "鐵",
    铂: "鉑", 铃: "鈴", 铄: "鑠", 铅: "鉛", 铆: "鉚", 铇: "鉋", 铈: "鈰", 铉: "鉉", 铊: "鉈", 铋: "鉍",
    铌: "鈮", 铍: "鈹", 铎: "鐸", 铏: "鉶", 铐: "銬", 铑: "銠", 铒: "鉺", 铓: "鋩", 铔: "錏", 铕: "銪",
    铖: "鋮", 铗: "鋏", 铘: "鋣", 铙: "鐃", 铚: "銍", 铛: "鐺", 铜: "銅", 铝: "鋁", 铞: "銱", 铟: "銦",
    铠: "鎧", 铡: "鍘", 铢: "銖", 铣: "銑", 铤: "鋌", 铥: "銩", 铦: "銛", 铧: "鏵", 铨: "銓", 铩: "鎩",
    铪: "鉿", 铫: "銚", 铬: "鉻", 铭: "銘", 铮: "錚", 铯: "銫", 铰: "鉸", 铱: "銥", 铲: "鏟", 铳: "銃",
    铴: "鐋", 铵: "銨", 银: "銀", 铷: "銣", 铸: "鑄", 铹: "鐒", 铺: "鋪", 铻: "鋙", 铼: "錸", 铽: "鋱",
    链: "鏈", 铿: "鏗", 销: "銷", 锁: "鎖", 锂: "鋰", 锃: "鋥", 锄: "鋤", 锅: "鍋", 锆: "鋯", 锇: "鋨",
    锈: "鏽", 锉: "銼", 锊: "鋝", 锋: "鋒", 锌: "鋅", 锍: "鋶", 锎: "鐦", 锏: "鐧", 锐: "銳", 锑: "銻",
    锒: "鋃", 锓: "鋟", 锔: "鋦", 锕: "錒", 锖: "錆", 锗: "鍺", 锘: "鍩", 错: "錯", 锚: "錨", 锛: "錛",
    锜: "錡", 锝: "鍀", 锞: "錁", 锟: "錕", 锠: "錩", 锡: "錫", 锢: "錮", 锣: "鑼", 锤: "錘", 锥: "錐",
    锦: "錦", 锧: "鑕", 锨: "鍁", 锩: "錈", 锪: "鍃", 锫: "錇", 锬: "錟", 锭: "錠", 键: "鍵", 锯: "鋸",
    锰: "錳", 锱: "錙", 锲: "鍥", 锳: "鍈", 锴: "鍇", 锵: "鏘", 锶: "鍶", 锷: "鍔", 锸: "鍤", 锹: "鍬",
    锺: "鍾", 锻: "鍛", 锼: "鎪", 锽: "鍠", 锾: "鍰", 锿: "鎄", 镀: "鍍", 镁: "鎂", 镂: "鏤", 镃: "鎡",
    镄: "鐨", 镅: "鎇", 镆: "鏌", 镇: "鎮", 镈: "鎛", 镉: "鎘", 镊: "鑷", 镌: "鐫", 镍: "鎳", 镎: "鎿",
    镏: "鎦", 镐: "鎬", 镑: "鎊", 镒: "鎰", 镓: "鎵", 镔: "鑌", 镕: "鎔", 镖: "鏢", 镗: "鏜", 镘: "鏝",
    镙: "鏍", 镚: "鏰", 镛: "鏞", 镜: "鏡", 镝: "鏑", 镞: "鏃", 镟: "鏇", 镠: "鏐", 镡: "鐔", 镢: "鐝",
    镣: "鐐", 镤: "鏷", 镥: "鑥", 镦: "鐓", 镧: "鑭", 镨: "鐠", 镩: "鑹", 镪: "鏹", 镫: "鐙", 镬: "鑊",
    镭: "鐳", 镮: "鐶", 镯: "鐲", 镰: "鐮", 镱: "鐿", 镲: "鑔", 镳: "鑣", 镴: "鑞", 长: "長", 门: "門",
    闩: "閂", 闪: "閃", 闫: "閆", 闭: "閉", 问: "問", 闯: "闖", 闰: "閏", 闱: "闈", 闲: "閒", 闳: "閎",
    间: "間", 闵: "閔", 闶: "閌", 闷: "悶", 闸: "閘", 闹: "鬧", 闺: "閨", 闻: "聞", 闼: "闥", 闽: "閩",
    闾: "閭", 阀: "閥", 阁: "閣", 阂: "閡", 阃: "閫", 阄: "鬮", 阅: "閱", 阆: "閬", 阇: "闍", 阈: "閾",
    阉: "閹", 阊: "閶", 阋: "鬩", 阌: "閿", 阍: "閽", 阎: "閻", 阏: "閼", 阐: "闡", 阑: "闌", 阒: "闃",
    阔: "闊", 阕: "闋", 阖: "闔", 阗: "闐", 阙: "闕", 阚: "闞", 队: "隊", 阳: "陽", 阴: "陰", 阵: "陣",
    阶: "階", 际: "際", 陆: "陸", 陈: "陳", 陉: "陘", 陕: "陝", 陧: "隉", 陨: "隕", 险: "險", 随: "隨",
    隐: "隱", 隶: "隸", 难: "難", 雏: "雛", 雠: "讎", 雳: "靂", 雾: "霧", 霁: "霽", 霉: "黴", 霭: "靄",
    靓: "靚", 静: "靜", 面: "麵", 靥: "靨", 鞑: "韃", 鞒: "鞽", 鞯: "韉", 韦: "韋", 韧: "韌", 韩: "韓",
    韪: "韙", 韫: "韞", 韬: "韜", 韵: "韻", 页: "頁", 顶: "頂", 顷: "頃", 项: "項", 顺: "順", 须: "須",
    顼: "頊", 顽: "頑", 顾: "顧", 顿: "頓", 颀: "頎", 颁: "頒", 颂: "頌", 颃: "頏", 预: "預", 颅: "顱",
    领: "領", 颇: "頗", 颈: "頸", 颉: "頡", 颊: "頰", 颌: "頜", 颍: "潁", 颎: "熲", 颏: "頦", 颐: "頤",
    频: "頻", 颓: "頹", 颔: "頷", 颖: "穎", 颗: "顆", 题: "題", 额: "額", 颚: "顎", 颛: "顓", 颜: "顏",
    额: "額", 颞: "顳", 颟: "顢", 颠: "顛", 颡: "顙", 颢: "顥", 颤: "顫", 颥: "顬", 颦: "顰", 颧: "顴",
    风: "風", 飏: "颺", 飐: "颭", 飑: "飆", 飒: "颯", 飓: "颶", 飔: "颸", 飕: "颼", 飖: "颻", 飘: "飄",
    飙: "飆", 飚: "飈", 飞: "飛", 饥: "飢", 饦: "飥", 饧: "餳", 饨: "飩", 饩: "餼", 饪: "飪", 饫: "飫",
    饬: "飭", 饭: "飯", 饮: "飲", 饯: "餞", 饰: "飾", 饱: "飽", 饲: "飼", 饳: "飿", 饴: "飴", 饵: "餌",
    饶: "饒", 饷: "餉", 饸: "餄", 饹: "餎", 饺: "餃", 饻: "餏", 饼: "餅", 饽: "餑", 饿: "餓", 馀: "餘",
    馁: "餒", 馂: "餕", 馃: "餜", 馄: "餛", 馅: "餡", 馆: "館", 馇: "餷", 馈: "饋", 馉: "餶", 馊: "餿",
    馋: "饞", 馌: "饁", 馍: "饃", 馎: "餺", 馏: "餾", 馐: "饈", 馑: "饉", 馒: "饅", 馓: "饊", 馔: "饌",
    馕: "饢", 马: "馬", 驭: "馭", 驮: "馱", 驯: "馴", 驰: "馳", 驱: "驅", 驲: "馹", 驳: "駁", 驴: "驢",
    驵: "駔", 驶: "駛", 驷: "駟", 驸: "駙", 驹: "駒", 驺: "騶", 驻: "駐", 驼: "駝", 驽: "駑", 驾: "駕",
    驿: "驛", 骀: "駘", 骁: "驍", 骂: "罵", 骄: "驕", 骅: "驊", 骆: "駱", 骇: "駭", 骈: "駢", 骊: "驪",
    骋: "騁", 验: "驗", 骏: "駿", 骐: "騏", 骑: "騎", 骒: "騍", 骓: "騅", 骖: "驂", 骗: "騙", 骘: "騭",
    骙: "騤", 骚: "騷", 骛: "騖", 骜: "驁", 骝: "騮", 骞: "騫", 骟: "騸", 骠: "驃", 骡: "騾", 骢: "驄",
    骣: "驏", 骤: "驟", 骥: "驥", 骧: "驤", 骨: "骨", 髅: "髏", 髋: "髖", 髌: "髕", 鬓: "鬢", 魇: "魘",
    鱼: "魚", 鲁: "魯", 鲂: "魴", 鲅: "鮁", 鲆: "鮃", 鲇: "鮎", 鲈: "鱸", 鲋: "鮒", 鲍: "鮑", 鲎: "鱟",
    鲐: "鮐", 鲑: "鮭", 鲒: "鮚", 鲔: "鮪", 鲕: "鮞", 鲚: "鱭", 鲛: "鮫", 鲜: "鮮", 鲞: "鯗", 鲟: "鱘",
    鲠: "鯁", 鲡: "鱺", 鲢: "鰱", 鲣: "鰹", 鲤: "鯉", 鲥: "鰣", 鲦: "鰷", 鲧: "鯀", 鲨: "鯊", 鲩: "鯇",
    鲫: "鯽", 鲭: "鯖", 鲮: "鯪", 鲰: "鯫", 鲱: "鯡", 鲲: "鯤", 鲳: "鯧", 鲴: "鯝", 鲵: "鯢", 鲶: "鯰",
    鲷: "鯛", 鲸: "鯨", 鲺: "鯴", 鲻: "鯔", 鲼: "鱝", 鲽: "鰈", 鲾: "鰏", 鳀: "鯷", 鳁: "鰛", 鳃: "鰓",
    鳄: "鱷", 鳅: "鰍", 鳆: "鰒", 鳇: "鰉", 鳊: "鯿", 鳋: "鰠", 鳌: "鰲", 鳍: "鰭", 鳎: "鰨", 鳏: "鰥",
    鳐: "鰩", 鳓: "鰳", 鳔: "鰾", 鳕: "鱈", 鳖: "鱉", 鳗: "鰻", 鳘: "鰵", 鳙: "鱅", 鳜: "鱖", 鳝: "鱔",
    鳞: "鱗", 鳟: "鱒", 鳢: "鱧", 鸟: "鳥", 鸠: "鳩", 鸡: "雞", 鸢: "鳶", 鸣: "鳴", 鸥: "鷗", 鸦: "鴉",
    鸨: "鴇", 鸩: "鴆", 鸪: "鴣", 鸫: "鶇", 鸬: "鸕", 鸭: "鴨", 鸯: "鴦", 鸱: "鴟", 鸲: "鴝", 鸳: "鴛",
    鸵: "鴕", 鸶: "鷥", 鸷: "鷙", 鸸: "鴯", 鸹: "鴰", 鸺: "鵂", 鸻: "鴴", 鸼: "鵃", 鸽: "鴿", 鸾: "鸞",
    鸿: "鴻", 鹁: "鵓", 鹂: "鸝", 鹃: "鵑", 鹄: "鵠", 鹅: "鵝", 鹆: "鵒", 鹇: "鷳", 鹈: "鵜", 鹉: "鵡",
    鹊: "鵲", 鹋: "鶓", 鹌: "鵪", 鹍: "鵾", 鹎: "鵯", 鹏: "鵬", 鹑: "鶉", 鹕: "鶘", 鹗: "鶚", 鹘: "鶻",
    鹚: "鶿", 鹛: "鶥", 鹜: "鶩", 鹞: "鷂", 鹣: "鶼", 鹤: "鶴", 鹦: "鸚", 鹧: "鷓", 鹨: "鷚", 鹩: "鷯",
    鹪: "鷦", 鹫: "鷲", 鹬: "鷸", 鹭: "鷺", 鹰: "鷹", 鹳: "鸛", 鹾: "鹺", 麦: "麥", 黄: "黃", 黉: "黌",
    黡: "黶", 黩: "黷", 黪: "黲", 黾: "黽", 鼋: "黿", 鼍: "鼉", 鼹: "鼴", 齐: "齊", 齑: "齏", 齿: "齒",
    龀: "齔", 龃: "齟", 龄: "齡", 龅: "齙", 龆: "齠", 龇: "齜", 龈: "齦", 龉: "齬", 龊: "齪", 龋: "齲",
    龌: "齷", 龙: "龍", 龚: "龔", 龛: "龕"
  };
  return text.replace(/[\s\S]/g, (char) => map[char] || char);
}

function generateBlogTranslations() {
  const topicCount = new Set(articles.map((article) => article.category)).size;
  const zhCN = {
    "Use my dimensions for this bookcase": "按我的尺寸规划书柜",
    "Research notes for builders, makers, and layout-obsessed planners.": "给建造者、手作爱好者和排版控的研究笔记。",
    "Research notes for builders, makers, document workflows, labeling systems, meeting notes, musicians, wellness apps, and layout-obsessed planners.": "给建造者、手作爱好者、文档流程、标签系统、会议笔记、音乐练习、健康工具和排版控的研究笔记。",
    "Research notes for builders, makers, document workflows, audio tools, shift calendars, labeling systems, meeting notes, musicians, wellness apps, and layout-obsessed planners.": "给建造者、手作爱好者、文档流程、音频工具、排班日历、标签系统、会议笔记、音乐练习、健康工具和排版控的研究笔记。",
    "Research notes for builders, makers, kitchen organizers, QR workflows, document tools, audio tools, shift calendars, labeling systems, meeting notes, musicians, wellness apps, and layout-obsessed planners.": "给建造者、手作爱好者、厨房整理、二维码流程、文档工具、音频工具、排班日历、标签系统、会议笔记、音乐练习、健康工具和排版控的研究笔记。",
    "Research notes for builders, makers, small businesses, kitchen organizers, QR workflows, document tools, audio tools, shift calendars, labeling systems, meeting notes, musicians, wellness apps, and layout-obsessed planners.": "给建造者、手作爱好者、小企业、厨房整理、二维码流程、文档工具、音频工具、排班日历、标签系统、会议笔记、音乐练习、健康工具和排版控的研究笔记。",
    "Practical guides for CutList projects and maker workflows.": "CutList 项目和创作者工作流实用指南。",
    "Deeper articles on CutList optimization, QuiltFit planning, stair stringer geometry, and tile layout strategy, with decision metrics for real projects.": "深入文章覆盖 CutList 优化、QuiltFit 规划、楼梯梁几何和瓷砖排版策略，并提供真实项目可用的决策指标。",
    "Deeper articles on CutList optimization, Labelary photo labeling, private meeting transcription, PDF scanning, Cadenza music practice, QuiltFit planning, tinnitus sound masking, stair stringer geometry, and tile layout strategy, with decision metrics for real projects.": "深入文章覆盖 CutList 优化、Labelary 照片标签、私密会议转写、PDF 扫描、Cadenza 音乐练习、QuiltFit 规划、耳鸣声音遮蔽、楼梯梁几何和瓷砖排版策略，并提供真实项目可用的决策指标。",
    "Deeper articles on CutList optimization, Labelary photo labeling, private meeting transcription, speaker audio testing, work shift scheduling, PDF scanning, Cadenza music practice, QuiltFit planning, tinnitus sound masking, stair stringer geometry, and tile layout strategy, with decision metrics for real projects.": "深入文章覆盖 CutList 优化、Labelary 照片标签、私密会议转写、扬声器音频测试、轮班排班、PDF 扫描、Cadenza 音乐练习、QuiltFit 规划、耳鸣声音遮蔽、楼梯梁几何和瓷砖排版策略，并提供真实项目可用的决策指标。",
    "Deeper articles on CutList optimization, fridge inventory, pantry labeling, address label printing, QR code generation, Labelary photo labeling, private meeting transcription, speaker audio testing, work shift scheduling, PDF scanning, Cadenza music practice, QuiltFit planning, tinnitus sound masking, stair stringer geometry, and tile layout strategy, with decision metrics for real projects.": "深入文章覆盖 CutList 优化、冰箱库存、厨房标签、地址标签打印、二维码生成、Labelary 照片标签、私密会议转写、扬声器音频测试、轮班排班、PDF 扫描、Cadenza 音乐练习、QuiltFit 规划、耳鸣声音遮蔽、楼梯梁几何和瓷砖排版策略，并提供真实项目可用的决策指标。",
    "Deeper articles on CutList optimization, iPhone utility apps, fridge inventory, pantry labeling, address label printing, QR code generation, photo privacy, invoices, receipts, printing, habits, fasting, image compression, Labelary photo labeling, private meeting transcription, speaker audio testing, work shift scheduling, PDF scanning, Cadenza music practice, QuiltFit planning, tinnitus sound masking, stair stringer geometry, and tile layout strategy.": "深入文章覆盖 CutList 优化、iPhone 工具类 app、冰箱库存、厨房标签、地址标签打印、二维码生成、照片隐私、发票、收据、打印、习惯、轻断食、图片压缩、Labelary 照片标签、私密会议转写、扬声器音频测试、轮班排班、PDF 扫描、Cadenza 音乐练习、QuiltFit 规划、耳鸣声音遮蔽、楼梯梁几何和瓷砖排版策略。",
    "Browse focused articles on plywood cut lists, woodworking calculators, maker apps, labeling, scanning, audio tools, shift calendars, QuiltFit planning, tile layouts, and stair stringer geometry.": "浏览胶合板切割清单、木工计算器、创作者应用、标签、扫描、音频工具、排班日历、QuiltFit 规划、瓷砖排版和楼梯梁几何等专题文章。",
    "Featured reads": "精选文章",
    "Start with the latest practical guides.": "从最新实用指南开始。",
    [`View all ${articles.length + oldGuides.length} articles`]: `查看全部 ${articles.length + oldGuides.length} 篇文章`,
    "Browse by topic": "按主题浏览",
    "Latest guidance from every collection.": "浏览各专题的最新指南。",
    "Open a recent guide, or jump to the full filtered directory for that topic.": "打开最新指南，或进入该主题的完整筛选目录。",
    "Sheet optimization and shop workflow.": "板材优化与工坊流程。",
    "Digital quilt planning and fabric decisions.": "数字化拼布规划与布料决策。",
    "Stringer geometry, comfort, and remodel planning.": "楼梯梁几何、舒适度与改造规划。",
    "Tile layout, waste, joints, and wet-area planning.": "瓷砖排版、损耗、美缝与湿区规划。",
    "Receipt tracking, mileage logs, and private expense records for contractors, makers, and small business.": "面向承包商、创作者和小企业的收据追踪、里程记录与私密费用记录。",
    "AI photo label making, printable labels, batch labels, and organization workflows.": "AI 照片标签制作、可打印标签、批量标签和收纳流程。",
    "Private meeting transcription, speaker labels, offline notes, interviews, lectures, and voice-to-text workflows.": "私密会议转写、说话人标签、离线笔记、采访、课堂和语音转文字流程。",
    "Frequency generation, stereo channel checks, speaker placement, low-frequency tones, and reference sound level workflows.": "频率发生器、立体声声道检查、扬声器摆位、低频音和参考音量流程。",
    "Rotating shifts, 6x2 schedules, day-off planning, private roster calendars, and shift-worker workflows.": "轮班、6x2 班表、休息日规划、私密班表日历和轮班工作者流程。",
    "Fridge inventory, expiration reminders, freezer tracking, meal planning, and private kitchen records.": "冰箱库存、过期提醒、冷冻室追踪、meal plan 和私密厨房记录。",
    "Printable pantry labels, expiry date labels, freezer labels, no-login kitchen organization, and label templates.": "可打印 pantry 标签、过期日期标签、冷冻标签、无需登录的厨房整理和标签模板。",
    "Mailing labels, Avery templates, return address labels, envelopes, holiday cards, and printable PDFs.": "邮寄标签、Avery 模板、回邮地址标签、信封、节日贺卡和可打印 PDF。",
    "QR code generation, Wi-Fi QR codes, scanning history, private QR libraries, PNG export, and PDF sharing.": "二维码生成、Wi-Fi 二维码、扫描历史、私密二维码库、PNG 导出和 PDF 分享。",
    "Metronome, tuner, rhythm, intonation, and private music practice workflows.": "节拍器、调音器、节奏、音准和私密音乐练习流程。",
    "Sound masking, sleep sounds, privacy, and evidence-aware app positioning.": "声音遮蔽、睡眠声音、隐私和基于证据边界的 App 定位。",
    "Existing WoodCutTool guides.": "已有 WoodCutTool 指南。",
    "research briefs": "研究简报",
    "planning disciplines": "规划领域",
    "topic areas": "主题领域",
    "47 articles": "47 篇文章",
    "45 research briefs": "45 篇研究文章",
    "4 planning disciplines": "4 个规划领域",
    [`${articles.length + oldGuides.length} articles`]: `${articles.length + oldGuides.length} 篇文章`,
    [`${articles.length} research briefs`]: `${articles.length} 篇研究文章`,
    [`${topicCount} topic areas`]: `${topicCount} 个主题领域`,
    "Core guides": "核心指南",
    "Classic guide": "经典指南",
    "Wood Cutting Calculator Guide": "木材切割计算器指南",
    "Kerf, stock size, grain direction, and waste reduction.": "锯缝、板材尺寸、纹理方向与减少浪费。",
    "How To Optimize Material Layout": "如何优化材料排版",
    "Batching, rotation, offcut preservation, and cleaner layouts.": "批量规划、旋转、余料保留和更清晰的排版。"
  };

  for (const article of articles) {
    // Research explainers retain the source text until editorial translations
    // exist. Category templates would replace their evidence with unrelated copy.
    const retainSource = article.useGenericTranslation === false;
    const templates = retainSource ? null : zhSectionTemplates[article.category] || generatedAppZhTemplate(article.category);
    const title = zhTitle(article);
    zhCN[article.title] = title;
    zhCN[article.description] = retainSource ? article.description : zhDescription(article);
    zhCN[article.kicker] = retainSource ? article.kicker : zhKicker(article);
    zhCN[article.readTime] = zhReadTime(article.readTime);
    zhCN[readTimeLabel(article.readTime)] = zhReadTime(article.readTime);
    zhCN[`${article.kicker} · ${readTimeLabel(article.readTime)}`] = `${zhKicker(article)} · ${zhReadTime(article.readTime)}`;
    zhCN[article.category] = zhCategory[article.category] || article.category;
    const dates = articleDates(article);
    if (dates.published) {
      zhCN[`Published ${formatArticleDate(dates.published)}`] = `发布于 ${formatArticleDate(dates.published, "zh-CN")}`;
    }
    zhCN[`Updated ${formatArticleDate(dates.modified)}`] = `更新于 ${formatArticleDate(dates.modified, "zh-CN")}`;

    article.sections.forEach(([heading, body], index) => {
      zhCN[heading] = templates?.headings[index] || heading;
      zhCN[body] = templates?.bodies[index] || body;
    });

    article.checklist.forEach((item, index) => {
      zhCN[item] = templates?.checklist[index] || item;
    });

    const research = retainSource ? article.researchBrief : researchBriefs[article.slug] || fallbackResearchBrief(article);
    if (research) {
      if (retainSource) {
        for (const value of [research.question, research.insight, ...research.metrics]) zhCN[value] = value;
        continue;
      }
      zhCN[research.question] = `这篇文章关注“${title}”中最容易影响结果的关键问题。`;
      zhCN[research.insight] = zhDescription(article);
      research.metrics.forEach((metric, index) => {
        const labels = {
          CutList: ["板材数量", "浪费比例", "零件准确度", "可复用余料"],
          QuiltFit: ["拼布块数量", "布料余量", "购物清单完成度", "缝制进度"],
          Stairs: ["总高度", "踏步一致性", "总进深", "现场校验"],
          Tile: ["边缘切片", "图案损耗", "对线质量", "施工风险"]
        };
        zhCN[metric] = labels[article.category]?.[index] || metric;
      });
    }
  }

  return {
    "zh-CN": zhCN,
    "zh-TW": Object.fromEntries(Object.entries(zhCN).map(([key, value]) => [key, toTraditional(value)]))
  };
}

function pageHeadValue(html, pattern) {
  return html.match(pattern)?.[1]?.trim() || "";
}

function legalPageJsonLd(html) {
  const canonical = pageHeadValue(html, /<link rel="canonical" href="([^"]+)">/);
  const title = pageHeadValue(html, /<title>([^<]+)<\/title>/).replace(/\s+\|\s+WoodCutTool$/, "");
  const description = pageHeadValue(html, /<meta name="description" content="([^"]+)">/);
  if (!canonical || !title || !description) return "";

  const graph = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: canonical,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: "WoodCutTool",
      url: "https://woodcuttool.com/"
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://woodcuttool.com/" },
        { "@type": "ListItem", position: 2, name: title, item: canonical }
      ]
    }
  };
  return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n  </script>`;
}

function ensureLegalJsonLd(html) {
  if (/<script[^>]+type=["']application\/ld\+json["'][^>]*>/i.test(html)) return html;
  const schema = legalPageJsonLd(html);
  if (!schema) return html;
  return html.replace(/  <link rel="icon"/, `  ${schema}\n  <link rel="icon"`);
}

function updateExistingHtml() {
  const htmlFiles = [
    "index.html",
    "apps/index.html",
    "apps/cutlist/index.html",
    "apps/quiltfit/index.html",
    "apps/pdfscanner/index.html",
    "apps/receipt/index.html",
    "blog/wood-cutting-calculator-guide/index.html",
    "blog/how-to-optimize-material-layout/index.html",
    "board-foot-calculator/index.html",
    "cut-list-calculator/index.html",
    "cutlist/index.html",
    "legal/cutlist/privacy/index.html",
    "legal/cutlist/support/index.html",
    "legal/quiltfit/privacy/index.html",
    "legal/quiltfit/support/index.html",
    "legal/Stringer/privacy/index.html",
    "legal/Stringer/support/index.html",
    "legal/Tinnitus/privacy/index.html",
    "legal/Tinnitus/support/index.html",
    "plywood-cut-calculator/index.html",
    "privacy-policy/index.html",
    "quiltfit/index.html",
    "stair-stringer-calculator/index.html",
    "stringer/index.html",
    "terms-of-service/index.html",
    "tile-calculator/index.html",
    "wood-waste-calculator/index.html"
  ];

  for (const file of htmlFiles) {
    const path = join(root, file);
    let html = readFileSync(path, "utf8");
    html = html.replaceAll("20260619-research-blog", version);
    html = html.replaceAll("20260619-hobby-projects", version);
    html = html.replaceAll("20260619-blog-directory", version);
    html = html.replaceAll("20260619-app-library", version);
    html = html.replaceAll("20260619-blogs", version);
    html = html.replaceAll("20260619-brand-case", version);
    html = html.replaceAll("20260619-app-directory", version);
    if (file !== "index.html") {
      html = html.replaceAll(/\/assets\/styles\.css\?v=[^"]+"/g, '/assets/styles.css"');
      html = html.replaceAll(/\/assets\/app\.js\?v=[^"]+"/g, '/assets/app.js"');
    }
    html = html.replaceAll('<a href="/apps/">Apps</a><a href="/blog/">Blogs</a>', '<a href="/blog/">Blogs</a><a href="/apps/">Apps</a>');
    html = html.replaceAll('<a class="active" href="/apps/">Apps</a><a href="/blog/">Blogs</a>', '<a href="/blog/">Blogs</a><a class="active" href="/apps/">Apps</a>');
    html = html.replace(/<a class="active" href="\/blog\/[^"]+\/">[^<]+<\/a>/g, '<a class="active" href="/blog/">Blogs</a>');
    html = html.replace(/<a href="\/blog\/wood-cutting-calculator-guide\/">Blog<\/a>/g, '<a href="/blog/">Blogs</a>');
    html = html.replace(/<a href="\/#guides">Guides<\/a>/g, '<a href="/blog/">Blogs</a>');
    html = html.replaceAll('<a href="/apps/">Apps</a><a href="/blog/">Blogs</a> /', '<a href="/apps/">Apps</a> /');
    html = html.replaceAll('<a class="active" href="/apps/">Apps</a><a href="/blog/">Blogs</a><a href="/apps/cutlist/">CutList</a><a href="/apps/quiltfit/">QuiltFit</a><a href="/blog/">Blogs</a>', '<a class="active" href="/apps/">Apps</a><a href="/blog/">Blogs</a><a href="/apps/cutlist/">CutList</a><a href="/apps/quiltfit/">QuiltFit</a>');
    html = html.replaceAll('<a href="/apps/">Apps</a><a href="/blog/">Blogs</a><a href="/blog/">Blogs</a>', '<a href="/apps/">Apps</a><a href="/blog/">Blogs</a>');
    if (file.startsWith("legal/")) {
      html = ensureLegalJsonLd(html);
    }
    writeFileSync(path, html);
  }

  for (const file of ["blog/wood-cutting-calculator-guide/index.html", "blog/how-to-optimize-material-layout/index.html"]) {
    const path = join(root, file);
    let html = readFileSync(path, "utf8");
    html = html.replace(/<header class="site-header">[\s\S]*?<\/header>/, header("Blogs"));
    html = html.replace(/\/assets\/(?:styles|apps|editorial)\.css(?:\?v=[^"]+)?/g, "/assets/editorial.css");
    html = html.replace(/\/assets\/app\.js(?:\?v=[^"]+)?/g, "/assets/content-page.js");
    writeFileSync(path, html);
  }
}

mkdirSync(join(root, "blog"), { recursive: true });
writeFileSync(join(root, "blog", "index.html"), blogIndex());
mkdirSync(join(root, "blog", "archive"), { recursive: true });
writeFileSync(join(root, "blog", "archive", "index.html"), blogArchive());
writeFileSync(join(root, "assets", "blog-search-index.json"), `${JSON.stringify(blogSearchIndex())}\n`);

const legacyLearnSlugMap = {
  "mobile-workbench-cut-list-planner": "mobile-workbench-caster-planning",
  "garage-cabinet-plywood-sheet-calculator": "garage-cabinet-material-estimate-guide",
  "mudroom-locker-cut-list-planner": "mudroom-locker-planning-guide",
  "plywood-grain-direction-cabinet-panels": "grain-direction-in-plywood-layouts",
  "cabinet-back-panel-cut-list": "cabinet-box-cut-list-basics",
  "french-cleat-wall-plywood-layout": "french-cleat-tool-holder-planning",
  "plywood-workbench-material-calculator": "workbench-material-planning-guide",
  "wall-cabinet-hanging-cleat-guide": "wall-cabinet-plywood-layout-guide"
};

function resolveLegacyLearnLinks(html) {
  for (const [from, to] of Object.entries(legacyLearnSlugMap)) {
    html = html.replaceAll(`/learn/${from}/`, `/learn/${to}/`);
  }
  return html;
}

for (const article of articles) {
  const dir = join(root, "blog", article.slug);
  mkdirSync(dir, { recursive: true });
  const html = resolveLegacyLearnLinks(articlePage(article));
  writeFileSync(join(dir, "index.html"), applyGeneratedBlogIndexability(html));
}

updateExistingHtml();

buildBlogTranslationShards(root, articles, generateBlogTranslations(), escapeHtml);

writeFileSync(join(root, "feed.xml"), buildRssFeed(root, articles, escapeHtml));
