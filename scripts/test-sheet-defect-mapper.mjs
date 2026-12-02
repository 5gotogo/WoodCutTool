import assert from 'node:assert/strict';
import { cleanRectangle, example, mapSheet, validate } from '../assets/sheet-defect-core.js';

const base = {width:8,height:7,partWidth:3,partHeight:2,trim:0,margin:0,rotate:false,zones:[]};
assert.equal(validate({...base,zones:[{x:8,y:0,w:1,h:1}]}).length > 0,true);
assert.throws(()=>mapSheet({...base,trim:4}));
assert.throws(()=>mapSheet({...base,partWidth:0}));
assert.ok(mapSheet(example).fits.length);
assert.equal(mapSheet({...base,zones:[{x:0,y:0,w:8,h:7}]}).fits.length,0);
assert.equal(mapSheet({...base,partWidth:7,partHeight:8,rotate:true}).fits.length,1);
assert.equal(mapSheet({...base,partWidth:8,partHeight:7}).fits.length,1);
let seed = 349;
function random(n) { seed = (Math.imul(1664525,seed)+1013904223)>>>0; return seed % n; }
for (let i=0;i<800;i++) {
  const zones = Array.from({length:random(5)},()=>{
    const x=random(8),y=random(7);
    return {x,y,w:1+random(8-x),h:1+random(7-y)};
  });
  const m={...base,zones,trim:random(2),margin:random(3),partWidth:1+random(8),partHeight:1+random(7),rotate:!!random(2)};
  // Independent occupancy grid includes every padded defect and the entire edge band.
  function free(x,y) {
    return x>=m.trim && y>=m.trim && x<m.width-m.trim && y<m.height-m.trim &&
      !zones.some(z=>x>=z.x-m.margin && y>=z.y-m.margin && x<z.x+z.w+m.margin && y<z.y+z.h+m.margin);
  }
  function clear({x,y,w,h}) {
    for(let a=x;a<x+w;a++) for(let b=y;b<y+h;b++) if(!free(a,b)) return false;
    return true;
  }
  let exists=false;
  for(let x=0;x<m.width;x++) for(let y=0;y<m.height;y++) {
    if(clear({x,y,w:m.partWidth,h:m.partHeight}) || (m.rotate && clear({x,y,w:m.partHeight,h:m.partWidth}))) exists=true;
  }
  const {fits,bed,blocked}=mapSheet(m);
  assert.equal(Boolean(fits.length),exists);
  for (const f of fits) {
    const r=cleanRectangle(f,bed,blocked);
    assert.ok(clear(r) && r.x<=f.x && r.y<=f.y && r.x+r.w>=f.x+f.w && r.y+r.h>=f.y+f.h);
  }
}
console.log('Sheet defect geometry passed 800 grid comparisons and boundary fixtures.');
