import app from './worker.js';
globalThis.fetch=async()=>new Response('<div class="product-card"><a href="/AllProducts/6667.html"><img data-src="/images/a.jpg" alt="sample"></a><h3>Test product</h3></div>');
const url='https://sugargooselect.site';
const xml=await (await app.fetch(new Request(url+'/sitemap.xml'))).text();
const routes=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const html=await (await app.fetch(new Request(url))).text();
const locales=[...html.matchAll(/<option value="([a-z]+)"/g)].map(m=>m[1]);
for(const route of routes)for(const lang of locales){const res=await app.fetch(new Request(route+'?lang='+lang));if(res.status!==200||!(await res.text()).includes('<html lang="'+lang+'"'))throw Error(route+lang);}
console.log(routes.length, 'routes;', locales.length, 'languages;', routes.length*locales.length, 'render tests');
