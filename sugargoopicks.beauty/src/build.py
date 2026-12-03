from concurrent.futures import ThreadPoolExecutor
from html import escape, unescape
from pathlib import Path
from re import findall, search
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen, Request

ORIGIN = 'https://www.cnfanssp.com'
CATALOG = '/AllProducts/'
LATEST = '/index.php?m=home&c=lists&a=index&sort=new&tid=1&zxljbxm=1&sort_asc=desc&ZXljbXM=1'
FEATURE = '/AllProducts/6667.html'

def fetch(path):
    with urlopen(Request(ORIGIN + path, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20) as response:
        return response.read().decode('utf-8')

def field(pattern, markup):
    match = search(pattern, markup)
    return unescape(match[1]).strip() if match else ''

def source_url(raw):
    url = urljoin(ORIGIN, raw)
    return escape(url, quote=True) if raw and urlsplit(url).netloc == 'www.cnfanssp.com' else ''

def card(name, price, href, photo, purchase=''):
    if not all((name, price, href, photo)):
        return ''
    buy = f'<a class="buy" href="{purchase}" rel="nofollow" data-t="buy">Buy on Sugargoo</a>' if purchase else ''
    return f'''<article><a class="photo" href="{href}"><img src="{photo}" alt="{escape(name)}" width="360" height="310" loading="lazy"></a>
    <div class="product"><a class="name" href="{href}">{escape(name)}</a><p class="price">¥{escape(price)}</p>
    <div class="actions"><a href="{href}" data-t="details">View details</a>{buy}</div></div></article>'''

with ThreadPoolExecutor() as pool:
    latest_future = pool.submit(fetch, LATEST)
    category_future = pool.submit(fetch, CATALOG)
    feature_future = pool.submit(fetch, FEATURE)
    latest, catalog, featured = (f.result() for f in (latest_future, category_future, feature_future))

categories = findall(r'''onclick="window.location.href='(/[^']+)'">\s*<span class="btn-text">([^<]+)''', catalog)
assert len(categories) >= 10
category_html = ''.join(f'<a href="{source_url(path)}" data-category="{escape(label)}">{escape(label)}</a>' for path, label in categories if path != CATALOG)
blocks = latest.split('class="product-card glass-card"')[1:]
product_html = []
for block in blocks:
    href = source_url(field(r'href="(/AllProducts/\d+\.html)"', block))
    if href.endswith(FEATURE):
        continue
    item = card(field(r'class="product-name">([^<]+)', block),
                field(r'class="product-price">([^<]+)', block), href,
                source_url(field(r'data-src="([^"]+)"', block)))
    if item:
        product_html.append(item)
    if len(product_html) == 5:
        break
assert len(product_html) == 5
purchase = field(r'href="(https://www\.sugargoo\.com/[^"]+7632511460[^"]*)"', featured)
assert 'productDetail?' in purchase and 'ID:7632511460' in featured
feature_html = card(field(r'class="product-title">([^<]+)', featured),
                    field(r'class="product-price">([^<]+)', featured), source_url(FEATURE),
                    source_url(field(r'data-src="([^"]+)" alt="Jersey-60"', featured)),
                    escape(purchase, quote=True))
assert feature_html
products = feature_html + ''.join(product_html)
from pages import build_pages, ORIGIN as SITE_ORIGIN
build_pages(category_html, products)
print(f'Built {len(categories)-1} CNFansSP category links and {len(product_html)+1} CNFansSP product cards.')

from shutil import copytree
from xml.etree.ElementTree import Element, SubElement, ElementTree

copytree('public', 'dist', dirs_exist_ok=True)
root = Path('dist')
sitemap = Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for page in sorted(root.rglob('index.html')):
    route = '/' + page.relative_to(root).as_posix().removesuffix('index.html')
    if route.split('/')[1] in ('zh','es','fr','de') and any(part in route.split('/') for part in ('faq', 'guides')):
        continue
    SubElement(SubElement(sitemap, 'url'), 'loc').text = SITE_ORIGIN + route
ElementTree(sitemap).write(root / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
(root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {SITE_ORIGIN}/sitemap.xml\n')
