from html import escape
from pathlib import Path
from subprocess import check_output
from urllib.parse import urljoin
import re

origin = 'https://www.cnfanssp.com/'
source = check_output(["curl", "-fsSL", "--max-time", "25", origin]).decode()
products = re.findall(r'class="product-image">\s*<img[^>]*data-src="([^"]+)" alt="([^"]+)".*?href="(/AllProducts/\d+\.html)" class="product-title".*?class="product-price">([\d.]+)', source, re.S)
categories = re.findall(r'<a href="([^"]+)" class="category-item glass-card">.*?<h3>(.*?)</h3>', source, re.S)
assert len(products) >= 8 and len(categories) >= 8
def e(value):
    return escape(value, quote=True)
cards = []
for image, title, detail, price in products[:12]:
    buy = '<a class="buy" href="https://cnshopper.com/goods/detail?keyword=7632511460&amp;platform=weidian" data-t="buy">Buy via CNShopper</a>' if detail.endswith('/6667.html') else ''
    cards.append(f'<article><a href="{urljoin(origin,detail)}"><img loading="lazy" src="{e(urljoin(origin,image))}" alt="{e(title)}"><div class="info"><strong>{e(title)}</strong><span>¥{e(price)}</span></div></a>{buy}</article>')
links = ''.join(f'<a href="{e(urljoin(origin,url))}" data-cat="{i}">{e(label)}</a>' for i,(url,label) in enumerate(categories))
template = Path('index.html').read_text()
Path('dist/index.html').write_text(template.replace('<!-- categories -->', links).replace('<!-- products -->', ''.join(cards)))
print(f'{len(cards)} products, {len(categories)} categories')
