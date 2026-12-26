import fs from 'node:fs';
import assert from 'node:assert/strict';
import {guides} from '../editorial.js';
const D=JSON.parse(fs.readFileSync(new URL('../locales.json',import.meta.url))).data;
const ED=JSON.parse(fs.readFileSync(new URL('../editorial-locales.json',import.meta.url)));
const mock=`<div class="product-card glass-card"><a href="/AllProducts/6667.html" class="product-image"><img data-src="/uploads/sample.jpg" alt="Jersey-60"><div class="product-price">99</div></a></div><div class="product-card glass-card"><a href="/AllProducts/1234.html" class="product-image"><img data-src="/uploads/sample2.jpg" alt="Hoodies/Sweaters-22"><div class="product-price">110</div></a></div>`;
const w=(await import('../dist/server/index.js')).default;
const get=(o,p)=>p.split('.').reduce((v,k)=>v?.[k],o);
const decode=s=>s.replace(/&(?:amp|lt|gt|quot|#39);/g,k=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"})[k]);
const routes=['/','/catalog/','/categories/','/about/','/faq/','/faq/?page=2','/faq/?page=3','/faq/?page=4','/guides/','/guides/?page=2',...guides.map(g=>'/guides/'+g[0]+'/')];
function leaves(x,path='',out={}){if(typeof x==='string'){out[path]=x;return out}for(const [k,v] of Object.entries(x))leaves(v,path+'.'+k,out);return out}
const base=leaves(ED.en);
for(const k of Object.keys(D)){assert.equal(D[k].length,D.en.length);assert.deepEqual(Object.keys(leaves(ED[k])).sort(),Object.keys(base).sort());if(k!=='en'){const other=leaves(ED[k]);for(const [p,v] of Object.entries(base)){assert.notEqual(other[p],v,k+' untranslated '+p)}for(let i=0;i<D.en.length;i++){assert.notEqual(D[k][i],D.en[i],k+' untranslated UI '+i)}}}
let pageCount=0,markerCount=0,clientCount=0;
for(const k of Object.keys(D)){
 const t=D[k],ed=ED[k];assert.equal(ed.faq.length,24);assert.equal(ed.articles.length,10);assert.equal(t[17].split('|').length,12);
 for(const path of routes){
  globalThis.fetch=async()=>new Response(mock);
  const res=await w.fetch(new Request('https://preview.test'+path,{headers:{cookie:'hipo-lang='+k}}));
  assert.equal(res.status,200);const html=await res.text();assert(html.includes('<html lang="'+k+'">'));assert(html.includes('value="'+k+'" selected'));assert(html.includes('aria-label="'+ed.ui.language+'"'));
  const before=html.split('<script>')[0];for(const m of before.matchAll(/<span data-(t|ed|cat)="([^"]+)">([^<]*)<\/span>/g)){
    const expected=m[1]==='t'?t[+m[2]]:m[1]==='cat'?t[17].split('|')[+m[2]]:get(ed,m[2]);assert.equal(decode(m[3]),expected,k+' '+path+' '+m[2]);markerCount++;
  }
  if(path==='/'){assert.equal((before.match(/class="readlink"/g)||[]).length,6);assert(before.includes(k==='en'?'Jersey-60':t[17].split('|')[7]+'-60'));assert(before.includes(k==='en'?'Hoodies/Sweaters-22':t[17].split('|')[2]+'-22'))}
  pageCount++;
 }
}
// Exercise actual client callback across all languages on home + article + FAQ, with DOM doubles.
for(const path of routes){
 globalThis.fetch=async()=>new Response(mock);const html=await (await w.fetch(new Request('https://preview.test'+path))).text();
 const nodes={};for(const m of html.split('<script>')[0].matchAll(/<span data-(t|ed|cat)="([^"]+)">([^<]*)<\/span>/g)){(nodes['[data-'+m[1]+']']??=[]).push({dataset:{[m[1]]:m[2]},textContent:decode(m[3])})}
 nodes['[data-placeholder]']=[{dataset:{placeholder:'7'},setAttribute(){}}];
 nodes['[data-product]']=[{dataset:{product:'Jersey-60'}},{dataset:{product:'Hoodies/Sweaters-22'}}];
 nodes['[data-product-alt]']=[{dataset:{productAlt:'Jersey-60'}}];
 const sel={value:'en',setAttribute(k,v){this[k]=v},addEventListener(k,fn){this.change=fn}};const heading={textContent:'HipoBuy'};
 const doc={documentElement:{lang:'en'},cookie:'hipo-lang=en',querySelector:q=>q==='select'?sel:heading,querySelectorAll:q=>nodes[q]||[],getElementById:()=>null};
 const src=html.match(/<script>([\s\S]+?)<\/script>/)[1];const setLang=new Function('document','localStorage','location','fetch',src+';return setLang;')(doc,{getItem:()=>null,setItem(){}},{hash:''},async url=>new Response(JSON.stringify(ED[url.match(/([a-z]{2})\.json/)[1]])));
 for(const k of Object.keys(D)){
  await setLang(k);assert.equal(doc.documentElement.lang,k);assert.equal(sel.value,k);assert.equal(sel['aria-label'],ED[k].ui.language);
  for(const [q,list] of Object.entries(nodes)){for(const n of list){if(q==='[data-t]')assert.equal(n.textContent,D[k][+n.dataset.t]);if(q==='[data-ed]')assert.equal(n.textContent,get(ED[k],n.dataset.ed));if(q==='[data-cat]')assert.equal(n.textContent,D[k][17].split('|')[+n.dataset.cat]);if(q==='[data-placeholder]')assert.equal(n.placeholder,D[k][7]);}}
  assert.equal(nodes['[data-product]'][0].textContent,k==='en'?'Jersey-60':D[k][17].split('|')[7]+'-60');assert.equal(nodes['[data-product-alt]'][0].alt,nodes['[data-product]'][0].textContent);clientCount++;
 }
}
console.log('Server rendering:',pageCount,'language/page combinations; translated markers:',markerCount,'; client in-place language switches:',clientCount);
