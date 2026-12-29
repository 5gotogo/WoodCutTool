import { catalog } from "../lib/pin-catalog.js";
import { ORIGIN, esc } from "../lib/pin-pilot.js";
import { pageFor } from "../lib/pin-series.js";

// No cookies, cross-page ID, third-party script or collection of form data.
// Report labels are bounded at the server. Fetching HTML or images is passive.
const counter = `(() => {
  const {key,product}=document.body.dataset;
  const q=new URLSearchParams(location.search);
  if (q.get('utm_source')!=='pinterest' || q.get('utm_medium')!=='organic' ||
      q.get('utm_campaign')!==product+'_pilot' || q.get('utm_content')!==key ||
      navigator.doNotTrack==='1' || window.doNotTrack==='1' || navigator.globalPrivacyControl) return;
  const record=event=>fetch('/api/pinterest/event',{method:'POST',credentials:'omit',
    referrerPolicy:'no-referrer',redirect:'error',keepalive:true,
    headers:{'Content-Type':'text/plain;charset=UTF-8'},body:key+'|'+event}).catch(()=>{});
  let seen=false;
  function view(){
    if (!seen && document.visibilityState==='visible' && !document.prerendering) {
      seen=true; record('view');
    }
  }
  document.addEventListener('visibilitychange',view);
  document.addEventListener('prerenderingchange',view);
  view();
  document.addEventListener('click',e=>{
    const action=e.target.closest('a[data-action]')?.dataset.action;
    if (e.isTrusted && action) { view(); record(action); }
  });
})();`;

const style=`
*{box-sizing:border-box}
body{--ink:#172f3a;--accent:#a53714;--line:#ded8c9;--paper:#fffaf0;margin:0;background:var(--paper);color:var(--ink);font:17px/1.55 system-ui,-apple-system,sans-serif}
body[data-product=fabricnest]{--ink:#123C39;--accent:#AE4023;--paper:#FCF7E8;--line:#DFC6AC}
body[data-product=cushioncut]{--ink:#3B2843;--accent:#A03051;--paper:#FFF6EF;--line:#E5C9C8}
body[data-product=tilefit]{--ink:#123050;--accent:#075B9E;--paper:#F4F8FA;--line:#C7DEEA}
body[data-product=yarnfit]{--ink:#41243e;--accent:#a02a50;--paper:#fff8f5;--line:#e4d3d7}
a{color:var(--accent);text-decoration-thickness:1px;text-underline-offset:.2em}
header,main,footer{width:min(1110px,91%);margin:auto}
header,footer{display:flex;gap:10px 20px;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid var(--line)}
header a{color:inherit;text-decoration:none;font-weight:850;letter-spacing:-.04em;font-size:22px}
header span,.kicker{font:700 12px/1.5 ui-monospace,monospace;letter-spacing:.11em;text-transform:uppercase;color:var(--accent)}
main{display:grid;grid-template-columns:minmax(0,1.24fr) minmax(0,.95fr);align-items:start;gap:clamp(24px,6vw,80px);padding:48px 0}
h1,.formula,dt,dd{overflow-wrap:anywhere}dd{margin-left:0}h1{font:750 clamp(35px,4.1vw,61px)/1.05 system-ui,-apple-system,sans-serif;letter-spacing:-.05em;margin:13px 0 20px;text-wrap:balance}
body[data-product=yarnfit] h1{font-family:Georgia,serif;font-weight:600;letter-spacing:-.04em}
h2{font-size:22px;line-height:1.22;letter-spacing:-.02em;margin:28px 0 14px}
p{margin:0 0 16px}
.lead{font-size:clamp(17px,1.5vw,20px)}
dl{margin:23px 0;font-size:18px}
dl div{display:flex;justify-content:space-between;gap:10px;padding:12px 0;border-top:1px solid var(--line)}
dl div:last-child{border-bottom:1px solid var(--line)}
dd{color:var(--accent);font-weight:750;margin:0;text-align:right}
.formula{font:700 clamp(19px,2.2vw,27px)/1.3 ui-monospace,monospace;color:var(--accent);letter-spacing:-.035em}
figure{margin:0}
img{display:block;width:100%;height:auto;border-radius:13px;box-shadow:0 8px 34px #32221612}
figcaption,footer,.aside{font-size:14px;line-height:1.5}
figcaption{margin-top:14px}
.primary{display:inline-block;background:var(--ink);color:white;padding:13px 21px;border-radius:9px;text-decoration:none;font-weight:650;font-size:16px}
.primary:hover{background:var(--accent)}
aside{border-top:1px solid var(--line);margin-top:30px}
aside h2{margin-top:20px}
aside a{display:inline-block;margin-right:20px;padding:5px 0;font-weight:650}
footer{padding:20px 0 34px;border-block:1px solid var(--line) 0}
@media(max-width:770px){main{display:flex;flex-direction:column;padding:28px 0;gap:26px}header{padding:16px 0}header span{font-size:10px}figure{width:min(100%,460px);margin:auto}h1{font-size:clamp(32px,8.6vw,45px)}body{font-size:16px}.primary{width:100%;text-align:center}dl{font-size:16px}}
`;

export function notePage(s,nonce) {
  const p=catalog.products[s.product];
  const [section,tool,before,desc]={
    cutlist:["Plywood","plywood layout","Before planning a cut","Save sheet layouts and review your plywood projects in CutList."],
    yarnfit:["Knitting","knitting gauge","Before casting on","Draw stitch charts, plan yarn by color and track rows in YarnFit."],
    fabricnest:["Sewing","fabric yardage","Before buying fabric","Lay out different rectangles and set the direction of each piece in FabricNest."],
    cushioncut:["Upholstery","box cushion","Before cutting fabric","Plan foam and fabric, adjust for piping and label the pieces in CushionCut."],
    tilefit:["Tile layouts","L-shaped tile","Before ordering tiles","Compare tile patterns, group cuts and prepare a PDF layout in TileFit."]
  }[s.product];
  const [math,why,check]=s.note;
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(s.title)} | WoodCutTool</title>
<meta name="description" content="${esc(s.alt)}">
<link rel="canonical" href="${ORIGIN+s.path}">
<meta property="og:url" content="${ORIGIN+s.path}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(s.title)}">
<meta property="og:description" content="${esc(s.description)}">
<meta property="og:image" content="${ORIGIN+s.image}">
<meta property="og:image:alt" content="${esc(s.alt)}">
<meta property="og:image:width" content="1000"><meta property="og:image:height" content="1500">
<link rel="icon" href="/favicon.ico">
<style>${style}</style></head>
<body data-product="${s.product}" data-key="${s.key}">
<header><a href="/">WoodCutTool</a><span>Field notes &nbsp;/&nbsp; ${esc(section)}</span></header>
<main><article>
<div class="kicker">Ad · From the makers of ${p.name}</div>
<h1>${esc(s.title)}</h1><p class="lead">${esc(s.alt)}</p>
<dl>${s.choices.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
<a href="${p.tool}" class="primary" data-action="tool">Free ${esc(tool)} calculator&nbsp;→</a>
<h2>How the numbers work</h2>
<p class="formula">${esc(math)}</p><p>${esc(why)}</p>
<h2>${esc(before)}</h2><p>${esc(check)}</p>
<aside><h2>Take the project into ${p.name}</h2>
<p>${desc} The iOS app requires a subscription.</p>
<a data-action="app" href="${p.app}">Explore ${p.name}</a><a data-action="store" href="${p.store}">View on the App Store ↗</a></aside>
</article>
<figure><img src="${s.image}" width="1000" height="1500" alt="${esc(s.alt)}" fetchpriority="high">
<figcaption>${esc(s.caption)}. Diagram for illustration. AI-assisted copy and artwork, checked against our calculator.</figcaption></figure>
</main>
<footer><a href="/about/">About WoodCutTool</a><span>We count aggregate page views and link clicks. No tracking cookies.</span></footer>
<script nonce="${nonce}">${counter}</script></body></html>`;
}

export async function onRequest({request,env={}}) {
  const {origin,pathname}=new URL(request.url);
  if (origin!==ORIGIN) return new Response(null,{status:404});
  let s=catalog.stories.find(story=>story.path===pathname);
  if(!s) {
    try { s=await pageFor(env.CONVERSION_DB,pathname); }
    catch { return new Response(null,{status:503,headers:{"Cache-Control":"no-store"}}); }
  }
  if(!s)return new Response(null,{status:404,headers:{"Cache-Control":"no-store"}});
  if (!["GET","HEAD"].includes(request.method)) return new Response(null,{status:405,headers:{Allow:"GET, HEAD"}});
  const nonce=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(18))));
  return new Response(request.method==="HEAD"?null:notePage(s,nonce),{headers:{
    "Content-Type":"text/html; charset=utf-8", "Cache-Control":"private, no-store",
    "X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer",
    "Permissions-Policy":"camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy":`default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'`
  }});
}
