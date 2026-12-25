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
function categoryText(name,url,t){const key=categoryAliases[String(name).trim().toLowerCase()];if(key)return t(key);try{const path=new URL(url,'https://www.cnfanssp.com').pathname.split('/').filter(Boolean).pop()?.replace(/-/g,' ');if(path&&categoryAliases[path.toLowerCase()])return t(categoryAliases[path.toLowerCase()])}catch{}return t('categories')+' · '+String(name||'')}
function productText(name,t,locale){
 const raw=String(name||'').trim();
 if(!raw)return t('product');
 if(locale==='en')return raw;
 // Preserve model identifiers, seller branding and numbers; translate recognized generic type words.
 const terms=Object.keys(categoryAliases).sort((a,b)=>b.length-a.length);
 const escaped=terms.map(x=>x.replace(/[.*+?^$()|[\]\\]/g,'\\$&'));
 return raw.replace(new RegExp('(^|[^A-Za-z])('+escaped.join('|')+')(?=$|[^A-Za-z])','gi'),(all,prefix,word)=>prefix+t(categoryAliases[word.toLowerCase()]));
}
function priceText(price,locale){
 const raw=String(price||'').trim();let m=raw.match(/^([A-Z]{3})\s*([\d,.]+)$/);
 if(!m){const a=raw.match(/^([\d,.]+)\s*([A-Z]{3})$/);if(a)m=[a[0],a[2],a[1]]}
 if(!m)return raw;
 const value=Number(m[2].replaceAll(',',''));if(!Number.isFinite(value))return raw;
 try{return new Intl.NumberFormat(locale,{style:'currency',currency:m[1],currencyDisplay:'symbol',maximumFractionDigits:2}).format(value)}catch{return raw}
}
function sourceText(url,locale,t,i){let name='';try{name=new URL(url).hostname.replace(/^www\./,'')}catch{}return t('sources')+' '+numberText(i+1,locale)+(name?' · '+name:'')}
