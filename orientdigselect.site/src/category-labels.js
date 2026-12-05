const labels = {
it:'Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Maglie sportive|Elettronica|Altro',
pl:'Buty|Bluzy i swetry|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne',
pt:'Calçado|Camisolas e moletons|Camisetas|Casacos|Calças e calções|Chapéus|Acessórios|Camisolas desportivas|Eletrónica|Outros',
ro:'Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Articole pentru cap|Accesorii|Tricouri sportive|Electronice|Altele',
sv:'Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt',
nl:'Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig',
da:'Sko|Hættetrøjer og trøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Elektronik|Andet',
fi:'Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut',
el:'Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά|Άλλα',
cs:'Obuv|Mikiny a svetry|Trička|Bundy|Kalhoty a kraťasy|Pokrývky hlavy|Doplňky|Dresy|Elektronika|Ostatní',
hu:'Cipők|Kapucnis felsők és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Sportmezek|Elektronika|Egyéb',
bg:'Обувки|Суичъри и пуловери|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Спортни фланелки|Електроника|Други',
sk:'Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Dresy|Elektronika|Ostatné',
hr:'Obuća|Majice s kapuljačom i puloveri|Majice|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Dresovi|Elektronika|Ostalo',
sl:'Obutev|Puloverji in jopice s kapuco|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Dresi|Elektronika|Drugo',
lt:'Avalynė|Džemperiai ir megztiniai|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Aksesuarai|Sportiniai marškinėliai|Elektronika|Kita',
lv:'Apavi|Džemperi un kapučjakas|T krekli|Jakas|Bikses un šorti|Galvassegas|Aksesuāri|Sporta krekli|Elektronika|Citi',
et:'Jalanõud|Pusad ja kampsunid|T-särgid|Joped|Püksid ja lühikesed püksid|Peakatted|Aksessuaarid|Spordisärgid|Elektroonika|Muu',
ga:'Bróga|Geansaithe agus cochaillíní|T-léinte|Seaicéid|Brístí agus brístí gearra|Ceannbhearta|Oiriúintí|Geansaithe spóirt|Leictreonaic|Eile',
mt:'Żraben|Ġersijiet u flokkijiet bil-barnuża|Flokkijiet|Ġkieket|Qliezet u xorts|Kpiepel|Aċċessorji|Flokkijiet sportivi|Elettronika|Oħrajn',
zh:'鞋履|连帽衫与毛衣|T 恤|夹克|裤装与短裤|帽饰|配饰|球衣|电子产品|其他',
es:'Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros',
fr:'Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Chapeaux|Accessoires|Maillots|Électronique|Autres',
de:'Schuhe|Hoodies und Pullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckung|Accessoires|Trikots|Elektronik|Sonstiges'
};
const paths = ['/shoes/', '/hoodies-sweaters/', '/t-shirts/', '/jackets/', '/pants-shorts/', '/headwear/', '/accessories/', '/Jersey/', '/electronics/', '/other-stuff/'];
const localizedNames = Object.fromEntries(Object.entries(labels).map(([lang,row]) => [lang,row.split('|')]));
export function categoryName(lang, path, original) {
  return localizedNames[lang]?.[paths.indexOf(path)] ?? original;
}
const jerseyName = {
  zh:'球衣',de:'Trikot',es:'Camiseta deportiva',fr:'Maillot',it:'Maglia sportiva',
  pl:'Koszulka sportowa',pt:'Camisola desportiva',ro:'Tricou sportiv',sv:'Matchtröja',
  nl:'Sportshirt',da:'Sportstrøje',fi:'Pelipaita',el:'Αθλητική φανέλα',cs:'Dres',
  hu:'Sportmez',bg:'Спортна фланелка',sk:'Dres',hr:'Dres',sl:'Dres',lt:'Sportiniai marškinėliai',
  lv:'Sporta krekls',et:'Spordisärk',ga:'Geansaí spóirt',mt:'Flokk sportiv'
};
export function productName(lang, title) {
  return title.replace(/^Jersey(?=-[0-9]+$)/i, jerseyName[lang] ?? 'Jersey');
}
