from html import escape
from pathlib import Path
import re
import json

root = Path('dist')
base = (root / 'index.html').read_text()
locales = [line.split('|') for line in Path('locales.txt').read_text().splitlines()]
options = ''.join(f'<option value="{code}">{name}</option>' for code,name,*_ in locales)
extra = {}
for code,name,catalog,category,signup,description,search,buy,all_products,source,placeholder,faq_label,guides_label in locales:
    extra[code] = [catalog,category,signup,f'CNShopper · {catalog}',description,search,buy,all_products,f'{source} · CNFansSP',placeholder] + [None]*10 + [faq_label,guides_label]
base = base.replace('</select>', options+'</select>', 1).replace('const select=', 'Object.assign(words,'+json.dumps(extra,ensure_ascii=False)+');\nconst select=', 1)
faq = [line.split('|') for line in Path('faq.txt').read_text().splitlines()]
guides = []
for block in Path('guides.txt').read_text().strip().split('\n###\n'):
    header, *paragraphs = block.splitlines()
    guides.append((*header.split('|'), paragraphs))

def link(url, label):
    return f'<a href="{escape(url)}">{escape(label)}</a>'

def page(path, title, content):
    destination = root / path / 'index.html'
    destination.parent.mkdir(parents=True, exist_ok=True)
    html = re.sub(r'<main>.*?</main>', lambda _: f'<main class="reading">{content}</main>', base, flags=re.S)
    destination.write_text(html.replace('<title>CNShopper Catalog</title>', f'<title>{escape(title)} | CNShopper</title>'))

questions = ''.join(f'<details id="q{i}"><summary>{escape(q)}</summary><p>{escape(a)}</p></details>' for i, (q, a) in enumerate(faq, 1))
page('faq', 'FAQ', '<h1 data-i="20">FAQ</h1>' + questions + '<p>' + link('https://cnshopper.com/blog/faq-cnshopper-help', 'CNShopper official FAQ') + '</p>')
guide_links = ''.join(f'<li>{link("/guides/"+slug+"/", title)}</li>' for slug,title,_,_ in guides)
page('guides', 'Guides', '<h1 data-i="21">Guides</h1><ol class="guide-list">' + guide_links + '</ol>')
for slug,title,source,paragraphs in guides:
    body = ''.join(f'<p>{escape(item)}</p>' for item in paragraphs)
    page('guides/'+slug, title, f'<p><a href="/guides/" data-i="21">Guides</a></p><h1>{escape(title)}</h1>{body}<p>{link(source,"Source and further reading")}</p>')
for section,title in [('catalog','Catalog'),('categories','Categories')]:
    content = re.search(rf'<section id="{section}">.*?</section>',base,re.S).group()
    page(section,title,content)

def cards(label,index,items):
    return f'<section class="latest"><h2 data-i="{index}">{label}</h2><div class="latest-grid">'+''.join(link(url,title) for url,title in items)+'</div></section>'
faq_cards = cards('FAQ',20,[(f'/faq/#q{i}', q) for i,(q,_) in enumerate(faq[:3],1)])
guide_cards = cards('Guides',21,[(f'/guides/{slug}/',title) for slug,title,_,_ in guides[:3]])
(root/'index.html').write_text(base.replace('</main>', faq_cards + guide_cards + '</main>'))
