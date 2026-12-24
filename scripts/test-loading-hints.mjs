import assert from "node:assert/strict";
import { applyBootstrapHints, deferStructuredData } from "./loading-hints.mjs";
import { readFileSync } from "node:fs";
import { performanceProfile } from "./site-performance-profile.mjs";
import { sitemapContentSignature } from "./sitemap-content-signature.mjs";

const first = '<script id="article" type="application/ld+json">{"@type":"Article"}</script>';
const second = "<script type='application/ld+json'>[{}]</script>";
const executable = '<script defer src="/assets/site-navigation.js"></script>';
const html = `<html><head>\n<title>Plan</title>\n${first}\n${executable}\n${second}\n</head><body>\n<main><h1>Plan</h1></main>\n</body></html>`;
const result = deferStructuredData(html);
assert(result.indexOf(first) > result.indexOf("</main>"));
assert(result.indexOf(second) > result.indexOf(first));
assert(result.indexOf(executable) < result.indexOf("</head>"));
assert.equal(deferStructuredData(result), result, "Reruns must not duplicate schemas");
assert.equal(sitemapContentSignature(result), sitemapContentSignature(html));
assert.equal(deferStructuredData(html.replace("</main>", "")), html.replace("</main>", ""));
const crumb = '<!-- breadcrumb:start -->\n  <script type="application/ld+json">{"@type":"BreadcrumbList"}</script>\n  <!-- breadcrumb:end -->';
const pageWithCrumb = html.replace("<body>", "<body>" + crumb);
const deferred = deferStructuredData(pageWithCrumb);
assert(deferred.includes(crumb) && deferred.indexOf(crumb) > deferred.indexOf(second));
assert.equal(deferStructuredData(deferred), deferred);
assert.equal(sitemapContentSignature(pageWithCrumb), sitemapContentSignature(deferred));
console.log("Structured data loading guards passed: exact objects, attributes, order, idempotence and editorial signature.");

const profile = { stylesheet: "/assets/content.css", runtimes: [] };
const moduleTag = '<script type="module" src="/assets/cut-handoff.js"></script>';
const photo = '<img src="/assets/images/cover.webp" srcset="/assets/images/small.webp 480w, /assets/images/cover.webp 960w" sizes="94vw" fetchpriority="high">';
const page = '<meta name="viewport" content="width=device-width"><style></style><main>' + photo + moduleTag + '</main>';
const hinted = applyBootstrapHints(page, profile);
assert.equal(applyBootstrapHints(hinted, profile), hinted);
assert.equal(sitemapContentSignature(hinted), sitemapContentSignature(page));
const early = hinted.split("<style>")[0];
assert(early.includes('imagesrcset="/assets/images/small.webp 480w, /assets/images/cover.webp 960w" imagesizes="94vw"'));
assert(early.includes('href="/assets/cut-handoff-model.js"'));
assert(!applyBootstrapHints(hinted.replace(moduleTag, ""), profile).includes("cut-handoff-model"));
for (const other of ['<picture><source srcset="/hero.avif">' + photo + '</picture>', photo.replace("<img", '<img loading="lazy"')]) {
  assert(!applyBootstrapHints(page.replace(photo, other), profile).includes("imagesrcset="));
}
for (const path of ["templates/bookshelf-cut-list", "furniture-anatomy/screens", "plywood-cut-calculator", "projects/base-cabinet", "estimating"]) {
  const file = path + "/index.html";
  const html = readFileSync(new URL("../" + file, import.meta.url), "utf8");
  assert(applyBootstrapHints(html, performanceProfile(file, html)) === html, file + " has stale hints");
  const modules = [...html.matchAll(/<link rel="modulepreload"[^>]*href="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(modules).size, modules.length, file);
}
console.log("Verified early responsive images, static imports, exclusions, stale hints and deduplication.");

for (const file of ["index.html", "furniture-anatomy/screens/index.html"]) {
  const source = readFileSync(new URL("../" + file, import.meta.url), "utf8");
  const early = source.split("<style", 1)[0];
  assert(early.includes('fetchpriority="high"') && early.lastIndexOf('fetchpriority="high"') <
    early.indexOf('data-site-bootstrap as="script"'), file + " must prioritize the hero over the navigation");
  assert.equal(applyBootstrapHints(source, performanceProfile(file, source)), source);
}
for (const file of ["projects/base-cabinet", "checklists", "cut-list-calculator", "plywood-cut-calculator", "furniture-anatomy/screens"]) {
  const source = readFileSync(new URL("../" + file + "/index.html", import.meta.url), "utf8");
  assert(source.indexOf('type="application/ld+json"') > source.indexOf("</main>"), file);
}
