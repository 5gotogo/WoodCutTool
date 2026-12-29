import { HANDOFF_KEY, DRAFT_KEY, validateProject, convertProject, calculateProject, cutListCsv } from './cut-handoff-model.js';

// Zero denotes an unknown price. Never present a partial order as a total.
export function sheetCostSummary(result) {
  if (!result.complete) return { status: 'incomplete' };
  if (result.groups.some(g => !g.group.price)) return { status: 'missing' };
  const amount = result.groups.reduce((sum, g) => sum + g.plan.sheets.length * g.group.price, 0);
  return { status: 'priced', amount };
}

function init() {
  const form = document.getElementById('plywood-form');
  const result = document.getElementById('plywood-result');
  if (!form || !result || form.dataset.workflowReady) return;
  form.dataset.workflowReady = 'true';
  form.dataset.managedConversion = 'true';
  const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const counted = (n, label) => `${n} ${label}${n === 1 ? '' : 's'}`;
  const pretty = value => Number(value.toFixed(6));
  const material = id => ({ id, material: 'Plywood', thickness: 0.75, sheetLength: 96, sheetWidth: 48, kerf: 0.125, trim: 0, price: 0, allowRotate: true });
  let project = { version: 1, scenario: 'none', unit: 'in', groups: [material('panels')], parts: [{ label: 'Shelf', length: 30, width: 12, qty: 2, group: 'panels', allowRotate: true }], exclusions: [] };
  let pending = null;
  let savedError = '';
  let currentResult = null;
  let dirty = false;
  let needsCalculation = false;
  let resizeFrame = 0;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) { project = validateProject(JSON.parse(raw)); dirty = true; }
  } catch { savedError = 'A saved draft could not be loaded. It has not been overwritten. You can still enter and export a new list.'; }
  let saveAllowed = !savedError;
  try {
    const raw = sessionStorage.getItem(HANDOFF_KEY);
    if (raw) pending = validateProject(JSON.parse(raw));
    else if (location.hash === '#import-cut-list') savedError += ' No pending list was found in this tab. Return to the source page and try again.';
  } catch { savedError += ' The incoming list could not be read. Existing inputs are unchanged.'; }
  // Reuse the initial layout, including when scripts arrive after the first paint.
  // Older cached HTML has neither the status nor the library.
  const notice = document.querySelector('[data-plywood-notice]') || document.createElement('p');
  if (!notice.isConnected) {
    notice.className = 'notice';
    notice.setAttribute('role', 'status');
    notice.textContent = 'Your draft stays in this browser. No login or upload. Use CSV or JSON to keep a separate copy.';
    form.before(notice);
  }
  if (savedError) notice.textContent = savedError;
  notice.insertAdjacentHTML('beforebegin', '<section class="plywood-import" id="import-cut-list" aria-label="Incoming cut list" hidden></section>');
  const importPanel = document.getElementById('import-cut-list');
  const track = (event, details = {}) => window.WCTConversion?.track(event, { ...details, scenario: project.scenario });
  function save() {
    if (!saveAllowed) { notice.textContent = 'The unreadable saved draft is preserved. Export your current list before leaving.'; return; }
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(project)); notice.textContent = 'Draft saved in this browser only. Export a copy before clearing browser data.'; }
    catch { notice.textContent = 'Browser storage is unavailable. Keep this tab open and export CSV or JSON before leaving.'; }
  }
  function numberInput(label, name, value, min = '0', step = 'any') {
    return `<label>${label}<input name="${name}" type="number" inputmode="${step === '1' ? 'numeric' : 'decimal'}" enterkeyhint="done" value="${pretty(value)}" data-exact="${value}" min="${min}" step="${step}" required></label>`;
  }
  function invalidate() {
    currentResult = null;
    if (needsCalculation) return;
    needsCalculation = true;
    result.innerHTML = '<h2>Layout needs calculation</h2><p>Inputs changed. Calculate again to preview and export the current list.</p>';
  }
  const groupLabel = (g, j) => `${j + 1}: ${g.material} — ${pretty(g.thickness)} ${project.unit}`;
  function panelRow(p, i) {
    return `<div class="plywood-part" data-part="${i}"><strong>Panel row ${i + 1}</strong><div class="plywood-fields">
        <label>Panel name<input name="label" value="${esc(p.label)}" maxlength="100" required></label>
        ${numberInput(`Length (${project.unit})`, 'length', p.length, '0.01')}${numberInput(`Width (${project.unit})`, 'width', p.width, '0.01')}${numberInput('Quantity', 'qty', p.qty, '1', '1')}
        <label>Material group<select name="group">${project.groups.map((g, j) => `<option value="${esc(g.id)}" ${p.group === g.id ? 'selected' : ''}>${esc(groupLabel(g, j))}</option>`).join('')}</select></label>
        <label>Allow panel rotation<select name="allowRotate"><option value="yes" ${p.allowRotate ? 'selected' : ''}>Yes, if group allows</option><option value="no" ${!p.allowRotate ? 'selected' : ''}>No — lock grain</option></select></label>
        </div><button class="button secondary small" type="button" data-remove-part="${i}" ${project.parts.length === 1 ? 'disabled' : ''}>Remove panel row</button></div>`;
  }
  // Preserve existing controls (including unrounded dimensions) on single-row edits.
  function editPanel(button) {
    const rows = form.querySelector('#plywood-rows');
    if (button.id === 'add-plywood-row') {
      const index = project.parts.length;
      if (index >= 100) throw new Error('Maximum 100 panel rows.');
      const part = { label: 'Panel', length: project.unit === 'mm' ? 762 : 30, width: project.unit === 'mm' ? 304.8 : 12, qty: 1, group: project.groups[0].id, allowRotate: true };
      project = validateProject({ ...project, parts: [...project.parts, part] });
      rows.insertAdjacentHTML('beforeend', panelRow(part, index));
      if (index === 1) rows.querySelector('[data-remove-part]').disabled = false;
    } else {
      const index = Number(button.dataset.removePart);
      const focused = document.activeElement === button;
      project.parts.splice(index, 1);
      rows.children[index].remove();
      for (let i = index; i < rows.children.length; i++) {
        const row = rows.children[i];
        row.dataset.part = i;
        row.querySelector('strong').textContent = `Panel row ${i + 1}`;
        row.querySelector('[data-remove-part]').dataset.removePart = i;
      }
      if (rows.children.length === 1) rows.querySelector('[data-remove-part]').disabled = true;
      if (focused) {
        const adjacent = rows.children[index] || rows.lastElementChild;
        const next = adjacent.querySelector('[data-remove-part]:enabled') || form.querySelector('#add-plywood-row');
        next.focus({ preventScroll: true });
      }
    }
    // Material names and thickness can change without a full form rebuild.
    const labels = project.groups.map(groupLabel);
    for (const select of rows.querySelectorAll('select[name=group]')) {
      labels.forEach((label, i) => {
        if (select.options[i].textContent !== label) select.options[i].textContent = label;
      });
    }
    error('');
  }
  function renderForm() {
    form.dataset.scenario = project.scenario;
    form.innerHTML = `
      <p role="alert" tabindex="-1" data-input-error></p>
      <label>Display units <select name="unit"><option value="in" ${project.unit === 'in' ? 'selected' : ''}>Inches</option><option value="mm" ${project.unit === 'mm' ? 'selected' : ''}>Millimeters</option></select></label>
      <p>Length follows the sheet grain. Rotation is allowed only when both the material group and the panel allow it. Each group is packed separately.</p>
      <div data-material-groups>${project.groups.map((g, index) => `<fieldset data-group="${esc(g.id)}"><legend>Material group ${index + 1}</legend><div class="plywood-fields">
        <label>Material<input name="material" value="${esc(g.material)}" maxlength="100" required></label>
        ${numberInput(`Thickness (${project.unit})`, 'thickness', g.thickness, '0.001')}
        ${numberInput(`Sheet length (${project.unit})`, 'sheetLength', g.sheetLength, '0.01')}
        ${numberInput(`Sheet width (${project.unit})`, 'sheetWidth', g.sheetWidth, '0.01')}
        ${numberInput(`Saw kerf (${project.unit})`, 'kerf', g.kerf)}
        ${numberInput(`Trim per edge (${project.unit})`, 'trim', g.trim)}
        ${numberInput('Price / sheet ($; 0 if unknown)', 'price', g.price)}
        <label>Allow group rotation<select name="allowRotate"><option value="yes" ${g.allowRotate ? 'selected' : ''}>Yes</option><option value="no" ${!g.allowRotate ? 'selected' : ''}>No — grain along length</option></select></label>
      </div><button class="button secondary small" type="button" data-remove-group="${esc(g.id)}" ${project.groups.length === 1 ? 'disabled' : ''}>Remove empty group</button></fieldset>`).join('')}</div>
      <button class="button secondary" type="button" data-add-group>Add material group</button>
      <fieldset><legend>Panels</legend><div id="plywood-rows">${project.parts.map(panelRow).join('')}</div>
        <button class="button secondary" type="button" id="add-plywood-row">Add panel</button>
      </fieldset>
      ${project.exclusions.length ? `<aside class="notice"><strong>Scope to review</strong><ul>${project.exclusions.map(s => `<li>${esc(s)}</li>`).join('')}</ul><a href="/cut-list-calculator/">Plan separate lumber cuts</a></aside>` : ''}
      <div class="plywood-submit-bar"><button class="button" type="submit">Optimize plywood layout</button></div>`;
  }
  function read() {
    const field = (el, name) => el.querySelector(`[name="${name}"]`).value;
    // A unit change rounds the display only. Reuse the exact value until edited.
    const number = (el, name) => {
      const input = el.querySelector(`[name="${name}"]`);
      return input.value === input.defaultValue ? Number(input.dataset.exact) : input.valueAsNumber;
    };
    return validateProject({ ...project,
      groups: [...form.querySelectorAll('[data-group]')].map(el => ({ id: el.dataset.group, material: field(el, 'material'), thickness: number(el, 'thickness'), sheetLength: number(el, 'sheetLength'), sheetWidth: number(el, 'sheetWidth'), kerf: number(el, 'kerf'), trim: number(el, 'trim'), price: number(el, 'price'), allowRotate: field(el, 'allowRotate') === 'yes' })),
      parts: [...form.querySelectorAll('[data-part]')].map(el => ({ label: field(el, 'label'), length: number(el, 'length'), width: number(el, 'width'), qty: number(el, 'qty'), group: field(el, 'group'), allowRotate: field(el, 'allowRotate') === 'yes' })),
    });
  }
  function error(message, focus = false) {
    const box = form.querySelector('[data-input-error]');
    box.textContent = message;
    if (message && focus) { box.focus({ preventScroll: true }); box.scrollIntoView({ behavior: 'instant', block: 'center' }); }
  }
  function commit() { project = read(); dirty = true; save(); }
  const library = document.querySelector('[data-plywood-library]') || document.createElement('details');
  if (!library.isConnected) {
    library.className = 'plywood-import';
    library.innerHTML = '<summary style="cursor:pointer;padding:.5rem 0"><strong>Import parts &amp; saved projects</strong></summary>';
    form.before(library);
  }
  library.insertAdjacentHTML('beforeend', `
    <div style="display:grid;gap:.8rem;grid-template-columns:minmax(0,1fr)"><h3>Import a cut list</h3>
    <p>Choose a CSV or WoodCutTool project JSON, or paste Excel rows below. Files stay in this browser. Up to 100 rows and 500 panels.</p>
    <label>File <input type="file" accept=".csv,.tsv,.txt,.json" data-list-file style="width:100%"></label>
    <label>Part, length, width, quantity
    <textarea data-list-text rows="4" style="width:100%;padding:.65rem" placeholder="Side,30,12,2&#10;Shelf,28.5,11,3"></textarea></label>
    <label>Units if missing <select data-list-unit><option value="in">Inches</option><option value="mm">Millimeters</option></select></label>
    <p>Use decimal dimensions. Plain rows assume 96 × 48 in stock, 3/4 in thickness, 1/8 in kerf and locked panels. Use JSON to restore all project settings.</p>
    <button type="button" class="button" data-preview-list>Review import</button>
    <p data-import-feedback role="alert" style="margin:0"></p><h3>My projects</h3>
    <p>Save a named copy before trying another layout. Open a copy to recalculate it. Export JSON for a backup before clearing browser data.</p>
    <label>Project name <input data-project-name maxlength="80" style="width:100%"></label>
    <button type="button" class="button" data-save-project>Save project</button>
    <p role="status"></p><div data-projects></div></div>`);
  library.removeAttribute('inert');
  const control = key => library.querySelector('[data-'+key+']');
  const message = text => { library.querySelector('[role=status]').textContent = text; };
  const nameField = control('project-name');
  const prefix = 'woodcuttool.saved.v1.';
  function refreshProjects() {
    const list = control('projects');
    list.replaceChildren();
    try {
      for (const key of Object.keys(localStorage).filter(k => k.startsWith(prefix)).sort()) {
        const name = key.slice(prefix.length);
        const row = document.createElement('p');
        const label = document.createElement('strong');
        label.textContent = name;
        row.append(label,document.createElement('br'));
        for (const action of ['Open','Rename','Delete']) {
          const button = document.createElement('button');
          button.type = 'button'; button.className = 'button secondary small'; button.textContent = action;
          button.onclick = () => {
            try {
              const raw = localStorage.getItem(key);
              if (!raw) return refreshProjects();
              if (action === 'Open') return review(validateProject(JSON.parse(raw)), name);
              if (action === 'Rename') {
                const next = prompt('New project name',name)?.trim();
                if (!next || next === name) return;
                if (next.length > 80 || localStorage.getItem(prefix+next) !== null) return message('Use a unique name of up to 80 characters.');
                localStorage.setItem(prefix+next, raw);
                if (nameField.value === name) nameField.value = next;
              } else if (!confirm('Delete saved project “'+name+'”? The current draft will remain.')) return;
              localStorage.removeItem(key);
              if (nameField.value === name) nameField.value = '';
              refreshProjects(); message(action === 'Rename' ? 'Project renamed.' : 'Saved copy deleted.');
            } catch { message('Could not access this saved project. Check browser storage.'); }
          };
          row.append(button,' ');
        }
        list.append(row);
      }
    } catch { message('Local storage unavailable. Export JSON to keep your work.'); }
  }
  library.ontoggle = () => { if (library.open) refreshProjects(); };
  control('save-project').onclick = () => {
    const name = nameField.value.trim();
    if (!name) return message('Enter a project name first.');
    try {
      const snapshot = read();
      if (localStorage.getItem(prefix+name) !== null && !confirm('Replace saved project “'+name+'”?')) return;
      localStorage.setItem(prefix+name,JSON.stringify(snapshot));
      refreshProjects(); message('Saved “'+name+'” in this browser.');
    } catch (err) { message('Could not save. '+err.message); }
  };
  let pendingName = '';
  function review(value,name = '') {
    if (pending && !confirm('Replace the pending preview? Your draft will stay unchanged.')) return;
    pending = value; pendingName = name;
    showImport();
    library.open = false;
    importPanel.scrollIntoView({block:'start'});
  }
  for (const [key, name] of [['data-cost-example', 'Wall cabinet'], ['data-bookshelf-example', 'Bookshelf']]) {
    const button = document.querySelector('['+key+']');
    if (!button) continue;
    button.disabled = false;
    button.onclick = () => review(validateProject(JSON.parse(button.getAttribute(key))), name);
  }
  const fileInput = control('list-file'), paste = control('list-text');
  fileInput.onchange = () => { if (fileInput.files.length) paste.value = ''; };
  paste.oninput = () => { fileInput.value = ''; };
  control('preview-list').onclick = async event => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
      const file = fileInput.files[0];
      if (file?.size > 1000000) throw Error('Use a file under 1 MB.');
      const {importPanels} = await import('./plywood-import.js');
      const value = importPanels(file ? await file.text() : paste.value, control('list-unit').value);
      control('import-feedback').textContent = ''; review(value);
    } catch (err) { control('import-feedback').textContent = 'Import failed. '+err.message; }
    finally { button.disabled = false; }
  };
  function showImport() {
    if (!pending) return;
    importPanel.hidden = false;
    importPanel.innerHTML = `<h2>Review incoming ${esc(pendingName || (pending.scenario === 'none' ? 'panel' : pending.scenario.replaceAll('-', ' ')))} list</h2>
      <p>${counted(pending.parts.reduce((n, p) => n + p.qty, 0), 'panel')} in ${counted(pending.groups.length, 'material group')}. ${dirty ? 'Your existing draft is loaded below. Replacing it requires your choice.' : 'Review these assumptions before replacing the sample inputs.'}</p>
      <ul>${pending.groups.map(g => `<li>${esc(g.material)}: ${g.thickness} ${pending.unit}; ${g.sheetLength} × ${g.sheetWidth} ${pending.unit}; kerf ${g.kerf} ${pending.unit}, trim ${g.trim} per edge${g.price ? `, $${g.price} per sheet` : ""}; rotation ${g.allowRotate && pending.parts.some(p => p.group === g.id && p.allowRotate) ? 'allowed for unlocked panels' : 'locked'}</li>`).join('')}${pending.exclusions.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      <details><summary>Review ${counted(pending.parts.length, 'panel row')}</summary><ul>${pending.parts.map(p => `<li>${esc(p.label)} × ${p.qty} — ${p.length} × ${p.width} ${pending.unit}, ${esc(p.group)}${p.allowRotate ? '' : ', locked'}</li>`).join('')}</ul></details>
      <label><input type="checkbox" data-accept-scope> I reviewed the material assumptions and excluded items.</label>
      <div class="row-actions"><button class="button" type="button" data-accept-import>Calculate layout${dirty ? ' and replace current draft' : ''}</button><button class="button secondary" type="button" data-cancel-import>Keep current inputs</button></div><p role="alert" data-import-error></p>`;
    importPanel.querySelector('[data-accept-import]').addEventListener('click', () => {
      if (!importPanel.querySelector('[data-accept-scope]').checked) { importPanel.querySelector('[data-import-error]').textContent = 'Review and check the assumptions before continuing.'; return; }
      project = pending; pending = null; dirty = true; saveAllowed = true; nameField.value = pendingName; pendingName = '';
      try { sessionStorage.removeItem(HANDOFF_KEY); } catch { /* The active list remains in memory. */ }
      importPanel.hidden = true; renderForm(); invalidate(); save(); track('calculator_import');
      form.requestSubmit();
    });
    importPanel.querySelector('[data-cancel-import]').addEventListener('click', () => {
      pending = null; pendingName = ''; importPanel.hidden = true;
      try { sessionStorage.removeItem(HANDOFF_KEY); } catch { /* Inputs stay unchanged. */ }
      notice.textContent = 'Kept your current inputs. The incoming list was not applied.';
    });
  }
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing && event.target instanceof HTMLInputElement) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener('invalid', event => {
    // Native validation still focuses the first invalid field; keep a visible summary too.
    error('Check the highlighted field. Dimensions must be positive and quantities must be whole numbers.');
    event.target.setAttribute('aria-invalid', 'true');
  }, true);
  form.addEventListener('input', event => { event.target.removeAttribute('aria-invalid'); });
  form.addEventListener('input', () => { dirty = true; invalidate(); });
  form.addEventListener('change', event => {
    try {
      if (event.target.name === 'unit') {
        const unit = event.target.value;
        project = convertProject(read(), unit); dirty = true; save(); renderForm();
      } else commit();
      error(''); invalidate();
    } catch (err) { if (event.target.name === 'unit') event.target.value = project.unit; error(err.message); }
  });
  form.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.type === 'submit') return;
    try {
      project = read();
      if (button.hasAttribute('data-add-group')) {
        if (project.groups.length >= 10) throw new Error('Maximum 10 material groups.');
        let id = 1; while (project.groups.some(g => g.id === `material-${id}`)) id++;
        const next = material(`material-${id}`);
        if (project.unit === 'mm') for (const key of ['thickness', 'sheetLength', 'sheetWidth', 'kerf', 'trim']) next[key] *= 25.4;
        project.groups.push(next);
        renderForm();
      } else if (button.hasAttribute('data-remove-group')) {
        const id = button.dataset.removeGroup;
        if (project.parts.some(p => p.group === id)) throw new Error('Move or remove this group’s panel rows before removing the group.');
        project.groups = project.groups.filter(g => g.id !== id);
        renderForm();
      } else if (button.id === 'add-plywood-row' || button.hasAttribute('data-remove-part')) {
        editPanel(button);
      } else return;
      dirty = true; save(); invalidate();
    } catch (err) { error(err.message); }
  });
  function download(name, content, type) {
    const blob = new Blob([content], { type }); const href = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = href; anchor.download = name; document.body.append(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(href), 1000);
  }
  function renderResult(calculation) {
    needsCalculation = false;
    const factor = project.unit === 'mm' ? 25.4 : 1;
    const size = v => pretty(v * factor);
    const total = sheetCostSummary(calculation);
    const cost = total.status === 'incomplete' ? 'Resolve unplaced panels before estimating the full cost.'
      : total.status === 'missing' ? 'Enter a sheet price for each used material to see the total.'
      : `Estimated sheet cost: <strong>$${total.amount.toFixed(2)}</strong> for ${calculation.sheets} ${calculation.sheets === 1 ? 'sheet' : 'sheets'}.`;
    result.innerHTML = `<h2 tabindex="-1">${calculation.complete ? 'All listed panels placed' : 'Incomplete panel layout'}</h2>
      <p class="notice">${counted(calculation.sheets, 'sheet')} across ${counted(calculation.groups.length, 'separate material group')}. ${counted(calculation.rejected, 'panel')} could not be placed. ${project.exclusions.length ? 'This is a panel layout, not a complete project or purchase list.' : 'Verify the physical cutting sequence and actual stock before buying.'}</p>
      <p data-sheet-total>${cost}</p>
      <div class="row-actions plywood-result-actions">
        ${!calculation.complete ? '<button class="button" type="button" data-review-unplaced>Review unplaced panels</button>' : ''}
        <button class="button${calculation.complete ? '' : ' secondary'}" type="button" data-export-csv>Export current cut list CSV</button>
        <button class="button secondary" type="button" data-adjust-list>Adjust inputs</button>
      </div>
      <details class="plywood-export-options"><summary>More export options</summary><div class="row-actions"><button class="button secondary" type="button" data-export-json>Export project JSON</button><button class="button secondary" type="button" data-print-summary>Print summary</button></div></details>
      <details class="plywood-scope"><summary>Material assumptions and items outside this layout</summary>${project.exclusions.length ? `<ul>${project.exclusions.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}<p>Rectangle-packing estimate; no guarantee of a globally optimal or guillotine-cuttable layout. Grain runs along the length axis. Trim is removed from all four sheet edges.</p></details>
      ${calculation.groups.map((g, index) => `<section class="plywood-group-result"><h3>${esc(g.group.material)} — ${size(g.group.thickness)} ${project.unit}</h3><p>${g.plan.sheets.length} ${g.plan.sheets.length === 1 ? 'sheet' : 'sheets'}; ${g.plan.sheets.length ? Number((100 - g.plan.wastePercent).toFixed(1)) : 0}% usable-area yield; ${g.group.price ? `$${pretty(g.plan.sheets.length * g.group.price)} sheet cost` : 'sheet price not entered'}. Usable stock: ${size(g.length)} × ${size(g.width)} ${project.unit}.</p>
        ${g.plan.rejected.length ? `<p class="notice" tabindex="-1" data-unplaced><strong>Unplaced:</strong> ${g.plan.rejected.map(p => `${esc(p.label)} (${size(p.length)} × ${size(p.width)} ${project.unit})`).join(', ')}. Change stock, trim or permitted orientation; these panels are excluded from the sheet count.</p>` : ''}
        ${g.plan.sheets.length ? `<label>Preview sheet <select data-sheet-selector="${index}">${g.plan.sheets.map((_, i) => `<option value="${i}">Sheet ${i + 1} of ${g.plan.sheets.length}</option>`).join('')}</select></label><canvas class="sheet-preview" data-group-canvas="${index}" aria-label="${esc(g.group.material)} sheet preview"></canvas><button class="button secondary" type="button" data-save-image="${index}">Save selected sheet image</button>` : ''}
        <details><summary>View all placed panels (${g.plan.sheets.reduce((n, sheet) => n + sheet.placements.length, 0)})</summary><ul>${g.plan.sheets.flatMap((sheet, i) => sheet.placements.map(p => `<li>Sheet ${i + 1}: ${esc(p.label)} — ${size(p.length)} × ${size(p.width)} ${project.unit}${p.rotated ? ', rotated' : ''}</li>`)).join('')}</ul></details></section>`).join('')}
      <section class="plywood-next-step"><h3>Before you cut</h3>${({
        bookshelf: '<p>Check the shelf span and actual thickness before treating the panel layout as a finished bookcase plan.</p><a href="/learn/shelf-span-and-plywood-thickness-guide/">Review shelf span and plywood thickness</a>',
        'garage-shelves': '<p>The plywood result leaves lumber supports outside the sheet count.</p><a href="/cut-list-calculator/">Calculate upright and lumber cuts</a> · <a href="/learn/garage-shelving-material-estimate/">Review the complete garage material estimate</a>',
        'base-cabinet': '<p>Verify joinery, back mounting and the squared case before preparing doors or hardware.</p><a href="/checklists/cabinet-box-squaring/">Review cabinet box squaring</a>',
        'plywood-strip-reservation': '<p>This example starts with one remainder. If the layout needs more than one, revise the strip width or allocate additional stock.</p><a href="/learn/reserve-plywood-strip-before-cutting/#use-cut-list">Return to the plywood strip example</a>',
      })[project.scenario] || '<a href="/checklists/assembly-release/">Review the assembly release checklist</a>'}</section>
      ${window.WCTPlywoodCore.appCta({ mode: 'plywood', source: 'plywood-result', title: 'Keep reviewed projects in CutList', description: 'CutList supports saved revisions and shop exports. Re-create and verify your reviewed list in the app; this browser action does not transfer the project to the app.' })}
      <p role="status" data-export-status></p>`;
    const draw = (index, sheetIndex = 0) => {
      const g = calculation.groups[index]; window.WCTPlywoodCore.drawSheet(result.querySelector(`[data-group-canvas="${index}"]`), [g.plan.sheets[sheetIndex]], g.length, g.width);
    };
    calculation.groups.forEach((g, i) => { if (g.plan.sheets.length) draw(i); });
    result.querySelectorAll('[data-sheet-selector]').forEach(select => select.addEventListener('change', () => draw(Number(select.dataset.sheetSelector), Number(select.value))));
    result.querySelector('[data-export-csv]').addEventListener('click', () => {
      try { download('woodcuttool-cut-list.csv', cutListCsv(project, calculation), 'text/csv;charset=utf-8'); track('cut_list_export', { format: 'csv' }); result.querySelector('[data-export-status]').textContent = 'CSV prepared for download with material groups and layout limitations.'; } catch { result.querySelector('[data-export-status]').textContent = 'CSV could not be created. Try Print summary.'; }
    });
    result.querySelector('[data-export-json]').addEventListener('click', () => {
      try { download('woodcuttool-project.json', JSON.stringify(project, null, 2), 'application/json'); track('cut_list_export', { format: 'json' }); result.querySelector('[data-export-status]').textContent = 'Project JSON prepared for download.'; } catch { result.querySelector('[data-export-status]').textContent = 'JSON could not be created. Try Print summary.'; }
    });
    result.querySelector('[data-print-summary]').addEventListener('click', () => window.print());
    result.querySelector('[data-review-unplaced]')?.addEventListener('click', () => result.querySelector('[data-unplaced]')?.focus());
    result.querySelector('[data-adjust-list]').addEventListener('click', () => form.querySelector('input').focus());
    result.querySelectorAll('[data-save-image]').forEach(button => button.addEventListener('click', () => {
      const canvas = result.querySelector(`[data-group-canvas="${button.dataset.saveImage}"]`);
      canvas.toBlob(blob => {
        if (!blob) return;
        download('woodcuttool-selected-sheet.png', blob, 'image/png'); track('image_download', { source: 'plywood-result' });
      });
    }));
  }
  performance.mark?.('wct-calculator-ready');
  form.addEventListener('submit', event => {
    event.preventDefault();
    track('calculator_submit', { calculator: 'plywood' });
    try {
      commit(); error('');
      currentResult = calculateProject(project, window.WCTPlywoodCore.packSheets);
      renderResult(currentResult);
      result.querySelector('h2').focus({ preventScroll: true });
      result.scrollIntoView({ behavior: 'instant', block: 'start' });
      track('calculator_complete', { calculator: 'plywood', result_class: currentResult.complete ? 'complete' : 'incomplete' });
    } catch (err) { invalidate(); error(err.message, true); }
  });
  // Avoid counting the default demonstration as a completed user calculation.
  renderForm(); invalidate(); showImport();
  form.removeAttribute('inert');
  window.addEventListener('resize', () => {
    if (!currentResult || resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      if (!currentResult) return;
      result.querySelectorAll('[data-sheet-selector]').forEach(select => {
        const g = currentResult.groups[Number(select.dataset.sheetSelector)];
        window.WCTPlywoodCore.drawSheet(result.querySelector(`[data-group-canvas="${select.dataset.sheetSelector}"]`), [g.plan.sheets[Number(select.value)]], g.length, g.width);
      });
    });
  });
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}
