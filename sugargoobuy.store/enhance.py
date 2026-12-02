from html import escape
from pathlib import Path
import re
import shutil

out = Path('dist')
home = (out / 'index.html').read_text()
home = home.replace('<title>', '<link rel="icon" type="image/png" href="/assets/favicon.ico">\n<link rel="stylesheet" href="/assets/pages.css">\n<title>', 1)
home = home.replace('<a href="./" class="brand"><span>Sugargoo</span> Spreadsheet</a>', '<a href="/" class="brand"><img src="/assets/sugargoo.png" alt="Sugargoo"> <span>Spreadsheet</span></a>')
home = home.replace('<a href="#categories"', '<a href="/categories/"').replace('<a href="#products"', '<a href="/spreadsheet/"')
home = home.replace('</nav>', '<a href="/faq/" data-i="faq">FAQ</a><a href="/articles/" data-i="articles">Guides</a></nav>')
home = home.replace('href="https://www.sugargoo.com/" data-i="register"', 'href="https://www.sugargoo.com/#/register" data-i="register"')
home = home.replace("const keys =", """const extra = {en:['FAQ','Guides'],zh:['常见问题','购买指南'],de:['FAQ','Ratgeber'],es:['Preguntas','Guías'],fr:['FAQ','Guides']};
const keys =""")
home = home.replace('  const input =', """  ['faq','articles'].forEach((key, index) => document.querySelectorAll('[data-i="'+key+'"]').forEach(node => node.textContent = extra[language][index]));
  document.querySelectorAll('a[href^="/"]').forEach(link => {
    const target = new URL(link.href);
    if (language === 'en') target.searchParams.delete('lang');
    else target.searchParams.set('lang', language);
    link.href = target.pathname + target.search + target.hash;
  });
  const input =""").replace('  input.placeholder', '  if (!input) return;\n  input.placeholder')

lines = Path('guides.txt').read_text().splitlines()
guides = []
for offset in range(0, len(lines), 7):
    slug, title, source = lines[offset].split('|')
    guides.append((slug, title, source, list(zip(lines[offset+1:offset+7:2], lines[offset+2:offset+7:2]))))
groups = []
for block in Path('faq.txt').read_text().strip().split('\n\n'):
    title, *questions = block.splitlines()
    groups.append((title, [line.split('|', 1) for line in questions]))

def write(path, title, body, description=''):
    page = re.sub(r'<main class="wrap">.*?</main>', lambda _: f'<main class="wrap inner">{body}</main>', home, flags=re.S)
    page = re.sub(r'<title>.*?</title>', lambda _: f'<title>{escape(title)} | Sugargoo Spreadsheet</title>', page)
    if description:
        page = page.replace('</head>', f'<meta name="description" content="{escape(description, quote=True)}">\n</head>')
    folder = out / path
    folder.mkdir(parents=True, exist_ok=True)
    (folder / 'index.html').write_text(page)

def cards(entries):
    return '<div class="editorial">' + ''.join(
        f'<a href="{href}">{escape(title)}</a>' for href, title in entries
    ) + '</div>'

faq_links = [(f'/faq/#{section.lower()}-{n}', question)
             for section, items in groups for n, (question, answer) in enumerate(items, 1)]
guide_links = [(f'/articles/{slug}/', title) for slug, title, _, _ in guides]
faq_groups = []
for index, (section, questions) in enumerate(groups):
    entries = ''.join(
        f'<details id="{section.lower()}-{n}"><summary>{escape(q)}</summary><p>{escape(a)}</p></details>'
        for n, (q, a) in enumerate(questions, 1)
    )
    faq_groups.append(f'<div class="faq-group" id="{section.lower()}"{"" if index == 0 else " hidden"}><h2>{section}</h2>{entries}</div>')
tabs = ''.join(f'<button type="button" data-group="{section.lower()}" aria-pressed="{str(i == 0).lower()}">{section}</button>' for i, (section, _) in enumerate(groups))
faq_script = """<script>
const groups = [...document.querySelectorAll('.faq-group')];
const controls = [...document.querySelectorAll('[data-group]')];
function show(id) {
  groups.forEach(group => group.hidden = group.id !== id);
  controls.forEach(control => control.setAttribute('aria-pressed', String(control.dataset.group === id)));
}
controls.forEach(control => control.addEventListener('click', () => show(control.dataset.group)));
function openQuestion() {
  const id = location.hash.slice(1);
  const question = document.getElementById(id);
  if (!(question instanceof HTMLDetailsElement)) return;
  show(question.parentElement.id);
  question.open = true;
  question.scrollIntoView({block: 'nearest'});
}
window.addEventListener('hashchange', openQuestion);
openQuestion();
</script>"""
faq_sources = '<p class="references">Sources <a href="https://blog.sugargoo.com/how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/">Sugargoo ordering guide</a> · <a href="https://blog.sugargoo.com/sugargoo-qc-service-quality-check-guide/">QC guide</a> · <a href="https://www.cnfanssp.com/AllProducts/6667.html">CNFansSP example</a></p>'
write('faq', 'Frequently asked questions', '<h1 data-i="faq">FAQ</h1><div class="tabs" aria-label="FAQ topics">' + tabs + '</div>' + ''.join(faq_groups) + faq_sources + faq_script)
write('articles', 'Sugargoo buying guides', '<h1 data-i="articles">Guides</h1>' + cards(guide_links))
for slug, title, source, sections in guides:
    paragraphs = ''.join(f'<section><h2>{escape(heading)}</h2><p>{escape(body)}</p></section>' for heading, body in sections)
    body = f'<article><a href="/articles/" data-i="articles">Guides</a><h1>{escape(title)}</h1>{paragraphs}<p class="references"><a href="{escape(source, quote=True)}">Source and further reading</a></p></article>'
    write(f'articles/{slug}', title, body, sections[0][1])
for path, section, title, key in [('categories','categories','Categories','categories'), ('spreadsheet','products','Latest products','products')]:
    block = re.search(f'<section id="{section}">.*?</section>', home, re.S).group()
    search = re.search('<form .*?</form>', home, re.S).group() if path == 'spreadsheet' else ''
    write(path, title, f'<div class="catalog-page">{search}{block}</div>')
preview_cards = '<section><div class="section-head"><h2 data-i="faq">FAQ</h2></div>' + cards(faq_links[-3:][::-1]) + '</section>'
preview_cards += '<section><div class="section-head"><h2 data-i="articles">Guides</h2></div>' + cards(guide_links[-3:][::-1]) + '</section>'
(out / 'index.html').write_text(home.replace('</main>', preview_cards + '</main>'))
shutil.copytree('assets', out / 'assets', dirs_exist_ok=True)

from xml.etree.ElementTree import Element, SubElement, ElementTree

origin = 'https://sugargoobuy.store'
measurement_id = 'G-ZJZ3XXJW6V'
tracking = f"""<script async src="https://www.googletagmanager.com/gtag/js?id={measurement_id}"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag() {{ dataLayer.push(arguments); }}
gtag('js', new Date());
gtag('config', '{measurement_id}');
</script>"""
sitemap = Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for page in sorted(out.rglob('index.html')):
    canonical = origin + '/' + page.relative_to(out).as_posix().removesuffix('index.html')
    html = page.read_text().replace('<meta name="robots" content="noindex,follow">', f'<link rel="canonical" href="{canonical}">\n{tracking}')
    page.write_text(html)
    SubElement(SubElement(sitemap, 'url'), 'loc').text = canonical
ElementTree(sitemap).write(out / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
(out / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {origin}/sitemap.xml\n')
