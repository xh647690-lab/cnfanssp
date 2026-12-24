import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
const names=JSON.parse(fs.readFileSync('locales/names.json','utf8'));
const localeNames=Object.fromEntries(Object.keys(names).map(locale=>{let dn=new Intl.DisplayNames([locale],{type:"language"});return [locale,Object.fromEntries(Object.keys(names).map(code=>[code,dn.of(code)||names[code]]))]}));
const content=JSON.parse(fs.readFileSync('content.json','utf8'));
const dict=Object.fromEntries(Object.keys(names).map(k=>[k,JSON.parse(fs.readFileSync('locales/'+k+'.json','utf8'))]));
const meta={articles:content.articles.map(({slug,source,relatedFaq})=>({slug,source,relatedFaq})),sourceUrls:content.sourceUrls};
const data={template:fs.readFileSync('index.html','utf8'),DICT:dict,NAMES:names,LOCALE_NAMES:localeNames,META:meta,BRAND_LOGO:fs.readFileSync('brand/logo.png').toString('base64'),BRAND_ICON:fs.readFileSync('brand/favicon.png').toString('base64')};
const packed=gzipSync(JSON.stringify(data),{level:9}).toString('base64');
const code='const PACKED='+JSON.stringify(packed)+';\n'+
'let appPromise; async function loadApp(){const bytes=Uint8Array.from(atob(PACKED),c=>c.charCodeAt(0));const data=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json();return createApp(data);}\n'+
'function createApp({template,DICT,NAMES,LOCALE_NAMES,META,BRAND_LOGO,BRAND_ICON}){const HTML=template.replace("__PACKS__",()=>JSON.stringify(DICT).replaceAll("<","\\\\u003c")).replace("__META__",()=>JSON.stringify(META)).replace("__NAMES__",()=>JSON.stringify(NAMES)).replace("__LOCALE_NAMES__",()=>JSON.stringify(LOCALE_NAMES));\n'+
fs.readFileSync('worker.js','utf8').replace('export default','return')+'\n}\nexport default {async fetch(request,env,ctx){appPromise ??= loadApp();try{return await (await appPromise).fetch(request,env,ctx)}catch(e){appPromise=undefined;return new Response("Site temporarily unavailable",{status:503})}}};\n';
fs.mkdirSync('dist/dashboard',{recursive:true});fs.writeFileSync('dist/dashboard/worker.js',code);
