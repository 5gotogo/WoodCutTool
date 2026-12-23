import { validateProject } from './cut-handoff-model.js';

// Excel clipboard TSV and quoted CSV, including doubled quotes and CRLF.
function records(text) {
  const input = text.replace(/^\uFEFF/, '').replace(/\r\n?/g,'\n');
  const delimiter = input.split('\n',1)[0].includes('\t') ? '\t' : ',';
  const rows = [];
  let row = [], cell = '', quoted = false, closed = false;
  for (let i = 0; i <= input.length; i++) {
    const c = input[i] ?? '\n';
    if (quoted) {
      if (c !== '"') cell += c;
      else if (input[i+1] === '"') { cell += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (c === delimiter || c === '\n') {
      row.push(cell.trim()); cell = ''; closed = false;
      if (c === '\n') {
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else if (c === '"' && !cell && !closed) quoted = true;
    else if (closed || c === '"') throw Error('Check the quotes in row ' + (rows.length+1));
    else cell += c;
  }
  if (quoted) throw Error('Unclosed CSV quote.');
  return rows;
}

export function importPanels(text, unit) {
  if (text.length > 1000000) throw Error('Use a list under 1 MB.');
  if (text.trimStart().startsWith('{')) return validateProject(JSON.parse(text));
  const rows = records(text);
  if (!rows.length) throw Error('Select a file or paste panel rows first.');
  const aliases = {name:'part',label:'part',qty:'quantity',part_group:'part',length_in:'length',width_in:'width',sheet_length_in:'sheet_length',sheet_width_in:'sheet_width',kerf_in:'kerf'};
  const raw = rows[0].map(s => s.toLowerCase());
  let keys = raw.map(s => Object.hasOwn(aliases,s) ? aliases[s] : s);
  const header = keys.includes('length') && keys.includes('width');
  if (header) {
    rows.shift();
    if (new Set(keys).size !== keys.length || !keys.includes('quantity')) throw Error('Provide unique columns and a quantity.');
    if (raw.includes('length_in') || raw.includes('width_in')) {
      if (!raw.includes('length_in') || !raw.includes('width_in')) throw Error('Check dimension units.');
      unit = 'in';
    }
    if (keys.includes('unit')) {
      if (raw.includes('length_in') && rows[0]?.[keys.indexOf('unit')] !== 'in') throw Error('Conflicting units.');
      unit = rows[0]?.[keys.indexOf('unit')];
    }
  } else keys = rows[0].length === 3 ? ['length','width','quantity'] : ['part','length','width','quantity'];
  const factor = unit === 'mm' ? 25.4 : 1;
  const groups = new Map(), notes = new Set();
  const parts = rows.map((row,i) => {
    const fail = msg => {throw Error('Row '+(i+(header?2:1))+' — '+msg);};
    if (row.length !== keys.length) fail('Check the column count.');
    const r = Object.fromEntries(keys.map((k,j)=>[k,row[j]]));
    if ((r.unit ?? unit) !== unit || !['in','mm'].includes(unit)) fail('Use one unit, in or mm.');
    const number = (k,def) => {
      if (r[k] === undefined && def !== undefined) return def;
      if (!/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(r[k] || '')) fail('Check '+k+'.');
      return Number(r[k]);
    };
    const id = r.material_group ?? 'panels';
    const group = {id, material:r.material ?? 'Plywood', thickness:number('thickness',.75*factor),
      sheetLength:number('sheet_length',96*factor),sheetWidth:number('sheet_width',48*factor),
      kerf:number('kerf',.125*factor),trim:number('edge_trim',0),price:number('sheet_price',0),allowRotate:true};
    if (groups.has(id) && JSON.stringify(group)!==JSON.stringify(groups.get(id))) fail('Stock settings differ within a material group.');
    groups.set(id,group);
    if (r.limitations) for (const note of r.limitations.split(' | ')) notes.add(note);
    const rotation = (r.rotation_allowed ?? 'false').toLowerCase();
    if (!['true','false'].includes(rotation)) fail('Use true or false for rotation_allowed.');
    const length=number('length'), width=number('width'), qty=number('quantity');
    if (!(length>0 && width>0 && Number.isInteger(qty) && qty>0)) fail('Use positive dimensions and a whole quantity.');
    return {label:r.part || 'Panel '+(i+1), length,width,qty,group:id,allowRotate:rotation==='true'};
  });
  return validateProject({version:1,scenario:'none',unit,groups:[...groups.values()],parts,exclusions:[...notes]});
}
