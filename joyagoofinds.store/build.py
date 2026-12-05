from editorial import FAQ, GUIDES, OFFICIAL, SAMPLE
from html import escape, unescape
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import json
import re
import shutil
import subprocess

ORIGIN = 'https://www.cnfanssp.com'
def get(path):
    return subprocess.check_output(['curl', '-fsSL', '--retry', '2', '--max-time', '15', ORIGIN + path], text=True)
def match(pattern, source):
    return unescape(re.search(pattern, source, re.S).group(1).strip())
def image(source):
    return escape(urljoin(ORIGIN, match(r'data-src="([^"]+)"', source)), quote=True)

catalog = get('/AllProducts/')
detail = get('/AllProducts/6667.html')
title = escape(match(r'<h1 class="product-title">(.*?)</h1>', detail))
item_id = escape(match(r'Product ID:(\d+)', detail))
purchase = escape(match(r'href="(https://joyagoo\.com/product[^"]+)"', detail), quote=True)
hero_image = image(match(r'(<img[^>]+alt="Jersey-60"[^>]*>)', detail))
hero = f'<img src="{hero_image}" alt="{title}" width="680" height="480">'
cards = []
for part in catalog.split('class="product-card glass-card"')[1:9]:
    href = escape(urljoin(ORIGIN, match(r'href="([^"]+)"', part)), quote=True)
    name = escape(match(r'<h3 class="product-name">(.*?)</h3>', part))
    cards.append(f'<a class="tile" href="{href}"><img src="{image(part)}" alt="" width="350" height="260" loading="lazy"><h3>{name}</h3><span data-t="detail">View details</span></a>')
category_patterns = re.findall(r"location.href='(/[^']+/)'\">\s*<span class=\"btn-text\">([^<]+)</span>", catalog)
categories = ''.join(f'<a href="{ORIGIN}{escape(path)}">{escape(label)}</a>' for path, label in category_patterns if path != '/AllProducts/')
markup = Path('src/index.html').read_text()
for key, value in {'HERO':hero,'TITLE':title,'ID':item_id,'BUY':purchase,'CARDS':''.join(cards),'CATEGORIES':categories}.items():
    markup = markup.replace('%%'+key+'%%', value)
Path('dist').mkdir(exist_ok=True)
for asset in ('style.css', 'lang.js', 'robots.txt'):
    shutil.copyfile('src/'+asset, 'dist/'+asset)

def write_page(route, body, page_title, description):
    template = Path('src/index.html').read_text()
    start, end = template.index('<main '), template.index('</main>') + len('</main>')
    page = template[:start] + '<main class="wrap subpage">' + body + '</main>' + template[end:]
    page = page.replace('<title>JoyaGoo Spreadsheet</title>', f'<title>{escape(page_title)} | JoyaGoo</title>\n<meta name="description" content="{escape(description, quote=True)}">')
    if route.startswith(('faq/', 'guides/')):
        section = 'faq' if route.startswith('faq/') else 'guides'
    else:
        section = route.strip('/')
    page = page.replace(f'href="/{section}/" data-local', f'href="/{section}/" data-local aria-current="page"')
    directory = Path('dist') / route
    directory.mkdir(parents=True, exist_ok=True)
    (directory / 'index.html').write_text(page)

def heading(key, label):
    return f'<h1 data-t="{key}">{label}</h1>'

def source_links(sources):
    links = ''.join(f'<a href="{escape(link, quote=True)}">{escape(urlsplit(link).hostname.removeprefix("www."))}</a>' for _, link in sources)
    return f'<h2 data-t="sources">Sources</h2><div class="sources" lang="en">{links}</div>'

def faq_route(number):
    return '/faq/' if number == 1 else f'/faq/{number}/'

for offset in range(0, len(FAQ), 6):
    number = offset // 6 + 1
    pagination = ''.join(f'<a href="{faq_route(index)}" data-local{" aria-current=page" if index == number else ""}>{index}</a>' for index in range(1, (len(FAQ) + 5) // 6 + 1))
    questions = ''.join(f'<details id="q{index}"><summary>{escape(question)}</summary><p>{escape(answer)}</p></details>' for index, (question, answer) in enumerate(FAQ[offset:offset + 6], offset + 1))
    body = heading('faq', 'FAQ') + f'<div class="questions" lang="en">{questions}</div><nav class="pagination" aria-label="FAQ">{pagination}</nav>'
    body += source_links([('JoyaGoo shopping guidance', OFFICIAL), ('CNFansSP sample', SAMPLE)])
    write_page(faq_route(number).strip('/'), body, 'JoyaGoo FAQ', 'Questions about JoyaGoo ordering, warehouse quality checks and shipping.')

guide_links = []
for slug, name, summary, sections, sources in GUIDES:
    guide_links.append(f'<a href="/guides/{slug}/" data-local lang="en">{escape(name)}</a>')
    body = '<a href="/guides/" class="all" data-local data-t="guides">Guides</a>'
    body += f'<article lang="en"><h1>{escape(name)}</h1><p>{escape(summary)}</p>'
    body += ''.join(f'<h2>{escape(label)}</h2><p>{escape(paragraph)}</p>' for label, paragraph in sections) + '</article>'
    write_page(f'guides/{slug}', body + source_links(sources), name, summary)

write_page('guides', heading('guides','Guides') + '<div class="guide-index">' + ''.join(guide_links) + '</div>', 'Buying guides', 'Ten JoyaGoo guides about product links, QC photos, warehouse orders and parcel shipping.')
write_page('categories', heading('categories','Categories') + f'<div class="categories">{categories}</div>', 'Product categories', 'Browse the CNFansSP product categories.')
write_page('products', heading('products','Products') + f'<p><a class="all" href="{ORIGIN}/AllProducts/" data-t="all">Browse all products</a></p><div class="grid">{''.join(cards)}</div>', 'Products', 'Browse products from the CNFansSP catalog.')
faq_links = ''.join(f'<a href="/faq/#q{index}" data-local lang="en">{escape(question)}</a>' for index,(question, _) in enumerate(FAQ[:3], 1))
editorial = ''
for key, label, route, links in [('faq','FAQ','/faq/',faq_links),('guides','Guides','/guides/',''.join(guide_links[:3]))]:
    editorial += f'<section><div class="section-title"><h2 data-t="{key}">{label}</h2><a class="all" href="{route}" data-local data-t="viewAll">View all</a></div><div class="deck">{links}</div></section>'
Path('dist/index.html').write_text(markup.replace('%%EDITORIAL%%', editorial))
for asset in ('logo.svg', 'favicon.png', 'locales.js'):
    shutil.copyfile('src/'+asset, 'dist/'+asset)

source_content = Path('src/content')
locales = 'zh de es fr it pl pt ro sv nl da fi el cs hu bg sk hr sl lt lv et ga mt'.split()
required = {value for pair in FAQ for value in pair}
required.update(value for guide in GUIDES for value in
                (*guide[1:3], *(value for pair in guide[3] for value in pair)))
for locale in locales:
    source_file = source_content / f'{locale}.json'
    translations = json.loads(source_file.read_text())
    missing = required.difference(translations)
    if missing or any(not translations[key].strip() for key in required):
        raise ValueError(f'Incomplete editorial translations for {locale}: {missing}')
    target = Path('dist/content') / source_file.name
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source_file, target)

# Keep canonical links and the sitemap aligned when regenerating the catalog.
import production
