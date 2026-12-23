import fs from 'node:fs';
const names=JSON.parse(fs.readFileSync('locales/names.json','utf8'));const content=JSON.parse(fs.readFileSync('content.json','utf8'));let dict={};for(const k of Object.keys(names))dict[k]=JSON.parse(fs.readFileSync('locales/'+k+'.json','utf8'));for(const [lang,pack] of Object.entries(dict)){
 const required=Object.keys(dict.en.ui);
 for(const key of required)if(typeof pack.ui[key]!=='string'||!pack.ui[key].trim())throw Error(lang+': missing '+key);
 if(pack.faq.length!==dict.en.faq.length||pack.articles.length!==dict.en.articles.length)throw Error(lang+': missing content');
 const display=new Intl.DisplayNames([lang],{type:'language',languageDisplay:'standard'});
 pack.languageNames=Object.fromEntries(Object.keys(names).map(code=>[code,display.of(code==='zh-CN'?'zh-Hans':code)]));
 for(const [code,label] of Object.entries(pack.languageNames))if(!label||label===code)throw Error(lang+': missing language name '+code);
}const meta={articles:content.articles.map(({slug,source,relatedFaq})=>({slug,source,relatedFaq})),sourceUrls:content.sourceUrls};
const html=fs.readFileSync('index.html','utf8').replace('__PACKS__',()=>JSON.stringify(dict).replaceAll('<','\\u003c')).replace('__META__',()=>JSON.stringify(meta)).replace('__NAMES__',()=>JSON.stringify(names));const worker=fs.readFileSync('worker.js','utf8');const logo=fs.readFileSync('brand/oopbuy-logo.png').toString('base64');const icon=fs.readFileSync('brand/oopbuy-favicon.png').toString('base64');fs.mkdirSync('dist/server',{recursive:true});fs.writeFileSync('dist/server/index.js','const HTML = '+JSON.stringify(html)+';\nconst DICT = '+JSON.stringify(dict)+';\nconst NAMES = '+JSON.stringify(names)+';\nconst META = '+JSON.stringify(meta)+';\nconst BRAND_LOGO='+JSON.stringify(logo)+';\nconst BRAND_ICON='+JSON.stringify(icon)+';\n'+worker);
