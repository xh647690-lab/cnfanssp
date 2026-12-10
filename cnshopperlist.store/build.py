from subprocess import check_output
from urllib.parse import urljoin
from html import escape, unescape
from pathlib import Path
import re

origin = 'https://www.cnfanssp.com'
def fetch(path):
    return check_output(["curl", "-fsSL", "--max-time", "25", origin + path]).decode("utf-8")

home = fetch('/')
detail = fetch('/AllProducts/6667.html')
pattern = r'<a href="(/AllProducts/\d+\.html)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)"'
products = list(dict.fromkeys(re.findall(pattern, detail)[:4] + re.findall(pattern, home)))[:16]
categories = re.findall(r'<a href="(https://www\.cnfanssp\.com/[^"]+)" class="category-item[^"]*">.*?<h3>([^<]+)</h3>', home, re.S)
if not categories:
    categories = [(url, url.rstrip('/').split('/')[-1].replace('-', ' ').title()) for url in re.findall(r'<a href="(https://www\.cnfanssp\.com/[^"]+)" class="category-item', home)]
assert len(products) >= 4 and categories
cards = []
for path, image, name in products:
    name = escape(unescape(name))
    buy = '<a class="buy" data-i="6" href="https://cnshopper.com/goods/detail?keyword=7632511460&amp;platform=weidian">Buy on CNShopper</a>' if path.endswith('/6667.html') else ''
    cards.append(f'<article><a href="{origin}{path}"><img src="{escape(urljoin(origin,image))}" alt="{name}" loading="lazy"><h3>{name}</h3></a>{buy}</article>')
links = ''.join(f'<a href="{escape(url)}">{escape(unescape(name))}</a>' for url,name in categories)
template = Path('index.template.html').read_text()
Path('dist/index.html').write_text(template.replace('%%PRODUCTS%%',''.join(cards)).replace('%%CATEGORIES%%',links))
print(len(products), 'products and', len(categories), 'categories')
