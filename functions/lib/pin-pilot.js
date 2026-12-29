import { catalog, revision } from "./pin-catalog.js";

// The two original channels keep their immutable state, timestamps and GUIDs.
// The build checks their entire original catalog against its release digest.
export const originalRelease = "39c877c9a1124696474309ad5ecd95d7ffaa6c73033d46c73b17c67f4911fc37";
export const channelRelease = p => p==="cutlist" || p==="yarnfit" ? originalRelease : revision;
export const ORIGIN = "https://woodcuttool.com";
export const feedUrl = product => ORIGIN + "/api/pinterest/" + product + ".xml";
export const productStories = product => catalog.stories.filter(story => story.product === product);
export const esc = v => String(v).replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
export const headers = {
  "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff",
  "Referrer-Policy":"no-referrer", "X-Robots-Tag":"noindex"
};
export function reply(status, data) {
  return new Response(data ? JSON.stringify(data) : null,
    {status,headers:{...headers,"Content-Type":"application/json; charset=utf-8"}});
}

export function readState(row) {
  if (!row || row.revision !== channelRelease(row.product) || !Object.hasOwn(catalog.products, row.product) ||
      !["ready","running","paused"].includes(row.mode)) throw Error("pilot-unavailable");
  const due = JSON.parse(row.due);
  if (!Array.isArray(due) || due.length !== productStories(row.product).length ||
      !Number.isSafeInteger(due[0]) || due[0] <= 0 ||
      !due.slice(1).every((d,i) => row.mode==="ready" ? d===null :
        Number.isSafeInteger(d) && d>=due[i]+86400) ||
      (row.mode==="paused" ? !Number.isSafeInteger(row.paused) : row.paused!==null)) throw Error("invalid-schedule");
  return {...row,due};
}

export async function stateFor(db, product) {
  const row=await db.prepare("SELECT * FROM wct_pin_channels WHERE product=?").bind(product).first();
  return readState(row);
}

export function issueTimes(state, now) {
  // Pauses never retract a previously exposed GUID or change its publication time.
  const at = state.paused ?? now;
  return productStories(state.product).map((item,i) => ({item, date:state.due[i]}))
    .filter(entry=>entry.date!==null && entry.date<=at);
}

export function rss(state, now, entries=issueTimes(state,now)) {
  const {product}=state, p=catalog.products[product];
  if (!entries.length) return reply(503);
  const date=t=>new Date(t*1000).toUTCString();
  const items=entries.map(({item:s,date:t})=>`    <item>
      <title>${esc(s.title)}</title>
      <link>${esc(s.url)}</link>
      <guid isPermaLink="false">${esc(ORIGIN+s.path)}</guid>
      <pubDate>${date(t)}</pubDate>
      <description>${esc(s.description)}</description>
      <enclosure url="${esc(ORIGIN+s.image)}" length="${s.bytes}" type="image/jpeg"/>
    </item>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(p.board)} | ${p.name}</title>
    <link>${esc(ORIGIN+p.tool)}</link>
    <atom:link href="${feedUrl(product)}" rel="self" type="application/rss+xml"/>
    <description>Illustrated examples from WoodCutTool for ${p.name}.</description>
    <language>en-us</language>
    <lastBuildDate>${date(entries.at(-1).date)}</lastBuildDate>
${items.join("\n")}
  </channel>
</rss>
`,{headers:{...headers, "Content-Type":"application/rss+xml; charset=utf-8",
    "Content-Security-Policy":"default-src 'none'; frame-ancestors 'none'",
    "Last-Modified":date(entries.at(-1).date)}});
}

// The new feed only points at our own pages. Check their static dependencies at
// read time. ASSETS uses the current Pages release without outbound requests.
export async function assetsReady(env, product, entries) {
  const p=catalog.products[product];
  if (!env.ASSETS?.fetch) return false;
  const paths=[p.tool,p.app,...entries.map(({item})=>item.image).filter(path=>path.startsWith("/assets/"))];
  for (const path of paths) {
    const res=await env.ASSETS.fetch(new Request(ORIGIN+path,{method:"HEAD",redirect:"manual"}));
    const mime=path.endsWith(".jpg")?"image/jpeg":"text/html";
    if(res.status!==200 || !res.headers.get("Content-Type")?.startsWith(mime)) return false;
  }
  return true;
}
