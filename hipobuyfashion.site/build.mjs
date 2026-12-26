import fs from 'node:fs';
const cats={'Shoes':'/shoes/','Sweatshirts':'/hoodies-sweaters/','T-Shirts':'/t-shirts/','Jackets':'/jackets/','Pants/Shorts':'/pants-shorts/','Headwear':'/headwear/','Accessories':'/accessories/','Short Sets':'/short-sets/','Electronics':'/electronics/','Other Stuff':'/other-stuff/','Jersey':'/jersey/'};
const data=JSON.parse(fs.readFileSync('locales.json','utf8')),topics=JSON.parse(fs.readFileSync('topics.json','utf8'));
const safe=s=>JSON.stringify(s).replaceAll('<','\\u003c');
const html=fs.readFileSync('index.html','utf8').replace('__LOCALES__',()=>safe(data)).replace('__CATEGORIES__',()=>safe(cats)).replace('__TOPICS__',()=>safe(topics));
const logo=fs.readFileSync('brand/logo.png').toString('base64'),icon=fs.readFileSync('brand/icon.png').toString('base64');
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js','const HTML='+JSON.stringify(html)+';\nconst LOCALES='+safe(data)+';\nconst TOPICS='+safe(topics)+';\nconst LOGO='+JSON.stringify(logo)+';\nconst ICON='+JSON.stringify(icon)+';\n'+fs.readFileSync('worker.js','utf8'));
