import { catalog, publicKey, revision } from "./pin-catalog.js";
import { channelRelease, originalRelease, productStories, readState, reply, stateFor } from "./pin-pilot.js";

import { STUDIO } from "./pin-studio.js";
import { available, inventory, setup, workshop } from "./pin-series.js";

// Only the signed owner can add a checked diagram. All copy, destinations and
// dates are derived from the approved recipes and the server clock.
const commands = new Set(["install","inspect","connect","pause","resume","studio-setup","stage","queue"]);
const channelSQL = `CREATE TABLE IF NOT EXISTS wct_pin_channels (
  product TEXT PRIMARY KEY, revision TEXT NOT NULL, version INTEGER NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('ready','running','paused')),
  due TEXT NOT NULL, paused INTEGER
) WITHOUT ROWID`;
const dailySQL = `CREATE TABLE IF NOT EXISTS wct_pin_daily (
  day TEXT NOT NULL, story TEXT NOT NULL, action TEXT NOT NULL, total INTEGER NOT NULL,
  PRIMARY KEY (day,story,action)
) WITHOUT ROWID`;

const decode = str=>Uint8Array.from(atob(str),ch=>ch.charCodeAt(0));
export async function boundedBody(req, max) {
  if (!req.body || Number(req.headers.get("content-length") || 0)>max) throw Error("size");
  const reader=req.body.getReader(), bytes=new Uint8Array(max);
  let size=0;
  while (true) {
    const {value,done}=await reader.read();
    if (done) break;
    if (size+value.length>max) {await reader.cancel(); throw Error("size");}
    bytes.set(value,size); size+=value.length;
  }
  return bytes.slice(0,size);
}

async function authorize(req,now,key) {
  try {
    const signature=req.headers.get("X-Pilot-Signature");
    const envelope=req.headers.get("X-Studio-Envelope");
    const mime=envelope?"image/jpeg":"application/json";
    if(signature?.length!==88 || req.headers.get("content-type")!==mime || envelope?.length>880)return null;
    const body=envelope?decode(envelope):await boundedBody(req,640);
    if(body.length>640)return null;
    const publicPoint=await crypto.subtle.importKey("raw",decode(key),
      {name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
    if (!await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"}, publicPoint,decode(signature),body)) return null;
    const op=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(body));
    if ((op.action==="stage")!==!!envelope || op.scope!=="woodcuttool.com/pinterest/v1" || !Number.isSafeInteger(op.at) ||
        Math.abs(op.at-now)>120 || !commands.has(op.action)) return null;
    return op;
  } catch { return null; }
}

export function transition(state, action, now, continuous=false) {
  const due=state.due.slice();
  if (state.mode==="ready" && action==="connect") {
    productStories(state.product).forEach((s,i)=>{ if (i) due[i]=now+s.day*86400; });
  } else if (state.mode==="running" && action==="pause") {
    if (!continuous && !due.some(t=>t>now)) return null;
  } else if (state.mode==="paused" && action==="resume") {
    if (now<state.paused) return null;
    due.forEach((t,i)=>{ if(t>state.paused) due[i]+=now-state.paused; });
  } else return null;
  return {...state, mode:action==="pause" ? "paused" : "running",
    paused:action==="pause" ? now : null, due, version:state.version+1};
}

export async function control(req, db, now, key=publicKey, disabled=false) {
  const op=await authorize(req,now,key);
  if (!op) return reply(401);
  const legacy=op.revision===originalRelease;
  if (!legacy && op.revision!==revision) return reply(409);
  const supported=Object.keys(catalog.products).filter(p=>!legacy || channelRelease(p)===originalRelease);
  if (!db) return reply(503);
  if(op.studio!==undefined && (legacy || op.studio!==STUDIO))return reply(409);
  if(op.action==="studio-setup"){
    if(disabled || op.studio!==STUDIO)return reply(409);
    await setup(db);
  } else if(op.action==="stage" || op.action==="queue"){
    if(disabled || op.studio!==STUDIO || !await available(db))return reply(409);
    return workshop(db,op,now,()=>boundedBody(req,390000));
  }
  const continuous=!!op.studio && await available(db);
  if(op.action==="install") {
    // A repeat install can never reset, backdate or activate a schedule.
    await db.batch([db.prepare(channelSQL),db.prepare(dailySQL)]);
    await db.batch(supported.map(product=>{
      const due=productStories(product).map((_,i)=>i===0?now:null);
      return db.prepare(`INSERT OR IGNORE INTO wct_pin_channels
        (product,revision,version,mode,due,paused) VALUES(?,?,1,'ready',?,NULL)`)
        .bind(product,channelRelease(product),JSON.stringify(due));
    }));
  } else if (!["inspect","studio-setup"].includes(op.action)) {
    if (!supported.includes(op.product) || !Number.isSafeInteger(op.version)) return reply(400);
    const row=await stateFor(db,op.product);
    if (row.version!==op.version) return reply(409);
    const next=transition(row,op.action,now,continuous);
    if (!next) return reply(409);
    const change=db.prepare(`UPDATE wct_pin_channels SET version=?,mode=?,due=?,paused=?
      WHERE product=? AND revision=? AND version=?`).bind(next.version,next.mode,JSON.stringify(next.due),
        next.paused,next.product,row.revision,row.version);
    const ops=[];
    if(op.action==="pause" && await available(db)){
      // Keep issued notes immutable. A frozen draft must be checked again and
      // assigned a future slot after resume. There is no overdue catch-up.
      ops.push(db.prepare(`UPDATE wct_pin_series SET due=NULL WHERE product=? AND due>?
        AND EXISTS(SELECT 1 FROM wct_pin_channels WHERE product=? AND version=? AND mode='running')`)
        .bind(row.product,now,row.product,row.version));
    }
    ops.push(change);
    if((await db.batch(ops)).at(-1).meta.changes!==1)return reply(409);
  }
  const list=await db.prepare("SELECT * FROM wct_pin_channels ORDER BY product").all();
  const start=new Date((now-29*86400)*1000).toISOString().slice(0,10);
  const series=continuous?await inventory(db):[];
  const daily=await db.prepare("SELECT day,story,action,total FROM wct_pin_daily WHERE day>=? ORDER BY day,story,action LIMIT 16001").bind(start).all();
  if (!list.success || !daily.success) return reply(503);
  if (daily.results.length>16000) return reply(503);
  const channels=list.results.filter(r=>supported.includes(r.product))
    .map(r=>({...readState(r),revision:op.revision}));
  const keys=new Set(catalog.stories.filter(s=>supported.includes(s.product)).map(s=>s.key));
  for(const r of series)if(r.due && r.due<=now)keys.add(r.key);
  return reply(200,{revision:op.revision,now,start,channels,daily:daily.results.filter(d=>keys.has(d.story)),
    ...(op.studio?{studio:continuous?STUDIO:null,series,blocked:disabled}:{})});
}
