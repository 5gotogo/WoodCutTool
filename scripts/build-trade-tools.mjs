import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { transform } from "lightningcss";
import { SITE, ogTags, breadcrumbJsonLd } from "./seo-meta.mjs";
import { makerByRoute } from "./maker-workflows.mjs";
import { tradeTools } from "./trade-tools.mjs";
import { defaults, solve, escape as e } from "../assets/trade/shared.js";
import { resultHtml } from "../assets/trade/result.js";

const root = resolve(import.meta.dirname, "..");
const filename = "src/styles/trade.css";
const css = transform({ filename, code: readFileSync(resolve(root, filename)), minify: true }).code.toString();
const link = ([name, href]) => `<a href="${e(href)}">${e(name)}</a>`;
const suffix = { length: "mm", money: "USD", percent: "%" };

function input(field) {
  const { id, label, type, min, max, value, options, hint } = field;
  const step = type === "integer" ? 1 : type === "money" ? 0.01 : "any";
  const mode = min < 0 ? "text" : type === "integer" ? "numeric" : "decimal";
  const control = type === "select"
    ? `<select name="${id}">${options.map(([key, name]) =>
      `<option value="${key}"${key === value ? " selected" : ""}>${e(name)}</option>`).join("")}</select>`
    : `<input required type="number" name="${id}" min="${min}" max="${max}" step="${step}" inputmode="${mode}" value="${value}">`;
  return `<label><span>${e(label)}${suffix[type] ? ` <small>${suffix[type]}</small>` : ""}</span>${control}${hint ? `<em>${e(hint)}</em>` : ""}</label>`;
}

function form(tool) {
  const sections = [];
  for (const field of tool.fields) {
    if (field.group || !sections.length) sections.push({ name: field.group || "Dimensions", fields: [] });
    sections.at(-1).fields.push(field);
  }
  return `<form id="trade-form" data-family="${tool.family}" data-tool="${tool.slug}" novalidate autocomplete="off">
    <div class="tr-head"><h2>Inputs</h2><label>${tool.family === "airflow" ? "Lengths" : "Units"} <select id="trade-unit" disabled><option value="mm">mm</option><option value="in">in</option></select></label></div>
    <fieldset disabled><legend class="visually-hidden">${e(tool.name)}</legend>
    ${sections.map(group => `<fieldset><legend>${e(group.name)}</legend><div class="tr-fields">${group.fields.map(input).join("")}</div></fieldset>`).join("\n")}
    <p role="alert" tabindex="-1" class="tr-warning" id="trade-error" hidden></p>
    <div class="tr-actions"><button type="submit" class="button">${e(tool.action)}</button><button type="button" id="trade-reset">Reset example</button></div>
    </fieldset>
  </form>`;
}

function page(tool) {
  const { route, category, section, family, name, description, intro, method, example, related, sources, app } = tool;
  const canonical = SITE + route, title = name + " | WoodCutTool";
  const maker = makerByRoute.get(route);
  const trail = [["Home", "/"], ["Tools", "/tools/"], [section[0].toUpperCase() + section.slice(1), "/tools/" + section + "/"]];
  const schema = { "@context": "https://schema.org", "@type": "WebApplication", url: canonical, name, description,
    applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, inLanguage: "en",
    publisher: { "@type": "Organization", name: "WoodCutTool", url: SITE + "/" },
    citation: sources.map(([, href]) => href)
  };
  const result = solve(tool, defaults(tool));
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="modulepreload" href="/assets/trade/${family}.js">
  <link rel="modulepreload" href="/assets/trade/shared.js">
  <link rel="modulepreload" href="/assets/trade/result.js">
  <title>${e(title)}</title>
  <meta name="description" content="${e(description)}">
  <link rel="canonical" href="${canonical}">
  ${ogTags({ title, description, canonical })}
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/assets/content.css">
  <style data-trade>${css}</style>
  <script defer src="/assets/site-chrome.js"></script>
  <script type="module" src="/assets/trade/calculator.js"></script>
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<","\\u003c")}</script>
  ${breadcrumbJsonLd([...trail, [name, route]])}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a><div data-site-header></div>
  <main id="main" class="tr">
    <header class="tr-intro">
      <nav aria-label="Breadcrumb">${trail.map(link).join(" / ")} / ${e(category)}</nav>
      <h1>${e(name)}</h1><p>${e(intro)}</p>
      <a href="#method">Formula and worked example ↓</a>
    </header>
    <noscript>JavaScript is off. The example and its results are shown below. Enable JavaScript to change the inputs.</noscript>
    <div class="tr-bench">
      ${form(tool)}
      <span class="visually-hidden" role="status" id="trade-status"></span>
      <section id="trade-summary" tabindex="-1" aria-labelledby="trade-title">
        <div class="tr-head"><h2 id="trade-title">Results</h2><button id="trade-download" type="button" disabled>Download CSV</button></div>
        <div id="trade-output">${resultHtml(result)}</div>
        <a class="tr-return" href="#trade-form">Back to inputs ↑</a>
      </section>
    </div>
    <aside class="tr-next"><div><h2>Continue with ${e(app[0])}</h2><p>${e(app[2])}</p>
      <small>This browser calculator is free. The app requires a subscription.</small></div>${link(["View " + app[0] + " →", app[1]])}</aside>
    <section class="tr-method" id="method">
      <div><h2>Worked example</h2><p>${e(example)}</p>${maker?.tool === route ? link([maker.lesson + " →", maker.guide]) : ""}</div>
      <div><h2>How it works</h2>${method.map(([title, body]) => `<h3>${e(title)}</h3><p>${e(body)}</p>`).join("")}</div>
    </section>
    <footer class="tr-links">
      <div><h2>Technical references</h2>${sources.map(link).join("")}</div>
      <div><h2>Related tools and guides</h2>${related.filter(([, href]) => maker?.tool !== route || href !== maker.guide).map(link).join("")}</div>
      <p>For layout and estimating only. Check actual materials, product instructions and site conditions before ordering or cutting. These calculations cannot establish structural safety or code compliance. <a href="/disclaimer/">Read the limitations</a>.</p>
    </footer>
  </main>
  <div data-site-footer></div>
</body>
</html>
`;
}

for (const tool of tradeTools) {
  const dir = resolve(root, tool.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "index.html"), page(tool));
}
console.log(`Generated ${tradeTools.length} trade calculators with example results.`);
