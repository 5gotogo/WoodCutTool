import assert from 'node:assert/strict';
import { importPanels } from '../assets/plywood-import.js';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { validateProject, sheetHandoff, componentHandoff, convertProject, calculateProject, cutListCsv } from '../assets/cut-handoff-model.js';
import { metric, cabinet, mixedCabinet, cabinetDiagram, startingLayout, runs, bookshelf, shelfCsv } from './plywood-examples.mjs';
import { layoutMarkup } from '../assets/home-layout.js';
import { sheetCostSummary } from '../assets/plywood-workflow.js';
import { pilotProjects } from './cut-handoff-data.mjs';
import { plywoodStripHandoff, plywoodStripReservationGuide } from './learn-batch-2026-11-25.mjs';
import { openConversionDb } from './local-conversion-db.mjs';
import { onRequest as eventRequest } from '../functions/api/conversion-event.js';
import { onRequest as reportRequest } from '../functions/api/conversion-report.js';
import { aggregateRecord } from '../functions/lib/conversion-daily.js';
const app = readFileSync(new URL('../assets/app.js', import.meta.url), 'utf8');
const context = vm.createContext({});
vm.runInContext(app.slice(app.indexOf('function summarizeParts('), app.indexOf('function optimizeLinearCuts(')) + app.slice(app.indexOf('function packSheets('), app.indexOf('function drawSheet(')), context);
const pack = context.packSheets;

// The server-rendered preview, interactive planner and worked examples must agree.
assert.equal(layoutMarkup(calculateProject(metric, pack), 'mm'), startingLayout);
assert.match(startingLayout, /1 sheet · 6 parts placed · 0 unplaced · 10\.6% unused/);
const onePanel = { ...cabinet, parts: [{ ...cabinet.parts[0], qty: 1 }] };
assert.match(layoutMarkup(calculateProject(onePanel, pack), 'in'), /1 sheet · 1 part placed · 0 unplaced/);
const panelLayout = calculateProject(cabinet, pack);
assert.match(layoutMarkup(panelLayout, 'in'), /1 sheet · 7 parts placed · 0 unplaced/);
assert.equal(cabinet.parts.reduce((a,p) => a+p.length*p.width*p.qty, 0), 2803.5);
assert.equal(calculateProject(convertProject(cabinet, 'mm'), pack).sheets, 1);
const twoStocks = calculateProject(mixedCabinet, pack);
assert.equal(twoStocks.sheets, 2);
assert.deepEqual(sheetCostSummary(twoStocks), { status: 'priced', amount: 97 });
const efficiencyGuide = readFileSync(new URL('../guides/how-to-cut-plywood-efficiently/index.html', import.meta.url), 'utf8');
assert(efficiencyGuide.includes(cabinetDiagram));
assert(efficiencyGuide.includes((100 - panelLayout.groups[0].plan.wastePercent).toFixed(1) + '%'));
assert(efficiencyGuide.includes('$' + sheetCostSummary(twoStocks).amount));
const trial = structuredClone(mixedCabinet);
trial.groups[1].price = 0;
assert.equal(sheetCostSummary(calculateProject(trial, pack)).status, 'missing');
trial.parts[0].length = 200;
assert.equal(sheetCostSummary(calculateProject(trial, pack)).status, 'incomplete');
const many = structuredClone(cabinet);
many.parts = [{ ...many.parts[0], label: '<Shelf & door>', qty: 2, length: 96, width: 48 }];
const secondSheet = layoutMarkup(calculateProject(many, pack), 'in', 1);
assert.match(secondSheet, /selected>Sheet 2 of 2/);
assert.match(secondSheet, /&lt;Shelf &amp; door&gt;/);
assert.ok(!secondSheet.includes('<Shelf'));
// Public bookshelf example: our strip arithmetic and the packer agree on the stock.
assert.deepEqual(runs, [94.625, 95.5, 90.875]);
assert.deepEqual(importPanels(shelfCsv, 'mm'), bookshelf);
for (const sample of [bookshelf, importPanels(shelfCsv, 'mm')]) {
  const layout = calculateProject(sample, pack);
  assert.equal(layout.sheets, 1);
  assert.equal(layout.rejected, 0);
  const pieces = layout.groups[0].plan.sheets[0].placements;
  assert.equal(pieces.length, 9);
  assert.ok(pieces.every(p => !p.rotated));
  assert.equal(pieces.reduce((a,p) => a + p.length*p.width, 0), 2992.25);
  assert.equal((100 - layout.groups[0].plan.wastePercent).toFixed(1), '64.9');
}
const stock = {sheetLength:96, sheetWidth:48, length:49, width:25, qty:3, price:65};
const estimate = sheetHandoff(stock);
assert.equal(calculateProject(estimate, pack).sheets * estimate.groups[0].price, 195);
assert.throws(() => sheetHandoff({...stock, qty:501}), /500/);
const exact = convertProject(estimate, 'mm');
Object.assign(exact.groups[0], {sheetLength:2440, sheetWidth:1220, kerf:2, trim:0, allowRotate:false});
Object.assign(exact.parts[0], {width:1220, qty:2});
for (const [length, sheets] of [[1218.9,1], [1219,1], [1219.1,2]]) {
  exact.parts[0].length = length;
  for (const unit of ['mm', 'in']) {
    const layout = calculateProject(convertProject(exact, unit), pack);
    assert.ok(layout.complete);
    assert.equal(layout.sheets, sheets, length + ' mm in ' + unit);
  }
}
exact.groups[0].trim = 0.01;
assert.equal(calculateProject(exact, pack).rejected, 2);
assert.equal(calculateProject(exact, pack).sheets, 0);

for (const pilot of pilotProjects) {
  const result = calculateProject(pilot, pack);
  assert.equal(result.complete, true, pilot.scenario);
  const count = result.groups.reduce((n, g) => n + g.plan.sheets.reduce((n, sheet) => n + sheet.placements.length, 0), 0);
  assert.equal(count, pilot.parts.reduce((n, p) => n + p.qty, 0));
  assert.equal(calculateProject(convertProject(pilot, 'mm'), pack).sheets, result.sheets);
  const roundtrip = convertProject(convertProject(pilot, 'mm'), 'in');
  assert.ok(Math.abs(roundtrip.parts[0].length - pilot.parts[0].length) < 1e-9);
  assert.ok(cutListCsv(pilot, result).includes('layout_status'));
  for (const g of result.groups) for (const sheet of g.plan.sheets) {
    for (const p of sheet.placements) {
      assert.equal(p.group, g.group.id);
      assert.equal(p.rotated, false);
      assert.ok(p.x >= 0 && p.y >= 0 && p.x + p.w <= g.width + 1e-9 && p.y + p.h <= g.length + 1e-9);
      for (const q of sheet.placements) if (p !== q) assert.ok(p.x + p.w <= q.x || q.x + q.w <= p.x || p.y + p.h <= q.y || q.y + q.h <= p.y, 'panels overlap');
    }
  }
}
const componentPart = { name: 'Shelf', quantity: 2, thickness: .75, length: 30, width: 12, materialGroup: 'Shelf panel', grain: 'Lengthwise' };
const component = componentHandoff([{ parts: [componentPart, { ...componentPart, thickness: .5 }] }]);
assert.equal(component.groups.length, 2);
assert.equal(component.parts[0].allowRotate, false);
assert.throws(() => componentHandoff([{ parts: [{ ...componentPart, grain: 'Vertical' }] }]));
assert.throws(() => componentHandoff([{ parts: [{ ...componentPart, materialGroup: 'Face-frame stock' }] }]));
const modified = () => structuredClone(pilotProjects[0]);
let p = modified(); p.parts[0].length = 1000; assert.equal(calculateProject(p, pack).complete, false);
p = modified(); p.parts[0].qty = 1.5; assert.throws(() => validateProject(p));
p = modified(); p.parts[0].length = NaN; assert.throws(() => validateProject(p));
p = modified(); p.parts[0].qty = 501; assert.throws(() => validateProject(p));
p = modified(); p.groups[0].trim = 24; assert.throws(() => validateProject(p));
p = modified(); p.parts[0].grainAxis = 'width'; assert.throws(() => validateProject(p), /constraints/);
p = modified(); p.parts[0].group = 'missing'; assert.throws(() => validateProject(p));
p = modified(); p.parts[0].label = '=HYPERLINK("bad")'; assert.ok(cutListCsv(p, calculateProject(p, pack)).includes("'=HYPERLINK"));
let orientation = pack([{ label: 'Locked', length: 40, width: 60, qty: 1, allowRotate: false }], 96, 48, .125, true);
assert.equal(orientation.rejected.length, 1);
orientation = pack([{ label: 'Free', length: 40, width: 60, qty: 1, allowRotate: true }], 96, 48, .125, true);
assert.equal(orientation.rejected.length, 0);
const reservation = calculateProject(plywoodStripHandoff, pack);
assert.equal(reservation.complete, true);
assert.equal(reservation.sheets, 1);
const widerStrip = structuredClone(plywoodStripHandoff);
widerStrip.groups[0].sheetWidth -= 0.125;
assert.equal(calculateProject(widerStrip, pack).sheets, 2);
// Generated payloads must match source and cannot disappear on a future rebuild.
const handoffPages = [
  ['examples/bookshelf-cut-list', pilotProjects.find(p => p.scenario === 'bookshelf')],
  ['examples/base-cabinet-cut-list', pilotProjects.find(p => p.scenario === 'base-cabinet')],
  ['templates/garage-shelving-cut-list', pilotProjects.find(p => p.scenario === 'garage-shelves')],
  [`learn/${plywoodStripReservationGuide.slug}`, plywoodStripHandoff],
];
for (const [route, expectedPayload] of handoffPages) {
  const html = readFileSync(new URL(`../${route}/index.html`, import.meta.url), 'utf8');
  const match = html.match(/<script type="application\/json" data-handoff-payload>(.*?)<\/script>/s);
  assert.ok(match, route);
  const payload = validateProject(JSON.parse(match[1]));
  assert.deepEqual(payload, expectedPayload);
}
// Sheet counts described next to the editable template links, by material group.
const templateSheets = new Map([
  ['workbench-cut-list', [2]], ['drawer-box-cut-list', [1, 1]],
  ['bookcase-cut-list', [2, 1]], ['garage-shelving-cut-list', [3]],
  ['4x8-plywood-sheet', [2]], ['closet-shelving-cut-list', [2]],
  ['kitchen-cabinet-cut-list', [1, 1]]
]);
// Check the actual published handoffs, including hand-authored templates.
for (const section of ['examples', 'templates']) {
  const root = new URL('../' + section + '/', import.meta.url);
  const routes = readdirSync(root).filter(name => name.endsWith('-cut-list') || name === '4x8-plywood-sheet');
  assert.ok(routes.length >= (section === 'examples' ? 75 : 120));
  for (const route of routes) {
    const page = readFileSync(new URL(route+'/index.html', root), 'utf8');
    const payloads = [...page.matchAll(/<script type="application\/json" data-handoff-payload>(.*?)<\/script>/gs)];
    assert.equal(payloads.length, 1, route);
    const input = validateProject(JSON.parse(payloads[0][1]));
    input.groups[0].price = 65;
    const result = calculateProject(input,pack);
    const shape = p => p.parts.map(({label,length,width,qty})=>[label,length,width,qty]);
    const csv = importPanels(cutListCsv(input,result),'mm');
    assert.deepEqual(shape(csv),shape(input),route);
    assert.equal(csv.groups[0].price,65,route);
    assert.equal(calculateProject(csv,pack).sheets,result.sheets,route);
    if (section === 'examples') {
      const download = importPanels(readFileSync(new URL('data/'+route+'.csv',root),'utf8'),'mm');
      assert.deepEqual(shape(download),shape(input),route);
    }
    if (section === 'templates' && templateSheets.has(route)) {
      assert.ok(result.complete, route);
      assert.deepEqual(result.groups.map(group => group.plan.sheets.length), templateSheets.get(route), route);
      assert.ok(page.includes('href="#use-cut-list"') && page.includes('href="/plywood-cut-calculator/"'), route);
      if (route === '4x8-plywood-sheet') {
        const smallerBack = structuredClone(input);
        smallerBack.parts.find(part => part.label === 'Back panel').width = 23;
        assert.equal(calculateProject(smallerBack, pack).sheets, 1);
      }
    }
    if (section === 'templates' && route === 'drawer-box-cut-list') assert.deepEqual(input.groups.map(g=>g.thickness),[.5,.25]);
  }
}
assert.equal(importPanels('Side\t400\t300\t2','mm').parts[0].length,400);
assert.equal(importPanels('name,length,width,qty\r\n"Side, ""A""",30,12,2','in').parts[0].label,'Side, "A"');
for (const bad of ['Side,30,12,0','A,1,2,501','"bad,1,2,3','part,length,width,qty,unit\nA,1,2,3,in\nB,1,2,3,mm','{"version":5}']) {
  assert.throws(()=>importPanels(bad,'in'));
}
const db = openConversionDb();
const env = { CONVERSION_DB: db, CONVERSION_REPORT_TOKEN: 'test-only' };
const today = new Date().toISOString().slice(0, 10);
function event(name, details = {}, overrides = {}, options = {}) {
  return eventRequest({ env: options.env || env, request: new Request('https://woodcuttool.com/api/conversion-event', {
    method: 'POST', headers: { 'content-type': 'application/json', ...options.headers },
    body: JSON.stringify({ event: name, path: '/plywood-cut-calculator/', device: 'desktop', timestamp: '2000-01-01T00:00:00Z', details: { scenario: 'bookshelf', ...details }, ...overrides }),
  }) });
}
for (const [name, details] of [['example_open', {}], ['calculator_import', {}], ['calculator_submit', { calculator: 'plywood' }], ['calculator_complete', { calculator: 'plywood', result_class: 'complete' }], ['cut_list_export', { format: 'csv' }], ['cta_impression', { source: 'plywood-result' }], ['app_store_click', { source: 'plywood-result', placement: 'plywood-result' }]]) assert.equal((await event(name, details)).status, 204);
await Promise.all(Array.from({ length: 20 }, () => event('cut_list_export', { format: 'json' })));
assert.equal((await event('example_open', {}, { path: '/private-person/' })).status, 400);
assert.equal((await event('example_open', {}, { path: '/plywood-cut-calculator/?email=secret' })).status, 400);
assert.equal((await event('example_open', { scenario: 'customer-name' })).status, 400);
assert.equal((await event('example_open', { notes: 'secret' })).status, 400);
assert.equal((await event('example_open', {}, {}, { headers: { DNT: '1' } })).status, 204);
assert.equal((await event('example_open', {}, {}, { headers: { Origin: 'https://evil.test' } })).status, 403);
assert.equal((await event('example_open', {}, { extra: 'x'.repeat(5000) })).status, 413);
assert.equal((await event('toString')).status, 400);
assert.equal((await event('example_open', {}, {}, { env: {} })).status, 503);
assert.equal((await event('example_open', {}, {}, { env: { CONVERSION_DB: { prepare() { throw new Error('offline'); } } } })).status, 503);
assert.equal(aggregateRecord({ path: '/', event: 'example_open', details: {}, device: 'a-private-device' }).device, 'unknown');
async function report(query = '', authorization = 'Bearer test-only', reportEnv = env) {
  return reportRequest({ env: reportEnv, request: new Request(`https://woodcuttool.com/api/conversion-report?from=${today}&to=${today}${query}`, { headers: { authorization } }) });
}
assert.equal((await report('', '')).status, 401);
assert.equal((await report('', 'Bearer test-only', {})).status, 503);
assert.equal((await reportRequest({ env, request: new Request('https://woodcuttool.com/api/conversion-report?from=2026-02-30&to=2026-03-01', { headers: { authorization: 'Bearer test-only' } }) })).status, 400);
const json = await (await report()).json();
assert.equal(json.rows.find(r => r.event === 'cut_list_export').count, 21);
assert.ok(json.rows.every(r => r.date === today));
assert.equal(json.summary[0].completionPerSubmit, 1);
assert.equal(json.summary[0].exportPerCompletion, 21);
assert.equal(json.summary[0].resultAppClickPerImpression, 1);
assert.ok(!(await (await report('&format=csv')).text()).includes('notes'));
for (const placement of ['home-hero','home-qr','home-calculator','home-bottom','result-cta','result-qr']) {
  const path = placement.startsWith('home') ? '/' : '/apps/cutlist/';
  for (const name of ['cta_impression','app_store_click']) {
    assert.equal((await event(name, {scenario:'none', source:'cutlist', placement}, {path})).status, 204);
  }
}
await event('calculator_submit', {calculator:'plywood'});
await event('calculator_complete', {calculator:'plywood', result_class:'incomplete'});
await event('calculator_complete', {calculator:'plywood'});
for (const [calculator, result_class, path] of [['plywood','complete','/plywood-cut-calculator/'],['sheet','estimate','/sheet-calculator/'],['sheet','no-fit','/sheet-calculator/']]) {
  assert.equal((await event('calculator_complete', {scenario:'sheet-estimate', calculator, result_class}, {path})).status, 204);
}
const {summary} = await (await report()).json();
const group = summary.find(r => r.scenario === 'bookshelf');
assert.deepEqual(group.outcomes, {complete:1, incomplete:1, unclassified:1});
assert.equal(group.completeLayoutPerSubmit, 0.5);
assert.deepEqual(summary.find(r => r.route === '/sheet-calculator/').outcomes, {estimate:1, 'no-fit':1});
assert.deepEqual(summary.find(r => r.route === '/plywood-cut-calculator/').outcomes, {complete:1});
const slots = Object.assign({}, ...summary.filter(r => r.scenario === 'none').map(r => r.placements));
assert.equal(Object.keys(slots).length, 6);
for (const slot of Object.values(slots)) assert.deepEqual(slot,{impressions:1, clicks:1, clicksPerImpression:1});
assert.match(await (await report('&format=csv')).text(), /"incomplete"/);
db.close();
console.log('P0 checks passed: all published examples and templates, CSV round trips, 3 pilots, units, groups, orientation, geometry, invalid inputs, CSV safety, daily SQL, privacy, DNT, report authentication and ratios.');
