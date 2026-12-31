import worker from './worker.mjs';
const s=await worker.fetch(new Request('https://joyagoolist.store/sitemap.xml'));const xml=await s.text();
const paths=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);if(paths.length!==56||new Set(paths).size!==56)throw Error('Invalid sitemap');
let n=0;
for(const path of paths.filter(p=>p.includes('/articles/')&&!p.endsWith('/articles/'))){for(const lang of ['en','es','zh','de','ja']){const r=await worker.fetch(new Request(path+'?lang='+lang));const t=await r.text();if(r.status!==200||!t.includes('<html lang="'+lang+'"')||!t.includes('class="reading"'))throw Error(path+' '+lang);if(lang==='ja'&&(!t.includes('翻訳準備中')||r.headers.get('X-Robots-Tag')!=='noindex, follow'))throw Error('fallback');if(['en','es','zh'].includes(lang)&&r.headers.get('X-Robots-Tag')!=='index, follow')throw Error('index');n++}}
console.log('sitemap paths',paths.length,'article detail requests',n);
