from html import escape
from pathlib import Path
from editorial import ARTICLES, FAQ, OFFICIAL

LANGUAGES = {
    'en': ('English', 'en'), 'zh': ('简体中文', 'zh-Hans'),
    'es': ('Español', 'es'), 'fr': ('Français', 'fr'), 'de': ('Deutsch', 'de'),
}
ORIGIN = 'https://sugargoopicks.beauty'
CATALOG = 'https://www.cnfanssp.com/AllProducts/'

def localized(label, key, tag='h1'):
    return f'<{tag} data-t="{key}">{label}</{tag}>'

def official_source(path):
    if not path:
        return ''
    return f'<p class="source"><a href="{OFFICIAL}{path}" data-t="source">Sugargoo official guide</a></p>'

def teaser(href, title, description=''):
    summary = f'<p>{escape(description)}</p>' if description else ''
    return f'<article class="teaser"><h3><a href="{href}">{escape(title)}</a></h3>{summary}</article>'

def pagination(base, route, current, total):
    return '<nav class="pagination" aria-label="Pages">' + ''.join(
        f'<a{ " aria-current=\"page\"" if n == current else ""} href="{base}{route}{"" if n == 1 else f"page/{n}/"}">{n}</a>'
        for n in range(1, total+1)) + '</nav>'

def build_pages(categories, products):
    shell = Path('src/index.html').read_text()
    before, content = shell.split('<!--main-start-->')
    home, after = content.split('<!--main-end-->')

    def write(base, language, route, title, body, description=''):
        links = ''.join(
            f'<a href="{prefix}{route}" lang="{tag}"{ " aria-current=\"page\"" if code == language else ""}>{label} <span>{code.upper()}</span></a>'
            for code, (label, tag) in LANGUAGES.items() for prefix in ('' if code == 'en' else '/' + code,))
        alternates = ''.join(
            f'<link rel="alternate" hreflang="{tag}" href="{ORIGIN}{prefix}{route}">\n'
            for code, (_, tag) in LANGUAGES.items() for prefix in ('' if code == 'en' else '/' + code,))
        alternates += f'<link rel="alternate" hreflang="x-default" href="{ORIGIN}{route}">'
        page = before + body + after
        markers = {
             'canonical': f'<link rel="canonical" href="{ORIGIN}{(base if not route.startswith(("/faq/", "/guides/")) else "")}{route}">', 'base': base, 'lang': LANGUAGES[language][1], 'title': escape(title),
            'language': LANGUAGES[language][0], 'languages': links, 'alternates': alternates,
        }
        for key, value in markers.items():
            page = page.replace(f'<!--{key}-->', value)
        if description:
            page = page.replace('Search the CNFansSP catalog and open seller listings for Sugargoo shopping.', escape(description, quote=True))
        target = Path('dist') / (base + route).strip('/') / 'index.html'
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(page)

    for language in LANGUAGES:
        base = '' if language == 'en' else '/' + language
        faq_cards = ''.join(teaser(f'{base}/faq/#faq-{i}', question, answer)
                            for i, (question, answer, _) in enumerate(FAQ[:3], 1))
        article_cards = ''.join(teaser(f'{base}/guides/{slug}/', title, description)
                                for slug, title, description, _, _ in ARTICLES[:3])
        home_editorial = f'''
        <section class="editorial" aria-labelledby="home-faq">
          <div class="section-top"><h2 id="home-faq" data-t="faq">FAQ</h2><a href="{base}/faq/" data-t="allFaq">All FAQs</a></div>
          <div class="teasers" lang="en">{faq_cards}</div>
        </section>
        <section class="editorial" aria-labelledby="home-articles">
          <div class="section-top"><h2 id="home-articles" data-t="guides">Articles</h2><a href="{base}/guides/" data-t="allGuides">All articles</a></div>
          <div class="teasers" lang="en">{article_cards}</div>
        </section>'''
        write(base, language, '/', 'Sugargoo Spreadsheet',
              home.replace('<!--categories-->', categories).replace('<!--products-->', products)
              .replace('<!--home-editorial-->', home_editorial))
        write(base, language, '/categories/', 'Categories | Sugargoo Spreadsheet',
              f'<section class="inner">{localized("Categories", "categories")}<div class="categories">{categories}</div></section>')
        write(base, language, '/catalog/', 'Catalog | Sugargoo Spreadsheet',
              f'<section class="inner"><div class="section-top">{localized("Catalog", "catalog")}<a href="{CATALOG}" data-t="all">All products</a></div><div class="grid">{products}</div></section>')

        for start in range(0, len(FAQ), 6):
            n = start // 6 + 1
            route = '/faq/' if n == 1 else f'/faq/page/{n}/'
            questions = ''.join(
                f'<details class="faq" id="faq-{i}"><summary>{escape(q)}</summary><p>{escape(a)}</p>{official_source(source)}</details>'
                for i, (q, a, source) in enumerate(FAQ[start:start+6], start+1))
            write(base, language, route, 'Sugargoo FAQ | Sugargoo Spreadsheet',
                  f'<section class="inner reading">{localized("FAQ", "faq")}<div class="faq-list" lang="en">{questions}</div>{pagination(base, "/faq/", n, 4)}</section>',
                  'Answers about Sugargoo accounts, seller links, QC, warehouse packing, shipment tracking and refunds.')
        for start in range(0, len(ARTICLES), 5):
            n = start // 5 + 1
            route = '/guides/' if n == 1 else f'/guides/page/{n}/'
            cards = ''.join(teaser(f'{base}/guides/{slug}/', title, description)
                            for slug, title, description, _, _ in ARTICLES[start:start+5])
            write(base, language, route, 'Sugargoo Articles | Sugargoo Spreadsheet',
                  f'<section class="inner reading">{localized("Articles", "guides")}<div class="guide-index" lang="en">{cards}</div>{pagination(base, "/guides/", n, 2)}</section>',
                  'Practical Sugargoo guides for ordering, inspection, shipping and after-sales.')
        for slug, title, description, source, sections in ARTICLES:
            body = ''.join(f'<section><h2>{escape(heading)}</h2><p>{escape(paragraph)}</p></section>' for heading, paragraph in sections)
            write(base, language, f'/guides/{slug}/', f'{title} | Sugargoo Spreadsheet',
                  f'<div class="inner reading"><a class="back" href="{base}/guides/" data-t="allGuides">All articles</a>'
                  f'<article class="guide" lang="en"><h1>{escape(title)}</h1><p class="deck">{escape(description)}</p>{body}{official_source(source)}</article></div>',
                  description)
