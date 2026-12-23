import { HANDOFF_KEY, validateProject } from './cut-handoff-model.js';
const root = document.querySelector('[data-cut-handoff]');
if (root) {
  const button = root.querySelector('[data-send-cut-list]');
  const status = root.querySelector('[data-handoff-status]');
  const trackOpen = () => window.WCTConversion?.track('example_open', { scenario: root.dataset.scenario });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', trackOpen, { once: true }); else trackOpen();
  // Preserve this example's published allowances. Other cabinet constructions
  // need different joinery and should be edited panel by panel.
  const wall = /^\/(examples|templates)\/wall-cabinet-cut-list\/$/.test(location.pathname);
  if (wall) button.insertAdjacentHTML('beforebegin', `<details data-resize-wall>
    <summary style="cursor:pointer;padding:.75rem 0">Change wall cabinet dimensions</summary>
    <p>Adjust the sample rectangles in inches. The shelf is 1½ in narrower than the case. Top, bottom and shelves are ¾ in shallower than the sides. The back uses the full width and height. Verify joints separately.</p>
    <div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr))">${['Width','Height','Side depth'].map((label,i)=>`<label>${label} (in)<input style="width:100%;min-width:0" type="number" step="any" required min="${[1.51,0.01,0.76][i]}" max="10000" value="${[30,30,11.25][i]}"></label>`).join('')}</div>
    <p>Changes apply to the calculator copy. The published example stays unchanged.</p></details>`);
  button.addEventListener('click', () => {
    try {
      const project = validateProject(JSON.parse(root.querySelector('[data-handoff-payload]').textContent));
      if (wall) {
        const fields = [...root.querySelectorAll('[data-resize-wall] input')];
        root.querySelector('details').open = true;
        if (!fields.every(input => input.reportValidity())) return;
        const [w,h,d] = fields.map(input => input.valueAsNumber);
        const sizes = {Sides:[h,d], 'Top and bottom':[w,d-.75], Shelf:[w-1.5,d-.75], Shelves:[w-1.5,d-.75], Back:[h,w]};
        for (const part of project.parts) [part.length,part.width] = sizes[part.label];
        validateProject(project);
      }
      // sessionStorage keeps the handoff local to this tab; calculator draft uses a different key.
      sessionStorage.setItem(HANDOFF_KEY, JSON.stringify(project));
      window.location.assign('/plywood-cut-calculator/#import-cut-list');
    } catch {
      status.textContent = 'This browser could not transfer the list. Your existing calculator draft is unchanged. Use the visible parts table or CSV to enter the parts manually.';
      const link = document.createElement('a'); link.href = '/plywood-cut-calculator/'; link.textContent = ' Open the calculator'; status.append(link);
    }
  });
}
