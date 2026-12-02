import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { example } from '../assets/sheet-defect-core.js';

const title = 'Sheet Defect Mapper';
const description = 'Mark damaged areas on a plywood sheet, check single-part placements and print a coordinate map. Review a clean stock rectangle in Offcut Planner.';
const url = 'https://woodcuttool.com/sheet-defect-mapper/';
const field = (name, label, min = 1) => `<label>${label}<input name="${name}" type="number" min="${min}" max="30000" step="1" required value="${example[name]}"></label>`;
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | WoodCutTool</title><meta name="description" content="${description}"><link rel="canonical" href="${url}"><link rel="icon" href="/favicon.ico">
<meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://woodcuttool.com/assets/images/tools/tools-cut-layout.webp">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="https://woodcuttool.com/assets/images/tools/tools-cut-layout.webp">
<link rel="stylesheet" href="/assets/workflow-shell.css"><link rel="stylesheet" href="/assets/sheet-defect-mapper.css"><script type="module" src="/assets/sheet-defect-mapper.js"></script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:title,url,description,applicationCategory:'UtilitiesApplication',operatingSystem:'Any'})}</script></head><body>
<a class="skip-link" href="#main">Skip to mapper</a><div data-site-header></div><main class="mapper" id="main">
<nav aria-label="Breadcrumb"><a href="/tools/woodworking/">Woodworking tools</a> / Sheet layout</nav>
<header><h1>Sheet Defect Mapper</h1><p>Mark damage on the sheet, then find a clean spot for your part.</p></header>
<noscript>This interactive map requires JavaScript. <a href="/blog/plywood-defect-mapping-usable-rectangles/">Read the worked coordinate example.</a></noscript>
<div class="workspace"><aside class="settings"><h2>Sheet &amp; blank</h2><form id="sizes">
<fieldset><legend>Measured sheet · mm</legend><div class="pair">${field('width','Width · X')}${field('height','Length · Y')}${field('trim','Trim per edge',0)}${field('margin','Defect clearance',0)}</div></fieldset>
<fieldset><legend>Required blank · mm</legend><div class="pair">${field('partWidth','Width · X')}${field('partHeight','Length · Y')}</div><label class="rotate"><input name="rotate" type="checkbox"> Allow a 90° turn</label></fieldset>
</form><p>Enter the full blank size, including any cutting or cleanup allowance. Keep rotation off for directional grain.</p></aside>
<section class="drawing"><div class="heading"><h2>Face A map</h2><span id="sizeLabel"></span></div>
<div class="board-wrap"><svg id="board" role="img" aria-label="Sheet map with numbered defects and the selected blank" viewBox="0 0 800 440"></svg></div>
<div class="legend"><span class="defect">Defect</span><span class="clearance">Clearance</span><span class="blank">Blank</span><span class="usable">Clean rectangle</span></div>
<p>Face A up. Measure X to the right and Y up from the lower-left corner. Drag across the sheet to mark damage, or enter a zone below.</p></section></div>
<p id="notice" role="status"></p>
<div class="records"><section><div class="heading"><h2>Marked zones</h2><button type="button" id="add">Add zone</button></div>
<p>Enter each defect’s lower-left corner and size in millimeters. Overlapping zones are allowed.</p><div id="zones"></div></section>
<section class="result"><h2>Part placement</h2><p id="summary" aria-live="polite"></p><label id="options">Review a candidate<select id="choice"></select></label><div id="coords"></div>
<div class="actions"><button id="print">Print coordinate map</button><a id="transfer" hidden>Review in Offcut Planner</a></div></section></div>
<section class="method"><h2>Reading the map in the shop</h2><p>The dashed outline shows one clean rectangle around the selected blank. Placements are alternatives for the same part. Recheck both faces, your saw path and the extracted piece before saving stock to inventory.</p><a href="/blog/plywood-defect-mapping-usable-rectangles/">Follow the worked plywood defect example</a> · <a href="/troubleshooting/layout-ignores-defect-zone/">Diagnose a layout that crosses a defect</a></section>
<footer>By <a href="/about/">WoodCutTool editorial team</a></footer></main><div data-site-footer></div></body></html>\n`;
const dir = resolve(import.meta.dirname,'../sheet-defect-mapper');
mkdirSync(dir,{recursive:true});
writeFileSync(resolve(dir,'index.html'),html);
