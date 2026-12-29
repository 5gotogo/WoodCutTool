import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { catalog, revision } from "../functions/lib/pin-catalog.js";
import { control } from "../functions/lib/pin-control.js";
import { ORIGIN } from "../functions/lib/pin-pilot.js";
import { onRequest as api } from "../functions/api/pinterest/[resource].js";
import { onRequest as page } from "../functions/field-notes/[note].js";
import { DAY, STUDIO, ROTATION, START, STEP, SCENES, LESSONS, VARIATIONS, buildCase, nextSlot } from "../functions/lib/pin-studio.js";
import { verifyCase } from "./pin-compute.mjs";

const digest=bytes=>createHash("sha256").update(bytes).digest("hex");
const bodies=new Set(), subjects=new Set(), available={};
let checked=0, rejected=0;
for(const [index,product] of ROTATION.entries()){
  const seen=new Set();
  available[product]=[];
  for(let i=0;i<SCENES;i++)for(let j=0;j<LESSONS;j++)for(let v=0;v<VARIATIONS;v++){
    const s=buildCase(product,i,j,v);
    if(!s)continue;
    const checkedStory=verifyCase(s);
    if(!checkedStory){assert.equal(product,"cutlist");rejected++;continue;}
    checked++;
    assert(!/NaN|undefined|Infinity|https?:|<|>/.test([s.alt,s.title,s.description,...s.note].join(" ")));
    assert(s.title.length<=100 && s.description.length<=500 && s.description.startsWith("#ad · We make "+catalog.products[product].name+"."));
    assert(s.description.includes("requires a subscription")&&s.description.includes("AI-assisted"));
    assert.match(s.key,/^ws-[0-4]-[a-z-]{3,43}$/);
    assert(s.key.length<50);
    const identity=[i,j].join("-");
    if(seen.has(identity))continue;
    assert(!bodies.has(s.key) && !subjects.has(s.title));
    seen.add(identity);bodies.add(s.key);subjects.add(s.title);
    available[product].push(s);
  }
  assert(seen.size>120);
  assert.equal(nextSlot(product,START-20*DAY,START-STEP),START+index*STEP);
  assert.equal(buildCase(product,SCENES,0,0),null);
}
assert.equal(buildCase("__proto__",0,0,0),null);
assert.equal(buildCase("cutlist",0,-1,0),null);
assert.equal(buildCase("cutlist",0,0,"1"),null);
console.log("Workshop:",checked,"calculator matches,",rejected,"non-matching layouts excluded,",subjects.size,"unique project questions.");

const sqlite=new DatabaseSync(":memory:");
function statement(sql,args=[]) {
  const stmt=sqlite.prepare(sql);
  return { bind:(...values)=>statement(sql,values),first:()=>stmt.get(...args),
    run:()=>({success:true,meta:stmt.run(...args)}),all:()=>({success:true,results:stmt.all(...args)}) };
}
const db={prepare:statement,batch:async list=>{
  sqlite.exec("BEGIN");
  try { const r=list.map(s=>s.run());sqlite.exec("COMMIT");return r; }
  catch(e){sqlite.exec("ROLLBACK");throw e;}
}};
const env={CONVERSION_DB:db,ASSETS:{fetch:async r=>new Response(null,{headers:{
  "Content-Type":r.url.endsWith(".jpg")?"image/jpeg":"text/html"}})}};
const call=(resource, init={})=>api({env,params:{resource},request:new Request(ORIGIN+"/api/pinterest/"+resource,init)});
const keys=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]);
const b64=b=>Buffer.from(b).toString("base64");
const publicKey=b64(await crypto.subtle.exportKey("raw",keys.publicKey));
const realClock=Date.now;
let now=START-21*DAY;
Date.now=()=>now*1000;
const signed=async(action,product="",version=0,fields={},image=null,disabled=false)=>{
  const bytes=Buffer.from(JSON.stringify({scope:"woodcuttool.com/pinterest/v1",revision,action,product,
    version,studio:STUDIO,at:now,...fields}));
  assert(bytes.length<=640);
  const signature=await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},keys.privateKey,bytes);
  const headers={"Content-Type":image?"image/jpeg":"application/json","X-Pilot-Signature":b64(signature)};
  if(image)headers["X-Studio-Envelope"]=b64(bytes);
  return control(new Request(ORIGIN+"/api/pinterest/control",{method:"POST",headers,body:image||bytes}),db,now,publicKey,disabled);
};
const ok=async promise=>{const r=await promise;assert.equal(r.status,200);return r.json();};
const feed=async product=>{const r=await call(product+".xml");assert.equal(r.status,200);return r.text();};
const event=key=>call("event",{method:"POST",body:key+"|view",headers:{Origin:ORIGIN,"Content-Type":"text/plain;charset=UTF-8"}});
const sample=(s,due,id)=>{
  // Test-only marker fixture to exercise the byte transport. AppOps additionally
  // decodes every real 1000x1500 JPEG and compares diagram fingerprints.
  const img=Buffer.alloc(16000,id);
  Buffer.from("ffd8ffc000110805dc03e803012200021101031101ffda000c","hex").copy(img);
  img.set([255,217],img.length-2);
  return {img, meta:{scene:s.scene,lesson:s.lesson,variant:s.variant,hash:digest(img),proof:digest(JSON.stringify(s)),
    bytes:img.length,drawing:digest("chart"+id),due}};
};
try{
  await ok(signed("install"));
  for(const p of ROTATION)await ok(signed("connect",p,1));
  const before=await ok(signed("inspect"));
  const original=await Promise.all(ROTATION.map(feed));
  assert.equal(before.studio,null);
  assert.equal((await signed("studio-setup","",0,{},null,true)).status,409);
  const after=await ok(signed("studio-setup"));
  assert.deepEqual(after.channels,before.channels);
  assert.deepEqual(await Promise.all(ROTATION.map(feed)),original);
  const later=START+120*DAY;
  assert(nextSlot("cutlist",later,START)>=later+DAY);
  for(const [n,p] of ROTATION.entries()){
    const s=available[p][0],due=START+n*STEP;
    const {img,meta}=sample(s,due,n+1);
    const stage=(m=meta,photo=img)=>signed("stage",p,2,m,photo);
    const queue=()=>signed("queue",p,2,meta);
    assert.equal((await queue()).status,409);
    assert.equal((await stage({...meta,due:due-1})).status,409);
    assert.equal((await stage({...meta,scene:600})).status,400);
    assert.equal((await stage({...meta,proof:digest("misleading")})).status,409);
    assert.equal((await stage(meta,Buffer.alloc(img.length))).status,422);
    assert.equal((await stage({...meta,hash:catalog.stories[0].hash})).status,400);
    assert.equal((await signed("stage",p,2,meta,img,true)).status,409);
    await ok(stage());await ok(stage());
    assert.equal(await feed(p),original[n]);
    const photo=await call(meta.hash+".jpg");
    assert.equal(photo.status,200);
    assert.equal(digest(Buffer.from(await photo.arrayBuffer())),meta.hash);
    const html=await (await page({env,request:new Request(s.url)})).text();
    assert.equal((html.match(/<img /g)||[]).length,1);
    for(const part of [meta.hash,s.title,catalog.products[p].store])assert(html.includes(part),part);
    assert.equal((await event(s.key)).status,400);
    await ok(queue());await ok(queue());
    assert.equal(await feed(p),original[n]);
    const second=sample(available[p].at(-1),due,n+51);
    assert.equal((await stage(second.meta,second.img)).status,409);
  }
  const ready=await ok(signed("studio-setup"));
  assert.deepEqual(ready.channels,before.channels);
  assert.equal(ready.series.length,5);
  assert.equal(ready.daily.length,0);
  assert.equal((await signed("inspect","",0,{studio:"unknown"})).status,409);
  now=START-1;
  assert.equal((await feed("cutlist")).includes("ws-0-"),false);
  now=START;
  const xml=await feed("cutlist"), s=available.cutlist[0];
  assert(xml.includes(s.key));
  assert.equal((xml.match(/<item>/g)||[]).length,5);
  assert.equal((await event(s.key)).status,204);
  assert.equal((await ok(signed("inspect"))).daily[0].story,s.key);
  const paused=await ok(signed("pause","yarnfit",2));
  assert.equal(paused.series.find(r=>r.product==="yarnfit").due,null);
  assert.equal((await signed("pause","yarnfit",2)).status,409);
  await ok(signed("pause","cutlist",2));
  now+=50*DAY;
  assert.equal(await feed("cutlist"),xml);
  assert(!(await feed("yarnfit")).includes("ws-1-"));
  await ok(signed("resume","yarnfit",3));
  assert(!(await feed("yarnfit")).includes("ws-1-"));
  const delayed=sample(available.yarnfit[0],nextSlot("yarnfit",now,START),2);
  await ok(signed("queue","yarnfit",4,delayed.meta));
  assert(delayed.meta.due>=now+DAY);
  await ok(signed("resume","cutlist",3));
  const duplicate=sample(s,nextSlot("cutlist",now,START),1);
  assert.equal((await signed("stage","cutlist",4,duplicate.meta,duplicate.img)).status,409);
  const reused=sample(available.cutlist.find(t=>t.lesson===s.lesson&&t.scene!==s.scene),duplicate.meta.due,24);
  assert.equal((await signed("stage","cutlist",4,reused.meta,reused.img)).status,409);
  assert.equal((await ok(signed("inspect"))).series.length,5);
  // Simulate over a year of approved slots, including rolling XML retirement.
  let index=0;
  for(let k=0;k<26;k++){
    const due=nextSlot("cutlist",now,START);
    const item=available.cutlist.find(t=>t.scene===(k+1)%14 && t.lesson===(k+1)%10);
    const draft=sample(item,due,100+k);
    await ok(signed("stage","cutlist",4,draft.meta,draft.img));
    await ok(signed("queue","cutlist",4,draft.meta));
    assert(!(await feed("cutlist")).includes(item.key));
    now=due;
    const active=await feed("cutlist");
    assert(active.includes(item.key));
    const ids=[...active.matchAll(/<guid isPermaLink="false">(.+?)<\/guid>/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size);assert(ids.length<=20);
    index++;
  }
  assert(!(await feed("cutlist")).includes(s.key));
  assert.equal((await page({env,request:new Request(s.url)})).status,200);
  assert.equal((await event(s.key)).status,204);
  assert.equal((await ok(signed("inspect"))).series.length,5+index);
  console.log("Workshop staging, immutable URLs, timing, cross-year rotation, no catch-up and history checks passed.");
}finally{Date.now=realClock;sqlite.close();}
