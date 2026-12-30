const BASE='https://www.cnfanssp.com';
const decode=s=>String(s??'').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').trim();
const attr=(s,k)=>s.match(new RegExp('(?:^|\\s)'+k+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','i'))?.[1];
function sourceUrl(s){if(!s)return '';try{const u=new URL(decode(s),BASE);return u.protocol==='https:'&&['www.cnfanssp.com','cnfanssp.com'].includes(u.hostname)?u.href:''}catch{return ''}}
export function parseCatalog(html){
 const categories=[...html.matchAll(/window\.location\.href='(\/[^']+\/)'">\s*<span class="btn-text">([^<]+)/g)].map(([,path,name])=>({url:sourceUrl(path),name:decode(name)})).filter(x=>x.url&&x.name);
 const products=[];const seen=new Set();
 for(const card of html.split(/<div\b[^>]*class=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1)){
  const path=card.match(/\/AllProducts\/\d+\.html/i)?.[0],img=card.match(/<img\b[^>]*>/i)?.[0],name=decode(card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1]),price=decode(card.match(/<[^>]*class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1]);
  if(path&&name&&!seen.has(path)){seen.add(path);products.push({url:sourceUrl(path),image:sourceUrl(img&&(attr(img,'data-src')||attr(img,'data-original')||attr(img,'src'))),name,price})}
 }
 return {categories,products:products.slice(0,20)};
}
