import { readFileSync } from "node:fs";
import { join } from "node:path";

function existingFeedMeta(root) {
  try {
    const xml = readFileSync(join(root, "feed.xml"), "utf8");
    return {
      latestGuid: xml.match(/<guid isPermaLink="true">([^<]+)<\/guid>/)?.[1] || "",
      lastBuildDate: xml.match(/<lastBuildDate>([^<]+)<\/lastBuildDate>/)?.[1] || ""
    };
  } catch {
    return { latestGuid: "", lastBuildDate: "" };
  }
}

// RSS 2.0 feed of the most recent blog posts (helps discovery + freshness).
export function buildRssFeed(root, articles, escapeHtml) {
  const site = "https://woodcuttool.com";
  const recent = articles.slice(-160).reverse();
  const latestUrl = recent[0] ? `${site}/blog/${recent[0].slug}/` : "";
  const previous = existingFeedMeta(root);
  const anchorDate = previous.latestGuid === latestUrl && previous.lastBuildDate
    ? new Date(previous.lastBuildDate)
    : new Date();
  const items = recent.map((article, i) => {
    // Preserve declared publication days; stagger only undated legacy posts.
    const d = article.publishedDate
      ? new Date(`${article.publishedDate}T00:00:00+08:00`)
      : new Date(anchorDate.getTime() - i * 86400000);
    const url = `${site}/blog/${article.slug}/`;
    return `    <item>
      <title>${escapeHtml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <category>${escapeHtml(article.category)}</category>
      <pubDate>${d.toUTCString()}</pubDate>
      <description>${escapeHtml(article.description)}</description>
    </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>WoodCutTool Blog</title>
    <link>${site}/blog/</link>
    <atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Practical woodworking guides on plywood cutting, cut lists, materials, cabinets, stairs, and tile from WoodCutTool.</description>
    <language>en</language>
    <lastBuildDate>${anchorDate.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}
