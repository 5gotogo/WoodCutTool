// Generated from scripts/home-planner-runtime.js.
(function () {
  const form = document.getElementById('home-cut-form');
  if (!form) return;
  const rows = document.getElementById('home-cut-rows');
  const output = document.getElementById('home-cut-result');
  const error = document.getElementById('home-cut-error');
  const add = form.querySelector('[data-add-part]');
  const fields = form.elements;
  const template = rows.firstElementChild.cloneNode(true);
  let unit = fields.unit.value, thicknessMM = 18, dependencies, staleNotice;
  let revision = 0, edited = false;

  function load() {
    if (!dependencies) dependencies = Promise.all([
      import('/assets/cut-handoff-model.js'),
      import('/assets/home-layout.js?v=a1b9a74350ba'),
      window.WCTPlywoodCore ? Promise.resolve() : new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '/assets/plywood-core.js';
        script.onload = resolve;
        script.onerror = () => { script.remove(); reject(new Error('The calculator could not load. Please try again.')); };
        document.head.append(script);
      })
    ]).catch(err => { dependencies = null; throw err; });
    return dependencies;
  }
  const radio = navigator.connection;
  if (!radio?.saveData && !/2g/.test(radio?.effectiveType)) {
    form.addEventListener('focusin', () => load().catch(() => {}), { once:true });
  }
  performance.mark?.("wct-calculator-ready");

  function project() {
    const allowRotate = fields.rotate.checked;
    const parts = [...rows.children].map(row => {
      const get = name => row.querySelector(`[name=${name}]`);
      return { label: get('label').value.trim(), length: get('length').valueAsNumber,
        width: get('width').valueAsNumber, qty: get('qty').valueAsNumber, group: 'panels', allowRotate };
    });
    if (parts.reduce((n,p) => n+p.qty,0) > 100) throw new Error('Use at most 100 pieces for this quick preview. Open the full calculator for a larger list.');
    return { version: 1, scenario: 'none', unit, groups: [{ id: 'panels', material: 'Plywood',
      thickness: Number((unit === 'mm' ? thicknessMM : thicknessMM / 25.4).toPrecision(15)), sheetLength: fields.sheetLength.valueAsNumber,
      sheetWidth: fields.sheetWidth.valueAsNumber, kerf: fields.kerf.valueAsNumber,
      trim: 0, price: 0, allowRotate }], parts,
      exclusions: ['One material and zero trim. Check thickness, joinery, hardware and grain before cutting.'] };
  }

  function invalidate() {
    revision++;
    edited = true;
    error.textContent = '';
    if (staleNotice?.parentNode === output) return;
    output.innerHTML = '<p>Inputs changed. Generate the layout again to see the current result.</p>';
    staleNotice = output.firstElementChild;
  }

  function rowControls() {
    add.disabled = rows.children.length >= 10;
    for (const row of rows.children) {
      const button = row.querySelector('button');
      button.disabled = rows.children.length === 1;
      button.setAttribute('aria-label', 'Remove ' + (row.querySelector('[name=label]').value || 'part') + ' row');
    }
  }
  add.addEventListener('click', () => {
    if (rows.children.length >= 10) return;
    const row = rows.firstElementChild.cloneNode(true);
    row.querySelector('[name=label]').value = 'Part '+(rows.children.length+1);
    row.querySelector('[name=qty]').value = 1;
    rows.append(row); rowControls(); invalidate(); row.querySelector('input').focus();
  });
  rows.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-part]');
    if (button && rows.children.length > 1) { button.closest('.home-cut-row').remove(); rowControls(); invalidate(); }
  });
  form.addEventListener('input', invalidate);
  fields.unit.addEventListener('change', () => {
    const next = fields.unit.value;
    if (next === unit) return;
    const factor = next === 'in' ? 1/25.4 : 25.4;
    for (const input of form.querySelectorAll('[name=sheetLength],[name=sheetWidth],[name=kerf],[name=length],[name=width]')) {
      if (input.value) input.value = Number((input.valueAsNumber * factor).toPrecision(15));
    }
    unit = next; invalidate();
  });

  async function calculate(track) {
    error.textContent = '';
    const requestRevision = revision;
    const button = form.querySelector('[type=submit]');
    button.disabled = true; button.setAttribute('aria-busy','true');
    if (track) window.WCTConversion?.track('calculator_submit', { calculator: 'home-plywood', scenario: 'none' });
    try {
      const [model, view] = await load();
      if (requestRevision !== revision) return;
      const result = model.calculateProject(project(), window.WCTPlywoodCore.packSheets);
      function draw(index) {
        output.innerHTML = view.layoutMarkup(result, unit, index);
        const select = output.querySelector('select');
        select?.addEventListener('change', () => { draw(Number(select.value)); output.querySelector('select').focus({preventScroll:true}); });
      }
      draw(0);
      if (track) window.WCTConversion?.track('calculator_complete', {calculator:'home-plywood', scenario:'none', result_class: result.complete ? 'complete' : 'incomplete', sheets: result.sheets, rejected_count: result.rejected});
      if (matchMedia('(max-width:900px)').matches) output.scrollIntoView({block:'start'});
    } catch (err) {
      if (requestRevision !== revision) return;
      output.innerHTML = '<p>No current layout. Check the inputs and try again.</p>';
      error.textContent = err.message;
    } finally { button.disabled = false; button.removeAttribute('aria-busy'); }
  }
  form.addEventListener('submit', event => { event.preventDefault(); calculate(true); });

  for (const button of form.querySelectorAll('[data-example]')) button.onclick = () => {
    if (edited && !confirm('Replace the parts you entered? This changes only this quick calculator.')) return;
    const example = button.dataset.example && JSON.parse(button.dataset.example);
    if (example) {
      const stock = example.groups[0];
      unit = fields.unit.value = example.unit;
      thicknessMM = Number((stock.thickness * (unit === 'in' ? 25.4 : 1)).toPrecision(15));
      fields.rotate.checked = stock.allowRotate;
      for (const key of ['sheetLength','sheetWidth','kerf']) fields[key].value = stock[key];
    }
    const parts = example ? example.parts : [{ label:'Part 1', length:'', width:'', qty:1 }];
    rows.replaceChildren(...parts.map(part => {
      const row = template.cloneNode(true);
      for (const input of row.querySelectorAll('input')) input.value = part[input.name];
      return row;
    }));
    rowControls(); invalidate(); edited = false;
    if (example) calculate(false);
    else rows.querySelector('[name=length]').focus();
  };
  document.getElementById('home-cut-continue').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const before = revision;
    try {
      const [model] = await load();
      if (before !== revision) return;
      sessionStorage.setItem(model.HANDOFF_KEY, JSON.stringify(model.validateProject(project())));
      location.href = '/plywood-cut-calculator/#import-cut-list';
    } catch(err) { error.textContent = 'Could not transfer this list: '+err.message+' You can still use the full calculator link.'; }
  });
  rowControls();
  form.removeAttribute('inert');
  // A browser can restore old form fields on history navigation.
  if (unit !== 'mm' || !fields.rotate.checked || [...form.querySelectorAll('input:not([type=checkbox])')].some(i => i.value !== i.defaultValue)) invalidate();
})();
