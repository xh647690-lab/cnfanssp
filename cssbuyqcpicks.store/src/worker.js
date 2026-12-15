const productionOrigin = 'https://cssbuyqcpicks.store';
const source = 'https://www.cnfanssp.com';
const example = '/AllProducts/6667.html';
const register = 'https://www.cssbuy.com/login/register?pageType=create';
const extensions = { '/style.css': [1,'text/css'], '/app.js': [2,'text/javascript'] };
const paths = new Set(['/','/catalog/','/categories/','/faq/','/guides/','/register/']);

const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function sourceUrl(value,base=source) {
  if (!value) return '';
  try {
    const url = new URL(value,base);
    if (url.protocol === 'https:' && !url.port && !url.username && !url.password &&
        (url.hostname === 'cnfanssp.com' || url.hostname.endsWith('.cnfanssp.com'))) return url.href;
  } catch {}
  return '';
}

async function upstream(host) {
  const requestUrl = new URL('/',host);
  const signal = AbortSignal.timeout(11000);
  const read = url => fetch(url,{ signal, redirect:'manual', headers:{Accept:'text/html'} });
  let response = await read(requestUrl);
  if (response.status >= 300 && response.status < 400) {
    const target = sourceUrl(response.headers.get('location'),requestUrl);
    await response.body?.cancel();
    if (!target || new URL(target).pathname !== '/') throw new Error('Unrecognized catalog redirect');
    response = await read(target);
  }
  if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) {
    await response.body?.cancel();
    throw new Error('Catalog HTTP '+response.status);
  }
  return response.text();
}

const tag = /<[^>]*>/g;
function clean(value) {
  const entities = {amp:'&',nbsp:' ',quot:'"',apos:"'",lt:'<',gt:'>'};
  return (value || '').replace(tag,'').replace(/&(amp|nbsp|quot|apos|lt|gt);/g,(_,key)=>entities[key]).trim();
}
function attribute(html,key) {
  return html.match(new RegExp('(?:^|\\s)'+key+'=["\']([^"\']*)["\']','i'))?.[1];
}

function parseCatalog(html) {
  const categories = [...html.matchAll(/<a\b([^>]*\bclass=["'][^"']*\bcategory-item\b[^"']*["'][^>]*)>([\s\S]*?)<\/a>/gi)]
    .map(([,attrs,body]) => ({href:sourceUrl(attribute(attrs,'href')),name:clean(body.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1])}))
    .filter(({href,name}) => href && name);
  const products = html.split(/<div\b[^>]*\bclass=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/i).slice(1)
    .map(body => {
      const link = body.match(/<a\b([^>]*\bclass=["'][^"']*\bproduct-image\b[^"']*["'][^>]*)>\s*<img\b([^>]+)>/i);
      const href = sourceUrl(attribute(link?.[1] || '','href'));
      const image = sourceUrl(attribute(link?.[2] || '','data-src') || attribute(link?.[2] || '','src'));
      const name = clean(attribute(link?.[2] || '','alt') || body.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]);
      const price = clean(body.match(/<[^>]+\bclass=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([^<]*)/i)?.[1]);
      return {href,image,name,price};
    })
    .filter(({href,name}) => href && name && /^\/AllProducts\/\d+\.html$/i.test(new URL(href).pathname));
  if (!products.length || !categories.length) throw new Error('Catalog did not contain the expected listings and categories');
  const sample = products.find(item => new URL(item.href).pathname === example) ?? null;
  return {categories,products:products.slice(0,24),sample};
}

function localText(english) {
  return '<span data-local-text="'+escape(english)+'">'+escape(english)+'</span>';
}
function navLinks(base,total,current) {
  return '<div class="subnav">'+Array.from({length:total},(_,index) => {
    const page = index+1;
    const href = page === 1 ? base : base+'?page='+page;
    return '<a class="page-link" href="'+href+'"'+(current===page?' aria-current="page"':'')+'>'+page+'</a>';
  }).join('')+'</div>';
}
function guideCard(guide) {
  return '<a class="editorial-card" href="/guides/'+guide.meta[0]+'/"><strong>'+localText(...guide.title)+'</strong></a>';
}
function faqCard(row,index) {
  const page = Math.floor(index/6)+1;
  return '<a class="editorial-card" href="/faq/'+(page===1?'':'?page='+page)+'#'+row[0]+'"><strong>'+localText(row[1],row[3])+'</strong></a>';
}
function homeEditorial() {
  return '<section class="listing"><div class="section-head"><h2 data-i="faq">FAQ</h2><a href="/faq/" data-i="seeAll">See all</a></div><div class="editorial-grid">'+editorial.faq.slice(0,3).map(faqCard).join('')+'</div></section>'+
    '<section class="listing"><div class="section-head"><h2 data-i="guides">Guides</h2><a href="/guides/" data-i="seeAll">See all</a></div><div class="editorial-grid">'+editorial.guides.slice(0,3).map(guideCard).join('')+'</div></section>';
}
function faqPage(queryPage) {
  const page = Math.min(4,Math.max(1,Number.parseInt(queryPage,10)||1));
  return '<section class="editorial-section"><h1 data-i="faq">FAQ</h1>'+
    '<p>'+localText('Find answers about product links, orders, QC and shipping.','查询商品链接、下单、质检和物流问题。')+'</p>'+
    editorial.faq.slice((page-1)*6,page*6).map(row =>
      '<details id="'+row[0]+'"><summary>'+localText(row[1],row[3])+'</summary><p class="answer">'+localText(row[2],row[4])+'</p></details>').join('')+
    navLinks('/faq/',4,page)+'</section>';
}
function guidesPage() {
  return '<section class="editorial-section"><h1 data-i="guides">Guides</h1>'+
    '<p>'+localText('Guides to finding a seller listing, ordering on CSSBuy and preparing a parcel.','从查找原商品、在 CSSBuy 下单到准备包裹的实用指南。')+'</p>'+
    '<div class="editorial-grid">'+editorial.guides.map(guideCard).join('')+'</div></section>';
}
function articlePage(guide) {
  return '<section class="editorial-section"><div class="section-head"><a href="/guides/" data-i="guides">Guides</a></div>'+
    '<h1>'+localText(...guide.title)+'</h1><p>'+localText(...guide.intro)+'</p><article>'+
    guide.body.map((row,index)=>(index%2===0?'<h2>':'<p>')+localText(...row)+(index%2===0?'</h2>':'</p>')).join('')+
    '<div class="source-links">'+guide.meta.slice(2).map(address =>
      '<a href="'+escape(address)+'" rel="noopener">'+escape(new URL(address).hostname)+'</a>').join('')+'</div></article></section>';
}
function registerPage() {
  return '<section class="editorial-section register-page"><h1 data-i="register">Register</h1><p>'+
    localText('Continue to the official CSSBuy account form. The registration URL has no prefilled invitation code.','接下来会打开 CSSBuy 官网账号表单。此注册链接未预填邀请码。')+
    '</p><a href="'+register+'" class="button" data-i="register">Register</a></section>';
}

export { parseCatalog };
export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const {pathname} = url;
    if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
    const production = url.origin === productionOrigin;
    const headers = production ? {} : {'x-robots-tag':'noindex, follow'};
    const send = (body,type,status=200,extra={}) => new Response(request.method==='HEAD'?null:body,{
      status,headers:{...headers,'content-type':type,...extra}
    });
    if (pathname==='/robots.txt') {
      return send('User-agent: *\nAllow: /\n'+(production ? 'Sitemap: '+productionOrigin+'/sitemap.xml\n' : ''),'text/plain; charset=utf-8');
    }
    if (pathname==='/sitemap.xml') {
      const pages = [...paths,...editorial.guides.map(({meta})=>'/guides/'+meta[0]+'/')];
      return send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
        pages.map(path=>'<url><loc>'+productionOrigin+path+'</loc></url>').join('')+'</urlset>','application/xml; charset=utf-8');
    }
    const brandIndex = pathname==='/cssbuy-logo.svg'?3:pathname==='/favicon.ico'?4:null;
    if (brandIndex) return send(Uint8Array.from(atob(assets[brandIndex]),char=>char.charCodeAt(0)),
      brandIndex===3?'image/svg+xml':'image/x-icon',200,{'cache-control':'public, max-age=86400'});
    if (pathname==='/catalog-data.json') {
      try {
        const data = await Promise.any([source,'https://cnfanssp.com'].map(host => upstream(host).then(parseCatalog)));
        return send(JSON.stringify(data),'application/json',200,{'cache-control':'public, max-age=60'});
      } catch (error) {
        console.error('CNFansSP:',error.errors?.map(item=>item.message).join('; ') || error.message);
        return send('{"error":"source unavailable"}','application/json',502);
      }
    }
    const asset = extensions[pathname];
    if (asset) return send(assets[asset[0]],asset[1]+'; charset=utf-8');
    const normalized = pathname.endsWith('/') ? pathname : pathname+'/';
    const guide = editorial.guides.find(item=>normalized==='/guides/'+item.meta[0]+'/');
    if (!paths.has(normalized) && !guide) return send('Page not found','text/plain; charset=utf-8',404);
    if (pathname!==normalized) return Response.redirect(new URL(normalized+url.search,url),308);
    const content = guide ? articlePage(guide) : ({
      '/':homeEditorial,'/faq/':()=>faqPage(url.searchParams.get('page')),'/guides/':guidesPage,'/register/':registerPage
    })[normalized]?.() ?? '';
    const title = guide ? guide.title[0]+' · CSSBuy' : {'/faq/':'CSSBuy FAQ','/guides/':'CSSBuy Guides','/categories/':'CSSBuy Categories','/catalog/':'CSSBuy Catalog','/register/':'Register on CSSBuy'}[normalized];
    let page=assets[0].replace('<!-- editorial -->',()=>content);
    if (title) page=page.replace('<title>CSSBuy Spreadsheet</title>',()=>'<title>'+escape(title)+'</title>');
    if (guide) page=page.replace(/<meta name="description" content="[^"]*">/,()=>'<meta name="description" content="'+escape(guide.intro[0])+'">');
    const canonical = productionOrigin+normalized+(normalized==='/faq/' && /^[2-4]$/.test(url.searchParams.get('page') ?? '') ? '?page='+url.searchParams.get('page') : '');
    let head = '<link rel="canonical" href="'+canonical+'">';
    if (!production) head += '<meta name="robots" content="noindex, follow">';
    const measurement = env.GA4_MEASUREMENT_ID;
    if (production && /^G-[A-Z0-9]{6,20}$/.test(measurement)) {
      head += '<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script>'+
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",'+JSON.stringify(measurement)+');</script>';
    }
    page = page.replace('<!-- production head -->',()=>head);
    return send(page,'text/html; charset=utf-8');
  }
};
