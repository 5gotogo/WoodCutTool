import { readFileSync, writeFileSync } from 'node:fs';
import { garageHandoff, handoffMarkup } from './cut-handoff-data.mjs';
const path = new URL('../templates/garage-shelving-cut-list/index.html', import.meta.url);
let html = readFileSync(path, 'utf8');
const start = '<!-- garage-handoff:start -->', end = '<!-- garage-handoff:end -->';
const inlinePanel = project => handoffMarkup(project).replace('<link rel="stylesheet" href="/assets/cut-handoff.css">', '<style data-page-styles="/assets/cut-handoff.css">'+readFileSync(new URL('../assets/cut-handoff.css',import.meta.url),'utf8')+'</style>');
const block = `${start}\n${inlinePanel(garageHandoff)}\n${end}`;
html = html.replace(/\s*<!-- garage-handoff:start -->[\s\S]*?<!-- garage-handoff:end -->\s*/g, "\n");
html = html.replace(/(<p class="lead">[\s\S]*?<\/p>)/, `$1\n${block}`);
writeFileSync(path, html);

// Run after both generators. Read the displayed template rows, which sometimes
// differ from the benchmark in part names, grain orientation and dimensions.
import { readdirSync } from 'node:fs';
import { projectBenchmarks } from './plywood-benchmark-data.mjs';
import { validateProject } from '../assets/cut-handoff-model.js';
const inches = value => value.split('-').reduce((n, token) => {
  const [top, bottom = 1] = token.split('/');
  return n + Number(top) / bottom;
}, 0);
function templateParts(slug, page) {
  const table = page.match(/<pre><code>([\s\S]*?)<\/code>/)[1];
  if (slug === '4x8-plywood-sheet') {
    const cells = [...table.matchAll(/\|\s*([^|\n]+?) (\d+) x (\d+)\s*(?=\|)/g)];
    if (cells.length !== 7) throw Error('Check 4x8 diagram');
    return cells.map(([, label, length, width]) => ({label, length:+length, width:+width, qty:1}));
  }
  return table.split(/\n-+\+-+\+-+\n/)[1].trim().split('\n').flatMap(line => {
    const [label, size, count] = line.split('|').map(s => s.trim());
    if (slug === 'workbench-cut-list' && label === 'Leg (2x4)') return [];
    const [width,length] = size.split(' x ').map(inches);
    return [{label, width, length, qty:+count}];
  });
}
for (const section of ['examples','templates']) {
  const dir = new URL('../' + section + '/',import.meta.url);
  for (const slug of readdirSync(dir).filter(s => s.endsWith('-cut-list') || s === '4x8-plywood-sheet')) {
    const file = new URL(slug + '/index.html',dir);
    const original = readFileSync(file,'utf8');
    const page = original.replace(/<!-- panel-list:start -->[\s\S]*?<!-- panel-list:end -->/g,'');
    if (page.includes('data-handoff-payload')) continue; // Reviewed pilot constraints.
    const example = section === 'examples';
    const parts = example ? projectBenchmarks.find(p => p.slug+'-cut-list' === slug).parts : templateParts(slug,page);
    const groups = new Map();
    const exclusions = [example ? 'This trial uses the published rectangles with rotation allowed and one stock group. Verify the assumed 3/4 in thickness and separate different materials.' : 'Check the sample dimensions and grain before cutting. Rotation starts locked. Review sheet sizes, edge trim and joinery.'];
    if (slug === 'workbench-cut-list' && !example) exclusions.push('The four 2x4 legs require a separate lumber plan.');
    const panels = parts.map(({label,length,width,qty}) => {
      const drawer = slug === 'drawer-box-cut-list';
      const thin = drawer ? label === 'Bottom' : /^(bookcase|tv-stand|kitchen-cabinet)-cut-list$/.test(slug) && label.startsWith('Back');
      const thickness = example ? .75 : thin ? .25 : drawer ? .5 : .75;
      const group = 'stock-' + thickness*100;
      groups.set(group,{id:group,material:'Plywood',thickness,sheetLength:96,sheetWidth:48,kerf:.125,trim:0,price:0,allowRotate:example});
      return {label,length,width,qty,group,allowRotate:example};
    });
    const project = validateProject({version:1,unit:'in',scenario:'none',groups:[...groups.values()],parts:panels,exclusions});
    const block = inlinePanel(project);
    const next = page.replace(/<p class="lead">[\s\S]*?<\/p>/, lead => lead+'<!-- panel-list:start -->'+block+'<!-- panel-list:end -->');
    if (next === page) throw Error(slug);
    if (next !== original) writeFileSync(file,next);
  }
}
