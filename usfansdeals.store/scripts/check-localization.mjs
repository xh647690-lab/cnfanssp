import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const dict=JSON.parse(fs.readFileSync('locales.json','utf8'));
const {packs}=dict;
const en=packs.en;
const context=vm.createContext({Intl,URL});
vm.runInContext(fs.readFileSync('localization.mjs','utf8')+'\nthis.localize={categoryText,productText,priceText,languageText}',context);
const {categoryText,productText,priceText,languageText}=context.localize;
const samples=[['Electronics-1','Electronics'],['Sweatshirts-1','Sweatshirts'],['Other Stuff-1','Other Stuff'],['shoes-1','Shoes'],['Shorts-1','Shorts'],['Pants/Shorts-1','Pants/Shorts'],['Jersey-60','Jersey'],['Hoodies / Sweaters-2','Sweatshirts']];
assert.equal(Object.keys(packs).length,26);
for (const [locale,pack] of Object.entries(packs)){
  const t=k=>pack.ui[k];
  assert.equal(pack.faq.length,24);
  assert.equal(pack.articles.length,10);
  for(const k of Object.keys(en.ui))assert.ok(t(k),locale+': '+k);
  if(locale==='en')continue;
  for(const [original,key] of samples){
    const actual=productText(original,t,locale,'https://www.cnfanssp.com/AllProducts/6667.html');
    assert.equal(actual,t(key)+original.match(/-\d+$/)[0],locale+': '+original);
  }
  assert.ok(productText('unknown source title',t,locale,'https://www.cnfanssp.com/AllProducts/6667.html').startsWith(t('product')));
  assert.equal(categoryText('new unknown category','/unknown/',t,locale),t('categories'));
  assert.ok(priceText('USD 99',locale).length);
  assert.ok(languageText(locale,locale,dict.names).length);
  for(let i=0;i<24;i++) assert.notEqual(pack.faq[i][0],en.faq[i][0]);
  for(let i=0;i<10;i++) assert.notEqual(pack.articles[i].title,en.articles[i].title);
}
console.log('PASS: 26 language packs, 24 FAQ, 10 articles, live category/title samples, price and fallback localization.');
