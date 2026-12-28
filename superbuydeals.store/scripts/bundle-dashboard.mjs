import { readFile, readdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
const root = new URL('../dist/',import.meta.url);
const worker = await readFile(new URL('../worker.mjs',import.meta.url),'utf8');
const dir = root.pathname;
const entries={};
const common={};
const markers=['const isList = ','const categoryText = ','const slug = ','const extra='];
function dedupe(html){
  html=html.replace(/data:image\/png;base64,[A-Za-z0-9+/=]+/g,'/brand/dino.png').replace(/data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+/g,'/brand/logo.svg');
  const a=html.indexOf('<script>(function(){const locales = ');
  const b=html.indexOf(markers[0],a);
  const c=html.indexOf(markers[1],b);
  const d=html.indexOf(markers[2],c);
  const e=html.indexOf(markers[3],d);
  const f=html.indexOf('</script>',e)+9;
  if([a,b,c,d,e,f].some(i=>i<0)||f<e)throw Error('Unrecognized build structure');
  const fragments=[html.slice(a,b),html.slice(c,d),html.slice(e,f)];
  fragments.forEach((v,i)=>{if(common[i]&&common[i]!==v)throw Error('Common fragment differs'); common[i]=v});
  return html.slice(0,a)+'<!--BUNDLE-COMMON-0-->'+html.slice(b,c)+'<!--BUNDLE-COMMON-1-->'+html.slice(d,e)+'<!--BUNDLE-COMMON-2-->'+html.slice(f);
}
async function walk(sub=''){
 for(const file of await readdir(path.join(dir,sub),{withFileTypes:true})){
  const relative=path.join(sub,file.name);
  if(file.isDirectory()){if(relative!=='brand')await walk(relative);continue}
  let contents=await readFile(path.join(dir,relative),'utf8');
  if(file.name.endsWith('.html'))contents=dedupe(contents);
  const pathname='/'+relative.replace(/index\.html$/,'').replaceAll(path.sep,'/');
  entries[pathname]=contents;
 }
}
await walk();
const compressed= gzipSync(JSON.stringify({entries,common})).toString('base64');
const assetHandler=`const packed = "${compressed}";
let staticPromise;
async function staticAssets(request){
 const url=new URL(request.url);
 if(!staticPromise)staticPromise=new Response(new Blob([Uint8Array.from(atob(packed),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 const {entries,common}=await staticPromise;
 let p=url.pathname;
 if(!Object.hasOwn(entries,p)&&Object.hasOwn(entries,p+'/'))return Response.redirect(new URL(p+'/'+url.search,url.origin).href,308);
 const body=entries[p];if(body===undefined)return new Response('Not found',{status:404});
 const type=p.endsWith('.xml')?'application/xml':p.endsWith('.txt')?'text/plain':p.endsWith('.css')?'text/css':'text/html';
 const data=body.replace(/<!--BUNDLE-COMMON-([012])-->/g,(_,n)=>common[n]);
 return new Response(request.method==='HEAD'?null:data,{headers:{'Content-Type':type+'; charset=UTF-8','Cache-Control':'public, max-age=300'}});
}
`;
const result=worker.replace('return env.ASSETS.fetch(request);','return staticAssets(request);')+'\n'+assetHandler;
await writeFile(new URL('../dashboard-worker.mjs',import.meta.url),result);
console.log('Dashboard worker bytes:',Buffer.byteLength(result),'Static paths:',Object.keys(entries).length);
