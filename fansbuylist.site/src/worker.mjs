const ORIGIN='https://cnfanssp.com';
export function parseCatalog(html) {
 const rows=html.split(/<div class="product-card glass-card"[^>]*>/i).slice(1);
 const clean=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
 const sourceUrl=s=>{try{let u=new URL(s,ORIGIN);return ['cnfanssp.com','www.cnfanssp.com'].includes(u.hostname)&&u.protocol==='https:'?u.href:null}catch{return null}};
 return rows.map(row=>{const link=row.match(/<a href="([^"]+)" class="product-image"/i)?.[1], image=row.match(/data-src="([^"]+)"/i)?.[1],name=row.match(/<h3 class="product-name">([\s\S]*?)<\/h3>/i)?.[1],price=row.match(/<div class="product-price">([\s\S]*?)<\/div>/i)?.[1];return link&&image&&name&&price?{url:sourceUrl(link),image:sourceUrl(image),name:clean(name),price:clean(price)}:null}).filter(p=>p&&p.url&&p.image).slice(0,60);
}
export default {async fetch(request){
 const path=new URL(request.url).pathname.replace(/\/$/,'')||'/';
 const domain="https://fansbuylist.site";
 const paths=['/','/browse','/categories','/guide','/faq','/articles',...ARTICLE_ROUTES];
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain;charset=utf-8'}});
 if(path==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+domain+p+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml;charset=utf-8'}});
 if(path==='/api/catalog'){try{let r=await fetch(ORIGIN+'/AllProducts/',{headers:{Accept:'text/html'},signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error('source');let data=parseCatalog(await r.text());if(!data.length)throw Error('source format');return Response.json(data,{headers:{'Cache-Control':'public,max-age=60'}})}catch{return Response.json({error:'Source catalog unavailable'},{status:502})}}
 if(paths.includes(path)){
 const article=SEO_ARTICLES.find(a=>'/articles/'+a.slug===path);
 const titles={'/':'FansBuy List | Spreadsheet & Shopping Guides','/browse':'Browse FansBuy Product Finds','/categories':'FansBuy Product Categories','/guide':'FansBuy Shopping & QC Guide','/faq':'FansBuy Frequently Asked Questions','/articles':'FansBuy Shopping Articles & Guides'};
 const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 let html=PAGE.replace('__CANONICAL__',domain+path).replace('__TITLE__',escape(article?.title||titles[path]));
 html=html.replace('__DESCRIPTION__',escape(article?.summary||'Explore live product listings, categories and seller details from cnfanssp.com, plus FansBuy shopping guides and FAQs.'));
 if(article?.keywords)html=html.replace('</head>','<meta name="keywords" content="'+escape(article.keywords)+'"></head>');
 return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8'}});
 }
 return new Response('Not found',{status:404});
}}
