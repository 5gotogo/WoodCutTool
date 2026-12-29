import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { catalog, revision } from "../functions/lib/pin-catalog.js";
import { calculateProject } from "../assets/cut-handoff-model.js";
import { tools } from "../assets/trade/textiles.js";
import { solve } from "../assets/trade/shared.js";

const read = path => readFileSync(new URL(".." + path, import.meta.url));
const sha = data => createHash("sha256").update(data).digest("hex");
const sorted = v => Array.isArray(v) ? v.map(sorted)
  : v && typeof v==="object" ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,sorted(v[k])])) : v;
assert.equal(revision,sha(JSON.stringify(sorted(catalog))));
const {products, stories} = catalog;
assert.deepEqual(Object.keys(products),["cutlist","yarnfit"]);
assert.equal(stories.length,8);
for (const k of ["key","title","url","path","image","hash","description","alt"]) {
  assert.equal(new Set(stories.map(s=>s[k])).size,stories.length,k);
}
for (const [id,p] of Object.entries(products)) {
  assert.equal(stories.filter(i=>i.product===id).length,4);
  assert(read(p.tool+"index.html").toString().includes(p.app));
  assert(read(p.app+"index.html").toString().includes(p.store));
  for (const [file, hash] of Object.entries(p.assets)) assert.equal(sha(read("/assets/"+file)), hash, file);
}
const sandbox=vm.createContext({window:{}});
vm.runInContext(read("/assets/plywood-core.js").toString(), sandbox, {timeout:1000});
const pack=sandbox.window.WCTPlywoodCore.packSheets;
const gauge=tools.find(t=>t.slug==="knitting-gauge-calculator");
let count = 0;
for (const s of stories) {
  const image=read(s.image);
  assert.equal(sha(image),s.hash);
  assert.equal(image.length,s.bytes);
  assert.equal(image.readUInt16BE(0),0xffd8);
  const sof=image.indexOf(Buffer.from([0xff,0xc0]));
  assert(sof>0);
  assert.equal(image.readUInt16BE(sof+5),1500);
  assert.equal(image.readUInt16BE(sof+7),1000);
  assert(s.title.length<=100 && s.description.length<=500 && s.description.startsWith("#ad"));
  assert.equal(s.path,"/field-notes/"+s.product+"-"+s.key+"/");
  assert.equal(s.url,"https://woodcuttool.com"+s.path+"?utm_source=pinterest&utm_medium=organic&utm_campaign="+s.product+"_pilot&utm_content="+s.key);
  for (const e of s.examples) {
    if(s.product==="cutlist"){
      const result=calculateProject({version:1,scenario:"none",unit:"mm",exclusions:[],
        groups:[{id:"one",material:"Plywood",thickness:18,sheetLength:2440,sheetWidth:1220,price:0,
          kerf:e.kerf,trim:e.trim,allowRotate:e.rotate}],
        parts:[{label:"Panel",group:"one",length:e.length,width:e.width,qty:e.qty,allowRotate:e.rotate}]},pack);
      assert.equal(result.sheets,e.expected,s.key);
      assert.equal(result.rejected,e.expected?0:e.qty,s.key);
      assert.equal(result.complete,e.expected!==0);
    }else{
      const metric=e.unit==="cm", mm=metric?10:25.4, side=mm*(metric?10:4);
      const {horizontal:h,vertical:v}=solve(gauge,{swatchWidth:side,swatchHeight:side,stitches:e.stitches,
        rows:e.rows,width:e.width*mm,height:e.height*mm,repeat:e.repeat},metric?"mm":"in").raw;
      assert.deepEqual([h.low.count,h.high.count,h.best.count,v.best.count],e.expected,s.key);
      if (s.key==="repeat"||s.key==="row-height"){
        const pair=s.key==="repeat"?h:v;
        assert.deepEqual([pair.low,pair.high].map(p=>(p.length/mm).toFixed(2)+" in"),s.choices.map(c=>c[1]));
      }
    }
    count++;
  }
}
console.log("Pinterest pilot: checked",count,"calculations on both live calculator modules and",stories.length,"original JPEGs.");

await import("./test-pin-delivery.mjs");
