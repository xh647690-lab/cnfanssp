import {readFile,writeFile,readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {load} from 'cheerio';
const run = promisify(execFile);
const skip = 'script,style,option,[data-i],svg';
const keys = new Set();
function add(value) {
  const clean = value?.trim();
  if(clean && /[A-Za-z]/.test(clean) && !/^(?:CNShopper|CNFansSP|Weidian|ID \d+)$/i.test(clean)) keys.add(clean);
}
async function collect(dir) {
  for(const entry of await readdir(dir,{withFileTypes:true})) {
    const path=join(dir,entry.name);
    if(entry.isDirectory()) await collect(path);
    else if(path.endsWith('.html')) {
      const $=load(await readFile(path,'utf8'));
      $('body, body *').each((_,el)=>{
        if($(el).closest(skip).length)return;
        $(el).contents().each((_,node)=>{if(node.type==='text')add(node.data);});
        if(el.name==='img')add($(el).attr('alt'));
      });
      add($('title').text());
      add($('meta[name=description]').attr('content'));
    }
  }
}
await collect('dist');
const languages=[...(await readFile('src/languages.ts','utf8')).matchAll(/^'([a-z]+)\|/gm)].map(m=>m[1]).filter(code=>code!=='en');
const strings=[...keys];
const divider='\nZXQZXQ\n';
async function request(list,code) {
  const url=new URL('https://translate.googleapis.com/translate_a/single');
  url.search=new URLSearchParams({client:'gtx',sl:'en',tl:code==='zh'?'zh-CN':code,dt:'t',q:list.join(divider)});
  const {stdout}=await run('curl',['-fsS','--retry','2','--max-time','18',url.href]);
  const result=JSON.parse(stdout)[0].map(part=>part[0]).join('').split(/\s*ZXQZXQ\s*/i).map(s=>s.trim());
  if(result.length!==list.length||result.some(s=>!s)) {
    if(list.length===1) throw Error('Invalid translation for '+code);
    const midpoint=Math.ceil(list.length/2);
    return [...await request(list.slice(0,midpoint),code),...await request(list.slice(midpoint),code)];
  }
  return result;
}
const chunks=[];
for(const value of strings) {
  const chunk=chunks.at(-1);
  if(!chunk || chunk.join(divider).length+value.length>2900)chunks.push([value]);
  else chunk.push(value);
}
async function generate(code) {
  const path='public/translations/'+code+'.json';
  let cached={};
  try{cached=JSON.parse(await readFile(path,'utf8'));}catch{}
  for(const chunk of chunks) {
    const pending=chunk.filter(value=>!cached[value]);
    if(pending.length) {
      const results=await request(pending,code);
      pending.forEach((value,i)=>{cached[value]=results[i];});
    }
  }
  await writeFile(path,JSON.stringify(cached)+'\n');
  console.log(code,strings.length);
}
const queue=[...languages];
const results=await Promise.allSettled(Array.from({length:10},async()=>{
  while(queue.length)await generate(queue.shift());
}));
for(const result of results)if(result.status==='rejected'){console.error(result.reason);process.exitCode=1;}
