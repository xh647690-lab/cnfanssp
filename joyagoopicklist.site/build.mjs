import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
const read = f=>fs.readFileSync('src/'+f,'utf8');
const locales=Object.fromEntries(fs.readdirSync('src/locales').map(f=>[f.split('.')[0],JSON.parse(gunzipSync(fs.readFileSync('src/locales/'+f)))]));
const en=locales.en, slugs=JSON.parse(read('articles.json')), meta=JSON.parse(read('article-meta.json'));
if(Object.keys(locales).length!==26||slugs.length!==50)throw Error('Locale or article count mismatch');
for(const [lang,d] of Object.entries(locales)) {if(Object.keys(d).length!==Object.keys(en).length)throw Error('Incomplete '+lang);for(const k of Object.keys(en))if(!d[k]||typeof d[k]!=='string')throw Error(lang+' '+k)}
fs.mkdirSync('dist/locale-data',{recursive:true});
for(const [k,v] of Object.entries(locales))fs.writeFileSync('dist/locale-data/'+k+'.json',JSON.stringify(v));
let worker=read('source.js')+'\n';
for(const [k,v] of Object.entries({LOCALES:{en},LANG_CODES:Object.keys(locales),SLUGS:slugs,ARTICLE_META:meta,STYLE:read('style.css'),CLIENT:read('client.js'),LOGO:read('logo.svg'),ICON:fs.readFileSync('src/icon.png').toString('base64')}))worker+='const '+k+'='+JSON.stringify(v)+';\n';
worker+=read('worker.js');
fs.writeFileSync('dist/_worker.js',worker);
console.log('Built',slugs.length,'guides and',Object.keys(locales).length,'complete locales');
