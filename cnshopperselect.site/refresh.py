import html
import json
import re
from pathlib import Path
from subprocess import check_output

origin = 'https://www.cnfanssp.com'
page = check_output(["curl", "-fsSL", "--max-time", "25", origin + "/AllProducts/"], text=True)
pattern = r'<a href="(/AllProducts/\d+\.html)" class="product-image">\s*<img[^>]*data-src="(/uploads/[^"]+)"[^>]*>\s*</a>\s*<div class="product-info">\s*<h3 class="product-name">(.*?)</h3>\s*<div class="product-meta">\s*<div class="product-price">(.*?)</div>'
products = [{'url':origin+path,'image':origin+image,'name':html.unescape(name), 'price':price.strip()} for path,image,name,price in re.findall(pattern,page,re.S)]
assert any(p['url'].endswith('/6667.html') for p in products)
Path('dist/catalog.json').write_text(json.dumps(products[:16],ensure_ascii=False))
