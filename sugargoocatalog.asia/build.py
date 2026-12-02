import re
from os import environ
from xml.etree import ElementTree as XML
from concurrent.futures import ThreadPoolExecutor
from html import escape, unescape
from pathlib import Path
from subprocess import check_output
from urllib.parse import urljoin

BASE = "https://www.cnfanssp.com"
SITE = "https://sugargoocatalog.asia"
MEASUREMENT_ID = environ.get("GA4_MEASUREMENT_ID", "G-CXNY0CD6QK")
if MEASUREMENT_ID and not re.fullmatch(r"G-[A-Z0-9]+", MEASUREMENT_ID):
    raise ValueError("Invalid GA4 measurement ID")
DETAIL = "/AllProducts/6667.html"

def read(path):
    return check_output(["curl", "-fsSL", "--retry", "2", "--max-time", "25", BASE + path], text=True)

def capture(pattern, markup):
    return unescape(re.search(pattern, markup).group(1)).strip()

def link(path):
    return escape(urljoin(BASE, path), quote=True)

with ThreadPoolExecutor() as pool:
    catalog, detail = pool.map(read, ["/AllProducts/", DETAIL])

seller = capture(r'<a href="([^"]+)"[^>]+class="action-btn weidian-btn"', detail)
buy = capture(r'<a href="(https://www.sugargoo.com/[^"]+)"', detail)
featured_name = capture(r'<h1 class="product-title">([^<]+)', detail)
featured_img = capture(r'data-src="([^"]+)" alt="Jersey-60"', detail)
item_id = capture(r'class="product-id">ID:\s*(\d+)', detail)
assert item_id == "7632511460" and f"itemID={item_id}" in seller

categories = re.findall(r'class="filter-btn [^"]*" onclick="window.location.href=\'(/[^\']+)\'">\s*<span class="btn-text">([^<]+)', catalog)
assert len(categories) >= 10
cards = []
for block in catalog.split('class="product-card glass-card"')[1:9]:
    path = capture(r'<a href="([^"]+)" class="product-image"', block)
    img = capture(r'data-src="([^"]+)"', block)
    title = capture(r'class="product-name">([^<]+)', block)
    price = capture(r'class="product-price">([^<]+)', block)
    cards.append(f'<a class="card" href="{link(path)}"><img loading="lazy" src="{link(img)}" alt="{escape(title)}"><div><h3>{escape(title)}</h3><strong>¥{escape(price)}</strong></div></a>')
assert len(cards) == 8

labels = [
    ("en", "English", ["Catalog","Categories","Register on Sugargoo","Shopping directory","Sugargoo Spreadsheet","Find products on CNFansSP and open seller listings in Sugargoo.","Search products on CNFansSP","Search","Browse categories","View full catalog","From the catalog","View details","Open in Sugargoo","Independent directory · Product data from CNFansSP"]),
    ("zh", "简体中文", ["商品目录","商品分类","注册 Sugargoo","购物目录","Sugargoo 商品清单","在 CNFansSP 查找商品，再到 Sugargoo 打开卖家商品。","在 CNFansSP 搜索商品","搜索","按分类浏览","查看全部商品","商品目录精选","查看详情","在 Sugargoo 打开","独立目录 · 商品数据来自 CNFansSP"]),
    ("es", "Español", ["Catálogo","Categorías","Registrarse en Sugargoo","Directorio de compras","Catálogo Sugargoo","Encuentra productos en CNFansSP y abre los enlaces del vendedor en Sugargoo.","Buscar productos en CNFansSP","Buscar","Explorar categorías","Ver catálogo completo","Del catálogo","Ver detalles","Abrir en Sugargoo","Directorio independiente · Datos de CNFansSP"]),
    ("fr", "Français", ["Catalogue","Catégories","S’inscrire sur Sugargoo","Annuaire d’achat","Catalogue Sugargoo","Trouvez des produits sur CNFansSP et ouvrez les liens vendeurs dans Sugargoo.","Rechercher sur CNFansSP","Rechercher","Parcourir les catégories","Voir tout le catalogue","Dans le catalogue","Voir les détails","Ouvrir dans Sugargoo","Annuaire indépendant · Données de CNFansSP"]),
    ("de", "Deutsch", ["Katalog","Kategorien","Bei Sugargoo registrieren","Einkaufsverzeichnis","Sugargoo-Katalog","Finde Produkte auf CNFansSP und öffne Händlerangebote in Sugargoo.","Produkte auf CNFansSP suchen","Suchen","Kategorien durchsuchen","Gesamten Katalog ansehen","Aus dem Katalog","Details ansehen","In Sugargoo öffnen","Unabhängiges Verzeichnis · Produktdaten von CNFansSP"]),
]

from editorial import ARTICLES, FAQ, ORDER, QC, FREIGHT

section_labels = {
    "en": ("FAQ", "Guides", "Home", "This page’s content is in English."),
    "zh": ("常见问题", "购物指南", "首页", "本页正文为英文。"),
    "es": ("Preguntas", "Guías", "Inicio", "El contenido de esta página está en inglés."),
    "fr": ("FAQ", "Guides", "Accueil", "Le contenu de cette page est en anglais."),
    "de": ("FAQ", "Ratgeber", "Startseite", "Der Inhalt dieser Seite ist auf Englisch."),
}
category_labels = {
    "zh": ["鞋类", "卫衣", "T 恤", "夹克", "裤装／短裤", "帽饰", "配饰", "短款套装", "电子产品", "其他", "球衣"],
    "es": ["Calzado", "Sudaderas", "Camisetas", "Chaquetas", "Pantalones", "Gorras", "Accesorios", "Conjuntos cortos", "Electrónica", "Otros", "Camisetas deportivas"],
    "fr": ["Chaussures", "Sweats", "T-shirts", "Vestes", "Pantalons", "Couvre-chefs", "Accessoires", "Ensembles courts", "Électronique", "Autres", "Maillots"],
    "de": ["Schuhe", "Sweatshirts", "T-Shirts", "Jacken", "Hosen", "Kopfbedeckung", "Accessoires", "Kurze Sets", "Elektronik", "Sonstiges", "Trikots"],
}

def localized_path(lang, page=""):
    return f"/{page}" if lang == "en" else f"/{lang}/{page}"

def page_metadata(lang, page, measurement_id):
    editorial = page == "faq/" or page.startswith("guides/")
    canonical = localized_path("en" if editorial else lang, page)
    tags = [f'<link rel="canonical" href="{SITE}{canonical}">']
    if not editorial:
        tags.extend(f'<link rel="alternate" hreflang="{code}" href="{SITE}{localized_path(code, page)}">' for code, _, _ in labels)
        tags.append(f'<link rel="alternate" hreflang="x-default" href="{SITE}{localized_path("en", page)}">')
    if measurement_id:
        tags.append(f"""<script async src="https://www.googletagmanager.com/gtag/js?id={measurement_id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','{measurement_id}');</script>""")
    return "\n".join(tags)

def write_page(lang, t, page, title, body):
    faq, guides, home, _ = section_labels[lang]
    loc = localized_path(lang)
    options = "".join(f'<option value="{localized_path(code, page)}" {"selected" if code == lang else ""}>{name}</option>' for code, name, _ in labels)
    out = Path("dist") / localized_path(lang, page).strip("/")
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(f'''<!doctype html>
<html lang="{lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
{page_metadata(lang, page, MEASUREMENT_ID)}<title>{escape(title)} | Sugargoo Spreadsheet</title>
<link rel="stylesheet" href="/style.css"><link rel="icon" href="/favicon.ico" type="image/png">
<header><nav class="wrap"><a class="brand" href="{loc}" aria-label="{home}"><img src="/sugargoo-logo.png" alt="Sugargoo"></a>
<div class="navlinks"><a href="{loc}catalog/">{t[0]}</a><a href="{loc}categories/">{t[1]}</a><a href="{loc}faq/">{faq}</a><a href="{loc}guides/">{guides}</a></div>
<select aria-label="Language / 语言" onchange="location.href=this.value">{options}</select>
<a class="register" href="https://www.sugargoo.com/">{t[2]}</a></nav></header>
<main class="wrap">{body}</main><footer><div class="wrap">{t[13]}</div></footer></html>''', encoding="utf-8")

def card_list(entries):
    return '<div class="editorial-grid">' + "".join(f'<a class="editorial-card" href="{href}" lang="en">{escape(title)}</a>' for href,title in entries) + '</div>'

for lang, _, t in labels:
    loc = localized_path(lang)
    faq, guides, _, note = section_labels[lang]
    english_note = f'<p class="notice">{note}</p>' if lang != "en" else ""
    source_categories = [(path, unescape(name.strip())) for path, name in categories if path.lower() != "/allproducts/"]
    names = category_labels.get(lang, [name for _, name in source_categories])
    chips = "".join(f'<a href="{link(path)}">{escape(name)}</a>' for (path, _), name in zip(source_categories, names, strict=True))
    faq_links = [(f"{loc}faq/#question-{i}", q) for i, (q, _) in enumerate(FAQ, 1)]
    guide_links = [(f"{loc}guides/{slug}/", title) for slug,title,_,_ in ARTICLES]
    catalog_link = f'<a class="all" href="{BASE}/AllProducts/">{t[9]}</a>'
    product_grid = f'<div class="grid">{"".join(cards)}</div>'
    category_grid = f'<div class="chips">{chips}</div>'
    write_page(lang, t, "", t[4], f'''
<section class="hero"><div class="intro"><p class="eyebrow">{t[3]}</p><h1>{t[4]}</h1><p class="lead">{t[5]}</p>
<form action="{BASE}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" required aria-label="{t[6]}" placeholder="{t[6]}"><button>{t[7]}</button></form>
{catalog_link}</div><article class="featured"><a href="{link(DETAIL)}"><img src="{link(featured_img)}" alt="{escape(featured_name)}"></a>
<div class="featuredBody"><h2>{escape(featured_name)}</h2><p>ID {item_id}</p><div class="actions"><a href="{link(DETAIL)}">{t[11]}</a><a href="{escape(buy)}">{t[12]}</a></div></div></article></section>
<section><h2><a href="{loc}categories/">{t[8]}</a></h2>{category_grid}</section>
<section><div class="sectionhead"><h2><a href="{loc}catalog/">{t[10]}</a></h2>{catalog_link}</div>{product_grid}</section>
<section><h2><a href="{loc}faq/">{faq}</a></h2>{card_list(faq_links[:3])}</section>
<section><h2><a href="{loc}guides/">{guides}</a></h2>{card_list(guide_links[:3])}</section>''')
    write_page(lang, t, "catalog/", t[0], f'<div class="page"><div class="sectionhead"><h1>{t[0]}</h1>{catalog_link}</div>{product_grid}</div>')
    write_page(lang, t, "categories/", t[1], f'<div class="page"><h1>{t[1]}</h1>{category_grid}</div>')
    items = "".join(f'<details id="question-{i}" name="faq"><summary>{escape(q)}</summary><p>{escape(answer)}</p></details>' for i,(q,answer) in enumerate(FAQ,1))
    write_page(lang, t, "faq/", faq, f'''<div class="page reading"><h1>{faq}</h1>{english_note}<div lang="en" class="faq-list">{items}</div>
<p class="sources"><a href="{ORDER}">Sugargoo ordering guide</a> · <a href="{QC}">QC guide</a> · <a href="{FREIGHT}">Freight calculator</a></p></div>
<script>function showQuestion(){{const item=document.getElementById(location.hash.slice(1));if(item?.tagName==="DETAILS"){{item.open=true;item.scrollIntoView()}}}}addEventListener("hashchange",showQuestion);showQuestion()</script>''')
    write_page(lang, t, "guides/", guides, f'<div class="page"><h1>{guides}</h1>{english_note}{card_list(guide_links)}</div>')
    for slug, title, source, sections in ARTICLES:
        body = "".join(f'<section><h2>{escape(heading)}</h2><p>{escape(paragraph)}</p></section>' for heading,paragraph in sections)
        write_page(lang, t, f"guides/{slug}/", title, f'<div class="page reading"><a class="all" href="{loc}guides/">{guides}</a>{english_note}<article lang="en"><h1>{escape(title)}</h1>{body}<p class="sources"><a href="{escape(source)}">Reference</a></p></article></div>')

sitemap = XML.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
for file in sorted(Path("dist").rglob("index.html")):
    route = "/" + file.parent.relative_to("dist").as_posix().strip(".").strip("/")
    route = route.rstrip("/") + "/"
    if f'rel="canonical" href="{SITE}{route}"' in file.read_text(encoding="utf-8"):
        XML.SubElement(XML.SubElement(sitemap, "url"), "loc").text = SITE + route
XML.ElementTree(sitemap).write("dist/sitemap.xml", encoding="utf-8", xml_declaration=True)
Path("dist/robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
