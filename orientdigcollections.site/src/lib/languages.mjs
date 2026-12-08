const keys = 'catalog categories guide register intro placeholder search all buy latest details jersey shoes hoodies shirts jackets pants headwear accessories electronics other faq articles sources'.split(' ')
const rows = `
en|English|Catalog|Categories|Guide|Register|Find products on CNFansSP and open the seller listing through OrientDig.|Search products on CNFansSP|Search|View all products|Buy on OrientDig|Latest products|View details|Jerseys|Shoes|Hoodies|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Electronics|Other items|FAQ|Articles|Sources
zh-CN|简体中文|商品目录|分类|使用指南|注册|在 CNFansSP 查找商品，然后通过 OrientDig 打开卖家商品页。|在 CNFansSP 搜索商品|搜索|查看全部商品|在 OrientDig 购买|最新商品|查看详情|球衣|鞋类|连帽衫|T 恤|夹克|长裤与短裤|帽饰|配饰|电子产品|其他商品|常见问题|文章|资料来源
de|Deutsch|Katalog|Kategorien|Anleitung|Registrieren|Finde Produkte auf CNFansSP und öffne das Angebot über OrientDig.|Produkte auf CNFansSP suchen|Suchen|Alle Produkte ansehen|Auf OrientDig kaufen|Neueste Produkte|Details ansehen|Trikots|Schuhe|Kapuzenpullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Elektronik|Sonstige Artikel|FAQ|Artikel|Quellen
es|Español|Catálogo|Categorías|Guía|Registrarse|Encuentra productos en CNFansSP y abre el anuncio del vendedor con OrientDig.|Buscar productos en CNFansSP|Buscar|Ver todos los productos|Comprar en OrientDig|Últimos productos|Ver detalles|Camisetas deportivas|Calzado|Sudaderas con capucha|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Electrónica|Otros artículos|Preguntas frecuentes|Artículos|Fuentes
fr|Français|Catalogue|Catégories|Guide|S’inscrire|Trouvez des produits sur CNFansSP et ouvrez l’annonce du vendeur via OrientDig.|Rechercher sur CNFansSP|Rechercher|Voir tous les produits|Acheter sur OrientDig|Derniers produits|Voir les détails|Maillots|Chaussures|Sweats à capuche|T-shirts|Vestes|Pantalons et shorts|Chapeaux et casquettes|Accessoires|Électronique|Autres articles|FAQ|Articles|Sources
it|Italiano|Catalogo|Categorie|Guida|Registrati|Trova i prodotti su CNFansSP e apri l’inserzione del venditore tramite OrientDig.|Cerca prodotti su CNFansSP|Cerca|Vedi tutti i prodotti|Acquista su OrientDig|Ultimi prodotti|Vedi dettagli|Maglie sportive|Scarpe|Felpe con cappuccio|Magliette|Giacche|Pantaloni e shorts|Cappelli|Accessori|Elettronica|Altri articoli|Domande frequenti|Articoli|Fonti
pl|Polski|Katalog|Kategorie|Poradnik|Zarejestruj się|Znajdź produkty na CNFansSP i otwórz ofertę sprzedawcy przez OrientDig.|Szukaj na CNFansSP|Szukaj|Zobacz wszystkie produkty|Kup na OrientDig|Najnowsze produkty|Zobacz szczegóły|Koszulki sportowe|Obuwie|Bluzy z kapturem|T-shirty|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Elektronika|Inne artykuły|Najczęstsze pytania|Artykuły|Źródła
pt|Português|Catálogo|Categorias|Guia|Registar|Encontre produtos na CNFansSP e abra o anúncio do vendedor através da OrientDig.|Pesquisar na CNFansSP|Pesquisar|Ver todos os produtos|Comprar na OrientDig|Produtos recentes|Ver detalhes|Camisolas desportivas|Calçado|Camisolas com capuz|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios|Eletrónica|Outros artigos|Perguntas frequentes|Artigos|Fontes
ro|Română|Catalog|Categorii|Ghid|Înregistrare|Găsește produse pe CNFansSP și deschide oferta vânzătorului prin OrientDig.|Caută produse pe CNFansSP|Caută|Vezi toate produsele|Cumpără pe OrientDig|Produse recente|Vezi detaliile|Tricouri sportive|Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni lungi și scurți|Șepci și pălării|Accesorii|Electronice|Alte articole|Întrebări frecvente|Articole|Surse
sv|Svenska|Katalog|Kategorier|Guide|Registrera dig|Hitta produkter på CNFansSP och öppna säljarens annons via OrientDig.|Sök produkter på CNFansSP|Sök|Visa alla produkter|Köp på OrientDig|Senaste produkterna|Visa detaljer|Matchtröjor|Skor|Huvtröjor|T-tröjor|Jackor|Byxor och shorts|Huvudbonader|Tillbehör|Elektronik|Övrigt|Vanliga frågor|Artiklar|Källor
nl|Nederlands|Catalogus|Categorieën|Handleiding|Registreren|Vind producten op CNFansSP en open de aanbieding via OrientDig.|Zoek producten op CNFansSP|Zoeken|Bekijk alle producten|Koop via OrientDig|Nieuwste producten|Bekijk details|Sportshirts|Schoenen|Hoodies|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Elektronica|Overige artikelen|Veelgestelde vragen|Artikelen|Bronnen
da|Dansk|Katalog|Kategorier|Guide|Opret konto|Find produkter på CNFansSP, og åbn sælgerens annonce via OrientDig.|Søg efter varer på CNFansSP|Søg|Se alle produkter|Køb på OrientDig|Nyeste produkter|Se detaljer|Spillertrøjer|Sko|Hættetrøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Elektronik|Andre varer|Ofte stillede spørgsmål|Artikler|Kilder
fi|Suomi|Luettelo|Kategoriat|Opas|Rekisteröidy|Etsi tuotteita CNFansSP:stä ja avaa myyjän ilmoitus OrientDigin kautta.|Etsi tuotteita CNFansSP:stä|Etsi|Näytä kaikki tuotteet|Osta OrientDigissä|Uusimmat tuotteet|Näytä tiedot|Pelipaidat|Kengät|Hupparit|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Elektroniikka|Muut tuotteet|Usein kysytyt kysymykset|Artikkelit|Lähteet
el|Ελληνικά|Κατάλογος|Κατηγορίες|Οδηγός|Εγγραφή|Βρείτε προϊόντα στο CNFansSP και ανοίξτε την καταχώριση μέσω του OrientDig.|Αναζήτηση στο CNFansSP|Αναζήτηση|Όλα τα προϊόντα|Αγορά στο OrientDig|Νεότερα προϊόντα|Λεπτομέρειες|Αθλητικές φανέλες|Παπούτσια|Φούτερ με κουκούλα|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Ηλεκτρονικά|Άλλα είδη|Συχνές ερωτήσεις|Άρθρα|Πηγές
cs|Čeština|Katalog|Kategorie|Průvodce|Registrace|Najděte zboží na CNFansSP a otevřete nabídku prodejce přes OrientDig.|Hledat zboží na CNFansSP|Hledat|Zobrazit všechny produkty|Koupit na OrientDig|Nejnovější produkty|Zobrazit podrobnosti|Dresy|Obuv|Mikiny s kapucí|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Elektronika|Ostatní zboží|Časté dotazy|Články|Zdroje
hu|Magyar|Katalógus|Kategóriák|Útmutató|Regisztráció|Keress termékeket a CNFansSP-n, majd nyisd meg az eladó ajánlatát az OrientDigen.|Keresés a CNFansSP-n|Keresés|Összes termék|Vásárlás az OrientDigen|Legújabb termékek|Részletek|Mezek|Cipők|Kapucnis pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Elektronika|Egyéb termékek|Gyakori kérdések|Cikkek|Források
bg|Български|Каталог|Категории|Ръководство|Регистрация|Намерете продукти в CNFansSP и отворете обявата на продавача чрез OrientDig.|Търсене в CNFansSP|Търсене|Всички продукти|Купете в OrientDig|Най-нови продукти|Вижте подробности|Спортни фланелки|Обувки|Суитшърти с качулка|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Електроника|Други стоки|Често задавани въпроси|Статии|Източници
sk|Slovenčina|Katalóg|Kategórie|Sprievodca|Registrácia|Nájdite tovar na CNFansSP a otvorte ponuku predajcu cez OrientDig.|Hľadať tovar na CNFansSP|Hľadať|Zobraziť všetky produkty|Kúpiť na OrientDig|Najnovšie produkty|Zobraziť podrobnosti|Dresy|Obuv|Mikiny s kapucňou|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Elektronika|Ostatný tovar|Časté otázky|Články|Zdroje
hr|Hrvatski|Katalog|Kategorije|Vodič|Registracija|Pronađite proizvode na CNFansSP-u i otvorite oglas putem OrientDiga.|Tražite proizvode na CNFansSP-u|Traži|Prikaži sve proizvode|Kupi na OrientDigu|Najnoviji proizvodi|Vidi pojedinosti|Dresovi|Obuća|Majice s kapuljačom|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Elektronika|Ostali artikli|Česta pitanja|Članci|Izvori
sl|Slovenščina|Katalog|Kategorije|Vodnik|Registracija|Poiščite izdelke na CNFansSP in odprite oglas prodajalca prek OrientDiga.|Iskanje izdelkov na CNFansSP|Išči|Prikaži vse izdelke|Kupi prek OrientDiga|Najnovejši izdelki|Poglej podrobnosti|Dresi|Obutev|Puloverji s kapuco|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Elektronika|Drugi izdelki|Pogosta vprašanja|Članki|Viri
lt|Lietuvių|Katalogas|Kategorijos|Vadovas|Registruotis|Raskite prekes CNFansSP ir atidarykite pardavėjo skelbimą per „OrientDig“.|Ieškoti prekių CNFansSP|Ieškoti|Rodyti visas prekes|Pirkti per „OrientDig“|Naujausios prekės|Peržiūrėti informaciją|Sportiniai marškinėliai|Avalynė|Džemperiai su gobtuvu|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Priedai|Elektronika|Kitos prekės|Dažniausi klausimai|Straipsniai|Šaltiniai
lv|Latviešu|Katalogs|Kategorijas|Ceļvedis|Reģistrēties|Atrodiet preces CNFansSP un atveriet pārdevēja sludinājumu, izmantojot OrientDig.|Meklēt preces CNFansSP|Meklēt|Skatīt visas preces|Pirkt ar OrientDig|Jaunākās preces|Skatīt informāciju|Sporta krekli|Apavi|Kapučjakas|T-krekli|Jakas|Bikses un šorti|Galvassegas|Aksesuāri|Elektronika|Citas preces|Biežāk uzdotie jautājumi|Raksti|Avoti
et|Eesti|Kataloog|Kategooriad|Juhend|Registreeru|Leia tooteid CNFansSP-st ja ava müüja kuulutus OrientDigi kaudu.|Otsi tooteid CNFansSP-st|Otsi|Kuva kõik tooted|Osta OrientDigi kaudu|Uusimad tooted|Vaata üksikasju|Spordisärgid|Jalanõud|Kapuutsiga pusad|T-särgid|Jakid|Püksid ja lühikesed püksid|Peakatted|Aksessuaarid|Elektroonika|Muud tooted|Korduma kippuvad küsimused|Artiklid|Allikad
ga|Gaeilge|Catalóg|Catagóirí|Treoir|Cláraigh|Aimsigh táirgí ar CNFansSP agus oscail fógra an díoltóra trí OrientDig.|Cuardaigh táirgí ar CNFansSP|Cuardaigh|Féach ar gach táirge|Ceannaigh ar OrientDig|Táirgí is déanaí|Féach ar na sonraí|Geansaithe spóirt|Bróga|Geansaithe le cochall|T-léinte|Seaicéid|Brístí agus brístí gearra|Ceannbheart|Oiriúintí|Leictreonaic|Earraí eile|Ceisteanna coitianta|Ailt|Foinsí
mt|Malti|Katalgu|Kategoriji|Gwida|Irreġistra|Sib prodotti fuq CNFansSP u iftaħ ir-reklam tal-bejjiegħ permezz ta’ OrientDig.|Fittex prodotti fuq CNFansSP|Fittex|Ara l-prodotti kollha|Ixtri fuq OrientDig|L-aħħar prodotti|Ara d-dettalji|Flokkijiet sportivi|Żraben|Flokkijiet bil-barnuża|T-shirts|Ġkieket|Qliezet u shorts|Kpiepel|Aċċessorji|Elettronika|Oġġetti oħra|Mistoqsijiet komuni|Artikli|Sorsi
`.trim().split('\n')

const dictionaries = new Map(rows.map(row => {
  const [code, name, ...values] = row.split('|')
  if (values.length !== keys.length) throw new Error('Incomplete translation: ' + code)
  return [code, { name, strings: Object.fromEntries(keys.map((key, i) => [key, values[i]])) }]
}))

const picker = document.querySelector('#language')
picker.replaceChildren(...[...dictionaries].map(([code, { name }]) => new Option(name, code)))
const copyNodes = document.querySelectorAll('[data-copy]')
const description = document.querySelector('[data-description]')
let current = 'en'
let newest = 0

async function apply(code) {
  const attempt = ++newest
  const { name, strings } = dictionaries.get(code)
  let copy
  try {
    const response = await fetch('/locales/' + code + '.json')
    if (!response.ok) throw new Error('Language file could not be loaded')
    copy = await response.json()
  } catch {
    if (attempt === newest) picker.value = current
    return
  }
  if (attempt !== newest) return

  current = code
  document.documentElement.lang = code
  picker.value = code
  picker.setAttribute('aria-label', name)
  document.querySelectorAll('[data-t]').forEach(element => {
    element.textContent = strings[element.dataset.t]
  })
  document.querySelectorAll('[data-placeholder]').forEach(element => {
    element.placeholder = strings[element.dataset.placeholder]
    element.setAttribute('aria-label', element.placeholder)
  })
  copyNodes.forEach(element => {
    element.textContent = copy[element.dataset.copy]
  })
  document.querySelectorAll('[data-copy-region]').forEach(element => {
    element.lang = code
  })
  description.content = copy[description.dataset.description]
  const path = location.pathname.split('/').filter(Boolean)
  const heading = document.querySelector('h1[data-copy]')?.textContent
  const label = heading || strings[path[0]]
  const brand = 'OrientDig ' + copy.spreadsheet
  document.title = label ? label + ' · ' + brand : brand
  try { localStorage.setItem('orientdig-language', code) } catch {}
}

let saved
try { saved = localStorage.getItem('orientdig-language') } catch {}
if (dictionaries.has(saved) && saved !== 'en') apply(saved)
picker.addEventListener('change', () => apply(picker.value))
