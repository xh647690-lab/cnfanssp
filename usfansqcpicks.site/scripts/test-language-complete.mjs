import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const source=fs.readFileSync(new URL('../worker/index.js',import.meta.url),'utf8');
const m=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const host='https://usfansqcpicks.site';
const langs=['en','zh','de','es','fr','it','pt','pl','nl','sv','da','fi','ro','el','cs','hu','bg','sk','hr','sl','lt','lv','et','ga','mt','ja'];
const sitemap=await(await m.default.fetch(new Request(host+'/sitemap.xml'))).text();
const paths=[...sitemap.matchAll(/<loc>https:\/\/usfansqcpicks\.site([^<]+)<\/loc>/g)].map(x=>x[1]);
assert.equal(paths.length,16);
let checked=0;
for(const code of langs){
 const locale=await(await m.default.fetch(new Request(host+'/locale.json?lang='+code))).json(),u=locale.editorial.ui;
 assert.equal(locale.editorial.faq.length,24);assert.equal(locale.editorial.articles.length,10);assert.ok(Object.values(u).every(x=>typeof x==='string'&&x.trim()));
 for(const path of paths){
   const html=await(await m.default.fetch(new Request(host+path+'?lang='+code))).text();
   const body=html.split('<script>')[0];
   assert.ok(body.includes('html lang="'+code+'"'));assert.ok(body.includes('data-u="sheet">'+u.sheet));assert.ok(body.includes('data-u="faq">'+u.faq));
   assert.ok(!body.includes('USFans Finds'));assert.ok(!body.includes('>Finds<'));assert.ok(!body.includes('>ID: 7632511460'));
   if(path==='/faq/')assert.equal((body.match(/<details id="faq-/g)||[]).length,24);
   if(path==='/guides/')assert.equal((body.match(/class="editorial-card"/g)||[]).length,10);
   checked++;
 }
 const home=await(await m.default.fetch(new Request(host+'/?lang='+code))).text();
 const script=home.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(script);
 const helper=script.slice(script.indexOf('function catalogName('),script.indexOf('function size()'));
 const context={D:locale,lang:code};vm.createContext(context);vm.runInContext(helper,context);
 for(const [raw,key] of [['Jersey-60','Jersey'],['Sneakers-100','Shoes'],['Hoodies/Sweaters','Hoodies/Sweaters'],['T-Shirts-42','T-Shirts'],['Electronics-1','Electronics'],['Jackets-2','Jackets'],['Accessories-3','Accessories']]){
   const actual=context.catalogName(raw);assert.ok(actual);if(code!=='en')assert.ok(actual.startsWith(u[key]),code+' '+raw+' '+actual);
 }
}
console.log('Passed '+checked+' language/page combinations; all 26 dictionaries, catalog labels and localized titles verified.');
