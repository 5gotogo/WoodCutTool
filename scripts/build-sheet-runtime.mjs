import { calculator } from "./source-assets.mjs";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");

// Keep the calculation and result markup in app.js as the single source.
// The English sheet calculator needs none of the other calculators or dictionaries.
export function sheetRuntimeSource() {
  return `// Generated from assets/app.js by scripts/build-sheet-runtime.mjs.
(function () {
${calculator('APP_STORE_URL')}
const getActiveLang = () => window.WCTTranslation?.getActiveLang?.() || "en";
const translateElement = (root, lang) => window.WCTTranslation?.translateElement?.(root, lang);
${calculator('format', 'numberValue', 'escapeHtml')}
${calculator('appCta')}
${calculator('initSheetCalculator')}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSheetCalculator, { once: true });
} else {
  initSheetCalculator();
}
})();
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const source = sheetRuntimeSource();
  writeFileSync(resolve(root, "assets/sheet.js"), source);
  console.log(`Built sheet runtime: ${Buffer.byteLength(source)} bytes.`);
}
