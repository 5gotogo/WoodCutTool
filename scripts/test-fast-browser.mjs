import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const origin = process.env.WCT_PERF_ORIGIN || "http://127.0.0.1:4196";
const port = process.env.WCT_CDP_PORT || "9357";
const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(resolve => ws.addEventListener("open", resolve, { once: true }));
let id = 0;
const pending = new Map();
const errors = [];
ws.addEventListener("message", ({ data }) => {
  const message = JSON.parse(data);
  if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
  if (!message.id) return;
  const job = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) job.reject(new Error(JSON.stringify(message.error)));
  else job.resolve(message.result);
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const key = ++id;
    pending.set(key, { resolve, reject });
    ws.send(JSON.stringify({ id: key, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
async function waitFor(expression) {
  for (let i = 0; i < 200; i++) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Timeout: ${expression}`);
}
async function navigate(route) {
  await send("Page.navigate", { url: origin + route });
  await send("Page.bringToFront");
  await waitFor('location.pathname === ' + JSON.stringify(route) + ' && document.readyState === "complete" && !!document.querySelector(".site-header")');
}

// Compare the isolated calculator with the original implementation, including
// two edited states. Never send results to a live conversion endpoint.
if (!["127.0.0.1","localhost"].includes(new URL(origin).hostname)) throw Error("Use local preview");
const base = new URL("../", import.meta.url);
const files = readdirSync(base,{withFileTypes:true}).filter(d=>d.isDirectory() && !d.name.startsWith("."));
const routes = files.filter(d => {
  try {return readFileSync(new URL(d.name+"/index.html",base),"utf8").includes("defer data-calculator");}
  catch {return false;}
}).map(d=>"/"+d.name+"/");
assert.equal(routes.length,17);
const snapshot = `(() => [...document.querySelectorAll("main form[id]")].map(form => {
  const result = document.getElementById(form.id.replace(/-form$/, "-result"));
  if (!result) throw Error(form.id);
  const control = form.querySelector("input[type=number]");
  return [0,1].map(step=>{
    if (step && control) control.value = String(Number(control.value) + 1);
    result.replaceChildren();
    const observer = new MutationObserver(()=>{});
    observer.observe(result,{childList:true});
    const handled = !form.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}));
    const count = observer.takeRecords().length;
    observer.disconnect();
    if (!handled || !result.textContent.trim() || count !== 1) throw Error(form.id+" renders "+count);
    return result.textContent.trim();
  });
}))()`;
const pick = lang => evaluate(`(() => {const s=document.getElementById('language-select'); s.value=${JSON.stringify(lang)};s.dispatchEvent(new Event('change',{bubbles:true}))})()`);
try {
  await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable");
  await send("Network.setCacheDisabled", {cacheDisabled:true});
  await send("Network.setExtraHTTPHeaders",{headers:{DNT:"1"}});
  await send("Page.addScriptToEvaluateOnNewDocument",{source:'localStorage.setItem("woodcuttool-lang","en")'});
  await send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:3,mobile:true});
  const expected = new Map();
  ws.addEventListener("message", ({data})=>{
    const m=JSON.parse(data);
    if(m.method!=="Fetch.requestPaused") return;
    const {requestId,request}=m.params, path=new URL(request.url).pathname;
    const html=readFileSync(new URL(".."+path+"index.html", import.meta.url),"utf8")
      .replace(/<script defer data-calculator [^>]+>/, '<script defer src="/assets/app.js">')
      .replace(/<script defer src="\/assets\/content-page.js"><\/script>/,"");
    send("Fetch.fulfillRequest",{requestId,responseCode:200,responseHeaders:[{name:"Content-Type",value:"text/html; charset=utf-8"}],body:Buffer.from(html).toString("base64")});
  });
  await send("Fetch.enable",{patterns:[{urlPattern:origin+"/*",resourceType:"Document"}]});
  for (const route of routes) {
    await navigate(route); expected.set(route,await evaluate(snapshot));
  }
  await send("Fetch.disable");
  for (const route of routes) {
    await navigate(route);
    assert.deepEqual(await evaluate(snapshot),expected.get(route),route);
    assert.equal(await evaluate('performance.getEntriesByName("wct-calculator-ready").length'),1);
    assert.equal(await evaluate('performance.getEntriesByType("resource").filter(e=>e.name.includes("/fast/calc-")).length'),1);
    assert(!await evaluate('performance.getEntriesByType("resource").some(e=>/app\\.js|fast\\/lang-/.test(e.name))'));
    await pick("zh-CN");await waitFor('document.documentElement.lang==="zh-CN"');
    assert(!await evaluate('performance.getEntriesByType("resource").some(e=>e.name.endsWith("/app.js"))'));
    await evaluate(snapshot);
  }
  console.log("Matched 17 calculator pages, two input states, single submit after Chinese translation");
  await navigate("/cut-list-calculator/");
  const submitCuts = count => evaluate(`(() => {
    document.querySelector('#cut-rows input[name=qty]').value = ${count};
    document.querySelector('#cut-list-form').requestSubmit();
    return !!document.querySelector('#cut-list-result[aria-busy=true]');
  })()`);
  const totals = () => evaluate(`[
    document.querySelectorAll('.cut-board-card').length, document.querySelectorAll('.cut-segment').length,
    document.querySelectorAll('.cut-guide li').length, document.querySelector('.cut-guide li:last-child strong').textContent
  ]`);
  assert(await submitCuts(500));
  await waitFor('!document.querySelector("#cut-list-result[aria-busy]")');
  assert.deepEqual(await totals(), [250,503,503,"Board 250, cut 2"]);
  await evaluate('document.querySelector(".cut-board-card:nth-child(50)").scrollIntoView({behavior:"instant",block:"center"})');
  await waitFor('getComputedStyle(document.querySelector(".cut-board-card:nth-child(50) .cut-board")).contentVisibility === "visible"');
  assert(await submitCuts(500));
  assert(!await submitCuts(2));
  await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))');
  assert.deepEqual(await totals(), [2,5,5,"Board 2, cut 2"]);
  assert(await submitCuts(500));
  await evaluate('window.dispatchEvent(new Event("beforeprint"))');
  assert.deepEqual(await totals(), [250,503,503,"Board 250, cut 2"]);
  assert(await evaluate('[...document.querySelectorAll(".cut-board")].every(board => !board.style.contentVisibility)'));
  console.log("Complete large cut lists, resubmission and immediate print passed");
  await navigate("/");
  assert(!await evaluate('performance.getEntriesByType("resource").some(r=>r.name.includes("plywood-core"))'));
  await evaluate('document.querySelector("#home-cut-rows input").focus()');
  await waitFor("!!window.WCTPlywoodCore");
  await evaluate('document.querySelector("#home-cut-form").requestSubmit()');
  await waitFor('!document.querySelector("#home-cut-form [type=submit]").disabled && !!document.querySelector("#home-cut-result svg")');
  for (const lang of await evaluate('[...document.getElementById("language-select").options].map(o=>o.value).slice(1).concat("en")')) {
    await pick(lang);await waitFor('document.documentElement.lang==='+JSON.stringify(lang));
    assert.equal(await evaluate('document.documentElement.dir'),lang==="ar"?"rtl":"ltr");
  }
  assert.equal(await evaluate('performance.getEntriesByType("resource").filter(e=>e.name.includes("/fast/lang-")).length'),10);
  await evaluate('document.querySelector("[data-add-part]").click()');
  assert.equal(await evaluate('document.querySelectorAll("#home-cut-rows .home-cut-row").length'),7);
  for(const width of [360,390,430,1440]) {
    await send("Emulation.setDeviceMetricsOverride",{width,height:width===1440?900:844,deviceScaleFactor:width===1440?2:3,mobile:width<980});
    for (const path of ["/","/furniture-anatomy/","/furniture-anatomy/screens/","/furniture-anatomy/beds/","/apps/cutlist/","/tools/","/compare/","/projects/"]) {
      await navigate(path);
      const remaining=await evaluate('document.querySelectorAll("source[data-nearby]").length');
      assert(remaining>0,path+" has no offscreen deferred pictures");
      assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),path);
      if(path.startsWith("/furniture-anatomy/")){
        const actual=await evaluate('performance.getEntriesByType("resource").filter(e=>e.name.includes("/images/furniture-anatomy/")).map(e=>e.name)');
        assert.equal(actual.length,1,path+" runtime requested "+actual);
      }
      await evaluate('window.lastPic=[...document.querySelectorAll("source[data-nearby]")].at(-1).parentElement.querySelector("img");lastPic.scrollIntoView({behavior:"instant",block:"center"})');
      await waitFor('lastPic.complete && lastPic.naturalWidth>0 && lastPic.currentSrc.startsWith("http") && !lastPic.parentElement.querySelector("source[data-nearby]")');
    }
  }
  await send("Emulation.setScriptExecutionDisabled",{value:true});
  await send("Page.navigate",{url:origin+"/furniture-anatomy/screens/"});
  await waitFor('document.readyState==="complete" && !!document.querySelector(".fa-card img")');
  await evaluate('document.querySelector(".fa-card img").scrollIntoView({behavior:"instant"})');
  await waitFor('document.querySelector(".fa-card img").currentSrc.startsWith("http") && document.querySelector(".fa-card img").naturalWidth>0');
  assert.deepEqual(errors,[]);
  console.log("Home warmup, ten languages and English, 32 image and overflow checks, no-JS gallery passed");
} finally {
  await send("Emulation.setScriptExecutionDisabled",{value:false});
  await send("Page.close"); ws.close();
}
