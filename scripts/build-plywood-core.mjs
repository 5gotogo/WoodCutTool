import { calculator } from "./source-assets.mjs";
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = resolve(import.meta.dirname, '..');
export function plywoodCoreSource() {
  return `// Generated from assets/app.js by scripts/build-plywood-core.mjs.\n(function () {\n${calculator('APP_STORE_URL')}\n${calculator('format')}\n${calculator('escapeHtml')}\n${calculator('appCta')}\n${calculator('summarizeParts')}\n${calculator('packSheets', 'drawSheet')}\nwindow.WCTPlywoodCore = Object.freeze({ packSheets, drawSheet, appCta });\n})();\n`;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const source = plywoodCoreSource();
  writeFileSync(resolve(root, 'assets/plywood-core.js'), source);
  console.log(`Built plywood core: ${Buffer.byteLength(source)} bytes.`);
}
