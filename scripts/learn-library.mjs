// Inline only on the directory so articles carry none of the cover artwork or CSS.
export const libraryStyles = `
.library .cover{background:#163d36;color:#fff9ea;display:grid;grid-template-columns:1.35fr 1fr;align-items:center;margin:24px auto 0;padding:clamp(24px,4vw,60px);border-radius:18px;overflow:hidden}
.cover small,.library .index-number{font:600 12px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#f1c98d}
.cover h1{font:normal clamp(44px,5.5vw,82px)/1 Georgia,serif;letter-spacing:-.045em;margin:22px 0 16px;color:inherit}
.cover h1 em{color:#f1c98d}
.cover p{color:#dfebe3;max-width:43ch;margin:0;font-size:17px;line-height:1.55}
.cover .hero-actions{margin:24px 0 0;align-items:center;gap:22px}
.cover .button{background:#f4d29d;border:none;color:#173a32}
.cover a:last-child{color:white;font-weight:600}
.cover svg{width:100%;height:auto}
.library .shelf{padding:36px 0 8px}
.library .shelf h2,.library .template-category-heading h2{font:normal clamp(28px,3vw,40px)/1.12 Georgia,serif;letter-spacing:-.03em;margin:0 0 18px}
.library .topics{display:grid;grid-template-columns:repeat(3,1fr);gap:0 28px;counter-reset:topic}
.library .topics a{background:none;border:0;border-radius:0;font-size:16px;display:flex;gap:12px;align-items:center;border-top:1px solid #c8cec3;min-height:60px;padding:10px 0;color:#183e35;font-weight:650;line-height:1.3}
.topics a:before{counter-increment:topic;content:counter(topic,decimal-leading-zero);color:#88592e;font:13px monospace}
.topics span{margin-left:auto;font:14px monospace;color:#526459}
.library .topics a:hover{color:#895624}
.library .references{display:grid;grid-template-columns:2fr 1fr;gap:24px;margin:32px auto}
.references details,.references aside{background:#eceae0;border-radius:12px;padding:20px}
.references details+details{margin-top:12px}
.references summary{cursor:pointer;font:23px Georgia,serif}
.references p{line-height:1.65;margin:12px 0 0}
.references aside{background:#e2ebdf}
.references aside a{display:block;font-weight:bold}
.library.learn-page .grid.tools .card:before{display:none}
.library .grid.tools .card{box-shadow:none;border-radius:10px}
.library .index-number{color:#82522b}
@media(max-width:1180px){.library>.section{width:calc(100% - 32px);margin-inline:auto}}
@media(max-width:980px){.library .topics{grid-template-columns:repeat(2,1fr)}.library .references{grid-template-columns:1fr}}
@media(max-width:720px){
.library .cover{display:block;position:relative;margin-top:12px;padding:24px 20px}
.cover svg{position:absolute;width:31%;right:0;top:96px}
.cover h1{font-size:clamp(31px,9.6vw,54px);margin:18px 0}
.cover p{font-size:15px;max-width:72%}
.cover .hero-actions{display:flex;flex-direction:row;gap:16px;font-size:14px}
.cover .button{width:auto;padding:0 14px}
.library .topics{grid-template-columns:1fr}
.library .topics a{min-height:50px;font-size:15px}
.library .shelf{padding-top:26px}
}
`;

// Exploded axonometric view of a two-bay bookcase.
export function libraryCover(count, topics) {
  return `<section class="cover section">
      <div>
        <small>${count} guides &nbsp; / &nbsp; ${topics} topics</small>
        <h1>Woodworking<br><em>Field Guide</em></h1>
        <p>Plan your cuts, choose materials and solve fitting problems at the bench.</p>
        <div class="hero-actions"><a class="button" href="/tools/">Explore tools</a><a href="/apps/cutlist/">Open CutList ↗</a></div>
      </div>
      <svg viewBox="0 0 420 330" fill="none" stroke="#f4d29d" stroke-linejoin="round" aria-hidden="true">
        <defs>
          <pattern id="grain" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(17)"><path d="M0 0H9" stroke-opacity=".28"/></pattern>
          <g id="board"><path fill="#966438" d="M0 0l190 57 110-55v10L190 67 0 10Z"/><path fill="#d2a36a" d="M0 0l110-55 190 57-110 55Z"/><path fill="url(#grain)" d="M0 0l110-55 190 57-110 55Z"/><path d="M190 57v10M10 3v10m170 41v10"/></g>
          <g id="side"><path fill="#275448" d="M0 0l110-55v128L0 128Z"/><path fill="#507265" d="M0 0l10 3v128L0 128ZM0 0l110-55 10 3L10 3Z"/><path d="M10 3l110-55V76L10 131Z" fill="#20463f"/><path d="M10 64l110-55M10 70l110-55"/></g>
        </defs>
        <path stroke-dasharray="4 6" opacity=".65" d="M60 63v186M250 120v186M360 65v186M170 8v186"/>
        <use href="#board" x="60" y="242"/>
        <use href="#side" x="40" y="91"/>
        <use href="#board" x="78" y="155" transform="translate(10 18) scale(.88)"/>
        <use href="#side" x="260" y="157"/>
        <use href="#board" x="60" y="64"/>
        <path stroke="#d0e1d5" d="M24 86v128m-6-124 12-8m-12 136 12-8M60 267l190 57M55 271l10-8m180 65 10-8M276 112l110-55m-110 49v12m110-67v12"/>
      </svg>
    </section>`;
}
