import translations from './translations.js';
import {articles,questions,faqSource} from './content.js';
const origin = 'https://www.cnfanssp.com';
const locales = {
en:'Search|Categories|Product catalog|View details|Register|Shop on CNShopper|Catalog supplied by CNFansSP|Catalog temporarily unavailable',
zh:'搜索|商品分类|商品目录|查看详情|注册|前往 CNShopper 购买|商品数据来自 CNFansSP|商品目录暂时无法加载',
de:'Suchen|Kategorien|Produktkatalog|Details ansehen|Registrieren|Bei CNShopper einkaufen|Katalog von CNFansSP|Katalog vorübergehend nicht verfügbar',
es:'Buscar|Categorías|Catálogo de productos|Ver detalles|Registrarse|Comprar en CNShopper|Catálogo de CNFansSP|Catálogo temporalmente no disponible',
fr:'Rechercher|Catégories|Catalogue de produits|Voir les détails|S’inscrire|Acheter sur CNShopper|Catalogue fourni par CNFansSP|Catalogue temporairement indisponible',
it:'Cerca|Categorie|Catalogo prodotti|Vedi dettagli|Registrati|Acquista su CNShopper|Catalogo fornito da CNFansSP|Catalogo temporaneamente non disponibile',
pt:'Pesquisar|Categorias|Catálogo de produtos|Ver detalhes|Cadastrar-se|Comprar na CNShopper|Catálogo fornecido pela CNFansSP|Catálogo temporariamente indisponível',
pl:'Szukaj|Kategorie|Katalog produktów|Zobacz szczegóły|Zarejestruj się|Kup w CNShopper|Katalog od CNFansSP|Katalog chwilowo niedostępny',
nl:'Zoeken|Categorieën|Productcatalogus|Details bekijken|Registreren|Winkelen op CNShopper|Catalogus van CNFansSP|Catalogus tijdelijk niet beschikbaar',
sv:'Sök|Kategorier|Produktkatalog|Visa detaljer|Registrera dig|Handla på CNShopper|Katalog från CNFansSP|Katalogen är tillfälligt otillgänglig',
da:'Søg|Kategorier|Produktkatalog|Se detaljer|Registrer dig|Køb på CNShopper|Katalog fra CNFansSP|Kataloget er midlertidigt utilgængeligt',
fi:'Hae|Luokat|Tuoteluettelo|Katso tiedot|Rekisteröidy|Osta CNShopperissa|Luettelo CNFansSP:ltä|Luettelo ei ole tilapäisesti saatavilla',
cs:'Hledat|Kategorie|Katalog produktů|Zobrazit podrobnosti|Registrovat se|Nakupovat na CNShopper|Katalog od CNFansSP|Katalog je dočasně nedostupný',
ro:'Caută|Categorii|Catalog de produse|Vezi detalii|Înregistrează-te|Cumpără pe CNShopper|Catalog furnizat de CNFansSP|Catalog temporar indisponibil',
el:'Αναζήτηση|Κατηγορίες|Κατάλογος προϊόντων|Προβολή λεπτομερειών|Εγγραφή|Αγορά στο CNShopper|Κατάλογος από το CNFansSP|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος',
hu:'Keresés|Kategóriák|Termékkatalógus|Részletek|Regisztráció|Vásárlás a CNShopperen|Katalógus a CNFansSP-től|A katalógus átmenetileg nem érhető el',
bg:'Търсене|Категории|Продуктов каталог|Виж подробности|Регистрация|Пазарувай в CNShopper|Каталог от CNFansSP|Каталогът временно е недостъпен',
sk:'Hľadať|Kategórie|Katalóg produktov|Zobraziť detaily|Registrácia|Nakupovať na CNShopper|Katalóg od CNFansSP|Katalóg je dočasne nedostupný',
hr:'Pretraži|Kategorije|Katalog proizvoda|Prikaži detalje|Registracija|Kupuj na CNShopperu|Katalog s CNFansSP-a|Katalog je privremeno nedostupan',
sl:'Iskanje|Kategorije|Katalog izdelkov|Poglej podrobnosti|Registracija|Nakup na CNShopperju|Katalog s CNFansSP|Katalog je trenutno nedosegljiv',
ja:'検索|カテゴリー|商品カタログ|詳細を見る|新規登録|CNShopperで購入|商品データ提供元 CNFansSP|カタログを一時的に利用できません',
ko:'검색|카테고리|상품 카탈로그|상세 보기|가입|CNShopper에서 구매|상품 데이터 제공 CNFansSP|카탈로그를 일시적으로 사용할 수 없습니다',
};
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
async function source(path) {
  const response = await fetch(origin + path, {signal:AbortSignal.timeout(6500)});
  if (!response.ok) throw new Error('Catalog unavailable');
  return response.text();
}
const absolute = url => new URL(url,origin).href;
const localized = text => '<span data-copy>'+escape(text.trim())+'</span>';
const label = (i,tag='span') => '<'+tag+' data-i="'+i+'">'+locales.en.split('|')[i]+'</'+tag+'>';
const links = {'/': 'Home', '/catalog/': 'Catalog', '/categories/': 'Categories', '/faq/': 'FAQ', '/guides/': 'Guides'};
const icon = 'https://api.cnshopper.com/storage/admin/20260323-LXIFltkjsB35tcs5.png';
const logo = 'https://cnshopper.com/assets/images/footer/v2/brand-logo.png';
const categoryLinks = categories => categories.map(([,url,name])=>'<a href="'+escape(absolute(url))+'">'+localized(name)+'</a>').join('') || label(7);
const articleLink = ([slug,title]) => '<a class="tile" href="/guides/'+slug+'/">'+localized(title)+'</a>';
const questionList = rows => rows.map(([q,a])=>'<details><summary>'+localized(q)+'</summary><p>'+localized(a)+'</p></details>').join('');
const sourceLink = url => '<p><a class="reference" href="'+escape(url)+'"><span data-copy>Reference</span></a></p>';
const siteOrigin = 'https://cnshopperdeals.store';
const sitemapPath = '/sitemap.xml';

export default {async fetch(request, env = {}) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/?$/, '/');
  if (url.pathname === sitemapPath) {
    const entries = [...Object.keys(links), ...articles.map(([slug]) => '/guides/' + slug + '/')];
    const xml = entries.map(entry => '<url><loc>' + siteOrigin + entry + '</loc></url>').join('');
    return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + xml + '</urlset>', {
      headers: {'content-type': 'application/xml; charset=utf-8'}
    });
  }
  if (url.pathname === '/robots.txt') {
    return new Response('User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + sitemapPath + '\n');
  }
  const measurementId = /^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID || '') ? env.GA_MEASUREMENT_ID : '';
  const analytics = measurementId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}');</script>` : '';
  const article = articles.find(([slug])=>path==='/guides/'+slug+'/');
  if (!(path in links) && !article) return new Response('Not found',{status:404});
  const faqPageSize = 6;
  const faqPageCount = Math.ceil(questions.length / faqPageSize);
  const page = Math.min(faqPageCount, Math.max(1, parseInt(url.searchParams.get('page'), 10) || 1));
  const firstQuestion = (page - 1) * faqPageSize;
  const [upstreamHome, detail] = await Promise.allSettled([(path==='/'||path==='/categories/')?source('/'):Promise.resolve(''),(path==='/'||path==='/catalog/')?source('/AllProducts/6667.html'):Promise.resolve('')]);
  const categories = [...(upstreamHome.value??'').matchAll(/href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)];
  const products = [...(detail.value??'').matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">[\s\S]*?data-src="(\/uploads\/[^"]+)"[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>/g)].slice(0,8);
  const card = ([,url,img,name]) => `<article><a href="${escape(absolute(url))}"><img loading="lazy" src="${escape(absolute(img))}" alt="${escape(name.trim())}" data-product-alt></a><div><b>${localized(name)}</b><a href="${escape(absolute(url))}">${label(3)}</a></div>${url.endsWith('/6667.html')?'<a class="buy" href="https://cnshopper.com/goods/detail?keyword=7632511460&amp;platform=weidian">'+label(5)+'</a>':''}</article>`;
  const catalog = '<section><h2 data-i="2">Product catalog</h2><div class="grid">'+(products.map(card).join('')||label(7))+'</div><p><a class="reference" href="'+origin+'/AllProducts/">CNFansSP</a></p></section>';
  const group = '<section><h2 data-i="1">Categories</h2><div class="chips">'+categoryLinks(categories)+'</div></section>';
  const search = '<form action="'+origin+'/search.html"><input name="keywords" required placeholder="Search" aria-label="Search"><button>'+label(0)+'</button></form>';
  const pagination = '<nav class="pagination" aria-label="FAQ pages">'+Array.from({length: faqPageCount}, (_, index) => index + 1).map(n=>'<a href="/faq/?page='+n+'"'+(page===n?' aria-current="page"':'')+'>'+n+'</a>').join('')+'</nav>';
  const home = '<section class="hero"><h1 data-i="2">Product catalog</h1>'+search+'</section>'+group+catalog+
    '<section class="editorial"><div><h2><a href="/faq/"><span data-copy>FAQ</span></a></h2>'+questions.slice(-3).reverse().map(([q],i)=>'<a class="tile" href="/faq/?page='+Math.ceil((questions.length-i)/faqPageSize)+'#faq-'+(questions.length-i)+'">'+localized(q)+'</a>').join('')+'</div><div><h2><a href="/guides/"><span data-copy>Guides</span></a></h2>'+articles.slice(-3).reverse().map(articleLink).join('')+'</div></section>';
  const current = {
    '/':home,
    '/catalog/':search+catalog,
    '/categories/':group,
    '/faq/':'<section class="reading"><h1><span data-copy>FAQ</span></h1>'+questionList(questions.slice(firstQuestion, firstQuestion + faqPageSize)).replace(/<details>/g,((n)=>(()=>'<details id="faq-'+(++n)+'">'))(firstQuestion))+pagination+sourceLink(faqSource)+'</section>',
    '/guides/':'<section class="reading"><h1><span data-copy>CNShopper Guides</span></h1><div class="guide-list">'+articles.map(articleLink).join('')+'</div></section>'
  }[path];
  const articlePage = article ? '<article class="reading guide"><a class="reference" href="/guides/"><span data-copy>Guides</span></a><h1>'+localized(article[1])+'</h1>'+article[3].split('|').map(p=>'<p>'+localized(p)+'</p>').join('')+sourceLink(article[4])+'</article>' : '';
  const body = articlePage || current;
  const sharedCopy = ['Home','FAQ','Guides','Language','FAQ pages',links[path]];
  // Product names supplied by CNFansSP may have a numeric listing suffix.
  const catalogNames = [...categories, ...products.map(([, url, img, name]) => [null, url, name])]
    .map(([, , name]) => name.trim());
  const catalogBases = catalogNames.map(name => name.replace(/[-–]\s*\d+$/, ''));
  const pageTranslations = Object.fromEntries(Object.entries(translations).map(([code, dictionary]) => [
    code, Object.fromEntries(Object.entries(dictionary).filter(([original]) =>
      sharedCopy.includes(original) || catalogBases.includes(original) || body.includes('>'+escape(original)+'</span>')))
  ]));
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${siteOrigin + path}"><link rel="icon" href="${icon}"><title>${escape(article?.[1]??links[path])} · CNShopper</title>${analytics}<style>
  *{box-sizing:border-box}body{margin:0;background:#f7f7fb;color:#15273a;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header{background:white;border-bottom:1px solid #dce4eb}nav,main,footer{max-width:1180px;margin:auto;padding:18px 24px}nav{display:flex;align-items:center;gap:20px;flex-wrap:wrap}nav strong{margin-right:auto;font-size:23px;letter-spacing:-.04em}select,input,button{font:inherit}select{max-width:145px;padding:8px;border:1px solid #bdcbd9;border-radius:8px;background:white}.button,button{display:inline-block;border:0;border-radius:8px;background:#fbd46b;color:#1b2634;padding:12px 16px;font-weight:750;cursor:pointer}.hero{background:#18213a;color:white;border-radius:21px;padding:clamp(24px,6vw,76px);margin:15px 0 34px}.hero p{color:#b8cfdf;margin:0}.hero h1{font-size:clamp(38px,7vw,75px);line-height:1.02;margin:10px 0 25px;letter-spacing:-.054em}form{display:flex;gap:8px;max-width:650px}input{border:0;border-radius:8px;padding:14px;flex:1;min-width:0}h2{font-size:28px;letter-spacing:-.035em}.chips{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:35px}.chips a,article{background:#fff;border:1px solid #dce4eb;border-radius:11px}.chips a{padding:9px 13px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:15px}article{overflow:hidden}article img{display:block;width:100%;aspect-ratio:1.25;object-fit:contain;background:#edf1f5}article div{display:grid;gap:8px;padding:14px}article div a,.buy{color:#185773}.buy{display:block;margin:0 14px 14px}footer{color:#42596d;padding-block:32px}@media(max-width:500px){nav,main,footer{padding-inline:14px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}nav>a:not(.button){display:none}}
  header img{width:137px;max-height:44px;object-fit:contain;object-position:left}nav .brand{margin-right:auto;display:flex;align-items:center}nav .brand img{display:block}nav a[aria-current],.pagination a[aria-current]{font-weight:800;color:#185773}.editorial,.guide-list{display:grid;grid-template-columns:1fr 1fr;gap:14px}.tile,details{display:block;background:white;border:1px solid #dce4eb;border-radius:10px;padding:12px 16px;margin-bottom:8px}.reading{max-width:740px;margin:20px auto;line-height:1.6}.reading h1{font-size:clamp(28px,5vw,44px);line-height:1.1}.reading p{margin-block:12px}.pagination{padding-left:0}.reference{color:#185773;text-decoration:underline}summary{cursor:pointer}main>form{margin-top:12px}@media(max-width:600px){nav{gap:10px}nav>a:not(.button){display:inline-flex}header nav section{width:100%;order:2;display:flex;gap:12px;flex-wrap:wrap}header img{width:108px}.guide-list,.editorial{grid-template-columns:1fr}.guide-list{gap:0}article div{padding:9px}.grid{gap:8px}}
  .guide{padding:clamp(18px,4vw,34px)}.guide p{max-width:66ch}.editorial h2{margin-bottom:12px}.guide-list .tile{margin:0}.pagination a{min-width:40px;text-align:center;border:1px solid #dce4eb;border-radius:8px;padding:7px;background:white}.tile:hover,summary:hover{color:#185773}@media(max-width:600px){.hero{margin:8px 0 20px}.hero h1{font-size:clamp(34px,8vw,49px);margin-bottom:16px}.chips{margin-bottom:22px}.reading{margin-block:6px;line-height:1.5}.guide-list{gap:7px}.tile,details{padding:10px 12px}.editorial{gap:4px}footer{padding-block:16px}}
  </style><header><nav><a class="brand" href="/" aria-label="CNShopper"><img src="${logo}" alt="CNShopper"></a><section>${Object.entries(links).map(([href,name])=>'<a href="'+href+'"'+(href===path?' aria-current="page"':'')+'>'+(href==='/catalog/'?label(2):href==='/categories/'?label(1):localized(name))+'</a> ').join('')}</section><select id="language" aria-label="Language"></select><a class="button" href="https://cnshopper.com/register">${label(4)}</a></nav></header><main>${body}</main><footer>${label(6)} · <a href="${origin}/">CNFansSP</a></footer><script>
  const translations=${JSON.stringify(locales)};
  const copy=${JSON.stringify(pageTranslations).replace(/</g,'\\u003c')};
  const elements=Array.from(document.querySelectorAll('[data-copy]'),element=>[element,element.textContent]);
  const productImages=Array.from(document.querySelectorAll('[data-product-alt]'),image=>[image,image.alt]);
  const title=document.title;
  const titleText=title.replace(/ · CNShopper$/, '');
  const aria=Array.from(document.querySelectorAll('[aria-label]'),element=>[element,element.getAttribute('aria-label')]);
  const language=document.querySelector('#language');
  Object.keys(translations).forEach(code=>language.add(new Option(new Intl.DisplayNames([code],{type:'language'}).of(code),code)));
  function render(code) {
    const words = translations[code].split('|');
    const dictionary = copy[code] || {};
    const translate = text => {
      if (Object.hasOwn(dictionary, text)) return dictionary[text];
      const listing = text.match(/^(.*?)([-–]\\s*\\d+)$/);
      return listing && Object.hasOwn(dictionary, listing[1])
        ? dictionary[listing[1]] + listing[2]
        : text;
    };
    document.documentElement.lang = code;
    language.value = code;
    for (const [element, text] of elements) element.textContent = translate(text);
    for (const [image, text] of productImages) image.alt = translate(text);
    for (const [element, text] of aria) element.setAttribute('aria-label', translate(text));
    document.title = (titleText === 'Catalog' ? words[2] : titleText === 'Categories' ? words[1] : translate(titleText)) + ' · CNShopper';
    for (const element of document.querySelectorAll('[data-i]')) element.textContent = words[element.dataset.i];
    const input = document.querySelector('input');
    if (input) {
      input.placeholder = words[0];
      input.setAttribute('aria-label', words[0]);
    }
  }
  let code='en';try{const saved=localStorage.getItem('locale');if(Object.hasOwn(translations,saved))code=saved}catch{}render(code);
  const target=document.getElementById(location.hash.slice(1));if(target?.tagName==='DETAILS')target.open=true;language.onchange=()=>{render(language.value);try{localStorage.setItem('locale',language.value)}catch{}};
  </script></html>`,{headers:{'content-type':'text/html;charset=utf-8'}});
}};
