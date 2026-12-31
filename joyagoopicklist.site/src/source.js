const MAIN='https://www.cnfanssp.com', JOYA='https://joyagoo.com';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const allowedHosts=new Set(['www.cnfanssp.com','cnfanssp.com']);
function sourcePath(raw,base=MAIN){
 try{const u=new URL(decode(raw),base);return u.protocol==='https:'&&allowedHosts.has(u.hostname)?u.pathname+u.search:''}catch{return ''}
}
const plain=s=>decode(s.replace(/<[^>]*>/g,'')).replace(/\s+/g,' ').trim();
function attr(tag,name){return tag.match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')','i'))?.slice(1).find(x=>x!==undefined)||''}
function byClass(html,cls){const re=new RegExp('<([a-z][a-z0-9]*)\\b[^>]*class\\s*=\\s*["\'][^"\']*\\b'+cls+'\\b[^"\']*["\'][^>]*>([\\s\\S]*?)<\\/\\1>','i');return plain(html.match(re)?.[2]||'')}
function parseCatalog(html){
 const products=new Map();
 for(const card of html.split(/<div\b[^>]*\bclass\s*=\s*["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1)){
  const link=[...card.matchAll(/<a\b[^>]*>/gi)].map(x=>sourcePath(attr(x[0],'href'))).find(x=>/^\/AllProducts\/\d+\.html(?:\?|$)/i.test(x));
  const img=[...card.matchAll(/<img\b[^>]*>/gi)].map(x=>sourcePath(attr(x[0],'data-src')||attr(x[0],'data-original')||attr(x[0],'src'))).find(x=>x.startsWith('/uploads/'));
  const name=byClass(card,'product-name')||plain(card.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]||'');
  const price=byClass(card,'product-price').match(/\d+(?:[.,]\d+)?/)?.[0];
  if(link&&img&&name&&price&&!products.has(link))products.set(link,{path:link,image:img,name,price});
 }
 const categories=new Map();
 for(const m of html.matchAll(/(?:window\.location\.href\s*=\s*["'](\/[^"']+\/)["']|href\s*=\s*["'](\/[^"']+\/)["'])[^>]*>\s*<span\b[^>]*class=["'][^"']*\bbtn-text\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/gi)){
  const path=sourcePath(m[1]||m[2]),name=plain(m[3]);if(path&&name&&!/^\/AllProducts\/$/i.test(path))categories.set(path,{path,name});
 }
 return {products:[...products.values()].slice(0,20),categories:[...categories.values()].slice(0,20)};
}
async function source(path,validate){
 const hosts=[MAIN,'https://cnfanssp.com'];
 return Promise.any(hosts.map(async host=>{
   const r=await fetch(host+path,{signal:AbortSignal.timeout(18000),redirect:'follow',headers:{Accept:'text/html,application/xhtml+xml','Accept-Language':'en-US,en;q=0.8'}});
   if(!r.ok||!allowedHosts.has(new URL(r.url||host+path).hostname))throw Error('Source '+r.status);
   const body=await r.text(),v=validate(body);if(!v)throw Error('Unexpected CNFansSP markup');return v;
 }));
}

