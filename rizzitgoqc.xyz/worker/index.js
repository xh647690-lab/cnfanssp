import {faq as englishFaq} from './editorial.js';
import { localizedFaq, buyerFaq } from './faq-locales.js';
import { localizedGuides } from './guides-locales.js';

const site = 'https://rizzitgoqc.xyz';
const main = 'https://www.cnfanssp.com';
const official = 'https://rizzitgo.com';
const product = main + '/AllProducts/6667.html';
const logo = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOwAAABCCAYAAABUxTqKAAALa0lEQVR4Xu2dPW/kyBGG37VmDCcGNvUlzcihYcCOLf4C38ZOOJEvMvYAO/SB4x9w2Nx3ADdz4GCTdeQDCEcXLKTJfUHnl2xiYLHaYDwlskVOVzXZTXIkcqYf4MFp1VXND1Xxaygd0MPu0yrdfVq/Olje3q3fH9wvzPeHbSgP5t9/+Flib18kchbUjVoKDbBo75v3f+tf29sbiSyS3f7589uP69d2oZ+bN3erV/a2RyKLYne4ZLy9+6m2i/uM3e32eG7vh0hk9tyfWS+rWWtXpb0vIpHZs7tbF7yYL8N4eRxZFDd3641dxJfmuw+r1N4vkcgsucxLYdt4aRxZAPTxDS/eyzQ+gIrMHnopwi7cS/VwH//S3j+RyKw4x5cjhnq4ly/s/ROJzIrbZb5ueCJXO3v/RCKzghdtmH/5+mr/xVc/mUya8x/vVvdff/3Pq/3bH1ZsmSdU2/snEpkVQtEG+Qv1bH+YZjJpzu23V0ff++Wvnu3/9u2jNK9GJDJnhKIN8jEa1viZwv6Pf71i6zChGpHInBGKNsjHbFgjNe6JzrYa/dBHP/Q0uailt6Qu5bd/XuB4u+nfkcdEKNogn6JhyRM1rUY3m4PvIawPqiI+189xk4O0b+xtJun7NB55DISiDfKpGpY8QdNquKGzCVsHy/Ih+nxI4G5WI42f68FqXghFG+RTNixJTfufH/l6DVTDDY2x5Qumdfy5UIBvo2RuEiInRCjaIJ+6YckvvprsQZSGTAphuQ7fVClnAZ017e1zSbcKkVMjFG2Qc2jYnz+f7CyrIUMPmdhyHbrmWCIp+PZ1qe6zIqdDKNog59Cw5ERnWQ2ZDYRlOjynt6US8O3rMt7HnhqhaIOcS8PSWdZetwFqyNDHNmyZDos651xwPRW3dR2oaN/RPunzFH9EgA4gCaorBZK+fioSVPsirb8ehlC0Qc6lYcl/jX9irOGmhLBMwaSOPxdy8G2UzEyCRQoeK6nr+DFQg25QPUeg+exlkHQAKlHd5iSUdCJSVAch13qQdJAr6lg/hKINck4NS68v2usXqIabBN07n8xN8JlRgm9r266zYwoeL6nr+CFQo27hfzXQtsS0L75sUDWivZw+NdwHvQahaIOcU8OaXx4YoUY3CeSPOegHdN2EnSU5+AGLGoTOVF2k4PtLkuYewpcY1qi2BcadcRP0H9h81OhaD6Fog7ywhjXQEf364Oe4vCejZrt9z0ophJ+VoO++b/MafJ4xagx7cLbBNAeNtltICEUb5IU2bMSfFMLPSjBk31NTDbns7LNAOFvweaZyCxuhaIOcU8PS7+ba6xeohpvC0/YRmi4Xy4ndoiEVxsf6BsdswbdRMq3C73nR+j7Nt/eQzlD2nC5eg+ePNUc4dDluzzO1tIwGoWiDnFPDfvPdSZ8Ss+U5VCYBVdHZ42Mt0LARxseqcUzZGusyMwnwf7Lcp8QWPG6sOcJJMP1lsMvm9kMo2iDn1LATvO2k4YYtz6EyCYgNO1abBDxmrBmGcYpLcpe0rAqhaIOcS8P+9voZW7cBarhhy3SoTAJiw47VpgCPcVmiWid1n9k8KDRz0NmR/j2EDfjyXGpUt0Z0lqR1IOlr+h6N2fEuMxBC0QY5l4ad4DNYUsMNW6ZDZRIQVmC+FmjYCONj1TimbI11mZkEnKZhk9b3u9Tob8QE/k+5JUrw5UrmJqEDirHzJKuzrFC0Qc6hYT9Tk5xdSQ03bLkOlUlAbNixtqEzkj1uq9H1GeY0JODLlaT19SUHz5dMz6Jh3/7A12ugGm7Ych0qk4DYsGNtU1pjktcP0RUpqu0Zq0KDz4GjeIj2x+dper74hp3ot3SMGm7Ysh0qk4DYsGNtY4/Zlk3oAyl43BAzNPg0VmKCA0jA57EtF92wEzcrqeGGLd+hMgmoPo/MeyzA53CpcVwMdB9mz2f7CmEfP2Q4pmyNddnOa38O65vf9Tksbacdb5s9RDek4HFDpH1o6Hs6XDahwfTNrRfbsCdoVlLDDVsHh8okeJCgakJ7DkmKo/gQQt4IooaRHsSU4LGSmUmwSMFjJXUdL5GCx9tK656Cxw2xQIMWxtvmTWgwtBx7vmOFog3ysRuWHjBN8IKESw03bF0cKpPQAxUYLc/Ol6Smo+YLIYF/s+o6XqIEj5fMTIJFCh4rqet4iRQ83laZ4BYpeNwQCzRoYbxt3oQGQ2dye75jhaIN8jEbls6qE7wc0aWGG7Y+DpVJ6ICa1fcytahzQkjQX1hGiqN4FyV4jmRmEixS8FhJXcdLpODxthRjk4LHDbFAgxbG27Yvn0Ppvz8WijbIx2zYP49/V7hPDTdsfRwqk+BgA/9mzauUIBL0F5XR58xdgudJZibBIgWPldR1vEQCHm+bm+AWKXjcEHM09F216CY0GMq152u7W1TD0p+BmfjvENtquGHr41CZBIENeLzLvEoJIkH/D91YVCm9lOC5kplJsEjBYyV1He+i7yBH4/bBJwWPG+LnaOi/bJXP9n1swOexfbOohiV/87vJXpKQ1HDD1sWhMgkWW/BYl1mVEkTIZXZe5/hQgudLZibBIgWPldR1vIv+y0V+OUoNnHXoMyfZPhBshHFbnyuXNgn8DrTZ4hqWpP8Npb0eE6nhhq2HQ2USWmzB4ySp4a6rlCBSnKZZiRJ8DsnMJFik4LGSuo53sQHPkdxW4b34HuBKk1BDjeiTRwcDn6YNeZKfLLJhJ/w7xLYabth6OFQmoWZbf79Pje6HPy424HO5zKqUIErweSRdc6fgsS6lj2YMvo1CFnDvS5pnC57jMrvPOsbnspjU6L48TuF3ZiWL+wyhaIN8ioYl09+f5NJYww1bB4fKJCCsMKgYtacKFS/A5+nSnsdl+56tBJ9HMjMJFgl4rK8Kx+StMR/LOmdT/7eAf9OTGjIJeGyXNA81+cta+pq+Z8d1mYAQijbIp2pY8u//nvwBlIYbtnyHyiTAv9hDVajIhbEpzNBQCuOS7RybkCZpqyi5BZ0ddT32GF7DTQ4efyqpwSuEog3yKRt24v8RFqnhhi3foTIJ8C/2UBUqcmFsCjM0lMK4ZDvHhu7n7HgfFSVb+N57jjVHP773nmPUaN8LC0Ub5FM2LPmHP43+w2ttNdywZTtUJgH+xR6qQkUujE1hhoZSGJds59ik4PE+KshswGOnlA4wPiQ47Rlfw74XF4o2yKduWHLCS2MNN2y5DpVJgH+xh6pQkQtjU5ihoRTGJds5Er7ztFX3mTJfgsdPYQG/p7uGBKdpWg27WQmhaIOcQ8NOeGms4YYt16EyCRhWpD4qVOTC2BRmaCiFccl2jkSC8MJWlNhBivA5u2zuFcNI4L+ffCwhNSshFG2Qc2hYcqJLYw03bJkOlUnAtD/EtgoVuTA2hRkaSmFcsp3jIoH/fKS6z+omgc9vuXRL96LXGM8G4w4gdG+eowuhaIOcS8OSE1waa7hhy3OoTALCijNEhYpcGJvCDA2lMC7ZzuljA795VR3vQ4Lwj21KHH+ENQUJwhvXNGr/pbhQtEF+893VpNKcb/87bF7Ks9cvUNrJLjJP2zudnmhen0BDIoxNYXsbUvBtlEyq8GBoedQ09nxkfwHL0Jw5qodHJarmobMo/Zsue8fMHQL9/F+iWQ9aB1oX+rqox2hd/TkU6XuhcC/UFe3QSGS+HAq15IV7md58XNGRMBKZL7tP61d24V6qu7srulSKRObLuw+r1C7cS/X7D4PvwyKRx+M2Xhbvb+7W9BAgEpk/8Swbz66RhXH7cf3aLuJL8ebjij4CiESWw26P54fi1XYxX4Dxo5zIMtkdLgtvL6tpd3SgsvdDJLIYqIB3d+tCKO6z8uZuTW+8RCLnwc3d1eb2LM+2q/L20yrsdbBIZClQcdcvV5SHYl/ia4yampQeLMVGjSyd/wMBQ3qseNtUcQAAAABJRU5ErkJggg==';
const favicon = 'https://rizzitgo.com/favicon.png';
const buy = official + '/detail-page/?goodsId=7632511460&source=3';
const copy = {
  en: ['English','Explore the catalog','Browse products from CNFansSP and open your finds in RizzitGO.','Search products','Search','Categories','Latest listings','Full catalog','Sign up','View details','Open in RizzitGO','Open the live catalog on CNFansSP.','Product lookup'],
  zh: ['简体中文','探索商品目录','浏览 CNFansSP 的商品，通过 RizzitGO 选购。','搜索商品','搜索','商品分类','最新上架','完整目录','注册','查看详情','在 RizzitGO 打开','前往 CNFansSP 查看实时目录。','按商品编号查看'],
  de: ['Deutsch','Entdecke den Katalog','Durchsuche CNFansSP und öffne deine Funde in RizzitGO.','Produkte suchen','Suchen','Kategorien','Neue Angebote','Alle Produkte','Registrieren','Details ansehen','In RizzitGO öffnen','Öffne den Live-Katalog auf CNFansSP.','Produktsuche'],
  fr: ['Français','Explorez le catalogue','Parcourez CNFansSP et retrouvez vos articles sur RizzitGO.','Rechercher un article','Rechercher','Catégories','Nouveautés','Catalogue complet','Inscription','Voir les détails','Ouvrir dans RizzitGO','Consultez le catalogue en direct sur CNFansSP.','Recherche par identifiant'],
  es: ['Español','Explora el catálogo','Explora CNFansSP y abre tus hallazgos en RizzitGO.','Buscar productos','Buscar','Categorías','Nuevos productos','Catálogo completo','Registrarse','Ver detalles','Abrir en RizzitGO','Abre el catálogo en directo en CNFansSP.','Buscar por identificador']
};

const labels = {
  en: ['Home', 'Spreadsheet', 'FAQ', 'Buying guides', 'View all', 'Language'],
  zh: ['首页', '商品目录', '常见问题', '选购指南', '查看全部', '语言'],
  de: ['Startseite', 'Produktliste', 'Häufige Fragen', 'Kaufberatung', 'Alle ansehen', 'Sprache'],
  fr: ['Accueil', 'Catalogue', 'Questions fréquentes', 'Guides d’achat', 'Tout voir', 'Langue'],
  es: ['Inicio', 'Catálogo', 'Preguntas frecuentes', 'Guías de compra', 'Ver todo', 'Idioma']
};

const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[character]));

function sourceUrl(path) {
  if (!path) return '';
  try {
    const url = new URL(path, main);
    return url.protocol === 'https:' && ['www.cnfanssp.com','cnfanssp.com'].includes(url.hostname) ? url.href : '';
  } catch {
    return '';
  }
}

async function catalog() {
  const upstream = await fetch(main + '/', {signal: AbortSignal.timeout(4500)});
  if (!upstream.ok) throw new Error('CNFansSP HTTP ' + upstream.status);
  const categories = [];
  const items = [];
  await new HTMLRewriter()
    .on('a.category-item', {element(element) {
      categories.push({url:sourceUrl(element.getAttribute('href')), name:''});
    }})
    .on('a.category-item h3', {text(chunk) {
      if (categories.length) categories.at(-1).name += chunk.text;
    }})
    .on('.products-carousel a.product-image', {element(element) {
      items.push({url:sourceUrl(element.getAttribute('href')), image:'', name:''});
    }})
    .on('.products-carousel a.product-image img', {element(element) {
      if (items.length) Object.assign(items.at(-1), {
        image:sourceUrl(element.getAttribute('data-src') || element.getAttribute('src')),
        name:element.getAttribute('alt')
      });
    }})
    .transform(upstream).text();
  return {categories:categories.filter(c => c.url && c.name.trim()), items:items.filter(i => i.url && i.image && i.name)};
}

const css = `
*{box-sizing:border-box}body{margin:0;background:#f7f8f4;color:#152b23;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,input:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid #438865;outline-offset:4px}header{background:#fff;border-bottom:1px solid #dedfd8}nav,main,footer{width:min(1160px,calc(100% - 48px));margin:auto}nav{min-height:74px;display:flex;align-items:center;gap:26px}nav .brand{font-size:1.35rem;font-weight:900;letter-spacing:-.065em;margin-right:auto}nav .brand span{color:#317254}nav a,summary{font-size:.9rem;font-weight:650}details{position:relative}summary{cursor:pointer}details ul{position:absolute;right:0;z-index:2;min-width:150px;list-style:none;padding:10px;margin:10px 0;background:white;border:1px solid #dedfd8;border-radius:12px}details a{display:block;padding:8px 10px}.button,button{border:0;border-radius:9px;background:#226046;color:white;display:inline-block;padding:12px 17px;font:inherit;font-weight:700;cursor:pointer}.hero{background:#18392c;color:#f5fcf4;border-radius:24px;margin:32px 0 34px;padding:clamp(28px,6vw,76px);background-image:radial-gradient(ellipse at 95% 20%,#33684a,transparent 60%)}h1{font-size:clamp(2.4rem,6vw,5rem);letter-spacing:-.073em;line-height:.98;margin:0 0 18px;max-width:850px}p{line-height:1.55}.hero p{color:#dbeadd;margin:0 0 24px}form{max-width:655px;display:flex;gap:8px;background:#fff;padding:7px;border-radius:12px}input[type=search]{min-width:0;flex:1;border:0;border-radius:8px;padding:10px;font:inherit}.section{margin:33px 0}.heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px}.heading h2{margin:0 0 14px;letter-spacing:-.035em;font-size:1.65rem}.heading>a{color:#226046;font-weight:700}.strip,.lookup{display:flex;gap:10px;flex-wrap:wrap}.strip a,.lookup a{display:inline-block;background:white;border:1px solid #dddfd5;border-radius:9px;padding:10px 14px}.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{overflow:hidden;border:1px solid #dddfd5;background:#fff;border-radius:14px;display:grid}.card img{width:100%;aspect-ratio:1.25;object-fit:contain;background:#eaebe5}.card strong{padding:12px 14px}.lookup{border-top:1px solid #dddfd5;align-items:center;padding:22px 0}.lookup h2{font-size:1rem;margin:0 10px 0 0}footer{padding:18px 0 30px;color:#4c5e52;border-top:1px solid #dddfd5;font-size:.9rem}
@media(max-width:680px){nav,main,footer{width:calc(100% - 28px)}nav{gap:13px;min-height:62px}nav>a[href="#categories"]{display:none}.hero{margin-top:16px;padding:30px 17px;border-radius:16px}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.cards .card:nth-child(n+7){display:none}.heading h2{font-size:1.3rem}}
`;

const pageRoutes = ['', 'spreadsheet', 'categories', 'faq', 'guides', ...localizedGuides.en.map(([slug]) => 'guides/' + slug)];

function pagePath(lang, route) {
  return lang === 'en' && !route ? '/' : '/' + lang + '/' + (route ? route + '/' : '');
}

function seoHead(lang, route, env, publicSite) {
  if (!publicSite) return '<meta name="robots" content="noindex">';
  const alternate = Object.keys(copy).map(code =>
    `<link rel="alternate" hreflang="${code}" href="${site}${pagePath(code, route)}">`
  ).join('');
  const measurement = /^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID ?? '') ? env.GA_MEASUREMENT_ID : '';
  const analytics = measurement ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
  const bingVerification = /^[A-Fa-f0-9]{32}$/.test(env.BING_VERIFICATION ?? '') ? `<meta name="msvalidate.01" content="${env.BING_VERIFICATION}">` : '';
  return `<link rel="canonical" href="${site}${pagePath(lang,route)}">${alternate}<link rel="alternate" hreflang="x-default" href="${site}${pagePath('en',route)}">${bingVerification}${analytics}`;
}

function sitemap() {
  const urls = Object.keys(copy).flatMap(lang => pageRoutes.map(route => `<url><loc>${site}${pagePath(lang,route)}</loc></url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`;
}

const translatedCategories = {
  zh: ['鞋类','卫衣与毛衣','T 恤','夹克','裤装与短裤','帽饰','配饰','球衣','电子产品','其他商品'],
  de: ['Schuhe','Hoodies und Pullover','T-Shirts','Jacken','Hosen und Shorts','Kopfbedeckungen','Accessoires','Trikots','Elektronik','Sonstiges'],
  fr: ['Chaussures','Sweats et pulls','T-shirts','Vestes','Pantalons et shorts','Couvre-chefs','Accessoires','Maillots','Électronique','Autres articles'],
  es: ['Calzado','Sudaderas y jerséis','Camisetas','Chaquetas','Pantalones y shorts','Gorras y sombreros','Accesorios','Camisetas deportivas','Electrónica','Otros artículos']
};
const categoryPaths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff'];
const referenceLabels = {
  en: ['Sources','RizzitGO buying and warehouse guide','RizzitGO product and order documentation','CNFansSP product example','RizzitGO freight calculator'],
  zh: ['参考资料','RizzitGO 官方下单及入仓指南','RizzitGO 商品和订单文档','CNFansSP 商品示例','RizzitGO 运费估算工具'],
  de: ['Quellen','RizzitGO-Anleitung zu Einkauf und Lager','RizzitGO-Dokumentation zu Artikeln und Bestellungen','Artikelbeispiel auf CNFansSP','RizzitGO-Versandrechner'],
  fr: ['Sources','Guide RizzitGO sur l’achat et l’entrepôt','Documentation RizzitGO sur les articles et commandes','Exemple de fiche CNFansSP','Calculateur de transport RizzitGO'],
  es: ['Fuentes','Guía de compras y almacén de RizzitGO','Documentación de productos y pedidos de RizzitGO','Ejemplo de artículo en CNFansSP','Calculadora de envío de RizzitGO']
};
const referenceUrls = ['https://rizzitgo.com/how-it-work/','https://docs.rizzitgo.com/guide/en',product,'https://rizzitgo.com/freight-calculator'];
const referencesByTopic = {
  'rizzitgo-spreadsheet':[2,1], 'how-to-buy-on-rizzitgo':[0], 'weidian-item-id':[2,1], 'taobao-links':[0,1],
  '1688-minimum-order':[0,1], 'qc-photos':[0,1], 'shipping-estimate':[3,0], 'warehouse-consolidation':[0,3],
  'parcel-tracking':[0,1], 'returns-and-exchanges':[0]
};

function render(lang, route, data, env, publicSite) {
  const guides = localizedGuides[lang];
  const faq = [...(localizedFaq[lang] ?? englishFaq), ...buyerFaq[lang]];
  const [,title,intro,placeholder,search,categories,latest,full,signup,details,buyLabel,fallback,lookup] = copy[lang];
  const [home, spreadsheet, questions, buyingGuides, viewAll, language] = labels[lang];
  const base = `/${lang}/`;
  const list = data.categories.map(c => `<a href="${escape(c.url)}">${escape(translatedCategories[lang]?.[categoryPaths.indexOf(new URL(c.url).pathname.toLowerCase().split("/").filter(Boolean)[0])] ?? c.name.trim())}</a>`).join('');
  const cards = data.items.slice(0,12).map(item => `<a class="card" href="${escape(item.url)}"><img src="${escape(item.image)}" alt="" loading="lazy" referrerpolicy="no-referrer"><strong>${escape(item.name)}</strong></a>`).join('');
  const locales = Object.entries(copy).map(([code,[name]]) => `<li><a href="/${code}/${route ? route + '/' : ''}" lang="${code}" hreflang="${code}" ${code === lang ? 'aria-current="page"' : ''}>${name} <span>${code.toUpperCase()}</span></a></li>`).join('');
  const searchBox = `<form action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" aria-label="${placeholder}" placeholder="${placeholder}" required><button>${search}</button></form>`;
  const categoryStrip = `<div class="strip">${list || `<a href="${main}/AllProducts/">CNFansSP</a>`}</div>`;
  const productGrid = cards ? `<div class="cards">${cards}</div>` : `<p><a href="${main}/AllProducts/">${fallback}</a></p>`;
  const sectionTitle = (name, href, linkText) => `<div class="heading"><h2>${name}</h2>${href ? `<a href="${href}">${linkText}</a>` : ''}</div>`;
  const lookupPanel = `<section class="lookup"><h2>${lookup}</h2><a href="${product}">ID7632511460 · ${details}</a><a href="${buy}">${buyLabel}</a></section>`;
  const newestFaq = faq.map(([q,a],i) => ({q,a,index:i+1})).slice(-3).reverse()
    .map(({q,a,index}) => `<a class="entry" href="${base}faq/#q-${index}"><strong>${q}</strong><span>${a}</span></a>`).join('');
  const guideCard = ([slug,heading,description]) => `<a class="entry" href="${base}guides/${slug}/"><strong>${heading}</strong><span>${description}</span></a>`;
  const newestGuides = guides.slice(-3).reverse().map(guideCard).join('');
  const article = guides.find(([slug]) => route === "guides/" + slug);
  const referenceIds = referencesByTopic[article?.[0]] ?? [0,1,2];
  const sourceLabels = referenceLabels[lang];
  const sources = `<aside class="references"><strong>${sourceLabels[0]}</strong>${referenceIds.map(i => `<a href="${escape(referenceUrls[i])}">${sourceLabels[i+1]}</a>`).join('')}</aside>`;
  const pages = {
    spreadsheet: `<section class="page"><h1>${spreadsheet}</h1>${searchBox}${sectionTitle(latest, main + '/AllProducts/', full)}${productGrid}${lookupPanel}</section>`,
    categories: `<section class="page"><h1>${categories}</h1>${categoryStrip}<p><a class="button" href="${main}/AllProducts/">${full}</a></p></section>`,
    faq: `<section class="page"><h1>${questions}</h1><div class="accordion">${faq.map(([q,a,slug],i) => `<details id="q-${i+1}" name="faq"><summary>${q}</summary><p>${a}</p>${slug ? `<p><a href="${base}guides/${slug}/">${guides.find(([id]) => id === slug)[1]}</a></p>` : ""}</details>`).join('')}${sources}</div></section>`,
    guides: `<section class="page"><h1>${buyingGuides}</h1><div class="guide-grid">${guides.map(guideCard).join('')}</div></section>`
  };
  const articlePage = article && `<article class="page article"><a href="${base}guides/">${buyingGuides}</a><h1>${article[1]}</h1><p class="intro">${article[2]}</p>${article[3].map(([heading,body]) => `<section><h2>${heading}</h2><p>${body}</p></section>`).join('')}${sources}</article>`;
  const homepage = `<section class="hero"><h1>${title}</h1><p>${intro}</p>${searchBox}</section>
  <section class="section">${sectionTitle(categories,base+'categories/',viewAll)}${categoryStrip}</section>
  <section class="section">${sectionTitle(latest,base+'spreadsheet/',full)}${productGrid}</section>
  ${lookupPanel}
  <section class="editorial"><div>${sectionTitle(questions,base+'faq/',viewAll)}<div>${newestFaq}</div></div><div>${sectionTitle(buyingGuides,base+'guides/',viewAll)}<div>${newestGuides}</div></div></section>`;
  const pageTitle = article?.[1] ?? ({spreadsheet,categories,faq:questions,guides:buyingGuides}[route] || `RizzitGO · ${spreadsheet}`);
  const navLinks = [[home,''],[spreadsheet,'spreadsheet'],[categories,'categories'],[questions,'faq'],[buyingGuides,'guides']].map(([label,path]) => `<a href="${base}${path ? path + '/' : ''}" ${path === route ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${seoHead(lang,route,env,publicSite)}<meta name="description" content="${escape(article?.[2] ?? intro)}"><title>${escape(pageTitle)}${route ? ' | RizzitGO' : ''}</title><link rel="icon" href="${favicon}"><style>${css}${pagesCss}</style></head><body>
  <header><nav><a href="${base}" class="brand" aria-label="RizzitGO"><img src="${logo}" alt="RizzitGO"></a><div class="navigation">${navLinks}</div><details class="language"><summary aria-label="${language}">${copy[lang][0]} <span>${lang.toUpperCase()}</span></summary><ul>${locales}</ul></details><a class="button" href="${official}/">${signup}</a></nav></header>
  <main>${articlePage || pages[route] || homepage}</main>
  <footer><a href="${main}/">CNFansSP</a> · <a href="${official}/">RizzitGO</a></footer>
  <script>if (location.hash.startsWith('#q-')) { const question = document.getElementById(location.hash.slice(1)); if (question?.localName === 'details') question.open = true; }</script></body></html>`;
}

const pagesCss = `
nav .brand img{display:block;width:150px;height:auto;object-fit:contain;object-position:left center}.navigation{display:flex;gap:19px;align-items:center}.navigation a[aria-current=page]{color:#226046}.language span{color:#536557;font-size:.75rem}.language ul a{display:flex;justify-content:space-between;gap:12px}.page{padding:32px 0}.page h1{font-size:clamp(2.1rem,5vw,3.5rem);margin:8px 0 24px;line-height:1.06}.page form{border:1px solid #dddfd5;margin-bottom:24px}.editorial,.guide-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.editorial{margin:22px 0 32px}.entry{display:block;background:white;border:1px solid #dddfd5;border-radius:10px;padding:12px 14px;margin-bottom:8px}.entry strong,.entry span{display:block}.entry span{font-size:.9rem;color:#4c5e52;margin-top:4px;line-height:1.4}.accordion details{border-bottom:1px solid #dddfd5;padding:10px 0;scroll-margin-top:12px}.accordion summary{font-size:1rem}.accordion p{margin:7px 0 3px}.references{margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;font-size:.875rem}.references a{text-decoration:underline}.article{max-width:780px}.article h1{margin-top:14px}.article h2{font-size:1.25rem;margin:18px 0 4px}.article p{margin:0 0 12px}.article .intro{color:#4c5e52;font-size:1.12rem}
@media(max-width:810px){nav{flex-wrap:wrap;gap:10px;padding:10px 0}.navigation{order:4;width:100%;overflow-x:auto;gap:15px;white-space:nowrap;padding-bottom:4px}.navigation a{font-size:.875rem}nav .brand img{width:113px;height:auto}.language summary{font-size:.82rem}}
@media(max-width:680px){.editorial,.guide-grid{grid-template-columns:1fr;gap:10px}.page{padding:20px 0}.page h1{margin-bottom:16px}.accordion details{padding:8px 0}.entry{padding:9px 12px}.entry span{line-height:1.35}.article h2{margin-top:14px}}
`;

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const publicSite = url.origin === site;
    if (url.pathname === '/robots.txt') {
      const content = publicSite ? `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n';
      return new Response(content, {headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (publicSite && url.pathname === '/sitemap.xml') {
      return new Response(sitemap(), {headers:{'Content-Type':'application/xml; charset=utf-8'}});
    }
    const [lang = 'en', ...parts] = url.pathname.split('/').filter(Boolean);
    const route = parts.join('/');
    if (!Object.hasOwn(copy, lang) || !pageRoutes.includes(route)) {
      return new Response('Not found', {status:404});
    }
    const canonicalPath = pagePath(lang,route);
    if (publicSite && url.pathname !== canonicalPath) {
      return Response.redirect(site + canonicalPath + url.search, 301);
    }
    let data = {categories:[],items:[]};
    if (['','spreadsheet','categories'].includes(route)) {
      try {
        data = await catalog();
      } catch (error) {
        console.warn('CNFansSP catalog unavailable', error.message);
      }
    }
    const headers = {'Content-Type':'text/html; charset=utf-8'};
    if (!publicSite) headers['X-Robots-Tag'] = 'noindex';
    return new Response(render(lang,route,data,env,publicSite), {headers});
  }
};
