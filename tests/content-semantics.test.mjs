import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const pages=JSON.parse(readFileSync(new URL("../src/data/pages.json",import.meta.url),"utf8"));
const home=pages.find(p=>p.route==="/"),faq=pages.find(p=>p.route==="/faqs/");
test("decorative arrows use accessible vectors instead of unsupported glyphs",()=>{
 for(const p of pages)assert(!/[→↗↘♪]/u.test(p.body),p.route+" has unsupported decorative glyph");
 assert.match(home.body,/<a class="pref-static-link" href="https:\/\/maps\.app\.goo\.gl\/ne3NdeDCnQqC3Zni7"/);
 assert.match(home.body,/north-idaho-service-map\.svg[^>]*width="600" height="600"/);
 assert.doesNotMatch(home.body,/pref-map-pin|pref-map-wrap|map-detail-link/);
 assert.match(home.body,/Google review excerpt/);

});
test("FAQ service calls to action are genuine existing internal links",()=>{
 const routes=new Set(pages.map(p=>p.route));
 const links=[...faq.body.matchAll(/class="faq-answer-link" href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(links,["/services/heated-driveways/","/services/drain-cleaning/","/services/leak-detection/","/services/tankless-water-heaters/"]);
 for(const link of links)assert(routes.has(link));
});
