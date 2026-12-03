from html import escape
from pathlib import Path
import re
from shutil import copyfile

DIST = Path('dist')
SOURCES = {
    'official': ('RizzitGO buying guide', 'https://rizzitgo.com/how-it-work/'),
    'spreadsheet': ('SSFinds RizzitGO spreadsheet', 'https://www.ssfinds.com/rizzitgo-spreadsheet'),
    'links': ('RizzitGO FindSheet buying guide', 'https://rizzitgofindsheet.com/how-to-buy/'),
    'qc': ('RizzitGO spreadsheet and QC guide', 'https://zentbuyspreadsheet.com/rizzitgo-spreadsheet'),
    'shipping': ('RizzitGO buying guide', 'https://rizzitgo.com/how-it-work/'),
}
FAQ = [line.split('|', 1) for line in Path('faq.txt').read_text().splitlines()]
GUIDES = []
for block in Path('guides.txt').read_text().strip().split('\n---\n'):
    header, *paragraphs = block.splitlines()
    slug, title, source = header.split('|')
    GUIDES.append((slug, title, source, paragraphs))
assert len(FAQ) >= 21 and len(GUIDES) == 10

base = (DIST / 'index.html').read_text()
base = base.replace('<title>', '<link rel="icon" href="/favicon.png"><title>')
base = base.replace('<a href="./" class="brand">Rizzit<b>GO</b></a>', '<a href="/" class="brand" aria-label="RizzitGO home"><img src="/rizzitgo-logo.png" alt="RizzitGO" width="118" height="33"></a>')
base = base.replace('href="#catalog"', 'data-local href="/catalog/"').replace('href="#categories"', 'data-local href="/categories/"')
base = base.replace('<select id="language"', '<a data-local href="/faq/">FAQ</a><a data-local href="/guides/" data-t="guides">Guides</a><select id="language"')
base = base.replace('<option value="es">Español</option>', '<option value="es">Español ES</option><option value="de">Deutsch DE</option><option value="fr">Français FR</option><option value="pt">Português PT</option>').replace('>English</option>', '>English EN</option>').replace('>简体中文</option>','>简体中文 ZH</option>')
base = base.replace("const keys =", """strings.de = ['Katalog','Kategorien','Bei RizzitGO registrieren','Produkte auf CNFansSP nach Stichwort oder Kategorie durchsuchen.','Suchen','Produkte suchen','Alle Produkte ansehen','Neue Produkte','Auf CNFansSP ansehen','Produktdaten und Fotos'];
strings.fr = ['Catalogue','Catégories','Créer un compte RizzitGO','Parcourez les produits CNFansSP par mot-clé ou catégorie.','Rechercher','Rechercher des produits','Voir tous les produits','Nouveaux produits','Voir sur CNFansSP','Données et photos des produits'];
strings.pt = ['Catálogo','Categorias','Criar conta na RizzitGO','Explore os produtos do CNFansSP por palavra-chave ou categoria.','Buscar','Buscar produtos','Ver todos os produtos','Produtos recentes','Ver no CNFansSP','Dados e fotos dos produtos'];
const guideLabel = {en:'Guides', zh:'购物指南', es:'Guías', de:'Ratgeber', fr:'Guides', pt:'Guias'};
const keys =""")
base = base.replace('  search.placeholder = labels.placeholder;\n  search.setAttribute(\'aria-label\', labels.placeholder);', """  labels.guides = guideLabel[code];
  if (search) {
    search.placeholder = labels.placeholder;
    search.setAttribute('aria-label', labels.placeholder);
  }
  document.querySelectorAll('[data-local]').forEach(link => {
    const url = new URL(link.href);
    if (code === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', code);
    link.href = url.href;
  });""")
base = base.replace('class="brand" aria-label', 'class="brand" data-local aria-label')
base = base.replace('</style>', '''
.brand img{display:block;max-width:118px;height:auto}
.reading{max-width:850px;margin:32px auto 45px}
.reading h1{font-size:clamp(32px,5vw,54px);line-height:1.1;letter-spacing:-.055em}
.reading p{line-height:1.65}.reading article a,.reading .sources a{text-decoration:underline}
.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.tile,details{background:white;border:1px solid #dae2da;border-radius:12px;padding:12px}
.tile{display:block;font-weight:650}.tile:hover,summary:hover{background:#edf3e7}
details+details{margin-top:5px}summary{cursor:pointer;font-weight:650}
details p{margin:8px 0 0}.sources{font-size:.9rem}
@media(max-width:720px){.tiles{grid-template-columns:1fr}.reading{margin-top:22px}.tile,details{padding:9px 11px}nav{font-size:14px}.card img{aspect-ratio:1.6}}
</style>''')

base = base.replace('const requested =', """function openLinkedQuestion() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.tagName === 'DETAILS') target.open = true;
}
window.addEventListener('hashchange', openLinkedQuestion);
openLinkedQuestion();
const requested =""")

def tile(title, path):
    return f'<a class="tile" data-local href="{path}">{escape(title)}</a>'

def publish(path, title, main):
    output = DIST / path / 'index.html'
    output.parent.mkdir(parents=True, exist_ok=True)
    html = re.sub(r'<main>.*?</main>', lambda _: main, base, count=1, flags=re.S)
    html = re.sub(r'<title>.*?</title>', lambda _: f'<title>{escape(title)} | RizzitGO Spreadsheet</title>', html, count=1)
    output.write_text(html)

def reading(title, content):
    return f'<main><div class="reading" lang="en"><h1>{escape(title)}</h1>{content}</div></main>'

all_guides = [tile(title, '/guides/' + slug + '/') for slug, title, *_ in GUIDES]
faq_rows = ''.join(f'<details name="faq" id="question-{index}"><summary>{escape(question)}</summary><p>{escape(answer)}</p></details>' for index, (question, answer) in enumerate(FAQ, 1))
source_links = ' · '.join(f'<a href="{url}">{escape(label)}</a>' for label, url in dict.fromkeys(SOURCES.values()))
publish('faq', 'Frequently asked questions', reading('Frequently asked questions', faq_rows + f'<p class="sources">{source_links}</p>'))
publish('guides', 'RizzitGO shopping guides', reading('RizzitGO shopping guides', '<div class="tiles">' + ''.join(all_guides) + '</div>'))
for slug, title, source, paragraphs in GUIDES:
    body = ''.join(f'<p>{escape(paragraph)}</p>' for paragraph in paragraphs)
    label, url = SOURCES[source]
    if source in ('spreadsheet', 'links'):
        body += '<p><a href="https://www.cnfanssp.com/AllProducts/6667.html">Example product on CNFansSP</a></p>'
    body += f'<p class="sources"><a href="{url}">{escape(label)}</a></p>'
    publish('guides/' + slug, title, reading(title, body))

categories = re.search(r'<section id="categories">.*?</section>', base, re.S)[0]
catalog = re.search(r'<section id="catalog">.*?</section>', base, re.S)[0]
publish('categories', 'Product categories', '<main>' + categories + '</main>')
publish('catalog', 'Product catalog', '<main>' + catalog + '</main>')

def home_section(label, heading, path, tiles):
    return f'<section><div class="section-head"><h2{label}>{heading}</h2><a data-local href="{path}">{heading}</a></div><div class="tiles">{"".join(tiles)}</div></section>'

guides_home = home_section(' data-t="guides"', 'Guides', '/guides/', all_guides[-3:][::-1])
faq_home = home_section('', 'FAQ', '/faq/', [tile(FAQ[index-1][0], f'/faq/#question-{index}') for index in range(len(FAQ), len(FAQ)-3, -1)])
base = base.replace('</main>', guides_home + faq_home + '</main>', 1)
(DIST / 'index.html').write_text(base)
for asset in ('favicon.png', 'rizzitgo-logo.png'):
    copyfile(Path('assets') / asset, DIST / asset)
