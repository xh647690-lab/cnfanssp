const categories = ['shoes','hoodies sweaters','t shirts','jackets','pants shorts','accessories','headwear','short sets','electronics','other stuff','jersey'];
const names = {
  en: 'Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Accessories|Headwear|Short sets|Electronics|Other products|Jerseys',
  zh: '鞋类|连帽衫和毛衣|T 恤|夹克|裤子和短裤|配件|帽子|短款套装|电子产品|其他商品|球衣',
  de: 'Schuhe|Kapuzenpullover und Pullover|T-Shirts|Jacken|Hosen und Shorts|Accessoires|Kopfbedeckungen|Kurze Sets|Elektronik|Sonstige Produkte|Trikots',
  es: 'Calzado|Sudaderas con capucha y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Accesorios|Gorros y sombreros|Conjuntos cortos|Electrónica|Otros productos|Camisetas deportivas',
  fr: 'Chaussures|Sweats à capuche et pulls|T-shirts|Vestes|Pantalons et shorts|Accessoires|Chapeaux et bonnets|Ensembles courts|Électronique|Autres produits|Maillots',
  it: 'Scarpe|Felpe con cappuccio e maglioni|Magliette|Giacche|Pantaloni e pantaloncini|Accessori|Copricapi|Completi corti|Elettronica|Altri prodotti|Maglie sportive',
  pl: 'Buty|Bluzy i swetry|Koszulki|Kurtki|Spodnie i szorty|Akcesoria|Nakrycia głowy|Krótkie zestawy|Elektronika|Inne produkty|Koszulki sportowe',
  pt: 'Calçado|Camisolas e sweatshirts com capuz|T-shirts|Casacos|Calças e calções|Acessórios|Chapéus e bonés|Conjuntos curtos|Eletrónica|Outros produtos|Camisolas desportivas',
  ro: 'Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și pantaloni scurți|Accesorii|Șepci și pălării|Seturi scurte|Electronice|Alte produse|Tricouri sportive',
  sv: 'Skor|Huvtröjor och tröjor|T-tröjor|Jackor|Byxor och shorts|Accessoarer|Huvudbonader|Korta set|Elektronik|Övriga produkter|Matchtröjor',
  nl: 'Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Accessoires|Hoofddeksels|Korte sets|Elektronica|Overige producten|Sportshirts',
  da: 'Sko|Hættetrøjer og striktrøjer|T-shirts|Jakker|Bukser og shorts|Tilbehør|Hovedbeklædning|Korte sæt|Elektronik|Andre produkter|Spilletrøjer',
  fi: 'Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Asusteet|Päähineet|Lyhyet asut|Elektroniikka|Muut tuotteet|Pelipaidat',
  el: 'Παπούτσια|Φούτερ με κουκούλα και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Αξεσουάρ|Καπέλα και σκούφοι|Κοντά σετ|Ηλεκτρονικά|Άλλα προϊόντα|Αθλητικές φανέλες',
  cs: 'Boty|Mikiny s kapucí a svetry|Trička|Bundy|Kalhoty a šortky|Doplňky|Pokrývky hlavy|Krátké soupravy|Elektronika|Ostatní produkty|Dresy',
  hu: 'Cipők|Kapucnis pulóverek és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Kiegészítők|Fejfedők|Rövid szettek|Elektronika|Egyéb termékek|Mezek',
  bg: 'Обувки|Суитшърти и пуловери|Тениски|Якета|Панталони и къси панталони|Аксесоари|Шапки|Къси комплекти|Електроника|Други продукти|Спортни тениски',
  sk: 'Obuv|Mikiny s kapucňou a svetre|Tričká|Bundy|Nohavice a šortky|Doplnky|Pokrývky hlavy|Krátke súpravy|Elektronika|Ostatné produkty|Dresy',
  hr: 'Obuća|Majice s kapuljačom i veste|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Dodaci|Kape i šeširi|Kratki kompleti|Elektronika|Ostali proizvodi|Dresovi',
  sl: 'Obutev|Puloverji s kapuco in jopice|Majice s kratkimi rokavi|Jakne|Hlače in kratke hlače|Dodatki|Pokrivala|Kratki kompleti|Elektronika|Drugi izdelki|Dresi',
  ja: '靴|パーカーとセーター|Tシャツ|ジャケット|パンツとショートパンツ|アクセサリー|帽子|ショート丈のセットアップ|電子機器|その他の商品|ユニフォーム',
  ko: '신발|후드티와 스웨터|티셔츠|재킷|바지와 반바지|액세서리|모자|반바지 세트|전자제품|기타 상품|유니폼'
};

const jersey = {
  en:'Jersey', zh:'球衣', de:'Trikot', es:'Camiseta deportiva', fr:'Maillot', it:'Maglia sportiva', pl:'Koszulka sportowa', pt:'Camisola desportiva', ro:'Tricou sportiv', sv:'Matchtröja', nl:'Sportshirt', da:'Spilletrøje', fi:'Pelipaita', el:'Αθλητική φανέλα', cs:'Dres', hu:'Mez', bg:'Спортна тениска', sk:'Dres', hr:'Dres', sl:'Dres', ja:'ユニフォーム', ko:'유니폼'
};
// Translate the descriptive part of these source titles and retain brand/model names.
const featuredNames = {
  zh: ['Syna World 连帽衫与长裤套装', 'Corteiz Bolo 羽绒夹克 v2'],
  de: ['Syna World Set aus Kapuzenpullover und Hose', 'Corteiz Bolo Daunenjacke v2'],
  es: ['Conjunto de sudadera con capucha y pantalón Syna World', 'Chaqueta de plumón Corteiz Bolo v2'],
  fr: ['Ensemble sweat à capuche et pantalon Syna World', 'Doudoune Corteiz Bolo v2'],
  it: ['Completo felpa con cappuccio e pantaloni Syna World', 'Piumino Corteiz Bolo v2'],
  pl: ['Komplet Syna World: bluza z kapturem i spodnie', 'Kurtka puchowa Corteiz Bolo v2'],
  pt: ['Conjunto Syna World de camisola com capuz e calças', 'Casaco de penas Corteiz Bolo v2'],
  ro: ['Set Syna World cu hanorac și pantaloni', 'Geacă cu puf Corteiz Bolo v2'],
  sv: ['Syna World-set med huvtröja och byxor', 'Dunjacka Corteiz Bolo v2'],
  nl: ['Syna World-set met capuchontrui en broek', 'Donsjack Corteiz Bolo v2'],
  da: ['Sæt med hættetrøje og bukser fra Syna World', 'Dunjakke Corteiz Bolo v2'],
  fi: ['Syna World -huppari- ja housusetti', 'Corteiz Bolo -untuvatakki v2'],
  el: ['Σετ Syna World με φούτερ με κουκούλα και παντελόνι', 'Μπουφάν με πούπουλα Corteiz Bolo v2'],
  cs: ['Set mikiny s kapucí a kalhot Syna World', 'Péřová bunda Corteiz Bolo v2'],
  hu: ['Syna World kapucnis pulóver és nadrág szett', 'Corteiz Bolo pehelykabát v2'],
  bg: ['Комплект Syna World със суитшърт с качулка и панталон', 'Пухено яке Corteiz Bolo v2'],
  sk: ['Súprava mikiny s kapucňou a nohavíc Syna World', 'Páperová bunda Corteiz Bolo v2'],
  hr: ['Komplet Syna World s majicom s kapuljačom i hlačama', 'Pernata jakna Corteiz Bolo v2'],
  sl: ['Komplet puloverja s kapuco in hlač Syna World', 'Puhovka Corteiz Bolo v2'],
  ja: ['Syna World パーカーとパンツのセット', 'Corteiz Bolo ダウンジャケット v2'],
  ko: ['Syna World 후드티와 바지 세트', 'Corteiz Bolo 다운 재킷 v2']
};
const featuredSourceNames = ['syna world hoodie pants set', 'corteiz bolo down puffer jacket v2'];

const aliases = {
  'hoodies and sweaters': 1, hoodie: 1, hoodies: 1, sweater: 1, sweaters: 1,
  sweatshirt: 1, sweatshirts: 1, sneaker: 0, sneakers: 0, shoe: 0,
  't shirt': 2, tshirt: 2, tshirts: 2, jacket: 3, 'pants and shorts': 4,
  pants: 4, shorts: 4, accessory: 5, 'head wear': 6, hats: 6, caps: 6,
  'short set': 7, sets: 7, electronic: 8, other: 9, 'other products': 9, jerseys: 10,
};
function categoryIndex(word) {
  return Object.hasOwn(aliases, word) ? aliases[word] : categories.indexOf(word);
}
const normalize = text => text.trim().toLowerCase().replaceAll('&',' ').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();

export function catalogLabel(original, language, type) {
  if (type === 'category') {
    const word = normalize(original);
    const index = categoryIndex(word);
    return names[language].split('|')[index] || original;
  }
  const key = original.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const featuredName = featuredNames[language]?.[featuredSourceNames.indexOf(key)];
  if (featuredName) return featuredName;

  const numbered = /^([a-z &-]+?)\s*[-–]\s*(\d+)$/i.exec(original);
  if (!numbered || language === 'en') return original;
  const index = categoryIndex(normalize(numbered[1]));
  if (index < 0) return original;
  const label = index === 10 ? jersey[language] : names[language].split('|')[index];
  return label + '-' + numbered[2];
}

