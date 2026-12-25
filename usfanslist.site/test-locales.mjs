import app from './dist/server/index.js';
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const names=JSON.parse(fs.readFileSync('locales/names.json'));
const packs=Object.fromEntries(Object.keys(names).map(k=>[k,JSON.parse(fs.readFileSync('locales/'+k+'.json'))]));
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
const fixture={products:Array.from({length:13},(_,i)=>({name:i===0?'Jersey-60':'Shoes-'+(i+1),image:'https://www.cnfanssp.com/example.jpg',url:'https://www.cnfanssp.com/AllProducts/'+(6667+i)+'.html'})),categories:{}};
let transitions=0, faqChecks=0,articleChecks=0;
for(const mobile of [false,true])for(const route of routes){
 const h=await (await app.fetch(new Request('https://example.test'+route+'?lang=en'))).text();
 const script=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
 const ids=Object.fromEntries(idList.map(id=>[id,new Element(id==='language'?'select':'div')]));
 const labels=keys.map(k=>new Element('span',{t:k}));const placeholders=[new Element('input',{p:'placeholder'}),new Element('input',{p:'placeholder'})];const root=new Element('html'),meta=new Element('meta'),blank=new Element(),internalLinks=routes.slice(0,6).map(r=>{const e=new Element('a');e.setAttribute('href',r+'?lang=en');return e});
 const handlers={};let stored=mobile?'fr':null;let location=new URL('https://example.test'+route+'?lang=en');location.replace=(v)=>{throw Error('Unexpected navigation '+v)};
 const document={documentElement:root,title:'',createElement:t=>new Element(t),getElementById:id=>ids[id],querySelector:sel=>sel==='meta[name=description]'?meta:sel==='script[type="application/ld+json"]'?null:blank,querySelectorAll:sel=>sel==='[data-t]'?labels:sel==='[data-p]'||sel==='input[name=keywords]'?placeholders:sel==='a[href^="/"]'?internalLinks:[]};
 const ctx=vm.createContext({document,location,URL,Intl,performance:{getEntriesByType:()=>[{type:mobile?'back_forward':'navigate'}]},history:{state:null,replaceState(_s,_t,p){location.href=new URL(p,'https://example.test').href;assert.equal(location.pathname,route)}},localStorage:{getItem:()=>stored,setItem(_k,v){stored=v}},matchMedia:()=>({matches:mobile}),addEventListener:(e,fn)=>handlers[e]=fn,window:{scrollTo(){}},fetch:()=>new Promise(()=>{}),console});
 new vm.Script(script).runInContext(ctx);assert.equal(root.lang,mobile?'fr':'en');
 vm.runInContext('data='+JSON.stringify(fixture)+';renderCatalog()',ctx);
 for(const lang of Object.keys(names)){
  const d=packs[lang];
  ids.language.value=lang;ids.language.handlers.input();ids.language.handlers.change();
  assert.equal(root.lang,lang);assert.equal(root.dataset.localeReady,lang);assert.equal(location.searchParams.get('lang'),lang);assert.equal(stored,lang);assert.equal(ids.language.value,lang);
  assert.equal(ids.language.options.length,26);
  for(const e of labels)assert.equal(e.textContent,d.ui[e.dataset.t],route+' '+lang+' '+e.dataset.t);
  for(const e of placeholders){assert.equal(e.placeholder,d.ui.placeholder);assert.equal(e.attributes['title'],d.ui.placeholder);assert.equal(e.attributes['aria-label'],d.ui.search)}
  for(const a of internalLinks)assert.equal(new URL(a.getAttribute('href'),'https://example.test').searchParams.get('lang'),lang);
  assert.equal(ids.products.dataset.locale,lang);assert.equal(ids.cats.dataset.locale,lang);assert.equal(ids.faqs.dataset.locale,lang);assert.equal(ids.articles.dataset.locale,lang);
  assert.equal(ids.products.children[0].children[1].children[0].textContent,d.ui.Jersey+' '+new Intl.NumberFormat(lang,{useGrouping:false}).format(60));
  assert.equal(ids.products.children[0].children[0].alt,d.ui.Jersey+' '+new Intl.NumberFormat(lang,{useGrouping:false}).format(60));
  assert.equal(ids.products.children[0].children[1].children[1].children[0].textContent,d.ui.detail);
  assert.equal(ids.cats.children[0].children.at(-1).textContent,d.ui.Shoes);
  if(route==='/'||route==='/faq'){
   const size=mobile?5:8;
   for(let pg=0;pg<(route==='/'?1:Math.ceil(d.faq.length/size));pg++){
    vm.runInContext('faqPage='+pg+';renderContent()',ctx);
    const expected=route==='/'?d.faq.slice(0,3):d.faq.slice(pg*size,(pg+1)*size);
    assert.deepEqual(ids.faqs.children.map(e=>e.children.map(c=>c.textContent)),expected);
    faqChecks+=expected.length;
   }
   vm.runInContext('faqPage=0;renderContent()',ctx)
  }
  if(route==='/'||route==='/articles'){
   const size=mobile?3:5;
   for(let pg=0;pg<(route==='/'?1:Math.ceil(d.articles.length/size));pg++){
    vm.runInContext('articlePage='+pg+';renderContent()',ctx);
    const expected=route==='/'?d.articles.slice(0,3):d.articles.slice(pg*size,(pg+1)*size);
    assert.deepEqual(ids.articles.children.map(e=>e.children.map(c=>c.textContent)),expected.map(a=>[a.title,a.intro,d.ui.read]));
    articleChecks+=expected.length;
   }
   vm.runInContext('articlePage=0;renderContent()',ctx)
  }
  const idx=metadata.articles.findIndex(a=>route.endsWith('/'+a.slug));
  if(idx>=0){
   const a=d.articles[idx],body=ids.articleBody.children;assert.equal(body[0].textContent,d.ui.back);assert.equal(body[1].textContent,a.title);assert.equal(body[2].textContent,a.intro);
   assert.equal(document.title,a.title+' | USFans');assert.equal(meta.attributes.content,a.intro);assert.equal(ids.articleBody.dataset.locale,lang);
   a.sections.forEach(([head,paragraph],i)=>{assert.equal(body[3+i*2].textContent,head);assert.equal(body[4+i*2].textContent,paragraph)});
   const related=body.find(e=>e.className.includes('related-faq')),sources=body.find(e=>e.className.includes('sources'));
   assert.equal(related.children[0].textContent,d.ui.faq);assert.equal(sources.children[0].textContent,d.ui.sources);
   assert.deepEqual(related.children.slice(1).map(e=>e.children.map(c=>c.textContent)),metadata.articles[idx].relatedFaq.map(i=>d.faq[i]));
   articleChecks++;
  }
  // Simulate back/forward restoration with an old URL but a current preferred language.
  location.searchParams.set('lang',lang==='en'?'de':'en');handlers.pageshow({persisted:true});assert.equal(location.searchParams.get('lang'),lang);assert.equal(root.lang,lang);
  transitions++;
 }
}
console.log('PASS '+transitions+' in-place locale switches (26 languages × 16 routes × desktop/mobile); '+faqChecks+' FAQ entries and '+articleChecks+' article cards/details checked.');
