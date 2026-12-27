// Run against the packaged preview and a dedicated, empty Chrome profile.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as pause } from "node:timers/promises";
import { tradeTools } from "./trade-tools.mjs";
import { defaults, solve } from "../assets/trade/shared.js";

const origin = process.env.WCT_PERF_ORIGIN || "http://127.0.0.1:4278";
assert(["localhost", "127.0.0.1"].includes(new URL(origin).hostname), "Use a local preview");
const port = process.env.WCT_CDP_PORT || 9436;
const output = mkdtempSync(join(tmpdir(), "wct-trade-qa-"));
console.log("Browser evidence", output);
const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = fail; });
const pending = new Map(), failures = [];
let id = 0;
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.method === "Runtime.exceptionThrown") failures.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400) failures.push(m.params.response.url);
  if (!m.id) return;
  const job = pending.get(m.id);
  pending.delete(m.id);
  if (m.error) job.fail(Error(m.error.message));
  else job.ok(m.result);
};
function send(method, params = {}) {
  return new Promise((ok, fail) => {
    pending.set(++id, { ok, fail });
    ws.send(JSON.stringify({ method, id, params }));
  });
}
async function evaluate(expression) {
  const res = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
  return res.result.value;
}
async function waitFor(expression) {
  for (let i = 0; i < 150; i++) {
    if (await evaluate(expression)) return;
    await pause(40);
  }
  throw Error("Timeout " + expression + " " + failures + " " + await evaluate("location.href"));
}
const selector = s => `document.querySelector(${JSON.stringify(s)})`;
async function click(s) {
  const point = await evaluate(`(() => {
    const el = ${selector(s)};
    el.scrollIntoView({ block:"center", behavior:"instant" });
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()`);
  for (const type of ["mousePressed","mouseReleased"]) await send("Input.dispatchMouseEvent", { type, ...point, button:"left", clickCount:1 });
}
async function fill(s, value) {
  await click(s);
  await evaluate(selector(s) + ".select()");
  await send("Input.insertText", { text: String(value) });
}
async function unit(value) {
  await evaluate(`(() => {const el = ${selector("#trade-unit")}; el.value = "${value}"; el.dispatchEvent(new Event("change", { bubbles:true }));})()`);
}
async function capture(file) {
  await pause(90);
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(output, file + ".png"), Buffer.from(data, "base64"));
}
const metrics = () => evaluate('[...document.querySelectorAll(".tr-totals dd")].map(el=>el.textContent)');
const expected = (t, patch = {}, unit = "mm") => solve(t, { ...defaults(t), ...patch }, unit).metrics.map(([,v]) => String(v));
const changes = {
  "duct-size-calculator": ["cfm", 500],
  "drop-ceiling-tile-calculator": ["width", 4800],
  "fabric-yardage-calculator": ["qty", 15],
  "knitting-gauge-calculator": ["stitches", 20],
  "box-cushion-calculator": ["qty", 3],
  "sheet-stock-cost-calculator": ["qty", 23],
  "cabinet-pull-hole-calculator": ["sets", 7],
  "segmented-ring-calculator": ["segments", 16],
  "circular-arch-calculator": ["rise", 220],
  "l-shaped-tile-calculator": ["width", 4800],
  "wallpaper-roll-calculator": ["width", 3100],
  "plank-flooring-calculator": ["roomWidth", 2050],
  "round-reducer-calculator": ["panels", 3],
  "rectangular-duct-transition-calculator": ["x", -60],
  "u-channel-flat-pattern-calculator": ["base", 133]
};
const overflow = () => evaluate(`[...document.querySelectorAll('main, .tr-bench, .tr-scroll, .tr-fields, .trade-directory, .tr-method')].filter(el => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > innerWidth + 1).map(el => el.className)`);
async function directory() {
  await send("Page.navigate", { url:origin + "/tools/" });
  await waitFor('location.pathname === "/tools/" && document.querySelector("#tool-search:enabled") && document.querySelector(".site-header") && document.readyState === "complete"');
  assert.deepEqual(await overflow(), []);
}
try {
  for (const api of ["Page", "Runtime", "Network"]) await send(api + ".enable");
  await send("Network.setExtraHTTPHeaders", { headers: { DNT:"1" } });
  await send("Page.setDownloadBehavior", { behavior: "allow", downloadPath: output });
  for (const width of [390, 1440, 320]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: width < 600 ? 844 : 960, deviceScaleFactor: 1, mobile: width < 600 });
    for (const tool of tradeTools) {
      await directory();
      if (width === 390) {
        await fill("#tool-search", tool.name);
        await waitFor(`!!${selector('#tool-matches a[href="' + tool.route + '"]')}`);
        if (tool === tradeTools[0]) await capture(width + "-search");
      }
      await click((width === 390 ? "#tool-matches" : ".trade-directory") + ' a[href="' + tool.route + '"]');
      await waitFor(`location.pathname === "${tool.route}" && document.querySelector("#trade-form[data-ready]") && document.querySelector(".site-header")`);
      assert.equal(await evaluate('document.querySelector("h1").textContent'), tool.name);
      assert.equal(await evaluate('document.querySelector(".tr-next a").pathname'), tool.app[1]);
      assert.deepEqual(await metrics(), expected(tool));
      assert.deepEqual(await overflow(), [], tool.slug + " at " + width);
      if (width !== 320 || tool.family === "panels") await capture(width + "-" + tool.slug);
      if (tool.slug === "cabinet-pull-hole-calculator") {
        await evaluate(`(() => { const el = document.querySelector('select[name="mode"]'); el.value = 3; el.dispatchEvent(new Event("input", { bubbles:true })); })()`);
        assert(await evaluate('document.querySelector("input[name=edge]").disabled'));
        assert.deepEqual(await metrics(), expected(tool, { mode:3 }));
        await click("#trade-reset");
      }
      const [field, value] = changes[tool.slug];
      const s = 'input[name="' + field + '"]';
      await fill(s, value);
      const patch = { [field]:value };
      assert.deepEqual(await metrics(), expected(tool, patch));
      assert.notDeepEqual(await metrics(), expected(tool));
      await unit("in");
      assert.deepEqual(await metrics(), expected(tool, patch, "in"));
      assert.deepEqual(await overflow(), []);
      const length = tool.fields.find(f => f.type === "length");
      const inches = Number((length.value / 25.4).toFixed(3));
      await fill('input[name="' + length.id + '"]', inches);
      patch[length.id] = inches * 25.4;
      assert.deepEqual(await metrics(), expected(tool, patch, "in"));
      await unit("mm");
      assert.deepEqual(await metrics(), expected(tool, patch));
      await fill(s, 9999999);
      assert(await evaluate('!document.querySelector("#trade-error").hidden && !document.querySelector(".tr-totals") && document.querySelector("#trade-download").disabled'));
      await click("#trade-reset");
      await click('button[type="submit"]');
      assert.deepEqual(await metrics(), expected(tool));
      assert(await evaluate('document.activeElement.id === "trade-summary" && !!document.querySelector("#trade-output svg")'));
      if (width < 600) {
        await capture(width + "-result-" + tool.slug);
        assert(await evaluate('!document.querySelector(".back-to-top")?.offsetWidth && document.querySelector(".tr-return").offsetWidth > 0'));
      }
      if (width === 390) {
        await click("#trade-download");
        const path = join(output, tool.slug + "-mm.csv");
        for (let i = 0; i < 80 && !existsSync(path); i++) await pause(50);
        const csv = readFileSync(path, "utf8");
        assert(csv.includes(tool.fields[0].label) && csv.includes(expected(tool)[0]) && csv.includes('"Summary"'));
      }
      console.log(width, tool.slug, "OK");
    }
  }
  assert.deepEqual(failures, []);
  console.log("All directory paths, edits, limits, unit changes, resets, diagrams and CSV downloads passed.");
} finally {
  await send("Page.close");
  ws.close();
}
