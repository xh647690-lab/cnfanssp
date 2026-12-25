import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
global.fetch=async()=>new Response('');
const origin='https://usfansselect.store';
const get=p=>worker.fetch(new Request(origin+p));
const sitemap=await get('/sitemap.xml');
assert.equal(sitemap.status,200);
const locs=[...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);
assert.equal(locs.length,16);assert.equal(new Set(locs).size,16);
for(const loc of locs){const r=await worker.fetch(new Request(loc),{GA4_ID:'G-TEST123'});assert.equal(r.status,200);const h=await r.text();assert.ok(h.includes('href="'+loc+'"'));assert.ok(h.includes('content="index,follow"'));assert.ok(h.includes('gtag/js?id=G-TEST123'));}
assert.ok((await (await get('/robots.txt')).text()).includes(origin+'/sitemap.xml'));
assert.equal((await get('/missing')).status,404);
console.log('Verified 16 unique canonical indexable pages, robots.txt, sitemap.xml, and independent GA4 configuration.');
