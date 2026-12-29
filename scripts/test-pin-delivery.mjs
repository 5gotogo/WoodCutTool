import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { catalog, revision } from "../functions/lib/pin-catalog.js";
import { control,transition } from "../functions/lib/pin-control.js";
import { originalRelease,ORIGIN,issueTimes,productStories,rss } from "../functions/lib/pin-pilot.js";
import { onRequest as api } from "../functions/api/pinterest/[resource].js";
import { onRequest as page } from "../functions/field-notes/[note].js";

const sqlite=new DatabaseSync(":memory:");
function statement(sql,args=[]) {
  const stmt=sqlite.prepare(sql);
  return { bind:(...values)=>statement(sql,values),
    first:()=>stmt.get(...args),run:()=>({success:true,meta:stmt.run(...args)}),
    all:()=>({success:true,results:stmt.all(...args)}) };
}
const db={prepare:statement,batch:async list=>list.map(s=>s.run())};
const env={CONVERSION_DB:db,ASSETS:{fetch:async r=>new Response(null,{headers:{
  "Content-Type":r.url.endsWith(".jpg")?"image/jpeg":"text/html"}})}};
const call=(resource, init={}, settings=env,host=ORIGIN)=>api({env:settings,params:{resource},
  request:new Request(host+"/api/pinterest/"+resource,init)});
const pair=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]);
const b64=bytes=>Buffer.from(bytes).toString("base64");
const key=b64(await crypto.subtle.exportKey("raw",pair.publicKey));
const start=Math.floor(Date.now()/1000)-60, day=86400;
async function signed(action,product="",version=0,now=start,mutate=x=>x, at=now, edition=revision) {
  const body=JSON.stringify({action,product,version,at,revision:edition,scope:"woodcuttool.com/pinterest/v1"});
  const signature=b64(await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},pair.privateKey,new TextEncoder().encode(body)));
  return control(new Request(ORIGIN+"/api/pinterest/control",{method:"POST",body:mutate(body),
    headers:{"Content-Type":"application/json","X-Pilot-Signature":signature}}), db,now,key);
}
assert.equal((await call("cutlist.xml")).status,503);
assert.equal((await call("control",{method:"POST"})).status,401);
assert.equal((await signed("install","",0,start,body=>body+" ")).status,401);
assert.equal((await signed("install","",0,start,undefined,start-121)).status,401);
// Simulate a rolling deployment. Newly added channels cannot rewrite or readjust an existing one.
const old=(action,product="",version=0)=>signed(action,product,version,start,undefined,start,originalRelease);
assert.equal((await old("install")).status,200);
assert.equal((await old("connect","fabricnest",1)).status,400);
assert.equal((await call("fabricnest.xml")).status,503);
assert.equal((await old("connect","cutlist",1)).status,200);
const originalXML=await (await call("cutlist.xml")).text();
const originalRows=(await old("inspect").then(r=>r.json())).channels;
assert.equal(originalRows.length,2);
assert.equal((await signed("install")).status,200);
assert.equal((await call("fabricnest.xml")).status,200);
assert.equal((await (await call("cutlist.xml")).text()),originalXML);
assert.deepEqual((await old("inspect").then(r=>r.json())).channels,originalRows);
assert.equal((await signed("connect","unknown",1)).status,400);
assert.equal((await call("other.xml")).status,404);
assert.equal((await call("cutlist.xml",{},env,"https://preview.invalid")).status,404);
assert.equal((await call("cutlist.xml",{method:"POST"})).status,405);
assert.equal((await call("cutlist.xml",{},{...env,PINTEREST_RSS_OFF:"1"})).status,503);
assert.equal((await call("cutlist.xml",{},{...env,ASSETS:{fetch:async()=>new Response(null,{status:404})}})).status,503);
assert.equal((await call("cutlist.xml",{},{...env,ASSETS:{fetch:async()=>{throw Error("offline")}}})).status,503);
const event=(body,extra={})=>call("event",{method:"POST",body,
  headers:{Origin:ORIGIN,"Content-Type":"text/plain;charset=UTF-8",...extra}});
const report=async()=> (await signed("inspect")).json();
assert.equal((await event("repeat|view")).status,204);
assert.deepEqual((await report()).daily,[]);
for(const product of Object.keys(catalog.products)){
  const path=product+".xml";
  const first=await call(path);
  assert.equal(first.status,200);
  assert.equal(first.headers.get("Content-Type"),"application/rss+xml; charset=utf-8");
  const xml=await first.text();
  assert.equal((xml.match(/<item>/g)||[]).length,1);
  assert.equal((xml.match(/<enclosure /g)||[]).length,1);
  assert.equal((xml.match(/<guid /g)||[]).length,1);
  assert(xml.includes("&amp;utm_campaign="+product+"_pilot"));
  assert.equal(await (await call(path,{method:"HEAD"})).text(),"");
  if(product!=="cutlist")assert.equal((await signed("connect",product,1)).status,200);
  assert.equal((await signed("connect",product,1)).status,409);
  assert.equal((await signed("install")).status,200);
  const channel=(await report()).channels.find(c=>c.product===product);
  assert.equal(channel.mode,"running");
  assert.equal(await (await call(path)).text(),xml);
  const items=productStories(product);
  assert.equal(issueTimes(channel,start+20*day).length,4);
  assert.equal(issueTimes(channel,channel.due[1]-1).length,1);
  assert.equal(issueTimes(channel,channel.due[1]).length,2);
  const pause=channel.due[1]+300;
  assert.equal((await signed("pause",product,2,pause)).status,200);
  const frozen=(await report()).channels.find(c=>c.product===product);
  assert.equal(issueTimes(frozen,pause+100*day).length,2);
  assert.equal((await signed("resume",product,3,pause+20*day)).status,200);
  const resumed=(await report()).channels.find(c=>c.product===product);
  assert.deepEqual(resumed.due,channel.due.map(t=>t<=pause?t:t+20*day));
  assert.equal(issueTimes(resumed,pause+20*day).length,2);
  assert.equal(transition(resumed,"pause",start+90*day),null);
  const full=await rss(resumed,start+90*day).text();
  assert.equal((full.match(/<enclosure /g)||[]).length,4);
  for(const s of items){
    assert(full.includes(s.image));
    const res=await page({request:new Request(s.url)});
    assert.equal(res.status,200);
    const html=await res.text();
    assert.equal((html.match(/<img /g)||[]).length,1);
    for (const link of [s.image, ...["tool","app","store"].map(k=>catalog.products[product][k])]) assert(html.includes(link));
    assert(html.includes("Take the project into "+catalog.products[product].name));
    if(product!=="yarnfit")assert(!html.includes("knitting gauge calculator"));
    assert(html.includes('rel="canonical" href="'+ORIGIN+s.path+'"'));
    assert(html.includes('name="description"'));
    assert(html.includes('e.isTrusted') && html.includes('globalPrivacyControl'));
    const nonce=html.match(/<script nonce="([^"]+)"/)[1];
    assert(res.headers.get("Content-Security-Policy").includes("'nonce-"+nonce+"'"));
  }
}
assert.equal((await event("unknown|view")).status,400);
assert.equal((await event("kerf|view|private")).status,400);
assert.equal((await event("kerf|view",{Origin:"https://other.test"})).status,403);
assert.equal((await event("kerf|view",{DNT:"1"})).status,204);
assert.equal((await event("kerf|view",{"Sec-GPC":"1"})).status,204);
assert.equal((await event("shelves|view")).status,204);
assert.equal((await report()).daily.length,0);
for(const k of ["kerf|view","kerf|view","repeat|store","repeat|tool"]) assert.equal((await event(k)).status,204);
assert.deepEqual((await report()).daily.map(r=>[r.story,r.action,r.total]),[["kerf","view",2],["repeat","store",1],["repeat","tool",1]]);
assert.equal((await page({request:new Request(ORIGIN+"/field-notes/unlisted/")})).status,404);
for(const key of ["roll-turn","box-cover","corner-grid"])assert.equal((await event(key+"|view")).status,204);
assert.equal((await report()).daily.length,6);
assert.equal((await old("inspect").then(r=>r.json())).daily.length,3);
assert.equal((await old("inspect").then(r=>r.json())).channels.length,2);
assert.equal((await signed("install")).status,200);
assert.equal((await report()).channels.length,5);
sqlite.close();
console.log("RSS schedules, site-only authentication, pause/resume, duplicate actions, fail-closed delivery and bounded metrics passed.");
