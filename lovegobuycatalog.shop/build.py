from html import escape
from pathlib import Path
from subprocess import check_output
from urllib.parse import urljoin
import re
from shutil import copyfile
from editorial import FAQ, GUIDES

origin = 'https://www.cnfanssp.com'
source = check_output(["curl", "-fsSL", "--max-time", "20", origin + "/"]).decode()
section = source.split('id="categories"', 1)[1].split('</section>', 1)[0]
categories = re.findall(r'<a href="([^"]+)" class="category-item[^"]*">.*?<h3>(.*?)</h3>', section, re.S)
products = re.findall(r'<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)" alt="([^"]+)"', source)
if not categories or not products:
    raise RuntimeError('CNFansSP catalog markup did not match')
def link(url):
    return escape(urljoin(origin, url), quote=True)

tiles = ''.join(f'<a href="{link(url)}">{escape(name)}</a>' for url, name in categories)
cards = ''.join(f'<article><a href="{link(url)}"><img src="{link(img)}" alt="{escape(name)}" loading="lazy"><strong>{escape(name)}</strong></a>' +
    ('<a class="buy" data-t="buy" href="https://www.lovegobuy.com/product?id=7632511460&amp;shop_type=weidian">Buy on LoveGoBuy</a>' if url.endswith('/6667.html') else '') +
    '</article>' for url, img, name in products[:8])
page = Path('index.template.html').read_text()
Path('dist').mkdir(exist_ok=True)
print(f'Fetched {len(categories)} categories and {len(products)} product links from CNFansSP')

for asset in Path("brand").glob("*.png"):
    copyfile(asset, Path("dist") / asset.name)

site = "https://lovegobuycatalog.shop"
urls = []

def write_page(route, body, title):
    output = Path('dist') / route / 'index.html'
    output.parent.mkdir(parents=True, exist_ok=True)
    canonical = site + '/' + (route + '/' if route else '')
    urls.append(canonical)
    template = page.replace('<meta name="robots" content="noindex">', f'<link rel="canonical" href="{canonical}">')
    output.write_text(template.replace('%%BODY%%', body).replace('%%TITLE%%', escape(title)))

def article_cards(items):
    return ''.join(
        f'<article class="preview-card"><a href="/articles/{slug}/"><strong>{escape(title)}</strong></a><p>{escape(summary)}</p></article>'
        for slug, title, summary, _, _ in items
    )

def faq_cards(items):
    return ''.join(
        f'<article class="preview-card"><a href="/faq/#question-{i}"><strong>{escape(q)}</strong></a></article>'
        for i, (q, _, _) in enumerate(items, 1)
    )

home = Path('home.html').read_text().replace('%%PRODUCTS%%', cards)
home += '<section><div class="row"><h2 data-t="faq">FAQ</h2><a href="/faq/" data-t="seeAll">See all</a></div><div class="editorial">' + faq_cards(FAQ[:3]) + '</div></section>'
home += '<section><div class="row"><h2 data-t="articles">Articles</h2><a href="/articles/" data-t="seeAll">See all</a></div><div class="editorial">' + article_cards(GUIDES[:3]) + '</div></section>'
write_page('', home, 'LoveGoBuy Spreadsheet')
write_page('categories', '<h1 data-t="categories">Categories</h1><div class="tiles">' + tiles + '</div>', 'Categories | LoveGoBuy Spreadsheet')
write_page('products', '<div class="row"><h1 data-t="products">Latest products</h1><a href="' + origin + '/AllProducts/" data-t="all">View catalog</a></div><div class="grid">' + cards + '</div>', 'Products | LoveGoBuy Spreadsheet')

def sections(items, heading):
    return '<nav class="tabs" aria-label="' + heading + '">' + ''.join(
        f'<button type="button" aria-pressed="{str(i == 0).lower()}" aria-controls="group-{i}">{escape(label)}</button>'
        for i, (label, _) in enumerate(items)
    ) + '</nav>' + ''.join(
        f'<section id="group-{i}" class="tab-panel"{"" if i == 0 else " hidden"}><h2>{escape(label)}</h2>{content}</section>'
        for i, (label, content) in enumerate(items)
    )

def faq_list(start, stop):
    return ''.join(
        f'<details id="question-{i+1}"><summary>{escape(FAQ[i][0])}</summary><p>{escape(FAQ[i][1])} <a href="{link(FAQ[i][2])}">Source</a></p></details>'
        for i in range(start, stop)
    )

write_page('faq', '<h1 data-t="faq">FAQ</h1><p data-t="english">Editorial content is in English.</p>' + sections([
    ('Catalog', faq_list(0, 4)), ('Ordering', faq_list(4, 11)),
    ('Shipping', faq_list(11, 14) + faq_list(18, 19) + faq_list(20, 22)),
    ('Warehouse QC', faq_list(14, 18) + faq_list(19, 20)),
], 'FAQ topics'), 'LoveGoBuy Spreadsheet FAQ')
write_page('articles', '<h1 data-t="articles">Articles</h1><p data-t="english">Editorial content is in English.</p>' + sections([
    ('Shopping', '<div class="editorial">' + article_cards(GUIDES[:3] + GUIDES[7:8]) + '</div>'),
    ('Warehouse', '<div class="editorial">' + article_cards(GUIDES[3:4] + GUIDES[6:7] + GUIDES[8:9]) + '</div>'),
    ('Shipping', '<div class="editorial">' + article_cards(GUIDES[4:6] + GUIDES[9:]) + '</div>'),
], 'Article topics'), 'LoveGoBuy Buying and Shipping Articles')
for slug, title, summary, parts, sources in GUIDES:
    body = f'<article class="reading"><a href="/articles/" data-t="articles">Articles</a><h1>{escape(title)}</h1><p class="intro">{escape(summary)}</p>'
    body += ''.join(f'<h2>{escape(h)}</h2><p>{escape(p)}</p>' for h, p in parts)
    body += '<h2 data-t="sources">Sources</h2><ul>' + ''.join(f'<li><a href="{link(url)}">{escape(label)}</a></li>' for label, url in sources) + '</ul></article>'
    write_page('articles/' + slug, body, title)

Path("dist/robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {site}/sitemap.xml\n")
entries = ''.join(f'  <url><loc>{escape(url)}</loc></url>\n' for url in sorted(urls))
Path("dist/sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '</urlset>\n')
