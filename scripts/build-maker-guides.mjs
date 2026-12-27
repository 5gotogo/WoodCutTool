import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { SITE, SITE_NAME, DEFAULT_OG_IMAGE, breadcrumbJsonLd, ogTags } from "./seo-meta.mjs";
import { makers, guideActions } from "./maker-workflows.mjs";
import { textileGuides } from "./textile-guides.mjs";
import { tradeTools } from "./trade-tools.mjs";
import { escape as e } from "../assets/trade/shared.js";

const guides = {
  ...textileGuides,
  ceiling: {
    title: "How to balance drop ceiling border tiles",
    description: "Compare border widths for a 600 mm ceiling grid. Count whole panels, side cuts and corners, then check spares and full cartons for a rectangular room.",
    intro: "A 4,300 mm wall leaves just 100 mm after seven 600 mm panels. Splitting that remainder gives two strips only 50 mm wide. Removing one full panel from the middle makes both borders 350 mm wide.",
    sections: [
      ["Use the spacing on the grid drawing", "Start with the planned grid module along each axis. The physical face of a panel may be smaller so that it fits its opening. Using the face size as the spacing compounds that difference across the room. This example counts grid openings. Final panel cut dimensions depend on the edge and support details of the system."],
      ["Lay out each direction separately", "Sketch the 4,300 × 3,500 mm rectangle. Across the width, draw six whole columns between the two 350 mm edges. Along the depth, five panels would leave 500 mm. Return one 600 mm module to the border allowance, then divide 1,100 by two. The two 550 mm ends leave four full rows.</p><p>Check the arithmetic in both directions. The width is 350 + 6 × 600 + 350. The depth is 550 + 4 × 600 + 550. The grid has eight columns and six rows, including cut positions."],
      ["Count corners once", "The center uses 6 × 4 = 24 full panels. The left and right edges take eight pieces measuring 350 × 600 mm. The top and bottom edges take twelve at 600 × 550 mm. Four corners at 350 × 550 mm finish the count. Adding both full perimeter rows and both full perimeter columns would count every corner twice.</p><p>Allowing one fresh panel per opening gives 48 panels. Five percent extra adds 2.4, rounded up to three. With eight panels in a carton, 51 panels require seven cartons. The 56 delivered panels include the three planned spares and another five from rounding."],
      ["Try an exact multiple", "In the calculator, change only the room width to 4,800 mm. Eight complete columns now fit. There are still 48 openings, but 32 are full panels and only 16 need cuts. Keeping the original side borders in the order would misstate the cutting work even though the total panel count happens to agree.</p><p>Check the layout against a reflected ceiling plan. Record lights, diffusers and changes of level separately. This count does not size or locate suspension hardware."]
    ]
  },
  floorquote: {
    title: "How many cartons of plank flooring do you need?",
    description: "Follow a row-by-row plank estimate. Check starter offcuts, narrow edge rows and carton rounding to see when a small change adds a whole box.",
    intro: "A 60-plank layout with 5% extra needs eight cartons of eight. Raising the allowance to 7% takes the same room to nine cartons. Check the cuts before applying either percentage.",
    sections: [
      ["Start with the installed face", "Use the width a plank covers once joined. A projecting tongue can make the loose board wider than its installed face. Sketch the direction of the run and label the two walls parallel to it. The worked example uses 1,200 × 200 mm planks in a 4,336 × 3,096 mm rectangle. Use the gap, stagger and minimum dimensions specified for your own product."],
      ["Check the two edge rows", "With the example gap of 8 mm at each wall, the clear run is 4,320 mm and the width is 3,080 mm. Fifteen full rows cover 3,000 mm and leave 80 mm on one side. The calculator balances that strip by sharing a full row between the edges. Fourteen middle rows plus two 140 mm edges cover the same width.</p><p>Each edge still consumes plank stock. Dividing the clear area by one plank gives 55.44 plank areas, or 56 rounded up. Seven cartons cover that area on paper. The cutting schedule needs more."],
      ["Trace an offcut into the next row", "The first row uses a full starter, two full middle planks and a 720 mm end. Subtract the end and a 3 mm kerf from a 1,200 mm plank. Mark the remaining 477 mm piece as a possible starter. Confirm which factory edge remains and that the locking profile faces the correct direction.</p><p>In row two, 477 + 3 × 1,200 + 243 = 4,320 mm. The 243 mm end clears the example minimum of 200 mm. The nearest adjacent joints are 477 mm apart, above the 300 mm entered for this plan. Inspect the actual product instructions for any additional pattern restrictions."],
      ["Price the purchase, then the job", "Across sixteen rows the schedule uses 60 fresh planks and 11 reused starts. At 5%, 63 planks are required. Eight cartons supply 64 planks for $416 at $52 each. At 7%, 64.2 rounds up to 65 planks. That ninth carton raises the order to $468.</p><p>Download both schedules and mark which reserve you chose. Keep transitions, underlay, preparation and labor on separate lines in the quote. For several rooms, pool leftovers only when the products and installation direction match."]
    ]
  },
  flashing: {
    title: "Check a U-channel blank with a test bend",
    description: "Measure one 90° bend deduction and apply it twice to a U-channel. Check flat width, bend centers and the effect of a changed material or setup.",
    intro: "A U-channel with 45, 100 and 35 mm outside dimensions needs a 174 mm blank if each 90° bend deducts 3 mm. A single test bend can give you that deduction for a matching material and setup.",
    sections: [
      ["Keep the drawing convention consistent", "Draw the section and extend the outside faces until the lines intersect. Use these virtual corners for the outside dimensions. Measuring only to the point where a flat face starts curving will give shorter lengths. The calculator expects the two leg heights and the overall outside width across the base.</p><p>Use this method for two matching right-angle bends. A return flange, hem or a second bend made with a different radius needs its own development."],
      ["Read the deduction from a sample", "Suppose a 100 mm wide flat sample finishes with outside legs of 57 and 46 mm after one 90° bend. The sum is 103 mm. Subtract the original 100 mm width to get a 3 mm deduction. Record the thickness, inside radius, material, orientation and tooling with the result. Check the angle after springback before treating the sample as a right angle."],
      ["Compare the model with the measurement", "Start with the example 1.5 mm thickness, 2 mm inside radius and K-factor of 0.4. Leave the measured deduction at zero. The model gives about 2.916 mm per bend and a 174.17 mm blank. Now enter 3 mm in the measured deduction field. The calculation uses that value for each bend, giving 45 + 100 + 35 − 2 × 3 = 174 mm.</p><p>The two estimates differ by about 0.17 mm across the blank. Check whether that matters for the drawing tolerance. Adding both the modeled and measured deductions would shorten the strip twice."],
      ["Read both marks from one edge", "For the measured case the left mark lies at 45 − 1.5 = 43.5 mm. From the same edge, the right mark lies at 174 − 35 + 1.5 = 140.5 mm. Their spacing is 97 mm. These are bend center references on the flat pattern. Machine-specific positioning and clearance still need a shop check.</p><p>Measure the first finished part at both legs and across the outside base. If dimensions drift after a material or tooling change, record a fresh sample and update the remaining blanks."]
    ]
  },
  spring: {
    title: "Crown molding angles for 38° and 45° spring",
    description: "Compare flat-cut crown molding settings for 90° and 92° corners. Identify the wall-side spring angle and check the miter and bevel against a worked example.",
    intro: "At a square corner, changing from a 45° spring to a 38° spring moves the flat-cut miter from 35.26° to 31.62°. The bevel moves the other way, from 30° to 33.86°.",
    name: "Crown Molding Angle Calculator",
    sources: [
      ["DEWALT · Flat and nested crown molding", "https://www.dewalt.ca/en-ca/resources/highlights-news/featured-articles/how-to-cut-crown-molding"],
      ["Kobalt · Compound angle chart, page 35", "https://pdf.lowes.com/productdocuments/57fb9249-645b-4078-9b8c-3a4dcdc56b9e/63405350.pdf#page=35"]
    ],
    sections: [
      ["Find the wall edge on the profile", "Look at the end of the molding in its installed position. Mark which edge meets the wall and which meets the ceiling. The calculator uses the angle from the wall to the broad back of the molding. For a profile marked 52°/38°, check the manufacturer’s drawing. If 38° is the wall-side angle, enter 38. Flipping the profile changes the geometry."],
      ["Measure the included angle", "Sketch the two walls as seen from above and write the interior opening between them. If the inside opening measures 92°, enter 92. The change of direction around that corner is 88°. An angle finder can display either convention, so label the sketch before entering a value. Leave the full opening in the calculator. It divides the corner between the two matching pieces."],
      ["Change one input at a time", "Start at 90° with a 45° spring. With the same corner, change the spring to 38° and check both numbers against the first pair above. Next, leave the spring at 38° and change the corner to 92°. The miter drops to <strong>30.73°</strong> and the bevel to <strong>33.19°</strong>. At 92° with a 45° spring the pair becomes 34.33° and 29.42°.</p><p>Changing face width alone leaves these angles unchanged. Width matters when checking capacity against the saw manual. A chart or scale may round a mathematical value to a different number of decimal places."],
      ["Keep a record for each corner", "For a level run with matching profiles, write the room, corner, wall-side spring and both angle magnitudes together. Label left and right pieces and which edge faces the ceiling. The web calculation assumes the molding lies flat. A nested setup holds it at its installed angle and uses a different method.</p><p>Use the manufacturer’s instructions for orientation, direction and tool limits. Verify a matching pair on scrap against the actual corner before committing finished lengths. If the profile or wall angle changes along a run, keep the revised pair with that specific corner."]
    ]
  }
};

for (const [key, guide] of Object.entries(guides)) {
  const m = makers[key], route = m.guide;
  const { title, intro, description, sections } = guide;
  const { name, sources } = tradeTools.find(t => t.route === m.tool) || guide;
  const canonical = SITE + route;
  const schema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: title, description, url: canonical, mainEntityOfPage: canonical, inLanguage: "en", image: DEFAULT_OG_IMAGE,
    author: { "@type": "Organization", name: "WoodCutTool Editorial Team", url: SITE + "/about/" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE + "/" },
    citation: sources.map(([,href]) => href)
  };
  const pageTitle = title + " | " + SITE_NAME;
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(pageTitle)}</title>
  <meta name="description" content="${e(description)}">
  <link rel="canonical" href="${canonical}">
  ${ogTags({title: pageTitle, description, canonical, type:"article"})}
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/assets/content.css">
  <script defer src="/assets/site-chrome.js"></script>
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>
  ${breadcrumbJsonLd([["Home", "/"], ["Tools", "/tools/"], [name, m.tool], [title, route]])}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-site-header></div>
  <main id="main" class="article-shell">
    <article class="article-body">
      <p class="breadcrumb"><a href="/">Home</a> / <a href="/tools/">Tools</a> / <a href="${m.tool}">${e(name)}</a></p>
      <h1>${e(title)}</h1>
      <p class="lead">${e(intro)}</p>
      <p class="article-byline">By <a href="/about/">WoodCutTool Editorial Team</a></p>
      ${guideActions(key)}
      ${sections.map(([heading, body]) => `<section><h2>${e(heading)}</h2><p>${body}</p></section>`).join("\n      ")}
      <p><a class="button" href="${m.tool}">${e(m.task)} →</a></p>
      <section><h2>References</h2><ul>${sources.map(([label,href]) => `<li><a href="${e(href)}">${e(label)}</a></li>`).join("")}</ul></section>
    </article>
  </main>
  <div data-site-footer></div>
</body>
</html>
`;
  const dir = resolve(import.meta.dirname, "..", "." + route);
  mkdirSync(dir, { recursive:true });
  writeFileSync(resolve(dir, "index.html"), html);
}
