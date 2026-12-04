import {readFileSync, writeFileSync, mkdirSync, copyFileSync} from 'node:fs'
const home = readFileSync('home-template.html','utf8')
const {faq,guides}=JSON.parse(readFileSync('content.json','utf8'))
const zh = JSON.parse(readFileSync('zh.json', 'utf8'))
const chinese = new Map([
 ['RizzitGO Spreadsheet','RizzitGO 商品清单'],
 ['Catalog','商品目录'],['Categories','分类'],['FAQ','常见问题'],['Guides','购物指南'],
 ['Finds','好物'],['View the full CNFansSP catalog','查看 CNFansSP 完整目录'],
 ['Open in RizzitGO','在 RizzitGO 打开'],['View product','查看商品'],
 ['RizzitGO official buying guide','RizzitGO 官方购买指南'],
 ['Read the source','查看资料来源'],['All guides','全部指南'],
 ['Shoes','鞋类'],['Sweatshirts','卫衣'],['T-shirts','T 恤'],['Jackets','夹克'],
 ['Pants & Shorts','长裤与短裤'],['Headwear','帽饰'],['Accessories','配饰'],
 ['Short Sets','短款套装'],['Electronics','电子产品'],['Other','其他'],['Jerseys','球衣']
])
for (const [i, question] of faq.entries()) {
 question.forEach((text, j) => chinese.set(text, zh.faq[i][j]))
}
for (const [i, guide] of guides.entries()) {
 for (const [j, text] of guide.slice(1, -1).entries()) {
   const localized = zh.guides[i][j]
   if (text.includes('|')) {
     text.split('|').forEach((part, k) => chinese.set(part, localized.split('|')[k]))
   } else {
     chinese.set(text, localized)
   }
 }
}
const css=home.split('<style>')[1].split('</style>')[0]
const origin = 'https://rizzitgofindslist.mom'
const paths = []
const measurement = process.env.GA_MEASUREMENT_ID || ''
if (measurement && !/^G-[A-Z0-9]+$/.test(measurement)) throw new Error('Invalid GA_MEASUREMENT_ID')
const analytics = measurement ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : ''
const host='https://www.cnfanssp.com'
const navLabels=[
 ['home','Home','首页','Inicio','Startseite','Accueil','Início','Strona główna','Home'],
 ['catalog','Catalog','商品目录','Catálogo','Katalog','Catalogue','Catálogo','Katalog','Catalogo'],
 ['category','Categories','分类','Categorías','Kategorien','Catégories','Categorias','Kategorie','Categorie'],
 ['faq','FAQ','常见问题','Preguntas','FAQ','FAQ','FAQ','FAQ','FAQ'],
 ['guides','Guides','购物指南','Guías','Ratgeber','Guides','Guias','Poradniki','Guide'],
 ['signup','Sign up','注册','Registrarse','Registrieren','Inscription','Cadastrar','Zarejestruj się','Registrati'],
 ['search','Search','搜索','Buscar','Suchen','Rechercher','Buscar','Szukaj','Cerca'],
 ['latestFaq','Latest FAQ','最新问题','Preguntas recientes','Neue Fragen','Questions récentes','Perguntas recentes','Najnowsze pytania','Domande recenti'],
 ['latestGuides','Latest guides','最新指南','Guías recientes','Neue Ratgeber','Guides récents','Guias recentes','Najnowsze poradniki','Guide recenti'],
 ['intro','Find products on CNFansSP and open the listings in RizzitGO.','在 CNFansSP 查找商品，再前往 RizzitGO。','Encuentra productos en CNFansSP y ábrelos en RizzitGO.','Finde Produkte auf CNFansSP und öffne sie in RizzitGO.','Trouvez des produits sur CNFansSP et ouvrez-les dans RizzitGO.','Encontre produtos na CNFansSP e abra no RizzitGO.','Znajdź produkty na CNFansSP i otwórz je w RizzitGO.','Trova prodotti su CNFansSP e aprili su RizzitGO.']
]
const langs=['en','zh','es','de','fr','pt','pl','it']
const langNames=['English','简体中文','Español','Deutsch','Français','Português','Polski','Italiano']
const categories=[
 ['Shoes','shoes'],['Sweatshirts','hoodies-sweaters'],['T-shirts','t-shirts'],['Jackets','jackets'],['Pants & Shorts','pants-shorts'],['Headwear','headwear'],['Accessories','accessories'],['Short Sets','short-sets'],['Electronics','electronics'],['Other','other-stuff'],['Jerseys','jersey']
]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const label=key=>'<span data-copy="'+key+'">'+navLabels.find(row=>row[0]===key)[1]+'</span>'
const navLink=(key,path)=>'<a href="'+path+'">'+label(key)+'</a>'
const links=categories.map(([name,path])=>'<a href="'+host+'/'+path+'/">'+esc(name)+'</a>').join('')
const search='<form action="'+host+'/search.html" method="get" role="search"><input type="hidden" name="channelid" value="2"><input aria-label="Search CNFansSP" type="search" name="keywords" placeholder="Jersey-60" required><button class="accent">'+label('search')+'</button></form>'
const rows=(items,render)=>items.map(render).join('')
const guideLink=([slug,title])=>'<a href="/guides/'+slug+'/">'+esc(title)+'</a>'
const faqLink=([question],i)=>'<a href="/faq/#q'+(i+1)+'">'+esc(question)+'</a>'
const cards=(key,path,content)=>'<section><h2>'+navLink(key,path)+'</h2><div class="tiles">'+content+'</div></section>'
const top='<header><div class="wrap"><a class="brand" href="/"><img src="/rizzitgo-logo.png" alt="RizzitGO" width="128" height="36"></a><nav>'+navLink('catalog','/catalog/')+navLink('category','/categories/')+navLink('faq','/faq/')+navLink('guides','/guides/')+'</nav><label><select aria-label="Language">'+langs.map((code,i)=>'<option value="'+code+'">'+langNames[i]+'</option>').join('')+'</select></label><a class="button accent" href="https://rizzitgo.com/">'+label('signup')+'</a></div></header>'
const extra=`
header .brand img{display:block;object-fit:contain}.hero p{max-width:40ch}
form{display:flex;gap:8px;margin-top:22px}input[type=search]{flex:1;min-width:0;border:1px solid #c4d3c8;border-radius:8px;padding:10px;font:inherit}
.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.tiles a,details,.list a{display:block;background:#fff;border:1px solid #dae4da;border-radius:10px;padding:12px 14px}.list{display:grid;gap:7px}.reading{max-width:760px;margin:30px auto}.reading h1{font-size:clamp(34px,6vw,62px);letter-spacing:-.045em;line-height:1.06}.reading h2{font-size:23px;margin:22px 0 0}.reading p{margin:10px 0 15px}details{margin:6px 0}summary{cursor:pointer;font-weight:600}.band{margin-top:26px}
@media(max-width:650px){.tiles{grid-template-columns:1fr}.hero img{height:165px}.intro{padding:22px}.hero{margin-top:15px}nav{font-size:14px;justify-content:space-between;gap:7px}.reading{margin:24px 0}.reading h2{margin-top:17px}.rail a{padding:7px 11px}}
`
const script=`
const languages=${JSON.stringify(langs)}, copy=${JSON.stringify(navLabels)}
const url = new URL(location.href)
const selected = url.searchParams.get('lang')
const lang = languages.includes(selected) ? selected : 'en'
const picker = document.querySelector('select')
picker.value = lang
document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang
const index = languages.indexOf(lang) + 1
for (const el of document.querySelectorAll('[data-copy]')) el.textContent = copy.find(row => row[0] === el.dataset.copy)[index]
if(lang !== 'en') for(const link of document.querySelectorAll('a[href^="/"]')) {
  const target = new URL(link.href)
  target.searchParams.set('lang',lang)
  link.href = target.pathname + target.search + target.hash
}
picker.addEventListener('change', () => {
  url.searchParams.set('lang',picker.value)
  location.assign(url)
})
function revealQuestion() {
  const question = document.getElementById(location.hash.slice(1))
  if(question?.tagName === 'DETAILS') question.open = true
}
revealQuestion()
window.addEventListener('hashchange',revealQuestion)
`
function page(path,title,body){
 const localCopy = Object.fromEntries([...chinese].filter(([english]) => english === title || body.includes(esc(english))))
 const localize = `
if (lang === 'zh') {
  const copy = ${JSON.stringify(localCopy).replaceAll('<', '\\u003c')}
  for (const element of document.querySelectorAll('main h1 span, main h2, main p, main summary, main a')) {
    const text = element.textContent.trim()
    if (!element.children.length && Object.hasOwn(copy, text)) element.textContent = copy[text]
  }
  for (const element of document.querySelectorAll('main [lang="en"]')) element.lang = 'zh-Hans'
  const search = document.querySelector('input[type="search"]')
  if (search) search.setAttribute('aria-label', '搜索 CNFansSP 商品')
  picker.setAttribute('aria-label', '语言')
  if (copy[${JSON.stringify(title)}]) document.title = copy[${JSON.stringify(title)}] + ' | RizzitGO 好物'
}
`
 paths.push(origin + path)
 const folder='dist'+path
 mkdirSync(folder,{recursive:true})
 writeFileSync(folder+'index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="'+origin+path+'"><title>'+esc(title)+' | RizzitGO Finds</title><link rel="icon" href="https://rizzitgo.com/favicon.png"><style>'+css+extra+'</style>'+analytics+'</head><body>'+top+'<main class="wrap">'+body+'</main><footer><div class="wrap"><a href="'+host+'/">CNFansSP</a></div></footer><script>'+script+localize+'</script></body></html>')
}
const products=home.match(/<div class="grid">[\s\S]*?<\/div><\/section><\/main>/)[0].replace('</section></main>','')
const photo=home.match(/https:\/\/www\.cnfanssp\.com\/uploads\/[^"]+/)[0]
page('/','RizzitGO Spreadsheet','<div class="hero"><div class="intro"><h1>RizzitGO <span>Finds</span></h1><p>'+label('intro')+'</p>'+search+'</div><a href="'+host+'/AllProducts/6667.html"><img alt="Jersey-60" src="'+photo+'"></a></div><section><h2>'+navLink('category','/categories/')+'</h2><div class="rail">'+links+'</div></section><section><h2>'+navLink('catalog','/catalog/')+'</h2>'+products+'</section>'+cards('latestFaq','/faq/',rows(faq.slice(0,3),faqLink))+cards('latestGuides','/guides/',rows(guides.slice(0,3),guideLink)))
page('/catalog/','Catalog','<div class="reading"><h1>'+label('catalog')+'</h1>'+search+'<p><a href="'+host+'/AllProducts/">View the full CNFansSP catalog</a></p>'+products+'</div>')
page('/categories/','Categories','<div class="reading"><h1>'+label('category')+'</h1><div class="rail">'+links+'</div></div>')
page('/faq/','FAQ','<div class="reading"><h1>'+label('faq')+'</h1><div lang="en">'+rows(faq,([q,a],i)=>'<details id="q'+(i+1)+'"><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>')+'<p><a href="https://rizzitgo.com/how-it-work/">RizzitGO official buying guide</a></p></div></div>')
page('/guides/','Guides','<div class="reading"><h1>'+label('guides')+'</h1><div class="list" lang="en">'+rows(guides,guideLink)+'</div></div>')
for(const [slug,title,intro,...rest] of guides){
 const source=rest.pop()
 const body=rest.map(section=>{const [heading,paragraph]=section.split('|');return '<h2>'+esc(heading)+'</h2><p>'+esc(paragraph)+'</p>'}).join('')
 page('/guides/'+slug+'/',title,'<article class="reading" lang="en"><h1>'+esc(title)+'</h1><p>'+esc(intro)+'</p>'+body+'<p><a href="'+esc(source)+'">Read the source</a></p><p><a href="/guides/">All guides</a></p></article>')
}

copyFileSync('assets/rizzitgo-logo.png', 'dist/rizzitgo-logo.png')
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
