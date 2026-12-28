import assert from 'node:assert/strict';
import app from './src/index.js';
import {languages,genericTerms} from './src/languages.js';
import {editorial} from './src/editorial-data.js';
const fixture='<div class="product-card"><a href="/AllProducts/6667.html"><img src="/uploads/test-jersey.jpg"></a><h3>Jersey-60</h3><div class="product-price">99</div></div><div class="product-card"><a href="/AllProducts/6666.html"><img src="/uploads/test-shoes.jpg"></a><h3>shoes-1</h3><div class="product-price">100</div></div><div class="product-card"><a href="/AllProducts/6665.html"><img src="/uploads/test-socks.jpg"></a><h3>Socsks-59</h3><div class="product-price">20</div></div>';
globalThis.fetch=async()=>new Response(fixture);
const slug=['superbuy-spreadsheet','first-order','qc-photos','shipping-calculator','marketplace-links','shoe-sizing','size-check','warehouse-consolidation','parcel-tracking','returns-refunds'];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const flat=x=>[...x.faq.flat(),...x.articles.flatMap(a=>[a.title,a.intro,...a.sections.flat()])];
let checks=0,contentChecks=0;
for(const [code,t] of Object.entries(languages)){
  const e=editorial[code];assert.equal(e.faq.length,24);assert.equal(e.articles.length,10);assert.equal(t.length,28);
  if(code!=='en'){const en=new Set(flat(editorial.en));assert(!flat(e).some(s=>en.has(s)),code+' English editorial duplicate')}
  const routes=['/','/products/','/categories/',...Array.from({length:4},(_,i)=>'/faq/?page='+(i+1)),...Array.from({length:2},(_,i)=>'/guides/?page='+(i+1)),...slug.map(x=>'/guides/'+x+'/')];
  for(const path of routes){const req=new Request('https://example.test'+path,{headers:{cookie:'lang='+code}}),r=await app.fetch(req),h=await r.text();
    assert.equal(r.status,200);assert(h.includes('<html lang="'+code+'"'));assert(h.includes('value="'+code+'" selected'));assert(h.includes('aria-label="'+esc(t[27])+'"'));for(const idx of [1,2,3,4,5,6,15])assert(h.includes(esc(t[idx])),code+' '+path+' '+idx);
    if(path==='/'||path==='/products/'){for(const idx of [7,8,9,10,11,12,13,26])assert(h.includes(esc(t[idx])),code+' '+idx);assert(h.includes(esc(code==='en'?'Jersey-60':t[23]+'-60')));assert(h.includes(esc(code==='en'?'shoes-1':t[16]+'-1')));assert(h.includes(esc(genericTerms[code][2]+'-59')));assert(h.includes('https://www.cnfanssp.com/AllProducts/6667.html'));assert(h.includes('itemID%3D7632511460'));for(let i=16;i<=25;i++)assert(h.includes(esc(t[i])));if(path==='/'){for(const a of e.faq.slice(-3))assert(h.includes(esc(a[0])));for(const a of e.articles.slice(-3))assert(h.includes(esc(a.title)))}}
    if(path==='/categories/')for(let i=16;i<=25;i++)assert(h.includes(esc(t[i])));
    if(path.startsWith('/faq/')){const page=Number(path.split('=')[1]);for(const pair of e.faq.slice((page-1)*6,page*6))for(const v of pair){assert(h.includes(esc(v)));contentChecks++}}
    if(path.startsWith('/guides/?')){const page=Number(path.split('=')[1]);for(const a of [...e.articles].reverse().slice((page-1)*5,page*5))assert(h.includes(esc(a.title)))}
    if(slug.some(s=>path==='/guides/'+s+'/')){const a=e.articles[slug.indexOf(path.split('/')[2])];for(const v of [a.title,a.intro,...a.sections.flat()]){assert(h.includes(esc(v)));contentChecks++}}
    checks++;
  }
 const explicit=await app.fetch(new Request('https://example.test/faq/?page=2&lang='+code,{headers:{cookie:'lang=en'}}));assert(explicit.headers.get('set-cookie').includes('lang='+code+';'));assert((await explicit.text()).includes('<html lang="'+code+'"'));
}
const x=await app.fetch(new Request('https://example.test/search?q=7632511460'));assert.equal(x.headers.get('location'),'https://www.cnfanssp.com/AllProducts/6667.html');
const y=await app.fetch(new Request('https://example.test/search?q=hoodies'));assert.equal(y.headers.get('location'),'https://www.cnfanssp.com/search.html?channelid=2&keywords=hoodies');
for(const p of ['/brand-logo.svg','/favicon.svg']){const r=await app.fetch(new Request('https://example.test'+p));assert.equal(r.headers.get('content-type'),'image/svg+xml')}
console.log(checks,'page/language checks;',contentChecks,'localized FAQ/article fields; 26 explicit-language cookies; catalog sample and source redirect verified.');
