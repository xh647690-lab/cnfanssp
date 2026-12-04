from pathlib import Path
from subprocess import check_output
from urllib.parse import urljoin
import json, re, html

origin = 'https://www.cnfanssp.com'
def page(path):
    return check_output(['curl', '-fsSL', '--retry', '2', '--max-time', '20', origin + path], text=True)

catalog = page('/AllProducts/')
cards = re.findall(r'<a href="(/AllProducts/\d+\.html)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]*>.*?<h3 class="product-name">(.*?)</h3>.*?<div class="product-price">(.*?)</div>', catalog, re.S)
categories = re.findall(r"""onclick="window.location.href='(/[\w/-]*/)'">\s*<span class="btn-text">([^<]+)""", catalog)
detail = page('/AllProducts/6667.html')
image = re.search(r'/uploads/[^"\s]+\.(?:jpg|webp|png)', detail).group()
title = re.search(r'<h1[^>]*>([^<]+)</h1>', detail).group(1).strip()
products = [[title, urljoin(origin,image), origin+'/AllProducts/6667.html', '']]
products += [[html.unescape(name.strip()),urljoin(origin,img),origin+link,price.strip()] for link,img,name,price in cards[:11]]
assert len(products) > 1 and categories and '7632511460' in detail
Path('dist/catalog.js').write_text('const catalog = '+json.dumps(dict(products=products,categories=categories),ensure_ascii=False).replace('<','\\u003c')+';\n')
