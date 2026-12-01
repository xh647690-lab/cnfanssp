from html import escape, unescape
from pathlib import Path
from shutil import copyfile
import re
import sys
from urllib.parse import urljoin
from urllib.request import urlopen

base = 'https://www.cnfanssp.com'
source = Path(sys.argv[1]).read_text() if len(sys.argv) > 1 else urlopen(base + '/AllProducts/', timeout=20).read().decode()

def link(path):
    return escape(urljoin(base, path), quote=True)

categories = re.findall(r"filter-btn[^>]+href='([^']+)'[^>]*>\s*<span[^>]*>([^<]+)", source)
products = []
for card in source.split('class="product-card glass-card"')[1:]:
    data = re.search(r'<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)"', card)
    if data:
        products.append(data.groups())
if not categories or len(products) < 8:
    raise SystemExit('CNFansSP catalog markup changed')

def product(path, image, title):
    title = escape(unescape(title.strip()))
    return f'<a class="card" href="{link(path)}"><img src="{link(image)}" alt="{title}" loading="lazy"><strong>{title}</strong></a>'

page = Path('template.html').read_text()
page = page.replace('{{categories}}', ''.join(f'<a href="{link(path)}">{escape(name)}</a>' for path, name in categories))
page = page.replace('{{products}}', ''.join(product(*p) for p in products[:12]))
Path('dist').mkdir(exist_ok=True)
for asset in Path('assets').iterdir():
    copyfile(asset, Path('dist') / asset.name)

sources = {
    'catalog': ('CNFansSP · Jersey-60', base + '/AllProducts/6667.html'),
    'purchase': ('LoveGoBuy · How to Purchase', 'https://www.lovegobuy.com/article/index?article_id=10003'),
    'shipping': ('LoveGoBuy · Shipping Estimator', 'https://m.lovegobuy.com/shipping/estimation/index'),
}

def read_articles():
    articles = []
    for line in Path('guides.txt').read_text().splitlines():
        if '|' in line:
            slug, title, source_key = line.split('|')
            articles.append((slug, title, source_key, []))
        else:
            articles[-1][3].append(line)
    return articles

articles = read_articles()
questions = [line.split('|', 1) for line in Path('faq.txt').read_text().splitlines()]
assert len(articles) == 10 and len(questions) >= 20
page = page.replace('href="#catalog"', 'href="/products/" data-local').replace('href="#categories"', 'href="/categories/" data-local')
page = page.replace('<select id="language"', '<a href="/faq/" data-local>FAQ</a><a href="/guides/" data-local data-i="guides">Guides</a><select id="language"')
page = page.replace("const search = document.querySelector('input[type=search]');", """const search = document.querySelector('input[type=search]');
 document.querySelector('[data-i=guides]').textContent = {en:'Guides',de:'Ratgeber',es:'Guías',fr:'Guides',zh:'购物指南'}[lang];
 for (const anchor of document.querySelectorAll('[data-local], .brand')) {
   const target = new URL(anchor.href);
   if (lang === 'en') target.searchParams.delete('lang');
   else target.searchParams.set('lang', lang);
   anchor.href = target.href;
 }
 if (!search) return;""")
page = page.replace('</style>', '''
.editorial{margin:32px 0;max-width:820px}.editorial h1{font-size:clamp(2rem,5vw,3rem);line-height:1.12;letter-spacing:-.04em}.editorial a{text-decoration:underline;text-underline-offset:3px}.editorial details{padding:10px 0;border-bottom:1px solid var(--line)}.editorial summary{cursor:pointer}.editorial details p{margin:8px 0}.topics{display:grid;grid-template-columns:1fr 1fr;gap:18px}.topics ul,.guide-index{list-style:none;padding:0;margin:0}.topics li,.guide-index li{padding:10px 0;border-bottom:1px solid var(--line)}.topics>section{margin:0;padding:14px 20px 20px;background:white;border:1px solid var(--line);border-radius:14px}.topics h2{margin:0 0 5px}.brand img{max-width:118px;height:28px;object-fit:contain;vertical-align:middle;margin-right:7px}@media(max-width:650px){.topics{gap:8px}.topics>section{padding:10px}.topics h2{font-size:1.1rem}.topics li{font-size:.86rem}.editorial{margin:24px 0}}
</style>''')

def publish(path, title, body):
    directory = Path('dist') / path
    directory.mkdir(parents=True, exist_ok=True)
    document = re.sub(r'<main>.*?</main>', lambda _: '<main>' + body + '</main>', page, flags=re.S)
    document = re.sub(r'<title>.*?</title>', lambda _: f'<title>{escape(title)}</title>', document)
    (directory / 'index.html').write_text(document)

def list_entries(entries):
    return ''.join(f'<li><a href="{href}" data-local>{escape(title)}</a></li>' for href, title in entries)

def content(title, body):
    return f'<div class="editorial"><h1>{escape(title)}</h1>{body}</div>'

faq_entries = [(f'/faq/#answer-{i}', q) for i, (q, _) in enumerate(questions, 1)]
guide_entries = [(f'/guides/{slug}/', title) for slug, title, _, _ in articles]
faq_content = ''.join(f'<details id="answer-{i}"><summary>{escape(q)}</summary><p>{escape(a)}</p></details>' for i, (q, a) in enumerate(questions, 1))
faq_content += '<p><a href="/guides/" data-local>Read the shopping guides</a></p><script>function openAnswer(){const item=document.getElementById(location.hash.slice(1));if(item){item.open=true;item.scrollIntoView()}}addEventListener("hashchange",openAnswer);openAnswer();</script>'
publish('faq', 'LoveGoBuy FAQ', content('LoveGoBuy FAQ', faq_content))
publish('guides', 'LoveGoBuy Shopping Guides', content('LoveGoBuy Shopping Guides', '<ul class="guide-index">' + list_entries(guide_entries) + '</ul>'))
for slug, title, source_key, paragraphs in articles:
    label, url = sources[source_key]
    description = escape(paragraphs[0], quote=True)
    paragraph_html = ''.join(f'<p>{escape(p)}</p>' for p in paragraphs)
    publish('guides/' + slug, title, content(title, f'{paragraph_html}<p><a href="{url}">{label}</a></p><p><a href="/guides/" data-local>All guides</a></p>'))
    file = Path('dist/guides') / slug / 'index.html'
    file.write_text(file.read_text().replace('</head>', f'<meta name="description" content="{description}"></head>'))

for slug in ('catalog', 'categories'):
    section = re.search(fr'<section id="{slug}">.*?</section>', page, flags=re.S).group()
    publish('products' if slug == 'catalog' else slug, ('Products' if slug == 'catalog' else 'Categories') + ' | LoveGoBuy Spreadsheet', section)

featured = '<div class="topics"><section><h2>FAQ</h2><ul>' + list_entries(faq_entries[:3]) + '</ul></section><section><h2>Shopping guides</h2><ul>' + list_entries(guide_entries[:3]) + '</ul></section></div>'
Path('dist/index.html').write_text(page.replace('</main>', featured + '</main>'))

# Generate production crawler files from the actual static routes.
origin = 'https://lovegobuyqc.food'
pages = sorted(Path('dist').rglob('index.html'))
urls = []
for file in pages:
    route = file.parent.relative_to('dist').as_posix()
    canonical = origin + ('/' if route == '.' else '/' + route + '/')
    urls.append(canonical)
    html = file.read_text().replace(
        '<meta name="robots" content="noindex">',
        f'<link rel="canonical" href="{canonical}">',
    ).replace('Independent catalog preview', 'Independent catalog')
    file.write_text(html)
Path('dist/sitemap.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'  <url><loc>{url}</loc></url>\n' for url in urls)
    + '</urlset>\n'
)
Path('dist/robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {origin}/sitemap.xml\n')
