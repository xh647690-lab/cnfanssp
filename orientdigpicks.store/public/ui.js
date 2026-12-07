const translations = {
 en:'Catalog|Categories|Register|Search|Latest listings|Details|Buy|Shoes|T-shirts|Jackets|Accessories|Electronics',
 zh:'商品目录|分类|注册|搜索|最新商品|详情|购买|鞋类|T恤|夹克|配饰|电子产品',
 de:'Katalog|Kategorien|Registrieren|Suchen|Neueste Angebote|Details|Kaufen|Schuhe|T-Shirts|Jacken|Zubehör|Elektronik',
 es:'Catálogo|Categorías|Registrarse|Buscar|Últimos productos|Detalles|Comprar|Zapatos|Camisetas|Chaquetas|Accesorios|Electrónica',
 fr:'Catalogue|Catégories|S’inscrire|Rechercher|Derniers articles|Détails|Acheter|Chaussures|T-shirts|Vestes|Accessoires|Électronique',
 it:'Catalogo|Categorie|Registrati|Cerca|Ultimi articoli|Dettagli|Acquista|Scarpe|Magliette|Giacche|Accessori|Elettronica',
 pl:'Katalog|Kategorie|Zarejestruj się|Szukaj|Najnowsze oferty|Szczegóły|Kup|Buty|Koszulki|Kurtki|Akcesoria|Elektronika',
 pt:'Catálogo|Categorias|Registar|Pesquisar|Últimos artigos|Detalhes|Comprar|Calçado|Camisetas|Casacos|Acessórios|Eletrónica',
 ro:'Catalog|Categorii|Înregistrare|Caută|Articole recente|Detalii|Cumpără|Pantofi|Tricouri|Jachete|Accesorii|Electronice',
 sv:'Katalog|Kategorier|Registrera|Sök|Senaste produkterna|Detaljer|Köp|Skor|T-tröjor|Jackor|Tillbehör|Elektronik',
 nl:'Catalogus|Categorieën|Registreren|Zoeken|Nieuwste artikelen|Details|Kopen|Schoenen|T-shirts|Jassen|Accessoires|Elektronica',
 da:'Katalog|Kategorier|Registrér|Søg|Nyeste varer|Detaljer|Køb|Sko|T-shirts|Jakker|Tilbehør|Elektronik',
 fi:'Luettelo|Kategoriat|Rekisteröidy|Hae|Uusimmat tuotteet|Tiedot|Osta|Kengät|T-paidat|Takit|Asusteet|Elektroniikka',
 el:'Κατάλογος|Κατηγορίες|Εγγραφή|Αναζήτηση|Νεότερα προϊόντα|Λεπτομέρειες|Αγορά|Παπούτσια|Μπλουζάκια|Μπουφάν|Αξεσουάρ|Ηλεκτρονικά',
 cs:'Katalog|Kategorie|Registrace|Hledat|Nejnovější produkty|Podrobnosti|Koupit|Obuv|Trička|Bundy|Doplňky|Elektronika',
 hu:'Katalógus|Kategóriák|Regisztráció|Keresés|Legújabb termékek|Részletek|Vásárlás|Cipők|Pólók|Dzsekik|Kiegészítők|Elektronika',
 bg:'Каталог|Категории|Регистрация|Търсене|Най-нови продукти|Подробности|Купи|Обувки|Тениски|Якета|Аксесоари|Електроника',
 sk:'Katalóg|Kategórie|Registrácia|Hľadať|Najnovšie produkty|Podrobnosti|Kúpiť|Obuv|Tričká|Bundy|Doplnky|Elektronika',
 hr:'Katalog|Kategorije|Registracija|Pretraži|Najnoviji artikli|Detalji|Kupi|Cipele|Majice|Jakne|Dodaci|Elektronika',
 sl:'Katalog|Kategorije|Registracija|Iskanje|Najnovejši izdelki|Podrobnosti|Kupi|Čevlji|Majice|Jakne|Dodatki|Elektronika',
 lt:'Katalogas|Kategorijos|Registracija|Ieškoti|Naujausios prekės|Išsamiau|Pirkti|Batai|Marškinėliai|Striukės|Priedai|Elektronika'
};
const origin = 'https://www.cnfanssp.com';
const selector = document.querySelector('#lang');
const query = document.querySelector('#query');
const extra = {
 en:'FAQ|Guides|View all',zh:'常见问题|购物指南|查看全部',de:'Häufige Fragen|Ratgeber|Alle anzeigen',es:'Preguntas frecuentes|Guías|Ver todo',fr:'Questions fréquentes|Guides|Tout voir',it:'Domande frequenti|Guide|Vedi tutto',pl:'Częste pytania|Poradniki|Zobacz wszystko',pt:'Perguntas frequentes|Guias|Ver tudo',ro:'Întrebări frecvente|Ghiduri|Vezi tot',sv:'Vanliga frågor|Guider|Visa alla',nl:'Veelgestelde vragen|Gidsen|Alles bekijken',da:'Ofte stillede spørgsmål|Guider|Se alle',fi:'Usein kysytyt kysymykset|Oppaat|Näytä kaikki',el:'Συχνές ερωτήσεις|Οδηγοί|Προβολή όλων',cs:'Časté dotazy|Průvodci|Zobrazit vše',hu:'Gyakori kérdések|Útmutatók|Összes megtekintése',bg:'Често задавани въпроси|Ръководства|Виж всички',sk:'Časté otázky|Sprievodcovia|Zobraziť všetko',hr:'Česta pitanja|Vodiči|Prikaži sve',sl:'Pogosta vprašanja|Vodniki|Prikaži vse',lt:'Dažniausi klausimai|Vadovai|Rodyti viską'
};
const pills = document.querySelector('#pills');
const grid = document.querySelector('#grid');

if (pills) ['shoes','t-shirts','jackets','accessories','electronics'].forEach((slug, index) => {
 const link = document.createElement('a');
 link.href = origin + '/' + slug + '/';
 link.dataset.i = index + 7;
 pills.append(link);
});

if (grid) for (const [path, image, name] of catalog) {
 const card = document.createElement('a');
 card.className = 'card';
 card.href = origin + path;
 const photo = document.createElement('img');
 photo.src = origin + image;
 photo.alt = '';
 photo.loading = 'lazy';
 const body = document.createElement('div');
 const title = document.createElement('strong');
 title.textContent = name;
 title.dataset.copy = localizedProducts[name];
 const details = document.createElement('span');
 details.dataset.i = 5;
 body.append(title, details);
 card.append(photo, body);
 grid.append(card);
}

for (const lang of Object.keys(translations)) {
 const names = new Intl.DisplayNames([lang], {type:'language'});
 selector.add(new Option(names.of(lang), lang));
}

function translate(lang) {
 const words = (translations[lang] + '|' + extra[lang]).split('|');
 document.documentElement.lang = lang;

 selector.value = lang;
 const copy = localizedContent[lang];
 selector.setAttribute('aria-label', copy[languageLabel]);
 document.querySelectorAll('[data-copy]').forEach(element => {
  element.textContent = copy[Number(element.dataset.copy)];
 });
 document.querySelectorAll('[data-copy-language]').forEach(element => {
  element.lang = lang;
 });
 document.querySelectorAll('[data-i]').forEach(element => {
  element.textContent = words[Number(element.dataset.i)];
 });
 if (query) {
  query.placeholder = words[3];
  query.setAttribute('aria-label', words[3]);
 }
}

let preferred = 'en';
try { preferred = localStorage.getItem('orientdig-language') || preferred; } catch {}
translate(Object.hasOwn(translations, preferred) ? preferred : 'en');
selector.addEventListener('change', () => {
 translate(selector.value);
 try { localStorage.setItem('orientdig-language', selector.value); } catch {}
});

function openLinkedQuestion() {
 const question = document.getElementById(location.hash.slice(1));
 if (question instanceof HTMLDetailsElement) question.open = true;
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);
