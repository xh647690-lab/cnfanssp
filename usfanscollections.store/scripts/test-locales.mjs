import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import worker from '../dist/server/index.js';
const fixture='<div class="product-card glass-card" data-id="1"><a href="/AllProducts/6667.html" class="product-image"><img data-src="/uploads/test.jpg" alt="Jersey-60" /></a><div class="product-price">99</div></div><div class="product-card glass-card"><a href="/AllProducts/6676.html" class="product-image"><img data-src="/uploads/test2.jpg" alt="Electronics-1"/></a><div class="product-price">288</div></div>';
const extraNames=[' Pants/Shorts-1','Sweatshirts-1','Other Stuff-1','shoes-1','Shorts-1','Headwear-1','Jersey-59','T-Shirts-2'];
const extraFixture=extraNames.map((name,i)=>'<div class="product-card glass-card"><a href="/AllProducts/'+(6700+i)+'.html" class="product-image"><img data-src="/uploads/test'+i+'.jpg" alt="'+name+'"/></a><div class="product-price">99</div></div>').join('');
global.fetch=async()=>new Response(fixture+extraFixture);
const paths=['/','/spreadsheet','/categories','/faq','/guides','/about',...['usfans-spreadsheet','how-to-order','qc-photo-guide','shipping-cost','weidian-links','shoe-finds','clothing-size','parcel-consolidation','tracking','returns-support'].map(x=>'/guides/'+x)];
const langs=['en','zh','de','es','fr','it','pt','pl','ja','ko','nl','sv','da','fi','el','cs','hu','ro','bg','sk','hr','sl','lt','lv','et','ga'];
function decode(s){return s.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>')}
function makeNodes(html,attribute,prop){return Array.from(html.matchAll(new RegExp(attribute+'="([^"]*)"','g'))).map(m=>({dataset:{[prop]:decode(m[1])},textContent:'',alt:''}))}
let checks=0;
for(const path of paths){
 const response=await worker.fetch(new Request('https://test.example'+path));assert.equal(response.status,200);
 const html=await response.text();assert.equal((html.match(/<option value=/g)||[]).length,26);
 const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];assert.ok(script);
 const sel={value:'en',setAttribute(k,v){this[k]=v}}, search={setAttribute(k,v){this[k]=v}};
 const nodes={'[data-t]':makeNodes(html,'data-t','t'),'[data-cat]':makeNodes(html,'data-cat','cat'),'[data-copy]':makeNodes(html,'data-copy','copy'),'[data-product]':makeNodes(html,'data-product','product'),'[data-product-alt]':makeNodes(html,'data-product-alt','productAlt'),'.faq-line':[]};
 const doc={documentElement:{},querySelectorAll(q){return nodes[q]||[]},querySelector(){return{setAttribute(){}}},getElementById(i){return i==='language'?sel:i==='search'?search:null}};
 const ctx=vm.createContext({document:doc,localStorage:{getItem(){return'en'},setItem(){}},location:{hash:''},console});vm.runInContext(script,ctx);
 const en=nodes['[data-copy]'].map(n=>n.textContent);
 for(const lang of langs){
  vm.runInContext('change('+JSON.stringify(lang)+')',ctx);
  assert.equal(doc.documentElement.lang,lang);assert.equal(sel.value,lang);
  for(const key of ['[data-t]','[data-cat]','[data-copy]'])for(const n of nodes[key])assert.ok(typeof n.textContent==='string'&&n.textContent.trim(),path+' '+lang+' missing '+JSON.stringify(n.dataset));
  if(lang!=='en')for(let i=0;i<en.length;i++)assert.notEqual(nodes['[data-copy]'][i].textContent,en[i],path+' '+lang+' untranslated '+JSON.stringify(nodes['[data-copy]'][i].dataset));
  if(nodes['[data-product]'].length&&lang==='zh'){assert.equal(nodes['[data-product]'][0].textContent,'球衣-60');assert.equal(nodes['[data-product]'][1].textContent,'电子产品-1');assert.equal(nodes['[data-product]'][2].textContent,'长裤和短裤-1')}
  // Server must render the selected locale before JS runs on every route.
  const localized=await worker.fetch(new Request('https://test.example'+path,{headers:{cookie:'usfans_lang='+lang}}));const ssr=await localized.text();
  assert.ok(ssr.includes('<html lang="'+lang+'">'),path+' SSR lang '+lang);
  if(lang!=='en'){
   assert.ok(ssr.includes('<option value="'+lang+'" selected>'),path+' missing selected locale');
   for(const [selector,attr,prop] of [['[data-t]','data-t','t'],['[data-cat]','data-cat','cat'],['[data-copy]','data-copy','copy']]){
    const elements=Array.from(ssr.matchAll(new RegExp('<span '+attr+'="([^"]+)">([^<]*)</span>','g')));
    assert.equal(elements.length,nodes[selector].length,path+' SSR node count '+selector);
    for(let j=0;j<elements.length;j++)assert.equal(decode(elements[j][2]),nodes[selector][j].textContent,path+' '+lang+' SSR '+selector+' '+j);
   }
   for(const e of nodes['[data-product]']){assert.ok(ssr.includes('>'+e.textContent.replaceAll('&','&amp;')+'</a>'),path+' missing translated product '+e.textContent)}
   assert.ok(!ssr.split('<script>')[0].includes('USFans Spreadsheet</div>'),path+' static brandline');
  }
  checks++;
 }
 if(path==='/faq')assert.equal((html.match(/class="faq-line"/g)||[]).length,24);
 if(path==='/guides')assert.equal((html.match(/class="readcard"/g)||[]).length,10);
 if(path==='/')assert.equal((html.match(/class="readcard"/g)||[]).length,6);
}
console.log('Passed '+checks+' client-side and '+checks+' server-side page × locale checks; 24 FAQ, 10 guides, all sample product titles and localized metadata.');
