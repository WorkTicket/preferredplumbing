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

test("location guides distinguish confirmed geography from address-specific inquiries",()=>{
 const hub=pages.find(p=>p.route==="/locations/");
 assert.match(hub.body,/15<\/b> location guides/);
 for(const town of ["Dalton Gardens","Hayden Lake","Bayview","Sagle","Ponderay"]) assert(hub.body.includes(town));
 for(const town of ["mead","chattaroy"]){
  const guide=pages.find(p=>p.route===`/locations/${town}-wa/`);
  assert.match(guide.body,/address-specific inquiry/);
  assert.doesNotMatch(guide.body,/listed in our extended coverage area/);
 }
 const layout=readFileSync(new URL("../src/layouts/Site.astro",import.meta.url),"utf8");
 assert.doesNotMatch(layout,/streetAddress|latitude|longitude/);
 const runtime=readFileSync(new URL("../public/features/location-faq.mjs",import.meta.url),"utf8");
 assert.match(runtime,/\["chattaroy", "mead"\]\.includes\(k\)/);
});
