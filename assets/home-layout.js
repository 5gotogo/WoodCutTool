// The build and the interactive calculator render the same packing result.
const colors = ['#226195', '#097467', '#7141a4', '#a95410', '#14697c', '#a6363a'];
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const round = n => Number(n.toFixed(5));

export function layoutMarkup(result, unit, index = 0) {
  const { plan, length, width } = result.groups[0];
  const sheet = plan.sheets[index];
  const dimension = n => round(n * (unit === 'mm' ? 25.4 : 1));
  const size = (l,w) => `${dimension(l)} × ${dimension(w)} ${unit}`;
  const placed = plan.sheets.reduce((n,s) => n + s.placements.length, 0);
  const problem = plan.rejected.length ? `<p role="status">Not placed: ${plan.rejected.map(p => esc(p.label)).join(', ')}. These pieces are excluded from the sheet count. Check the sheet size and rotation before buying.</p>` : '';
  const summary = `<strong>${result.complete ? 'Layout calculated' : 'Incomplete layout'}</strong>
    <p>${result.sheets} ${result.sheets === 1 ? 'sheet' : 'sheets'} · ${placed} ${placed === 1 ? 'part' : 'parts'} placed · ${result.rejected} unplaced${sheet ? ` · ${Number(plan.wastePercent.toFixed(1))}% unused area` : ''}</p>${problem}`;
  if (!sheet) return summary;
  const selector = plan.sheets.length > 1
    ? `<label>Preview sheet<select id="home-cut-sheet">${plan.sheets.map((_,i) => `<option value="${i}"${i === index ? ' selected' : ''}>Sheet ${i+1} of ${plan.sheets.length}</option>`).join('')}</select></label>`
    : '';
  const diagram = sheet.placements.map((p,i) => {
    const color = colors[result.input.parts.findIndex(row => row.label === p.label) % colors.length];
    const font = Math.min(width / 18, p.w * .54, p.h / String(i+1).length);
    return `<rect x="${round(p.y)}" y="${round(p.x)}" width="${round(p.h)}" height="${round(p.w)}" rx="${round(Math.min(p.w,p.h)*.025)}" fill="${color}"/><text x="${round(p.y+p.h/2)}" y="${round(p.x+p.w/2)}" text-anchor="middle" dominant-baseline="middle" fill="white" font-size="${round(font)}">${i+1}</text>`;
  }).join('');
  const key = sheet.placements.map((p,i) =>
    `<li>${i+1}. ${esc(p.label)} · ${size(p.length,p.width)}${p.rotated ? ' (rotated)' : ''}</li>`).join('');
  return `${summary}${selector}<p>Sheet ${index+1} · ${size(length,width)} · ${(100 - plan.wastePercent).toFixed(1)}% total yield</p>
    <svg role="img" aria-label="Calculated sheet ${index+1} layout" viewBox="0 0 ${round(length)} ${round(width)}">${diagram}</svg>
    <ul class="home-cut-legend">${key}</ul><p>Dimensions show the original parts. Unused area includes kerf and offcuts across all sheets.</p>`;
}
