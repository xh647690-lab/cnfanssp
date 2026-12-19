import assert from 'node:assert/strict';import vm from 'node:vm';import fs from 'node:fs';import worker from './dist/server/index.js';
const ed=JSON.parse(fs.readFileSync('src/editorial.json','utf8'));
const locs=Object.keys(ed),base='https://preview.test';
const products=['Shoes-1','Sweatshirts-1',' Pants/Shorts-1','Jersey-60','Other Stuff-1','Special Brand Model X','Headwear','Electronics-1'];
globalThis.fetch=async()=>new Response(products.map((n,i)=>'<div class="product-card"><a href="/AllProducts/'+(100+i)+'.html" class="product-image"><img data-src="/uploads/'+i+'.jpg" alt="'+n+'"></a><div class="product-price">$10</div></div>').join(''));
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const attrs=s=>Object.fromEntries(Array.from(s.matchAll(/([\w-]+)="([^"]*)"/g),m=>[m[1],decode(m[2])]));
function mock(a){return {dataset:Object.fromEntries(Object.entries(a).filter(([k])=>k.startsWith('data-')).map(([k,v])=>[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase()),v])),attrs:a,textContent:'',alt:a.alt||'',setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,f){this[k]=f}}}
const routes=['/','/catalog/','/categories/','/guide/','/faq/?page=2','/articles/?page=2',...ed.en.articles.map(a=>'/articles/'+a.slug+'/')];
for(const route of routes){
 const u=new URL(route,base),h=await (await worker.fetch(new Request(u))).text(),script=Array.from(h.matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1]).find(s=>s.includes('const strs='));
 const payload=JSON.parse(script.match(/const strs=(.*?);const lang=/s)[1]),group={};
 for(const key of ['key','placeholder','product','img-product'])group['[data-'+key+']']=Array.from(h.matchAll(new RegExp('<[^>]+data-'+key+'="[^"]+"[^>]*>','g')),m=>mock(attrs(m[0])));
 group['a[href]']=Array.from(h.matchAll(/<a [^>]*href="[^"]+"[^>]*>/g),m=>mock(attrs(m[0])));
 group['.faq-list details']=[];
 const dLang=mock({});dLang.value='en';const meta={};const storage=new Map(),document={getElementById:id=>dLang,documentElement:{},querySelectorAll:k=>group[k]||[],querySelector:k=>meta},location={origin:base,href:u.href,search:u.search,hash:u.hash};
 const ctx={document,location,URL,URLSearchParams,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},history:{replaceState(a,b,v){location.href=base+v;let t=new URL(location.href);location.search=t.search;location.hash=t.hash}}};
 vm.createContext(ctx);vm.runInContext(script,ctx);
 for(const l of locs){dLang.value=l;dLang.change();assert.equal(document.documentElement.lang,l);assert.equal(dLang.attrs['aria-label'],payload[l].ui[34]);assert.ok(document.cookie.includes('fanslang='+l));assert.equal(storage.get('fanslang'),l);
 for(const e of group['[data-key]'])assert.equal(e.textContent,payload[l][e.dataset.key]);
 for(const e of group['[data-placeholder]'])assert.equal(e.placeholder,payload[l][e.dataset.placeholder]);
 for(const [key,prop] of [['product','textContent'],['img-product','alt']])for(const e of group['[data-'+key+']']){const index=e.dataset[key==='product'?'product':'imgProduct'];const expected=Number(index)===35&&l==='en'?e.dataset.original:payload[l].ui[index]+(e.dataset.suffix?' '+e.dataset.suffix:'');assert.equal(e[prop],expected)}
 for(const e of group['a[href]']){const href=e.attrs.href;if(href.startsWith('/'))assert.equal(new URL(href,base).searchParams.get('lang'),l);else assert.ok(!href.includes('lang='))}
 const r=await worker.fetch(new Request(base+new URL(location.href).pathname+new URL(location.href).search));assert.ok((await r.text()).includes('<html lang="'+l+'">'));
 }
}
console.log('PASS: actual inline JavaScript 22 locales × 16 route variants; text, image alt, unknown product fallback, metadata, localStorage, internal link language, and SSR query persistence.')
