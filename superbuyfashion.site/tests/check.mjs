import assert from 'node:assert/strict';
import ui from '../src/content/ui.js';
import editorial from '../src/editorial.js';
import worker from '../dist/server/index.js';
const originalFetch=globalThis.fetch;
globalThis.fetch=async ()=>new Response('<div class="product-card"><a href="/AllProducts/6667.html"><img src="/test.jpg"><h3>Test</h3><span class="product-price">99</span></a></div>');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let n=0,fields=0;
for(const [lang,t] of Object.entries(ui.data)){
 const ed=editorial[lang];assert.equal(t.length,31);assert.equal(t[17].split('|').length,11);assert.equal(ed.faq.length,24);assert.equal(ed.articles.length,10);assert.equal(new Set(ed.articles.map(a=>a.slug)).size,10);
 if(lang!=='en'){
   // Check localized editorial fields, excluding intentionally shared identifiers.
   for(const [i,q] of ed.faq.entries())for(const [j,v] of q.entries())assert.notEqual(v,editorial.en.faq[i][j],lang+' FAQ fallback '+i+'/'+j);
   for(const [i,a] of ed.articles.entries()){const en=editorial.en.articles[i];assert.notEqual(a.title,en.title);assert.notEqual(a.intro,en.intro);for(const [j,s] of a.sections.entries())for(const [k,v] of s.entries())assert.notEqual(v,en.sections[j][k],lang+' article fallback '+i+'/'+j+'/'+k)}
   for(const i of [1,2,3,5,6,7,8,9,10,11,12,15,16,18,19,21,23,24,25,26,29,30])assert.notEqual(t[i],ui.data.en[i],lang+' UI fallback '+i);
 }
 const paths=['/','/catalog/','/categories/',...Array.from({length:4},(_,i)=>'/faq/?page='+(i+1)),...Array.from({length:2},(_,i)=>'/articles/?page='+(i+1)),...ed.articles.map(a=>'/articles/'+a.slug+'/')];
 for(const p of paths){
  const res=await worker.fetch(new Request('https://preview.test'+p,{headers:{cookie:'lang='+lang}})),raw=await res.text(),h=raw.replace(/<script[\s\S]*?<\/script>/gi,'');assert.equal(res.status,200,lang+p);assert.ok(h.includes('<html lang="'+lang+'"'));assert.ok(!/undefined|HipoBuy/i.test(h),lang+p);
  const chk=(v)=>{assert.ok(h.includes(esc(v)),lang+' '+p+' missing '+v);fields++};
  [t[1],t[2],t[3],t[18],t[19],t[30],t[15]].forEach(chk);assert.ok(h.includes('value="'+lang+'" selected'));
  if(p==='/'||p==='/catalog/'||p==='/categories/'){[t[7],t[8],t[9],...t[17].split('|')].forEach(chk)}
  if(p==='/'||p==='/catalog/'){[t[10],t[12],t[29]].forEach(chk);assert.ok(h.includes('https://www.cnfanssp.com/AllProducts/6667.html'));}
  if(p==='/'){[t[5],t[6],t[25],t[26],...ed.faq.slice(0,3).flat(),...ed.articles.slice(0,3).flatMap(a=>[a.title,a.intro])].forEach(chk);assert.equal((h.match(/class="editorial-card"/g)||[]).length,6)}
  if(p.startsWith('/faq/')){let page=Number(p.split('=')[1]);ed.faq.slice((page-1)*6,page*6).flat().forEach(chk)}
  if(p.startsWith('/articles/?')){let page=Number(p.split('=')[1]);ed.articles.slice((page-1)*5,page*5).flatMap(a=>[a.title,a.intro,t[21]]).forEach(chk)}
  const a=ed.articles.find(a=>p==='/articles/'+a.slug+'/');if(a){[a.title,a.intro,t[22],...a.sections.flat()].forEach(chk)}
  n++;
 }
}
for(const q of ['Jersey','7632511460','hoodies']){let res=await worker.fetch(new Request('https://preview.test/search?keywords='+q));assert.equal(res.status,302);assert.ok(res.headers.get('location').startsWith('https://www.cnfanssp.com/'));}
globalThis.fetch=originalFetch;
console.log(n+' localized routes, '+fields+' rendered text checks, 26 language sets, 24 FAQ and 10 articles, search redirects passed');
