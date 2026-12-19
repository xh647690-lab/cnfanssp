import assert from 'node:assert/strict';
import vm from 'node:vm';
import app from './dist/server/index.js';
import fs from 'node:fs';
const E=JSON.parse(fs.readFileSync('content/translations.json','utf8'));
const langs=Object.keys(E);
const paths=['/','/spreadsheet','/categories','/guide','/faq','/articles','/articles/spreadsheet-search','/articles/registration-first-order','/articles/weidian-taobao-1688-links','/articles/qc-photos','/articles/shipping-cost','/articles/size-guide','/articles/haul-planning','/articles/parcel-tracking','/articles/fansbuy-vs-cnfans-kakobuy','/articles/returns-refunds'];
function decode(s){return s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')}
for(const p of paths){
 const html=await(await app.fetch(new Request('https://test.example'+p))).text();
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const maps={},listeners={};for(const [attr,key] of [['data-e','e'],['data-t','t'],['data-product','product'],['data-product-alt','productAlt'],['data-placeholder','placeholder'],['data-ep','ep']]){maps['['+attr+']']=[...html.matchAll(new RegExp('\\b'+attr+'="([^"]*)"','g'))].map(m=>({dataset:{[key]:decode(m[1])},setAttribute(k,v){this[k]=v}}))}
 const sel={value:'en',setAttribute(k,v){this[k]=v},addEventListener(k,fn){listeners[k]=fn}};
 const meta={setAttribute(k,v){this[k]=v}}, storage={};
 const document={documentElement:{lang:'en'},querySelector(q){if(q==='#language')return sel;if(q==='meta[name=description]')return meta;return null},querySelectorAll(q){return maps[q]||[]},getElementById(){return null}};
 const ctx=vm.createContext({document,window:{},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},location:{hash:''},matchMedia:()=>({matches:false})});
 vm.runInContext(script,ctx);
 for(const l of langs){sel.value=l;listeners.change();assert.equal(document.documentElement.lang,l,p);assert.equal(storage.fansbuyLanguage,l);assert.ok(document.cookie.includes('fansbuyLanguage='+l));for(const el of maps['[data-e]'])assert.equal(el.textContent,E[l][el.dataset.e],p+' '+l+' '+el.dataset.e);for(const el of maps['[data-t]'])assert.ok(el.textContent,p+' '+l);for(const el of maps['[data-product]'])assert.ok(el.textContent,p+' '+l);for(const el of maps['[data-placeholder]'])assert.ok(el.placeholder);for(const el of maps['[data-ep]'])assert.equal(el.placeholder,E[l][el.dataset.ep]);assert.ok(meta.content,p+' '+l);}
 const zh=await(await app.fetch(new Request('https://test.example'+p,{headers:{Cookie:'fansbuyLanguage=zh'}}))).text();assert.match(zh,/<html lang="zh"/);assert.match(zh,/<option value="zh" selected>/);assert.match(zh,/首页/);if(p==='/')assert.match(zh,/>球衣-60</);
 console.log('PASS 24 live switch simulations and cookie render:',p)
}
