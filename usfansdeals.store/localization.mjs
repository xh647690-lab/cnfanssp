// Translate presentation only. The original CNFansSP record and its URL are untouched.
function numberText(value,locale){try{return new Intl.NumberFormat(locale).format(value)}catch{return String(value)}}
function languageText(code,locale,names){try{return new Intl.DisplayNames([locale],{type:'language',languageDisplay:'standard'}).of(code)||names[code]}catch{return names[code]}}
const categoryAliases={
'shoes':'Shoes','shoe':'Shoes','sneakers':'Shoes','sneaker':'Shoes','trainers':'Shoes','footwear':'Shoes',
'hoodies/sweaters':'Sweatshirts','hoodies & sweaters':'Sweatshirts','hoodie':'Sweatshirts','hoodies':'Sweatshirts','sweatshirts':'Sweatshirts','sweatshirt':'Sweatshirts','sweater':'Sweatshirts','sweaters':'Sweatshirts','sweats':'Sweatshirts',
't-shirts':'T-Shirts','t-shirt':'T-Shirts','t shirts':'T-Shirts','t shirt':'T-Shirts','tee':'T-Shirts','tees':'T-Shirts',
'jackets':'Jackets','jacket':'Jackets','coats':'Jackets','coat':'Jackets',
'pants/shorts':'Pants/Shorts','pants & shorts':'Pants/Shorts','pants':'Pants/Shorts','trousers':'Pants/Shorts','shorts':'Shorts',
'headwear':'Headwear','hat':'Headwear','hats':'Headwear','caps':'Headwear','cap':'Headwear',
'accessories':'Accessories','accessory':'Accessories','jersey':'Jersey','jerseys':'Jersey','short sets':'Short Sets','short set':'Short Sets','electronics':'Electronics','other stuff':'Other Stuff','other items':'Other Stuff','other':'Other Stuff'};
// Normalize spelling, whitespace and slug punctuation without modifying source records.
const normalizedLabel=value=>String(value||'').trim().toLowerCase().replace(/[_–—]/g,'-').replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ');
const extraAliases={
 'hoodies-sweaters':'Sweatshirts','hoodies sweaters':'Sweatshirts','hoodies & sweaters':'Sweatshirts',
 't shirts':'T-Shirts','tee shirts':'T-Shirts','tee-shirt':'T-Shirts',
 'pants-shorts':'Pants/Shorts','pants shorts':'Pants/Shorts','pants and shorts':'Pants/Shorts',
 'short-sets':'Short Sets','short sets':'Short Sets','sets':'Short Sets',
 'other-stuff':'Other Stuff','other items':'Other Stuff','other products':'Other Stuff',
 'electronic':'Electronics','electronics products':'Electronics','head wear':'Headwear',
 'sports jerseys':'Jersey','sports jersey':'Jersey','jersey':'Jersey',
 'accessories':'Accessories','bags':'Accessories','bag':'Accessories','wallets':'Accessories','wallet':'Accessories',
 'jewelry':'Accessories','jewellery':'Accessories','hats/caps':'Headwear','hats & caps':'Headwear',
 'outerwear':'Jackets','sweat shirts':'Sweatshirts','pullover':'Sweatshirts','pullovers':'Sweatshirts',
 'running shoes':'Shoes','casual shoes':'Shoes','sport shoes':'Shoes','short pants':'Shorts'
};
const aliases={...categoryAliases,...extraAliases};
function catalogId(url){try{return new URL(url,'https://www.cnfanssp.com').pathname.match(/\/(\d+)\.html$/)?.[1]||''}catch{return ''}}
function categoryText(name,url,t,locale='en'){
 const key=aliases[normalizedLabel(name)];if(key)return t(key);
 try{const path=new URL(url,'https://www.cnfanssp.com').pathname.split('/').filter(Boolean).pop();const k=aliases[normalizedLabel(path)];if(k)return t(k)}catch{}
 return locale==='en'&&name?String(name):t('categories')+(catalogId(url)?' #'+catalogId(url):'')
}
function productText(name,t,locale,url=''){
 const raw=String(name||'').trim();if(locale==='en'&&raw)return raw;
 const normalized=normalizedLabel(raw);
 // Main-site catalog labels normally use category-name plus a numeric item suffix.
 // Translate the complete known label, including mixed case, spacing and slash variants.
 const keys=Object.keys(aliases).sort((a,b)=>b.length-a.length);
 for(const term of keys){
   if(normalized===term)return t(aliases[term]);
   if(normalized.startsWith(term)){
      const suffix=normalized.slice(term.length).trim();
      if(/^[-# ]*\d+(?:[-.]\d+)*$/.test(suffix))return t(aliases[term])+suffix.replace(/^ +/,'');
   }
 }
 // Unknown seller text must never appear as untranslated interface content.
 // Preserve exact source title in the record and open the original item for its details.
 const id=catalogId(url);
 return t('product')+(id?' #'+new Intl.NumberFormat(locale,{useGrouping:false}).format(Number(id)):'')
}
function priceText(price,locale){
 const raw=String(price||'').trim().replace(/\u00a0/g,' ');let m=raw.match(/^([A-Z]{3})\s*([\d,.]+)$/i);
 if(!m){const a=raw.match(/^([\d,.]+)\s*([A-Z]{3})$/i);if(a)m=[a[0],a[2],a[1]]}
 if(!m){const a=raw.match(/^(?:US)?\$\s*([\d,.]+)$/i);if(a)m=[a[0],'USD',a[1]]}
 if(!m){const a=raw.match(/^(?:CN)?[￥¥]\s*([\d,.]+)$/);if(a)m=[a[0],'CNY',a[1]]}
 if(!m)return raw;
 const value=Number(m[2].replaceAll(',',''));if(!Number.isFinite(value))return raw;
 try{return new Intl.NumberFormat(locale,{style:'currency',currency:m[1].toUpperCase(),currencyDisplay:'symbol',maximumFractionDigits:2}).format(value)}catch{return raw}
}
function sourceText(url,locale,t,i){let name='';try{name=new URL(url).hostname.replace(/^www\./,'')}catch{}return t('sources')+' '+numberText(i+1,locale)+(name?' · '+name:'')}
