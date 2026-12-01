from html import escape, unescape
from pathlib import Path
from subprocess import check_output
from urllib.parse import urljoin, urlsplit
import re

origin = 'https://www.cnfanssp.com'
catalog = origin + '/AllProducts/'
featured = catalog + '6667.html'

def fetch(url):
    return check_output(["curl", "-fsSL", "--max-time", "25", url], text=True)

source = fetch(catalog)
detail = fetch(featured)
def field(pattern, html):
    return escape(unescape(re.search(pattern, html, re.S)[1].strip()))

def source_image(path):
    url = urljoin(origin, unescape(path))
    assert urlsplit(url).hostname == urlsplit(origin).hostname
    return escape(url, quote=True)

image = source_image(re.search(r'data-src="([^"]+)" alt="Jersey-60"', detail)[1])
name = field(r'class="product-title">([^<]+)', detail)
item_id = field(r'class="product-id">ID:([0-9]+)', detail)
buy = field(r'href="(https://www\.lovegobuy\.com/product[^"]+)"', detail)

cards = []
for link, photo, title in re.findall(r'<a href="(/AllProducts/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)" alt="([^"]*)"', source)[:8]:
    cards.append((origin + link, source_image(photo), escape(unescape(title.strip()))))

categories = re.findall(r"filter-btn[^>]*window.location.href='(/[a-z-]+/)'[^>]*>\s*<span class=\"btn-text\">([^<]+)", source)
assert len(cards) == 8 and len(categories) >= 8
zh_names = dict(zip(['Shoes','Sweatshirts','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Short Sets','Electronics','Other Stuff','Jersey'],['鞋履','卫衣','T 恤','外套','裤装','帽饰','配饰','套装','电子产品','其他','球衣']))

for lang in ('en','zh'):
    zh = lang == 'zh'
    def t(en, cn):
        return cn if zh else en
    category_html = ''.join(f'<a href="{origin}{path}">{escape(zh_names.get(label,label) if zh else label)}</a>' for path,label in categories)
    product_html = ''.join(f'<a class="card" href="{link}"><img src="{photo}" alt="" loading="lazy"><strong>{title}</strong></a>' for link,photo,title in cards)
    output = Path('dist') / ('zh' if zh else '')
    output.mkdir(parents=True, exist_ok=True)
    (output / 'index.html').write_text(f'''<!doctype html>
<html lang="{t('en','zh-Hans')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>LoveGoBuy Spreadsheet</title><link rel="stylesheet" href="/style.css"></head>
<body><header><div class="wrap bar"><a class="brand" href="{t('/','/zh/')}">LoveGoBuy<span>Spreadsheet</span></a>
<nav aria-label="{t('Main navigation','主导航')}"><a href="#categories">{t('Categories','分类')}</a><a href="#catalog">{t('Catalog','商品')}</a></nav>
<div class="actions"><details><summary>{t('EN','中文')}</summary><div class="languages"><a href="/" lang="en">English</a><a href="/zh/" lang="zh-Hans">简体中文</a></div></details><a class="register" href="https://www.lovegobuy.com/register">{t('Sign up','注册')}</a></div></div></header>
<main class="wrap"><section class="hero"><div class="intro"><p class="eyebrow">CNFANSSP PRODUCT INDEX</p>
<h1>LoveGoBuy<br>Spreadsheet<span>.</span></h1>
<p class="lead">{t('Browse the CNFansSP catalog, check the original listing and open the item in LoveGoBuy.','浏览 CNFansSP 商品目录，查看原商品详情，再前往 LoveGoBuy 代购。')}</p>
<form action="{origin}/search.html" method="get" role="search"><input type="hidden" name="channelid" value="2"><input name="keywords" type="search" required aria-label="{t('Search CNFansSP','搜索 CNFansSP')}" placeholder="{t('Search sneakers, jerseys, accessories…','搜索球鞋、球衣、配饰…')}"><button>{t('Search','搜索')}</button></form>
<a class="browse" href="{catalog}">{t('Browse the full catalog','浏览全部商品')}</a></div>
<article class="feature"><a class="feature-image" href="{featured}"><img src="{image}" alt="{name}"></a><div class="feature-info"><div><small>WEIDIAN · {item_id}</small><h2><a href="{featured}">{name}</a></h2></div><a class="buy" href="{buy}">{t('Open in LoveGoBuy','前往 LoveGoBuy')}</a></div></article></section>
<section id="categories"><h2>{t('Shop by category','按分类浏览')}</h2><div class="categories">{category_html}</div></section>
<section id="catalog"><div class="section-head"><h2>{t('From the catalog','主站商品')}</h2><a href="{catalog}">{t('View all products','查看全部商品')}</a></div><div class="grid">{product_html}</div></section></main>
<footer class="wrap">{t('Independent catalog. Product listings and photos from','独立商品目录。商品与图片来自')} <a href="{origin}/">CNFansSP</a>.</footer></body></html>''', encoding='utf-8')

from html import escape
from pathlib import Path

FAQ = [line.split('|') for line in 'What is the LoveGoBuy spreadsheet?|LoveGoBuy 商品表是什么？|A catalog that opens CNFansSP listings and helps you find their original seller links.|它是通往 CNFansSP 商品详情和原卖家链接的目录。\nWhere do I register?|在哪里注册？|Use the Sign up button to open LoveGoBuy’s registration page.|点击注册按钮进入 LoveGoBuy 官网。\nDo I need an account to browse?|浏览需要账户吗？|You can browse this preview and follow its catalog links without a LoveGoBuy account.|浏览此预览及商品目录无需 LoveGoBuy 账户。\nWhere does search go?|搜索会跳到哪里？|It opens the CNFansSP results page for your exact search term.|搜索会打开 CNFansSP 上对应关键词的结果页。\nHow do I find a category?|怎样打开某个分类？|Choose a category chip to open the source catalog for that category.|点击分类标签进入主站对应商品目录。\nWhat happens when I tap a product?|点商品后会去哪？|The product card opens the original CNFansSP detail page.|商品卡片会打开 CNFansSP 原详情页。\nWhat is the Jersey-60 item ID?|Jersey-60 的商品 ID 是多少？|Its Weidian item ID is 7632511460. CNFansSP lists it under page 6667.|微店商品 ID 为 7632511460，主站详情页编号为 6667。\nCan I import a Weidian link?|可以导入微店链接吗？|Paste the full Weidian product URL into LoveGoBuy and confirm the original listing matches.|把完整微店链接粘贴到 LoveGoBuy，核对导入商品。\nCan I use Taobao and 1688 links?|支持淘宝和 1688 链接吗？|LoveGoBuy’s purchase guide lists both marketplaces for link-based ordering.|LoveGoBuy 官方购买指南把两者都列为可通过链接购买的平台。\nWhat if a link fails to load?|如果链接打不开呢？|Open the seller page first, then paste its full URL into the agent’s search box.|先检查卖家原页，再把完整链接粘贴到代购搜索框。\nWhat should I check before ordering?|下单前要检查什么？|Confirm the seller, current variant, quantity and total in the order form.|在订单表单确认卖家、规格、数量和应付金额。\nHow do I compare sizes?|如何比较尺码？|Measure a similar garment and compare the same points and units with the seller chart.|测量合身的同类衣服，对照卖家尺码表的相同部位及单位。\nWhere are my warehouse photos?|我的到仓质检图在哪里？|Check the warehouse record for your LoveGoBuy order after the item arrives.|商品到仓后，在 LoveGoBuy 账户内查看对应仓库记录。\nWhat should I look for in QC photos?|质检图要看什么？|Check the selected color, size label, quantity and visible details against your order.|对照订单检查颜色、尺码标签、数量及可见细节。\nWhat if the warehouse item looks wrong?|发现到仓商品有问题怎么办？|Save the order number and relevant photo, then ask the agent about options before shipping.|保存订单号和相关照片，在发货前向代购咨询如何处理。\nHow can I estimate shipping?|怎样估算运费？|Use LoveGoBuy’s Estimation tool with your destination and expected parcel weight and dimensions.|在 LoveGoBuy 运费估算工具中填写目的地、预计重量和尺寸。\nWhy can quotes change after packing?|打包后运费估算为什么会变？|Packed weight, dimensions and available lines may differ from your initial estimates.|打包后的重量、尺寸和可用线路可能有变化。\nCan I send multiple warehouse items together?|多件商品可以一起发吗？|Review arrived items and select the ones you want included when creating a parcel.|确认到仓商品后，创建包裹时选择要一起发的商品。\nDoes the listing price cover delivery?|目录价格包括运费吗？|Review any domestic freight in the order form and international freight in the parcel quote.|在订单页面检查境内运费，在包裹报价中检查国际运费。\nHow do I check a coupon?|怎样核对优惠券？|Check the current terms in your account for eligible charges, thresholds and expiration.|在账户中核对适用费用、门槛及有效期。\nWhere do I track a parcel?|在哪里查包裹物流？|Open the dispatched parcel in your LoveGoBuy account and use its tracking reference.|在 LoveGoBuy 账户打开已发包裹，查看物流单号。\nHow do I change the site language?|如何切换语言？|Open the language selector in the header. It links to the same page in English or Simplified Chinese.|点击顶部语言菜单，可打开当前页面的英文或简体中文版本。\n'.splitlines()]
GUIDES = [[line.split('|') for line in block.splitlines()]
          for block in Path('guides.txt').read_text().strip().split('\n\n')]
assert len(FAQ) == 22 and len(GUIDES) == 10

def add_editorial(directory, lang, logo):
    root = Path(directory)
    prefix = '/zh' if lang == 'zh' else ''
    index = 1 if lang == 'zh' else 0
    def t(en, zh):
        return (en, zh)[index]
    faq_title = t('Frequently asked questions', '常见问题')
    guide_title = t('LoveGoBuy guides', 'LoveGoBuy 购物指南')
    def link(route, label):
        return f'<a href="{prefix}{route}">{escape(label)}</a>'
    routes = [('/',t('Home','首页')),('/categories/',t('Categories','分类')),('/catalog/',t('Catalog','商品')),('/faq/','FAQ'),('/guides/',t('Guides','购物指南'))]
    nav = ''.join(link(route, name) for route,name in routes[1:])
    def languages(route):
        return f'<details><summary>{t("English","简体中文")}</summary><div class="languages"><a lang="en" href="{route}">English</a><a lang="zh-Hans" href="/zh{route}">简体中文</a></div></details>'
    def header(route):
        return f'<header><div class="wrap bar"><a class="brand" href="{prefix}/"><img src="{logo}" alt="LoveGoBuy"><span>LoveGoBuy</span></a><nav aria-label="{t("Main navigation","主导航")}">{nav}</nav><div class="actions">{languages(route)}<a class="register" href="https://www.lovegobuy.com/register">{t("Sign up","注册")}</a></div></div></header>'
    home = (root / 'index.html').read_text()
    footer = home[home.index('<footer'):home.index('</body>')]
    def page(route, title, content):
        target = root / route.strip('/') / 'index.html'
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(f'''<!doctype html><html lang="{t('en','zh-Hans')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="{logo}"><link rel="stylesheet" href="/style.css"><title>{escape(title)} | LoveGoBuy Spreadsheet</title></head><body>{header(route)}<main class="wrap reading"><h1>{escape(title)}</h1>{content}</main>{footer}</body></html>''')
    def details(i, row):
        return f'<details id="q{i+1}"><summary>{escape(row[index])}</summary><p>{escape(row[2+index])}</p></details>'
    page('/faq/', faq_title, '<script src="/faq.js" defer></script><div class="faq">' + ''.join(details(i,row) for i,row in enumerate(FAQ)) + '</div>')
    def guide_card(block):
        slug, en, zh, _ = block[0]
        return link('/guides/'+slug+'/', t(en,zh))
    page('/guides/', guide_title, '<div class="editorial-links">'+''.join(map(guide_card,GUIDES))+'</div>')
    for meta,*paragraphs in GUIDES:
        slug,en,zh,source = meta
        body = ''.join('<p>'+escape(row[index])+'</p>' for row in paragraphs)
        page('/guides/'+slug+'/',t(en,zh),f'<article>{body}<p class="source"><a href="{escape(source,quote=True)}">{t("Reference","参考资料")}</a></p></article>'+link('/guides/',t('All guides','全部指南')))
    category_section = home[home.index('<section id="categories">'):home.index('<section id="catalog">')]
    catalog_section = home[home.index('<section id="catalog">'):home.index('</main>')]
    page('/categories/',t('Categories','商品分类'),category_section[category_section.index('<div'):category_section.index('</section>')])
    page('/catalog/',t('CNFansSP catalog','CNFansSP 商品目录'),catalog_section[catalog_section.index('<div class="grid">'):catalog_section.index('</section>')])
    latest_faq = ''.join(link('/faq/#q'+str(i+1),FAQ[i][index]) for i in reversed(range(len(FAQ)-3,len(FAQ))))
    latest_guides = ''.join(map(guide_card,reversed(GUIDES[-3:])))
    sections = f'<div class="home-editorial"><section><h2>{faq_title}</h2><div class="editorial-links">{latest_faq}</div></section><section><h2>{guide_title}</h2><div class="editorial-links">{latest_guides}</div></section></div>'
    home = home[:home.index('<header>')] + header('/') + home[home.index('<main'):]
    home = home.replace('</main>',sections+'</main>').replace('</head>',f'<link rel="icon" href="{logo}"></head>')
    (root/'index.html').write_text(home)


brand = source_image(re.search(r'data-src="([^"]+)" alt="Lovegobuy Link"', detail)[1])
for language, folder in [('en','dist'), ('zh','dist/zh')]:
    add_editorial(folder, language, brand)

from xml.etree.ElementTree import Element, SubElement, ElementTree

base = 'https://lovegobuyfinds.food'
root = Path('dist')
sitemap = Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for page in sorted(root.rglob('index.html')):
    route = '/' + page.relative_to(root).as_posix().removesuffix('index.html')
    canonical = f'<link rel="canonical" href="{base}{route}">'
    tag = "<script async src=\"https://www.googletagmanager.com/gtag/js?id=G-QB8ZENCHGQ\"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-QB8ZENCHGQ');</script>"
    html = page.read_text().replace('<meta name="robots" content="noindex">', canonical)
    page.write_text(html.replace('<head>', '<head>' + tag, 1))
    SubElement(SubElement(sitemap, 'url'), 'loc').text = base + route
ElementTree(sitemap).write(root / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
(root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n')

(root / 'style.css').write_text(':root{color-scheme:light;--ink:#201a35;--muted:#625973;--purple:#663bea;--line:#e7e0f3;--paper:#faf8ff}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}button,input{font:inherit}.wrap{width:min(1160px,calc(100% - 44px));margin:auto}header{background:#fff;border-bottom:1px solid var(--line)}.bar,.actions,nav,.section-head{display:flex;align-items:center;gap:22px}.bar,.section-head{justify-content:space-between}.bar{min-height:70px}.brand{font-size:21px;font-weight:850;letter-spacing:-.06em}.brand span{margin-left:8px;color:var(--muted);font-size:13px;letter-spacing:0}nav{font-weight:650}.actions{gap:12px}details{position:relative}summary{cursor:pointer;font-weight:700;padding:8px}.languages{position:absolute;z-index:2;right:0;min-width:130px;background:white;border:1px solid var(--line);border-radius:12px;padding:8px;box-shadow:0 8px 24px #24174b15}.languages a{display:block;padding:8px}.register,.buy,button{border-radius:10px;padding:10px 15px;font-weight:750}.register,.buy{color:#4927b5;background:#ede6ff}.hero{margin:28px 0 36px;display:grid;grid-template-columns:1.25fr 1fr;gap:36px;padding:42px;border:1px solid #e5d8fc;border-radius:26px;background:linear-gradient(125deg,#f0e9ff,#faf3ff 72%,#ffe9f6)}.intro{align-self:center}.eyebrow,small{font-size:12px;font-weight:800;letter-spacing:.13em;color:#5f40a8}h1{font-size:clamp(45px,6.4vw,87px);line-height:.96;letter-spacing:-.085em;margin:13px 0 20px}h1 span{color:var(--purple)}.lead{max-width:440px;color:var(--muted);font-size:17px}form{display:flex;max-width:500px;background:#fff;padding:5px;border:1px solid #dcd0f8;border-radius:14px;margin:22px 0 12px}input{width:100%;min-width:0;padding:8px 12px;border:0;background:transparent}button{background:var(--purple);color:white;border:0;cursor:pointer}.browse,.section-head>a{color:#4c2ab7;font-weight:750}.feature,.card{border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff}.feature{box-shadow:0 12px 32px #50359a15}.feature-image{display:block;background:#eee8f7}.feature img{width:100%;height:255px;object-fit:contain;display:block}.feature-info{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:14px}.feature h2{margin:0}.buy{font-size:14px;white-space:nowrap}h2{font-size:24px;letter-spacing:-.035em;margin:0 0 13px}.categories{display:flex;flex-wrap:wrap;gap:8px}.categories a{border:1px solid var(--line);background:white;border-radius:999px;padding:8px 14px;font-weight:650}section+section{margin-top:29px}.section-head{margin-bottom:12px}.section-head h2{margin:0}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.card img{width:100%;height:155px;object-fit:contain;background:#f2eef8;display:block}.card strong{display:block;padding:11px}footer{padding:24px 0;color:var(--muted)}footer a{text-decoration:underline}@media(max-width:700px){.wrap{width:calc(100% - 28px)}.bar{flex-wrap:wrap;gap:8px;padding:10px 0}.brand span{display:none}nav{gap:10px;font-size:14px}.hero{grid-template-columns:1fr;padding:19px;gap:19px;margin-top:14px}h1{font-size:clamp(41px,10vw,62px)}.feature img{height:170px}.grid{grid-template-columns:repeat(2,1fr);gap:8px}.card img{height:115px}.categories a{padding:5px 9px;font-size:14px}}\n.brand{display:inline-flex;align-items:center;gap:7px}.brand img{width:32px;height:32px;object-fit:contain}.brand span{margin:0;font-size:19px;color:var(--ink);letter-spacing:-.04em}.reading{padding:32px 0;max-width:810px;min-height:65vh}.reading h1{font-size:clamp(36px,6vw,62px);margin:0 0 26px;line-height:1.07;letter-spacing:-.06em}.reading article{background:#fff;padding:18px 24px;border-radius:14px;border:1px solid var(--line);margin-bottom:16px}.reading article p{margin:0 0 16px}.reading article p:last-child{margin-bottom:0}.reading .source a,.reading>a{color:#4927b5;text-decoration:underline}.faq{border:1px solid var(--line);background:white;border-radius:14px;overflow:hidden}.faq details+details{border-top:1px solid var(--line)}.faq summary{padding:9px 14px;font-weight:650}.faq p{padding:0 14px 10px;margin:0;color:var(--muted)}.faq details:target{background:#eee7ff}.home-editorial{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:28px}.home-editorial section{margin:0}.editorial-links{display:grid;gap:7px}.editorial-links a{display:block;background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 13px;font-weight:650}@media(max-width:700px){.bar nav{order:3;width:100%;padding:4px 0;justify-content:space-between;flex-wrap:wrap}.brand span{display:inline;font-size:17px}.brand img{width:26px;height:26px}.home-editorial{grid-template-columns:1fr}.reading{padding-top:22px}.reading article{padding:14px}}\n')

(root / 'faq.js').write_text("function openLinkedAnswer() {\n  const answer = document.getElementById(location.hash.slice(1));\n  if (answer instanceof HTMLDetailsElement) answer.open = true;\n}\nopenLinkedAnswer();\nwindow.addEventListener('hashchange', openLinkedAnswer);\n")
