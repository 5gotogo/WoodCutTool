// The species library and glossary share one set of public names and slugs.
const speciesNames = [
  "Oak", "White Oak", "Red Oak", "Live Oak", "English Oak", "Walnut", "Black Walnut", "Claro Walnut", "European Walnut", "Butternut",
  "Birch", "Yellow Birch", "Paper Birch", "Sweet Birch", "Baltic Birch", "Maple", "Hard Maple", "Soft Maple", "Birdseye Maple", "Curly Maple",
  "Cherry", "Black Cherry", "Pine", "Eastern White Pine", "Southern Yellow Pine", "Ponderosa Pine", "Sugar Pine", "Radiata Pine", "Scots Pine", "Lodgepole Pine",
  "Cedar", "Western Red Cedar", "Eastern Red Cedar", "Spanish Cedar", "Aromatic Cedar", "Ash", "White Ash", "Black Ash", "Poplar", "Tulip Poplar",
  "Beech", "American Beech", "European Beech", "Mahogany", "Honduran Mahogany", "African Mahogany", "Sapele", "Utile", "Khaya", "Meranti",
  "Teak", "Burmese Teak", "Plantation Teak", "Ipe", "Cumaru", "Garapa", "Massaranduba", "Tigerwood", "Jatoba", "Purpleheart",
  "Padauk", "African Padauk", "Bubinga", "Wenge", "Zebrawood", "Cocobolo", "Bocote", "Ziricote", "Rosewood", "Indian Rosewood",
  "Brazilian Rosewood", "East Indian Rosewood", "Kingwood", "Tulipwood", "Ebony", "Gaboon Ebony", "Macassar Ebony", "Lignum Vitae", "Greenheart", "Osage Orange",
  "Hickory", "Shagbark Hickory", "Pecan", "Elm", "American Elm", "Red Elm", "Cedar Elm", "Alder", "Red Alder", "Basswood",
  "Linden", "Sycamore", "American Sycamore", "London Plane", "Sweetgum", "Blackgum", "Tupelo", "Hackberry", "Locust", "Black Locust",
  "Honey Locust", "Chestnut", "American Chestnut", "Horse Chestnut", "Buckeye", "Willow", "Black Willow", "Cottonwood", "Aspen", "Quaking Aspen",
  "Balsa", "Paulownia", "Mango", "Rubberwood", "Acacia", "Black Acacia", "Koa", "Australian Blackwood", "Monkeypod", "Mora",
  "Olivewood", "Osage", "Persimmon", "Dogwood", "Holly", "Boxwood", "Pear", "Apple", "Plum", "Mulberry",
  "Figured Anigre", "Anigre", "Avodire", "Afromosia", "Iroko", "Ovangkol", "Shedua", "Movingui", "Limba", "Black Limba",
  "Lacewood", "Leopardwood", "Canarywood", "Bloodwood", "Satine", "Mopane", "Beli", "Tali", "Angelim Pedra", "Angelim Vermelho",
  "Andiroba", "Marupa", "Katalox", "Chechen", "Granadillo", "Mora Excelsa", "Sucupira", "Tornillo", "Peroba Rosa", "Goncalo Alves",
  "Yellowheart", "Pau Ferro", "Morado", "Benge", "Mun Ebony", "Camphor", "Laurel", "Sassafras", "Catalpa", "Sourwood",
  "Mesquite", "Desert Ironwood", "Mountain Mahogany", "Manzanita", "Redwood", "Douglas Fir", "Hemlock", "Western Hemlock", "Spruce", "Sitka Spruce",
  "Norway Spruce", "Engelmann Spruce", "Fir", "White Fir", "Balsam Fir", "Larch", "Tamarack", "Cypress", "Bald Cypress", "Port Orford Cedar",
  "Yew", "Juniper", "Rimu", "Kauri", "Hoop Pine", "Araucaria", "Merbau", "Keruing", "Kapur", "Balau"
];

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const uniqueSpecies = [];
const seen = new Set();
for (const name of speciesNames) {
  const slug = slugify(name);
  if (!seen.has(slug)) {
    seen.add(slug);
    uniqueSpecies.push(name);
  }
}

export const woodNames = uniqueSpecies.slice(0, 200);
