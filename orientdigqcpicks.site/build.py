from pathlib import Path
from urllib.request import urlopen, Request
from html import escape, unescape
from urllib.parse import urljoin
import re

origin = 'https://www.cnfanssp.com'
def fetch(path):
    with urlopen(Request(origin + path, headers={'User-Agent':'Mozilla/5.0'}), timeout=25) as response:
        return response.read().decode()

def url(path):
    return escape(urljoin(origin, unescape(path)), quote=True)

home = fetch('/')
detail = fetch('/AllProducts/6667.html')
buy = re.search(r'https://orientdig\.com/product/\?[^"\s<>]+', detail).group()
cards = re.findall(r'<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)".*?<div class="product-price">\s*([^<]+)', home, re.S)[:12]
assert len(cards) == 12 and cards[0][0].endswith('/6667.html') and '7632511460' in buy
categories = re.findall(r'<a href="([^"]+)" class="category-item glass-card">.*?<h3>([^<]+)</h3>', home, re.S)
assert categories
copy = {
'en': 'English|Catalog|Categories|Sign up|Find products for OrientDig|Browse the CNFansSP catalog and open the original listing before ordering.|Search by product name|Search CNFansSP|Latest products|View details|Buy on OrientDig|All products|Product data and photos from CNFansSP|Language',
'zh': '简体中文|商品目录|分类|注册|查找 OrientDig 商品|浏览 CNFansSP 商品目录，下单前可查看原始商品详情。|输入商品名称|搜索 CNFansSP|最新商品|查看详情|在 OrientDig 购买|查看全部商品|商品数据和图片来自 CNFansSP|语言',
'es': 'Español|Catálogo|Categorías|Registrarse|Encuentra productos para OrientDig|Explora el catálogo de CNFansSP y consulta la ficha original antes de comprar.|Buscar por nombre|Buscar en CNFansSP|Últimos productos|Ver detalles|Comprar en OrientDig|Todos los productos|Datos y fotos de CNFansSP|Idioma',
'fr': 'Français|Catalogue|Catégories|S’inscrire|Trouvez des produits pour OrientDig|Parcourez le catalogue CNFansSP et consultez la fiche originale avant de commander.|Rechercher par nom|Chercher sur CNFansSP|Derniers produits|Voir la fiche|Acheter sur OrientDig|Tous les produits|Données et photos de CNFansSP|Langue',
'de': 'Deutsch|Katalog|Kategorien|Registrieren|Produkte für OrientDig finden|Durchstöbere den CNFansSP-Katalog und öffne vor der Bestellung das Originalangebot.|Nach Produktnamen suchen|CNFansSP durchsuchen|Neueste Produkte|Details ansehen|Bei OrientDig kaufen|Alle Produkte|Produktdaten und Fotos von CNFansSP|Sprache',
'pt': 'Português|Catálogo|Categorias|Criar conta|Encontre produtos para o OrientDig|Explore o catálogo da CNFansSP e consulte a ficha original antes de encomendar.|Pesquisar pelo nome|Pesquisar na CNFansSP|Produtos recentes|Ver detalhes|Comprar no OrientDig|Todos os produtos|Dados e fotos da CNFansSP|Idioma',
}
labels = {
'zh': ['鞋类','连帽衫／毛衣','T 恤','夹克','裤装／短裤','帽饰','配饰','球衣','电子产品','其他'],
'es': ['Calzado','Sudaderas','Camisetas','Chaquetas','Pantalones','Gorras','Accesorios','Camisetas deportivas','Electrónica','Otros'],
'fr': ['Chaussures','Sweats','T-shirts','Vestes','Pantalons','Casquettes','Accessoires','Maillots','Électronique','Autres'],
'de': ['Schuhe','Pullover','T-Shirts','Jacken','Hosen','Kopfbedeckung','Accessoires','Trikots','Elektronik','Sonstiges'],
'pt': ['Calçado','Camisolas','T-shirts','Casacos','Calças','Chapéus','Acessórios','Camisolas desportivas','Eletrónica','Outros'],
}
locale_rows = [line.split('|') for line in Path('locales.txt').read_text().splitlines()]
for code, *fields in locale_rows:
    assert len(fields) == 17, code
    copy[code] = '|'.join(fields[:14])
    labels[code] = fields[-1].split(',')
def product_label(product, code):
    name = unescape(product)
    match = re.fullmatch(r'Jersey-(\d+)', name)
    if match and code in labels:
        return f'{labels[code][7]}-{match[1]}'
    return name

template = Path('index.template').read_text()
for code, strings in copy.items():
    name, catalog, cats, register, title, intro, placeholder, search, latest, view, purchase, all_items, source, language = strings.split('|')
    options = ''.join(f'<option value="/{key + "/" if key != "en" else ""}" {"selected" if key == code else ""}>{data.split("|")[0]} · {key.upper()}</option>' for key, data in copy.items())
    category_links = ''.join(f'<a href="{url(path)}">{escape(labels[code][i] if code in labels and len(categories) == len(labels[code]) else label)}</a>' for i,(path,label) in enumerate(categories))
    products = ''.join(f'<article><a class="photo" href="{url(path)}"><img loading="lazy" src="{url(img)}" alt="{escape(product_label(product, code))}"></a><div class="card"><h3><a href="{url(path)}">{escape(product_label(product, code))}</a></h3><strong>¥{escape(price.strip())}</strong><a class="detail" href="{url(path)}">{view}</a></div></article>' for path,img,product,price in cards)
    featured = cards[0]
    substitutions = dict(locals(), feature_img=url(featured[1]), feature_name=escape(product_label(featured[2], code)), feature_link=url(featured[0]), buy_link=escape(unescape(buy).split('&ref=', 1)[0],quote=True))
    target = Path('dist') / ('' if code == 'en' else code)
    target.mkdir(parents=True, exist_ok=True)
    (target / 'index.html').write_text(re.sub(r'\{\{(\w+)\}\}',lambda match: substitutions[match[1]],template))

from enhance import install
install()
