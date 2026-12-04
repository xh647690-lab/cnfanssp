import { localizedFaq, guideLocale, chromeText, catalogText, categoryLabel, productLabel } from "./locales.mjs";
import { workflow, freight, guideData, questions as englishQuestions } from "./editorial.mjs";
const site = "https://rizzitgopicks.beauty";
const origin = "https://cnfanssp.com";
const detail = origin + "/AllProducts/6667.html";
const agent = "https://rizzitgo.com/";
const logo = "https://cdn.rizzitgoo.com/commons/logo.png";
const words = {
  en: ["Categories","Latest products","Register","Browse products","Find products for RizzitGO","Search the CNFansSP catalog and open seller details and QC photos.","Search by name or product ID","Search","View details","Open sample in RizzitGO","Catalog temporarily unavailable. Open CNFansSP to browse."],
  zh: ["商品分类","最新商品","注册","浏览商品","查找 RizzitGO 商品","搜索 CNFansSP 商品目录，查看商品详情和 QC 照片。","输入商品名称或商品 ID","搜索","查看详情","在 RizzitGO 打开示例商品","暂时无法加载商品目录，可前往 CNFansSP 浏览。"],
  es: ["Categorías","Últimos productos","Registrarse","Ver productos","Encuentra productos para RizzitGO","Busca en CNFansSP y consulta los detalles y las fotos de control de calidad.","Nombre o ID del producto","Buscar","Ver detalles","Abrir ejemplo en RizzitGO","Catálogo temporalmente no disponible. Visita CNFansSP."],
  de: ["Kategorien","Neueste Produkte","Registrieren","Produkte ansehen","Produkte für RizzitGO finden","Durchsuche CNFansSP und sieh dir Produktdetails und QC-Fotos an.","Produktname oder Artikel-ID","Suchen","Details ansehen","Beispiel in RizzitGO öffnen","Katalog vorübergehend nicht verfügbar. Öffne CNFansSP."],
  fr: ["Catégories","Derniers produits","S’inscrire","Voir les produits","Trouvez des produits pour RizzitGO","Recherchez sur CNFansSP et consultez les détails et les photos QC.","Nom ou ID du produit","Rechercher","Voir les détails","Ouvrir l’exemple sur RizzitGO","Catalogue temporairement indisponible. Consultez CNFansSP."]
};
const languages = {en:"English",zh:"简体中文",es:"Español",de:"Deutsch",fr:"Français"};
const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
function sourceUrl(value) {
  try {
    if (!value) return "";
    const url = new URL(value, origin);
    return url.protocol === "https:" && ["cnfanssp.com","www.cnfanssp.com"].includes(url.hostname) ? url.href : "";
  } catch { return ""; }
}

async function catalog() {
  const response = await fetch(origin, {signal: AbortSignal.timeout(7000)});
  if (!response.ok) throw new Error("Catalog request failed");
  const categories = [];
  const products = [];
  const readText = (selector, list, key) => rewriter.on(selector, {
    text(chunk) {
      const item = list.at(-1);
      if (item) item[key] = (item[key] ?? "") + chunk.text;
    }
  });
  const rewriter = new HTMLRewriter()
    .on(".category-grid a.category-item", {element(el) {categories.push({url:sourceUrl(el.getAttribute("href"))});}})
    .on(".products-carousel .product-card", {element() {products.push({});}})
    .on(".products-carousel .product-card a.product-image", {element(el) {products.at(-1).url = sourceUrl(el.getAttribute("href"));}})
    .on(".products-carousel .product-card a.product-image img", {element(el) {products.at(-1).image = sourceUrl(el.getAttribute("data-src") || el.getAttribute("src"));}});
  readText(".category-grid .category-item h3", categories, "name");
  readText(".products-carousel .product-card .product-title h3", products, "name");
  await rewriter.transform(response).arrayBuffer();
  return {categories:categories.filter(x => x.url && x.name?.trim()),products:products.filter(x => x.url && x.name?.trim()).slice(0,12)};
}

const styles = `*{box-sizing:border-box}body{margin:0;color:#1d2529;background:#f6f7f4;font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header{background:#fff;border-bottom:1px solid #dde2df}nav,main,footer{max-width:1200px;margin:auto;padding:0 24px}nav{min-height:74px;display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding-block:12px}.brand{font-size:24px;font-weight:900;letter-spacing:-.06em;margin-right:auto}.brand b{color:#087252}select,input,button{font:inherit}select{background:#fff;border:1px solid #cbd4cd;border-radius:8px;padding:7px;color:inherit}.button,button{display:inline-block;background:#b8f57a;color:#103125;font-weight:750;border:0;border-radius:8px;padding:10px 16px;cursor:pointer}.hero{background:#103931;color:white;border-radius:24px;padding:clamp(24px,6vw,76px);margin-top:28px}.hero h1{font-size:clamp(34px,6vw,74px);line-height:1.04;letter-spacing:-.045em;margin:0;max-width:820px}.hero p{color:#d2e3dd;margin:20px 0}.search{display:flex;max-width:650px;gap:8px}.search input{width:100%;min-width:0;padding:12px;border:0;border-radius:8px}.sample{display:flex;gap:16px;flex-wrap:wrap;margin-top:20px;color:#dcf5de}.section{margin:30px 0}.heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px}h2{margin:0 0 14px;font-size:27px;letter-spacing:-.035em}.categories{display:flex;gap:9px;flex-wrap:wrap}.categories a{padding:9px 14px;background:#fff;border:1px solid #dce4df;border-radius:8px;font-weight:600}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}article{background:#fff;border:1px solid #dce4df;border-radius:12px;overflow:hidden}article a{display:block;padding-bottom:14px}article h3,article span{margin:8px 12px}article span{color:#09654b}img{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#eef1ef}footer{padding-block:24px;color:#52625b}@media(max-width:700px){nav,main,footer{padding-inline:14px}nav{gap:10px}.navlink{display:none}.hero{margin-top:15px;border-radius:14px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.heading{align-items:start}h2{font-size:22px}}`;
const labels = {
  en:["Home","FAQ","Guides","All questions","All guides","Previous","Next","Sources","Related guides","English guides and answers","Open RizzitGO"],
  zh:["首页","常见问题","购物指南","查看全部问题","查看全部指南","上一页","下一页","资料来源","相关指南","指南与问答正文为英文","打开 RizzitGO"],
  es:["Inicio","Preguntas frecuentes","Guías","Todas las preguntas","Todas las guías","Anterior","Siguiente","Fuentes","Guías relacionadas","Guías y respuestas en inglés","Abrir RizzitGO"],
  de:["Startseite","FAQ","Ratgeber","Alle Fragen","Alle Ratgeber","Zurück","Weiter","Quellen","Weitere Ratgeber","Ratgeber und Antworten auf Englisch","RizzitGO öffnen"],
  fr:["Accueil","FAQ","Guides","Toutes les questions","Tous les guides","Précédent","Suivant","Sources","Guides associés","Guides et réponses en anglais","Ouvrir RizzitGO"]
};
const extraStyles = `
.brand{display:block;width:134px;height:42px;overflow:hidden;position:relative;flex:none;margin-right:auto}
.brand img{position:absolute;width:179px;height:auto;aspect-ratio:auto;max-width:none;left:-22px;top:50%;transform:translateY(-50%);background:none}
nav{column-gap:17px}.navlinks{display:flex;gap:14px;flex-wrap:wrap}.navlinks a[aria-current]{font-weight:750;color:#09654b}
.reading{max-width:800px;padding-bottom:24px}.reading h1{margin:24px 0 9px;line-height:1.12;font-size:clamp(32px,5vw,52px);letter-spacing:-.045em}
.reading h2{margin:20px 0 4px;font-size:22px}.reading p{margin:5px 0 15px}.reading a,.section .heading a,.pagination a{color:#09654b}
.guide-list{display:grid;gap:8px}.guide-card,details{background:white;border:1px solid #dce4df;border-radius:10px;padding:11px 14px}
.guide-card{display:block}.guide-card strong{display:block}.guide-card small, .muted{color:#52625b}.guide-card small{font-size:14px}
details summary{font-weight:650;cursor:pointer}details p{margin:8px 0 0!important}
.editorial{display:grid;grid-template-columns:1fr 1fr;gap:18px}.editorial .heading{align-items:start}.editorial h2{margin-bottom:8px}
.pagination{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:14px}.pagination a,.pagination span{border:1px solid #dce4df;background:white;border-radius:8px;padding:5px 9px}.pagination [aria-current]{border-color:#09654b;font-weight:750}
.catalog-page{padding-bottom:24px}.categories a{overflow-wrap:anywhere}.grid article h3{font-size:16px;overflow-wrap:anywhere}
@media(max-width:700px){
nav{gap:9px;padding-block:8px}.navlinks{order:2;width:100%;justify-content:space-between;padding:6px 0 1px;gap:7px;font-size:14px}.brand{width:115px}.brand img{width:152px;left:-19px}
.hero{padding:21px}.hero p{margin:12px 0}.sample{margin-top:12px;gap:6px 13px;font-size:14px}.section{margin:22px 0}
.grid img{aspect-ratio:4/3}.editorial{grid-template-columns:1fr;gap:13px}.reading h2{font-size:20px}.reading h1{margin-top:18px}
}
`;

function localized(lang, path = "") {
  return (lang === "en" ? "/" : "/" + lang + "/") + path;
}

function pagination(base, number, count, l) {
  const link = (n, label) => `<a href="${base}${n === 1 ? "" : "?page="+n}">${label}</a>`;
  return `<div class="pagination">${number>1?link(number-1,l[5]):""}
    ${Array.from({length:count},(_,i)=> i+1===number ? `<span aria-current="page">${i+1}</span>` :link(i+1,i+1)).join("")}
    ${number<count?link(number+1,l[6]):""}</div>`;
}

function render(lang, path, number, data, guide, measurement) {
  const t = words[lang].map(escape);
  const l = labels[lang];
  const route = pathname => localized(lang, pathname);
  const faqLink = route("faq/");
  const guidesLink = route("guides/");
  const categoriesLink = route("categories/");
  const productsLink = route("products/");
  const mainLink = origin + "/AllProducts/";
  const questions = localizedFaq[lang] ?? englishQuestions;
  const guides = guideData.map(item => guideLocale(item,lang));
  const c = chromeText[lang];
  const numbers = questions.map((_,i)=>i);
  const lastQuestions = numbers.slice(-3).reverse();
  const faqCard = index => {
    const [question,answer] = questions[index];
    return `<details id="question-${index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`;
  };
  const faqTeaser = i => `<a class="guide-card" href="${faqLink}?page=${Math.floor(i/6)+1}#question-${i+1}"><strong>${escape(questions[i][0])}</strong></a>`;
  const guideCard = ([slug,title,description], teaser=false) => `<a class="guide-card" href="${guidesLink}${slug}/"><strong>${escape(title)}</strong>${teaser?"":`<small>${escape(description)}</small>`}</a>`;
  const categoryCards = data.categories.map(x => `<a href="${escape(x.url)}">${escape(categoryLabel(x.name.trim(),lang))}</a>`).join("");
  const categoryList = categoryCards ? `<div class="categories">${categoryCards}</div>` : `<p>${t[10]}</p><a href="${mainLink}">${t[3]}</a>`;
  const productGrid = items => items.length ? `<div class="grid">${items.map(x=>`<article><a href="${escape(x.url)}">${x.image ? `<img src="${escape(x.image)}" alt="" loading="lazy">` : ""}<h3>${escape(productLabel(x.name.trim(),lang))}</h3><span>${t[8]}</span></a></article>`).join("")}</div>` : `<p>${t[10]}</p>`;
  const search = `<form class="search" action="${origin}/index.php"><input type="hidden" name="m" value="home"><input type="hidden" name="c" value="Search"><input type="hidden" name="a" value="lists"><input name="keywords" aria-label="${t[6]}" placeholder="${t[6]}" required><button>${t[7]}</button></form>`;
  const heading = (title,url,label) => `<div class="heading"><h2>${title}</h2><a href="${url}">${label}</a></div>`;
  let title = c[0];
  let description = words[lang][5];
  let content;
  if (guide) {
    const [,name,summary,sections,source] = guideLocale(guide,lang);
    title = name;
    description = summary;
    content = `<main class="reading"><h1>${escape(name)}</h1><div><p>${escape(summary)}</p>
      ${sections.map(([h,p])=>`<section><h2>${escape(h)}</h2><p>${escape(p)}</p></section>`).join("")}</div>
      <p>${l[7]} · <a href="${escape(source)}">${escape(new URL(source).hostname)}</a> · <a href="${workflow}">RizzitGO</a></p>
      <p><a href="${guidesLink}">${l[4]}</a></p></main>`;
  } else if (path === "faq/") {
    title = l[1];
    description = questions[0][1];
    content = `<main class="reading"><h1>${title}</h1><div class="guide-list">${numbers.slice((number-1)*6,number*6).map(faqCard).join("")}</div>
      ${pagination(faqLink,number,Math.ceil(questions.length/6),l)}<p><a href="${workflow}">RizzitGO · ${c[5]}</a> · <a href="${freight}">${catalogText[lang][0]}</a></p></main>`;
  } else if (path === "guides/") {
    title = l[2];
    description = guides[0][2];
    content = `<main class="reading"><h1>${title}</h1><div class="guide-list">${guides.slice((number-1)*5,number*5).map(item=>guideCard(item)).join("")}</div>${pagination(guidesLink,number,2,l)}</main>`;
  } else if (path === "categories/") {
    title = words[lang][0];
    content = `<main class="reading"><h1>${t[0]}</h1>${categoryList}</main>`;
  } else if (path === "products/") {
    title = words[lang][1];
    content = `<main class="catalog-page"><div class="hero"><h1>${t[1]}</h1><p>${t[5]}</p>${search}</div><section class="section">${heading(t[1],mainLink,t[3])}
      ${productGrid(data.products.slice((number-1)*6,number*6))}${data.products.length>6?pagination(productsLink,number,2,l):""}</section></main>`;
  } else {
    content = `<main><section class="hero"><h1>${t[4]}</h1><p>${t[5]}</p>${search}<div class="sample"><a href="${detail}">ID7632511460 · ${t[8]}</a><a href="${agent}">${l[10]}</a></div></section>
      <section class="section">${heading(t[0],categoriesLink,t[0])}${categoryList}</section>
      <section class="section">${heading(t[1],productsLink,t[3])}${productGrid(data.products.slice(0,6))}</section>
      <section class="section editorial"><div>${heading(l[1],faqLink,l[3])}<div class="guide-list">${lastQuestions.map(faqTeaser).join("")}</div></div>
      <div>${heading(l[2],guidesLink,l[4])}<div class="guide-list">${guides.slice(0,3).map(item=>guideCard(item,true)).join("")}</div></div></section></main>`;
  }
  const nav = [["",l[0]],["categories/",t[0]],["products/",t[3]],["faq/",l[1]],["guides/",l[2]]];
  const alternate = code => localized(code,path)+(number>1?"?page="+number:"");
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <link rel="canonical" href="${site}${alternate(lang)}">${Object.keys(languages).map(code=> `<link rel="alternate" hreflang="${code}" href="${site}${alternate(code)}">`).join("")}
    ${measurement ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : ""}<meta name="description" content="${escape(description)}"><title>${escape(title)}${path?" | "+c[0]:""}</title>
    <link rel="icon" type="image/png" href="${agent}favicon.png"><style>${styles}${extraStyles}</style></head><body>
    <header><nav><a href="${route("")}" class="brand"><img src="${logo}" width="1980" height="1080" alt="RizzitGO"></a>
    <div class="navlinks">${nav.map(([url,label])=>`<a href="${route(url)}"${url===path?' aria-current="page"':""}>${label}</a>`).join("")}</div>
    <select aria-label="${c[2]}" onchange="location.assign(this.value)">${Object.entries(languages).map(([code,label])=>`<option value="${alternate(code)}" ${code===lang?"selected":""}>${label} · ${code.toUpperCase()}</option>`).join("")}</select>
    <a class="button" href="${agent}">${t[2]}</a></nav></header>
    ${content}<footer><a href="${origin}">CNFansSP</a> · RizzitGO ${catalogText[lang][1]}</footer>
    <script>function showQuestion(){var target=document.getElementById(location.hash.slice(1));if(target instanceof HTMLDetailsElement)target.open=true}showQuestion();addEventListener('hashchange',showQuestion)</script></body></html>`;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt") return new Response("User-agent: *\nAllow: /\nSitemap: "+site+"/sitemap.xml\n",{headers:{"Content-Type":"text/plain; charset=utf-8"}});
    if (url.pathname === "/sitemap.xml") {
      const paths = ["","categories/","products/","faq/","guides/",...guideData.map(([slug])=>"guides/"+slug+"/")];
      const locs = Object.keys(languages).flatMap(lang=>paths.map(path=>`<url><loc>${site}${localized(lang,path)}</loc></url>`));
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+locs.join("")+"</urlset>",{headers:{"Content-Type":"application/xml; charset=utf-8"}});
    }
    const segments = url.pathname.split("/").filter(Boolean);
    const prefix = segments[0];
    const lang = Object.hasOwn(words,prefix) ? segments.shift() : "en";
    const path = segments.length ? segments.join("/")+"/" : "";
    const guide = segments.length===2 && segments[0]==="guides" ? guideData.find(item=>item[0]===segments[1]) : undefined;
    if (!guide && !["","faq/","guides/","categories/","products/"].includes(path)) return new Response("Not found",{status:404});
    const previousLocale = url.searchParams.get("lang");
    if (previousLocale && Object.hasOwn(words,previousLocale)) return Response.redirect(new URL(localized(previousLocale,path),url),302);
    const pages = path==="faq/" ? Math.ceil((localizedFaq[lang] ?? englishQuestions).length/6) : ["guides/","products/"].includes(path) ? 2 : 1;
    const requestedPage = Number(url.searchParams.get("page")) || 1;
    const number = Math.min(pages,Math.max(1,Math.floor(requestedPage)));
    const empty = {categories:[],products:[]};
    const data = ["","categories/","products/"].includes(path) ? await catalog().catch(()=>empty) : empty;
    const measurement = /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID ?? "") ? env.GA4_MEASUREMENT_ID : "";
    return new Response(render(lang,path,number,data,guide,measurement),{headers:{"Content-Type":"text/html; charset=utf-8"}});
  }
};
