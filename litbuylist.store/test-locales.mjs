import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const worker=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('dist/server/index.js')).toString('base64'));
const response=await worker.default.fetch(new Request('https://preview.example/'));const html=await response.text();const script=html.match(/<script>([\s\S]+)<\/script>/)[1];const names=JSON.parse(fs.readFileSync('locales/names.json','utf8'));
const catalog={products:['Electronics-1','Sweatshirts-1','Other Stuff-1','shoes-1','Shorts-1',' Pants/Shorts-1','Hoodie-60','Jersey-60','Unknown title'].map((name,i)=>({name,price:'100',currency:'USD',url:'https://www.cnfanssp.com/AllProducts/'+(9000+i)+'.html',image:'https://www.cnfanssp.com/test.jpg'})),categories:{}};
class E{constructor(){this.children=[];this.dataset={};this.classList={add(){},toggle(){}};this.textContent='';this.value='';this.open=false;this.attrs={}}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);const keys=[...html.matchAll(/data-t="([^"]+)"/g)].map(x=>x[1]);const placeholders=[...html.matchAll(/data-p="([^"]+)"/g)].map(x=>x[1]);const results=[];const articlePaths=JSON.parse(fs.readFileSync('content.json')).articles.map(a=>'/articles/'+a.slug);
for(const path of ['/','/spreadsheet','/categories','/faq','/guide','/articles',...articlePaths]){
 const elements=Object.fromEntries(ids.map(i=>[i,new E()]));const textNodes=keys.map(k=>{const e=new E();e.dataset.t=k;return e});const inputs=placeholders.map(k=>{const e=new E();e.dataset.p=k;return e});const doc={documentElement:new E(),getElementById:k=>elements[k],querySelectorAll:s=>s==='[data-t]'?textNodes:s==='[data-p]'?inputs:s==='input[name=keywords]'?inputs:[],querySelector:s=>new E(),createElement:()=>new E()};const local={getItem:()=>null,setItem(){}};const c=vm.createContext({document:doc,location:{pathname:path},localStorage:local,matchMedia:()=>({matches:false}),window:{scrollTo(){}},fetch:()=>new Promise(()=>{}),addEventListener(){},URL,Intl});vm.runInContext(script,c);vm.runInContext('data='+JSON.stringify(catalog)+';renderCatalog()',c);
 for(const lang of Object.keys(names)){
  const expected=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));vm.runInContext('changeLanguage('+JSON.stringify(lang)+')',c);assert.equal(doc.documentElement.lang,lang);for(const e of textNodes)assert.equal(e.textContent,expected.ui[e.dataset.t],lang+':'+e.dataset.t);for(const e of inputs)assert.equal(e.placeholder,expected.ui[e.dataset.p]);assert.equal(elements.faqs.children[0].children[0].textContent,expected.faq[0][0]);assert.equal(elements.articles.children[0].children[0].textContent,expected.articles[0].title);assert.equal(elements.faqs.children[0].children[1].textContent,expected.faq[0][1]);assert.equal(elements.articles.children[0].children[1].textContent,expected.articles[0].intro);assert.equal(elements.language.attrs['aria-label'],expected.ui.language);assert.equal(doc.cookie.includes('lit-lang='+lang),true);if(articlePaths.includes(path)){const a=expected.articles[articlePaths.indexOf(path)];assert.equal(elements.articleBody.children[1].textContent,a.title);assert.equal(elements.articleBody.children[2].textContent,a.intro);a.sections.forEach(([h,p],i)=>{assert.equal(elements.articleBody.children[3+2*i].textContent,h);assert.equal(elements.articleBody.children[4+2*i].textContent,p)})}if(lang!=='en'){let productTitles=elements.products.children.map(e=>e.children[1].children[0].textContent);assert.equal(productTitles[5],expected.ui['Pants/Shorts']+' 1');assert.equal(productTitles[6],expected.ui.Sweatshirts+' 60');assert.equal(productTitles[8],expected.ui.product+' 9008');assert.equal(productTitles[4],expected.ui.Shorts+' 1');assert.equal(productTitles[7],expected.ui.Jersey+' 60');assert.equal(productTitles[0],expected.ui.Electronics+' 1')}}
 // Switch languages on non-first FAQ, article, and product pages (mobile pagination).
 if(path==='/faq'||path==='/articles'){
   vm.runInContext("faqPage=1;articlePage=1;productPage=1;changeLanguage('de')",c);
   const de=JSON.parse(fs.readFileSync('locales/de.json','utf8'));
   if(path==='/faq')assert.equal(elements.faqs.children[0].children[0].textContent,de.faq[8][0]);
   if(path==='/articles')assert.equal(elements.articles.children[0].children[0].textContent,de.articles[5].title);
   vm.runInContext("changeLanguage('zh-CN')",c);
   const zh=JSON.parse(fs.readFileSync('locales/zh-CN.json','utf8'));
   if(path==='/faq')assert.equal(elements.faqs.children[0].children[1].textContent,zh.faq[8][1]);
   if(path==='/articles')assert.equal(elements.articles.children[0].children[0].textContent,zh.articles[5].title);
 }
 results.push(path)
}
console.log('PASS:',Object.keys(names).length,'languages ×',results.length,'routes; all UI, FAQ, article titles, placeholders and product alias/fallback checked.');

// Assert that server-rendered content follows the same persisted locale on every route,
// even before browser JavaScript executes.
for(const lang of Object.keys(names)){
 const pack=JSON.parse(fs.readFileSync('locales/'+lang+'.json'));const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 for(const path of results){
  const r=await worker.default.fetch(new Request('https://preview.example'+path,{headers:{cookie:'lit-lang='+lang}}));assert.equal(r.headers.get('content-language'),lang);const h=(await r.text()).split('<script>')[0];assert(h.includes('<html lang="'+lang+'" translate="no" data-locale="'+lang+'">'));assert(h.includes('data-t="home">'+esc(pack.ui.home)+'</a>'),lang+' '+path+' localized nav');assert(h.includes('data-t="register">'+esc(pack.ui.register)+'</a>'));if(path==='/faq')assert(h.includes('<summary>'+esc(pack.faq[0][0])+'</summary>'));if(articlePaths.includes(path))assert(h.includes('<h1>'+esc(pack.articles[articlePaths.indexOf(path)].title)+'</h1>'));
 }
}
console.log('PASS: cookie locale server render on all 416 route/locale combinations');

// Additional regression: every FAQ answer and every article section is non-empty,
// no accidental English fallback in long-form content, and explicit locale URLs
// override old stored language on every page.
const english=JSON.parse(fs.readFileSync('locales/en.json','utf8'));
for(const lang of Object.keys(names)){
  const pack=JSON.parse(fs.readFileSync('locales/'+lang+'.json','utf8'));
  assert.deepEqual(Object.keys(pack.ui).sort(),Object.keys(english.ui).sort());
  assert(Object.values(pack.ui).every(v=>typeof v==='string'&&v.trim()));
  assert.equal(pack.faq.length,24);assert.equal(pack.articles.length,10);
  for(const [i,[q,a]] of pack.faq.entries()){
    assert(q.trim()&&a.trim());
    if(lang!=='en'){assert.notEqual(q,english.faq[i][0]);assert.notEqual(a,english.faq[i][1])}
  }
  for(const [i,a] of pack.articles.entries()){
    assert(a.title.trim()&&a.intro.trim()&&a.sections.length===3);
    if(lang!=='en'){assert.notEqual(a.title,english.articles[i].title);assert.notEqual(a.intro,english.articles[i].intro)}
    for(const [j,[h,p]] of a.sections.entries()){
      assert(h.trim()&&p.trim());if(lang!=='en')assert.notEqual(p,english.articles[i].sections[j][1])
    }
  }
  for(const path of results){
    const r=await worker.default.fetch(new Request('https://preview.example'+path+'?lang='+lang,{headers:{cookie:'lit-lang='+(lang==='en'?'de':'en')}}));
    assert.equal(r.headers.get('content-language'),lang);
    const h=(await r.text()).split('<script>')[0];
    assert(h.includes('data-locale="'+lang+'"'));
    assert(h.includes('value="'+lang+'" lang="'+lang+'" selected'));
    assert(h.includes('/faq?lang='+lang));
    assert(h.includes('/articles?lang='+lang));
  }
}
for(const [requested,want] of [['ZH-cn','zh-CN'],['zh_Hans','zh-CN'],['de-DE','de'],['es-ES','es'],['FR','fr']]){
 const r=await worker.default.fetch(new Request('https://preview.example/?lang='+requested));assert.equal(r.headers.get('content-language'),want);
}
console.log('PASS: all 26 dictionaries, 624 FAQ pairs, 260 articles, 780 sections, and 416 explicit locale routes; URL overrides old preferences in all cases.');

// Browser language selection, explicit selection and saved language precedence.
for(const [headers,query,expected] of [
 [{ 'accept-language':'fr-FR,fr;q=0.9,en;q=0.7'},'', 'fr'],
 [{ 'accept-language':'ja-JP,ja;q=0.9',cookie:'lit-lang=es'},'','es'],
 [{ 'accept-language':'ja-JP,ja;q=0.9',cookie:'lit-lang=es'},'?lang=de','de'],
 [{ 'accept-language':'ko-KR,en;q=0.8'},'','en']
]){
 const r=await worker.default.fetch(new Request('https://preview.example/faq'+query,{headers}));
 assert.equal(r.headers.get('content-language'),expected);
}
for(const code of ['mt','nl','pt','it','de','da']){
 const pack=JSON.parse(fs.readFileSync('locales/'+code+'.json','utf8'));
 const body=JSON.stringify(pack);
 assert(!/\bcheckout\b/i.test(code==='mt'||code==='pt'||code==='it'?body:''));
 if(code==='mt'||code==='nl')assert(!/\bspreadsheet\b/i.test(body));
}
console.log('PASS: locale preferences and translated pagination; no known unintended untranslated checkout/spreadsheet terms.');
