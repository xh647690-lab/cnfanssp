import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
const root='dist';
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
let files={};
function walk(dir){for(const ent of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,ent.name);if(ent.isDirectory())walk(p);else{const k='/'+path.relative(root,p);files[k]=[mime[path.extname(p)]||'application/octet-stream',fs.readFileSync(p).toString('base64')]}}}
walk(root);
const packed=gzipSync(JSON.stringify(files)).toString('base64');
const runtime=String.raw`
const cats=['/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/Jersey/','/electronics/','/other-stuff/'];
const base='https://cnfanssp.com';
let memo;
function binary(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function assets(){if(!memo)memo=new Response(new Blob([binary(PACKED)]).stream().pipeThrough(new DecompressionStream('gzip'))).json();return memo}
function decode(s){return s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')}
async function productData(request,ctx){
 const cache=caches.default,key=new Request('https://superbuydeals.site/products.js');
 const hit=await cache.match(key);if(hit)return hit;
 const groups=await Promise.all(cats.map(async category=>{try{const res=await fetch(base+category,{cf:{cacheEverything:true,cacheTtl:900},headers:{'Accept':'text/html'}});if(!res.ok)return [];const s=await res.text(),a=[];for(const b of s.split(/<div class="product-card glass-card"/).slice(1)){const l=b.match(/href="(\/AllProducts\/\d+\.html)"/),i=b.match(/data-src="([^"]+)"\s+alt="([^"]*)"/),p=b.match(/class="product-price">([^<]+)/);if(l&&i&&p){const image=new URL(decode(i[1]),base);if(image.protocol==='https:')a.push({url:base+l[1],image:image.href,name:decode(i[2]),price:decode(p[1].trim()),category})}if(a.length>=4)break}return a}catch{return []}}));
 const items=groups.flat();
 if(items.length<12)return null;
 const response=new Response('window.PRODUCTS='+JSON.stringify(items)+';',{headers:{'content-type':'application/javascript; charset=utf-8','cache-control':'public, max-age=900','x-product-source':'cnfanssp-live'}});
 ctx.waitUntil(cache.put(key,response.clone()));return response;
}
export default {async fetch(request,env,ctx){
 const u=new URL(request.url);if(!['GET','HEAD'].includes(request.method))return new Response('Method Not Allowed',{status:405});
 if(u.pathname==='/products.js'&&request.method==='GET'){try{const live=await productData(request,ctx);if(live)return live}catch{}}
 const data=await assets(),p=u.pathname;
 const key=data[p]?p:p.endsWith('/')?p+'index.html':p+'/index.html';
 if(!data[key])return new Response('Not found',{status:404});
 const [type,body]=data[key];
 return new Response(request.method==='HEAD'?null:binary(body),{headers:{'content-type':type,'cache-control':type.includes('html')?'no-cache':'public, max-age=300','x-content-type-options':'nosniff',...(p==='/products.js'?{'x-product-source':'cnfanssp-snapshot'}:{})}});
}};
`;
fs.writeFileSync('worker.mjs','const PACKED='+JSON.stringify(packed)+';\n'+runtime)
console.log('Worker compiled:',fs.statSync('worker.mjs').size,'bytes; files',Object.keys(files).length)
