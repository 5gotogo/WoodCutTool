import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateProject } from '../assets/cut-handoff-model.js';

const root = resolve(import.meta.dirname, '..');
const base = '/shop-drawing-lab/';
const origin = 'https://woodcuttool.com';
const lessons = [
  {
    path: '', name: 'Fixed bookshelf', title: 'Read a fixed shelf drawing',
    description: 'Read a bookcase elevation and its joint section. Trace the cabinet width through two sides and two dadoes to work out the shelf cut length.',
    question: 'How long is the fixed shelf?', part: 'Fixed shelf', views: ['Front elevation', 'Shelf joint section'],
    captions: ['The case measures 800 mm across the outside faces. Each upright is 18 mm thick. Select the shelf to inspect the joint.',
      'The shelf enters each upright by 6 mm. Its depth from front to back is 280 mm. Read the dimension between the two inner faces first.'],
    answer: 800 - 2 * 18 + 2 * 6, common: 764, hint: '764 mm stops at the inner faces. Include the two highlighted ends inside the dadoes.',
    formula: '800 − 18 − 18 + 6 + 6 = 776 mm', result: 'One plywood shelf · 776 × 280 × 18 mm',
    note: 'This exercise uses full 6 mm engagement on each side. Check the actual groove depth and allowance on a test piece before cutting.',
    reference: ['/tools/components/fixed-shelf-cut-list-calculator/', 'Size a fixed shelf for your own cabinet'], width: 280, thickness: 18
  },
  {
    path: 'drawer-bottom/', name: 'Drawer bottom', title: 'Read a captured drawer bottom',
    description: 'Follow a section through a plywood drawer bottom. Read both grooves and the total fitting allowance to determine the finished panel width.',
    question: 'How wide is the drawer bottom?', part: 'Drawer bottom', views: ['Plan view', 'Bottom groove section'],
    captions: ['Look down into the open drawer. The space between the inner side faces is 400 mm. Select the bottom panel to inspect its edges.',
      'Each side groove is 5 mm deep. Leave 1 mm of clearance overall between the groove bottoms, shared across both edges. The finished front-to-back dimension is 350 mm.'],
    answer: 400 + 2 * 5 - 1, common: 410, hint: '410 mm reaches both groove bottoms. Subtract the specified 1 mm total clearance once.',
    formula: '400 + 5 + 5 − 1 = 409 mm', result: 'One plywood bottom · 409 × 350 × 6 mm',
    note: 'The panel is plywood. For this exercise its 350 mm front-to-back dimension already includes the end allowance.',
    reference: ['/drawer-fit/applied-versus-grooved-bottom/', 'Compare applied and grooved drawer bottoms'], width: 350, thickness: 6
  },
  {
    path: 'picture-frame/', name: 'Mitered frame', title: 'Read a mitered frame rail',
    description: 'Trace a picture frame from its sight opening to the long points of its horizontal rail. Read the miter detail and build a four-piece moulding schedule.',
    question: 'What is the long-point length of the top rail?', part: 'Top rail', views: ['Front elevation', 'Miter detail'],
    captions: ['The visible opening is 300 mm wide and 200 mm high. Select the top rail to locate its long points.',
      'At each 45° miter, the outside corner extends one 30 mm face width beyond the sight opening. Measure along the outer edge between the two tips.'],
    answer: 300 + 2 * 30, common: 300, hint: '300 mm joins the short points. Follow the highlighted ends outward to the two long points.',
    formula: '300 + 30 + 30 = 360 mm', result: 'Two horizontal rails at 360 mm · two vertical rails at 260 mm',
    note: 'All four lengths are long point to long point. This schedule assumes 30 mm wide moulding and four square corners. Verify the separate rabbet opening against the artwork.',
    reference: ['/picture-framing/', 'Plan your frame and moulding purchase']
  }
];

function dimension(x, end, y, label) {
  return `<g class="dim"><path d="M${x} ${y}H${end} M${x} ${y-6}v12 M${end} ${y-6}v12"/><text x="${(x+end)/2}" y="${y-9}" text-anchor="middle">${label}</text></g>`;
}
function board(x,y,w,h) { return `<rect class="board" x="${x}" y="${y}" width="${w}" height="${h}"/>`; }
function drawing(l, detail) {
  const frame = l.path === 'picture-frame/';
  const drawer = l.path === 'drawer-bottom/';
  let art;
  if (frame) {
    art = detail
      ? '<path class="target" d="M60 85H460L424 121H96Z"/><path class="mark" d="M60 85H96V121Z M424 85H460L424 121Z"/>' + dimension(96,424,176,'300 mm opening') + dimension(60,96,65,'30') + dimension(424,460,65,'30')
      : '<path class="board" fill-rule="evenodd" d="M92 30h336v204H92z M119 57v150h282V57z"/><path class="target" d="M92 30H428L401 57H119Z"/>' + dimension(119,401,152,'300 mm') + '<text x="260" y="184" text-anchor="middle">200 mm high</text>';
  } else if (detail) {
    art = board(72,65,58,120) + board(390,65,58,120) +
      '<path class="target" d="M112 119H408v23H112Z"/><path class="mark" d="M112 119h18v23h-18Z M390 119h18v23h-18Z"/>' +
      (drawer ? '<path class="gap" d="M108 118v25 M412 118v25"/>' : '') +
      dimension(130,390,207,drawer ? '400 mm clear' : 'Clear opening') +
      dimension(drawer ? 108 : 112,130,85,drawer ? '5 mm' : '6 mm') + dimension(390,drawer ? 412 : 408,85,drawer ? '5 mm' : '6 mm');
  } else if (drawer) {
    art = board(70,36,380,172) + '<rect class="target" x="87" y="52" width="346" height="140"/>' + dimension(87,433,145,'400 mm clear');
  } else {
    art = board(65,68,390,12) + board(65,80,18,140) + board(437,80,18,140) + board(83,201,354,14) +
      '<rect class="target" x="77" y="137" width="366" height="15"/>' + dimension(65,455,48,'800 mm overall') +
      '<path class="leader" d="M75 190l40-18h45"/><text x="167" y="177">18 mm side</text>';
  }
  return `<svg viewBox="0 0 520 248" role="img" aria-label="${l.name}, ${l.views[Number(detail)]}. ${l.captions[Number(detail)]}">${art}</svg>`;
}
function project(l) {
  return validateProject({version:1,scenario:'none',unit:'mm',groups:[{id:'ply',material:'Plywood',thickness:l.thickness,sheetLength:2440,sheetWidth:1220,kerf:3,trim:0,price:0,allowRotate:false}],
    parts:[{label:l.part,group:'ply',length:l.answer,width:l.width,qty:1,allowRotate:false}],
    exclusions:['One practice part. Review actual fit, stock dimensions, grain, kerf and trim before release.']});
}

for (const l of lessons) {
  const route = base + l.path;
  const title = l.title + ' | Shop Drawing Lab';
  const handoff = l.width ? project(l) : null;
  const nav = lessons.map(item => `<a href="${base + item.path}" ${item === l ? 'aria-current="page"' : ''}>${item.name}</a>`).join('');
  const image = origin + '/assets/images/tools/tools-cut-layout.webp';
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | WoodCutTool</title><meta name="description" content="${l.description}">
<link rel="canonical" href="${origin+route}"><link rel="icon" href="/favicon.ico">
<meta property="og:title" content="${title}"><meta property="og:description" content="${l.description}"><meta property="og:type" content="website"><meta property="og:url" content="${origin+route}"><meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${l.description}"><meta name="twitter:image" content="${image}">
<link rel="stylesheet" href="/assets/workflow-shell.css"><link rel="stylesheet" href="/assets/shop-drawing-lab.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'LearningResource',name:title,url:origin+route,description:l.description,learningResourceType:'Interactive exercise',inLanguage:'en',author:{'@type':'Organization',name:'WoodCutTool',url:origin+'/about/'}})}</script>
<script type="module" src="/assets/shop-drawing-lab.js"></script></head><body>
<a class="skip-link" href="#main">Skip to lesson</a><div data-site-header></div>
<main id="main" class="drawing-lab"><nav aria-label="Breadcrumb"><a href="/tools/woodworking/">Woodworking tools</a> / <a href="${base}">Shop Drawing Lab</a></nav>
<header><h1>${l.title}</h1><p>${l.description}</p></header>
<nav class="lesson-nav" aria-label="Drawing lessons">${nav}</nav>
<div class="desk"><section class="plate"><h2>${l.name}</h2>
<div class="switches" hidden>${l.views.map((v,i)=>`<button type="button" data-view="${i}">${v}</button>`).join('')}</div>
${l.views.map((view,i)=>`<figure data-figure="${i}">${drawing(l,i===1)}<figcaption><strong>${view}</strong> · ${l.captions[i]}</figcaption></figure>`).join('')}
<small>Schematic · dimensions in millimeters</small></section>
<section class="exercise"><h2>${l.question}</h2><form hidden><label for="length">Your answer in millimeters</label><input id="length" type="number" min="0.001" step="any" required inputmode="decimal"><button>Check my answer</button></form>
<p role="status" id="feedback"></p><details id="working"><summary>Show the dimension chain</summary><p>${l.formula}</p><p>${l.note}</p></details>
<section id="release" hidden><h3>Checked cut list</h3><p>${l.result}</p>${handoff ? '<button id="send">Open part in sheet layout</button>' : '<button id="print">Print moulding schedule</button>'}</section>
<noscript><p>${l.result}</p></noscript></section></div>
<footer><a href="${l.reference[0]}">${l.reference[1]}</a><p>By <a href="/about/">WoodCutTool editorial team</a></p></footer>
<script type="application/json" id="lesson">${JSON.stringify({answer:l.answer,common:l.common,hint:l.hint,formula:l.formula,part:l.part,handoff})}</script>
</main><div data-site-footer></div></body></html>\n`;
  const dir = resolve(root, '.'+route);
  mkdirSync(dir,{recursive:true});
  writeFileSync(resolve(dir,'index.html'),html);
}
