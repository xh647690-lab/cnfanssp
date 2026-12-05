import {localeNames, localizedNav, extraShell} from './locales.js';
const keys = ['catalog','categories','products','register','title','summary','searchHint','search','all','buy','detail','source'];
const dictionaries = {
en: ['English','Spreadsheet|Categories|Products|Sign up|JoyaGoo Spreadsheet|Explore the CNFansSP catalog and open supported listings in JoyaGoo.|Search products or enter an item ID|Search|Browse all products|Open in JoyaGoo|View details|supplies the catalog and product photos.','Shoes|Sweatshirts|T-shirts|Jackets|Pants / Shorts|Headwear|Accessories|Short sets|Electronics|Other|Jerseys'],
zh: ['简体中文','商品表|分类|商品|注册|JoyaGoo 商品表|浏览 CNFansSP 目录，在 JoyaGoo 打开支持的商品链接。|搜索商品或输入商品 ID|搜索|浏览全部商品|在 JoyaGoo 打开|查看详情|提供商品目录和商品图片。','鞋类|卫衣|T 恤|夹克|长裤和短裤|帽饰|配饰|短款套装|电子产品|其他|球衣'],
de: ['Deutsch','Produktliste|Kategorien|Produkte|Registrieren|JoyaGoo-Produktliste|Durchsuche den CNFansSP-Katalog und öffne unterstützte Angebote in JoyaGoo.|Produkte oder Artikelnummer suchen|Suchen|Alle Produkte ansehen|In JoyaGoo öffnen|Details ansehen|stellt den Katalog und die Produktbilder bereit.','Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Kurze Sets|Elektronik|Sonstiges|Trikots'],
es: ['Español','Catálogo|Categorías|Productos|Registrarse|Catálogo JoyaGoo|Explora el catálogo de CNFansSP y abre los anuncios compatibles en JoyaGoo.|Busca productos o introduce un ID|Buscar|Ver todos los productos|Abrir en JoyaGoo|Ver detalles|proporciona el catálogo y las fotos.','Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Conjuntos cortos|Electrónica|Otros|Camisetas deportivas'],
fr: ['Français','Catalogue|Catégories|Produits|S’inscrire|Catalogue JoyaGoo|Parcourez le catalogue CNFansSP et ouvrez les annonces compatibles dans JoyaGoo.|Chercher un produit ou saisir un identifiant|Rechercher|Voir tous les produits|Ouvrir dans JoyaGoo|Voir la fiche|fournit le catalogue et les photos des produits.','Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Chapeaux et casquettes|Accessoires|Ensembles courts|Électronique|Autres|Maillots'],
it: ['Italiano','Catalogo|Categorie|Prodotti|Registrati|Catalogo JoyaGoo|Esplora il catalogo CNFansSP e apri le inserzioni compatibili in JoyaGoo.|Cerca un prodotto o inserisci un ID|Cerca|Vedi tutti i prodotti|Apri in JoyaGoo|Vedi dettagli|fornisce il catalogo e le foto dei prodotti.','Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Cappelli|Accessori|Completi corti|Elettronica|Altro|Maglie sportive'],
pt: ['Português','Catálogo|Categorias|Produtos|Criar conta|Catálogo JoyaGoo|Explore o catálogo CNFansSP e abra os anúncios compatíveis no JoyaGoo.|Pesquise produtos ou introduza um ID|Pesquisar|Ver todos os produtos|Abrir no JoyaGoo|Ver detalhes|fornece o catálogo e as fotografias dos produtos.','Calçado|Sweatshirts|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios|Conjuntos curtos|Eletrónica|Outros|Camisolas desportivas'],
pl: ['Polski','Katalog|Kategorie|Produkty|Zarejestruj się|Katalog JoyaGoo|Przeglądaj katalog CNFansSP i otwieraj obsługiwane oferty w JoyaGoo.|Szukaj produktów lub wpisz identyfikator|Szukaj|Zobacz wszystkie produkty|Otwórz w JoyaGoo|Zobacz szczegóły|udostępnia katalog i zdjęcia produktów.','Buty|Bluzy|T-shirty|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Krótkie komplety|Elektronika|Inne|Koszulki sportowe'],
nl: ['Nederlands','Catalogus|Categorieën|Producten|Registreren|JoyaGoo-catalogus|Bekijk de CNFansSP-catalogus en open ondersteunde aanbiedingen in JoyaGoo.|Zoek op product of artikelnummer|Zoeken|Alle producten bekijken|Openen in JoyaGoo|Bekijk details|levert de catalogus en productfoto’s.','Schoenen|Sweatshirts|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Korte sets|Elektronica|Overig|Sportshirts'],
};

const extras = {
  en: ['FAQ','Guides','View all','Sources','Independent catalog.'],
  zh: ['常见问题','购物指南','查看全部','来源','独立商品目录。'],
  de: ['Häufige Fragen','Kaufratgeber','Alle ansehen','Quellen','Unabhängiger Katalog.'],
  es: ['Preguntas frecuentes','Guías de compra','Ver todo','Fuentes','Catálogo independiente.'],
  fr: ['Questions fréquentes','Guides d’achat','Tout afficher','Sources','Catalogue indépendant.']
};
const shortSets = {ro:'Seturi scurte',sv:'Korta set',da:'Korte sæt',fi:'Lyhyet asusetit',el:'Κοντά σετ',cs:'Krátké soupravy',hu:'Rövid szettek',bg:'Къси комплекти',sk:'Krátke súpravy',hr:'Kratki kompleti',sl:'Kratki kompleti',lt:'Trumpi komplektai',lv:'Īsie komplekti',et:'Lühikesed komplektid',ga:'Tacair ghearra',mt:'Settijiet qosra'};
const picker = document.querySelector('#language');
const editorial = Array.from(document.querySelectorAll(
  '.deck a, .guide-index a, .questions summary, .questions p, .sources a, article h1, article h2, article p, .tile h3'
), node => [node, node.textContent.trim()]);
const englishRegions = document.querySelectorAll('[lang="en"]:not(html)');
const description = document.querySelector('meta[name="description"]');
const originalDescription = description?.content;
const originalTitle = document.title;
const cachedContent = new Map([['en', {}]]);
let activeRequest = 0;
let activeLanguage = 'en';

async function contentFor(code) {
  if (cachedContent.has(code)) return cachedContent.get(code);
  const response = await fetch(`/content/${code}.json`);
  if (!response.ok) throw new Error(`Translation unavailable: ${code}`);
  const content = await response.json();
  cachedContent.set(code, content);
  return content;
}
picker.replaceChildren(...Object.entries(localeNames).map(([code, name]) => new Option(name, code)));

function translation(code) {
  const nav = localizedNav[code];
  const shell = extraShell[code];
  const existing = dictionaries[code];
  const [faq, guides, viewAll, sources, independent] = extras[code] || [nav[4], nav[5], nav[6], nav[7], ''];
  let words, categories;
  if (existing) {
    words = Object.fromEntries(existing[1].split('|').map((label, index) => [keys[index], label]));
    categories = existing[2].split('|');
  } else {
    words = {
      catalog: nav[10], categories: nav[1], products: shell[5], register: nav[2],
      title: `JoyaGoo · ${nav[10]}`, summary: shell[1], searchHint: shell[3], search: nav[3],
      all: shell[6], buy: shell[9], detail: shell[7], source: shell[10]
    };
    const labels = shell[11].split('|');
    categories = [...labels.slice(0,7),shortSets[code],labels[8],labels[9],labels[7]];
  }
  if (!independent && shell) words.source = shell[10];
  return {words: {...words, faq, guides, viewAll, sources, independent}, categories};
}

function translatedTitle(words) {
  if (location.pathname === '/') return words.title;
  const articleTitle = document.querySelector('article h1');
  if (articleTitle) return `${articleTitle.textContent} | JoyaGoo`;
  const heading = document.querySelector('main h1');
  return heading ? `${heading.textContent} | JoyaGoo` : originalTitle;
}

async function apply(code, persist = false) {
  if (!Object.hasOwn(localeNames, code)) code = 'en';
  const request = ++activeRequest;
  let content;
  try {
    content = await contentFor(code);
  } catch {
    if (request === activeRequest) picker.value = activeLanguage;
    return;
  }
  if (request !== activeRequest) return;
  const {words, categories} = translation(code);
  const translated = text => content[text.replace(/\s+/g, ' ').trim()] || text;
  document.documentElement.lang = code;
  for (const [node, original] of editorial) node.textContent = translated(original);
  englishRegions.forEach(node => { node.lang = code; });
  document.querySelectorAll('[data-t]').forEach(el => {
    const word = words[el.dataset.t];
    if (word !== undefined) el.textContent = word;
  });
  document.title = translatedTitle(words);
  if (description) description.content = code === 'en' ? originalDescription : content[originalDescription] || document.title;
  picker.setAttribute('aria-label', translated('Language'));
  const pagination = document.querySelector('.pagination');
  if (pagination) pagination.setAttribute('aria-label', words.faq);
  const search = document.querySelector('[data-placeholder]');
  if (search) {
    search.placeholder = words.searchHint;
    search.setAttribute('aria-label', words.searchHint);
  }
  document.querySelectorAll('.categories a').forEach((el, index) => {
    if (categories[index]) el.textContent = categories[index];
  });
  document.querySelectorAll('a[data-local]').forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('lang', code);
    link.href = url.href;
  });
  picker.value = code;
  activeLanguage = code;
  if (persist) {
    const url = new URL(location.href);
    url.searchParams.set('lang', code);
    history.replaceState(null, '', url);
  }
}
apply(new URL(location.href).searchParams.get('lang') || navigator.language.split('-')[0]);
picker.addEventListener('change', () => apply(picker.value, true));
document.querySelector('[data-search]')?.addEventListener('formdata', event => {
  const query = String(event.formData.get('keywords')).trim();
  event.formData.set('keywords', /^(?:ID[:\s-]*)?7632511460$/i.test(query) ? 'Jersey-60' : query);
});
function openLinkedQuestion() {
  const id = location.hash.slice(1);
  const question = document.getElementById(id);
  if (question instanceof HTMLDetailsElement) question.open = true;
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);


// Keep this measurement stream scoped to the production domain.
if (location.hostname === 'joyagoofinds.store') {
  const measurementId = 'G-Q61LXDJEDF';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(script);
}

if (location.hostname === 'joyagoofinds.store') {
  window.gtag = function () { window.dataLayer.push(arguments); };
}
