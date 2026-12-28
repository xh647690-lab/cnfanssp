import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
const pages={};
function scan(dir){for(const f of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,f.name);if(f.isDirectory())scan(p);else{let url='/'+path.relative('dist',p).replaceAll(path.sep,'/');if(url.endsWith('/index.html'))url=url.slice(0,-10);const type=({'.html':'text/html; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'})[path.extname(p)]||'application/octet-stream';pages[url]=[type,fs.readFileSync(p).toString('utf8')];}}}
scan('dist');
const packed=gzipSync(JSON.stringify(pages)).toString('base64');
const crawlAssets=Object.fromEntries(['/sitemap.xml','/sitemap-pages.xml','/robots.txt'].filter(p=>pages[p]).map(p=>[p,pages[p]]));
const source=fs.readFileSync('functions/catalog.js','utf8').replace('export async function','async function');
const worker=source+'\nconst PACKED='+JSON.stringify(packed)+';\nconst CRAWL='+JSON.stringify(crawlAssets)+';\n'+`
let cache;
async function assets(){if(!cache){const bytes=Uint8Array.from(atob(PACKED),c=>c.charCodeAt(0));cache=new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json()}return cache}
export default {async fetch(request){const url=new URL(request.url);if(url.pathname==='/catalog')return onRequestGet();const crawl=CRAWL[url.pathname];if(crawl)return new Response(request.method==='HEAD'?null:crawl[1],{headers:{'Content-Type':crawl[0],'Cache-Control':'public, max-age=60'}});const files=await assets();const exact=files[url.pathname];const normalized=files[url.pathname+'/'];if(!exact&&normalized)return Response.redirect(new URL(url.pathname+'/'+url.search,url).href,301);if(!exact)return new Response('Not found',{status:404});return new Response(request.method==='HEAD'?null:exact[1],{headers:{'Content-Type':exact[0],'Cache-Control':'public, max-age=300'}})}};
`;
fs.writeFileSync('dashboard-worker.mjs',worker);
console.log(Object.keys(pages).length+' files, '+Buffer.byteLength(worker)+' bytes');
