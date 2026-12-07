const rows = {
  en: 'Shoes|Hoodies/Sweaters|T-Shirts|Jackets|Pants/Shorts|Headwear|Accessories|Jersey|Electronics|Other Stuff',
  zh: '鞋类|连帽衫与毛衣|T 恤|外套|长裤与短裤|帽饰|配饰|球衣|电子产品|其他',
  de: 'Schuhe|Hoodies & Pullover|T-Shirts|Jacken|Hosen & Shorts|Kopfbedeckungen|Accessoires|Trikots|Elektronik|Sonstiges',
  es: 'Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros',
  fr: 'Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Chapeaux et casquettes|Accessoires|Maillots|Électronique|Autres',
  it: 'Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni e shorts|Cappelli|Accessori|Maglie sportive|Elettronica|Altro',
  pt: 'Calçado|Camisolas e moletons|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios|Camisolas desportivas|Eletrónica|Outros',
  pl: 'Obuwie|Bluzy i swetry|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne',
  nl: 'Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig',
  sv: 'Skor|Huvtröjor och tröjor|T-tröjor|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt',
  da: 'Sko|Hættetrøjer og trøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Elektronik|Andet',
  fi: 'Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut',
  ro: 'Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Șepci și pălării|Accesorii|Tricouri sportive|Electronice|Altele',
  el: 'Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά|Λοιπά',
  cs: 'Obuv|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Elektronika|Ostatní',
  hu: 'Cipők|Kapucnis felsők és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Sapkák és kalapok|Kiegészítők|Sportmezek|Elektronika|Egyéb',
  bg: 'Обувки|Суичъри и пуловери|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Спортни фланелки|Електроника|Други',
  sk: 'Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Dresy|Elektronika|Ostatné',
  hr: 'Obuća|Majice s kapuljačom i puloveri|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Kape i šeširi|Dodaci|Dresovi|Elektronika|Ostalo',
  sl: 'Obutev|Puloverji in jopice s kapuco|Majice s kratkimi rokavi|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Dresi|Elektronika|Drugo',
  ja: 'シューズ|パーカー・セーター|T シャツ|ジャケット|パンツ・ショーツ|帽子|アクセサリー|ユニフォーム|電子機器|その他',
  ko: '신발|후드·스웨터|티셔츠|재킷|바지·반바지|모자|액세서리|유니폼|전자제품|기타',
  uk: 'Взуття|Худі та светри|Футболки|Куртки|Штани та шорти|Головні убори|Аксесуари|Спортивні футболки|Електроніка|Інше',
  tr: 'Ayakkabılar|Kapüşonlular ve kazaklar|Tişörtler|Ceketler|Pantolonlar ve şortlar|Şapkalar|Aksesuarlar|Formalar|Elektronik|Diğer',
};

const names = rows.en.split('|');
export const categoryCopy = Object.fromEntries(Object.entries(rows).map(([code, row]) => {
  const values = row.split('|');
  if (values.length !== names.length) throw new Error(`Incomplete category locale: ${code}`);
  return [code, Object.fromEntries(names.map((name, index) => [name, values[index]]))];
}));
