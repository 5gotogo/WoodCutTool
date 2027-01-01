// Runs after the individual page generators and before shared styles and sitemap.
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {applyExamples, shelfCsv, cabinetDiagram} from './plywood-examples.mjs';

const apps = {
  TileFit: ['/apps/tilefit-tile-layout-planner/', 'Compare tile patterns in TileFit'],
  CutList: ['/apps/cutlist/', 'Keep plywood layouts and export a PDF in CutList'],
  Casework: ['/apps/casework-cabinet-cut-lists/', 'Plan cabinet parts in Casework'],
  Stringer: ['/apps/stringer/', 'Compare stair layouts in Stringer'],
};
// Each example explains a specific decision and gives two relevant next actions.
const cases = [
  ['/', 'CutList', 'Can a wall cabinet fit on one 4 × 8 sheet?', 'Choose the wall cabinet above. Two sides, a top, a bottom, two shelves and a back fit one 96 × 48 in sheet with a ⅛ in kerf and rotation allowed. The parts cover 2,803.5 of 4,608 square inches (60.84%). This assumes one thickness. A separate ¼ in back changes the order to two sheets.',
    '/plywood-cut-calculator/#wall-cabinet-example', 'Compare the two sheet prices', '/examples/wall-cabinet-cut-list/', 'Inspect all seven cabinet panels'],
  ['/apps/cutlist/', 'CutList', 'Try a seven-part cabinet before subscribing', 'The wall cabinet example packs two sides, a top, a bottom, two shelves and a back on one 96 × 48 in sheet with rotation allowed. A thinner back needs separate stock. Check that change in the free calculator first. Browser projects stay on this device. Re-enter the reviewed parts in the app.',
    '/examples/wall-cabinet-cut-list/', 'Open the wall cabinet example', '/plywood-cut-calculator/', 'Run the free sheet planner'],
  ['/plywood-cut-calculator/', 'CutList', 'A 2 mm kerf decides whether the second panel fits', 'Set stock to 2440 × 1220 mm with zero trim. Lock rotation and enter two 1219 × 1220 mm panels. The lengths plus one kerf use exactly 2440 mm. Increase each length to 1219.1 mm and the layout needs two sheets. At $65 each, that changes the estimate from $65 to $130.',
    '/learn/plywood-cut-calculator/', 'Check usable dimensions before layout', '/examples/wall-cabinet-cut-list/', 'Try a cabinet parts list'],
  ['/sheet-calculator/', 'CutList', 'Why 25.52 ft² can take three sheets', 'Enter three 49 × 25 in panels on 96 × 48 in stock at $65 per sheet. Two lengths need 98 in and two widths need 50 in. Rotating a panel puts 49 in across the 48 in side. Only one fits per sheet, so budget at least $195. Use the transfer button to check kerf and grain.',
    '/plywood-cut-calculator/', 'Lay out several panel sizes', '/learn/how-many-sheets-of-plywood-do-i-need/', 'Compare sheet counts by shape'],
  ['/cut-list-calculator/', 'CutList', 'Which pieces go on the first board?', 'With the sample 96 in boards, two 32 in sides and one 24 in shelf use 88 in. The planner reserves three ⅛ in cuts, leaving 7⅝ in. The remaining two shelves use a second board. This calculation tracks length along one board. Switch to sheet layout for side-by-side parts.',
    '/kerf-calculator/', 'Check blade loss', '/plywood-cut-calculator/', 'Switch to a two-dimensional layout'],
  ['/kerf-calculator/', 'CutList', 'Eight cuts cost an inch', 'A 0.125 in blade removes 1 in across eight passes. From a 96 in board that leaves 95 in before subtracting part lengths. If the last piece uses a finished end and you only make seven cuts, the loss falls to 0.875 in. Count the actual passes.',
    '/cut-list-calculator/', 'Apply kerf to a board list', '/learn/kerf-allowance-for-table-saw-and-track-saw/', 'Measure the kerf for your saw'],
  ['/wood-waste-calculator/', 'CutList', 'Is the unused area really scrap?', 'Four 30 × 18 in panels use 15 ft² of a 32 ft² sheet. The remaining 17 ft² represents 53.13% of the sheet and $34.53 of a $65 purchase. A single usable strip and a pile of narrow pieces have different value. Check the shape before discarding the remainder.',
    '/plywood-cut-calculator/', 'See the remaining shapes', '/offcut-planner/', 'Check a leftover against the next part'],
  ['/material-cost-calculator/', 'CutList', 'Where the $347.11 comes from', 'On $220 of material, 12% adds $26.40. Add $45 of hardware and $30 of finish for $321.40. The example applies 8% to that amount and adds zero labor. If the material price already includes a spare sheet, check whether a second allowance is justified.',
    '/sheet-calculator/', 'Estimate the sheet purchase', '/wood-waste-calculator/', 'Check the unused material cost'],
  ['/cabinet-cut-list-calculator/', 'Casework', 'A 30 in cabinet has a 28½ in opening', 'Subtract two ¾ in sides from the outside width. With 24 in depth and a ¼ in back allowance, the sample shelf measures 28½ × 23¾ in. The 34½ × 30 in back belongs to a separate thickness group. Keep it separate when pricing stock.',
    '/cabinet-door-calculator/', 'Size doors from the opening', '/examples/wall-cabinet-cut-list/', 'Adjust a wall cabinet example'],
  ['/cabinet-door-calculator/', 'Casework', 'How much does an inset door change the cut?', 'Switch the 30 × 24 in opening to inset. Use a 0.125 in reveal per edge and a 0.125 in center gap. Subtract three gaps from the opening width and divide by two. Each door measures 14 13/16 × 23¾ in. Compare with the overlay example below before sizing rails.',
    '/cabinet-cut-list-calculator/', 'Check the cabinet opening', '/drawer-box-calculator/', 'Plan the matching drawers'],
  ['/drawer-box-calculator/', 'Casework', 'A captured bottom changes both dimensions', 'A 22 in opening with 1 in total clearance gives a 21 in box. The sample uses 23 in depth and ½ in walls. Adding two ¼ in groove allowances to the inside dimensions gives a 20½ × 22½ in bottom. Switch to applied to compare a 21 × 23 in bottom.',
    '/templates/drawer-box-cut-list/', 'Inspect the two plywood thicknesses', '/cabinet-cut-list-calculator/', 'Check the surrounding case'],
  ['/tile-calculator/', 'TileFit', 'How many boxes cover a 12 × 10 ft room?', 'For 12 in square tiles with a ⅛ in joint, the sample grid has 120 positions. Add 10% to get 132 tiles. At 15 ft² per box, the order rounds up to nine boxes costing $378. Change the allowance to 13% and 136 tiles require a tenth box.',
    '/learn/tile-calculator-inputs-explained/', 'Check the box calculation', '/l-shaped-tile-calculator/', 'Estimate an L-shaped room'],
  ['/stair-calculator/', 'Stringer', 'Why the example has 14 risers and 13 treads', 'Divide 108 in of rise by the sample 7.75 in target and round the count up to 14. Each rise is about 7.71 in. With the upper floor as the last landing, 120 in of run divides into 13 treads of about 9.23 in. Compare a different tread count before choosing a layout.',
    '/rise-run-calculator/', 'Try a fixed riser count', '/stair-stringer-calculator/', 'Review the stringer geometry'],
  ['/deck-stair-calculator/', 'Stringer', 'How a lower landing changes the first estimate', 'With 48 in of rise, a 7.75 in target gives seven risers and six treads. A 72 in run leaves 12 in per tread. If the finished landing is 2 in lower, the rise becomes 50 in. The count stays at seven but each rise increases from about 6.86 to 7.14 in.',
    '/stair-calculator/', 'Compare rise and available run', '/stair-angle-calculator/', 'Check the flight angle'],
  ['/rise-run-calculator/', 'Stringer', 'Does a 15-riser flight fit the room?', 'A 108 in rise spread over 15 risers gives 7.2 in per rise. Fourteen 10 in treads require 140 in of run. If the room allows only 120 in, the proposed flight extends 20 in beyond the available space. Recheck both landing positions.',
    '/stair-calculator/', 'Calculate from a fixed run', '/stair-angle-calculator/', 'Compare the slopes'],
  ['/stair-angle-calculator/', 'Stringer', 'Flight slope and step pitch use different triangles', 'For a 108 in rise and 120 in run, the overall angle is arctan(108 ÷ 120), about 41.99°. A single step can give a different angle when the flight has one fewer tread than riser. Identify which triangle your drawing uses before comparing angles.',
    '/stair-stringer-calculator/', 'Inspect the single-step angle', '/rise-run-calculator/', 'Change the number of risers'],
  ['/stair-stringer-calculator/', 'Stringer', 'Check the diagonal separately from the step pitch', 'A 108 in rise and 120 in run give a corner-to-corner diagonal of about 161.44 in. The sample step pitch uses 108 ÷ 14 for rise and 120 ÷ 13 for depth. The diagonal alone excludes end details and stock allowances. Confirm the finished levels before marking a board.',
    '/stair-angle-calculator/', 'Compare the overall angle', '/deck-stair-calculator/', 'Model a deck landing'],
  ['/learn/plywood-cut-calculator/', 'CutList', 'Check the usable rectangle before entering parts', 'Trim ¼ in from all four edges of a 96 × 48 in sheet. The usable size becomes 95½ × 47½ in. Two 47¾ × 47½ in panels fill that length before kerf. A ⅛ in blade makes the pair too long. Enter the original sheet and trim separately to avoid deducting the edges twice.',
    '/plywood-cut-calculator/', 'Test a layout with edge trim', '/learn/how-to-calculate-usable-plywood-sheet-size/', 'Measure an out-of-square sheet'],
  ['/learn/plywood-cut-list-calculator/', 'CutList', 'Turn cabinet dimensions into separate stock lists', 'A 30 in case with two ¾ in sides leaves 28½ in between them. List the shelves under ¾ in stock. If the back is ¼ in, place it in another group even when it fits a blank space in the shelf layout. The planner calculates each thickness independently.',
    '/cabinet-cut-list-calculator/', 'Generate the cabinet parts', '/plywood-cut-calculator/#wall-cabinet-example', 'Review the $97 two-sheet example'],
  ['/learn/sheet-cutting-calculator/', 'CutList', 'A quarter turn can change the sheet count', 'On 96 × 48 in stock, a 40 × 60 in rectangle fails with its 60 in width locked across the sheet. Turn it to 60 × 40 in and it fits. For a matched pair of doors, compare both face directions before permitting rotation for either part.',
    '/plywood-cut-calculator/', 'Try the rotation controls', '/learn/grain-direction-in-plywood-layouts/', 'Mark grain on matching parts'],
  ['/learn/how-many-sheets-of-plywood-do-i-need/', 'CutList', 'The same area can mean one sheet or three', 'Three 49 × 25 in panels total 3,675 in². Three 87.5 × 14 in strips have the same area. The strips fit one 96 × 48 in sheet because three widths plus two ⅛ in kerfs use only 42¼ in. The 49 × 25 in panels each need their own sheet.',
    '/sheet-calculator/', 'Estimate repeated parts', '/plywood-cut-calculator/', 'Verify the arrangement'],
];

const marker = /<!-- worked-check:start -->[\s\S]*?<!-- worked-check:end -->/g;
function render([route, app, title, body, primary, action, secondary, follow]) {
  const home = route === '/';
  const guide = route.startsWith('/learn/');
  const landing = route === '/apps/cutlist/';
  const file = resolve(import.meta.dirname, '..', '.'+route, 'index.html');
  const original = readFileSync(file,'utf8');
  let page = original.replace(marker,'');
  if (home || route === '/plywood-cut-calculator/') page = applyExamples(page, home);
  const [appHref,appLabel] = apps[app];
  const links = [[primary,action],[secondary,follow]];
  const anchor = (url,text) => `<a href="${url}" style="display:inline-block;padding:.6rem 0;text-decoration:underline;text-underline-offset:.2em;font-weight:650">${text} →</a>`;
  const offer = home || landing || app === 'TileFit' ? '' : `<div style="border-top:1px solid #d7d2c5;margin-top:.55rem;padding-top:.5rem">${anchor(appHref,appLabel)} <small>Subscription required. Enter your measurements in the app separately.</small></div>`;
  const block = `<!-- worked-check:start --><section data-worked-check class="${home?'app-home-wrap':guide?'article-application-panel':'section'}"><div style="padding:clamp(1rem,3vw,2rem);background:#f1f5ee;border-left:4px solid #2f6f4e;border-radius:6px;color:#1e2a23;overflow-wrap:anywhere">
    <p style="font-weight:700;font-size:.8rem;letter-spacing:.08em;margin:0 0 .5rem">WORKED EXAMPLE</p>
    <h2 style="font-size:clamp(1.25rem,2vw,1.7rem);line-height:1.25;margin:0">${title}</h2>
    <p style="max-width:76ch;line-height:1.65;margin:.75rem 0 .25rem">${body}</p>
    <div style="display:flex;flex-wrap:wrap;column-gap:1.5rem">${links.map(args=>anchor(...args)).join('')}</div>${offer}
  </div></section><!-- worked-check:end -->`;
  if (guide) {
    // Replace the generic project panel and point browser actions at the actual tool.
    page = page.replace(/<section><h2>When to move from learning to planning<\/h2>[\s\S]*?<\/section>/,
      '<section><h2>Compare two layouts</h2><p>Save the first layout under a project name. Change one setting, such as kerf or rotation, and save a second copy. Compare unplaced parts before comparing the cost per material group. Keep the JSON files if you need to move between browsers.</p></section>')
      .replace(/<section class="article-application-panel">[\s\S]*?<\/section>/,'')
      .replaceAll('href="/tools/" data-conversion-placement="guide-details">Use a browser calculator first',`href="${primary}" data-conversion-placement="guide-details">${action}`)
      .replaceAll('href="/tools/">Explore WoodCutTool tools',`href="${secondary}">${follow}`)
      .replace(/href="\/tools\/">(?:WoodCutTool tools hub|tools hub)/g,'href="/plywood-cut-calculator/">plywood layout calculator');
  }
  if (page.includes('data-construction-form')) {
    page = page.replace(/<p class="notice"><strong>Website:<\/strong> one-time calculation[\s\S]*?<\/p><div class="cta-row"><a [^>]*>Optimize this cut list in CutList<\/a><\/div>/,'')
      .replace('<div class="cta-row"><a class="button secondary" href="/tools/">Browse all woodworking and construction tools</a></div>','')
      .replace('Start from an indexed static project example, then bring confirmed dimensions back into this calculator.', 'Compare the sample parts with your measurements before calculating.')
      .replace('Use the number as a planning starting point.', 'How the calculator uses your measurements');
  }
  const target = home ? /<section class="app-home-wrap app-home-section" id="how-it-works"/ :
    landing ? /<section class="section cutlist-pricing-section">/ :
    guide ? /<p class="article-byline">[\s\S]*?<\/p>|<p class="lead">[\s\S]*?<\/p>/ :
    /<section class="section tool-layout[^"]*"[^>]*>[\s\S]*?<\/section>/;
  if (!target.test(page)) throw Error('Missing insertion point '+route);
  page = page.replace(target, match => home || landing ? block+match : match+block);
  page = page.replace(/^[ \t]+$/gm,'');
  if (page !== original) writeFileSync(file,page);
}
for (const row of cases) render(row);
const guide = resolve(import.meta.dirname, '../guides/how-to-cut-plywood-efficiently/index.html');
const article = readFileSync(guide, 'utf8');
const diagram = /<!-- cabinet-diagram:start -->[\s\S]*?<!-- cabinet-diagram:end -->/;
if (!diagram.test(article)) throw Error('Missing cabinet layout in the plywood guide');
writeFileSync(guide, article.replace(diagram, () => `<!-- cabinet-diagram:start -->${cabinetDiagram}<!-- cabinet-diagram:end -->`));
writeFileSync(resolve(import.meta.dirname, '../plywood-cut-calculator/bookshelf.csv'), shelfCsv);
console.log('Updated '+cases.length+' worked examples.');
