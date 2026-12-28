import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
const site='https://superbuycollections.site';
globalThis.fetch=async()=>new Response('');
let r=await worker.fetch(new Request(site+'/sitemap.xml'));let xml=await r.text();const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(urls.length,16);assert.equal(new Set(urls).size,16);
for(const url of urls){r=await worker.fetch(new Request(url));assert.equal(r.status,200);const html=await r.text();assert.ok(html.includes('rel="canonical" href="'+url+'"'));assert.equal(r.headers.get('X-Robots-Tag'),'index, follow');}
r=await worker.fetch(new Request(site+'/robots.txt'));assert.match(await r.text(),/Allow: \/[\s\S]*sitemap\.xml/);
r=await worker.fetch(new Request(site+'/'));assert.match(await r.text(),/gtag\/js\?id=G-KW7E3CZR9P/);
r=await worker.fetch(new Request('https://preview.test/'));assert.doesNotMatch(await r.text(),/G-KW7E3CZR9P/);
console.log('16 unique canonical sitemap URLs passed; robots and GA4 injection passed');
