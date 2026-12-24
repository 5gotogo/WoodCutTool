import { originalImages } from "./image-delivery.mjs";
import { createHash } from "node:crypto";

export const SITEMAP_SIGNATURE_VERSION = 3;

// Sitemap lastmod should represent a meaningful page/SEO change, not a deploy that
// only changes JavaScript, CSS, shared chrome, or image loading hints. Otherwise a
// site-wide technical release tells crawlers that thousands of URLs are fresh.
export function sitemapSignificantContent(html) {
  // Picture sources and responsive sizing change delivery, not the authored photo.
  return originalImages(String(html))
    .replace(/class="app-detail-mockup tone-\d+"/g, 'class="app-detail-mockup"')
    .replace(/\sdata-blog-search="[^"]*"/g, "")
    .replace(/<picture\b[^>]*>[\s\S]*?(<img\b[^>]*>)[\s\S]*?<\/picture>/gi, "$1")
    .replace(/<img\b[^>]*>/gi, tag => tag.replace(/\s(?:srcset|sizes|width|height)="[^"]*"/gi, ""))
    // These generated hints insert their own leading newline, including in
    // otherwise compact heads. Remove that wrapper without changing lastmod.
    .replace(/\s*<link rel="(?:module)?preload" data-site-bootstrap[^>]*>/gi, "")
    .replace(/<!--([\s\S]*?)-->/g, " ")
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<header\b[^>]*\bclass=["'][^"']*\bsite-header\b[^"']*["'][^>]*>[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer\b[^>]*\bclass=["'][^"']*\bsite-footer\b[^"']*["'][^>]*>[\s\S]*?<\/footer>/gi, " ")
    .replace(/<div\b[^>]*\bdata-site-(?:header|footer)\b[^>]*><\/div>/gi, " ")
    .replace(/<link\b(?=[^>]*\brel=["'][^"']*(?:stylesheet|preload|preconnect|icon|manifest)[^"']*["'])(?:"[^"]*"|'[^']*'|[^'">])*>/gi, " ")
    .replace(/\s(?:loading|fetchpriority|decoding)=["'][^"']*["']/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function sitemapRouteHash(html) {
  return createHash("sha256").update(sitemapContentSignature(html)).digest("hex");
}

export function sitemapContentSignature(html) {
  return createHash("sha256").update(sitemapSignificantContent(html)).digest("hex");
}
