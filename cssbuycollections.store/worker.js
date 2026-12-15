const origin='https://www.cnfanssp.com';
const clean=s=>s?.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').trim()||'';
const own=(s)=>{try{const u=new URL(s,origin);return /^(www\.)?cnfanssp\.com$/.test(u.hostname)&&u.protocol==='https:'?u.href:null}catch{return null}};
function parse(html){const cards=html.split(/<div\b[^>]*class=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/i).slice(1);return cards.map(c=>{const url=own(c.match(/href=["']([^"']*\/AllProducts\/\d+\.html)["']/i)?.[1]);const name=clean(c.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]);const image=own(c.match(/data-src=["']([^"']+)["']/i)?.[1]);const price=clean(c.match(/class=["'][^"']*product-price[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)?.[1]);return {url,name,image,price}}).filter(p=>p.url&&p.name)}
export default{async fetch(request,env={}){const u=new URL(request.url),p=u.pathname;const headers={'X-Content-Type-Options':'nosniff'};if(p==='/api/catalog'){try{const upstream=await fetch(origin+'/',{signal:AbortSignal.timeout(9000)});if(!upstream.ok)throw Error();const items=parse(await upstream.text());if(!items.length)throw Error();return Response.json({items},{headers:{...headers,'Cache-Control':'public,max-age=120'}})}catch{return Response.json({items:[]},{status:503,headers})}}if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://cssbuycollections.store/sitemap.xml\n',{headers:{'Content-Type':'text/plain;charset=utf-8'}});if(p==='/sitemap.xml'){const urls=Object.keys(pages).filter(x=>!x.includes('?'));return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(x=>'<url><loc>https://cssbuycollections.store'+x+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml;charset=utf-8'}})}const n=Number(u.searchParams.get('page'));const key=(n>1&&['/faq/','/guides/'].includes(p))?p+'?page='+n:p;const html=pages[key]||pages[p];if(html)return new Response(productionPage(localizedPage(html,request),key,env),{headers:{...headers,'Content-Type':'text/html;charset=utf-8','Cache-Control':'private, no-store','Vary':'Cookie'}});if(!assets[p])return new Response('Not found',{status:404});return new Response(assets[p],{headers:{...headers,'Content-Type':p.endsWith('.css')?'text/css;charset=utf-8':p.endsWith('.json')?'application/json;charset=utf-8':'text/javascript;charset=utf-8'}})}};

function getLocale(request){const m=(request.headers.get('Cookie')||'').match(/(?:^|;\s*)cssbuy_locale=([^;]+)/);let code='en';try{code=decodeURIComponent(m?.[1]||'en')}catch{}return Object.hasOwn(ui,code)?code:'en'}
const escHtml=value=>String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function localizedPage(html,request){
 const code=getLocale(request),d=ui[code],words=JSON.parse(assets['/locales/'+code+'.json']);
 const page=html.match(/data-page="([^"]+)"/)?.[1]||'home';
 html=html.replace('<html lang="en">','<html lang="'+code+'">');
 // Every localized element contains only text; preserve its tag and attributes.
 html=html.replace(/(<([a-z][a-z0-9]*)\b[^>]*\bdata-k="([^"]+)"[^>]*>)[^<]*(<\/\2>)/gi,(m,open,tag,key,close)=>open+escHtml(d[key]??'')+close);
 html=html.replace(/(<([a-z][a-z0-9]*)\b[^>]*\bdata-text="(\d+)"[^>]*>)[^<]*(<\/\2>)/gi,(m,open,tag,key,close)=>open+escHtml(words[Number(key)])+close);
 html=html.replace(/(data-placeholder="([^"]+)"\s+placeholder=")[^"]*"/g,(_,a,key)=>a+escHtml(d[key])+'"');
 html=html.replace('aria-label="CSSBuy Catalog"','aria-label="'+escHtml('CSSBuy '+d.catalog)+'"');
 const options=localeOptions.map(([k,name])=>'<option value="'+k+'"'+(k===code?' selected':'')+'>'+escHtml(name)+'</option>').join('');
 html=html.replace('<select id="language" aria-label="Language"></select>','<select id="language" aria-label="'+escHtml(d.language)+'">'+options+'</select>');
 const idx=Number(html.match(/data-desc-index="(-?\d+)"/)?.[1]??-1),desc=idx>=0?words[idx]:d.intro;
 html=html.replace(/(<meta name="description" content=")[^"]*"/,(_,a)=>a+escHtml(desc)+'"');
 const h=html.match(/<h1 data-text="(\d+)">/),n=Number(new URL(request.url).searchParams.get('page'));
 const title=page==='article'&&h?words[Number(h[1])]+' | CSSBuy '+d.catalog:'CSSBuy '+(page==='faq'?d.faq:page==='guides'?d.guides:page==='categories'?d.categories:d.catalog)+(n>1?' · '+n:'');
 return html.replace(/<title>[^<]*<\/title>/,'<title>'+escHtml(title)+'</title>');
}

function productionPage(html,key,env){
 const canonical='https://cssbuycollections.store'+key;
 const ga=/^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID||'')?env.GA_MEASUREMENT_ID:'';
 const gsc=/^[A-Za-z0-9_-]+$/.test(env.GSC_VERIFICATION||'')?env.GSC_VERIFICATION:'';
 const bing=/^[A-Za-z0-9]+$/.test(env.BING_VERIFICATION||'')?env.BING_VERIFICATION:'';
 const tags='<link rel="canonical" href="'+canonical+'">'+(gsc?'<meta name="google-site-verification" content="'+gsc+'">':'')+(bing?'<meta name="msvalidate.01" content="'+bing+'">':'')+(ga?'<script async src="https://www.googletagmanager.com/gtag/js?id='+ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+ga+'");</script>':'');
 return html.replace('</head>',tags+'</head>');
}
