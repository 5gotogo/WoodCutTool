import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { SITE, SITE_NAME, DEFAULT_OG_IMAGE, breadcrumbJsonLd, ogTags } from "./seo-meta.mjs";
import { squareToRoundPath } from "./ductlab-square-to-round.mjs";
import { guideActions } from "./maker-workflows.mjs";

const route = "/guides/duct-size-from-cfm/";
const canonical = SITE + route;
const headline = "How to calculate duct size from CFM and air velocity";
const title = `${headline} | ${SITE_NAME}`;
const description = "Size round and rectangular ducts for 400 CFM at 650 fpm. Compare clear openings, check velocity after rounding and see how a liner changes the result.";
const flowReference = "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1015QV4.txt";
const designReference = "https://handbook.ashrae.org/Handbooks/F25/IP/F25_Ch21/F25_Ch21_ip.aspx";
const article = {
  "@context": "https://schema.org", "@type": "Article",
  headline, description, url: canonical, mainEntityOfPage: canonical, image: DEFAULT_OG_IMAGE, inLanguage: "en",
  author: { "@type": "Organization", name: "WoodCutTool Editorial Team", url: SITE + "/about/" },
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE + "/" },
  citation: [flowReference, designReference]
};

// Compare finished openings at a fixed flow. Retain full precision until display.
const cfm = 400, target = 650;
const area = cfm * 144 / target;
const diameter = Math.sqrt(4 * area / Math.PI);
const velocity = sqIn => cfm * 144 / sqIn;
const openings = [
  ["10 in round", Math.PI * 5 ** 2],
  ["11 in round", Math.PI * 5.5 ** 2],
  ["12 × 7 in", 12 * 7],
  ["12 × 8 in", 12 * 8],
  ["15 × 6 in", 15 * 6]
];
const scale = 800;
const rows = openings.map(([label, sqIn]) => {
  const fpm = velocity(sqIn);
  return `<tr><th scope="row">${label}</th><td>${Number(sqIn.toFixed(2))}</td>
            <td>${Math.round(fpm)} fpm<span aria-hidden="true" style="--bar:${(100 * fpm / scale).toFixed(2)}%"></span></td></tr>`;
}).join("\n          ");

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="${canonical}">
  ${ogTags({ title, description, canonical, type: "article" })}
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/assets/content.css">
  <style>
    .duct-speeds{table-layout:fixed;font-variant-numeric:tabular-nums}
    .duct-speeds caption{text-align:left;padding:0 0 .6rem}
    .duct-speeds th,.duct-speeds td{padding:.75rem clamp(.25rem,1.5vw,.9rem);vertical-align:middle}
    .duct-speeds th:nth-child(2){width:26%}
    .duct-speeds th:last-child{width:38%}
    .duct-speeds tbody th{background:none}
    .duct-speeds span{display:block;position:relative;margin:.35rem 0 .15rem;height:.45rem;background:linear-gradient(to right,var(--accent) var(--bar),var(--surface-2) var(--bar))}
    .duct-speeds span::after{content:"";position:absolute;left:${100 * target / scale}%;top:-.2rem;bottom:-.2rem;border-left:2px solid var(--ink);box-shadow:-1px 0 white}
    @media(max-width:400px){.duct-speeds{font-size:.88rem}}
  </style>
  <script defer src="/assets/site-chrome.js"></script>
  <script type="application/ld+json">${JSON.stringify(article)}</script>
  ${breadcrumbJsonLd([["Home", "/"], ["Tools", "/tools/"], ["HVAC Duct Size Calculator", "/duct-size-calculator/"], [headline, route]])}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-site-header></div>
  <main id="main" class="article-shell">
    <article class="article-body">
      <p class="breadcrumb"><a href="/">Home</a> / <a href="/tools/">Tools</a> / <a href="/duct-size-calculator/">HVAC Duct Size Calculator</a> / Sizing guide</p>
      <p class="eyebrow">HVAC · Worked example</p>
      <h1>${headline}</h1>
      <p class="lead">At 400 CFM and an average air velocity of 650 fpm, the duct needs ${area.toFixed(2)} in² of clear area. That works out to a ${diameter.toFixed(2)} in inside diameter or a 12 × ${(area / 12).toFixed(2)} in opening. What changes if the shop can make a 12 × 8 in duct?</p>
      <p class="article-byline">By <a href="/about/">WoodCutTool Editorial Team</a></p>
      ${guideActions("ductlab")}

      <section>
        <h2>Start with the airflow for one section</h2>
        <p>CFM means cubic feet of air per minute. A branch that takes 400 CFM from a larger trunk needs its own calculation. Using the full trunk flow for that branch would overstate the area at the same velocity.</p>
        <p>You also need the average air speed across that section in feet per minute (fpm). We use 650 fpm as an example. Your project may call for a different speed. With only CFM, many sizes are possible.</p>
        <p>The <a href="${flowReference}">EPA ventilation flow test plan, section 3.4.4.6</a>, gives the relationship Q = V × A. Divide flow by average velocity to get the clear cross section in square feet. Each square foot contains 12 × 12 square inches.</p>
        <ol>
          <li><strong>Area.</strong> 400 ÷ 650 ≈ ${(cfm / target).toFixed(4)} ft². Multiply the unrounded value by 144 to get ${area.toFixed(2)} in².</li>
          <li><strong>Round.</strong> Take the square root of four times the area divided by π to get the inside diameter of ${diameter.toFixed(2)} in.</li>
          <li><strong>Rectangular.</strong> Divide the area by the clear width of 12 in to get a height of ${(area / 12).toFixed(2)} in.</li>
        </ol>
      </section>

      <section>
        <h2>Check velocity again after rounding</h2>
        <p>A 12 × 8 in opening has 96 in² of clear area. If 400 CFM passes through it, the average speed is <strong>400 × 144 ÷ 96 = 600 fpm</strong>. Rounding down to 7 in instead raises the speed to about ${Math.round(velocity(84))} fpm. The one-inch difference puts the two options on opposite sides of the original target.</p>
        <table class="duct-speeds">
          <caption>Five clear openings at 400 CFM. Each vertical mark shows 650 fpm.</caption>
          <thead><tr><th scope="col">Inside size</th><th scope="col">Area (in²)</th><th scope="col">Mean speed</th></tr></thead>
          <tbody>
          ${rows}
          </tbody>
        </table>
        <p>Suppose the available clear height drops to 6 in. Keeping the same area would take ${(area / 6).toFixed(2)} in of width. A 15 × 6 in opening gives 640 fpm, closer to the original target than either 12 in wide option. It also takes 3 in more width. Check the space for the full assembly separately.</p>
        <p>Try the change in the <a href="/duct-size-calculator/">free duct size calculator</a>. Switch lengths from millimeters to inches, keep 400 CFM and 650 fpm, then change the rectangular width from 12 to 15 in. The calculated height falls to ${(area / 15).toFixed(2)} in. The round diameter stays the same because the flow and target velocity stayed fixed. Enter 6 in as the available rectangular height and look for 640 fpm in the results table.</p>
      </section>

      <section>
        <h2>Does the drawing include a liner?</h2>
        <p>Imagine the metal shell measures 12 × 8 in on the inside before lining. A ½ in liner on each of the four faces leaves 11 × 7 in for air. At 400 CFM that smaller opening gives about ${Math.round(velocity(77))} fpm. If the drawing already specifies a clear opening of 12 × 8 in after lining, the original 600 fpm still applies. Subtracting the liner again would count it twice.</p>
        <p>Record the airflow, the assumed speed and the clear width and height or inside diameter together. Label shell dimensions separately so the person laying out the fitting can tell which measurements describe the air passage.</p>
      </section>

      <section>
        <h2>Separate airflow checks from fitting layout</h2>
        <p>Two shapes with equal area have the same mean speed at the same flow. Their pressure losses can differ. The <a href="${designReference}">ASHRAE Handbook chapter on duct design</a> treats equal-friction sizing and fitting losses separately. These comparisons assume the stated flow and cannot predict how much air a fan will deliver through the installed system.</p>
        <p>Once the fabrication dimensions are confirmed, use the <a href="/rectangular-duct-transition-calculator/">rectangular transition calculator</a> for four flat faces or the <a href="/round-reducer-calculator/">round reducer calculator</a> for a concentric taper. For a change in shape, the <a href="${squareToRoundPath}">offset square-to-round example</a> shows how a different set of dimensions becomes four panels.</p>
      </section>
      <p><a class="button" href="/duct-size-calculator/">Check your duct dimensions →</a></p>
    </article>
  </main>
  <div data-site-footer></div>
</body>
</html>
`;

const dir = resolve(import.meta.dirname, "..", "." + route);
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, "index.html"), html);
