// The original collections are useful for app-specific searches. For the
// larger woodworking collection, group by the project named in the title.
const topics = [
  ["Drawers, slides and hardware", /drawer|slide|hinge|hardware/],
  ["Doors, panels and face frames", /\bdoors?\b|face[- ]frame|overlay|inset/],
  ["Shelves, closets and bookcases", /shelf|shelves|shelving|closet|bookcase|bookshelf|wardrobe/],
  ["Cabinets and built-ins", /cabinet|vanity|pantry|kitchen|carcass|built[- ]in/],
  ["Desks, tables, benches and seating", /desk|\btables?\b|tabletop|worktable|bench|chair|stool|sofa|seat/],
  ["Workshop storage and layout", /storage|rack|garage|\bshop\b|workshop|cart|organizer|tool wall/],
  ["Furniture and small projects", /stand|nightstand|entryway|bed|headboard|console|box|furniture|planter|wall|pet|toy|craft/],
  ["Buying, estimating and quotes", /cost|budget|pric|quot|estimat|bid|buy|supplier|order|home center/],
  ["Sheet layout, yield and offcuts", /sheet|layout|optimiz|offcut|yield|waste|nesting|4[x×]8/],
  ["Cutting, measurement and fit", /kerf|saw|measurement|measur|dimension|fit|router|error|tolerance|angle|blade/],
  ["Materials, grain and finishing", /grain|lumber|paint|wood |edge|veneer|plywood|finish|mdf|melamine|material/],
  ["Cut lists and project records", /cut.?list|part|label|export|csv|pdf|plan|checklist|workflow/],
];
const other = {
  QuiltFit: "Quilting and fabric", Stairs: "Stairs and stringers", Tile: "Tile layouts",
  Tech: "Technology and team workflows",
};
function topic(entry) {
  if (entry.category === "CutList") {
    return topics.find(([, pattern]) => pattern.test(entry.title.toLowerCase()))?.[0] || "Woodworking techniques";
  }
  if (entry.category === "Classic guide") return "Core guides";
  return other[entry.category] || "Apps · " + entry.category;
}

export function topicId(category) {
  if (category === "CutList") return "reading-groups";
  return "topic-" + category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function blogReadingGroups(entries) {
  const buckets = new Map();
  for (const entry of entries) {
    const key = topic(entry);
    if (!buckets.has(key)) buckets.set(key, {
      id: entry.category === "CutList" ? null : topicId(entry.category),
      title: key,
      items: [],
    });
    buckets.get(key).items.push([entry.url, entry.title]);
  }
  const order = [...topics.map(([key]) => key), "Woodworking techniques", ...Object.values(other)];
  const position = key => order.includes(key) ? order.indexOf(key) : order.length;
  return [...buckets].sort(([a], [b]) => position(a) - position(b) || a.localeCompare(b, "en"))
    .map(([, group]) => {
      group.items.sort((a, b) => a[1].localeCompare(b[1], "en"));
      return group;
    });
}
