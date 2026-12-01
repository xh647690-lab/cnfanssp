from html import escape
from pathlib import Path
import re, json
from urllib.parse import urljoin
from subprocess import check_output

origin = 'https://www.cnfanssp.com/'
source = check_output(["curl", "-fsSL", "--max-time", "20", origin], text=True)
entries = next(data['itemListElement'] for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', source, re.S) if (data := json.loads(block)).get('@type') == 'ItemList')
categories = re.findall(r'<a href="([^"]+)" class="category-item[^"]*">.*?<h3>(.*?)</h3>', source, re.S)
assert len(entries) > 0 and categories
def link(value):
    return escape(urljoin(origin, value), quote=True)

category_html = ''.join(f'<a href="{link(url)}">{escape(name)}</a>' for url, name in categories)
cards = []
for entry in entries[:8]:
    item = entry['item']
    title = escape(item['name'])
    url = link(item['url'])
    image = link(item['image'])
    purchase = ''
    if item['url'].endswith('/6667.html'):
        purchase = '<a class="buy" data-key="buy" href="https://www.lovegobuy.com/product?id=7632511460&amp;shop_type=weidian">Buy on LoveGoBuy</a>'
    cards.append(f'<article><a href="{url}"><img src="{image}" alt="{title}" loading="lazy" referrerpolicy="no-referrer"><h3>{title}</h3></a>{purchase}</article>')
template = Path('template.html').read_text()
Path('dist').mkdir(exist_ok=True)


faq = [line.split('|', 1) for line in Path('faq.txt').read_text().splitlines()]
guides = []
for block in re.split(r'\n(?=[a-z-]+\|)', Path('guides.txt').read_text().strip()):
    heading, *paragraphs = block.splitlines()
    slug, title, credit, source_url = heading.split('|')
    guides.append((slug, title, credit, source_url, paragraphs))

def nav_link(path, title, key=None):
    label = f' data-key="{key}"' if key else ''
    return f'<a data-local href="{path}"{label}>{escape(title)}</a>'

def listing(items):
    return '<div class="editorial-list">' + ''.join(f'<div>{item}</div>' for item in items) + '</div>'

def question(item, index):
    title, answer = item
    return f'<details name="faq" id="q-{index}"><summary>{escape(title)}</summary><p>{escape(answer)}</p></details>'

def guide_link(guide):
    return nav_link('/guides/' + guide[0] + '/', guide[1])

def pager(paths):
    return '<nav class="pager" aria-label="Pages">' + ''.join(nav_link(path, str(i)) for i, path in enumerate(paths, 1)) + '</nav>'

def write_page(path, title, content):
    output = Path('dist') / path.strip('/') / 'index.html'
    output.parent.mkdir(parents=True, exist_ok=True)
    page = re.sub(r'<main class="wrap">.*?</main>', lambda _: f'<main class="wrap">{content}</main>', template, count=1, flags=re.S)
    output.write_text(page.replace('<title>LoveGoBuy Spreadsheet</title>', f'<title>{escape(title)} | LoveGoBuy Spreadsheet</title>'))

home = template.replace('<!-- categories -->', category_html).replace('<!-- products -->', ''.join(cards))
editorial = f"""<section class="section editorial">
<div><h2 data-key="faq">FAQ</h2>{listing(nav_link(f'/faq/4/#q-{i}', faq[i][0]) for i in range(len(faq)-1, len(faq)-4, -1))}
<p>{nav_link('/faq/', 'All questions', 'allFaq')}</p></div>
<div><h2 data-key="guides">Buying guides</h2>{listing(guide_link(g) for g in guides[:3])}
<p>{nav_link('/guides/', 'All guides', 'allGuides')}</p></div></section>"""
Path('dist/index.html').write_text(home.replace('</main>', editorial + '</main>', 1))

write_page('/categories/', 'Categories', f'<section class="content"><h1 data-key="categories">Categories</h1><div class="categories">{category_html}</div></section>')
write_page('/products/', 'Latest products', f'<section class="content"><h1 data-key="products">Latest products</h1><div class="grid">{"".join(cards)}</div><p><a data-key="all" href="{origin}AllProducts/">View all products</a></p></section>')
faq_paths = ['/faq/', '/faq/2/', '/faq/3/', '/faq/4/']
for i, path in enumerate(faq_paths):
    body = ''.join(question(item, index) for index, item in enumerate(faq[i*6:i*6+6], i*6))
    write_page(path, 'Frequently asked questions', f'<section class="content"><h1 data-key="faq">FAQ</h1><p data-key="english">Editorial content is available in English.</p><div class="faq">{body}</div>{pager(faq_paths)}</section>')
guide_paths = ['/guides/', '/guides/2/']
for i, path in enumerate(guide_paths):
    body = listing(guide_link(guide) for guide in guides[i*5:i*5+5])
    write_page(path, 'Buying guides', f'<section class="content"><h1 data-key="guides">Buying guides</h1><p data-key="english">Editorial content is available in English.</p>{body}{pager(guide_paths)}</section>')
for slug, title, credit, source_url, paragraphs in guides:
    body = ''.join(f'<p>{escape(paragraph)}</p>' for paragraph in paragraphs)
    source_link = f'<a href="{link(source_url)}">{escape(credit)}</a>'
    write_page(f'/guides/{slug}/', title, f'<section class="content prose">{nav_link("/guides/", "Buying guides", "guides")}<h1>{escape(title)}</h1>{body}<p class="sources">{source_link}</p></section>')

production = 'https://lovegobuypicks.store'
pages = sorted(Path('dist').rglob('index.html'))
urls = []
for page in pages:
    relative = page.relative_to('dist').parent.as_posix()
    url = production + ('/' if relative == '.' else '/' + relative + '/')
    urls.append(url)
    page.write_text(page.read_text().replace('<!-- canonical -->', f'<link rel="canonical" href="{url}">'))
Path('dist/robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {production}/sitemap.xml\n')
Path('dist/sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{url}</loc></url>\n' for url in urls) + '</urlset>\n')
