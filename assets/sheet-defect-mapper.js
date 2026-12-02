import { example, maxZones, validate, mapSheet, cleanRectangle } from './sheet-defect-core.js';

const byId = id => document.getElementById(id);
const form = byId('sizes');
const board = byId('board');
const zones = byId('zones');
const choice = byId('choice');
const storageKey = 'woodcuttool.sheet-defect-map.v1';
let model = structuredClone(example);
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && typeof saved.rotate === 'boolean' && !validate(saved)) model = saved;
} catch { /* The example is usable without storage. */ }
let result, projection, start;
for (const input of form.elements) {
  if (input.type === 'checkbox') input.checked = model.rotate;
  if (input.type === 'number') input.value = model[input.name];
}

function renderRows() {
  zones.replaceChildren();
  model.zones.forEach((z,i) => {
    const row = document.createElement('fieldset');
    row.className = 'zone';
    row.innerHTML = `<legend>Zone ${i+1}</legend><div class="zone-fields"></div><button type="button" aria-label="Remove zone ${i+1}">Remove</button>`;
    const fields = row.querySelector('.zone-fields');
    for (const [key, label] of Object.entries({x:'X',y:'Y',w:'Width',h:'Length'})) {
      const wrap = document.createElement('label');
      wrap.textContent = label;
      const input = document.createElement('input');
      input.type = 'number'; input.step = '1'; input.value = z[key]; input.required = true;
      input.min = ['x','y'].includes(key) ? '0' : '1';
      input.addEventListener('input', () => { z[key] = input.valueAsNumber; update(); });
      wrap.append(input); fields.append(wrap);
    }
    row.querySelector('button').onclick = () => {
      model.zones.splice(i,1); renderRows(); update(); byId('add').focus();
    };
    zones.append(row);
  });
  if (!model.zones.length) zones.textContent = 'No zones marked.';
  byId('add').disabled = model.zones.length >= maxZones;
}

function position(r) {
  const {x,y,k} = projection;
  return `x="${x+r.x*k}" y="${y-(r.y+r.h)*k}" width="${r.w*k}" height="${r.h*k}"`;
}
function rect(r, style) { return `<rect ${position(r)} class="${style}"/>`; }
const dims = r => `${r.w} × ${r.h} mm`;
const locationText = r => `X ${r.x}, Y ${r.y} mm`;

function draw() {
  const k = Math.min(720/model.width, 344/model.height);
  projection = { k, x:(800-model.width*k)/2, y:(440+model.height*k)/2 };
  const {x,y} = projection;
  const { fits, blocked, bed } = result;
  const selected = fits[Number(choice.value)];
  const clean = selected && cleanRectangle(selected, bed, blocked);
  const sheet = {x:0,y:0,w:model.width,h:model.height};
  const labels = model.zones.map((z,i) => `<text class="number" x="${x+(z.x+z.w/2)*k}" y="${y-(z.y+z.h/2)*k}" dominant-baseline="central">D${i+1}</text>`);
  board.innerHTML = `<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="#f8ddbc"/><path d="M0 0v8" stroke="#b87944" stroke-width="2"/></pattern></defs>
  ${rect(sheet,'sheet')}${rect(bed,'bed')}${blocked.map(z=>rect(z,'pad')).join('')}${model.zones.map(z=>rect(z,'damage')).join('')}
  ${selected ? rect(selected,'part')+rect(clean,'clean') : ''}${labels.join('')}
  <text x="${x}" y="${y+25}" class="datum">0, 0</text><text x="400" y="${y+27}" text-anchor="middle">X · ${model.width} mm</text><g id="rubber"></g>`;
  byId('summary').textContent = selected ? `${fits.length} candidate ${fits.length===1?'position':'positions'} for one blank.` : 'No placement fits the current dimensions, marked zones and orientation.';
  byId('options').hidden = !selected;
  const coords = byId('coords');
  coords.textContent = '';
  const transfer = byId('transfer');
  transfer.hidden = !selected;
  if (selected) {
    coords.innerHTML = `<dl><dt>Blank lower-left</dt><dd>${locationText(selected)}</dd><dt>Blank on sheet</dt><dd>${dims(selected)} · ${selected.w===model.partWidth?'as entered':'turned 90°'}</dd><dt>Clean rectangle</dt><dd>${dims(clean)} at ${locationText(clean)}</dd></dl>`;
    transfer.href = '/offcut-planner/?' + new URLSearchParams({source:'sheet-defect-mapper',width:clean.w,length:clean.h,x:clean.x,y:clean.y}) + '#inventory';
  } else transfer.removeAttribute('href');
}

function update() {
  start = null;
  const error = validate(model);
  byId('notice').textContent = error;
  byId('print').disabled = Boolean(error);
  byId('sizeLabel').textContent = error ? '' : `${model.width} × ${model.height} mm`;
  if (error) {
    result = projection = null;
    board.replaceChildren(); choice.replaceChildren();
    byId('summary').textContent = 'Correct the measurements to recalculate placements.';
    byId('options').hidden = byId('transfer').hidden = true;
    byId('coords').replaceChildren(); return;
  }
  result = mapSheet(model);
  choice.replaceChildren(...result.fits.map((r,i) => new Option(`${i+1} · ${locationText(r)} · ${r.w===model.partWidth?'as entered':'90°'}`,i)));
  draw();
  try { localStorage.setItem(storageKey,JSON.stringify(model)); } catch { byId('notice').textContent = 'This map is available for this visit. Print a copy to keep the measurements.'; }
}

function addZone(z, focus = false) {
  if (model.zones.length >= maxZones) { byId('notice').textContent = 'Remove a zone before adding another (24 maximum).'; return; }
  model.zones.push(z); renderRows(); update();
  if (focus) zones.lastElementChild.querySelector('input').focus();
}
byId('add').onclick = () => addZone({x:0,y:0,w:1,h:1},true);
form.addEventListener('submit',event=>event.preventDefault());
form.addEventListener('input',event=>{
  const input = event.target;
  model[input.name] = input.type==='checkbox' ? input.checked : input.valueAsNumber;
  update();
});
choice.addEventListener('change',draw);
byId('print').onclick = () => window.print();

function point(event, clamp) {
  const p = new DOMPoint(event.clientX,event.clientY).matrixTransform(board.getScreenCTM().inverse());
  const x = Math.round((p.x-projection.x)/projection.k);
  const y = Math.round((projection.y-p.y)/projection.k);
  if (!clamp && (x<0 || y<0 || x>model.width || y>model.height)) return null;
  return {x:Math.max(0,Math.min(model.width,x)),y:Math.max(0,Math.min(model.height,y))};
}
function dragBox(event) {
  const end = point(event,true);
  return {x:Math.min(start.x,end.x),y:Math.min(start.y,end.y),w:Math.abs(end.x-start.x),h:Math.abs(end.y-start.y)};
}
board.onpointerdown = event => {
  if (!projection || !event.isPrimary || event.button!==0) return;
  start = point(event,false);
  if (start) board.setPointerCapture(event.pointerId);
};
board.onpointermove = event => {
  if (start && event.isPrimary) byId('rubber').innerHTML = rect(dragBox(event),'preview');
};
board.onpointerup = event => {
  if (!start || !event.isPrimary) return;
  const zone = dragBox(event); start = null; byId('rubber').replaceChildren();
  if (zone.w && zone.h) addZone(zone);
};
board.onpointercancel = () => { start = null; byId('rubber')?.replaceChildren(); };
renderRows(); update();
