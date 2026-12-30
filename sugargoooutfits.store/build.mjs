import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {locales} from './src/base-ui.mjs';
import {extra} from './src/extra.mjs';
import {editorial,guides,refs} from './src/editorial.mjs';
const read=p=>readFileSync('src/'+p,'utf8');
const json=o=>JSON.stringify(o).replace(/</g,'\\u003c').replace(/>/g,'\\u003e');
const data='const L='+json(locales)+',X='+json(extra)+',E='+json(editorial)+',G='+json(guides)+',R='+json(refs)+';';
const html=read('page.html').replace('__DATA__',()=>data).replace('__CLIENT__',()=>read('client.js'));
const asset=p=>readFileSync('src/'+p).toString('base64');
const catalog=read('catalog.mjs').replace('export function','function');
const worker='const SEO_EDITORIAL='+json(editorial.en.split('\n').map(t=>t.split('~')))+',SEO_GUIDES='+json(guides)+';\n'+read('worker.mjs').replace(/^import .*;\n/gm,'');
mkdirSync('dist/server',{recursive:true});
writeFileSync('dist/server/index.js',catalog+'\nconst HTML='+JSON.stringify(html)+',LOGO='+JSON.stringify(asset('logo.png'))+',ICON='+JSON.stringify(asset('favicon.ico'))+';\n'+worker);
for(const k of Object.keys(locales)){if(locales[k][1].split('|').length!==15||extra[k]?.split('|').length!==34||editorial[k]?.split('\n').length!==24||editorial[k].split('\n').some(s=>s.split('~').length!==2))throw new Error('Incomplete '+k)}
new Function(data+'\n'+read('client.js'));
console.log('Verified:',Object.keys(locales).length,'locales,',guides.length,'guides, 24 FAQs per locale; complete key counts and client syntax.');
