from pathlib import Path
from xml.etree.ElementTree import Element, SubElement, tostring

ORIGIN = 'https://joyagoofinds.store'
root = Path('dist')
sitemap = Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for page in sorted(root.rglob('index.html')):
    route = '/' + page.relative_to(root).as_posix().removesuffix('index.html')
    url = ORIGIN + route
    html = page.read_text()
    html = html.replace('<meta name="robots" content="noindex, nofollow">', '')
    canonical = f'<link rel="canonical" href="{url}">'
    if canonical not in html:
        html = html.replace('</head>', f'{canonical}\n</head>')
    page.write_text(html)
    SubElement(SubElement(sitemap, 'url'), 'loc').text = url
(root / 'sitemap.xml').write_bytes(tostring(sitemap, encoding='utf-8', xml_declaration=True))
(root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {ORIGIN}/sitemap.xml\n')
