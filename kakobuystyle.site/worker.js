const base='https://www.cnfanssp.com';
const paths={'Shoes':'/shoes/','Sweatshirts':'/hoodies-sweaters/','T-Shirts':'/t-shirts/','Jackets':'/jackets/','Pants/Shorts':'/pants-shorts/','Headwear':'/headwear/','Accessories':'/accessories/','Short Sets':'/short-sets/','Electronics':'/electronics/','Other Stuff':'/other-stuff/','Jersey':'/jersey/'};
function safe(path){const u=new URL(path,base);if(u.origin!==base&&u.origin!=='https://cnfanssp.com')throw Error('Unexpected data origin');return u.href}
function parse(html){for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{const d=JSON.parse(m[1]);if(d['@type']!=='ItemList')continue;return d.itemListElement.flatMap(x=>{try{const p=x.item;if(!p?.image||!p?.name||!p?.offers||!x.url)return [];return [{name:p.name,image:safe(p.image),url:safe(x.url),price:String(p.offers.price),currency:p.offers.priceCurrency||''}]}catch{return []}})}catch{}}return []}
async function read(path){try{const r=await fetch(base+path,{headers:{'Accept':'text/html','User-Agent':'Mozilla/5.0 (compatible; DirectoryPreview/1.0)'},signal:AbortSignal.timeout(14000)});if(!r.ok)throw Error('Source unavailable');return parse(await r.text())}catch{return []}}
export default {async fetch(request,env){
const url=new URL(request.url);
if(url.pathname==='/api/catalog'){
 const [products,...groups]=await Promise.all([read('/AllProducts/'),...Object.values(paths).map(read)]);
 const categories=Object.fromEntries(Object.keys(paths).map((k,i)=>[k,groups[i][0]||null]));
 return Response.json({products,categories},{headers:{'Cache-Control':'no-store'}});
}
const res=await env.ASSETS.fetch(request);
if(!res.headers.get('content-type')?.includes('text/html')||res.status!==200)return res;
const g=env.GA4_MEASUREMENT_ID;
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
let extra='';
if(env.GSC_VERIFICATION)extra+='<meta name="google-site-verification" content="'+escape(env.GSC_VERIFICATION)+'">';
if(env.BING_VERIFICATION)extra+='<meta name="msvalidate.01" content="'+escape(env.BING_VERIFICATION)+'">';
if(typeof g==='string'&&/^G-[A-Z0-9]+$/.test(g))extra+='<script async src="https://www.googletagmanager.com/gtag/js?id='+g+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+g+'");</script>';
if(!extra)return res;
return new HTMLRewriter().on('head',{element(e){e.append(extra,{html:true})}}).transform(res);
}};
