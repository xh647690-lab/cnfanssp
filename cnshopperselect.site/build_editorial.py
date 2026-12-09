import json
from html import escape as e
from pathlib import Path

dist = Path('dist')
content = json.loads(Path('editorial.json').read_text())
home_path = dist / 'index.html'
home = home_path.read_text()
header = home[home.index('<header>'):home.index('</header>') + len('</header>')]
footer = home[home.index('<footer>'):home.index('</footer>') + len('</footer>')]
sources = {
 'official': ('CNShopper official help', 'https://m.cnshopper.com/blog/faq-cnshopper-help'),
 'catalog': ('CNFansSP product listing', 'https://www.cnfanssp.com/AllProducts/6667.html'),
 'converter': ('CNShopper link format reference', 'https://cnshopperwithqc.com/link-converter'),
 'registration': ('CNShopper registration', 'https://cnshopper.com/register'),
}
site_icon = 'https://api.cnshopper.com/storage/admin/20260323-LXIFltkjsB35tcs5.png'

def refs(*keys):
    return '<ul class="references">' + ''.join(f'<li><a href="{sources[k][1]}">{sources[k][0]}</a></li>' for k in keys) + '</ul>'

def write_page(path, title, description, body, heading_key=None):
    target = dist / path / 'index.html'
    target.parent.mkdir(parents=True, exist_ok=True)
    heading_attr = f' data-t="{heading_key}"' if heading_key else ''
    target.write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{e(title)} · CNShopper Spreadsheet</title><meta name="description" content="{e(description)}">
<link rel="icon" href="{site_icon}"><link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head>
<body>{header}<main class="reading"><h1{heading_attr}>{e(title)}</h1>{body}</main>{footer}</body></html>''')

def question(index, question, answer):
    return f'<details id="q{index}"><summary>{e(question)}</summary><p>{e(answer)}</p></details>'

faq = content['faq']
guides = content['guides']
faq_rows = ''.join(question(index, q, a) for index, (q, a) in enumerate(faq, 1))
write_page('faq', 'Frequently asked questions', 'Answers about catalog search, CNShopper registration, QC, shipping and returns.',
           f'<div class="qa" lang="en">{faq_rows}</div>' + refs('official', 'catalog', 'registration'), 'faqTitle')

guide_tiles = []
for slug, title, description, identify, inspect, next_action in guides:
    url = f'/guides/{slug}/'
    guide_tiles.append(f'<a class="editorial-card" href="{url}"><strong>{e(title)}</strong><span>{e(description)}</span></a>')
    related = ['official']
    if slug in ('cnshopper-spreadsheet', 'weidian-to-cnshopper', 'taobao-1688-links'):
        related += ['catalog', 'converter']
    if slug == 'cnshopper-registration':
        related += ['registration']
    paragraphs = ''.join(f'<p>{e(part)}</p>' for part in (identify, inspect, next_action))
    write_page('guides/' + slug, title, description,
               f'<article lang="en"><p class="standfirst">{e(description)}</p>{paragraphs}{refs(*related)}</article><a href="/guides/" data-t="guidesTitle">Shopping guides</a>')

write_page('guides', 'Shopping guides', 'Ten guides covering marketplace links, warehouse inspection and parcel shipping.',
           '<div class="editorial-grid guide-index" lang="en">' + ''.join(guide_tiles) + '</div>', 'guidesTitle')
write_page('categories', 'Categories', 'Open a product category on CNFansSP.', '<div class="chips" id="chips"></div>', 'categories')
catalog = home[home.index('<section id="catalog">'):home.index('</section>', home.index('<section id="catalog">')) + len('</section>')]
write_page('catalog', 'Catalog', 'Browse CNFansSP listings and open their original details.', catalog.replace('<h2 data-t="catalog">Catalog</h2>', ''), 'catalog')

latest_faq = ''.join(f'<a class="editorial-card" href="/faq/#q{i}"><strong>{e(faq[i-1][0])}</strong></a>' for i in range(len(faq), len(faq)-3, -1))
latest = ''
for key, label, url, cards in (
    ('faqTitle','Frequently asked questions','/faq/',latest_faq),
    ('guidesTitle','Shopping guides','/guides/',''.join(guide_tiles[:3])),
):
    latest += f'<section class="latest"><h2><a href="{url}" data-t="{key}">{label}</a></h2><div class="editorial-grid" lang="en">{cards}</div></section>'
home = home.split('<section class="latest">',1)[0] + '</main>' + footer + '</body></html>' if '<section class="latest">' in home else home
home_path.write_text(home.replace('</main>', latest + '</main>', 1))
