const ui = {
 en: ['FAQ','Guides','Frequently asked questions','RizzitGO guides','All guides','Reference','RizzitGO official buying guide','FAQ pages','Language','Catalog source','Spreadsheet','All','Shoes','Sweatshirts','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Short Sets','Electronics','Other Stuff','Jersey'],
 zh: ['常见问题','购买指南','常见问题','RizzitGO 购买指南','全部指南','参考资料','RizzitGO 官方购买指南','常见问题分页','语言','目录来源','商品目录','全部','鞋类','卫衣','T 恤','夹克','裤装与短裤','帽饰','配饰','短装套装','电子产品','其他商品','球衣'],
 es: ['Preguntas frecuentes','Guías','Preguntas frecuentes','Guías de RizzitGO','Todas las guías','Referencia','Guía oficial de compra de RizzitGO','Páginas de preguntas frecuentes','Idioma','Fuente del catálogo','Catálogo','Todo','Calzado','Sudaderas','Camisetas','Chaquetas','Pantalones y shorts','Gorras y sombreros','Accesorios','Conjuntos cortos','Electrónica','Otros artículos','Camisetas deportivas'],
 de: ['Häufige Fragen','Ratgeber','Häufige Fragen','RizzitGO-Ratgeber','Alle Ratgeber','Quelle','Offizieller RizzitGO-Einkaufsratgeber','Seiten mit häufigen Fragen','Sprache','Katalogquelle','Produktliste','Alle','Schuhe','Sweatshirts','T-Shirts','Jacken','Hosen und Shorts','Kopfbedeckungen','Accessoires','Kurze Sets','Elektronik','Sonstiges','Trikots'],
 fr: ['Questions fréquentes','Guides','Questions fréquentes','Guides RizzitGO','Tous les guides','Source','Guide d’achat officiel de RizzitGO','Pages de questions fréquentes','Langue','Source du catalogue','Catalogue','Tout','Chaussures','Sweats','T-shirts','Vestes','Pantalons et shorts','Chapeaux et casquettes','Accessoires','Ensembles courts','Électronique','Autres articles','Maillots']
};
const categoryKeys = ['allproducts','shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey'];
const picker = document.querySelector('#language');
let content;
function localizeEditorial() {
 const lang = picker.value;
 const labels = ui[lang];
 const words = content?.[lang];
 for (const element of document.querySelectorAll('[data-ui]')) element.textContent = labels[Number(element.dataset.ui)];
 picker.setAttribute('aria-label',labels[8]);
 document.querySelector('.pages')?.setAttribute('aria-label',labels[7]);
 for (const link of document.querySelectorAll('#chips a')) {
  const index = categoryKeys.indexOf(new URL(link.href).pathname.toLowerCase().replaceAll('/',''));
  if (index >= 0) link.textContent = labels[index + 11];
 }
 if (!words) return;
 for (const node of document.querySelectorAll('[data-faq]')) {
  const [question, answer] = words.faq[Number(node.dataset.faq)];
  if (node.tagName === 'DETAILS') {
   node.querySelector('summary').textContent = question;
   node.querySelector('p').textContent = answer;
  } else node.textContent = question;
 }
 const guides = new Map(words.guides.map(guide => [guide[0],guide]));
 for (const link of document.querySelectorAll('[data-guide]')) link.textContent = guides.get(link.dataset.guide)[1];
 const article = document.querySelector('[data-article]');
 if (article) {
  const [,title,intro,sections] = guides.get(article.dataset.article);
  document.querySelector('h1').textContent = title;
  const opening = document.createElement('p');
  opening.textContent = intro;
  article.replaceChildren(opening);
  for (const [heading,paragraph] of sections) {
   const h2 = document.createElement('h2');
   const p = document.createElement('p');
   h2.textContent = heading;
   p.textContent = paragraph;
   article.append(h2,p);
  }
  document.title = title;
 } else {
  const heading = document.querySelector('h1,h2');
  if (heading) document.title = heading.innerText.replace(/\s+/g,' ') + ' | RizzitGO';
 }
}
picker.addEventListener('change',localizeEditorial);
localizeEditorial();
fetch('/editorial-locales.json').then(response=>{
 if (!response.ok) throw new Error('Editorial translations unavailable');
 return response.json();
}).then(data=>{content=data;localizeEditorial();}).catch(error=>console.error(error));
