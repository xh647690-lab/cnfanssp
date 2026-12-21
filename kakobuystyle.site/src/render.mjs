import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const names=JSON.parse(fs.readFileSync(path.join(root,'locales/names.json'),'utf8'));
const all=Object.fromEntries(Object.keys(names).map(k=>[k,JSON.parse(fs.readFileSync(path.join(root,'locales',k+'.json'),'utf8'))]));
const content=JSON.parse(fs.readFileSync(path.join(root,'content.json'),'utf8'));
const meta={articles:content.articles.map(({slug,source})=>({slug,source})),sourceUrls:content.sourceUrls};
const template=fs.readFileSync(path.join(root,'index.html'),'utf8');
const origin='https://kakobuystyle.site';
export const routes=['','spreadsheet','categories','guide','faq','articles',...meta.articles.map(a=>'articles/'+a.slug)];
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const json=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const en=all.en;
export function render(route){
 const [page='home',slug]=route.split('/').filter(Boolean);const idx=meta.articles.findIndex(a=>a.slug===slug);
 const title=(idx>=0?en.articles[idx].title:en.ui[{spreadsheet:'sheet',categories:'categories',guide:'guide',faq:'faq',articles:'articles'}[page]||'hero'])+' | KakoBuy Style';
 const desc=idx>=0?en.articles[idx].intro:en.ui.sub;
 let html=template.replace(/<title>.*?<\/title>/,'<title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+origin+'/'+route+'">');
 html=html.replace(/<(\w+)([^>]*data-t="([^"]+)"[^>]*)>[^<]*<\/\1>/g,(_,tag,atts,key)=>'<'+tag+atts+'>'+esc(en.ui[key]||key)+'</'+tag+'>');
 html=html.replaceAll('<div id="pageTitle"></div>','<div id="pageTitle">'+esc(title)+'</div>');
 html=html.replace('<h1 id="pageTitle"></h1>','<h1 id="pageTitle">'+esc(en.ui[{spreadsheet:'sheet',categories:'categories',guide:'guide',faq:'faq',articles:'articles'}[page]||'hero'])+'</h1>');
 const faq=en.faq.slice(0,page==='home'?3:8).map(([q,a])=>'<details class="faq-card"><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('');
 const cards=en.articles.slice(0,page==='home'?3:5).map((a,i)=>'<a class="article-card" href="/articles/'+meta.articles[i].slug+'"><h3>'+esc(a.title)+'</h3><p>'+esc(a.intro)+'</p><span class="read">'+esc(en.ui.read)+'</span></a>').join('');
 html=html.replace('<div id="faqs" class="faq-grid"></div>','<div id="faqs" class="faq-grid">'+faq+'</div>').replace('<div id="articles" class="article-grid"></div>','<div id="articles" class="article-grid">'+cards+'</div>');
 if(page!=='home'){html=html.replace('<div id="home">','<div id="home" class="hidden">');if(idx<0)html=html.replace('id="pagehead" class="pagehead hidden"','id="pagehead" class="pagehead"');const keep={spreadsheet:'product-section',categories:'category-section',guide:'guide-section',faq:'faq-section',articles:idx>=0?'article-detail':'article-section'}[page];for(const id of ['category-section','product-section','guide-section','faq-section','article-section'])if(id!==keep)html=html.replace('class="section" id="'+id+'"','class="section hidden" id="'+id+'"');}
 if(idx>=0){const a=en.articles[idx];html=html.replace('class="section hidden" id="article-detail"','class="section" id="article-detail"').replace('<div id="articleBody" class="article-body"></div>','<div id="articleBody" class="article-body"><a href="/articles">'+esc(en.ui.back)+'</a><h1>'+esc(a.title)+'</h1><p>'+esc(a.intro)+'</p>'+a.sections.map(([h,p])=>'<h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>').join('')+'</div>')}
 return html.replace('__PACKS__',json(all)).replace('__META__',json(meta)).replace('__NAMES__',json(names));
}
