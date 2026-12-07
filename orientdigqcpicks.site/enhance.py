from pathlib import Path
from html import escape
import re
from editorial import editorial_pages

def install():
    dist = Path('dist')
    # Use the same typography, navigation and brand across the page types.
    template = Path('index.template').read_text()
    style = re.search(r'<style>(.*?)</style>',template,re.S).group(1)
    style += """
.brand img{display:block;width:145px;height:43px;object-fit:contain}
.page{width:min(720px,100%);margin:36px auto 42px;background:white;border:1px solid #dbe2d6;border-radius:18px;padding:clamp(18px,4vw,36px)}
.page h1{font-size:clamp(2rem,5vw,3.5rem);line-height:1.05;letter-spacing:-.05em}
.page p{line-height:1.55}.page .intro{font-weight:700}.page p>a,.page>a{text-decoration:underline}
.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.tiles a,details{background:#fff;border:1px solid #dbe2d6;border-radius:10px;padding:10px 12px}
.page .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.answers{display:grid;gap:7px;margin-top:13px}
summary{cursor:pointer;font-weight:650}.answers p{margin:8px 0 2px}
@media(max-width:540px){header nav{flex-wrap:wrap;gap:12px}.page{margin:18px auto 25px}.compact img{max-height:120px}.compact .card{padding:9px}.tiles{grid-template-columns:1fr}.page .tiles{grid-template-columns:1fr}.brand img{width:124px;height:38px}}
"""
    names={'en':('Guides','FAQ','Read the source'),'zh':('文章指南','常见问题','查看来源'),
           'es':('Guías','Preguntas frecuentes','Consultar la fuente'),'fr':('Guides','FAQ','Consulter la source'),
           'de':('Ratgeber','FAQ','Quelle lesen'),'pt':('Guias','Perguntas frequentes','Consultar a fonte')}
    for line in Path('locales.txt').read_text().splitlines():
        code, *fields = line.split('|')
        names[code] = fields[-3], fields[-2], ''
    translations = {'en': Path('.')}
    translations.update({p.name:p for p in Path('translations').iterdir()
                         if (p/'faq.txt').is_file() and (p/'guides.txt').is_file()})
    original = [dist/'index.html'] + [dist/code/'index.html' for code in names if code != 'en']
    prefixes = {code: '/' if code == 'en' else f'/{code}/' for code in names}
    def options(html, route):
        return re.sub(r'<option value="([^"]+)"',
                      lambda match: f'<option value="{match[1]}{route}"', html)
    for path in original:
        code = 'en' if path.parent == dist else path.parent.name
        prefix = prefixes[code]
        guides_name, faq_name, source_name = names[code]
        if not source_name and code in translations:
            source_name = (translations[code] / "source.txt").read_text().strip()
        source_name = source_name or names['en'][2]
        html = path.read_text()
        html = html.replace('<style>', '<link rel="icon" type="image/png" href="/brand/site.ico"><style>'+style)
        html = html.replace('<a class="brand" href="#top">Orient<b>Dig</b></a>',
            f'<a class="brand" href="{prefix}"><img src="/brand/logo.png" alt="OrientDig"></a>')
        html = html.replace('href="#catalog"',f'href="{prefix}catalog/"').replace('href="#categories"',f'href="{prefix}categories/"')
        html = html.replace('</nav>',f'<a href="{prefix}faq/">{escape(faq_name)}</a><a href="{prefix}guides/">{escape(guides_name)}</a></nav>')
        def render(route, title, body):
            target = dist/route.strip('/')
            target.mkdir(parents=True,exist_ok=True)
            output = re.sub(r'<main>.*?</main>',lambda _:f'<main>{body}</main>',html,flags=re.S)
            output = re.sub(r'<title>.*?</title>',lambda _:f'<title>{escape(title)} · OrientDig</title>',output)
            (target/'index.html').write_text(options(output,route.removeprefix(prefix)))
        for slug in ('categories','catalog'):
            section=re.search(fr'<section class="section" id="{slug}">.*?</section>',html,re.S).group()
            heading=re.search(r'<h2>(.*?)</h2>',section).group(1)
            section=section.replace('<h2>','<h1>').replace('</h2>','</h1>')
            if slug=='catalog':
                section=section.replace('class="grid"','class="grid compact"')
            render(prefix+slug+'/', heading, section)
        content_lang = code if code in translations else 'en'
        def render_editorial(route, title, body):
            inner = f'<h1>{escape(title)}</h1>{body}'
            render(route, title, f'<div class="page" lang="{content_lang}">{inner}</div>')
        faq_tiles, guide_tiles = editorial_pages(
            render_editorial, translations[content_lang], prefix, faq_name, guides_name, source_name)
        sections=f'<section class="section"><h2><a href="{prefix}faq/">{escape(faq_name)}</a></h2><div lang="{content_lang}">{faq_tiles}</div></section><section class="section"><h2><a href="{prefix}guides/">{escape(guides_name)}</a></h2><div lang="{content_lang}">{guide_tiles}</div></section>'
        path.write_text(options(html.replace('</main>',sections+'</main>'),''))

if __name__=='__main__':
    install()
