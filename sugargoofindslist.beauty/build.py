import html
import re
from pathlib import Path
from urllib.parse import urljoin
from subprocess import check_output

origin = 'https://www.cnfanssp.com/'
def read(path):
    return check_output(["curl", "--fail", "--silent", "--show-error", "--location", "--retry", "2", "--max-time", "25", urljoin(origin, path)], text=True)
def url(path):
    return html.escape(urljoin(origin, html.unescape(path)), quote=True)

source = read('')
categories = re.findall(r'<a href="([^"]+)" class="category-item[^"]*">.*?<h3>(.*?)</h3>', source, re.S)
products = re.findall(r'<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)" alt="([^"]+)"[^>]*>.*?class="product-price">([^<]+)', source, re.S)
assert len(categories) >= 8 and len(products) >= 12
category_html = ''.join(f'<a href="{url(href)}">{html.escape(html.unescape(name))}</a>' for href,name in categories)
cards = ''.join(f'<a class="card" href="{url(href)}"><img src="{url(image)}" alt="{html.escape(html.unescape(name))}" loading="lazy"><div><strong>{html.escape(html.unescape(name))}</strong><span>¥{html.escape(price.strip())}</span></div></a>' for href,image,name,price in products[:12])
example_path = '/AllProducts/6667.html'
detail = read(example_path)
example_image = re.search(r'<meta property="og:image" content="([^"]+)"', detail).group(1)
buy = re.search(r'href="(https://www\.sugargoo\.com/[^"]+7632511460[^"]*)"', detail).group(1)
template = Path('index.html').read_text()
for key,value in {'CATEGORIES':category_html,'CARDS':cards,'IMAGE':url(example_image),'DETAIL':url(example_path),'BUY':html.escape(html.unescape(buy))}.items():
    template = template.replace('{{'+key+'}}',value)
Path('dist').mkdir(exist_ok=True)

import json
from shutil import copytree

guides = []
for block in Path('guides.txt').read_text().strip().splitlines():
    if '|' in block:
        slug, title, reference = block.split('|')
        guides.append((slug, title, reference, []))
    else:
        guides[-1][3].append(block)
questions = [line.split('|', 1) for line in Path('faq.txt').read_text().splitlines()]
assert len(questions) >= 20 and len(guides) == 10

template = template.replace('<title>', '<link rel="icon" href="/assets/favicon.ico"><title>', 1)
template = template.replace('</style>', '''
.brand img{display:block;width:126px;height:32px;object-fit:contain}.feature-links,.guides,.faq-list{display:grid;gap:12px}.feature-links{grid-template-columns:repeat(2,minmax(0,1fr))}.guide-card,details{display:block;background:white;border:1px solid #dce4d9;border-radius:12px;padding:14px}.guide-card p,details p{margin:8px 0;color:#486052}.content{max-width:760px;margin:26px auto 40px;line-height:1.55}.content h1{line-height:1.13}.content article{background:white;border:1px solid #dce4d9;border-radius:16px;padding:20px}.pager{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}.pager a{padding:6px 12px;border:1px solid #cbd4ca;border-radius:8px}.pager [aria-current]{background:#dbf399}.source-link{text-decoration:underline}.utility .categories a{padding:12px}.directory .grid{padding-bottom:20px}summary{font-weight:650;cursor:pointer}
@media(max-width:720px){.feature-links{grid-template-columns:1fr}nav .brand{width:auto}.brand img{width:88px;height:24px}nav{font-size:14px}.content{margin-top:18px}.content article{padding:15px}}
</style>''')
header = '''<header><div class="wrap"><nav>
<a class="brand" href="{{ROOT}}" aria-label="Sugargoo Spreadsheet"><img src="/assets/sugargoo.png" alt="Sugargoo"></a>
<a data-i="categories" href="{{ROOT}}categories/">Categories</a>
<a data-i="products" href="{{ROOT}}products/">Products</a>
<a href="{{ROOT}}faq/"><span data-extra="faq">FAQ</span></a>
<a href="{{ROOT}}guides/"><span data-extra="guides">Guides</span></a>
<select aria-label="Language"><option value="en">English</option><option value="zh">简体中文</option><option value="de">Deutsch</option><option value="es">Español</option><option value="fr">Français</option></select>
</nav></div></header>'''
template = re.sub(r'<header>.*?</header>', lambda _: header, template, flags=re.S)
template = template.replace('search.placeholder=words[9];','if(search){search.placeholder=words[9];').replace("search.setAttribute('aria-label',words[9]);","search.setAttribute('aria-label',words[9]);}\nconst guideNames={en:'Guides',zh:'指南',de:'Ratgeber',es:'Guías',fr:'Guides'};\ndocument.querySelectorAll('[data-extra=guides]').forEach(node=>node.textContent=guideNames[language]);")
template = template[:template.index('const url=new URL(location.href);')] + '''
setLanguage({{LANG}});
const localePaths={{LOCALES}};
select.addEventListener('change',()=>location.assign(localePaths[select.value]));
</script>
</html>
'''
def link(path, label, attrs=''):
    return f'<a {attrs} href="{{{{ROOT}}}}{path}">{html.escape(label)}</a>'

def guide_card(guide):
    slug, title, _, _ = guide
    return link(f'guides/{slug}/', title, 'class="guide-card"')

def faq_entry(index):
    q, a = questions[index]
    return f'<details id="faq-{index+1}"><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>'

def faq_path(index):
    page = index // 6
    return ('faq/' if page == 0 else f'faq/{page+1}/') + f'#faq-{index+1}'

features = '<section class="section feature-links"><section><h2>FAQ</h2><div class="guides">' + ''.join(
    link(faq_path(i), questions[i][0], 'class="guide-card"') for i in range(len(questions)-1,len(questions)-4,-1)
) + '</div></section><section><h2 data-extra="guides">Guides</h2><div class="guides">' + ''.join(
    guide_card(guide) for guide in guides[-1:-4:-1]
) + '</div></section></section>'
home = template.replace('</main>',features+'</main>',1)

languages = ('en','zh','de','es','fr')
site_origin = 'https://sugargoofindslist.beauty'
sitemap_paths = []
def render(path, title, body=None):
    routes = {lang: ('/' if lang == 'en' else f'/{lang}/') + path for lang in languages}
    for lang, route in routes.items():
        page = home if body is None else re.sub(r'<main.*?</main>', lambda _: f'<main class="wrap">{body}</main>', template, flags=re.S)
        page = page.replace('<html lang="en">', f'<html lang="{lang}">')
        page = page.replace('<title>Sugargoo Spreadsheet</title>', f'<title>{html.escape(title)}</title>')
        page = page.replace('{{ROOT}}', '/' if lang == 'en' else f'/{lang}/')
        page = page.replace('{{LANG}}', json.dumps(lang)).replace('{{LOCALES}}', json.dumps(routes))
        translated = path in ('', 'categories/', 'products/')
        canonical = route if translated else routes['en']
        metadata = f'<link rel="canonical" href="{site_origin}{canonical}">'
        if translated:
            metadata += ''.join(f'<link rel="alternate" hreflang="{locale}" href="{site_origin}{address}">' for locale, address in routes.items())
            metadata += f'<link rel="alternate" hreflang="x-default" href="{site_origin}{routes["en"]}">'
        page = page.replace('<meta name="robots" content="noindex,follow">', metadata)
        if canonical == route:
            sitemap_paths.append(route)
        target = Path('dist') / route.lstrip('/')
        target.mkdir(parents=True, exist_ok=True)
        (target / 'index.html').write_text(page)

render('', 'Sugargoo Spreadsheet')
search_form = re.search(r'<form class="search".*?</form>', template, re.S).group(0)
render('categories/', 'Categories | Sugargoo Spreadsheet', f'<section class="content utility"><h1 data-i="categories">Categories</h1><div class="categories">{category_html}</div></section>')
render('products/', 'Products | Sugargoo Spreadsheet', f'<section class="section directory"><h1 data-i="products">Products</h1>{search_form}<p><a class="source-link" data-i="all" href="{origin}AllProducts/">View all products</a></p><div class="grid">{cards}</div></section>')
for page in range(4):
    path = 'faq/' if page == 0 else f'faq/{page+1}/'
    navigation = ''.join(link('faq/' if i == 0 else f'faq/{i+1}/', str(i+1), 'aria-current="page"' if i == page else '') for i in range(4))
    items = ''.join(faq_entry(i) for i in range(page*6, min((page+1)*6,len(questions))))
    render(path,'Sugargoo FAQ',f'<section class="content" lang="en"><h1>Sugargoo FAQ</h1><div class="faq-list">{items}</div><nav class="pager" aria-label="FAQ pages">{navigation}</nav><p>{link("guides/", "Read the Sugargoo guides")}</p></section><script>const question=document.getElementById(location.hash.slice(1));if(question instanceof HTMLDetailsElement)question.open=true;</script>')
render('guides/','Sugargoo Guides','<section class="content" lang="en"><h1>Sugargoo Guides</h1><div class="guides">' + ''.join(map(guide_card,reversed(guides))) + '</div></section>')
for slug,title,reference,paragraphs in guides:
    article = ''.join(f'<p>{html.escape(p)}</p>' for p in paragraphs)
    render(f'guides/{slug}/',title,f'<div class="content" lang="en"><p>{link("guides/", "All guides")}</p><article><h1>{html.escape(title)}</h1>{article}<p><a class="source-link" href="{html.escape(reference)}">Sugargoo official guide</a></p></article></div>')
copytree('assets','dist/assets',dirs_exist_ok=True)

entries = ''.join(f'<url><loc>{site_origin}{path}</loc></url>\n' for path in sorted(sitemap_paths))
Path('dist/sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '</urlset>\n')
Path('dist/robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {site_origin}/sitemap.xml\n')
Path('dist/404.html').write_text('<!doctype html><html lang="en"><meta charset="utf-8"><title>Page not found</title><h1>Page not found</h1><p><a href="/">Browse the Sugargoo spreadsheet</a></p></html>')
