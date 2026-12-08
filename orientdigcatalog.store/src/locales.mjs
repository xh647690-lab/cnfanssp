const copy = {
en: 'English|Catalog|Categories|Register|Spreadsheet|Browse the CNFansSP catalog and open listings in OrientDig.|Search|Buy|Latest products|View all|Details|Search products|Language|Shoes,Hoodies/Sweaters,T-Shirts,Jackets,Pants/Shorts,Headwear,Accessories,Jerseys,Electronics,Other',
zh: '简体中文|商品目录|商品分类|注册|商品清单|浏览 CNFansSP 商品目录，在 OrientDig 打开购买页面。|搜索|购买|最新商品|查看全部|详情|搜索商品|语言|鞋类,卫衣／毛衣,T 恤,夹克,裤装／短裤,帽饰,配件,球衣,电子产品,其他',
de: 'Deutsch|Katalog|Kategorien|Registrieren|Produktliste|Durchsuche den CNFansSP-Katalog und öffne Angebote in OrientDig.|Suchen|Kaufen|Neueste Produkte|Alle ansehen|Details|Produkte suchen|Sprache|Schuhe,Kapuzenpullover/Pullover,T-Shirts,Jacken,Hosen/Shorts,Kopfbedeckungen,Accessoires,Trikots,Elektronik,Sonstiges',
es: 'Español|Catálogo|Categorías|Registrarse|Lista de productos|Explora el catálogo de CNFansSP y abre los anuncios en OrientDig.|Buscar|Comprar|Últimos productos|Ver todo|Detalles|Buscar productos|Idioma|Calzado,Sudaderas/Jerséis,Camisetas,Chaquetas,Pantalones/Shorts,Gorras y sombreros,Accesorios,Camisetas deportivas,Electrónica,Otros',
fr: 'Français|Catalogue|Catégories|Inscription|Liste de produits|Parcourez le catalogue CNFansSP et ouvrez les annonces dans OrientDig.|Rechercher|Acheter|Derniers produits|Tout voir|Détails|Rechercher des produits|Langue|Chaussures,Sweats/Pulls,T-shirts,Vestes,Pantalons/Shorts,Couvre-chefs,Accessoires,Maillots,Électronique,Autres',
it: 'Italiano|Catalogo|Categorie|Registrati|Elenco prodotti|Sfoglia il catalogo CNFansSP e apri le inserzioni in OrientDig.|Cerca|Acquista|Ultimi prodotti|Vedi tutti|Dettagli|Cerca prodotti|Lingua|Scarpe,Felpe/Maglioni,Magliette,Giacche,Pantaloni/Pantaloncini,Cappelli,Accessori,Maglie sportive,Elettronica,Altro',
pt: 'Português|Catálogo|Categorias|Criar conta|Lista de produtos|Explore o catálogo da CNFansSP e abra os anúncios no OrientDig.|Pesquisar|Comprar|Produtos recentes|Ver tudo|Detalhes|Pesquisar produtos|Idioma|Calçado,Camisolas/Moletons,Camisetas,Casacos,Calças/Calções,Chapéus,Acessórios,Camisetas esportivas,Eletrônicos,Outros',
nl: 'Nederlands|Catalogus|Categorieën|Registreren|Productlijst|Bekijk de CNFansSP-catalogus en open aanbiedingen in OrientDig.|Zoeken|Kopen|Nieuwste producten|Alles bekijken|Details|Producten zoeken|Taal|Schoenen,Hoodies/Truien,T-shirts,Jassen,Broeken/Shorts,Hoofddeksels,Accessoires,Sportshirts,Elektronica,Overig',
pl: 'Polski|Katalog|Kategorie|Zarejestruj się|Lista produktów|Przeglądaj katalog CNFansSP i otwieraj oferty w OrientDig.|Szukaj|Kup|Najnowsze produkty|Zobacz wszystkie|Szczegóły|Szukaj produktów|Język|Obuwie,Bluzy/Swetry,Koszulki,Kurtki,Spodnie/Szorty,Nakrycia głowy,Akcesoria,Koszulki sportowe,Elektronika,Inne',
ro: 'Română|Catalog|Categorii|Înregistrare|Listă de produse|Răsfoiește catalogul CNFansSP și deschide ofertele în OrientDig.|Caută|Cumpără|Produse recente|Vezi toate|Detalii|Caută produse|Limbă|Încălțăminte,Hanorace/Pulovere,Tricouri,Jachete,Pantaloni/Șorturi,Articole pentru cap,Accesorii,Tricouri sportive,Electronice,Altele',
sv: 'Svenska|Katalog|Kategorier|Registrera dig|Produktlista|Bläddra i CNFansSP:s katalog och öppna annonser i OrientDig.|Sök|Köp|Senaste produkter|Visa alla|Detaljer|Sök produkter|Språk|Skor,Huvtröjor/Tröjor,T-shirts,Jackor,Byxor/Shorts,Huvudbonader,Accessoarer,Matchtröjor,Elektronik,Övrigt',
da: 'Dansk|Katalog|Kategorier|Opret konto|Produktliste|Gennemse CNFansSP-kataloget og åbn opslag i OrientDig.|Søg|Køb|Nyeste produkter|Se alle|Detaljer|Søg efter produkter|Sprog|Sko,Hættetrøjer/Trøjer,T-shirts,Jakker,Bukser/Shorts,Hovedbeklædning,Tilbehør,Sportstrøjer,Elektronik,Andet',
fi: 'Suomi|Tuoteluettelo|Kategoriat|Rekisteröidy|Tuotelista|Selaa CNFansSP:n luetteloa ja avaa ilmoitukset OrientDigissä.|Hae|Osta|Uusimmat tuotteet|Näytä kaikki|Tiedot|Hae tuotteita|Kieli|Kengät,Hupparit/Neuleet,T-paidat,Takit,Housut/Shortsit,Päähineet,Asusteet,Pelipaidat,Elektroniikka,Muut',
el: 'Ελληνικά|Κατάλογος|Κατηγορίες|Εγγραφή|Λίστα προϊόντων|Περιηγηθείτε στον κατάλογο CNFansSP και ανοίξτε τις καταχωρίσεις στο OrientDig.|Αναζήτηση|Αγορά|Νεότερα προϊόντα|Προβολή όλων|Λεπτομέρειες|Αναζήτηση προϊόντων|Γλώσσα|Παπούτσια,Φούτερ/Πουλόβερ,Μπλουζάκια,Μπουφάν,Παντελόνια/Σορτς,Καπέλα,Αξεσουάρ,Αθλητικές φανέλες,Ηλεκτρονικά,Άλλα',
cs: 'Čeština|Katalog|Kategorie|Registrace|Seznam produktů|Procházejte katalog CNFansSP a otevírejte nabídky v OrientDig.|Hledat|Koupit|Nejnovější produkty|Zobrazit vše|Podrobnosti|Hledat produkty|Jazyk|Obuv,Mikiny/Svetry,Trička,Bundy,Kalhoty/Kraťasy,Pokrývky hlavy,Doplňky,Dresy,Elektronika,Ostatní',
hu: 'Magyar|Katalógus|Kategóriák|Regisztráció|Terméklista|Böngészd a CNFansSP katalógusát, és nyisd meg a hirdetéseket az OrientDigben.|Keresés|Vásárlás|Legújabb termékek|Összes megtekintése|Részletek|Termékek keresése|Nyelv|Cipők,Kapucnis felsők/Pulóverek,Pólók,Dzsekik,Nadrágok/Rövidnadrágok,Fejfedők,Kiegészítők,Mezek,Elektronika,Egyéb',
bg: 'Български|Каталог|Категории|Регистрация|Списък с продукти|Разгледайте каталога на CNFansSP и отворете обявите в OrientDig.|Търсене|Купи|Най-нови продукти|Виж всички|Подробности|Търсене на продукти|Език|Обувки,Суичъри/Пуловери,Тениски,Якета,Панталони/Шорти,Шапки,Аксесоари,Спортни фланелки,Електроника,Други',
sk: 'Slovenčina|Katalóg|Kategórie|Registrácia|Zoznam produktov|Prezerajte katalóg CNFansSP a otvárajte ponuky v OrientDig.|Hľadať|Kúpiť|Najnovšie produkty|Zobraziť všetko|Podrobnosti|Hľadať produkty|Jazyk|Obuv,Mikiny/Svetre,Tričká,Bundy,Nohavice/Šortky,Pokrývky hlavy,Doplnky,Dresy,Elektronika,Ostatné',
hr: 'Hrvatski|Katalog|Kategorije|Registracija|Popis proizvoda|Pregledajte katalog CNFansSP i otvorite oglase u OrientDigu.|Pretraži|Kupi|Najnoviji proizvodi|Prikaži sve|Detalji|Pretraži proizvode|Jezik|Obuća,Majice s kapuljačom/Džemperi,Majice kratkih rukava,Jakne,Hlače/Kratke hlače,Pokrivala za glavu,Dodaci,Dresovi,Elektronika,Ostalo',
sl: 'Slovenščina|Katalog|Kategorije|Registracija|Seznam izdelkov|Prebrskajte katalog CNFansSP in odprite oglase v OrientDigu.|Išči|Kupi|Najnovejši izdelki|Prikaži vse|Podrobnosti|Išči izdelke|Jezik|Obutev,Puloverji s kapuco/Puloverji,Majice,Jakne,Hlače/Kratke hlače,Pokrivala,Dodatki,Dresi,Elektronika,Drugo',
lt: 'Lietuvių|Katalogas|Kategorijos|Registruotis|Prekių sąrašas|Naršykite CNFansSP katalogą ir atverkite skelbimus „OrientDig“.|Ieškoti|Pirkti|Naujausios prekės|Rodyti visas|Informacija|Ieškoti prekių|Kalba|Avalynė,Džemperiai/Megztiniai,Marškinėliai,Striukės,Kelnės/Šortai,Galvos apdangalai,Aksesuarai,Sportiniai marškinėliai,Elektronika,Kita',
lv: 'Latviešu|Katalogs|Kategorijas|Reģistrēties|Preču saraksts|Pārlūkojiet CNFansSP katalogu un atveriet sludinājumus OrientDig.|Meklēt|Pirkt|Jaunākās preces|Skatīt visas|Informācija|Meklēt preces|Valoda|Apavi,Džemperi/Kapuces krekli,T krekli,Jakas,Bikses/Šorti,Galvassegas,Aksesuāri,Sporta krekli,Elektronika,Cits',
et: 'Eesti|Kataloog|Kategooriad|Registreeru|Tootenimekiri|Sirvi CNFansSP kataloogi ja ava kuulutused OrientDigis.|Otsi|Osta|Uusimad tooted|Vaata kõiki|Üksikasjad|Otsi tooteid|Keel|Jalatsid,Pusad/Kampsunid,T-särgid,Joped,Püksid/Lühikesed püksid,Peakatted,Aksessuaarid,Spordisärgid,Elektroonika,Muu',
ja: '日本語|商品カタログ|カテゴリー|登録|商品リスト|CNFansSP のカタログを閲覧し、OrientDig で商品ページを開けます。|検索|購入|新着商品|すべて見る|詳細|商品を検索|言語|靴,パーカー／セーター,Tシャツ,ジャケット,パンツ／ショートパンツ,帽子,アクセサリー,ユニフォーム,電化製品,その他',
ko: '한국어|상품 목록|카테고리|가입|상품 리스트|CNFansSP 목록에서 상품을 찾아 OrientDig에서 상품 페이지를 여세요.|검색|구매|최신 상품|전체 보기|상세 정보|상품 검색|언어|신발,후드／스웨터,티셔츠,재킷,바지／반바지,모자,액세서리,스포츠 유니폼,전자제품,기타'
};

export const locales = Object.fromEntries(Object.entries(copy).map(([code, row]) => {
  const [name, ...labels] = row.split('|');
  return [code, [name, labels.slice(0, -1), labels.at(-1).split(',')]];
}));

const editorialCopy = {
  en: 'FAQ|Guides|Sources|All guides|Frequently asked questions|Buying guides|Page',
  zh: '常见问题|选购指南|参考资料|全部指南|常见问题|选购指南|第',
  de: 'FAQ|Ratgeber|Quellen|Alle Ratgeber|Häufige Fragen|Einkaufsratgeber|Seite',
  es: 'Preguntas frecuentes|Guías|Fuentes|Todas las guías|Preguntas frecuentes|Guías de compra|Página',
  fr: 'FAQ|Guides|Sources|Tous les guides|Questions fréquentes|Guides d’achat|Page',
  it: 'FAQ|Guide|Fonti|Tutte le guide|Domande frequenti|Guide all’acquisto|Pagina',
  pt: 'Perguntas frequentes|Guias|Fontes|Todos os guias|Perguntas frequentes|Guias de compras|Página',
  nl: 'Veelgestelde vragen|Gidsen|Bronnen|Alle gidsen|Veelgestelde vragen|Koopgidsen|Pagina',
  pl: 'FAQ|Poradniki|Źródła|Wszystkie poradniki|Częste pytania|Poradniki zakupowe|Strona',
  ro: 'Întrebări frecvente|Ghiduri|Surse|Toate ghidurile|Întrebări frecvente|Ghiduri de cumpărături|Pagina',
  sv: 'Vanliga frågor|Guider|Källor|Alla guider|Vanliga frågor|Köpguider|Sida',
  da: 'Spørgsmål og svar|Guides|Kilder|Alle guides|Ofte stillede spørgsmål|Købsguides|Side',
  fi: 'Usein kysytyt kysymykset|Oppaat|Lähteet|Kaikki oppaat|Usein kysytyt kysymykset|Osto-oppaat|Sivu',
  el: 'Συχνές ερωτήσεις|Οδηγοί|Πηγές|Όλοι οι οδηγοί|Συχνές ερωτήσεις|Οδηγοί αγορών|Σελίδα',
  cs: 'Časté dotazy|Průvodci|Zdroje|Všichni průvodci|Časté dotazy|Nákupní průvodci|Strana',
  hu: 'Gyakori kérdések|Útmutatók|Források|Minden útmutató|Gyakori kérdések|Vásárlási útmutatók|Oldal',
  bg: 'Често задавани въпроси|Ръководства|Източници|Всички ръководства|Често задавани въпроси|Ръководства за покупки|Страница',
  sk: 'Časté otázky|Sprievodcovia|Zdroje|Všetci sprievodcovia|Časté otázky|Nákupní sprievodcovia|Strana',
  hr: 'Česta pitanja|Vodiči|Izvori|Svi vodiči|Česta pitanja|Vodiči za kupnju|Stranica',
  sl: 'Pogosta vprašanja|Vodniki|Viri|Vsi vodniki|Pogosta vprašanja|Nakupovalni vodniki|Stran',
  lt: 'Dažni klausimai|Vadovai|Šaltiniai|Visi vadovai|Dažni klausimai|Pirkimo vadovai|Puslapis',
  lv: 'Bieži uzdotie jautājumi|Ceļveži|Avoti|Visi ceļveži|Bieži uzdotie jautājumi|Iepirkšanās ceļveži|Lapa',
  et: 'Korduma kippuvad küsimused|Juhendid|Allikad|Kõik juhendid|Korduma kippuvad küsimused|Ostujuhendid|Leht',
  ja: 'よくある質問|ガイド|出典|すべてのガイド|よくある質問|購入ガイド|ページ',
  ko: '자주 묻는 질문|가이드|출처|모든 가이드|자주 묻는 질문|구매 가이드|페이지'
};

export const editorialLabels = Object.fromEntries(Object.entries(editorialCopy).map(([code, row]) => [code, row.split('|')]));
