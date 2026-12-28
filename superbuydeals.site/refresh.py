import re,json,subprocess,html,concurrent.futures
from urllib.parse import urljoin
from pathlib import Path
base='https://cnfanssp.com'
cats=['/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/Jersey/','/electronics/','/other-stuff/']
def get(path):
 try:
  s=subprocess.check_output(['curl','-fLsS','--max-time','18',base+path],text=True)
  arr=[]
  for b in re.split(r'<div class="product-card glass-card"',s)[1:]:
   link=re.search(r'href="(/AllProducts/\d+\.html)"',b)
   im=re.search(r'data-src="([^"]+)"\s+alt="([^"]*)"',b)
   price=re.search(r'class="product-price">([^<]+)',b)
   if link and im and price:
    arr.append(dict(url=urljoin(base,link[1]),image=urljoin(base,html.unescape(im[1])),name=html.unescape(im[2]),price=html.unescape(price[1].strip()),category=path))
  return arr[:4]
 except Exception: return []
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as p: results=list(p.map(get,cats))
items=[a for group in results for a in group]
assert len(items)>=12, len(items)
Path('public/products.js').write_text('window.PRODUCTS='+json.dumps(items,ensure_ascii=False)+';')
print(len(items),'source records', [len(g) for g in results])
