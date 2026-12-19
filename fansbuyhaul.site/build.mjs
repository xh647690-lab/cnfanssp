import {mkdir,copyFile,readFile,writeFile} from 'node:fs/promises';
await mkdir('dist/server',{recursive:true});

let code=await readFile('worker/index.js','utf8');
const data=JSON.parse(await readFile('content-i18n.json','utf8'));
const productLocales=Object.fromEntries((await readFile('product-locales.tsv','utf8')).trim().split('\n').map(line=>{const [lang,...labels]=line.split('|');return [lang,labels]}));
const localizer=(await readFile('localize-product.mjs','utf8')).replace('export function','function');
code=code.replace('__PRODUCT_LOCALE_CONFIG__',()=>JSON.stringify(productLocales)).replace('__PRODUCT_LOCALIZER_CONFIG__',()=>JSON.stringify(localizer));
const logo=await readFile('brand/logo.svg'),icon=Buffer.from(await readFile('brand/favicon.b64','utf8'),'base64');
code=code.replace('__CONTENT_CONFIG__',()=>JSON.stringify(data)).replace('__LOGO_B64__',()=>logo.toString('base64')).replace('__FAVICON_B64__',()=>icon.toString('base64'));
await writeFile('dist/server/index.js',code);

