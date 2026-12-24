import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import worker from './dist/server/index.js';
const names=JSON.parse(fs.readFileSync('locales/names.json'));
const packs=Object.fromEntries(Object.keys(names).map(k=>[k,JSON.parse(fs.readFileSync('locales/'+k+'.json'))]));
const meta=JSON.parse(fs.readFileSync('content.json'));
const routes=['/','/spreadsheet','/categories','/guide','/faq','/articles',...meta.articles.map(a=>'/articles/'+a.slug)];
const product={name:'Electronics-1',url:'https://www.cnfanssp.com/AllProducts/6676.html',price:'288',currency:'USD',image:'https://www.cnfanssp.com/test-only.png'};
const unknown={...product,name:'Unknown seller title (test fixture)',url:'https://www.cnfanssp.com/AllProducts/1234.html'};
const catalog={products:[product,unknown],categories:{}};
class E{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.attrs={};this.dataset={};this.className='';this.open=false;this.classList={add:()=>{},toggle:()=>{}};}
 append(...a){this.children.push(...a)}
 replaceChildren(...a){this.children=a;this._text=''}
 set textContent(v){this._text=String(v);this.children=[]}
 get textContent(){return (this._text||'')+this.children.map(x=>x.textContent||'').join('')}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]??this[k]??null}
 set href(v){this.attrs.href=v}
 get href(){return this.attrs.href}
 querySelector(){return new E()}
 addEventListener(){}
}
let tested=0;
for(const compact of [false,true])for(const path of routes){
 const response=await worker.fetch(new Request('https://preview.example'+path+'?lang=en'));assert.equal(response.status,200);
 const html=await response.text();
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const ids={};const id=k=>ids[k]??=new E();
 const texts=[...html.split('<script>')[0].matchAll(/data-t="([^"]+)"/g)].map(([,k])=>{const e=new E();e.dataset.t=k;return e});
 const fields=[...html.split('<script>')[0].matchAll(/data-p="([^"]+)"/g)].map(([,k])=>{const e=new E('input');e.dataset.p=k;return e});
 const links=routes.slice(0,6).map(p=>{const a=new E('a');a.href=p;return a});
 const loc={href:'https://preview.example'+path+'?lang=en',pathname:path};
 const document={documentElement:{lang:'en'},createElement:t=>new E(t),getElementById:id,querySelector:()=>new E(),querySelectorAll:q=>q==='[data-t]'?texts:q==='[data-p]'?fields:q==='input[name=keywords]'?fields:q==='nav .links a'||q==='a[href^="/"]'?links:[]};
 const stored=new Map();
 const ctx=vm.createContext({document,location:loc,window:{scrollTo(){}},history:{state:{},replaceState(_,__,relative){loc.href=new URL(relative,loc.href).href}},localStorage:{getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)},matchMedia:()=>({matches:compact,addEventListener(){}}),URL,Intl,addEventListener(){},fetch:()=>Promise.resolve({json:()=>Promise.resolve(catalog)}),console});
 vm.runInContext(script,ctx);
 await new Promise(r=>setImmediate(r));
 for(const code of Object.keys(names)){
  const before=loc.pathname;
  id('language').value=code;
  id('language').onchange();
  const p=packs[code],t=p.ui;
  assert.equal(document.documentElement.lang,code);
  assert.equal(loc.pathname,before);
  assert.equal(new URL(loc.href).searchParams.get('lang'),code);
  assert.equal(stored.get('litbuyfashion-store-lang'),code);
  assert.equal(id('language').value,code);
  for(const e of texts)assert.equal(e.textContent,t[e.dataset.t],code+' '+path+' '+e.dataset.t);
  for(const e of fields){assert.equal(e.placeholder,t[e.dataset.p]);assert.equal(e.attrs['aria-label'],t.search)}
  assert.ok(id('language').children.every((o,i)=>o.textContent===new Intl.DisplayNames([code],{type:'language'}).of(Object.keys(names)[i])+' · '+Object.keys(names)[i].toUpperCase()));
  assert.equal(id('cats').children[0].textContent,t.Shoes);
  assert.equal(id('faqs').children[0].children[0].textContent,p.faq[0][0]);
  assert.equal(id('articles').children[0].children[0].textContent,p.articles[0].title);
  if(path==='/'||path==='/spreadsheet'||path==='/categories'){
   const grid=id('products');
   assert.equal(grid.children[0].children[1].children[0].textContent,t.Electronics+' 1');
   assert.equal(grid.children[1].children[1].children[0].textContent,code==='en'?unknown.name:t.product+' 1234');
   assert.equal(grid.children[1].href,unknown.url);
  }
  if(path.startsWith('/articles/')){
   const i=meta.articles.findIndex(a=>path.endsWith(a.slug));
   assert.equal(id('articleBody').children[1].textContent,p.articles[i].title);
   assert.equal(id('articleBody').children[2].textContent,p.articles[i].intro);
  }
  for(const l of links)assert.ok(l.href.includes('lang='+code));
  tested++;
 }
}
console.log(tested+' locale-switch unit tests passed (16 routes × 26 languages × 2 responsive modes). Simulated DOM; not a browser screenshot test.');
