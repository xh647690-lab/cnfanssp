const rows = [
'en|English|Product catalog|Categories|Products|Sign up|Search|Browse all|View details|Search products|Guides|Sources',
'zh|简体中文|商品目录|分类|商品|注册|搜索|查看全部|查看详情|搜索商品|购买指南|来源',
'ja|日本語|商品カタログ|カテゴリー|商品|新規登録|検索|すべて見る|詳細を見る|商品を検索|購入ガイド|出典',
'ko|한국어|상품 카탈로그|카테고리|상품|가입|검색|전체 보기|상세 보기|상품 검색|구매 가이드|출처',
'de|Deutsch|Produktkatalog|Kategorien|Produkte|Registrieren|Suchen|Alle ansehen|Details ansehen|Produkte suchen|Ratgeber|Quellen',
'es|Español|Catálogo de productos|Categorías|Productos|Registrarse|Buscar|Ver todo|Ver detalles|Buscar productos|Guías|Fuentes',
'fr|Français|Catalogue de produits|Catégories|Produits|S’inscrire|Rechercher|Tout voir|Voir les détails|Rechercher des produits|Guides|Sources',
'it|Italiano|Catalogo prodotti|Categorie|Prodotti|Registrati|Cerca|Vedi tutto|Vedi dettagli|Cerca prodotti|Guide|Fonti',
'pt|Português|Catálogo de produtos|Categorias|Produtos|Criar conta|Pesquisar|Ver tudo|Ver detalhes|Pesquisar produtos|Guias|Fontes',
'nl|Nederlands|Productcatalogus|Categorieën|Producten|Registreren|Zoeken|Alles bekijken|Details bekijken|Producten zoeken|Gidsen|Bronnen',
'pl|Polski|Katalog produktów|Kategorie|Produkty|Zarejestruj się|Szukaj|Zobacz wszystkie|Zobacz szczegóły|Szukaj produktów|Poradniki|Źródła',
'ro|Română|Catalog de produse|Categorii|Produse|Înregistrare|Caută|Vezi toate|Vezi detalii|Caută produse|Ghiduri|Surse',
'sv|Svenska|Produktkatalog|Kategorier|Produkter|Registrera dig|Sök|Visa alla|Visa detaljer|Sök produkter|Guider|Källor',
'da|Dansk|Produktkatalog|Kategorier|Produkter|Opret konto|Søg|Se alle|Se detaljer|Søg produkter|Vejledninger|Kilder',
'fi|Suomi|Tuoteluettelo|Kategoriat|Tuotteet|Rekisteröidy|Hae|Näytä kaikki|Näytä tiedot|Hae tuotteita|Oppaat|Lähteet',
'el|Ελληνικά|Κατάλογος προϊόντων|Κατηγορίες|Προϊόντα|Εγγραφή|Αναζήτηση|Προβολή όλων|Προβολή λεπτομερειών|Αναζήτηση προϊόντων|Οδηγοί|Πηγές',
'cs|Čeština|Katalog produktů|Kategorie|Produkty|Registrace|Hledat|Zobrazit vše|Zobrazit podrobnosti|Hledat produkty|Průvodce|Zdroje',
'hu|Magyar|Termékkatalógus|Kategóriák|Termékek|Regisztráció|Keresés|Összes megtekintése|Részletek|Termékek keresése|Útmutatók|Források',
'bg|Български|Каталог на продукти|Категории|Продукти|Регистрация|Търсене|Вижте всички|Вижте подробности|Търсене на продукти|Ръководства|Източници',
'sk|Slovenčina|Katalóg produktov|Kategórie|Produkty|Registrácia|Hľadať|Zobraziť všetky|Zobraziť podrobnosti|Hľadať produkty|Sprievodcovia|Zdroje',
'hr|Hrvatski|Katalog proizvoda|Kategorije|Proizvodi|Registracija|Traži|Prikaži sve|Prikaži detalje|Traži proizvode|Vodiči|Izvori',
'sl|Slovenščina|Katalog izdelkov|Kategorije|Izdelki|Registracija|Išči|Prikaži vse|Prikaži podrobnosti|Išči izdelke|Vodniki|Viri',
'lt|Lietuvių|Produktų katalogas|Kategorijos|Produktai|Registruotis|Ieškoti|Peržiūrėti visus|Peržiūrėti informaciją|Ieškoti produktų|Vadovai|Šaltiniai',
'lv|Latviešu|Produktu katalogs|Kategorijas|Produkti|Reģistrēties|Meklēt|Skatīt visu|Skatīt informāciju|Meklēt produktus'
];
export const languages: Record<string,string[]> = Object.fromEntries(rows.map(row => {
  const [code,...labels] = row.split('|');
  return [code,labels];
}));
