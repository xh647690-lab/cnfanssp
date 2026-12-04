from pathlib import Path
from html import escape
import re

out = Path('dist')
home = Path('home.html').read_text()
brand = '<img src="https://cdn.rizzitgoo.com/commons/logo.png" width="132" alt="RizzitGO">'
home = home.replace('<title>', '<link rel="icon" href="https://rizzitgo.com/favicon.png"><title>',1)
home = re.sub(r'<a class="brand"[^>]*>.*?</a>', f'<a class="brand" href="/">{brand}</a>',home)
home = home.replace('href="#products"','href="/products/"').replace('href="#categories"','href="/categories/"')
home = home.replace('<select id="language"', '<a href="/faq/">FAQ</a><a href="/guides/">Guides</a><select id="language"')
home = home.replace("document.querySelector('#featured').src=catalog.products[0][1];","const featured = document.querySelector('#featured');\nif(featured) featured.src=catalog.products[0][1];")
home = home.replace("for(const [url,name]", "if(document.querySelector('#chips')) for(const [url,name]").replace("for(const [name,src", "if(document.querySelector('#grid')) for(const [name,src")
home = home.replace("translate(language.value);\n});","translate(language.value);\n syncLanguageLinks();\n});")
home = home.replace("const featured =", """function syncLanguageLinks(){
 for(const link of document.querySelectorAll('a[href^="/"]')){
  const target=new URL(link.href);
  target.searchParams.set('lang',language.value);
  link.setAttribute("href", target.pathname + target.search + target.hash);
 }
}
syncLanguageLinks();
const targetQuestion = document.getElementById(location.hash.slice(1));
if(targetQuestion instanceof HTMLDetailsElement) targetQuestion.open = true;
const featured =""")
home = home.replace('<script src="catalog.js">','<script src="/catalog.js">')
home = home.replace('if(featured) featured.src=catalog.products[0][1];','if(featured) featured.src=catalog.products[0][1];')
home = home.replace('</style>', '''
.brand img{display:block;height:auto;max-width:132px}.editorial{max-width:780px}.editorial h1{font-size:clamp(32px,6vw,54px);margin:20px 0}.editorial details{border-bottom:1px solid #dae1ed;padding:10px 0}.editorial summary{cursor:pointer;font-weight:650}.editorial article{background:white;padding:22px;border-radius:14px}.editorial a,.home-editorial a{color:#2544b8}.home-editorial ul,.guide-list{padding-left:20px}.home-editorial li,.guide-list li{margin:8px 0}.home-editorial ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;list-style:none;padding:0}.home-editorial li{background:white;border:1px solid #dce2eb;border-radius:12px;padding:14px;margin:0}.pages{display:flex;gap:12px;flex-wrap:wrap;margin:16px 0}.pages a{padding:4px 8px;border-radius:8px;background:white}
</style>''')
import json
from shutil import copyfile

official = 'https://rizzitgo.com/how-it-work/'
catalog = 'https://www.cnfanssp.com/AllProducts/'
domain = 'https://rizzitgofinds.mom'
localized = json.loads(Path('editorial-locales.json').read_text())
guide_routes = dict(zip(
    ('spreadsheet','cost','weidian','taobao','1688','qc','shipping','warehouse','tracking','size'),
    ('rizzitgo-spreadsheet','buying-cost','weidian-item-id','taobao-links','1688-minimum-order','qc-photos','shipping-estimate','warehouse-consolidation','parcel-tracking','seller-size'),
))
guides = dict((row[0], row[1:]) for row in localized['en']['guides'])
faq = localized['en']['faq']
home = home.replace('>FAQ</a>', ' data-ui="0">FAQ</a>')
home = home.replace('>Guides</a>', ' data-ui="1">Guides</a>')
home = home.replace('<br>Spreadsheet', '<br><span data-ui="10">Spreadsheet</span>')
home = home.replace('Catalog source · CNFansSP', '<span data-ui="9">Catalog source</span> · CNFansSP')
home = home.replace('</html>', '<script src="/localize.js"></script></html>')
def write(path, body, title):
    page = re.sub(r'<main>.*?</main>',lambda _: '<main>'+body+'</main>',home,flags=re.S)
    page = re.sub(r'<title>.*?</title>', '<title>'+escape(title)+'</title>',page)
    dest=out/path/'index.html'
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text(page)

def shell(title, body):
    return '<div class="editorial"><h1>'+title+'</h1>'+body+'</div>'

def guide_link(route):
    slug = guide_routes[route]
    return f'<li><a href="/guides/{route}/" data-guide="{slug}">{escape(guides[slug][0])}</a></li>'

for route, slug in guide_routes.items():
    title, intro, sections = guides[slug]
    body = f'<article data-article="{slug}"><p>{escape(intro)}</p>'
    body += ''.join(f'<h2>{escape(heading)}</h2><p>{escape(paragraph)}</p>' for heading, paragraph in sections)
    body += f'</article><p><a href="{official}" data-ui="5">Reference</a></p><p><a href="/guides/" data-ui="4">All guides</a></p>'
    write('guides/'+route, shell(escape(title),body), title)

write('guides',shell('<span data-ui="3">RizzitGO guides</span>','<ol class="guide-list">'+''.join(map(guide_link,guide_routes))+'</ol>'),'RizzitGO guides')
for offset in range(0,len(faq),8):
    number=offset//8+1
    items=''.join(f'<details id="q{i+1}" data-faq="{i}"><summary>{escape(row[0])}</summary><p>{escape(row[1])}</p></details>' for i,row in enumerate(faq[offset:offset+8],offset))
    links=''.join(f'<a href="/faq/{str(n)+"/" if n!=1 else ""}" {"aria-current=page" if n==number else ""}>{n}</a>' for n in range(1,4))
    write('faq'+(f'/{number}' if number>1 else ''),shell('<span data-ui="2">Frequently asked questions</span>',items+f'<nav class="pages" aria-label="FAQ pages">{links}</nav><p><a href="{official}" data-ui="6">RizzitGO official buying guide</a></p>'),'RizzitGO FAQ')
write('products','<section><h2 data-key="products">Products</h2><div class="grid" id="grid" data-limit="6"></div><p><a href="'+catalog+'" data-key="all">Browse all products on CNFansSP</a></p></section>','RizzitGO products')
write('categories','<section><h2 data-key="categories">Categories</h2><div class="chips" id="chips"></div></section>','RizzitGO categories')
cards='<section class="home-editorial"><h2><a href="/faq/" data-ui="0">FAQ</a></h2><ul>'+''.join(f'<li><a href="/faq/#q{i+1}" data-faq="{i}">{escape(faq[i][0])}</a></li>' for i in range(3))+'</ul></section><section class="home-editorial"><h2><a href="/guides/" data-ui="1">Guides</a></h2><ul>'+''.join(map(guide_link,('spreadsheet','weidian','taobao')))+'</ul></section>'
home=home.replace('</main>',cards+'</main>')
(out/'index.html').write_text(home)
for path in out.rglob('index.html'):
    text=path.read_text().replace('of catalog.products)',"of catalog.products.slice(0, Number(document.querySelector('#grid').dataset.limit) || 12))")
    route = '/' + str(path.relative_to(out)).removesuffix('index.html')
    text = text.replace('<title>', f'<link rel="canonical" href="{domain}{route}"><title>', 1)
    path.write_text(text)
for asset in ('editorial-locales.json', 'localize.js'):
    copyfile(asset, out / asset)
