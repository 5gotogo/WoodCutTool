import vm from 'node:vm';
import { calculator } from './source-assets.mjs';
import { projectBenchmarks } from './plywood-benchmark-data.mjs';
import { calculateProject, validateProject, cutListCsv } from '../assets/cut-handoff-model.js';
import { layoutMarkup } from '../assets/home-layout.js';

const pack = vm.runInNewContext(calculator('summarizeParts', 'packSheets') + '\npackSheets');
const panels = { id: 'panels', material: 'Plywood', thickness: 0.75, sheetLength: 96, sheetWidth: 48,
  kerf: 0.125, trim: 0, price: 0, allowRotate: true };
const project = (unit, group, parts) => validateProject({
  version: 1, scenario: 'none', unit, groups: [group],
  parts: parts.map(p => ({...p, group: group.id, allowRotate: true})),
  exclusions: ['Modeled panel sizes only. Verify stock thickness, joinery and finished dimensions separately.']
});

export const metric = project('mm', {...panels, thickness: 18, sheetLength: 2440, sheetWidth: 1220, kerf: 3.2},
  [[1100,520],[700,300],[400,520],[700,217],[650,690],[1550,690]].map(([length,width],i) =>
    ({ label: 'ABCDEF'[i], length, width, qty: 1 })));
export const cabinet = project('in', panels, projectBenchmarks.find(p => p.slug === 'wall-cabinet').parts);
export const mixedCabinet = structuredClone(cabinet);
mixedCabinet.groups[0].price = 65;
mixedCabinet.groups.push({...panels, id: 'back', thickness: .25, price: 32});
mixedCabinet.parts.find(p => p.label === 'Back').group = 'back';
mixedCabinet.exclusions.push('Sample prices are $65 for ¾ in stock and $32 for ¼ in stock. Enter your own prices.');
// Dimensions from Kreg's published parts list, linked alongside the author's build below.
// Only the 3/4 in panels are in this study. The stock and kerf are our assumptions.
const strips = [
  [{label:'Top', length:48}, {label:'Bottom', length:46.5}],
  [{label:'Side', length:32, qty:2}, {label:'Divider', length:31.25}],
  [{label:'Shelf', length:22.625, qty:4}]
];
export const bookshelf = validateProject({
  version:1, scenario:'none', unit:'in', groups:[panels],
  parts:strips.flatMap((rows, i) => rows.map(p => ({
    ...p, width:i === 2 ? 10 : 11, qty:p.qty || 1, group:'panels', allowRotate:false
  }))),
  exclusions:[
    'Only the 3/4 in panels from the bookshelf project. Excludes the base, optional back, hardware and edging.',
    'WoodCutTool estimate using a 1/8 in kerf and no trim. Check your stock and fit before cutting.',
    'Part sizes from https://learn.kregtool.com/plans/one-sheet-plywood-bookshelf/'
  ]
});
const shelfResult = calculateProject(bookshelf, pack);
export const shelfCsv = cutListCsv(bookshelf, shelfResult).replaceAll('\r\n', '\n');
const percentage = (100 - shelfResult.groups[0].plan.wastePercent).toFixed(1);
const area = bookshelf.parts.reduce((sum,p) => sum + p.length * p.width * p.qty, 0);
const bands = strips.map(rows => rows.flatMap(row => Array(row.qty || 1).fill(row.length)));
const {sheetLength, kerf} = panels;
export const runs = bands.map(row => row.reduce((sum,l) => sum + l,0) + (row.length - 1)*kerf);
function stripDiagram() {
  const colors = ['#225e88','#166b55','#814a20'];
  return bands.map((band,i) => {
    let offset = 0;
    const segments = band.map(length => {
      const x = offset;
      offset += length + kerf;
      return `<rect x="${x}" width="${length}" height="7" rx=".65" fill="${colors[i]}"/><text x="${x+length/2}" y="4.6" text-anchor="middle" font-size="3.2" fill="white">${length}</text>`;
    }).join('');
    return `<g transform="translate(0 ${i*8})"><rect width="${sheetLength}" height="7" rx=".65" fill="#d4d5ca"/>${segments}</g>`;
  }).join('');
}
const payload = value => JSON.stringify(value).replaceAll('&','&amp;').replaceAll("'",'&#39;').replaceAll('<','&lt;');
const shelfCase = `<article class="plywood-case" aria-labelledby="bookshelf-case">
  <p class="eyebrow">Published build · Independent layout check</p>
  <h2 id="bookshelf-case">Can nine bookshelf panels fit on one 4 × 8 sheet?</h2>
  <p><strong>Yes, for the ¾ in panels.</strong> Shara at <a href="https://www.woodshopdiaries.com/one-sheet-plywood-bookshelf/">Woodshop Diaries</a> built a bookshelf with four adjustable shelves. Her project also uses a separate base. The optional ¼ in back requires thinner stock.</p>
  <p>We entered the dimensions from <a href="https://learn.kregtool.com/plans/one-sheet-plywood-bookshelf/">Kreg’s parts list</a> with rotation locked, zero trim and a ⅛ in kerf. The calculator places all nine panels on one 96 × 48 in sheet. They cover ${area.toLocaleString('en-US')} of 4,608 square inches, a ${percentage}% yield.</p>
  <div class="row-actions"><button type="button" class="button" data-bookshelf-example='${payload(bookshelf)}' disabled>Review 9 bookshelf panels</button>
    <a href="/plywood-cut-calculator/bookshelf.csv" download>Download the cut list (CSV)</a></div>
  <figure>
    <figcaption><strong>How close is the fit?</strong> Each row represents 96 inches of available length. Dimensions are in inches.</figcaption>
    <svg role="img" aria-label="Three length checks for the bookshelf parts, with the narrowest margin in the second row" viewBox="0 0 96 23">${stripDiagram()}</svg>
    <ul>
      <li>11 in wide · top and bottom require ${runs[0]} in including one gap.</li>
      <li>11 in wide · two sides and the divider require ${runs[1]} in including two gaps.</li>
      <li>10 in wide · four shelves require ${runs[2]} in including three gaps.</li>
    </ul>
  </figure>
  <p>The second row leaves just ½ in. Allow ¼ in at each end and all of that margin is gone. If you need more trim, try a different grouping. The calculator can arrange parts differently from these three rows. Both views check fit only. Verify the cutting sequence separately.</p>
</article>`;
export const presets = `<div class="home-cut-presets" aria-label="Sample cut lists" role="group">
  <button type="button" data-example='${payload(cabinet)}'>4 × 8 ft wall cabinet</button>
  <button type="button" data-example='${payload(metric)}'>Six metric panels</button>
  <button type="button" data-example="">Start blank</button>
</div>`;
// Keep the static guide on the same geometry and numbering as the live planner.
export const cabinetDiagram = layoutMarkup(calculateProject(cabinet, pack), 'in')
  .replace('<svg ', '<svg style="display:block;width:100%;height:auto;background:#e5e0d2;border:1px solid #938b79" ')
  .replace('class="home-cut-legend"', 'style="list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:.35rem"');
export const startingLayout = layoutMarkup(calculateProject(metric, pack), 'mm');
export const mixedButton = `<button type="button" class="button secondary" data-cost-example='${payload(mixedCabinet)}' disabled>Review the two-material example</button>`;

export function applyExamples(html, home) {
  const inject = (key,content) => {
    const start = `<!-- ${key}:start -->`, end = `<!-- ${key}:end -->`;
    if (!html.includes(start) || !html.includes(end)) throw Error('Missing example slot: ' + key);
    html = html.replace(new RegExp(start + '[\\s\\S]*?' + end), () => start + content + end);
  };
  if (home) {
    inject('quick-examples', presets);
    inject('quick-preview', startingLayout);
  } else {
    inject('cost-example', mixedButton);
    inject('bookshelf-case', shelfCase);
  }
  return html;
}
