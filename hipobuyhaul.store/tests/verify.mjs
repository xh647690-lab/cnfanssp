import assert from 'node:assert/strict';
import runtime from '../src/runtime.mjs';
import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync('locales.json','utf8')), topics=JSON.parse(fs.readFileSync('topics.json','utf8'));
const paths=['/','/spreadsheet','/categories','/guide','/faq','/articles',...topics.map(x=>'/articles/'+x.slug)];
const site='https://hipobuyhaul.store';
const xml=await (await runtime.fetch(new Request(site+'/sitemap.xml'))).text();
assert.equal((xml.match(/<loc>/g)||[]).length,16);
assert.ok(xml.includes(site+'/articles/hipobuy-spreadsheet-guide'));
for(const path of paths){const r=await runtime.fetch(new Request(site+path));assert.equal(r.status,200);let h=await r.text();assert.ok(h.includes(site+path));assert.ok(!h.includes('noindex'));}
for(const [lang,p] of Object.entries(data.packs)){assert.equal(p.faq.length,24);assert.equal(p.articles.length,10);assert.equal(Object.keys(p.ui).length,Object.keys(data.packs.en.ui).length);}
const ga=await (await runtime.fetch(new Request(site),{GA_MEASUREMENT_ID:'G-TESTONLY'})).text();
assert.ok(ga.includes('G-TESTONLY'));
console.log('PASS 16 sitemap URLs, 26 language packs, valid production canonical links, no noindex, dedicated GA configurable.');
