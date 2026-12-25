import app from './dist/server/index.js';
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const names=JSON.parse(fs.readFileSync('locales/names.json'));
const metadata=JSON.parse(fs.readFileSync('content.json'));
const template=fs.readFileSync('index.html','utf8');
const routes=['/','/spreadsheet','/categories','/guide','/faq','/articles',...metadata.articles.map(a=>'/articles/'+a.slug)];
class Element {
 constructor(tag='div',data={}){this.tag=tag;this.dataset=data;this.children=[];this.attributes={};this.handlers={};this.className='';this.textContent='';this.classList={toggle(){},add(){},contains(){return false}}}
 get options(){return this.children}
 append(...xs){this.children.push(...xs)}
 replaceChildren(...xs){this.children=xs}
 setAttribute(k,v){this.attributes[k]=v}
 getAttribute(k){return this.attributes[k]??null}
 addEventListener(k,f){this.handlers[k]=f}
 querySelector(){return new Element()}
}
const keys=[...template.matchAll(/data-t="([^"]+)"/g)].map(m=>m[1]);
const idList=[...template.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
let n=0;
for(const isCompact of [true,false]) for(const route of routes){
 const h=await (await app.fetch(new Request('https://example.test'+route+'?lang=en'))).text();
 const script=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
 const ids=Object.fromEntries(idList.map(id=>[id,new Element(id==='language'?'select':'div')]));
 const labels=keys.map(k=>new Element('span',{t:k}));const placeholders=[new Element('input',{p:'placeholder'})];const input=new Element('input');const root=new Element('html');
 const blank=new Element();let location=new URL('https://example.test'+route+'?lang=en');location.replace=(v)=>{throw Error('Unexpected navigation '+v)};
 const document={documentElement:root,title:'',createElement:t=>new Element(t),getElementById:id=>ids[id],querySelector:sel=>sel==='meta[name=description]'?new Element():sel==='script[type="application/ld+json"]'?null:blank,querySelectorAll:sel=>sel==='[data-t]'?labels:sel==='[data-p]'?placeholders:sel==='input[name=keywords]'?[input]:[]};
 let currentUrl=location;const ctx=vm.createContext({document,location,URL,Intl,history:{state:null,replaceState(_s,_t,p){currentUrl=new URL(p,'https://example.test');assert.equal(currentUrl.pathname,route)}},localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:isCompact}),addEventListener(){},window:{scrollTo(){}},fetch:()=>new Promise(()=>{}),console});
 new vm.Script(script).runInContext(ctx);
 vm.runInContext("data={products:[{name:'Jersey-60',image:'https://www.cnfanssp.com/example.jpg',url:'https://www.cnfanssp.com/AllProducts/6667.html',price:'99',currency:'USD'},{name:'Unmapped seller title',image:'https://www.cnfanssp.com/example.jpg',url:'https://www.cnfanssp.com/AllProducts/6677.html',price:'Price negotiable'},{name:'T-shirts-5',image:'https://www.cnfanssp.com/example.jpg',url:'https://www.cnfanssp.com/AllProducts/6678.html'}],categories:{}}",ctx);
 for(const lang of Object.keys(names)){
  const d=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));
  ids.language.value=lang;
  ids.language.handlers.change();
  assert.equal(root.lang,lang);
  assert.equal(root.dataset.localeReady,lang);
  assert.equal(currentUrl.searchParams.get('lang'),lang);
  assert.equal(ids.language.value,lang);
  for(const e of labels)assert.equal(e.textContent,d.ui[e.dataset.t],route+' '+lang+' '+e.dataset.t);
  assert.equal(placeholders[0].placeholder,d.ui.placeholder);
  assert.equal(input.attributes['aria-label'],d.ui.search);
  assert.equal(ids.products.children[0].children[1].children[0].textContent,d.ui.Jersey+' '+new Intl.NumberFormat(lang,{useGrouping:false}).format(60));
  assert.equal(ids.cats.children[0].children.at(-1).textContent,d.ui.Shoes);
  assert.equal(ids.products.children[1].children[1].children[0].textContent,lang==='en'?'Unmapped seller title':d.ui.product+' '+new Intl.NumberFormat(lang,{useGrouping:false}).format(6677));
  assert.equal(ids.products.children[1].children[1].children[1].children.length,1,'Raw price text leaked');
  assert.equal(ids.products.children[1].children[0].alt,lang==='en'?'Unmapped seller title':d.ui.product+' '+new Intl.NumberFormat(lang,{useGrouping:false}).format(6677));
  assert.equal(ids.products.children[2].children[1].children[0].textContent,d.ui['T-Shirts']+' '+new Intl.NumberFormat(lang,{useGrouping:false}).format(5));
  assert.equal(ids.language.options.length,Object.keys(names).length);
  for(const o of ids.language.options){assert.equal(o.lang,lang);assert.equal(o.textContent,new Intl.DisplayNames([lang],{type:'language'}).of(o.value)+' · '+o.value.toUpperCase())}
  for(const id of ['cats','products','hero-gallery','faqs','articles','articleBody','faqPager','productPager','articlePager'])assert.equal(ids[id].lang,lang);
  if(route==='/faq'){
   const size=isCompact?5:8;
   for(let page=0;page<Math.ceil(d.faq.length/size);page++){
    vm.runInContext('faqPage='+page+';renderContent()',ctx);
    assert.deepEqual(ids.faqs.children.map(x=>x.children.map(y=>y.textContent)),d.faq.slice(page*size,(page+1)*size));
    assert.equal(ids.faqPager.children[0].textContent,d.ui.prev);assert.equal(ids.faqPager.children[2].textContent,d.ui.next)
   }
   vm.runInContext('faqPage=0;renderContent()',ctx)
  }
  if(route==='/articles'){
   const size=isCompact?3:5;
   for(let page=0;page<Math.ceil(d.articles.length/size);page++){
    vm.runInContext('articlePage='+page+';renderContent()',ctx);
    assert.deepEqual(ids.articles.children.map(x=>x.children.map(y=>y.textContent)),d.articles.slice(page*size,(page+1)*size).map(a=>[a.title,a.intro,d.ui.read]))
   }
   vm.runInContext('articlePage=0;renderContent()',ctx)
  }
  if(route==='/'||route==='/faq')assert.equal(ids.faqs.children[0].children[0].textContent,d.faq[0][0]);
  if(route==='/'||route==='/articles')assert.equal(ids.articles.children[0].children[0].textContent,d.articles[0].title);
  const idx=metadata.articles.findIndex(a=>route.endsWith('/'+a.slug));
  if(idx>=0){assert.equal(ids.articleBody.children[1].textContent,d.articles[idx].title);assert.equal(ids.articleBody.children[2].textContent,d.articles[idx].intro);assert.deepEqual(ids.articleBody.children.slice(3,3+d.articles[idx].sections.length*2).map(x=>x.textContent),d.articles[idx].sections.flat());}
  n++;
 }
}
console.log('PASS '+n+' mobile/desktop in-place locale switches, catalog fallback labels, FAQ/guide pagination and full article paragraphs (DOM emulation).');
