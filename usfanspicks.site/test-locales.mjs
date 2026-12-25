import vm from 'node:vm';
import assert from 'node:assert/strict';
import worker from './dist/server/index.js';
const paths=['/','/catalog/','/categories/','/faq/','/guides/','/guides/usfans-qc-photos/'];
const outputs={};
const catalog={products:[{name:'Jersey-60',url:'https://www.cnfanssp.com/AllProducts/6667.html',image:'https://www.cnfanssp.com/uploads/test.png',price:'99'}],categories:[{name:'Jersey',url:'https://www.cnfanssp.com/Jersey/'}]};
for(const path of paths){
 const response=await worker.fetch(new Request('https://test.example'+path));
 assert.equal(response.status,200);
 const html=await response.text(); const js=html.match(/<script>([\s\S]+)<\/script>/)[1];
 const initial=JSON.parse(js.slice(js.indexOf('window.SITE=')+'window.SITE='.length,js.indexOf(';(function ui')));
 let codes=Object.keys(initial.packs);assert.equal(codes.length,26);
 for(const lang of codes){
  const els=new Map(), get=s=>els.get(s)|| (els.set(s,{innerHTML:'',textContent:'',setAttribute(){}}),els.get(s));
  const ctx={window:{scrollTo(){}},localStorage:{getItem:()=>lang,setItem(){}}, document:{querySelector:get,documentElement:{},querySelectorAll:()=>[],getElementById:()=>null},location:{hash:''},matchMedia:()=>({matches:true,addEventListener(){}}),fetch:async()=>({ok:true,json:async()=>catalog}),URL,Intl};
  vm.runInNewContext(js,ctx);
  await new Promise(resolve=>setImmediate(resolve));
  const text=get('#main').innerHTML, nav=get('#navbar').innerHTML;
  assert.equal(ctx.document.documentElement.lang,lang);assert.ok(text.length>100);assert.ok(!text.includes('undefined'),lang+' '+path);
  assert.ok(nav.includes(initial.rows[lang][3]),lang+' nav');
  if(path==='/') {assert.ok(text.includes('https://www.cnfanssp.com/AllProducts/6667.html'));assert.ok(text.includes('https://www.cnfanssp.com/Jersey/'));}
  if(path==='/faq/') {assert.ok(text.includes(initial.packs[lang].faq[0][0].replaceAll('&','&amp;').replaceAll("'",'&#39;').replaceAll('"','&quot;')),lang+' faq');assert.equal((text.match(/<details /g)||[]).length,6);}
  if(path==='/guides/') assert.equal((text.match(/<strong>/g)||[]).length,5);
  if(path.includes('qc-photos')) assert.ok(text.includes(initial.packs[lang].articles[1].title.replaceAll('&','&amp;').replaceAll("'",'&#39;').replaceAll('"','&quot;')),lang+' article');
  outputs[lang]=(outputs[lang]||0)+1;
 }
}
console.log('Verified localization render combinations:',Object.values(outputs).reduce((a,b)=>a+b,0),'languages:',Object.keys(outputs).length);
