// Durable, append-only workshop notes. A verified JPEG and a closed recipe
// can be staged; only a second signed request can admit them to the feed.
import { catalog } from "./pin-catalog.js";
import { buildCase, LEAD, nextSlot, REST, STUDIO, WINDOW } from "./pin-studio.js";
import { headers, issueTimes, reply, stateFor } from "./pin-pilot.js";

const schema=`CREATE TABLE IF NOT EXISTS wct_pin_series (
  key TEXT PRIMARY KEY, product TEXT NOT NULL, lesson INTEGER NOT NULL, scene INTEGER NOT NULL,
  variant INTEGER NOT NULL, created INTEGER NOT NULL, due INTEGER UNIQUE,
  hash TEXT NOT NULL UNIQUE, bytes INTEGER NOT NULL, drawing TEXT NOT NULL UNIQUE,
  proof TEXT NOT NULL UNIQUE, facts TEXT NOT NULL UNIQUE, paper TEXT NOT NULL, jpeg TEXT NOT NULL,
  UNIQUE(product,lesson,scene)
)`;
const meta="key,product,lesson,scene,variant,created,due,hash,bytes,drawing,proof";
const result=async q=>{
  const r=await q.all();
  if(!r.success)throw Error("series read");
  return r.results;
};
const digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),
  v=>v.toString(16).padStart(2,"0")).join("");
const textHash=text=>digest(new TextEncoder().encode(text));
const binary=base=>{
  if(typeof Uint8Array.fromBase64==="function")return Uint8Array.fromBase64(base);
  const raw=atob(base), data=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
  return data;
};

export async function available(db) {
  return !!await db.prepare("SELECT 1 AS active FROM sqlite_master WHERE type='table' AND name='wct_pin_series'").first();
}
export async function setup(db) {
  await db.prepare(schema).run();
  await db.batch([
    "CREATE INDEX IF NOT EXISTS wct_pin_series_feed ON wct_pin_series(product,due DESC)",
    "CREATE UNIQUE INDEX IF NOT EXISTS wct_pin_series_draft ON wct_pin_series(product) WHERE due IS NULL"
  ].map(sql=>db.prepare(sql)));
}
export async function inventory(db) {
  return result(db.prepare("SELECT "+meta+" FROM wct_pin_series ORDER BY created,key"));
}
export const photoURL=hash=>"/api/pinterest/"+hash+".jpg";
export function paperFrom(row) {
  return {...JSON.parse(row.paper),image:photoURL(row.hash),hash:row.hash,bytes:row.bytes};
}
export async function pageFor(db,pathname) {
  if(!db || !/^\/field-notes\/[a-z]+-ws-[0-4]-[a-z0-9-]+\/$/.test(pathname))return null;
  const key=pathname.slice(pathname.indexOf("ws-"),-1);
  const row=await db.prepare("SELECT paper,hash,bytes FROM wct_pin_series WHERE key=?").bind(key).first();
  const story=row&&paperFrom(row);
  return story?.path===pathname ? story : null;
}
export async function imageFor(db,hash,method) {
  if(!db)return reply(503);
  const head=method==="HEAD";
  const q="SELECT "+(head?"bytes":"bytes,jpeg")+" FROM wct_pin_series WHERE hash=?";
  const row=await db.prepare(q).bind(hash).first();
  if(!row)return reply(404);
  const bytes=head?null:binary(row.jpeg);
  if(!head && (bytes.length!==row.bytes || await digest(bytes)!==hash))return reply(503);
  return new Response(bytes,{headers:{...headers,"Content-Type":"image/jpeg",
    "Content-Length":String(row.bytes),"Cache-Control":"public, max-age=2592000, immutable",
    "Content-Security-Policy":"default-src 'none'; sandbox"}});
}
export async function feedItems(db,state,now) {
  const base=issueTimes(state,now);
  if(state.mode==="ready" || !await available(db))return base;
  const rows=await result(db.prepare(`SELECT paper,hash,bytes,due,length(jpeg) AS size FROM wct_pin_series
    WHERE product=? AND due<=? ORDER BY due DESC LIMIT ?`).bind(state.product,state.paused??now,WINDOW));
  const extra=rows.reverse().map(row=>{
    if(row.size!==4*Math.ceil(row.bytes/3))throw Error("missing art");
    const item=paperFrom(row);
    if(item.product!==state.product)throw Error("wrong board");
    return {item,date:row.due};
  });
  return [...base,...extra].sort((a,b)=>a.date-b.date).slice(-WINDOW);
}
export async function released(db,key,now) {
  if(!/^ws-[0-4]-[a-z0-9-]+$/.test(key))return false;
  const row=await db.prepare(`SELECT 1 AS ok FROM wct_pin_series s JOIN wct_pin_channels c ON c.product=s.product
    WHERE s.key=? AND c.mode<>'ready' AND s.due<=COALESCE(c.paused,?)`).bind(key,now).first();
  return !!row;
}

// Header-only digest checks are insufficient. Validate the baseline JPEG structure and
// hash of the complete signed upload before putting immutable bytes at a public address.
function jpegOK(data) {
  const size=data.length;
  if(size<12000 || size>390000 || data[0]!==255 || data[1]!==216 || data[size-2]!==255 || data[size-1]!==217)return false;
  let pos=2,found=false;
  while(pos+10<size && pos<16384) {
    if(data[pos++]!==255)return false;
    const marker=data[pos++],length=data[pos]*256+data[pos+1];
    if(length<2 || pos+length>=size)return false;
    if(marker===0xc0) {
      if(found || length!==17 || data[pos+2]!==8 || data[pos+3]*256+data[pos+4]!==1500 ||
        data[pos+5]*256+data[pos+6]!==1000 || data[pos+7]!==3)return false;
      found=true;
    } else if(marker===0xda)return found;
    else if(![0xe0,0xdb,0xc4].includes(marker))return false; // no EXIF, comments or extra metadata
    pos+=length;
  }
  return false;
}

const checkMode=`EXISTS (SELECT 1 FROM wct_pin_channels WHERE product=? AND version=? AND mode='running')`;
const fresh=`NOT EXISTS (SELECT 1 FROM wct_pin_series WHERE product=? AND due IS NOT NULL
   AND (due>? OR ((lesson=? OR scene=?) AND due>?)))`;
export async function workshop(db,op,now,body) {
  const {product,version,scene,lesson,variant,hash,proof,drawing}=op;
  if(op.studio!==STUDIO || !Object.hasOwn(catalog.products,product) || !Number.isSafeInteger(version))return reply(400);
  const state=await stateFor(db,product);
  if(state.mode!=="running" || version!==state.version)return reply(409);
  const due=nextSlot(product,now,Math.max(...state.due));
  if(due>now+LEAD || due!==op.due)return reply(409);
  const item=buildCase(product,scene,lesson,variant);
  if(!item || !/^[0-9a-f]{64}$/.test(hash) || !/^[0-9a-f]{64}$/.test(drawing) ||
     catalog.stories.some(s=>s.hash===hash || s.title===item.title || s.key===item.key || s.alt===item.alt))return reply(400);
  const paper=JSON.stringify(item);
  if(proof!==await textHash(paper))return reply(409);
  const guard=[product,version,product,now,lesson,scene,due-REST];
  if(op.action==="stage") {
    const image=await body();
    if(image.length!==op.bytes || !jpegOK(image) || await digest(image)!==hash)return reply(422);
    const facts=await textHash(product+JSON.stringify(item.examples));
    const jpeg=typeof image.toBase64==="function" ? image.toBase64() : encode(image);
    const q=`INSERT OR IGNORE INTO wct_pin_series
      (key,product,lesson,scene,variant,created,hash,bytes,drawing,proof,facts,paper,jpeg)
      SELECT ?,?,?,?,?,?,?,?,?,?,?,?,? WHERE ${checkMode} AND ${fresh}`;
    await db.prepare(q).bind(item.key,product,lesson,scene,variant,now,hash,image.length,drawing,proof,facts,paper,jpeg,...guard).run();
    const row=await db.prepare(`SELECT key,proof,hash,due FROM wct_pin_series WHERE product=? AND due IS NULL`).bind(product).first();
    if(!row || row.key!==item.key || row.proof!==proof || row.hash!==hash)return reply(409);
    return reply(200,{staged:item.key,hash,proof});
  }
  if(op.action!=="queue")return reply(400);
  // Compare and set in a single D1 statement. A retry after a lost response
  // may observe this exact row but can never assign a second release date.
  const q=`UPDATE wct_pin_series SET due=? WHERE key=? AND hash=? AND proof=? AND drawing=?
    AND due IS NULL AND ${checkMode} AND ${fresh}`;
  await db.prepare(q).bind(due,item.key,hash,proof,drawing,...guard).run();
  const active=await db.prepare("SELECT due,hash,proof FROM wct_pin_series WHERE key=?").bind(item.key).first();
  if(active?.due!==due || active.hash!==hash || active.proof!==proof)return reply(409);
  return reply(200,{queued:item.key,hash,proof,due});
}
function encode(bytes) {
  const pieces=[];
  for(let i=0;i<bytes.length;i+=8192)pieces.push(String.fromCharCode(...bytes.subarray(i,i+8192)));
  return btoa(pieces.join(""));
}
