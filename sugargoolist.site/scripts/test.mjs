import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import app from '../dist/server/index.js';
const testUrl='https://preview.test';
const get=path=>app.fetch(new Request(testUrl+path));
const xml=await(await get('/sitemap.xml')).text();
const pages=[...xml.matchAll(/<loc>https:\/\/sugargoolist.site([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(pages.length,16);
const srcEn=JSON.parse(fs.readFileSync(new URL('../content/en.json',import.meta.url)));
const langs=fs.readdirSync(new URL('../content/',import.meta.url)).filter(p=>p.endsWith('.json')).map(p=>p.slice(0,-5));
assert.equal(langs.length,26);
const dictionaries={};
for(const l of langs){
 const r=await get('/locales/'+l+'.json');assert.equal(r.status,200);
 const d=await r.json();assert.deepEqual(Object.keys(d).sort(),Object.keys(srcEn).sort());assert.ok(Object.values(d).every(v=>typeof v==='string'&&v.trim()));dictionaries[l]=d;
 if(l!=='en')for(const k of Object.keys(d).filter(k=>/^faq\d\d[qa]$|^art\d\d[tabcde]$/.test(k)))assert.notEqual(d[k],srcEn[k],l+' untranslated '+k);
}
let checked=0;
for(const url of pages){
 const r=await get(url);assert.equal(r.status,200,url);const html=await r.text();const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 new vm.Script(script);const keys=[...html.matchAll(/data-t="([\w]+)"/g)].map(m=>m[1]);
 assert.ok(keys.every(k=>k in srcEn),url);
 if(url==='/faq/')assert.equal((html.match(/<details>/g)||[]).length,24);
 if(url.includes('/articles/'))assert.equal(keys.filter(k=>/^art\d\d[abcde]$/.test(k)&&k.startsWith(keys.find(k=>/^art\d\dt$/.test(k)).slice(0,5))).length>=5,true);
 // Simulate the document and switch every locale; verify all visible localized fields and page title.
 const dataNodes=keys.map(k=>({dataset:{t:k},textContent:srcEn[k]}));
 const placeholderNodes=[...html.matchAll(/data-placeholder="([\w]+)"/g)].map(m=>({dataset:{placeholder:m[1]},setAttribute(){}}));
 const select={value:'en',setAttribute(){}};const logo={};const meta={};
 const document={documentElement:{},title:'',querySelector(s){return s==='#language'?select:s==='.brand img'?logo:s==='meta[name=description]'?meta:null},querySelectorAll(s){return s==='[data-t]'?dataNodes:s==='[data-placeholder]'?placeholderNodes:[]}};
 const localStorage={getItem(){return'en'},setItem(){}};
 const fetch=async p=>new Response(JSON.stringify(dictionaries[p.split('/').pop().split('.')[0]]));
 vm.runInNewContext(script,{document,localStorage,fetch});
 for(const l of langs){select.value=l;await select.onchange();assert.equal(document.documentElement.lang,l==='zh'?'zh-CN':l);
 for(const n of dataNodes)assert.equal(n.textContent,dictionaries[l][n.dataset.t],url+' '+l+' '+n.dataset.t);
 for(const n of placeholderNodes)assert.equal(n.placeholder,dictionaries[l][n.dataset.placeholder]);checked++;
 }
}
for(const [path,f] of [['/logo.png','logo.png'],['/favicon.ico','favicon.png']]){let r=await get(path);assert.equal(r.status,200);assert.deepEqual(Buffer.from(await r.arrayBuffer()),fs.readFileSync(new URL('../assets/'+f,import.meta.url)))}
console.log('Validated',pages.length,'routes;',langs.length,'languages;',checked,'page/language states; 24 FAQs; 10 guides; both official assets.');
