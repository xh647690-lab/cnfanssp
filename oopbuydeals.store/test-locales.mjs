import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const worker=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('dist/server/index.js')).toString('base64'));
const response=await worker.default.fetch(new Request('https://preview.example/'));const html=await response.text();const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];const names=JSON.parse(fs.readFileSync('locales/names.json','utf8'));
const catalog={products:['Electronics-1','Sweatshirts-1','Other Stuff-1','shoes-1','Shorts-1',' Pants/Shorts-1','Hoodie-60','Jersey-60','Unknown title'].map((name,i)=>({name,price:'100',currency:'USD',url:'https://www.cnfanssp.com/AllProducts/'+(9000+i)+'.html',image:'https://www.cnfanssp.com/test.jpg'})),categories:{}};
class E{constructor(){this.children=[];this.dataset={};this.classList={add(){},toggle(){}};this.textContent='';this.value='';this.open=false;this.attrs={}}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);const keys=[...html.matchAll(/data-t="([^"]+)"/g)].map(x=>x[1]);const placeholders=[...html.matchAll(/data-p="([^"]+)"/g)].map(x=>x[1]);const results=[];const articlePaths=JSON.parse(fs.readFileSync('content.json')).articles.map(a=>'/articles/'+a.slug);
for(const path of ['/','/spreadsheet','/categories','/faq','/guide','/articles',...articlePaths]){
 const elements=Object.fromEntries(ids.map(i=>[i,new E()]));const textNodes=keys.map(k=>{const e=new E();e.dataset.t=k;return e});const inputs=placeholders.map(k=>{const e=new E();e.dataset.p=k;return e});const doc={documentElement:new E(),getElementById:k=>elements[k],querySelectorAll:s=>s==='[data-t]'?textNodes:s==='[data-p]'?inputs:s==='input[name=keywords]'?inputs:[],querySelector:s=>new E(),createElement:()=>new E()};const local={getItem:()=>null,setItem(){}};const c=vm.createContext({document:doc,location:{pathname:path},localStorage:local,matchMedia:()=>({matches:false}),window:{scrollTo(){}},fetch:()=>new Promise(()=>{}),addEventListener(){},URL,Intl});vm.runInContext(script,c);vm.runInContext('data='+JSON.stringify(catalog)+';renderCatalog()',c);
 for(const lang of Object.keys(names)){
  const expected=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));vm.runInContext('changeLanguage('+JSON.stringify(lang)+')',c);assert.equal(doc.documentElement.lang,lang);for(const e of textNodes)assert.equal(e.textContent,expected.ui[e.dataset.t],lang+':'+e.dataset.t);for(const e of inputs)assert.equal(e.placeholder,expected.ui[e.dataset.p]);assert.equal(elements.faqs.children[0].children[0].textContent,expected.faq[0][0]);assert.equal(elements.articles.children[0].children[0].textContent,expected.articles[0].title);assert.equal(elements.faqs.children[0].children[1].textContent,expected.faq[0][1]);assert.equal(elements.articles.children[0].children[1].textContent,expected.articles[0].intro);assert.equal(elements.language.attrs['aria-label'],expected.ui.language);assert.equal(doc.cookie.includes('oop-lang='+lang),true);if(articlePaths.includes(path)){const a=expected.articles[articlePaths.indexOf(path)];assert.equal(elements.articleBody.children[1].textContent,a.title);assert.equal(elements.articleBody.children[2].textContent,a.intro);a.sections.forEach(([h,p],i)=>{assert.equal(elements.articleBody.children[3+2*i].textContent,h);assert.equal(elements.articleBody.children[4+2*i].textContent,p)})}if(lang!=='en'){let productTitles=elements.products.children.map(e=>e.children[1].children[0].textContent);assert.equal(productTitles[5],expected.ui['Pants/Shorts']+' 1');assert.equal(productTitles[6],expected.ui.Sweatshirts+' 60');assert.equal(productTitles[8],expected.ui.product+' 9008');assert.equal(productTitles[4],expected.ui.Shorts+' 1');assert.equal(productTitles[7],expected.ui.Jersey+' 60');assert.equal(productTitles[0],expected.ui.Electronics+' 1')}}
 results.push(path)
}
console.log('PASS:',Object.keys(names).length,'languages ×',results.length,'routes; all UI, FAQ, article titles, placeholders and product alias/fallback checked.');

// Assert that server-rendered content follows the same persisted locale on every route,
// even before browser JavaScript executes.
for(const lang of Object.keys(names)){
 const pack=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 for(const path of results){
  const r=await worker.default.fetch(new Request('https://preview.example'+path,{headers:{cookie:'oop-lang='+lang}}));assert.equal(r.headers.get('content-language'),lang);const page=await r.text();const h=page.slice(0,page.lastIndexOf('<script>'));assert(page.includes('G-FN7NRK7XCG'));assert(h.includes('<html lang="'+lang+'" translate="no">'));assert(h.includes('data-t="home">'+esc(pack.ui.home)+'</a>'),lang+' '+path+' localized nav');assert(h.includes('data-t="register">'+esc(pack.ui.register)+'</a>'));if(path==='/faq')assert(h.includes('<summary>'+esc(pack.faq[0][0])+'</summary>'));if(articlePaths.includes(path))assert(h.includes('<h1>'+esc(pack.articles[articlePaths.indexOf(path)].title)+'</h1>'));
 }
}
console.log('PASS: cookie locale server render on all 416 route/locale combinations');

// Assert language choices themselves follow the active language, while language codes remain stable.
for (const lang of Object.keys(names)) {
 const r=await worker.default.fetch(new Request('https://preview.example/?lang='+lang));
 const h=await r.text(), display=new Intl.DisplayNames([lang],{type:'language',languageDisplay:'standard',fallback:'none'});
 for(const [code,native] of Object.entries(names)){
  const label=(display.of(code)||native)+' · '+code.toUpperCase();
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  assert(h.includes('>'+esc(label)+'</option>'),lang+': missing language option '+code);
 }
}
console.log('PASS: localized language selector, 26 languages × 26 options.');
