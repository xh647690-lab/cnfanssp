from pathlib import Path
import json
p=Path('dist/server/index.js')
prefix=Path('src/base.js').read_text()
content=json.loads(Path('src/content.json').read_text())
intro=json.loads(Path('src/guide-intros.json').read_text())
ui={
'en':['Guides','Read','View all','Previous','Next','Language','References'],
'zh':['购物指南','阅读','查看全部','上一页','下一页','语言','参考资料'],
'de':['Ratgeber','Lesen','Alle ansehen','Zurück','Weiter','Sprache','Quellen'],
'es':['Guías','Leer','Ver todo','Anterior','Siguiente','Idioma','Fuentes'],
'fr':['Guides','Lire','Tout voir','Précédent','Suivant','Langue','Sources'],
'it':['Guide','Leggi','Vedi tutto','Precedente','Successivo','Lingua','Fonti'],
'pt':['Guias','Ler','Ver tudo','Anterior','Seguinte','Idioma','Fontes'],
'ja':['ガイド','読む','すべて見る','前へ','次へ','言語','参考資料'],
'ko':['가이드','읽기','전체 보기','이전','다음','언어','참고 자료'],
'pl':['Poradniki','Czytaj','Zobacz wszystkie','Wstecz','Dalej','Język','Źródła'],
'nl':['Gidsen','Lezen','Alles bekijken','Vorige','Volgende','Taal','Bronnen'],
'sv':['Guider','Läs','Visa alla','Föregående','Nästa','Språk','Källor'],
'ro':['Ghiduri','Citește','Vezi tot','Anterior','Următor','Limbă','Surse'],
'da':['Guider','Læs','Se alle','Forrige','Næste','Sprog','Kilder'],
'fi':['Oppaat','Lue','Näytä kaikki','Edellinen','Seuraava','Kieli','Lähteet'],
'el':['Οδηγοί','Διάβασε','Προβολή όλων','Προηγούμενο','Επόμενο','Γλώσσα','Πηγές'],
'cs':['Průvodce','Číst','Zobrazit vše','Předchozí','Další','Jazyk','Zdroje'],
'hu':['Útmutatók','Olvasás','Összes','Előző','Következő','Nyelv','Források'],
'bg':['Ръководства','Прочети','Виж всички','Предишна','Следваща','Език','Източници'],
'sk':['Sprievodcovia','Čítať','Zobraziť všetko','Predchádzajúca','Ďalšia','Jazyk','Zdroje'],
'hr':['Vodiči','Čitaj','Vidi sve','Prethodno','Sljedeće','Jezik','Izvori'],
'sl':['Vodiči','Preberi','Prikaži vse','Prejšnja','Naslednja','Jezik','Viri'],
'lt':['Vadovai','Skaityti','Rodyti viską','Ankstesnis','Kitas','Kalba','Šaltiniai'],
'lv':['Ceļveži','Lasīt','Skatīt visu','Iepriekšējā','Nākamā','Valoda','Avoti'],
'et':['Juhendid','Loe','Vaata kõiki','Eelmine','Järgmine','Keel','Allikad']
}
official='https://item3.kakobuy.com/index/information?information_id=3'
guide2='https://www.kakobuy.com/index/information?information_id=12'
fee='https://www.kakobuy.com/service/help/question?cid=35&id=74'
estimate='https://www.kakobuy.com/tools/estimate'
returns='https://item3.kakobuy.com/service/help/question?id=51'
comp='https://kakofinds.net/blog/how-to-use-a-kakobuy-spreadsheet/'
articles=[
('spreadsheet-guide',0,[2,3,4,5,6,23],[official,comp]),
('weidian-buying-guide',8,[6,4,13,14,11],[official,guide2]),
('taobao-buying-guide',9,[4,13,12,14,11],[official,guide2]),
('1688-buying-guide',10,[5,13,14,18,16],[official,fee]),
('qc-photo-checklist',11,[4,13,12,20,15],[official,returns]),
('size-guide',12,[13,4,11,14,20],[official,returns]),
('shipping-estimate-guide',17,[16,18,19,22,21],[estimate,fee,official]),
('warehouse-consolidation-guide',15,[11,20,18,16,17],[official,returns,estimate]),
('returns-refunds-guide',20,[15,11,13,19,21],[returns,official]),
('parcel-tracking-guide',21,[22,17,16,19,23],[official,estimate])
]
guides=[dict(slug=s,topic=t,sections=ss,refs=rr,index=i) for i,(s,t,ss,rr) in enumerate(articles)]
assert set(ui)==set(content)==set(intro)
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
css='''
.brand{display:flex;flex-direction:column;align-items:flex-start;min-width:145px;flex:0 0 auto}.brand img{display:block;width:145px;height:auto;max-height:42px;object-fit:contain;object-position:left center}.brand small{letter-spacing:.6px;font-size:11px;margin-top:3px;color:#678078}.nav{gap:20px}.nav nav{gap:17px}.nav nav a[aria-current=page]{color:#078268}.nav nav a:focus-visible,.cat:focus-visible,.guidecard:focus-visible{outline:3px solid #087e65;outline-offset:3px}.page-top{padding:25px 30px;background:#e9f1e7;border:1px solid #dce7d9;border-radius:17px}.page-top h1{font-size:35px;line-height:1.16;letter-spacing:-1px;margin:0}.page-top .search{margin:12px 0 0;max-width:650px;border:1px solid #dae4d8}.guidegrid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.guidegrid.compact{grid-template-columns:repeat(3,1fr)}.guidecard{background:#fff;border:1px solid #e1e7dd;padding:18px 19px;border-radius:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-height:100px}.guidecard:hover{border-color:#0a8068;background:#f2faf4}.guidecard h3{font-size:17px;line-height:1.4;margin:0;color:#193f35}.guidecard p{font-size:15px;line-height:1.5;color:#50655b;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin:8px 0 0}.guide-read{font-size:14px;color:#087e65;font-weight:700}.article{max-width:860px;margin:0 auto;background:#fff;border:1px solid #e1e7dd;border-radius:18px;padding:35px 40px;line-height:1.65}.article h1{font-size:38px;line-height:1.15;letter-spacing:-.9px;margin:16px 0}.article .intro{font-size:18px;color:#45635a;border-left:4px solid #0a8068;padding:0 0 0 16px;margin:18px 0 25px}.article section{margin:22px 0}.article h2{font-size:21px;color:#193f35;line-height:1.35;margin:0 0 7px}.article p{margin:0}.article ul{padding-left:20px}.sources a{color:#087e65;text-decoration:underline;overflow-wrap:anywhere}.sources{border-top:1px solid #dfe6db;padding-top:18px;margin-top:22px}.backlink{font-weight:700;color:#087e65}.pager{display:flex;justify-content:center;gap:18px;align-items:center;margin-top:20px}.btn:disabled{opacity:.45;cursor:not-allowed}.faq details{scroll-margin-top:130px}.product{min-width:0}.cat{min-width:0}.cat i{flex:0 0 28px}.sectionhead{align-items:baseline}.sectionhead a{white-space:normal;text-align:right}.foot{padding:18px 20px;margin-top:26px}.guidegrid a{word-break:break-word}@media(max-width:930px){.nav .brand{flex:1}.nav nav{gap:15px}.nav{gap:10px}.guidegrid.compact{grid-template-columns:1fr 1fr 1fr}}@media(max-width:600px){.brand{min-width:98px;flex:1}.brand img{width:105px;max-height:31px}.brand small{font-size:10px}.nav{padding:10px 14px;gap:8px}.nav nav{gap:15px;padding:5px 0;scrollbar-width:thin}.nav nav a{font-size:13px}.page-top{padding:18px}.page-top h1{font-size:27px}.page-top .search{margin-top:10px}.page-top .search input{padding:6px 8px}.guidegrid,.guidegrid.compact{grid-template-columns:1fr;gap:8px}.guidecard{padding:13px 15px;min-height:0;gap:6px}.guidecard h3{font-size:15px;line-height:1.35}.guidecard p{font-size:14px;margin:5px 0 0;-webkit-line-clamp:1}.guide-read{font-size:13px}.faq details{padding:12px 14px}.faq summary{font-size:14px;line-height:1.35}.faq p{font-size:15px;margin-top:9px}.faq{gap:7px}.article{padding:22px 18px}.article h1{font-size:28px}.article h2{font-size:19px}.article .intro{font-size:17px;margin-bottom:18px}.article section{margin:17px 0}.article p{font-size:15px;line-height:1.6}.section{margin:22px 0}.products{gap:10px}.product .pic{aspect-ratio:1.25}.product .info{gap:7px}.product .price{font-size:19px}.product .detail{padding:8px}.foot{font-size:13px}.sectionhead h2{font-size:21px}.sectionhead{margin-bottom:11px}}
'''
render=Path('src/render.js').read_text()
client=render+'\n'+Path('src/client.js').read_text()
labels=json.loads(Path('src/product-labels.json').read_text())
assert set(labels)==set(ui)
suffix='\nconst faqContent='+j(content)+';\nconst guideIntros='+j(intro)+';\nconst extraUI='+j(ui)+';\nconst guides='+j(guides)+';\nconst EXTRA_CSS='+j(css)+';\nconst productLabels='+j(labels)+';\n'+render+'\nconst CLIENT='+j(client)+';\n'
suffix+=r'''
const logoUrl='https://nstatic.kakobuy.com/banner/202602/22/1080564df2b8f006455d32460b53b7d9.png';
const favicon='https://www.kakobuy.com/favicon.ico';
// The initial document and the in-place language switch use the same renderer.
const origin='https://kakobuyhaul.site';
const paths=['/','/spreadsheet','/categories','/faq','/guides',...guides.map(g=>'/guides/'+g.slug)];
function html(list,path,lang,ga){
 const pageData={dict,cats,icons,list,base:BASE,faq:faqContent,intros:guideIntros,ui:extraUI,guides,logoUrl,productLabels,initialLang:lang};
 const value=JSON.stringify(pageData).replace(/</g,'\\u003c');
 const view=buildPage(pageData,lang,path);
 const options=Object.entries(dict).map(([k,v])=>'<option value="'+k+'" lang="'+k+'"'+(k===lang?' selected':'')+'>'+esc(v[0])+'</option>').join('');
 return `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow"><link rel="canonical" href="${origin+path}"><meta name="description" content="${esc(view.desc)}"><link rel="icon" href="${favicon}"><title>${esc(view.title)} | KakoBuy Haul</title>${ga?`<script async src="https://www.googletagmanager.com/gtag/js?id=${ga}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');</script>`:""}<style>${CSS}${EXTRA_CSS}</style></head><body><header><div class="nav"><a href="/" class="brand"><img src="${logoUrl}" alt="KakoBuy" width="145" onerror="this.style.display='none';this.nextElementSibling.hidden=false"><strong hidden>KakoBuy</strong><small>${esc(view.brand)}</small></a><nav id="nav">${view.nav}</nav><select id="language" class="select" aria-label="${esc(view.language)}">${options}</select><a id="register" class="btn" href="https://www.kakobuy.com/register" target="_blank" rel="noopener">${esc(view.register)}</a></div></header><main class="wrap" id="main">${view.body}</main><footer class="foot" id="footer">${esc(view.footer)}</footer><script>const data=${value};${CLIENT.replace(/<\/script/gi,'<\\/script')}</script></body></html>`;
}
export default {async fetch(req,env={}){
 const url=new URL(req.url),path=url.pathname.replace(/\/$/,'')||'/';
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://kakobuyhaul.site/sitemap.xml\n',{headers:{'content-type':'text/plain'}});
 if(path==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8'}});
 if(!paths.includes(path))return new Response('Not found',{status:404});
 let list=[];if(path==='/'||path==='/spreadsheet')try{list=await products()}catch(e){console.error('catalog upstream unavailable',e.message)}
 const cookie=(req.headers.get('cookie')||'').match(/(?:^|;\s*)kakobuy_lang=([a-z]{2})(?:;|$)/)?.[1];
 const lang=Object.hasOwn(dict,cookie||'')?cookie:'en';
 return new Response(html(list,path,lang,/^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID||'')?env.GA_MEASUREMENT_ID:'') ,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
}}
'''
p.parent.mkdir(parents=True,exist_ok=True)
p.write_text(prefix+suffix)
Path('dist/_worker.js').write_text(prefix+suffix)
Path('dist/_routes.json').write_text('{"version":1,"include":["/*"],"exclude":[]}')
