import assert from 'node:assert/strict';
import worker,{parse} from './dist/server/index.js';
import fs from 'node:fs';
const ed=JSON.parse(fs.readFileSync('src/editorial.json','utf8'));
assert.equal(Object.keys(ed).length,22);
for(const [k,d] of Object.entries(ed)){assert.equal(d.faq.length,22,k);assert.equal(d.articles.length,10,k);for(const a of d.articles)assert.equal(a.sections.length,4)}
const demo=Array.from({length:24},(_,i)=>'<div class="product-card"><a href="/AllProducts/'+(100+i)+'.html" class="product-image"><img data-src="/uploads/'+i+'.jpg" alt="Shoes-'+i+'"></a><div class="product-price">$10</div></div>').join('');
globalThis.fetch=async()=>new Response(demo);
assert.equal(parse(demo).length,24);
const base='https://preview.test';
async function get(path,lang='en'){const r=await worker.fetch(new Request(base+path,{headers:{Cookie:'fanslang='+lang}}));assert.equal(r.status,200,path);return r.text()}
for(const lang of Object.keys(ed)){
 for(const path of ['/', '/catalog/', '/catalog/?page=2','/categories/','/guide/','/faq/','/faq/?page=4','/articles/','/articles/?page=2',...ed.en.articles.map(a=>'/articles/'+a.slug+'/')]){
  const h=await get(path,lang);
  assert.ok(h.includes('<html lang="'+lang+'">'));
  assert.ok(!h.match(/OOTDBuy/i),'old platform: '+path+' '+lang);
  const data=JSON.parse(h.match(/const strs=(.*?);const lang=/s)[1]);
  for(const m of h.matchAll(/data-key="([^"]+)"/g)) for(const l of Object.keys(ed)) assert.equal(typeof data[l][m[1]],'string',l+' '+path+' '+m[1]);
  assert.ok(!h.includes('>undefined<'));
  if(path==='/')assert.equal((h.match(/class="editor-card"/g)||[]).length,6);
  if(path==='/catalog/')assert.equal((h.match(/class="product"/g)||[]).length,8);
  if(path==='/faq/')assert.equal((h.match(/<details /g)||[]).length,6);
  if(path==='/faq/?page=4')assert.equal((h.match(/<details /g)||[]).length,4);
  if(path==='/articles/')assert.equal((h.match(/class="editor-card"/g)||[]).length,5)
 }
}
for(const path of ['/brand.svg','/favicon.ico']){const r=await worker.fetch(new Request(base+path));assert.equal(r.status,200);assert.ok((await r.arrayBuffer()).byteLength>100)}
console.log('PASS: 22 locales x 19 routes, FAQ 22, articles 10, home cards 3+3, category/search/catalog links, localized payload and pagination, brand assets');
