import { pages, script, locales, logo, icon } from './assets.js';

const origin = 'https://www.cnfanssp.com';
const hosts = new Set(['cnfanssp.com','www.cnfanssp.com']);
const categoryPaths = ['shoes','t-shirts','hoodies-sweaters','jackets','pants-shorts','accessories','headwear','short-sets','electronics','other-stuff','jersey'];
const categories = categoryPaths.map((path,labelIndex)=>({url:new URL('/'+path+'/',origin).href,labelIndex}));
function clean(value='') {
  return value.replace(/<[^>]*>/g,'').replace(/&(amp|quot|apos|lt|gt|nbsp|#39);/gi, (_, entity) => ({
    amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ','#39':"'",
  })[entity.toLowerCase()]).trim();
}
function attr(tag,key) {
  return tag?.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'))?.slice(1).find(x=>x!==undefined);
}
function ownUrl(value,base) {
  try {
    const url = new URL(clean(value),base);
    if (url.protocol === 'https:' && hosts.has(url.hostname) && !url.username && !url.password) return url;
  } catch {}
  return null;
}

function getSearch(html,base) {
  for (const form of html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form\s*>/gi)) {
    const action = attr(form[1],'action');
    const url = action ? ownUrl(action,base) : null;
    if (!url || !/search/i.test(url.pathname) || /^post$/i.test(attr(form[1],'method')??'')) continue;
    let name;
    const hidden = {};
    for (const [input] of form[2].matchAll(/<input\b[^>]*>/gi)) {
      const field = attr(input,'name');
      const type = attr(input,'type');
      if (!field) continue;
      if (type === 'hidden') hidden[field] = clean(attr(input,'value'));
      else if (type === 'search' || /^(q|keyword|keywords)$/i.test(field)) name = field;
    }
    if (name) return {url:url.href,name,hidden};
  }
  return null;
}

function structuredListings(html,base) {
  const cards = [...html.matchAll(/<div\b[^>]*class=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi)];
  const listings = new Map();
  cards.forEach((card,index)=>{
    const block=html.slice(card.index,cards[index+1]?.index??card.index+7500);
    const links=[...block.matchAll(/<a\b[^>]*>/gi)];
    const url=links.map(([tag])=>ownUrl(attr(tag,'href'),base)).find(link=>link && /^\/AllProducts\/\d+\.html$/i.test(link.pathname));
    const name=clean(block.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]);
    if (!url || !name || listings.has(url.pathname)) return;
    const photo=block.match(/<img\b[^>]*>/i)?.[0];
    const image=ownUrl(attr(photo,'data-src')||attr(photo,'src'),base);
    const raw=clean(block.match(/<div\b[^>]*\bproduct-price\b[^>]*>([\s\S]*?)<\/div>/i)?.[1]);
    const price=/^\d+(?:\.\d+)?$/.test(raw)?Number(raw):null;
    listings.set(url.pathname,{url:url.href,name,price,image:image?.href??null});
  });
  return [...listings.values()];
}

function findListings(html,base) {
  const listings = new Map();
  const headings = [...html.matchAll(/<h[23]\b[^>]*>([\s\S]{1,500}?)<\/h[23]>/gi)];
  headings.forEach((heading,index)=>{
    const previous = headings[index-1];
    const left = Math.max(previous ? previous.index+previous[0].length : 0, heading.index-1500);
    const right = Math.min(headings[index+1]?.index??html.length,heading.index+1400);
    const before = html.slice(left,heading.index);
    const after = html.slice(heading.index,right);
    const candidates = [...before.matchAll(/<a\b[^>]*>/gi)].reverse().concat([...after.matchAll(/<a\b[^>]*>/gi)]);
    const links = candidates.map(([a])=>ownUrl(attr(a,'href'),base)).filter(url=>url && /^\/AllProducts\/\d+\.html$/i.test(url.pathname));
    const name = clean(heading[1]);
    if (!name || name.length>130 || !links.length || /^(related products|latest products|all products)$/i.test(name)) return;
    const url = links.find(link => {
      return false;
    }) ?? links.find(link=>!listings.has(link.pathname));
    if (!url || listings.has(url.pathname)) return;
    const imageTags = [...before.matchAll(/<img\b[^>]*>/gi)].reverse();
    const image = imageTags.map(([tag])=>ownUrl(attr(tag,'data-src')||attr(tag,'src'),base))
      .find(candidate=>candidate && /^\/uploads\//i.test(candidate.pathname));
    
    listings.set(url.pathname,{
      url:url.href,name,price:null,image:image?.href??null,
    });
  });
  return [...listings.values()];
}

async function catalog() {
  const results = await Promise.allSettled(['/AllProducts/','/'].map(async path => {
    const url = origin + path;
    const response = await fetch(url, {signal:AbortSignal.timeout(6000)});
    if(!response.ok) throw new Error('Source unavailable');
    const html = await response.text();
    const structured = structuredListings(html,response.url||url);
    const items=structured.length ? structured : findListings(html,response.url||url);
    return items.filter(item=>item.image && item.name);
  }));
  const unique = new Map();
  for(const result of results) if(result.status==='fulfilled') for(const item of result.value) unique.set(item.url,item);
  if(!unique.size) throw new Error('Source listings unavailable');
  return [...unique.values()].slice(0,12);
}

const headers = {'X-Content-Type-Options':'nosniff'};
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (Object.hasOwn(pages, path)) return new Response(pages[path], {headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
    if (Object.hasOwn(pages, path+'/')) return Response.redirect(new URL(path+'/',url),308);
    const localeMatch = /^\/locale\/([a-z]{2})\.json$/.exec(path);
    if (localeMatch && Object.hasOwn(locales,localeMatch[1])) {
      return Response.json(locales[localeMatch[1]], {headers:{...headers,'Cache-Control':'max-age=300'}});
    }
    switch (path) {
      case '/robots.txt': return new Response('User-agent: *\nAllow: /\nSitemap: https://cssbuyguide.store/sitemap.xml\n',{headers:{...headers,'Content-Type':'text/plain; charset=utf-8'}});
      case '/sitemap.xml': return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(pages).map(p=>'<url><loc>https://cssbuyguide.store'+p+'</loc></url>').join('')+'</urlset>',{headers:{...headers,'Content-Type':'application/xml; charset=utf-8'}});
      case '/logo.png': return new Response(Uint8Array.from(atob(logo), c=>c.charCodeAt(0)), {headers:{...headers,'Content-Type':'image/png'}});
      case '/favicon.ico': return new Response(Uint8Array.from(atob(icon), c=>c.charCodeAt(0)), {headers:{...headers,'Content-Type':'image/x-icon'}});
      case '/app.js': return new Response(script, {headers:{...headers, 'Content-Type':'text/javascript; charset=utf-8'}});
      case '/catalog.json':
        try {
          return Response.json(await catalog(), {headers:{...headers,'Cache-Control':'no-store'}});
        } catch {
          return Response.json({error:'Catalog unavailable'}, {status:502,headers:{...headers,'Cache-Control':'no-store'}});
        }
      default: return new Response('Not found', {status:404,headers});
    }
  }
};
