import { escape as e } from "./shared.js";

// Use the same markup for the initial worked example and every subsequent run.
export function resultHtml(result) {
  const { metrics, diagram, caption, headers, rows, note, warning } = result;
  return `<dl class="tr-totals">${metrics.map(([label, value]) =>
    `<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join("")}</dl>
    <figure><svg role="img" aria-label="${e(caption)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 280" fill="#203e38">${diagram}</svg>
    <figcaption>${e(caption)}</figcaption></figure>
${warning ? `    <p class="tr-warning">${e(warning)}</p>` : ""}
    <p class="tr-note">${e(note)}</p>
    <div class="tr-scroll" tabindex="0" role="region" aria-label="Result details">
      <table><thead><tr>${headers.map(h => `<th scope="col">${e(h)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(row => `<tr>${row.map((cell,i) =>
        `<td data-label="${e(headers[i])}">${e(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    </div>`;
}
