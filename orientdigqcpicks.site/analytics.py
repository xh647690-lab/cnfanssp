"""Install this domain's GA4 tag into the generated production pages."""
from pathlib import Path

MEASUREMENT_ID = 'G-F90NX8ZZJ9'
TAG = f"""<script async src="https://www.googletagmanager.com/gtag/js?id={MEASUREMENT_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {{ dataLayer.push(arguments); }}
  gtag('js', new Date());
  gtag('config', '{MEASUREMENT_ID}');
</script>"""

for page in Path('dist').rglob('index.html'):
    html = page.read_text(encoding='utf-8')
    if TAG in html:
        continue
    if 'googletagmanager.com' in html or html.count('<head>') != 1:
        raise ValueError(f'Unexpected analytics or HTML in {page}')
    page.write_text(html.replace('<head>', '<head>\n'+TAG, 1), encoding='utf-8')
