from pathlib import Path
from html import escape as e

def rows(file):
    return [line.split('|', 3) for line in Path(file).read_text().splitlines() if line]

root = Path('dist')
home = (root/'index.html').read_text()
logo = 'https://cnshopper.com/assets/images/footer/v2/brand-logo.png'
icon = 'https://api.cnshopper.com/storage/admin/20260323-LXIFltkjsB35tcs5.png'
nav = '<a href="/">Home</a><a href="/catalog/" data-t="products">Latest products</a><a href="/categories/" data-t="categories">Categories</a><a href="/faq/">FAQ</a><a href="/guides/">Guides</a>'
home = home.replace('<title>', f'<link rel="icon" href="{icon}"><title>',1)
home = home.replace('<strong>CNShopper</strong>',f'<a href="/"><img src="{logo}" width="142" alt="CNShopper"></a>',1)
home = home[:home.index('<nav>')+5]+nav+home[home.index('</nav>'):]
home = home.replace('nav{display:none}', 'header nav{order:3;width:100%;gap:12px;padding-bottom:4px}')
home = home.replace('</style>', '''
header nav a{font-size:.9rem}.reading{max-width:760px;margin:22px auto}.reading h1{font-size:clamp(32px,6vw,54px);margin-bottom:18px}.reading p{margin:12px 0}.reading a,.tiles a{color:#4332bc}.reading details,.tiles a{background:white;border:1px solid #e1e4ef;border-radius:9px;padding:9px 12px;margin:5px 0}.reading summary{cursor:pointer}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tiles a{display:block}.reading .grid{grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:620px){.tiles{grid-template-columns:1fr}}
</style>''')
faq = rows('content.txt')
articles = rows('articles.txt')
def cards(items):
    return '<div class="tiles">'+''.join(f'<a href="{e(url)}">{e(title)}</a>' for title,url in items)+'</div>'
def page(path,title,body):
    prefix=home.split('<main>',1)[0].replace('<title>CNShopper Spreadsheet</title>',f'<title>{e(title)} | CNShopper Spreadsheet</title>')
    footer=home.split('<footer>',1)[1]
    target=root/path/'index.html'
    target.parent.mkdir(exist_ok=True,parents=True)
    target.write_text(prefix+'<main><div class="reading"><h1>'+e(title)+'</h1>'+body+'</div></main><footer>'+footer)
official='<a href="https://blog.cnshopper.com/how-to-order/">CNShopper ordering guide</a>'
comp='<a href="https://cnshopperwithqc.com/">CNShopper with QC</a> · <a href="https://cnshopperspreadsheet.com/guide/">CNShopper Spreadsheet guide</a>'
page('faq','Frequently asked questions', ''.join(f'<details id="q{i}"><summary>{e(q)}</summary><p>{e(a)}</p></details>' for i,(q,a) in enumerate(faq,1))+f'<p>{official}</p>')
page('guides','CNShopper guides',cards([(title,f'/guides/{slug}/') for slug,title,_,_ in reversed(articles)])+f'<p>Topic research · {comp}</p>')
for slug,title,keyword,body in articles:
    refs=official
    if slug=='diy-order':
        refs+='<br><a href="https://m.cnshopper.com/order_placement">Official DIY Order form</a>'
    if slug=='weidian-links':
        refs+='<br><a href="https://cnshopperwithqc.com/link-converter">CNShopper link converter reference</a>'
    page('guides/'+slug,title,''.join(f'<p>{e(p)}</p>' for p in body.split('||'))+f'<p>{refs}</p><p><a href="/guides/">All guides</a></p>')
page('categories','Categories',home.split('<div class="categories">',1)[1].split('</div>',1)[0].join(['<div class="categories">','</div>']))
page('catalog','Latest products', '<div class="grid">'+home.split('<div class="grid">',1)[1].split('</section>',1)[0]+'<p><a href="https://www.cnfanssp.com/AllProducts/">View all products on CNFansSP</a></p>')
home=home.replace('</main>','<section><h2><a href="/faq/">FAQ</a></h2>'+cards([(q,f'/faq/#q{i}') for i,q in reversed(list(enumerate([row[0] for row in faq],1))[-3:])])+'<h2><a href="/guides/">Guides</a></h2>'+cards([(title,f'/guides/{slug}/') for slug,title,_,_ in reversed(articles[-3:])])+'</section></main>')
(root/'index.html').write_text(home)
assert len(list(root.rglob('index.html')))==15
