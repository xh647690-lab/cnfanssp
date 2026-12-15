const labels = ['catalog','categories','register','title','intro','placeholder','search','listing','details','buy','all','loading','unavailable','source','shoe','hoodie','shirt','jacket','pants','accessory','jersey','electronics'];
const languages = {
  en: ['English','Catalog|Categories|Register|Find products for CSSBuy|Browse CNFansSP and open the original listing before ordering.|Search by name or ID|Search|Sample listing|View details|Open CSSBuy|View all|Loading from CNFansSP…|CNFansSP could not load the catalog. Try opening it directly.|Product source|Shoes|Hoodies|T-shirts|Jackets|Pants and shorts|Accessories|Jerseys|Electronics'],
  'zh-CN': ['简体中文','商品目录|分类|注册|在 CSSBuy 找商品|浏览 CNFansSP，下单前查看原商品详情。|按名称或商品 ID 搜索|搜索|样例商品|查看详情|打开 CSSBuy|查看全部|正在读取 CNFansSP…|暂时无法读取 CNFansSP 商品目录，可直接打开主站查看。|商品来源|鞋类|卫衣|T 恤|夹克|裤子和短裤|配饰|球衣|电子产品'],
  es: ['Español','Catálogo|Categorías|Registrarse|Encuentra productos para CSSBuy|Explora CNFansSP y abre la ficha original antes de comprar.|Busca por nombre o ID|Buscar|Producto de ejemplo|Ver detalles|Abrir CSSBuy|Ver todos|Cargando desde CNFansSP…|No se pudo cargar el catálogo. Ábrelo en CNFansSP.|Origen|Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Accesorios|Camisetas deportivas|Electrónica'],
  fr: ['Français','Catalogue|Catégories|Inscription|Trouvez des produits pour CSSBuy|Parcourez CNFansSP et ouvrez la fiche d’origine avant de commander.|Rechercher par nom ou ID|Rechercher|Produit exemple|Voir la fiche|Ouvrir CSSBuy|Tout voir|Chargement depuis CNFansSP…|Catalogue indisponible. Ouvrez directement CNFansSP.|Source|Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Accessoires|Maillots|Électronique'],
  de: ['Deutsch','Katalog|Kategorien|Registrieren|Produkte für CSSBuy finden|Durchsuche CNFansSP und öffne das Originalangebot vor der Bestellung.|Nach Name oder ID suchen|Suchen|Beispielprodukt|Details ansehen|CSSBuy öffnen|Alle ansehen|Wird von CNFansSP geladen…|Der Katalog ist nicht verfügbar. Öffne CNFansSP direkt.|Produktquelle|Schuhe|Hoodies|T-Shirts|Jacken|Hosen und Shorts|Accessoires|Trikots|Elektronik'],
  it: ['Italiano','Catalogo|Categorie|Registrati|Trova prodotti per CSSBuy|Sfoglia CNFansSP e apri la scheda originale prima di ordinare.|Cerca per nome o ID|Cerca|Prodotto di esempio|Vedi dettagli|Apri CSSBuy|Vedi tutti|Caricamento da CNFansSP…|Catalogo non disponibile. Apri CNFansSP direttamente.|Fonte|Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Accessori|Maglie sportive|Elettronica'],
  pt: ['Português','Catálogo|Categorias|Criar conta|Encontre produtos para CSSBuy|Explore o CNFansSP e abra a página original antes de encomendar.|Pesquise por nome ou ID|Pesquisar|Produto de exemplo|Ver detalhes|Abrir CSSBuy|Ver todos|A carregar do CNFansSP…|Catálogo indisponível. Abra o CNFansSP diretamente.|Origem|Calçado|Camisolas com capuz|T-shirts|Casacos|Calças e calções|Acessórios|Camisolas desportivas|Eletrónica'],
  pl: ['Polski','Katalog|Kategorie|Zarejestruj się|Znajdź produkty dla CSSBuy|Przeglądaj CNFansSP i otwórz oryginalną ofertę przed zamówieniem.|Szukaj po nazwie lub ID|Szukaj|Przykładowy produkt|Zobacz szczegóły|Otwórz CSSBuy|Pokaż wszystko|Ładowanie z CNFansSP…|Katalog niedostępny. Otwórz CNFansSP bezpośrednio.|Źródło|Buty|Bluzy|Koszulki|Kurtki|Spodnie i szorty|Akcesoria|Koszulki sportowe|Elektronika'],
  nl: ['Nederlands','Catalogus|Categorieën|Registreren|Vind producten voor CSSBuy|Bekijk CNFansSP en open de oorspronkelijke aanbieding vóór je bestelt.|Zoek op naam of ID|Zoeken|Voorbeeldproduct|Details bekijken|CSSBuy openen|Alles bekijken|Laden vanaf CNFansSP…|Catalogus niet beschikbaar. Open CNFansSP rechtstreeks.|Bron|Schoenen|Hoodies|T-shirts|Jassen|Broeken en shorts|Accessoires|Sportshirts|Elektronica'],
  sv: ['Svenska','Katalog|Kategorier|Registrera dig|Hitta produkter för CSSBuy|Bläddra på CNFansSP och öppna originalannonsen innan du beställer.|Sök på namn eller ID|Sök|Exempelprodukt|Visa detaljer|Öppna CSSBuy|Visa alla|Läser in från CNFansSP…|Katalogen är inte tillgänglig. Öppna CNFansSP direkt.|Källa|Skor|Huvtröjor|T-shirts|Jackor|Byxor och shorts|Accessoarer|Matchtröjor|Elektronik'],
  da: ['Dansk','Katalog|Kategorier|Opret konto|Find produkter til CSSBuy|Se CNFansSP og åbn den originale vare før bestilling.|Søg efter navn eller id|Søg|Eksempelvare|Se detaljer|Åbn CSSBuy|Se alle|Indlæser fra CNFansSP…|Kataloget er utilgængeligt. Åbn CNFansSP direkte.|Kilde|Sko|Hættetrøjer|T-shirts|Jakker|Bukser og shorts|Tilbehør|Sportstrøjer|Elektronik'],
  fi: ['Suomi','Tuoteluettelo|Kategoriat|Rekisteröidy|Etsi tuotteita CSSBuyta varten|Selaa CNFansSP:tä ja avaa alkuperäinen ilmoitus ennen tilaamista.|Hae nimellä tai tunnuksella|Hae|Esimerkkituote|Katso tiedot|Avaa CSSBuy|Näytä kaikki|Ladataan CNFansSP:stä…|Luettelo ei ole saatavilla. Avaa CNFansSP suoraan.|Lähde|Kengät|Hupparit|T-paidat|Takit|Housut ja shortsit|Asusteet|Pelipaidat|Elektroniikka'],
  ro: ['Română','Catalog|Categorii|Înregistrare|Găsește produse pentru CSSBuy|Explorează CNFansSP și deschide oferta originală înainte să comanzi.|Caută după nume sau ID|Caută|Produs exemplu|Vezi detalii|Deschide CSSBuy|Vezi toate|Se încarcă din CNFansSP…|Catalog indisponibil. Deschide direct CNFansSP.|Sursă|Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Accesorii|Tricouri sport|Electronice'],
  cs: ['Čeština','Katalog|Kategorie|Registrace|Najděte produkty pro CSSBuy|Prohlédněte si CNFansSP a před objednáním otevřete původní nabídku.|Hledat podle názvu nebo ID|Hledat|Ukázkový produkt|Zobrazit podrobnosti|Otevřít CSSBuy|Zobrazit vše|Načítání z CNFansSP…|Katalog není dostupný. Otevřete přímo CNFansSP.|Zdroj|Boty|Mikiny|Trička|Bundy|Kalhoty a šortky|Doplňky|Dresy|Elektronika'],
  hu: ['Magyar','Katalógus|Kategóriák|Regisztráció|Keress termékeket a CSSBuyhoz|Böngészd a CNFansSP-t, és rendelés előtt nyisd meg az eredeti ajánlatot.|Keresés név vagy azonosító alapján|Keresés|Példatermék|Részletek|CSSBuy megnyitása|Összes megtekintése|Betöltés a CNFansSP-ről…|A katalógus nem elérhető. Nyisd meg közvetlenül a CNFansSP-t.|Forrás|Cipők|Kapucnis pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Kiegészítők|Mezek|Elektronika'],
  el: ['Ελληνικά','Κατάλογος|Κατηγορίες|Εγγραφή|Βρείτε προϊόντα για το CSSBuy|Περιηγηθείτε στο CNFansSP και ανοίξτε την αρχική καταχώριση πριν παραγγείλετε.|Αναζήτηση με όνομα ή ID|Αναζήτηση|Ενδεικτικό προϊόν|Λεπτομέρειες|Άνοιγμα CSSBuy|Προβολή όλων|Φόρτωση από το CNFansSP…|Ο κατάλογος δεν είναι διαθέσιμος. Ανοίξτε το CNFansSP.|Πηγή|Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά'],
  sk: ['Slovenčina','Katalóg|Kategórie|Registrácia|Nájdite produkty pre CSSBuy|Prehliadajte CNFansSP a pred objednávkou otvorte pôvodnú ponuku.|Hľadať podľa názvu alebo ID|Hľadať|Ukážkový produkt|Zobraziť podrobnosti|Otvoriť CSSBuy|Zobraziť všetko|Načítava sa z CNFansSP…|Katalóg nie je dostupný. Otvorte priamo CNFansSP.|Zdroj|Obuv|Mikiny|Tričká|Bundy|Nohavice a šortky|Doplnky|Dresy|Elektronika'],
  hr: ['Hrvatski','Katalog|Kategorije|Registracija|Pronađite proizvode za CSSBuy|Pregledajte CNFansSP i otvorite izvorni oglas prije narudžbe.|Pretraži po nazivu ili ID-u|Traži|Primjer proizvoda|Pogledaj detalje|Otvori CSSBuy|Pogledaj sve|Učitavanje s CNFansSP-a…|Katalog nije dostupan. Otvorite CNFansSP izravno.|Izvor|Obuća|Majice s kapuljačom|Majice|Jakne|Hlače i kratke hlače|Dodaci|Dresovi|Elektronika'],
  ja: ['日本語','商品一覧|カテゴリー|登録|CSSBuy 向けの商品を探す|CNFansSP を見て、注文前に元の商品ページを確認できます。|商品名または ID で検索|検索|サンプル商品|詳細を見る|CSSBuy を開く|すべて見る|CNFansSP から読み込み中…|商品一覧を読み込めません。CNFansSP を直接開いてください。|商品データの出典|シューズ|パーカー|Tシャツ|ジャケット|パンツ・ショーツ|アクセサリー|ユニフォーム|電子機器'],
  ko: ['한국어','상품 목록|카테고리|가입|CSSBuy에서 구매할 상품 찾기|CNFansSP에서 상품을 둘러보고 주문 전에 원본 페이지를 확인하세요.|상품명 또는 ID로 검색|검색|예시 상품|상세 보기|CSSBuy 열기|전체 보기|CNFansSP에서 불러오는 중…|목록을 불러올 수 없습니다. CNFansSP를 직접 열어 보세요.|상품 출처|신발|후드티|티셔츠|재킷|바지 및 반바지|액세서리|유니폼|전자제품'],
  tr: ['Türkçe','Katalog|Kategoriler|Kayıt ol|CSSBuy için ürün bul|CNFansSP kataloğuna göz at ve siparişten önce orijinal ilanı aç.|Ada veya ürün kimliğine göre ara|Ara|Örnek ürün|Ayrıntıları göster|CSSBuy’u aç|Tümünü göster|CNFansSP’den yükleniyor…|Katalog yüklenemedi. CNFansSP’yi doğrudan aç.|Kaynak|Ayakkabı|Kapüşonlu üstler|Tişörtler|Ceketler|Pantolon ve şort|Aksesuarlar|Formalar|Elektronik'],
  vi: ['Tiếng Việt','Danh mục|Phân loại|Đăng ký|Tìm sản phẩm cho CSSBuy|Duyệt CNFansSP và mở trang gốc trước khi đặt hàng.|Tìm theo tên hoặc mã sản phẩm|Tìm kiếm|Sản phẩm mẫu|Xem chi tiết|Mở CSSBuy|Xem tất cả|Đang tải từ CNFansSP…|Không tải được danh mục. Hãy mở trực tiếp CNFansSP.|Nguồn sản phẩm|Giày|Áo hoodie|Áo thun|Áo khoác|Quần dài và quần short|Phụ kiện|Áo thể thao|Đồ điện tử']
};
const guideLabels = ['Guides','指南','Guías','Guides','Ratgeber','Guide','Guias','Poradniki','Gidsen','Guider','Vejledninger','Oppaat','Ghiduri','Průvodci','Útmutatók','Οδηγοί','Sprievodcovia','Vodiči','ガイド','가이드','Rehberler','Hướng dẫn'];
const referenceLabels = ['References','参考资料','Fuentes','Sources','Quellen','Fonti','Fontes','Źródła','Bronnen','Källor','Kilder','Lähteet','Surse','Zdroje','Források','Πηγές','Zdroje','Izvori','参考資料','출처','Kaynaklar','Nguồn'];
const faqLabels = ['FAQ','常见问题','Preguntas frecuentes','FAQ','Häufige Fragen','Domande frequenti','Perguntas frequentes','Najczęstsze pytania','Veelgestelde vragen','Vanliga frågor','Ofte stillede spørgsmål','Usein kysytyt kysymykset','Întrebări frecvente','Časté dotazy','Gyakori kérdések','Συχνές ερωτήσεις','Časté otázky','Česta pitanja','よくある質問','자주 묻는 질문','Sık sorulan sorular','Câu hỏi thường gặp'];
const base = 'https://www.cnfanssp.com/';
const routes = {shoe:'shoes/',hoodie:'hoodies-sweaters/',shirt:'t-shirts/',jacket:'jackets/',pants:'pants-shorts/',accessory:'accessories/',jersey:'Jersey/',electronics:'electronics/'};
const select = document.querySelector('#language');
for (const [code,[name]] of Object.entries(languages)) select.add(new Option(name,code));
for (const [label, path] of Object.entries(routes)) {
  const link = document.createElement('a');
  link.className = 'category';
  link.href = new URL(path,base);
  link.dataset.t = label;
  document.querySelector('#category-links')?.append(link);
}
const root = document.documentElement;
const description = document.querySelector('meta[name="description"]');
const defaultDescription = description?.content;
const editorial = [...document.querySelectorAll('.localized')].map(wrapper => ({
  source: wrapper.querySelector('.local-en').textContent,
  target: wrapper.querySelector('.local-other')
}));
const localeRequests = new Map();
let languageVersion = 0;
let activeLanguage = 'en';

function getEditorial(code) {
  if (!localeRequests.has(code)) {
    const request = fetch('/locale/'+code+'.json').then(async response => {
      if (!response.ok) throw new Error('Language unavailable');
      return response.json();
    });
    localeRequests.set(code, request);
    request.catch(() => localeRequests.delete(code));
  }
  return localeRequests.get(code);
}

async function changeLanguage(code) {
  const version = ++languageVersion;
  const translated = code !== 'en' && code !== 'zh-CN';
  try {
    const copy = translated ? await getEditorial(code) : null;
    if (version !== languageVersion) return;
    if (copy) {
      for (const {source,target} of editorial) {
        target.textContent = copy[source];
      }
      root.dataset.editorialLocale = code;
    } else {
      delete root.dataset.editorialLocale;
    }
    if (description) description.content = code === 'zh-CN' ? description.dataset.descriptionZh : copy?.[defaultDescription] ?? defaultDescription;
    activeLanguage = code;
    translate(code);
    select.value = code;
    localStorage.setItem('cssbuy264-language',code);
  } catch {
    if (version === languageVersion) select.value = activeLanguage;
  }
}

function translate(code) {
  const [name, words] = languages[code];
  const values = words.split('|');
  const dictionary = Object.fromEntries(labels.map((key, i) => [key, values[i]]));
  const index = Object.keys(languages).indexOf(code);
  dictionary.guides = guideLabels[index];
  dictionary.faq = faqLabels[index];
  dictionary.references = referenceLabels[index];
  root.lang = code;
  const heading = document.querySelector('h1');
  select.setAttribute('aria-label',name);
  document.querySelectorAll('[data-t]').forEach(el => {el.textContent = dictionary[el.dataset.t];});
  document.querySelectorAll('[data-placeholder]').forEach(el => {
    el.placeholder = dictionary[el.dataset.placeholder];
    el.setAttribute('aria-label',el.placeholder);
  });
  if (heading) document.title = heading.innerText.trim() + ' · CSSBuy';
}
const stored = localStorage.getItem('cssbuy264-language');
select.addEventListener('change',() => changeLanguage(select.value));
translate('en');
if (Object.hasOwn(languages,stored)) changeLanguage(stored);

async function load() {
  const status = document.querySelector('#catalog-state');
  try {
    const response = await fetch('/catalog.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    const items = await response.json();
    for (const item of items) {
      const link = document.createElement('a');
      link.className = 'product';
      link.href = item.url;
      if (item.image) {
        const image = new Image();
        image.loading = 'lazy';
        image.alt = '';
        image.addEventListener('error',() => image.remove(),{once:true});
        image.src = item.image;
        link.append(image);
      }
      const title = document.createElement('span');
      title.textContent = item.name;
      link.append(title);
      document.querySelector('#products').append(link);
    }
    status.hidden = true;
    document.querySelector('#catalog-sample')?.setAttribute('hidden','');
  } catch {
    status.dataset.t = 'unavailable';
    document.querySelector('#catalog-sample')?.removeAttribute('hidden');
    translate(activeLanguage);
  }
}
function ownPhoto(image) {
  if (!image) return;
  image.addEventListener('error', () => image.remove(), {once:true});
  if (image.complete && !image.naturalWidth) image.remove();
}
ownPhoto(document.querySelector('#sample-image'));
ownPhoto(document.querySelector('#catalog-sample img'));
if (document.querySelector('#catalog-state')) load();

function revealFAQ() {
  const id = location.hash.slice(1);
  const entry = document.getElementById(id);
  if (entry?.tagName === 'DETAILS') entry.open = true;
}
revealFAQ();
window.addEventListener('hashchange',revealFAQ);
