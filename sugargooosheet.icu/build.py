from html import escape
from pathlib import Path
import re
from xml.etree.ElementTree import Element, SubElement, ElementTree

source = Path('src')
output = Path('dist')
origin = 'https://sugargooosheet.icu'
home = (source / 'home.html').read_text()
logo = 'https://www.sugargoo.com/assets/logo-2-black-59f3c1ae.png'
icon = 'https://www.sugargoo.com/favicon.ico'
home = home.replace('<title>', f'<link rel="icon" href="{icon}">\n<title>', 1)
home = home.replace('<a class="brand" href="?" lang="en">Sugargoo<span> Spreadsheet</span></a>',
                    f'<a class="brand" href="/" lang="en"><img src="{logo}" alt="Sugargoo"><span>Spreadsheet</span></a>')
home = home.replace('href="#categories"', 'href="/categories/"')
home = home.replace('<label><select', '<a href="/faq/">FAQ</a>\n<a href="/articles/" data-i="guides">Guides</a>\n<label><select', 1)
home = home.replace("categories:'商品分类'", "guides:'文章',recentFaq:'最新常见问题',recentGuides:'最新文章',english:'内容为英文',categories:'商品分类'")
home = home.replace("categories:'Categorías'", "guides:'Guías',recentFaq:'Preguntas recientes',recentGuides:'Guías recientes',english:'Contenido en inglés',categories:'Categorías'")
home = home.replace("  search.placeholder", """  for (const link of document.querySelectorAll('a[href^="/"]')) {
    const destination = new URL(link.href);
    if (picker.value === 'en') destination.searchParams.delete('lang');
    else destination.searchParams.set('lang',picker.value);
    link.href = destination.href;
    link.dataset.internal = '';
  }
  for (const link of document.querySelectorAll('a[data-internal]')) {
    const destination = new URL(link.href);
    if (picker.value === 'en') destination.searchParams.delete('lang');
    else destination.searchParams.set('lang',picker.value);
    link.href = destination.href;
  }
  if (!search) return;
  search.placeholder""")
# Relative URLs are kept in markup so navigation works with scripting disabled.
home = home.replace("  for (const link of document.querySelectorAll('a[href^=\"/\"]')) {", "  for (const link of document.querySelectorAll('a[href^=\"/\"], a[data-internal]')) {")
home = re.sub(r"  for \(const link of document.querySelectorAll\('a\[data-internal\]'\)\) \{.*?\n  \}\n", '', home, flags=re.S)
home = home.replace('</style>', '''
.brand{display:flex;align-items:center;gap:8px}.brand img{width:121px;height:auto}.brand span{font-size:.95rem;color:inherit;letter-spacing:0}
.editorial{padding-block:28px}.editorial h1{font-size:clamp(2rem,5vw,3.5rem);margin:8px 0 16px}.editorial h2{font-size:1.45rem;margin-bottom:8px}
.read{max-width:68ch}.read p{margin:0 0 18px}.source{font-size:.9rem}.source a,.back{text-decoration:underline}.note{color:#4e624f;margin:0 0 14px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.cards a,.guide-list a{background:white;border:1px solid #dee6db;border-radius:12px;padding:12px;font-weight:700}
.guide-list{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}.guide-list p{font-weight:400;color:#4e624f;margin:3px 0 0}
details{background:white;border:1px solid #dee6db;border-radius:10px;margin-block:6px}summary{padding:9px 12px;cursor:pointer;font-weight:650}details p{margin:0;padding:0 12px 12px}.faq-group{margin-bottom:15px}
@media(max-width:740px){.brand img{width:100px}nav{gap:8px 13px;font-size:.9rem}.section{margin-block:24px}.cards,.guide-list{grid-template-columns:1fr}.cards a,.guide-list a{padding:8px 10px}.feature img{max-height:218px}.editorial{min-height:calc(100svh - 145px)}}
</style>''')
category_links = [('shoes','Shoes','shoes'),('tees','T-shirts','t-shirts'),('jackets','Jackets','jackets'),('jerseys','Jerseys','Jersey'),('accessories','Accessories','accessories')]
home = home.replace("hats:'帽饰'", "hats:'帽饰',accessories:'配饰'").replace("hats:'Gorras y sombreros'", "hats:'Gorras y sombreros',accessories:'Accesorios'")
tiles = '<div class="categories">' + ''.join(
    f'<a href="https://www.cnfanssp.com/{path}/" data-i="{key}">{label}</a>' for key,label,path in category_links
) + '</div>'
home = re.sub(r'<div class="categories">.*?</div>', tiles, home, count=1, flags=re.S)

faq = []
for group in (source / 'faq.txt').read_text().strip().split('\n\n'):
    title,*entries = group.splitlines()
    faq.append((title,[line.split('|',1) for line in entries]))
guides = []
for entry in (source / 'guides.txt').read_text().strip().split('\n\n'):
    metadata,*paras = entry.splitlines()
    guides.append((*metadata.split('|'),paras))

def write(path, content):
    file = output / path / 'index.html'
    file.parent.mkdir(parents=True, exist_ok=True)
    address = origin + '/' + (path.strip('/') + '/' if path else '')
    canonical = f'<link rel="canonical" href="{escape(address)}">'
    file.write_text(content.replace('<title>', canonical + '\n<title>', 1), encoding='utf-8')

def page(path, title, body, description):
    opening, footer = re.split(r'<main>.*?</main>', home, maxsplit=1, flags=re.S)
    opening = opening.replace('<title>Sugargoo Spreadsheet</title>',
        f'<title>{escape(title)} | Sugargoo Spreadsheet</title>\n<meta name="description" content="{escape(description)}">')
    write(path, f'{opening}<main class="editorial">{body}</main>{footer}')

faq_groups = []
recent_faq = []
for group, entries in faq:
    panels = []
    for question, answer in entries:
        slug = re.sub(r'[^a-z0-9]+','-',question.lower()).strip('-')
        panels.append(f'<details id="{slug}"><summary>{escape(question)}</summary><p>{escape(answer)}</p></details>')
        recent_faq.append((question,f'/faq/#{slug}'))
    faq_groups.append(f'<section class="faq-group"><h2>{group}</h2>{"".join(panels)}</section>')
home = home.replace('setLanguage(new URL', '''
function openFaqFromHash() {
  const entry = document.getElementById(location.hash.slice(1));
  if (entry instanceof HTMLDetailsElement) entry.open = true;
}
openFaqFromHash();
window.addEventListener('hashchange',openFaqFromHash);
setLanguage(new URL''')
note = '<p class="note" data-i="english">Content in English</p>'
page('faq','FAQ',f'<h1>FAQ</h1>{note}{"".join(faq_groups)}','Answers about spreadsheet links, orders, QC, warehouse storage and Sugargoo shipping.')
page('categories','Categories',f'<h1 data-i="categories">Categories</h1>{tiles}<p><a class="back" href="https://www.cnfanssp.com/AllProducts/" data-i="catalog">Full catalog</a></p>','Browse product categories on CNFansSP.')
guide_cards = ''.join(f'<a href="/articles/{slug}/">{escape(title)}<p>{escape(desc)}</p></a>'
                      for slug,title,desc,_,_ in reversed(guides))
page('articles','Sugargoo guides',f'<h1 data-i="guides">Guides</h1>{note}<div class="guide-list">{guide_cards}</div>',
     'Ten Sugargoo guides covering catalog links, ordering, QC and international shipping.')
for slug,title,desc,reference,paragraphs in guides:
    body = ''.join(f'<p>{escape(p)}</p>' for p in paragraphs)
    markup = (f'<article class="read"><a class="back" href="/articles/" data-i="guides">Guides</a>'
              f'<div lang="en"><h1>{escape(title)}</h1><p><strong>{escape(desc)}</strong></p>{body}'
              f'<p class="source"><a href="{escape(reference)}">Reference</a></p></div></article>')
    page(f'articles/{slug}',title,markup,desc)

def recent(title,key,data,more,label):
    cards = ''.join(f'<a href="{url}" lang="en">{escape(name)}</a>' for name,url in data)
    return (f'<section class="section"><div class="section-head"><h2 data-i="{key}">{title}</h2>'
            f'<a href="{more}">{label}</a></div><div class="cards">{cards}</div></section>')

latest = recent('Latest FAQ','recentFaq',list(reversed(recent_faq[-3:])),'/faq/','FAQ')
latest += recent('Latest guides','recentGuides',[(title,f'/articles/{slug}/')
          for slug,title,*_ in reversed(guides[-3:])],'/articles/','Guides')
write('',home.replace('</main>',latest+'</main>'))

sitemap = Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for page_path in sorted(output.rglob('index.html')):
    route = page_path.parent.relative_to(output).parts
    address = origin + '/' + ('/'.join(route) + '/' if route else '')
    SubElement(SubElement(sitemap,'url'),'loc').text = address
ElementTree(sitemap).write(output/'sitemap.xml', encoding='utf-8', xml_declaration=True)
(output/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {origin}/sitemap.xml\n')
