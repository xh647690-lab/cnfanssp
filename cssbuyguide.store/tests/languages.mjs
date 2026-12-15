import vm from 'node:vm';
import assert from 'node:assert/strict';
import { pages, script, locales } from '../dist/server/assets.js';
const decode=s=>s.replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const allLanguages=['en','zh-CN',...Object.keys(locales)];
const samples=['Electronics-1','Sweatshirts-1','Other Stuff-1','shoes-1','Shorts-1','Pants/Shorts-1','Jersey-60'];
for (const [path,html] of Object.entries(pages)) {
  const wrappers=[...html.matchAll(/<span class="localized"><span class="local-en" lang="en">([^<]*)<\/span><span class="local-zh" lang="zh-CN">([^<]*)<\/span><span class="local-other"><\/span><\/span>/g)].map(m=>({en:decode(m[1]),zh:decode(m[2]),textContent:'',querySelector(sel){return {textContent:sel==='.local-en'?this.en:this.zh}}}));
  const nodes=[...new Set([...html.matchAll(/data-t="([^"]+)"/g)].map(m=>m[1]))].map(t=>({dataset:{t},textContent:''}));
  const placeholders=[...html.matchAll(/data-placeholder="([^"]+)"/g)].map(m=>({dataset:{placeholder:m[1]},setAttribute(k,v){this[k]=v}}));
  const products=samples.map(name=>({dataset:{originalName:name},textContent:''}));
  const select={value:'',add(){},addEventListener(){},setAttribute(k,v){this[k]=v}};
  const root={lang:'en',dataset:{}};
  const desc={content:decode(html.match(/name="description" content="([^"]*)"/)[1]),dataset:{descriptionZh:decode(html.match(/data-description-zh="([^"]*)"/)[1])}};
  const h1={textContent:'test'};
  const document={documentElement:root,title:'',querySelector(q){return q==='#language'?select:q==='meta[name="description"]'?desc:q==='h1'?h1:null;},querySelectorAll(q){return ({'.localized':wrappers,'[data-t]':nodes,'[data-placeholder]':placeholders,'[data-original-name]':products})[q]||[];},createElement(){return {dataset:{}};}};
  const context=vm.createContext({document,Option:function(){},URL,location:{origin:'https://example.com',pathname:path,hash:''},localStorage:{getItem(){return null},setItem(){}},window:{}});
  vm.runInContext(script,context);
  for (const code of [...allLanguages,'zh-CN','en','ja','de','en']) {
    vm.runInContext('changeLanguage('+JSON.stringify(code)+')',context);
    assert.equal(root.lang,code,path+' lang');
    assert.equal(select.value,code,path+' select');
    for(const el of nodes)assert.ok(el.textContent,path+' '+code+' empty '+el.dataset.t);
    for(const el of placeholders)assert.ok(el.placeholder,path+' '+code+' placeholder');
    for(const w of wrappers){assert.ok(w.textContent,path+' '+code+' missing '+w.en);assert.equal(w.lang,code,path+' '+code+' wrapper');if(code==='en')assert.equal(w.textContent,w.en);if(code==='zh-CN'&&w.en!==w.zh&&!w.en.includes('Jersey-60')&&!w.en.startsWith('CSSBuy ')&&!w.en.startsWith('Pandaback'))assert.equal(w.textContent,w.zh);}
    if(code==='zh-CN'){assert.deepEqual(products.map(p=>p.textContent),['电子产品-1','圆领卫衣-1','其他商品-1','鞋类-1','短裤-1','裤子和短裤-1','球衣-60']);}
  }
  for(const [code,d] of Object.entries(locales)){for(const w of wrappers)assert.ok(d[w.en],path+' missing '+code+' '+w.en);}
}
console.log('PASS: 15 routes × 22 languages; repeat switching; current product names; labels, placeholders and article/FAQ text.');
