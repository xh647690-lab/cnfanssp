"""Prepare the public HTML and sitemap after building the preview."""
from pathlib import Path
from xml.etree import ElementTree as ET
import re

ORIGIN = 'https://orientdigqcpicks.site'
DIST = Path('dist')
SITEMAP = 'http://www.sitemaps.org/schemas/sitemap/0.9'
ROBOTS_META = '<meta name="robots" content="noindex,nofollow">'
ET.register_namespace('', SITEMAP)
urlset = ET.Element(f'{{{SITEMAP}}}urlset')

for page in sorted(DIST.rglob('index.html')):
    route = page.parent.relative_to(DIST).parts
    location = ORIGIN + '/' + '/'.join(route) + ('/' if route else '')
    html = page.read_text()
    language = re.search(r'<html lang="([^"]+)"', html)[1]
    editorial_language = re.search(r'<div class="page" lang="([^"]+)"', html)
    if editorial_language and editorial_language[1] != language:
        continue
    assert ROBOTS_META in html, page
    page.write_text(html.replace(ROBOTS_META, f'<link rel="canonical" href="{location}">', 1))
    entry = ET.SubElement(urlset, f'{{{SITEMAP}}}url')
    ET.SubElement(entry, f'{{{SITEMAP}}}loc').text = location

ET.ElementTree(urlset).write(DIST / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
(DIST / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {ORIGIN}/sitemap.xml\n')
print(f'{len(urlset)} sitemap URLs for {ORIGIN}')

import analytics
