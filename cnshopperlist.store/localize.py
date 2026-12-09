import json
import re
from concurrent.futures import ThreadPoolExecutor
from html import escape, unescape
from pathlib import Path
from subprocess import check_output

root = Path('dist')
pages = sorted(root.rglob('index.html'))
leaf = re.compile(r'(<(?P<tag>title|a|h1|h2|h3|p|summary)\b[^>]*>)([^<>]+)(</(?P=tag)>)')
image = re.compile(r'(<img\b[^>]*?\balt=")([^"]+)(")')
keys = set()

def mark(match, alt=False):
    start, label, end = match.group(1, 2, 3) if alt else match.group(1, 3, 4)
    if not label.strip() or label == 'CNShopper' or ('data-i=' in start and 'cnfanssp.com/' not in start):
        return match.group()
    if not alt and start.startswith('<title'):
        return f'{start}{label}{end}'
    key = unescape(label)
    keys.add(key)
    attr = 'data-local-alt' if alt else 'data-local'
    escaped = escape(key, quote=True)
    return f'{start}{label}{end} {attr}="{escaped}"' if alt else f'{start[:-1]} {attr}="{escaped}">{label}{end}'

documents = {}
for page in pages:
    html = page.read_text()
    title = unescape(re.search(r'<title>(.*?)</title>', html)[1])
    keys.add(title)
    html = leaf.sub(mark, html)
    html = image.sub(lambda match: mark(match, True), html)
    html = html.replace('<html lang="en">', f'<html lang="en" data-local-title="{escape(title, quote=True)}">')
    documents[page] = html

separator = 'ZXQZXQ'
chunks = [[]]
for key in sorted(keys):
    if sum(len(item) + 8 for item in chunks[-1]) + len(key) > 2200:
        chunks.append([])
    chunks[-1].append(key)

def translate(job):
    lang, texts = job
    target = 'zh-CN' if lang == 'zh' else lang
    query = ('\n'+separator+'\n').join(texts)
    for _ in range(3):
        try:
            body = json.loads(check_output(['curl','-fsSG','--max-time','30','https://translate.googleapis.com/translate_a/single','--data','client=gtx','--data','sl=en','--data',f'tl={target}','--data','dt=t','--data-urlencode','q='+query]))
            values = [item.strip() for item in re.split(r'ZXQ\s*ZXQ', ''.join(part[0] or '' for part in body[0]))]
            if len(values) == len(texts) and all(values):
                return lang, dict(zip(texts, values))
        except (ValueError, OSError, SyntaxError, TypeError, IndexError):
            continue
        except Exception as error:
            print(type(error).__name__, lang, flush=True)
    if len(texts) > 1:
        mid = len(texts)//2
        return lang, translate((lang,texts[:mid]))[1] | translate((lang,texts[mid:]))[1]
    raise RuntimeError(f'Missing {lang} translation for {texts[0]}')

locales = ['zh','de','es','fr'] + [line.split('|')[0] for line in Path('locales.txt').read_text().splitlines()]
catalog = {lang:{} for lang in locales}
with ThreadPoolExecutor(max_workers=12) as pool:
    for lang, values in pool.map(translate, [(lang,chunk) for lang in locales for chunk in chunks]):
        catalog[lang].update(values)
assert all(set(values)==keys for values in catalog.values())
(root/'localized-text.js').write_text('window.localizedText = '+json.dumps(catalog,ensure_ascii=False)+';\n')
for page, html in documents.items():
    html = html.replace('</body>', '''<script src="/localized-text.js"></script><script>
const localizeContent = () => {
 const strings = window.localizedText?.[select.value] ?? {};
 document.querySelectorAll('[data-local]').forEach(node => {
   node.textContent = strings[node.dataset.local] ?? node.dataset.local;
 });
 document.querySelectorAll('[data-local-alt]').forEach(node => {
   node.alt = strings[node.dataset.localAlt] ?? node.dataset.localAlt;
 });
 const title = document.documentElement.dataset.localTitle;
 document.title = strings[title] ?? title;
};
localizeContent();
select.addEventListener('change', localizeContent);
</script></body>''')
    page.write_text(html)
print(f'{len(keys)} text keys across {len(locales)+1} languages and {len(pages)} pages',flush=True)
