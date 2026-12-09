import {readdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const site='https://cnshopperqc.site';
const measurement=process.env.GA4_MEASUREMENT_ID;
if(measurement && !/^G-[A-Z0-9]+$/.test(measurement))throw Error('Invalid GA4 measurement ID');
const tag=measurement ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
const pages=[];
async function visit(dir,route='/'){
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const path=join(dir,entry.name);
    if(entry.isDirectory())await visit(path,route+entry.name+'/');
    else if(entry.name==='index.html'){
      const url=site+route;
      pages.push(url);
      const html=await readFile(path,'utf8');
      await writeFile(path,html.replace(/<meta name="robots" content="noindex,nofollow"\s*\/?\s*>/,'').replace('</head>',`<link rel="canonical" href="${url}">${tag}</head>`));
    }
  }
}
await visit('dist');
if(pages.length!==15)throw Error('Expected 15 public pages, found '+pages.length);
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.sort().map(url=>`  <url><loc>${url}</loc></url>`).join('\n')+'\n</urlset>\n');
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
