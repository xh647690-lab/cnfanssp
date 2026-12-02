from html import escape, unescape
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import urlopen
import re
import sys

origin = 'https://www.cnfanssp.com/'
source = Path(sys.argv[1]).read_text() if len(sys.argv) > 1 else urlopen(origin, timeout=25).read().decode()
output = Path('dist')
output.mkdir(exist_ok=True)

def absolute(path):
    url = urljoin(origin, unescape(path))
    if not url.startswith(origin):
        raise ValueError(f'Unexpected catalog origin: {url}')
    return escape(url, quote=True)

categories = re.findall(r'<a href="([^"]+)" class="category-item[^"]*">\s*<div[^>]*>.*?</div>\s*<h3>([^<]+)</h3>', source, re.S)
products = re.findall(r'<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)" alt="([^"]+)".*?<div class="product-price">([^<]+)', source, re.S)
if not categories or not products:
    raise RuntimeError('CNFansSP catalog markup did not match')
category_cards = ''.join(f'<a href="{absolute(url)}">{escape(unescape(name))}</a>' for url, name in categories)
product_cards = ''.join(
    f'<a class="product" href="{absolute(url)}"><img src="{absolute(image)}" alt="{escape(unescape(name))}" loading="lazy" width="480" height="360"><div><strong>{escape(unescape(name))}</strong><span>¥{escape(price.strip())}</span></div></a>'
    for url, image, name, price in products[:8]
)
template = Path('index.html').read_text()
(output / 'index.html').write_text(template.replace('<!-- categories -->', category_cards).replace('<!-- products -->', product_cards))

import enhance
