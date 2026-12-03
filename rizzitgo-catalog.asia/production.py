from pathlib import Path

site = 'https://rizzitgo-catalog.asia'
dist = Path('dist')
urls = []
for page in sorted(dist.rglob('index.html')):
    route = page.parent.relative_to(dist).as_posix()
    url = site + ('/' if route == '.' else f'/{route}/')
    urls.append(url)
    markup = page.read_text().replace('<meta name="robots" content="noindex">', f'<link rel="canonical" href="{url}">')
    page.write_text(markup)
entries = ''.join(f'  <url><loc>{url}</loc></url>\n' for url in urls)
(dist / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '</urlset>\n')
(dist / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {site}/sitemap.xml\n')
