const keys = ['catalog','categories','latest','register','intro','placeholder','search','all','buy','details','c0','c1','c2','c3','c4','c5','c6','c7'];
const rows = {
en:'Spreadsheet|Categories|Latest listings|Sign up|Browse products from CNFansSP and open the original listing before ordering through OrientDig.|Search products|Search|View full catalog|Buy on OrientDig|View details|Jerseys|Shoes|Sweatshirts|T-shirts|Jackets|Pants & shorts|Accessories|Electronics',
zh:'商品目录|商品分类|最新商品|注册|浏览 CNFansSP 商品，在通过 OrientDig 代购前查看原始商品详情。|搜索商品|搜索|查看完整目录|在 OrientDig 购买|查看详情|球衣|鞋履|卫衣|T 恤|外套|长裤和短裤|配饰|电子产品',
de:'Produktkatalog|Kategorien|Neue Angebote|Registrieren|Stöbere bei CNFansSP und öffne das Originalangebot, bevor du über OrientDig bestellst.|Produkte suchen|Suchen|Gesamten Katalog ansehen|Bei OrientDig kaufen|Details ansehen|Trikots|Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Accessoires|Elektronik',
es:'Catálogo|Categorías|Últimos productos|Registrarse|Explora los productos de CNFansSP y abre el anuncio original antes de pedir en OrientDig.|Buscar productos|Buscar|Ver catálogo completo|Comprar en OrientDig|Ver detalles|Camisetas deportivas|Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Accesorios|Electrónica',
fr:'Catalogue|Catégories|Derniers articles|S’inscrire|Parcourez les produits CNFansSP et consultez l’annonce originale avant de commander via OrientDig.|Rechercher des produits|Rechercher|Voir tout le catalogue|Acheter sur OrientDig|Voir les détails|Maillots|Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Accessoires|Électronique',
it:'Catalogo|Categorie|Ultimi articoli|Registrati|Esplora i prodotti CNFansSP e apri l’inserzione originale prima di ordinare tramite OrientDig.|Cerca prodotti|Cerca|Vedi il catalogo completo|Acquista su OrientDig|Vedi dettagli|Maglie sportive|Scarpe|Felpe|T-shirt|Giacche|Pantaloni e shorts|Accessori|Elettronica',
pl:'Katalog|Kategorie|Najnowsze oferty|Zarejestruj się|Przeglądaj produkty CNFansSP i otwórz oryginalną ofertę przed zamówieniem przez OrientDig.|Szukaj produktów|Szukaj|Zobacz cały katalog|Kup w OrientDig|Zobacz szczegóły|Koszulki sportowe|Buty|Bluzy|T-shirty|Kurtki|Spodnie i szorty|Akcesoria|Elektronika',
pt:'Catálogo|Categorias|Anúncios recentes|Registar|Explore os produtos da CNFansSP e abra o anúncio original antes de encomendar pela OrientDig.|Pesquisar produtos|Pesquisar|Ver catálogo completo|Comprar na OrientDig|Ver detalhes|Camisolas desportivas|Calçado|Sweatshirts|T-shirts|Casacos|Calças e calções|Acessórios|Eletrónica',
ro:'Catalog|Categorii|Produse recente|Înregistrare|Explorează produsele CNFansSP și deschide oferta originală înainte de a comanda prin OrientDig.|Caută produse|Caută|Vezi catalogul complet|Cumpără prin OrientDig|Vezi detalii|Tricouri sportive|Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Accesorii|Electronice',
sv:'Katalog|Kategorier|Senaste produkter|Registrera dig|Bläddra bland produkter från CNFansSP och öppna originalannonsen innan du beställer via OrientDig.|Sök produkter|Sök|Visa hela katalogen|Köp via OrientDig|Visa detaljer|Matchtröjor|Skor|Sweatshirts|T-shirts|Jackor|Byxor och shorts|Accessoarer|Elektronik',
nl:'Catalogus|Categorieën|Nieuwste producten|Registreren|Bekijk producten van CNFansSP en open de originele aanbieding voordat je via OrientDig bestelt.|Producten zoeken|Zoeken|Bekijk de hele catalogus|Koop via OrientDig|Bekijk details|Sportshirts|Schoenen|Sweatshirts|T-shirts|Jassen|Broeken en shorts|Accessoires|Elektronica',
da:'Katalog|Kategorier|Nyeste varer|Tilmeld dig|Gennemse varer fra CNFansSP, og åbn den originale annonce, før du bestiller via OrientDig.|Søg efter varer|Søg|Se hele kataloget|Køb via OrientDig|Se detaljer|Sportstrøjer|Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Tilbehør|Elektronik',
fi:'Tuoteluettelo|Kategoriat|Uusimmat tuotteet|Rekisteröidy|Selaa CNFansSP:n tuotteita ja avaa alkuperäinen ilmoitus ennen kuin tilaat OrientDigin kautta.|Etsi tuotteita|Hae|Näytä koko luettelo|Osta OrientDigin kautta|Näytä tiedot|Pelipaidat|Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Asusteet|Elektroniikka',
el:'Κατάλογος|Κατηγορίες|Νεότερα προϊόντα|Εγγραφή|Δες προϊόντα από το CNFansSP και άνοιξε την αρχική καταχώριση πριν παραγγείλεις μέσω OrientDig.|Αναζήτηση προϊόντων|Αναζήτηση|Δες όλο τον κατάλογο|Αγορά μέσω OrientDig|Δες λεπτομέρειες|Αθλητικές φανέλες|Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Αξεσουάρ|Ηλεκτρονικά',
cs:'Katalog|Kategorie|Nejnovější nabídky|Registrace|Prohlédněte si produkty z CNFansSP a před objednáním přes OrientDig otevřete původní nabídku.|Hledat produkty|Hledat|Zobrazit celý katalog|Koupit přes OrientDig|Zobrazit podrobnosti|Dresy|Boty|Mikiny|Trička|Bundy|Kalhoty a šortky|Doplňky|Elektronika',
hu:'Katalógus|Kategóriák|Legújabb termékek|Regisztráció|Böngéssz a CNFansSP termékei között, és rendelés előtt nyisd meg az eredeti hirdetést.|Termékek keresése|Keresés|Teljes katalógus|Vásárlás az OrientDigen|Részletek|Mezek|Cipők|Pulóverek|Pólók|Kabátok|Nadrágok és rövidnadrágok|Kiegészítők|Elektronika',
bg:'Каталог|Категории|Нови предложения|Регистрация|Разгледайте продуктите на CNFansSP и отворете оригиналната обява, преди да поръчате през OrientDig.|Търсене на продукти|Търси|Вижте целия каталог|Купете през OrientDig|Вижте подробности|Спортни фланелки|Обувки|Суитшърти|Тениски|Якета|Панталони и шорти|Аксесоари|Електроника',
sk:'Katalóg|Kategórie|Najnovšie ponuky|Registrácia|Prezrite si produkty z CNFansSP a otvorte pôvodnú ponuku pred objednaním cez OrientDig.|Hľadať produkty|Hľadať|Zobraziť celý katalóg|Kúpiť cez OrientDig|Zobraziť podrobnosti|Dresy|Obuv|Mikiny|Tričká|Bundy|Nohavice a šortky|Doplnky|Elektronika',
hr:'Katalog|Kategorije|Najnovije ponude|Registracija|Pregledaj proizvode na CNFansSP-u i otvori izvorni oglas prije naručivanja putem OrientDiga.|Pretraži proizvode|Pretraži|Prikaži cijeli katalog|Kupi putem OrientDiga|Pogledaj detalje|Dresovi|Obuća|Dukserice|Majice|Jakne|Hlače i kratke hlače|Dodaci|Elektronika',
sl:'Katalog|Kategorije|Najnovejše ponudbe|Registracija|Prebrskaj izdelke CNFansSP in odpri izvirno ponudbo pred naročilom prek OrientDiga.|Poišči izdelke|Išči|Prikaži celoten katalog|Kupi prek OrientDiga|Prikaži podrobnosti|Dresi|Čevlji|Puloverji|Majice|Jakne|Hlače in kratke hlače|Dodatki|Elektronika',
lt:'Katalogas|Kategorijos|Naujausios prekės|Registruotis|Naršykite CNFansSP prekes ir atidarykite pirminį skelbimą prieš užsakydami per „OrientDig“.|Ieškoti prekių|Ieškoti|Peržiūrėti visą katalogą|Pirkti per „OrientDig“|Peržiūrėti informaciją|Sportiniai marškinėliai|Avalynė|Džemperiai|Marškinėliai|Striukės|Kelnės ir šortai|Aksesuarai|Elektronika',
lv:'Katalogs|Kategorijas|Jaunākās preces|Reģistrēties|Pārlūko CNFansSP preces un atver oriģinālo sludinājumu pirms pasūtīšanas ar OrientDig.|Meklēt preces|Meklēt|Skatīt visu katalogu|Pirkt ar OrientDig|Skatīt detaļas|Sporta krekli|Apavi|Džemperi|T-krekli|Jakas|Bikses un šorti|Aksesuāri|Elektronika',
et:'Kataloog|Kategooriad|Uusimad tooted|Registreeru|Sirvi CNFansSP tooteid ja ava algne kuulutus enne OrientDigi kaudu tellimist.|Otsi tooteid|Otsi|Vaata kogu kataloogi|Osta OrientDigi kaudu|Vaata üksikasju|Spordisärgid|Jalatsid|Dressipluusid|T-särgid|Joped|Püksid ja lühikesed püksid|Aksessuaarid|Elektroonika',
ja:'商品カタログ|カテゴリー|新着商品|新規登録|CNFansSPの商品を探し、OrientDigで注文する前に元の商品ページを確認できます。|商品を検索|検索|全商品を見る|OrientDigで購入|詳細を見る|ユニフォーム|靴|スウェット|Tシャツ|ジャケット|パンツ・ショーツ|アクセサリー|電子機器'
};

const extraKeys = ['faq','guides','allFaq','allGuides','source','c8','c9','c10'];
const extra = {
en:'FAQ|Guides|All questions|All guides|Source|Headwear|Short sets|Other',
zh:'常见问题|购物指南|全部问题|全部指南|资料来源|帽饰|短款套装|其他',
de:'Häufige Fragen|Ratgeber|Alle Fragen|Alle Ratgeber|Quelle|Kopfbedeckungen|Kurze Sets|Sonstiges',
es:'Preguntas frecuentes|Guías|Todas las preguntas|Todas las guías|Fuente|Gorras y sombreros|Conjuntos cortos|Otros',
fr:'Questions fréquentes|Guides|Toutes les questions|Tous les guides|Source|Couvre-chefs|Ensembles courts|Autres',
it:'Domande frequenti|Guide|Tutte le domande|Tutte le guide|Fonte|Copricapi|Completi corti|Altro',
pl:'Częste pytania|Poradniki|Wszystkie pytania|Wszystkie poradniki|Źródło|Nakrycia głowy|Krótkie zestawy|Inne',
pt:'Perguntas frequentes|Guias|Todas as perguntas|Todos os guias|Fonte|Chapéus e bonés|Conjuntos curtos|Outros',
ro:'Întrebări frecvente|Ghiduri|Toate întrebările|Toate ghidurile|Sursă|Șepci și pălării|Seturi scurte|Altele',
sv:'Vanliga frågor|Guider|Alla frågor|Alla guider|Källa|Huvudbonader|Korta set|Övrigt',
nl:'Veelgestelde vragen|Gidsen|Alle vragen|Alle gidsen|Bron|Hoofddeksels|Korte sets|Overige',
da:'Ofte stillede spørgsmål|Vejledninger|Alle spørgsmål|Alle vejledninger|Kilde|Hovedbeklædning|Korte sæt|Andet',
fi:'Usein kysytyt kysymykset|Oppaat|Kaikki kysymykset|Kaikki oppaat|Lähde|Päähineet|Lyhyet asut|Muut',
el:'Συχνές ερωτήσεις|Οδηγοί|Όλες οι ερωτήσεις|Όλοι οι οδηγοί|Πηγή|Καπέλα|Κοντά σετ|Άλλα',
cs:'Časté otázky|Návody|Všechny otázky|Všechny návody|Zdroj|Pokrývky hlavy|Krátké komplety|Ostatní',
hu:'Gyakori kérdések|Útmutatók|Összes kérdés|Összes útmutató|Forrás|Sapka és kalap|Rövid szettek|Egyéb',
bg:'Често задавани въпроси|Ръководства|Всички въпроси|Всички ръководства|Източник|Шапки|Къси комплекти|Други',
sk:'Časté otázky|Návody|Všetky otázky|Všetky návody|Zdroj|Pokrývky hlavy|Krátke súpravy|Ostatné',
hr:'Česta pitanja|Vodiči|Sva pitanja|Svi vodiči|Izvor|Pokrivala za glavu|Kratki kompleti|Ostalo',
sl:'Pogosta vprašanja|Vodniki|Vsa vprašanja|Vsi vodniki|Vir|Pokrivala|Kratki kompleti|Drugo',
lt:'Dažni klausimai|Vadovai|Visi klausimai|Visi vadovai|Šaltinis|Galvos apdangalai|Trumpi komplektai|Kita',
lv:'Bieži uzdotie jautājumi|Ceļveži|Visi jautājumi|Visi ceļveži|Avots|Galvassegas|Īsie komplekti|Citi',
et:'Korduma kippuvad küsimused|Juhendid|Kõik küsimused|Kõik juhendid|Allikas|Peakatted|Lühikesed komplektid|Muu',
ja:'よくある質問|ガイド|すべての質問|すべてのガイド|出典|帽子|ショートセット|その他'
};

const editorial = [...document.querySelectorAll('[data-zh]')].map(element => ({
  element,
  english: element.textContent.trim(),
  chinese: element.dataset.zh
}));
const originalTitle = document.title;
const dictionaries = new Map();
let activeLocale = 'en';
let version = 0;

async function getDictionary(locale) {
  if (locale === 'zh' || locale === 'en' || !editorial.length) return {};
  if (!dictionaries.has(locale)) {
    dictionaries.set(locale, fetch('/translations/' + locale + '.json')
      .then(response => {
        if (!response.ok) throw new Error('Translation file unavailable');
        return response.json();
      })
      .catch(error => {
        dictionaries.delete(locale);
        throw error;
      }));
  }
  return dictionaries.get(locale);
}


const selector = document.querySelector('#language');
for (const locale of Object.keys(rows)) {
  const label = new Intl.DisplayNames([locale], { type: 'language' }).of(locale);
  selector.add(new Option(label, locale));
}

function update(locale, dictionary) {
  const messages = Object.fromEntries((rows[locale]+'|'+extra[locale]).split('|').map((value, index) => [[...keys, ...extraKeys][index], value]));
  document.documentElement.lang = locale;
  for (const {element, english, chinese} of editorial) {
    element.textContent = locale === 'zh' ? chinese : dictionary[english] ?? english;
    element.lang = locale;
  }
  for (const element of document.querySelectorAll('[data-t]')) {
    element.textContent = messages[element.dataset.t];
  }
  for (const field of document.querySelectorAll('[data-placeholder]')) {
    field.placeholder = messages[field.dataset.placeholder];
    field.setAttribute('aria-label', field.placeholder);
  }
  const heading = document.querySelector('h1');
  if (locale === 'en' || !heading) {
    document.title = originalTitle;
  } else {
    const title = heading.innerText.replace(/\s+/g, ' ').trim();
    document.title = title.startsWith('OrientDig') ? title : title + ' | OrientDig';
  }
  selector.setAttribute('aria-label', new Intl.DisplayNames([locale], { type: 'language' }).of(locale));
  const prices = new Intl.NumberFormat(locale, {style:'currency',currency:'CNY',currencyDisplay:'narrowSymbol',maximumFractionDigits:2});
  for (const element of document.querySelectorAll('[data-price]')) {
    element.textContent = prices.format(Number(element.dataset.price));
  }
}

async function selectLanguage(locale) {
  const request = ++version;
  try {
    const dictionary = await getDictionary(locale);
    if (request !== version) return;
    if (locale !== 'zh' && locale !== 'en' && editorial.some(({english}) => !dictionary[english])) {
      throw new Error('Translation file incomplete');
    }
    update(locale, dictionary);
    activeLocale = locale;
    localStorage.setItem('orientdig-language', locale);
  } catch (error) {
    if (request === version) selector.value = activeLocale;
    console.error(error);
  }
}

const saved = localStorage.getItem('orientdig-language');
selector.value = Object.hasOwn(rows, saved) ? saved : 'en';
selectLanguage(selector.value);
selector.addEventListener('change', () => selectLanguage(selector.value));

function openQuestion() {
  const item = document.getElementById(location.hash.slice(1));
  if (item instanceof HTMLDetailsElement) item.open = true;
}

openQuestion();
window.addEventListener('hashchange', openQuestion);
