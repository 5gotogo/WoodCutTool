import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fastAssets, contentLoader, homeSnapshot, calculators } from "./build-fast-assets.mjs";
import { scheduleImages } from "./image-delivery.mjs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
assert.equal(read("functions/lib/home-snapshot.js"), homeSnapshot(read("index.html")));
assert.equal(read("assets/content-page.js"), contentLoader);
for (const [url, body] of fastAssets) assert.equal(read(url.slice(1)), body, url);
assert.equal([...fastAssets.keys()].filter(url => url.includes("/lang-")).length, 10);
const used = new Set();
let pages = 0, galleries = 0;
function scan(dir) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const path = dir + entry.name;
    if (entry.name.startsWith(".") || ["node_modules", "dist"].includes(entry.name)) continue;
    if (entry.isDirectory()) scan(path + "/");
    if (entry.name !== "index.html") continue;
    const html = readFileSync(path, "utf8");
    assert.ok(!html.includes('"/assets/app.js"'), path);
    const urls = [...html.matchAll(/<script defer data-calculator src="([^"]+)"/g)].map(match => match[1]);
    const expected = [...calculators].filter(([id]) => html.includes('id="' + id + '"')).map(([,url]) => url);
    assert.deepEqual(urls.sort(), expected.sort(), path);
    if (urls.length) pages++;
    urls.forEach(url => used.add(url));
    if (html.includes("<source data-nearby ")) {
      assert.ok(scheduleImages(html, true) === html, path);
      galleries++;
    }
  }
}
scan("./");
assert.equal(used.size, calculators.size);
assert.ok(pages >= 17 && galleries >= 179);
console.log("Verified homepage snapshot, language assets,", pages, "calculator pages and", galleries, "image schedules.");
