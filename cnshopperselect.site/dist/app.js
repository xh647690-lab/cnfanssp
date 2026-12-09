const keys = ['catalog','categories','register','title','intro','placeholder','search','buy','all'];
const languages = {
 en:['English','Catalog|Categories|Sign up|Discover the catalog.|Browse CNFansSP listings and open your finds on CNShopper.|Search products…|Search|Open on CNShopper|View all products','Shoes|Sweatshirts|T-shirts|Jackets|Bottoms|Accessories|Electronics|Jerseys'],
 zh:['简体中文','商品目录|商品分类|注册|浏览商品目录|在 CNFansSP 浏览商品，通过 CNShopper 打开购买入口。|搜索商品…|搜索|在 CNShopper 打开|查看全部商品','鞋履|卫衣|T 恤|夹克|裤装|配饰|电子产品|球衣'],
 de:['Deutsch','Katalog|Kategorien|Registrieren|Entdecke den Katalog.|Durchsuche CNFansSP und öffne deine Funde bei CNShopper.|Produkte suchen…|Suchen|Bei CNShopper öffnen|Alle Produkte ansehen','Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen|Accessoires|Elektronik|Trikots'],
 es:['Español','Catálogo|Categorías|Registrarse|Explora el catálogo.|Explora los productos de CNFansSP y ábrelos en CNShopper.|Buscar productos…|Buscar|Abrir en CNShopper|Ver todos los productos','Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones|Accesorios|Electrónica|Camisetas deportivas'],
 fr:['Français','Catalogue|Catégories|Inscription|Explorez le catalogue.|Parcourez les articles CNFansSP et ouvrez-les dans CNShopper.|Rechercher des produits…|Rechercher|Ouvrir dans CNShopper|Voir tous les produits','Chaussures|Sweats|T-shirts|Vestes|Pantalons|Accessoires|Électronique|Maillots'],
 it:['Italiano','Catalogo|Categorie|Registrati|Esplora il catalogo.|Sfoglia i prodotti CNFansSP e aprili su CNShopper.|Cerca prodotti…|Cerca|Apri su CNShopper|Vedi tutti i prodotti','Scarpe|Felpe|Magliette|Giacche|Pantaloni|Accessori|Elettronica|Maglie sportive'],
 pt:['Português','Catálogo|Categorias|Registar|Explore o catálogo.|Veja os produtos da CNFansSP e abra-os na CNShopper.|Pesquisar produtos…|Pesquisar|Abrir na CNShopper|Ver todos os produtos','Calçado|Camisolas|T-shirts|Casacos|Calças|Acessórios|Eletrónica|Camisolas desportivas'],
 ja:['日本語','商品一覧|カテゴリー|登録|商品カタログを見る|CNFansSP で商品を探し、CNShopper で開けます。|商品を検索…|検索|CNShopper で開く|すべての商品を見る','靴|スウェット|Tシャツ|ジャケット|パンツ|アクセサリー|電子機器|ユニフォーム'],
 nl:['Nederlands','Catalogus|Categorieën|Registreren|Bekijk de catalogus.|Bekijk artikelen op CNFansSP en open ze op CNShopper.|Producten zoeken…|Zoeken|Openen op CNShopper|Alle artikelen','Schoenen|Sweaters|T-shirts|Jassen|Broeken|Accessoires|Elektronica|Sportshirts','Veelgestelde vragen|Winkelgidsen'],
 pl:['Polski','Katalog|Kategorie|Zarejestruj się|Przeglądaj katalog.|Przeglądaj produkty na CNFansSP i otwieraj je w CNShopper.|Szukaj produktów…|Szukaj|Otwórz w CNShopper|Wszystkie produkty','Buty|Bluzy|Koszulki|Kurtki|Spodnie|Akcesoria|Elektronika|Koszulki sportowe','Częste pytania|Poradniki zakupowe'],
 ro:['Română','Catalog|Categorii|Înregistrare|Explorează catalogul.|Răsfoiește produsele CNFansSP și deschide-le pe CNShopper.|Caută produse…|Caută|Deschide pe CNShopper|Toate produsele','Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni|Accesorii|Electronice|Tricouri sportive','Întrebări frecvente|Ghiduri de cumpărături'],
 sv:['Svenska','Katalog|Kategorier|Registrera dig|Utforska katalogen.|Bläddra på CNFansSP och öppna dina fynd på CNShopper.|Sök produkter…|Sök|Öppna på CNShopper|Visa alla produkter','Skor|Tröjor|T-shirts|Jackor|Byxor|Accessoarer|Elektronik|Matchtröjor','Vanliga frågor|Köpguider'],
 da:['Dansk','Katalog|Kategorier|Opret konto|Gå på opdagelse i kataloget.|Find varer på CNFansSP, og åbn dem på CNShopper.|Søg efter varer…|Søg|Åbn på CNShopper|Se alle varer','Sko|Sweatshirts|T-shirts|Jakker|Bukser|Tilbehør|Elektronik|Sportstrøjer','Ofte stillede spørgsmål|Købsguider'],
 fi:['Suomi','Luettelo|Kategoriat|Rekisteröidy|Tutustu luetteloon.|Selaa tuotteita CNFansSP:ssä ja avaa ne CNShopperissa.|Hae tuotteita…|Hae|Avaa CNShopperissa|Näytä kaikki tuotteet','Kengät|Collegepaidat|T-paidat|Takit|Housut|Asusteet|Elektroniikka|Pelipaidat','Usein kysytyt kysymykset|Osto-oppaat'],
 el:['Ελληνικά','Κατάλογος|Κατηγορίες|Εγγραφή|Δείτε τον κατάλογο.|Βρείτε προϊόντα στο CNFansSP και ανοίξτε τα στο CNShopper.|Αναζήτηση προϊόντων…|Αναζήτηση|Άνοιγμα στο CNShopper|Όλα τα προϊόντα','Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια|Αξεσουάρ|Ηλεκτρονικά|Αθλητικές φανέλες','Συχνές ερωτήσεις|Οδηγοί αγορών'],
 cs:['Čeština','Katalog|Kategorie|Registrace|Prohlédněte si katalog.|Najděte produkty na CNFansSP a otevřete je v CNShopperu.|Hledat produkty…|Hledat|Otevřít v CNShopperu|Všechny produkty','Obuv|Mikiny|Trička|Bundy|Kalhoty|Doplňky|Elektronika|Dresy','Časté dotazy|Nákupní průvodci'],
 hu:['Magyar','Katalógus|Kategóriák|Regisztráció|Fedezd fel a katalógust.|Keress termékeket a CNFansSP-n, majd nyisd meg őket a CNShopperen.|Termékek keresése…|Keresés|Megnyitás a CNShopperen|Összes termék','Cipők|Pulóverek|Pólók|Dzsekik|Nadrágok|Kiegészítők|Elektronika|Mezek','Gyakori kérdések|Vásárlási útmutatók'],
 bg:['Български','Каталог|Категории|Регистрация|Разгледайте каталога.|Намерете продукти в CNFansSP и ги отворете в CNShopper.|Търсене на продукти…|Търси|Отвори в CNShopper|Всички продукти','Обувки|Суитшърти|Тениски|Якета|Панталони|Аксесоари|Електроника|Спортни тениски','Често задавани въпроси|Ръководства за пазаруване'],
 sk:['Slovenčina','Katalóg|Kategórie|Registrácia|Prezrite si katalóg.|Nájdite produkty na CNFansSP a otvorte ich v CNShopper.|Hľadať produkty…|Hľadať|Otvoriť v CNShopper|Všetky produkty','Obuv|Mikiny|Tričká|Bundy|Nohavice|Doplnky|Elektronika|Dresy','Časté otázky|Nákupné príručky'],
 hr:['Hrvatski','Katalog|Kategorije|Registracija|Istražite katalog.|Pronađite proizvode na CNFansSP-u i otvorite ih u CNShopperu.|Pretraži proizvode…|Pretraži|Otvori u CNShopperu|Svi proizvodi','Obuća|Majice s kapuljačom|Majice|Jakne|Hlače|Dodaci|Elektronika|Dresovi','Česta pitanja|Vodiči za kupnju'],
 sl:['Slovenščina','Katalog|Kategorije|Registracija|Raziščite katalog.|Poiščite izdelke na CNFansSP in jih odprite v CNShopperju.|Iskanje izdelkov…|Išči|Odpri v CNShopperju|Vsi izdelki','Obutev|Puloverji|Majice|Jakne|Hlače|Dodatki|Elektronika|Dresi','Pogosta vprašanja|Nakupovalni vodiči'],
 lt:['Lietuvių','Katalogas|Kategorijos|Registruotis|Peržiūrėkite katalogą.|Raskite prekių CNFansSP ir atidarykite jas CNShopper.|Ieškoti prekių…|Ieškoti|Atidaryti CNShopper|Visos prekės','Avalynė|Džemperiai|Marškinėliai|Striukės|Kelnės|Aksesuarai|Elektronika|Sportiniai marškinėliai','Dažni klausimai|Pirkimo vadovai'],
};
const paths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','accessories','electronics','jersey'];
const selector = document.querySelector('#language');
for (const [code, [label]] of Object.entries(languages)) selector.add(new Option(label,code));

function renderLocale(code) {
  const [, copy, categories] = languages[code];
  const strings = Object.fromEntries(copy.split('|').map((value,index)=>[keys[index],value]));
  document.documentElement.lang = code;
  const headings = {en:['Frequently asked questions','Shopping guides'],zh:['常见问题','购物指南'],de:['Häufige Fragen','Einkaufsratgeber'],es:['Preguntas frecuentes','Guías de compra'],fr:['Questions fréquentes','Guides d’achat'],it:['Domande frequenti','Guide all’acquisto'],pt:['Perguntas frequentes','Guias de compras'],ja:['よくある質問','購入ガイド']};
  [strings.faqTitle, strings.guidesTitle] = headings[code] || languages[code][3].split('|');
  const heading = document.querySelector('h1[data-t]');
  if (heading) document.title = 'CNShopper · ' + strings[heading.dataset.t];
  document.querySelectorAll('[data-t]').forEach(node => { node.textContent = strings[node.dataset.t]; });
  const search = document.querySelector('[data-placeholder]');
  if (search) {
    search.placeholder = strings.placeholder;
    search.setAttribute('aria-label', strings.search);
  }
  selector.setAttribute('aria-label', languages[code][0]);
  document.querySelector('#chips')?.replaceChildren(...categories.split('|').map((label,index)=>{
    const link = document.createElement('a');
    link.href = 'https://www.cnfanssp.com/' + paths[index] + '/';
    link.textContent = label;
    return link;
  }));
}
let saved;
try { saved = localStorage.getItem('catalog-language'); } catch {}
selector.value = Object.hasOwn(languages,saved) ? saved : 'en';
renderLocale(selector.value);
selector.addEventListener('change',()=>{
  renderLocale(selector.value);
  try { localStorage.setItem('catalog-language',selector.value); } catch {}
});

function imageFor(product) {
  const img = new Image();
  img.src = product.image;
  img.alt = product.name;
  img.dataset.originalName = product.name;
  return img;
}
async function loadCatalog() {
  const response = await fetch('/catalog.json');
  if (!response.ok) return;
  const products = await response.json();
  const featured = products.find(product=>product.url.endsWith('/6667.html'));
  if (featured) document.querySelector('#feature-image')?.append(imageFor(featured));
  for (const product of products) {
    const item = document.createElement('a');
    item.className = 'item';
    item.href = product.url;
    const img = imageFor(product);
    img.loading = 'lazy';
    const info = document.createElement('div');
    const name = document.createElement('strong');
    const price = document.createElement('span');
    name.textContent = product.name;
    name.dataset.originalName = product.name;
    price.textContent = '¥' + product.price;
    info.append(name,price);
    item.append(img,info);
    document.querySelector('#products').append(item);
  }
  document.querySelector('#fallback').hidden = products.length > 0;
  applyProductTranslations();
}
if (document.querySelector('#products')) loadCatalog().catch(()=>{});
function openLinkedQuestion() {
  const hash = location.hash;
  if (!/^#q\d+$/.test(hash)) return;
  const question = document.getElementById(hash.slice(1));
  if (question instanceof HTMLDetailsElement) question.open = true;
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);

const editorialNodes = new Map();
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.textContent.trim() && !node.parentElement.closest('[data-t], select, script, #chips, #products')) {
    editorialNodes.set(node, node.textContent);
  }
}
const originalPageTitle = document.title;
let activeTranslations = {};
let translationRequest = 0;
function applyProductTranslations() {
  document.querySelectorAll('[data-original-name]').forEach(node => {
    const original = node.dataset.originalName;
    const text = activeTranslations[original] || original;
    if (node instanceof HTMLImageElement) node.alt = text;
    else node.textContent = text;
  });
}
async function renderEditorialLanguage(code) {
  const request = ++translationRequest;
  let translated = {};
  if (code !== 'en') {
    try {
      const response = await fetch('/text-' + code + '.json');
      if (response.ok) translated = await response.json();
    } catch {}
  }
  if (request !== translationRequest) return;
  activeTranslations = translated;
  for (const [node, original] of editorialNodes) {
    node.textContent = original.replace(original.trim(), translated[original.trim()] || original.trim());
  }
  document.querySelectorAll('[lang="en"], [data-editorial-language]').forEach(node => {
    if (node === document.documentElement) return;
    node.dataset.editorialLanguage = '';
    node.lang = code;
  });
  const pageHeading = document.querySelector('h1');
  if (pageHeading && !pageHeading.dataset.t) {
    document.title = code === 'en' ? originalPageTitle : pageHeading.textContent + ' · CNShopper';
  }
  applyProductTranslations();
}
selector.addEventListener('change', () => renderEditorialLanguage(selector.value));
renderEditorialLanguage(selector.value);
