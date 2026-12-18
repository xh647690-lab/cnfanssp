import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import worker from '../worker/index.js';
const T=JSON.parse(fs.readFileSync('content/translations.json'));
const codes=Object.keys(T);
assert.equal(codes.length,22);
assert(codes.every(c=>T[c].faq.length===22&&T[c].articles.length===10));
const mock='<div class="product-card glass-card"><a href="/AllProducts/6667.html"><img data-src="/uploads/example.jpg" alt="Jersey-60"></a><div class="product-price">99</div></div>';
globalThis.fetch=async()=>new Response(mock);
for(const path of ['/','/catalog/','/categories/','/guide/','/faq/','/articles/',...T.en.articles.map(a=>'/articles/'+a.slug+'/')]){
 const response=await worker.fetch(new Request('https://preview.test'+path));assert.equal(response.status,200);
 const html=await response.text(), scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 assert(html.includes('href="/favicon.ico"')&&html.includes('src="/logo.png"'));
 const main={innerHTML:''}, sel={append(){},setAttribute(){},value:''};
 const nodes=Array.from({length:5},(_,i)=>({dataset:{k:String(i)},textContent:''}));
 const doc={documentElement:{},getElementById:id=>id==='lang'?sel:main,querySelectorAll:q=>q==='[data-k]'?nodes:[],querySelector:()=>null,createElement:()=>({}),cookie:''};
 const c=vm.createContext({document:doc,location:{href:'https://preview.test'+path,pathname:path,hash:''},URL,localStorage:{getItem:()=>null,setItem(){}},console});
 for(const code of scripts)vm.runInContext(code,c);
 for(const l of codes){
  vm.runInContext('changeLanguage('+JSON.stringify(l)+')',c);
  assert.equal(doc.documentElement.lang,l);
  assert(main.innerHTML.length>30 && !main.innerHTML.includes('undefined'),path+' '+l);
  assert(!nodes.some(n=>!n.textContent),path+' '+l);
  const persisted=await worker.fetch(new Request('https://preview.test'+path,{headers:{cookie:'ootd-language='+l}}));
  const serverHtml=await persisted.text();
  assert(serverHtml.includes('<html lang="'+l+'">'));
  assert.equal(serverHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1],main.innerHTML,'Server first paint differs from client: '+path+' '+l);
  assert.equal(serverHtml.match(/<title>([^<]*)<\/title>/)?.[1],String(doc.title).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),'Localized title differs: '+path+' '+l);
  if(path==='/') assert.equal((main.innerHTML.match(/class="editorial-card"/g)||[]).length,6);
  if(['/','/catalog/','/categories/'].includes(path)){
   assert(main.innerHTML.includes('https://cnfanssp.com/search.html'));
   assert(main.innerHTML.includes('https://cnfanssp.com/AllProducts/6667.html'));
  }
 }
 console.log('PASS',path,'— 22 locale renderings + localized initial HTML');
}
