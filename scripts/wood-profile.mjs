import { books, sourceUrl, references } from "./wood-evidence.mjs";
import { buyingNotes } from "./wood-buying-notes.mjs";
import { slugify } from "./wood-names.mjs";

// Original editorial budget labels only. Unpriced listings need a local quote.
const priceLabels = {
  Oak: "Medium to high", Walnut: "High", Birch: "Medium", Maple: "Medium to high", Cherry: "Medium to high",
  Pine: "Low", Cedar: "Medium", Ash: "Medium", Poplar: "Low to medium", Beech: "Medium",
  "White Oak": "Medium to high", "Red Oak": "Medium", "Black Walnut": "High", "Hard Maple": "Medium to high",
  "Soft Maple": "Medium", "Yellow Birch": "Medium", "Eastern White Pine": "Low",
  "Southern Yellow Pine": "Low to medium", "Western Red Cedar": "Medium", Teak: "High", Ipe: "High", Hickory: "Medium to high",
};

const softwoods = new Set([
  "Pine", "Eastern White Pine", "Southern Yellow Pine", "Ponderosa Pine", "Sugar Pine", "Radiata Pine", "Scots Pine",
  "Lodgepole Pine", "Cedar", "Western Red Cedar", "Eastern Red Cedar", "Aromatic Cedar", "Port Orford Cedar",
  "Redwood", "Douglas Fir", "Hemlock", "Western Hemlock", "Spruce", "Sitka Spruce", "Norway Spruce",
  "Engelmann Spruce", "Fir", "White Fir", "Balsam Fir", "Larch", "Tamarack", "Cypress", "Bald Cypress", "Yew",
  "Juniper", "Rimu", "Kauri", "Hoop Pine", "Araucaria",
]);

const tropical = new Set([
  "Mahogany", "Honduran Mahogany", "African Mahogany", "Spanish Cedar", "Sapele", "Utile", "Khaya", "Meranti",
  "Teak", "Burmese Teak", "Plantation Teak", "Ipe", "Cumaru", "Garapa", "Massaranduba", "Tigerwood", "Jatoba",
  "Purpleheart", "Padauk", "African Padauk", "Bubinga", "Wenge", "Zebrawood", "Cocobolo", "Bocote", "Ziricote",
  "Rosewood", "Indian Rosewood", "Brazilian Rosewood", "East Indian Rosewood", "Kingwood", "Ebony",
  "Gaboon Ebony", "Macassar Ebony", "Lignum Vitae", "Greenheart", "Balsa", "Mango", "Rubberwood", "Monkeypod",
  "Mora", "Figured Anigre", "Anigre", "Avodire", "Afromosia", "Iroko", "Ovangkol", "Shedua", "Movingui", "Limba",
  "Black Limba", "Leopardwood", "Canarywood", "Bloodwood", "Satine", "Mopane", "Beli", "Angelim Pedra",
  "Angelim Vermelho", "Andiroba", "Marupa", "Katalox", "Chechen", "Granadillo", "Mora Excelsa", "Sucupira",
  "Tornillo", "Peroba Rosa", "Goncalo Alves", "Yellowheart", "Pau Ferro", "Morado", "Benge", "Mun Ebony",
  "Merbau", "Keruing", "Kapur", "Balau",
]);

const topics = {
  "Honey Locust": "The honeylocust row gives a dry indentation reading but leaves the corresponding specific gravity blank. Weigh a sample to estimate a board. Black locust has a separate entry.",
  "Southern Yellow Pine": "The example below uses longleaf pine. Check the grade stamp and species in the actual bundle before using that number for a board sold under a group label.",
  "Redwood": "The young-growth and old-growth rows are separate. This comparison uses the young-growth entry. If a supplier offers reclaimed material, a sample from that lot is more useful.",
  "Douglas Fir": "The handbook splits Douglas-fir by region. The coast row below is one reference. If the seller quotes an interior group, use its own row or measure a finished piece.",
  "Soft Maple": "Soft maple is a trade group. The reference below is red maple. Ask whether the supplier is offering silver, red or another maple before estimating the weight of a batch.",
  "Hard Maple": "The reference is sugar maple. For a mixed load, ask which maple species are included and keep their dimensions and weights separate.",
  "Tornillo": "The two reported densities describe different samples. The lower value is for the Peruvian sample and the higher one for the Brazilian sample. These two observations do not define a grading range.",
  "African Mahogany": "The cited entry covers two named Khaya species. Other Khaya species have a separate table entry. An order that says only African mahogany needs a more specific identification.",
  "Khaya": "This comparison uses the two Khaya species on the named handbook page. The African mahogany entry here covers a different pair. Check which pair the seller means before applying a weight.",
  "Spanish Cedar": "Confirm that the supplier means Cedrela. Western redcedar has a different entry. The broad density range here makes weighing a representative offcut especially useful.",
  "Meranti": "This table uses dark red meranti. Check the subgroup on the sheet or board specification. A veneer face cannot establish the density of a complete plywood sheet.",
  "Red Elm": "Check the botanical identification. This reference is the slippery elm row. A local name on its own may refer to a different elm.",
  "Sucupira": "This reference is for Diplotropis purpurea. The handbook lists a separate Bowdichia group under the same name, so confirm the supplier’s identification before pricing transport.",
  "Ebony": "The reference describes the African group in this edition. Request a specific identification before using it for an ebony blank from a different region.",
  "Massaranduba": "The reference concerns Manilkara bidentata. Verify the botanical name on the delivery ticket, particularly for decking sold under a regional trade name.",
  "Wenge": "The handbook groups wenge and panga panga in a single entry. A board sold as wenge needs its own sample if a narrow weight range matters.",
  "Hoop Pine": "The handbook groups Araucaria timbers in this entry. Check the species on the order and whether the item is supplied as a board, laminated blank or sheet.",
  "Rubberwood": "This reference is for the wood itself. For a finger-jointed or strip-built top, take a sample across several strips so the measured piece represents the glued assembly.",
};
const units = (value, format = n => n.toLocaleString("en-US")) =>
  [value].flat().map(format).join("–");
const round = value => Number(value.toFixed(2)).toLocaleString("en-US");
export function profile(name, i) {
  const evidence = references[name];
  const note = buyingNotes[name] || topics[name];
  if (!evidence && !note) throw Error("Missing stock identification: " + name);
  const group = name === "Baltic Birch" ? "Sheet goods"
    : softwoods.has(name) ? "Softwood"
      : tropical.has(name) ? "Tropical hardwood" : "Hardwood";
  return {
    name, group, slug: slugify(name), position: i + 1, evidence, note,
    price: priceLabels[name] || "Get quote",
    density: evidence?.pounds ? units(evidence.pounds) + " lb/ft³" : "Measure sample",
    metric: evidence?.g12 ? Math.round(1120 * evidence.g12) + " kg/m³"
      : evidence?.pounds ? units(evidence.pounds, n => Math.round(n * 16.01846337)) + " kg/m³" : "No matched density",
    janka: evidence?.janka ? units(evidence.janka) + " lbf" : "No matched test",
    quarter: evidence?.pounds ? units(evidence.pounds, n => round(n / 4)) + " lb" : null,
  };
}

function cite(book, page) {
  return `<a href="${sourceUrl(book, page)}">${books[book]} · PDF p. ${page}</a>`;
}

// Keep broad names separate from species data. Compare only named, cited
// handbook rows on the same moisture basis and for the same finished size.
const namedExamples = {
  Oak: ["Red Oak", "White Oak", "Live Oak"],
  Maple: ["Hard Maple", "Soft Maple"],
  Ash: ["Black Ash", "White Ash"],
  Birch: ["Paper Birch", "Yellow Birch", "Sweet Birch"],
  Cedar: ["Western Red Cedar", "Eastern Red Cedar", "Port Orford Cedar"],
  Pine: ["Eastern White Pine", "Ponderosa Pine", "Southern Yellow Pine"],
  Fir: ["Balsam Fir", "White Fir"],
  Spruce: ["Sitka Spruce", "Engelmann Spruce"],
  Elm: ["American Elm", "Red Elm"],
  Walnut: ["Black Walnut"], Cherry: ["Black Cherry"], Beech: ["American Beech"],
  Hickory: ["Shagbark Hickory"], Poplar: ["Tulip Poplar"], Hemlock: ["Western Hemlock"],
  Alder: ["Red Alder"], Aspen: ["Quaking Aspen"], Cypress: ["Bald Cypress"],
};

function compareNamedRows(name) {
  const names = namedExamples[name];
  if (!names) return "";
  const rows = names.map(other => {
    const item = profile(other, 0);
    if (!item.evidence?.g12) throw new Error("Missing 12% comparison row: " + other);
    return `<li><a href="/wood/${item.slug}/">${item.evidence.label}</a> · ${item.density} · about <strong>${item.quarter}</strong> per piece</li>`;
  });
  return `<h3>Check the exact name on the quote</h3><p>For a 48 × 12 × ¾ inch piece at 12% moisture, use a reference only if the species matches.</p><ul>${rows.join("")}</ul>`;
}

export function evidenceText(wood) {
  const ref = wood.evidence;
  if (!ref) return `<p>WoodCutTool has no matched density or hardness entry for this listing. Ask the seller to identify the exact product and supply a weight for a known size, or use a rectangular sample from your order.</p>${compareNamedRows(wood.name)}`;
  const links = [cite(ref.book, ref.page)];
  if (ref.testPage && ref.testPage !== ref.page) links.push(cite(ref.book, ref.testPage));
  if (ref.g12) links.push(cite(62243, 12));
  const basis = ref.g12 ? `At 12% moisture, the table gives a specific gravity of ${ref.g12.toFixed(2)} on a 12%-volume basis. The density estimate is 1,000 × ${ref.g12.toFixed(2)} × 1.12 ≈ ${Math.round(1120 * ref.g12)} kg/m³. Divide by 16.0185 for pounds per cubic foot.`
    : ref.book === 69634
      ? "The density is reported for air-dry material. A listed Janka value comes from dry specimens. Check the cited page for the particular test conditions and original species grouping."
      : ref.book === 5647 ? "The weight table reports density at 12% moisture. Any hardness shown here is from the dry column." : "";
  return `<p>The selected entry is <strong>${ref.label}</strong>. ${basis}</p><p>USDA Forest Service · ${links.join(" · ")}</p>`;
}

export function exampleText(wood) {
  if (wood.quarter) return `<p>One finished rectangle measuring 48 × 12 × ¾ inches contains 432 cubic inches. Divide by 1,728 to get 0.25 cubic feet. Using the ${wood.evidence.label} reference, 0.25 ft³ × ${wood.density} gives about <strong>${wood.quarter}</strong> per piece. Four identical pieces occupy exactly one cubic foot and together weigh about ${units(wood.evidence.pounds)} lb.</p>`;
  return `<p>Try a sample measuring 12 × 4 × 1 inches. A finished blank measuring 48 × 12 × ¾ inches has 432 cubic inches of material. That is nine times the sample’s 48 cubic inches. Multiply your measured sample weight by nine for one blank, or by eighteen for two. Only use this ratio when the material and moisture match.</p>`;
}

export function samplePanel(wood) {
  const dimensions = ["Length", "Width", "Thickness"].map(label =>
    `<label>${label} (<span data-length>in</span>)<input type="number" min="0" step="any" inputmode="decimal"></label>`).join("");
  return `<section class="section wood-detail-main stock-measure" data-stock-sample hidden>
    <p class="eyebrow">Your measurements</p>
    <h2>Estimate ${wood.name} weight from an offcut</h2>
    <p>Use a rectangular sample from the same stock. Measure actual dimensions and weigh it without packaging. The two unit systems keep separate entries while this page is open.</p>
    <label>Units<select><option value="us">Inches and pounds</option><option value="metric">Millimetres and grams</option></select></label>
    <fieldset><legend>Measured sample</legend><div>${dimensions}<label>Weight (<span data-mass>lb</span>)<input type="number" inputmode="decimal" step="any" min="0"></label></div></fieldset>
    <fieldset><legend>Finished rectangular part</legend><div>${dimensions}<label>Quantity<input type="number" inputmode="numeric" step="1" min="1" value="1"></label></div></fieldset>
    <output aria-live="polite">Enter the sample dimensions, sample weight and part size to see the estimate.</output>
  </section>
  <script type="module" src="/assets/stock-sample.js"></script>`;
}
