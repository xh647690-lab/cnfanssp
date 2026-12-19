import fs from 'node:fs';
const content=JSON.parse(fs.readFileSync('src/content.json','utf8'));
const locale=JSON.parse(fs.readFileSync('src/locales.json','utf8'));
const safeJson=o=>JSON.stringify(o).replaceAll('<','\\u003c');
const html=fs.readFileSync('src/index.html','utf8').replace('__LOCALE_JSON__',()=>safeJson(locale)).replace('__CONTENT_JSON__',()=>safeJson(content));
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js','const PAGE='+JSON.stringify(html)+';\nconst ARTICLE_ROUTES='+JSON.stringify(content.articles.map(a=>'/articles/'+a.slug))+';\nconst SEO_ARTICLES='+JSON.stringify(content.articles.map(({slug,title,summary,body})=>({slug,title,summary,body})))+';\n'+fs.readFileSync('src/worker.mjs','utf8'));
console.log('FAQ',content.faq.length,'articles',content.articles.length,'languages',Object.keys(locale.strings).length);
