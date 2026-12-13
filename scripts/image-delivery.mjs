import { readFileSync } from "node:fs";

const reveal = readFileSync(new URL("./nearby-images.js", import.meta.url), "utf8").trim();
const wrap = '<picture data-nearby-wrap style="display:contents">';
export function originalImages(html) {
  if (!html.includes("data-nearby")) return html;
  return html.replace(/<script data-nearby>[\s\S]*?<\/script>/g, "")
    .replace(/<source data-nearby [^>]*>/g, "")
    .replace(/<picture data-nearby-wrap style="display:contents">(<img\b[^>]+>)<\/picture>/g, "$1");
}

// Put a zero-network candidate before the real srcsets. Without scripting
// support the browser ignores it and selects the original image as usual.
export function scheduleImages(html, enabled) {
  const original = originalImages(html);
  if (!enabled) return original;
  const next = original.replace(/<picture\b[^>]*>[\s\S]*?<\/picture>|<img\b[^>]+>/g, markup => {
    const img = markup.match(/<img\b[^>]+>/)?.[0];
    if (!img?.includes('loading="lazy"') || img.includes("cutlist-app-store-qr") || img.includes('fetchpriority="high"')) return markup;
    const width = img.match(/ width="(\d+)"/)?.[1], height = img.match(/ height="(\d+)"/)?.[1];
    if (!width || !height) return markup;
    const source = `<source data-nearby media="(scripting: enabled)" srcset="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='${width}'%20height='${height}'/%3E">`;
    if (markup.startsWith("<picture")) return markup.replace(/^<picture\b[^>]*>/, start => start + source);
    return wrap + source + markup + "</picture>";
  });
  return next === original ? next : next.replace("</body>", () => "<script data-nearby>" + reveal + "</script></body>");
}
