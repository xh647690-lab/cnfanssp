const main='https://www.cnfanssp.com';
function parse(html){
 const re=/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)".*?<div class="product-price">([^<]+)<\/div>/gs;
 const unescape=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
 return [...html.matchAll(re)].map(m=>({url:new URL(m[1],main).href,image:new URL(m[2],main).href,name:unescape(m[3]),price:unescape(m[4])})).filter(p=>p.url.startsWith(main+'/')&&p.image.startsWith(main+'/'));
}
const slugs=['fansbuy-spreadsheet','fansbuy-weidian-link-converter','fansbuy-qc-photos','fansbuy-shipping-calculator','fansbuy-warehouse-storage','fansbuy-haul-consolidation','fansbuy-fees','fansbuy-returns-and-exchanges','fansbuy-tracking','fansbuy-sizing-guide'];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function ssr(url){
 const route=url.pathname.replace(/\/$/,'')||'/';let title='FansBuy QC Picks',body='',description='Explore real product listings from CNFansSP, then shop with FansBuy.';
 const q=Number(url.searchParams.get('page'))||1;
 if(route==='/faq'){title=CONTENT[2];let pg=Math.max(1,Math.min(3,q));body='<h1>'+esc(title)+'</h1>'+Array.from({length:8},(_,n)=>{const i=(pg-1)*8+n;return '<details class="faq-card"><summary>'+esc(CONTENT[11+2*i])+'</summary><p>'+esc(CONTENT[12+2*i])+'</p></details>'}).join('');description='Answers to FansBuy shopping, QC, shipping, storage and returns questions.'}
 else if(route==='/articles'){title='FansBuy articles and buying guides';let pg=Math.max(1,Math.min(2,q));body='<h1>'+esc(title)+'</h1>'+slugs.slice((pg-1)*5,pg*5).map((slug,n)=>'<a class="article-card" href="/articles/'+slug+'"><h3>'+esc(CONTENT[59+((pg-1)*5+n)*4])+'</h3></a>').join('');description=CONTENT[3]}
 else if(route==='/guide'||route.startsWith('/articles/')){let i=route==='/guide'?0:slugs.indexOf(route.split('/')[2]);if(i<0)return null;title=CONTENT[59+i*4];description=CONTENT[60+i*4];body='<h1>'+esc(title)+'</h1>'+[1,2,3].map(j=>'<p class="article-para">'+esc(CONTENT[59+i*4+j])+'</p>').join('')}
 else if(route==='/spreadsheet')title='FansBuy Spreadsheet';else if(route==='/categories')title='FansBuy Product Categories';else if(route!=='/')return null;
 let page=PAGE.replace('<title>FansBuy QC Picks</title>','<title>'+esc(title)+'</title>').replace('content="Explore the FansBuy shopping spreadsheet with real listings from CNFansSP."','content="'+esc(description)+'"').replace('__SSR__',body).replace('__CANONICAL__','https://fansbuyqcpicks.store'+route+(q>1&&['/faq','/articles'].includes(route)?'?page='+q:''));
 if(body)page=page.replace('id="editorialPage" class="editorial hide"','id="editorialPage" class="editorial"').replace('<main id="home">','<main id="home" class="hide">');
 return page
}
export default {async fetch(req){
 const url=new URL(req.url);
 if(url.pathname==='/api/products'){
   try{const r=await fetch(main+'/',{headers:{'Accept':'text/html','User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('source '+r.status);const items=parse(await r.text());if(!items.length)throw Error('source format changed');return Response.json(items,{headers:{'Cache-Control':'no-store'}})}catch{return Response.json({error:'CNFansSP unavailable'},{status:503});}
 }
 if(url.pathname==='/brand.svg')return new Response(LOGO,{headers:{'Content-Type':'image/svg+xml','Cache-Control':'public,max-age=86400'}});
 if(url.pathname==='/favicon.ico')return new Response(Uint8Array.from(atob(ICON),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/png'}});
 if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://fansbuyqcpicks.store/sitemap.xml\n',{headers:{'Content-Type':'text/plain'}});
 if(url.pathname==='/sitemap.xml'){const pages=['/','/spreadsheet','/categories','/guide','/faq','/faq?page=2','/faq?page=3','/articles','/articles?page=2',...slugs.map(s=>'/articles/'+s)];return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>https://fansbuyqcpicks.store'+p+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml;charset=utf-8'}})}
 const page=ssr(url);if(page===null)return new Response('Not found',{status:404});
 return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8'}});
}};
