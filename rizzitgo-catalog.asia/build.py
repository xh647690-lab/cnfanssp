from html import escape
from pathlib import Path
from urllib.parse import urljoin
from subprocess import check_output
import re

BASE = 'https://www.cnfanssp.com/'
source = check_output(['curl', '-fsSL', '--max-time', '20', BASE], text=True)
def main_url(path):
    url = urljoin(BASE, path)
    if not url.startswith(BASE):
        raise ValueError(url)
    return escape(url, quote=True)

products = []
for match in re.finditer(r'<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)" alt="([^"]+)"', source):
    path, image, name = match.groups()
    products.append((main_url(path), main_url(image), escape(name)))
assert len(products) >= 8
sample = next(product for product in products if product[0].endswith('/6667.html'))
categories = re.findall(r'<a href="([^"]+)" class="category-item[^"]*">.*?<h3>([^<]+)</h3>', source, re.S)
assert categories
def card(product):
    path, image, name = product
    return f'<a class="card" href="{path}"><img loading="lazy" src="{image}" alt="{name}"><strong>{name}</strong><span data-t="details">View on CNFansSP</span></a>'
template = Path('page.html').read_text()
page = template.replace('__SAMPLE_IMAGE__', sample[1]).replace('__SAMPLE_URL__', sample[0]).replace('__SAMPLE_NAME__', sample[2])
page = page.replace('__PRODUCTS__', ''.join(map(card, products[:16])))
page = page.replace('__CATEGORIES__', ''.join(f'<a href="{main_url(url)}">{escape(label)}</a>' for url,label in categories))
Path('dist/index.html').write_text(page)
