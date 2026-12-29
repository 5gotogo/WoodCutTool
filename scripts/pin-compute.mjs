// Run only on the owner's machine or in CI, never in a public request.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import vm from "node:vm";
import { buildCase } from "../functions/lib/pin-studio.js";
import { calculateProject } from "../assets/cut-handoff-model.js";
import { tools } from "../assets/trade/textiles.js";
import { tools as interior } from "../assets/trade/interiors.js";
import { solve } from "../assets/trade/shared.js";

const context=vm.createContext({window:{}});
vm.runInContext(readFileSync(new URL("../assets/plywood-core.js",import.meta.url),"utf8"),context,{timeout:1000});
const pack=context.window.WCTPlywoodCore.packSheets;
const calc=(list,name,input,unit)=>solve(list.find(t=>t.slug===name),input,unit).raw;
const inches=x=>+(x/25.4).toFixed(5);

export function verifyCase(s) {
  for (const e of s.examples) {
    const {expected,...v}=e;
    if(s.product==="cutlist"){
      const r=calculateProject({version:1,scenario:"none",unit:"mm",exclusions:[],
        groups:[{id:"one",material:"Plywood",thickness:18,sheetLength:2440,sheetWidth:1220,price:0,
          kerf:e.kerf,trim:e.trim,allowRotate:false}],
        parts:[{label:"Panel",group:"one",length:e.length,width:e.width,qty:e.qty,allowRotate:false}]},pack);
      // The rectangular proof is a construction, not the packer's placement order.
      // A real packing result can use an extra sheet. Never release such a case.
      const columns=Math.floor((2440-2*e.trim+e.kerf)/(e.length+e.kerf));
      const rows=Math.floor((1220-2*e.trim+e.kerf)/(e.width+e.kerf));
      if(!r.complete || r.rejected || r.sheets!==expected ||
         r.groups[0].plan.sheets[0].placements.length!==Math.min(e.qty,columns*rows))return null;
    } else if(s.product==="yarnfit"){
      const {horizontal:h,vertical:t}=calc(tools,"knitting-gauge-calculator",{
        swatchWidth:100,swatchHeight:100,stitches:v.stitches,rows:v.rows,
        width:v.width*10,height:v.height*10,repeat:v.repeat},"mm");
      assert.deepEqual([h.low.count,h.high.count,h.best.count,t.best.count],expected,s.key);
    } else if(s.product==="tilefit"){
      const t=calc(interior,"l-shaped-tile-calculator",v,"mm");
      assert.deepEqual([t.full,t.cut,t.notched,t.narrow,t.reserve,t.boxes],expected,s.key);
      const [f]=t.groups.filter(g=>g.w===e.tileWidth&&g.h===e.tileDepth);
      assert.equal(f?.count,t.full);
      assert.equal(t.groups.length,3);
      assert.equal(t.netArea,e.width*e.depth-e.recessWidth*e.recessDepth);
      assert(t.covered<t.netArea);
    } else {
      for(const k of ["width","height","roll","gap","margin","depth","thickness","seam"]) if(k in v)v[k]*=25.4;
      if(s.product==="fabricnest"){
        const {best:b}=calc(tools,"fabric-yardage-calculator",v,"in");
        assert.deepEqual([b.capacity,b.rows,inches(b.length),b.buy],expected,s.key);
        assert.equal(b.turned,false);
      } else {
        assert.equal(s.product,"cushioncut");
        const {area,panels:[a,b,c]}=calc(tools,"box-cushion-calculator",v,"in");
        assert.deepEqual([inches(a.width),inches(a.height),inches(b.height),a.count,+(area/25.4**2).toFixed(5)],expected,s.key);
        assert.deepEqual([b.width,c.width,b.height,c.count,b.count],[a.width,a.height,c.height,2,2]);
      }
    }
  }
  return s;
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const cases=JSON.parse(readFileSync(0,"utf8"));
  assert(Array.isArray(cases)&&cases.length<=256);
  process.stdout.write(JSON.stringify(cases.map(arg=>{
    const one=buildCase(...arg);
    return one ? verifyCase(one) : null;
  })));
}
