const base='https://cnfanssp.com';
async function products(path,limit){
 try{
 const r=await fetch(base+path,{headers:{'Accept':'text/html','User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(6500)});
 if(!r.ok)return [];
 const s=await r.text(),out=[];
 for(const c of s.split(/<div class="product-card\b/).slice(1)){
 const href=c.match(/<a href="([^"]+)" class="product-image"/),img=c.match(/data-src="([^"]+)" alt="([^"]+)"/),price=c.match(/class="product-price">([^<]+)/);
 if(href&&img&&price){const url=new URL(href[1],base),image=new URL(img[1],base);if(["cnfanssp.com","www.cnfanssp.com"].includes(url.hostname)&&["cnfanssp.com","www.cnfanssp.com"].includes(image.hostname))out.push({url:url.href,image:image.href,name:img[2],price:price[1].trim()})}
 if(out.length>=limit)break;
 }return out;
 }catch{return []}
}
export default {async fetch(request){
 const url=new URL(request.url);
 const canonicalOrigin='https://fansbuyhaul.store';
 const indexPaths=['/','/catalog','/categories','/guide','/faq','/articles',...meta.articles.map(a=>'/articles/'+a.slug)];
 if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://fansbuyhaul.store/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
 if(url.pathname==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+indexPaths.map(p=>'<url><loc>'+canonicalOrigin+p+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=3600'}});
 if(url.pathname.length>1&&url.pathname.endsWith('/')&&indexPaths.includes(url.pathname.slice(0,-1)))return Response.redirect(canonicalOrigin+url.pathname.slice(0,-1)+url.search,301);
 if(url.pathname==='/api/products'){
  const live=await Promise.all(['/','/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/accessories/'].map((p,i)=>products(p,i===0?8:3)));
  const list=live.flat();const map=new Map;for(const p of list)if(!map.has(p.url))map.set(p.url,p);
  return Response.json([...map.values()].slice(0,40),{headers:{'cache-control':'public, max-age=120'}});
 }
 if(url.pathname==='/locale-bundle-v5.js')return new Response('const localeBundle='+JSON.stringify(locales).replace(/</g,'\\u003c')+';',{headers:{'content-type':'application/javascript; charset=utf-8','cache-control':'public, max-age=31536000, immutable'}});
 if(url.pathname==='/fansbuy-logo.png')return new Response(Uint8Array.from(atob(brandLogo),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public, max-age=86400'}});
 if(['/favicon.ico','/fansbuy-favicon.png'].includes(url.pathname))return new Response(Uint8Array.from(atob(brandIcon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public, max-age=86400'}});
 if(url.pathname.startsWith('/locales/')){let code=decodeURIComponent(url.pathname.slice(9,-5));if(url.pathname.endsWith('.json')&&Object.hasOwn(locales,code))return Response.json(locales[code],{headers:{'cache-control':'public, max-age=3600'}});return new Response('Not found',{status:404});}
 const i=meta.articles.findIndex(a=>url.pathname==='/articles/'+a.slug);
 if(['/','/catalog','/categories','/guide','/faq','/articles'].includes(url.pathname)||i>=0){
   const requested=(request.headers.get('cookie')||'').match(/(?:^|;\s*)fb-lang=([a-zA-Z-]+)/)?.[1];
   const lang=Object.hasOwn(locales,requested)?requested:'en',dict=locales[lang],num=Math.max(1,Number(url.searchParams.get('page'))||1),mobile=/Mobile|Android|iPhone|iPod/i.test(request.headers.get('user-agent')||'');
   const liveItems=['/','/catalog','/categories'].includes(url.pathname)?(await Promise.all(['/','/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/accessories/'].map((p,i)=>products(p,i===0?8:5)))).flat():[];
   const unique=[...new Map(liveItems.map(p=>[p.url,p])).values()]; 
   const title=(i>=0?dict['art'+i+'title']:dict[({"/catalog":"catalog","/categories":"categories","/guide":"guide","/faq":"faq","/articles":"articles"})[url.pathname]]||dict.siteTitle)+' | FansBuy';
   const description=i>=0?dict['art'+i+'p0'].slice(0,160):dict.intro;
   const seo=template.replace('__CANONICAL__',canonicalOrigin+url.pathname).replace('<html lang="en">','<html lang="'+lang+'">').replace('__TITLE__',escapeHtml(title)).replace('__DESCRIPTION__',escapeHtml(description)).replace('__MAIN__',()=>renderPage(url.pathname,dict,unique,meta,num,mobile,lang)).replace('__LANG_OPTIONS__',()=>Object.entries(languageNames).map(([code,name])=>'<option value="'+escapeHtml(code)+'"'+(code===lang?' selected':'')+'>'+escapeHtml(name)+'</option>').join('')).replace(/(data-t="([^"]+)"[^>]*>)([^<]*)/g,(_,a,k,b)=>a+escapeHtml(dict[k]||b));
   const safe=v=>JSON.stringify(v).replace(/</g,'\\u003c');
   // Embed the complete vocabulary needed on this page. No extra network request
   // or cached locale script is required to switch languages.
   const route=url.pathname;
   const relevant=k=>{
     const f=k.match(/^([qa])(\d+)$/), a=k.match(/^art(\d+)(title|p(\d+))$/);
     if(f) return route==='/faq'||(route==='/'&&(meta.latestFAQ||[0,1,2]).includes(Number(f[2])));
     if(a){const ai=Number(a[1]),summary=a[2]==='title'||a[2]==='p0';
       if(route==='/articles')return summary;
       if(i>=0)return ai===i;
       if(route==='/'||route==='/guide')return summary&&(meta.latestArticles||[0,1,2]).includes(ai);
       return false;
     }
     return true;
   };
   const pageBundle=Object.fromEntries(Object.entries(locales).map(([code,d])=>[code,Object.fromEntries(Object.entries(d).filter(([key])=>relevant(key)))]));

   const js='const localeBundle='+safe(pageBundle)+';\n'+rendererSource+'\n'+client.replace('__INITIAL__',()=>safe({dict:pageBundle[lang],lang,items:unique})).replace('__LANGNAMES__',()=>safe(languageNames)).replace('__META__',()=>safe(meta));
   return new Response(seo.replace('__CLIENT__',()=>js),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'private, no-store','vary':'Cookie'}});
 }
 return new Response('Not found',{status:404});
}};
