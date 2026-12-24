import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const worker=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('dist/server/index.js')).toString('base64'));
const response=await worker.default.fetch(new Request('https://preview.example/'));const html=await response.text();const script=html.match(/<script>([\s\S]+)<\/script>/)[1];const names=JSON.parse(fs.readFileSync('locales/names.json','utf8'));
const catalog={products:['Electronics-1','Sweatshirts-1','Other Stuff-1','shoes-1','Shorts-1',' Pants/Shorts-1','Hoodie-60','Jersey-60','Unknown title'].map((name,i)=>({name,price:'100',currency:'USD',url:'https://cnfanssp.com/AllProducts/'+(9000+i)+'.html',image:'https://cnfanssp.com/test.jpg'})),categories:{}};
class E{constructor(){this.children=[];this.dataset={};this.classList={add(){},toggle(){}};this.textContent='';this.value='';this.open=false;this.attrs={}}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);const keys=[...html.matchAll(/data-t="([^"]+)"/g)].map(x=>x[1]);const placeholders=[...html.matchAll(/data-p="([^"]+)"/g)].map(x=>x[1]);const results=[];const articlePaths=JSON.parse(fs.readFileSync('content.json')).articles.map(a=>'/articles/'+a.slug);
for(const path of ['/','/spreadsheet','/categories','/faq','/guide','/articles',...articlePaths]){
 const elements=Object.fromEntries(ids.map(i=>[i,new E()]));const textNodes=keys.map(k=>{const e=new E();e.dataset.t=k;return e});const inputs=placeholders.map(k=>{const e=new E();e.dataset.p=k;return e});const doc={documentElement:new E(),getElementById:k=>elements[k],querySelectorAll:s=>s==='[data-t]'?textNodes:s==='[data-p]'?inputs:s==='input[name=keywords]'?inputs:[],querySelector:s=>new E(),createElement:()=>new E()};const local={getItem:()=>null,setItem(){}};const c=vm.createContext({document:doc,location:{pathname:path},localStorage:local,matchMedia:()=>({matches:false}),window:{scrollTo(){}},fetch:()=>new Promise(()=>{}),addEventListener(){},URL,Intl});vm.runInContext(script,c);vm.runInContext('data='+JSON.stringify(catalog)+';renderCatalog()',c);
 for(const lang of Object.keys(names)){
  vm.runInContext('faqPage=0;articlePage=0;render()',c);const expected=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));vm.runInContext('changeLanguage('+JSON.stringify(lang)+')',c);assert.equal(doc.documentElement.lang,lang);for(const e of textNodes)assert.equal(e.textContent,expected.ui[e.dataset.t],lang+':'+e.dataset.t);for(const e of inputs)assert.equal(e.placeholder,expected.ui[e.dataset.p]);assert.equal(elements.faqs.children[0].children[0].textContent,expected.faq[0][0]);assert.equal(elements.articles.children[0].children[0].textContent,expected.articles[0].title);assert.equal(elements.faqs.children[0].children[1].textContent,expected.faq[0][1]);assert.equal(elements.articles.children[0].children[1].textContent,expected.articles[0].intro);assert.equal(elements.language.attrs['aria-label'],expected.ui.language);const display=new Intl.DisplayNames([lang],{type:'language',languageDisplay:'dialect'});assert.equal(elements.language.children.length,26);elements.language.children.forEach(option=>{assert.equal(option.textContent,display.of(option.value)+' · '+option.value.toUpperCase());assert.equal(option.lang,lang)});for (const a of elements.products.children){assert.equal(a.attrs.title,a.children[1].children[0].textContent);assert.equal(a.children[0].alt,a.attrs.title)};assert.equal(doc.cookie.includes('lit-lang='+lang),true);for(const a of elements.products.children){assert.equal(a.children[1].children[1].children[1].textContent,expected.ui.detail)}const categoryKeys=['Shoes','Sweatshirts','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Short Sets','Electronics','Other Stuff','Jersey'];elements.cats.children.forEach((e,i)=>assert.equal(e.children.at(-1).textContent,expected.ui[categoryKeys[i]]));if(path==='/faq'){for(const card of elements.faqs.children)assert.equal(card.children[2].textContent,expected.ui.sources)};if(articlePaths.includes(path)){const a=expected.articles[articlePaths.indexOf(path)];assert.equal(elements.articleBody.children[1].textContent,a.title);assert.equal(elements.articleBody.children[2].textContent,a.intro);a.sections.forEach(([h,p],i)=>{assert.equal(elements.articleBody.children[3+2*i].textContent,h);assert.equal(elements.articleBody.children[4+2*i].textContent,p)})}if(lang!=='en'){let productTitles=elements.products.children.map(e=>e.children[1].children[0].textContent);assert.equal(productTitles[5],expected.ui['Pants/Shorts']+' 1');assert.equal(productTitles[6],expected.ui.Sweatshirts+' 60');assert.equal(productTitles[8],expected.ui.product+' 9008');assert.equal(productTitles[4],expected.ui.Shorts+' 1');assert.equal(productTitles[7],expected.ui.Jersey+' 60');assert.equal(productTitles[0],expected.ui.Electronics+' 1')}}
 // Every page of FAQ and articles at desktop and mobile widths, including late-arriving data after language switches.
 if(path==='/faq'||path==='/articles'){
  for(const mobile of [false,true]){
   c.matchMedia=()=>({matches:mobile});
   for(const lang of Object.keys(names)){
    const expected=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));
    vm.runInContext('changeLanguage('+JSON.stringify(lang)+');faqPage=0;articlePage=0;renderContent()',c);
    if(path==='/faq'){
     let found=[];for(let i=0;i<Math.ceil(24/(mobile?6:8));i++){vm.runInContext('faqPage='+i+';renderContent()',c);found.push(...elements.faqs.children.map(x=>[x.children[0].textContent,x.children[1].textContent]));}
     assert.equal(JSON.stringify(found),JSON.stringify(expected.faq),lang+' FAQ pagination');
    }else{
     let found=[];for(let i=0;i<Math.ceil(10/(mobile?4:5));i++){vm.runInContext('articlePage='+i+';renderContent()',c);found.push(...elements.articles.children.map(x=>[x.children[0].textContent,x.children[1].textContent,x.children[2].textContent]));}
     assert.equal(JSON.stringify(found),JSON.stringify(expected.articles.map(a=>[a.title,a.intro,expected.ui.read])),lang+' article pagination');
    }
   }
  }
 }
 results.push(path)
}
console.log('PASS:',Object.keys(names).length,'languages ×',results.length,'routes; all UI, FAQ, article titles, placeholders and product alias/fallback checked.');

// Assert that server-rendered content follows the same persisted locale on every route,
// even before browser JavaScript executes.
for(const lang of Object.keys(names)){
 const pack=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 for(const path of results){
  const r=await worker.default.fetch(new Request('https://preview.example'+path,{headers:{cookie:'lit-lang='+lang}}));assert.equal(r.headers.get('content-language'),lang);const h=(await r.text()).split('<script>')[0];assert(h.includes('<html lang="'+lang+'">'));assert(h.includes('data-t="home">'+esc(pack.ui.home)+'</a>'),lang+' '+path+' localized nav');assert(h.includes('data-t="register">'+esc(pack.ui.register)+'</a>'));if(path==='/faq')assert(h.includes('<summary>'+esc(pack.faq[0][0])+'</summary>'));if(articlePaths.includes(path))assert(h.includes('<h1>'+esc(pack.articles[articlePaths.indexOf(path)].title)+'</h1>'));
 }
}
console.log('PASS: cookie locale server render on all 416 route/locale combinations');
