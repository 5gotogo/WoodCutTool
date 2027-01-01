// Supported hand-authored patterns: a section of h3 + p pairs or a set of
// disclosure summaries. A markup change must never silently drop an answer.
export function visibleQuestions(html, file) {
  const block = html.match(/<section\b[^>]*(?:id="faq"|class="(?:section cutlist-faq-section|faq-list)")[^>]*>([\s\S]*?)<\/section>/)?.[1]
    ?? html.match(/<section>\s*<h2>FAQ<\/h2>([\s\S]*?)<\/section>/)?.[1];
  if (!block) throw Error("Missing visible FAQ in " + file);
  const text = value => value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim()
    .replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&amp;", "&");
  const rows = Array.from(block.matchAll(/<(summary|h3)>(.*?)<\/\1>\s*<p>(.*?)<\/p>/gs),
    ([, , q, a]) => [text(q), text(a)]);
  if (!rows.length || rows.length !== (block.match(/<(?:h3|summary)>/g) || []).length ||
      rows.some(([q, a]) => !q || !a)) throw Error("Incomplete FAQ in " + file);
  return rows;
}

export function faqEntities(rows) {
  return rows.map(([name, text]) => ({
    "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text }
  }));
}

export function syncArticleFaq(html, file) {
  let count = 0;
  const updated = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tag, data) => {
    const node = JSON.parse(data);
    if (node["@type"] !== "FAQPage") return tag;
    count++;
    node.mainEntity = faqEntities(visibleQuestions(html, file));
    return `<script type="application/ld+json">${JSON.stringify(node).replaceAll("<", "\\u003c")}</script>`;
  });
  if (count !== 1) throw Error("Expected exactly one article FAQ in " + file);
  return updated;
}
