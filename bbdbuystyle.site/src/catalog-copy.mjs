const types = 'shoes|sweatshirts|t-shirts|jackets|pants/shorts|headwear|accessories|short sets|electronics|other stuff|jersey'.split('|');
const labels = {
  en: 'Shoes|Sweatshirts|T-shirts|Jackets|Pants/shorts|Headwear|Accessories|Short sets|Electronics|Other items|Jerseys',
  zh: '鞋类|卫衣|T 恤|夹克|长裤与短裤|帽饰|配饰|短裤套装|电子产品|其他商品|球衣',
  de: 'Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Sets mit Shorts|Elektronik|Sonstige Artikel|Trikots',
  es: 'Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Conjuntos con shorts|Electrónica|Otros artículos|Camisetas deportivas',
  fr: 'Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Casquettes et chapeaux|Accessoires|Ensembles avec short|Électronique|Autres articles|Maillots',
  it: 'Scarpe|Felpe|Magliette|Giacche|Pantaloni e pantaloncini|Cappelli e copricapi|Accessori|Completi con pantaloncini|Elettronica|Altri articoli|Maglie sportive',
  pt: 'Calçados|Moletons|Camisetas|Jaquetas|Calças e shorts|Bonés e chapéus|Acessórios|Conjuntos com shorts|Eletrônicos|Outros itens|Camisas esportivas',
  nl: 'Schoenen|Sweaters|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sets met shorts|Elektronica|Overige artikelen|Sportshirts',
  pl: 'Obuwie|Bluzy|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Komplety z szortami|Elektronika|Inne artykuły|Koszulki sportowe',
  ro: 'Încălțăminte|Bluze sport|Tricouri|Jachete|Pantaloni lungi și scurți|Șepci și pălării|Accesorii|Seturi cu pantaloni scurți|Electronice|Alte articole|Tricouri de joc',
  sv: 'Skor|Sweatshirtar|T-tröjor|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Set med shorts|Elektronik|Övriga artiklar|Matchtröjor',
  da: 'Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sæt med shorts|Elektronik|Andre varer|Spillertrøjer',
  fi: 'Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Shortsiasut|Elektroniikka|Muut tuotteet|Pelipaidat',
  cs: 'Obuv|Mikiny|Trička|Bundy|Kalhoty a kraťasy|Pokrývky hlavy|Doplňky|Soupravy s kraťasy|Elektronika|Ostatní zboží|Dresy',
  hu: 'Cipők|Pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Rövidnadrágos szettek|Elektronika|Egyéb termékek|Mezek',
  el: 'Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Σετ με σορτς|Ηλεκτρονικά|Άλλα είδη|Φανέλες',
  tr: 'Ayakkabılar|Sweatshirtler|Tişörtler|Ceketler|Pantolon ve şortlar|Şapka ve bereler|Aksesuarlar|Şortlu takımlar|Elektronik|Diğer ürünler|Formalar',
  ja: 'シューズ|スウェット|Tシャツ|ジャケット|パンツ・ショートパンツ|帽子|アクセサリー|ショートパンツのセット|電子機器|その他の商品|ユニフォーム',
  ko: '신발|맨투맨|티셔츠|재킷|바지·반바지|모자류|액세서리|반바지 세트|전자제품|기타 상품|유니폼',
  vi: 'Giày dép|Áo nỉ|Áo thun|Áo khoác|Quần dài và quần short|Mũ nón|Phụ kiện|Bộ đồ quần short|Đồ điện tử|Mặt hàng khác|Áo thi đấu',
  th: 'รองเท้า|เสื้อสเวตเชิ้ต|เสื้อยืด|เสื้อแจ็กเก็ต|กางเกงขายาวและขาสั้น|หมวก|เครื่องประดับ|ชุดกางเกงขาสั้น|อุปกรณ์อิเล็กทรอนิกส์|สินค้าอื่น ๆ|เสื้อกีฬา',
  id: 'Sepatu|Sweter|Kaus|Jaket|Celana panjang dan pendek|Topi dan penutup kepala|Aksesori|Setelan celana pendek|Elektronik|Barang lainnya|Jersey olahraga',
};

const translations = Object.fromEntries(Object.entries(labels).map(([language, row]) => {
  const values = row.split('|');
  if (values.length !== types.length) throw new Error('Incomplete catalog text: ' + language);
  return [language, values];
}));

const aliases = new Map([
  ['shoe', 'shoes'], ['sweatshirt', 'sweatshirts'], ['t-shirt', 't-shirts'], ['tshirt', 't-shirts'], ['tshirts', 't-shirts'],
  ['jacket', 'jackets'], ['pants / shorts', 'pants/shorts'], ['shorts', 'pants/shorts'], ['pant/shorts', 'pants/shorts'],
  ['accessory', 'accessories'], ['short set', 'short sets'], ['electronic', 'electronics'], ['other items', 'other stuff'],
  ['jerseys', 'jersey'],
]);

export function catalogName(name, language, numbered = false) {
  if (language === 'en') return name;
  const match = numbered ? name.match(/^(.*?)\s*([-–]\s*\d+)$/) : null;
  const source = (match?.[1] ?? name).trim().toLowerCase();
  const index = types.indexOf(aliases.get(source) ?? source);
  const translated = translations[language]?.[index];
  return translated ? translated + (match?.[2] ?? '') : name;
}
