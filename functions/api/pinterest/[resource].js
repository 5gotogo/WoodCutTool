import { catalog } from "../../lib/pin-catalog.js";
import { ORIGIN, assetsReady, headers, issueTimes, reply, rss, stateFor } from "../../lib/pin-pilot.js";
import { boundedBody, control } from "../../lib/pin-control.js";
import { feedItems, imageFor, released } from "../../lib/pin-series.js";

async function measure(request,db,now) {
  const h=request.headers;
  if (h.get("DNT")==="1" || h.get("Sec-GPC")==="1") return reply(204);
  if (h.get("Origin")!==ORIGIN || (h.has("Sec-Fetch-Site") && h.get("Sec-Fetch-Site")!=="same-origin") ||
      h.get("content-type")!=="text/plain;charset=UTF-8") return reply(403);
  let fields;
  try { fields=new TextDecoder("utf-8",{fatal:true}).decode(await boundedBody(request,60)).split("|"); }
  catch { return reply(400); }
  const [key,event]=fields, story=catalog.stories.find(s=>s.key===key);
  if (fields.length!==2 || !["view","tool","app","store"].includes(event)) return reply(400);
  if (!db) return reply(503);
  if(story){
    const state=await stateFor(db,story.product);
    if(state.mode==="ready" || !issueTimes(state,now).some(i=>i.item.key===key))return reply(204);
  }else if(!await released(db,key,now))return reply(400);
  const day=new Date(now*1000).toISOString().slice(0,10);
  await db.prepare(`INSERT INTO wct_pin_daily(day,story,action,total) VALUES(?,?,?,1)
    ON CONFLICT(day,story,action) DO UPDATE SET total=total+1`).bind(day,key,event).run();
  return reply(204);
}

export async function onRequest({request, env={}, params}) {
  const resource=params.resource, url=new URL(request.url);
  if (url.origin!==ORIGIN || url.pathname!=="/api/pinterest/"+resource) return reply(404);
  const db=env.CONVERSION_DB, now=Math.floor(Date.now()/1000);
  try {
    if (resource==="control" || resource==="event") {
      if(request.method!=="POST" || url.search) return reply(405);
      if(resource==="control")return await control(request,db,now,undefined,env.PINTEREST_RSS_OFF==="1");
      return await measure(request,db,now);
    }
    if(/^[a-f0-9]{64}\.jpg$/.test(resource)){
      if(!["GET","HEAD"].includes(request.method))return reply(405);
      return await imageFor(db,resource.slice(0,-4),request.method);
    }
    const product=Object.keys(catalog.products).find(id=>resource===id+".xml");
    if(!product) return reply(404);
    if(!["GET","HEAD"].includes(request.method)) return reply(405);
    if(!db || env.PINTEREST_RSS_OFF==="1") return reply(503);
    const state=await stateFor(db,product);
    const entries=await feedItems(db,state,now);
    if(!await assetsReady(env,product,entries)) return reply(503);
    const response=rss(state,now,entries);
    if (request.method==="HEAD") return new Response(null,{status:response.status,headers:response.headers});
    return response;
  } catch {
    // Never fall back to the blog or a previous, unrelated product.
    return new Response(null,{status:503,headers:{...headers,"Retry-After":"900"}});
  }
}
