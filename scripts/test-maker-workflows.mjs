import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { makers, makerByRoute } from "./maker-workflows.mjs";
import { makerLinks } from "../functions/lib/maker-links.js";
import { conversionRoutes } from "../functions/lib/conversion-routes.js";
import { onRequest as collect } from "../functions/api/conversion-event.js";
import { onRequest as report } from "../functions/api/conversion-report.js";
import { openConversionDb } from "./local-conversion-db.mjs";

const html = route => readFileSync(new URL(".." + route + "index.html", import.meta.url), "utf8");
const env = { CONVERSION_DB: openConversionDb(), CONVERSION_REPORT_TOKEN: "test-only" };
const origin = "https://woodcuttool.com";
const send = async (path, event, details, extraHeaders = {}) => (await collect({env, request: new Request(origin + "/api/conversion-event", {
  method: "POST", body: JSON.stringify({path, event, device:"iphone", details}), headers: extraHeaders
})})).status;
const hub = html("/tools/");
const index = JSON.parse(hub.match(/id="tool-index">([^<]+)/)[1]);
const body = page => page.split("<main").at(-1).split("</main>")[0];
const hasLink = (page, route) => body(page).includes('href="' + route + '"') || body(page).includes('href="' + route + '#');
assert.equal(Object.keys(makers).length, 15);
assert.deepEqual(Object.keys(makerLinks).sort(), Object.keys(makers).sort());
for (const [route, m] of makerByRoute) {
  const page = html(route);
  assert(conversionRoutes.has(route), route);
  assert(page.includes('href="' + origin + route + '"'), route);
  const banners = page.match(/<meta name="apple-itunes-app"[^>]+>/g) || [];
  assert.equal(banners.length, 1, route);
  const [banner] = banners;
  assert(banner.includes("app-id=" + m.id + ",") && banner.includes('data-maker="' + m.key + '"'), route);
  for (const [name,target] of [["calculator",m.tool],["guide",m.guide],["app",m.landing]]) {
    assert(banner.includes(`data-${name}="${target}"`), route);
  }
}
let links = 0;
for (const {key:cluster, landing:app, tool:calculator, guide, id, extra} of Object.values(makers)) {
  const routes = {app, calculator, guide};
  assert.deepEqual(makerLinks[cluster], {...routes, extra});
  assert(index.some(([,route]) => route === calculator), "Missing from search " + calculator);
  assert(hasLink(hub, guide) && hasLink(hub, calculator), cluster);
  assert.match(body(html(app)), /subscription/i, app);
  for (const sentence of [body(html(app)).match(/<p class="lead">([^<]+)/)?.[1],
    html(app).match(/<meta name="description" content="([^"]+)/)?.[1]]) {
    assert(sentence && !/\.\.\.|…/.test(sentence), "Incomplete product summary on " + app);
  }
  assert(body(html(app)).includes("id" + id) || (cluster === "cutlist" && body(html(app)).includes("/go/cutlist/")), app);
  assert(body(html(calculator)).includes("<form"), calculator);
  for (const source_route of Object.values(routes)) {
    const page = html(source_route);
    for (const [destination_type,destination_route] of Object.entries(routes)) {
      if (source_route === destination_route) continue;
      assert(hasLink(page, destination_route), source_route + " → " + destination_route);
      const details = {cluster,source_route,placement:"content",destination_type,destination_route};
      assert.equal(await send(source_route, "maker_click", details), 204);
      assert.equal(await send(source_route, "maker_click", {...details, destination_route:destination_route+"?x=1"}), 400);
      assert.equal(await send(source_route, "maker_click", {...details, notes:"project text"}), 400);
      assert.equal(await send(source_route, "maker_click", details, {DNT:"1"}), 204);
      links++;
    }
  }
  if (cluster !== "cutlist") {
    const details = {cluster, app:cluster, source_route:app, placement:"content"};
    assert.equal(await send(app, "app_store_outbound", details), 204);
    assert.equal(await send(app, "app_store_outbound", {...details,app:"unknown"}), 400);
    assert.equal(await send("/", "app_store_outbound", {...details,source_route:"/"}), 400);
  }
}
const day = new Date().toISOString().slice(0,10);
const {rows} = await (await report({env,request:new Request(origin + "/api/conversion-report?from=" + day + "&to=" + day,
  {headers:{Authorization:"Bearer test-only"}})})).json();
assert.equal(rows.length, links + Object.keys(makers).length - 1);
assert(rows.every(row => row.count === 1 && makers[row.cluster] && (row.destination_type === "store" ||
  makerLinks[row.cluster][row.destination_type] === row.destination_route)));
env.CONVERSION_DB.close();
console.log(`Verified ${links} two-way links across 15 maker workflows, ${makerByRoute.size} matched banners, store attribution, privacy and DNT.`);
