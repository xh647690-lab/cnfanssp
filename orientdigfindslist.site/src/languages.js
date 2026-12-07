const rows = {
  en: 'Find your next item|Browse CNFansSP listings and open products in OrientDig.|Search products|Search|Register|Categories|Latest listings|View all products|View details|Buy on OrientDig|Featured item|Product ID|Product data from',
  zh: '找到你想买的商品|浏览 CNFansSP 商品目录，在 OrientDig 打开代购页面。|搜索商品|搜索|注册|商品分类|最新商品|查看全部商品|查看详情|在 OrientDig 购买|精选商品|商品编号|商品数据来自',
  de: 'Finde deinen nächsten Artikel|Durchsuche CNFansSP und öffne Artikel in OrientDig.|Artikel suchen|Suchen|Registrieren|Kategorien|Neueste Angebote|Alle Artikel ansehen|Details ansehen|Bei OrientDig kaufen|Ausgewählter Artikel|Artikelnummer|Produktdaten von',
  es: 'Encuentra tu próximo artículo|Explora el catálogo de CNFansSP y abre los productos en OrientDig.|Buscar productos|Buscar|Registrarse|Categorías|Últimos artículos|Ver todos los productos|Ver detalles|Comprar en OrientDig|Artículo destacado|ID del producto|Datos de productos de',
  fr: 'Trouvez votre prochain article|Parcourez le catalogue CNFansSP et ouvrez les articles dans OrientDig.|Rechercher des produits|Rechercher|S’inscrire|Catégories|Derniers articles|Voir tous les produits|Voir les détails|Acheter sur OrientDig|Article en vedette|Identifiant du produit|Données produits de',
  it: 'Trova il tuo prossimo articolo|Sfoglia il catalogo CNFansSP e apri gli articoli su OrientDig.|Cerca prodotti|Cerca|Registrati|Categorie|Ultimi articoli|Vedi tutti i prodotti|Vedi dettagli|Acquista su OrientDig|Articolo in evidenza|ID prodotto|Dati dei prodotti da',
  pt: 'Encontre o seu próximo artigo|Explore o catálogo CNFansSP e abra os artigos na OrientDig.|Pesquisar produtos|Pesquisar|Registar-se|Categorias|Artigos recentes|Ver todos os produtos|Ver detalhes|Comprar na OrientDig|Artigo em destaque|ID do produto|Dados dos produtos de',
  pl: 'Znajdź kolejny produkt|Przeglądaj katalog CNFansSP i otwieraj produkty w OrientDig.|Szukaj produktów|Szukaj|Zarejestruj się|Kategorie|Najnowsze produkty|Zobacz wszystkie produkty|Zobacz szczegóły|Kup w OrientDig|Wyróżniony produkt|Identyfikator produktu|Dane produktów z',
  nl: 'Vind je volgende artikel|Blader door CNFansSP en open de artikelen in OrientDig.|Producten zoeken|Zoeken|Registreren|Categorieën|Nieuwste artikelen|Bekijk alle producten|Bekijk details|Koop via OrientDig|Uitgelicht artikel|Product-ID|Productgegevens van',
  sv: 'Hitta din nästa vara|Bläddra i CNFansSP och öppna varor i OrientDig.|Sök produkter|Sök|Registrera dig|Kategorier|Senaste varorna|Visa alla produkter|Visa detaljer|Köp via OrientDig|Utvald vara|Produkt-ID|Produktdata från',
  da: 'Find din næste vare|Gennemse CNFansSP, og åbn varer i OrientDig.|Søg efter produkter|Søg|Tilmeld dig|Kategorier|Nyeste varer|Se alle produkter|Se detaljer|Køb via OrientDig|Udvalgt vare|Produkt-id|Produktdata fra',
  fi: 'Löydä seuraava tuotteesi|Selaa CNFansSP-luetteloa ja avaa tuotteet OrientDigissa.|Hae tuotteita|Hae|Rekisteröidy|Tuoteryhmät|Uusimmat tuotteet|Näytä kaikki tuotteet|Näytä tiedot|Osta OrientDigissa|Poimittu tuote|Tuotetunnus|Tuotetiedot lähteestä',
  ro: 'Găsește următorul produs|Răsfoiește catalogul CNFansSP și deschide produsele în OrientDig.|Caută produse|Caută|Înregistrează-te|Categorii|Cele mai noi produse|Vezi toate produsele|Vezi detalii|Cumpără prin OrientDig|Produs recomandat|ID produs|Date despre produse de la',
  el: 'Βρες το επόμενο προϊόν σου|Περιηγήσου στον κατάλογο CNFansSP και άνοιξε προϊόντα στο OrientDig.|Αναζήτηση προϊόντων|Αναζήτηση|Εγγραφή|Κατηγορίες|Νεότερα προϊόντα|Όλα τα προϊόντα|Λεπτομέρειες|Αγορά μέσω OrientDig|Επιλεγμένο προϊόν|Κωδικός προϊόντος|Δεδομένα προϊόντων από',
  cs: 'Najděte svůj další produkt|Procházejte katalog CNFansSP a otevřete produkty v OrientDig.|Hledat produkty|Hledat|Registrovat se|Kategorie|Nejnovější produkty|Všechny produkty|Zobrazit podrobnosti|Koupit přes OrientDig|Vybraný produkt|ID produktu|Údaje o produktech z',
  hu: 'Találd meg a következő terméked|Böngészd a CNFansSP kínálatát, és nyisd meg a termékeket az OrientDig oldalán.|Termékek keresése|Keresés|Regisztráció|Kategóriák|Legújabb termékek|Összes termék|Részletek|Vásárlás az OrientDigen|Kiemelt termék|Termékazonosító|Termékadatok forrása:',
  bg: 'Намери следващия си продукт|Разгледай каталога на CNFansSP и отвори продуктите в OrientDig.|Търси продукти|Търси|Регистрация|Категории|Най-нови продукти|Всички продукти|Виж подробности|Купи през OrientDig|Избран продукт|Код на продукта|Данни за продуктите от',
  sk: 'Nájdi svoj ďalší produkt|Prehliadaj katalóg CNFansSP a otvor produkty v OrientDig.|Hľadať produkty|Hľadať|Registrovať sa|Kategórie|Najnovšie produkty|Všetky produkty|Zobraziť podrobnosti|Kúpiť cez OrientDig|Vybraný produkt|ID produktu|Údaje o produktoch z',
  hr: 'Pronađi svoj sljedeći proizvod|Pregledaj katalog CNFansSP i otvori proizvode na OrientDigu.|Pretraži proizvode|Pretraži|Registriraj se|Kategorije|Najnoviji proizvodi|Svi proizvodi|Pogledaj detalje|Kupi putem OrientDiga|Istaknuti proizvod|ID proizvoda|Podaci o proizvodima s',
  sl: 'Poišči svoj naslednji izdelek|Prebrskaj katalog CNFansSP in odpri izdelke v OrientDigu.|Išči izdelke|Išči|Registracija|Kategorije|Najnovejši izdelki|Vsi izdelki|Prikaži podrobnosti|Kupi prek OrientDiga|Izpostavljen izdelek|ID izdelka|Podatki o izdelkih iz',
  ja: '欲しい商品を見つけよう|CNFansSP の商品を探し、OrientDig で購入ページを開けます。|商品を検索|検索|登録|カテゴリー|新着商品|すべての商品を見る|詳細を見る|OrientDig で購入|注目商品|商品 ID|商品データ提供元',
  ko: '원하는 상품을 찾아보세요|CNFansSP 상품을 둘러보고 OrientDig에서 구매 페이지를 여세요.|상품 검색|검색|가입|카테고리|최신 상품|전체 상품 보기|상세 보기|OrientDig에서 구매|추천 상품|상품 ID|상품 데이터 출처',
  uk: 'Знайди свій наступний товар|Переглядай каталог CNFansSP і відкривай товари в OrientDig.|Пошук товарів|Шукати|Зареєструватися|Категорії|Найновіші товари|Усі товари|Переглянути деталі|Купити через OrientDig|Вибраний товар|Код товару|Дані про товари від',
  tr: 'Bir sonraki ürününü bul|CNFansSP kataloğuna göz at ve ürünleri OrientDig’de aç.|Ürün ara|Ara|Kayıt ol|Kategoriler|En yeni ürünler|Tüm ürünleri gör|Detayları gör|OrientDig üzerinden satın al|Öne çıkan ürün|Ürün kimliği|Ürün verilerinin kaynağı',
};

const keys = ['headline', 'intro', 'placeholder', 'search', 'register', 'categories', 'latest', 'all', 'details', 'buy', 'featured', 'id', 'source'];
export const copy = Object.fromEntries(Object.entries(rows).map(([code, row]) => {
  const values = row.split('|');
  if (values.length !== keys.length) throw new Error(`Incomplete locale: ${code}`);
  return [code, Object.fromEntries(keys.map((key, index) => [key, values[index]]))];
}));
