from concurrent.futures import ThreadPoolExecutor
from html import unescape
from pathlib import Path
from subprocess import check_output
import json
import re
from urllib.parse import urlencode

from html import escape

LANGUAGES = dict(item.split(':') for item in (
    'en:English zh-CN:简体中文 de:Deutsch es:Español fr:Français it:Italiano pl:Polski '
    'pt:Português ro:Română sv:Svenska nl:Nederlands da:Dansk fi:Suomi el:Ελληνικά '
    'cs:Čeština hu:Magyar bg:Български sk:Slovenčina hr:Hrvatski sl:Slovenščina '
    'lt:Lietuvių lv:Latviešu et:Eesti ga:Gaeilge mt:Malti'
).split())
root = Path('dist')
pages = {}
strings = {}

def key(message):
    return strings.setdefault(str(message), len(strings))

def mark_text(match):
    value = match[2]
    if not re.search('[A-Za-z]', value) or value in ('CNShopper','CNFansSP'):
        return match[0]
    return f'>{match[1]}<span data-message="{key(unescape(value))}">{value}</span>{match[3]}<'


def mark_attribute(match):
    attr, value = match.groups()
    if value == 'CNShopper':
        return match[0]
    return f' {attr}="{value}" data-message-{attr}="{key(unescape(value))}"'


for page in sorted(root.rglob('index.html')):
    html = page.read_text()
    html = re.sub(r'<script>.*?</script>', '', html, flags=re.S)
    html = re.sub(r'<title>(.*?)</title>', lambda m: f'<title data-message-title="{key(unescape(m[1]))}">{m[1]}</title>', html)
    head, body = html.split('<body>', 1)
    body = re.sub(r'>(\s*)([^<>]*?)(\s*)<', mark_text, body)
    body = re.sub(r' (aria-label|placeholder|alt)="([^"]+)"', mark_attribute, body)
    options = ''.join(f'<option value="{code}">{escape(name)}</option>' for code,name in LANGUAGES.items())
    body = re.sub(r'(<select[^>]*>).*?</select>', lambda m: m[1]+options+'</select>', body)
    pages[page] = head+'<body>'+body.replace('</body>', '<script src="/language.js" defer></script></body>')

messages = list(strings)
chunks = []
for index, message in enumerate(messages):
    row = f'QZX{index:04d}XZQ {message}'
    if not chunks or sum(map(len,chunks[-1])) + len(row) > 3400:
        chunks.append([])
    chunks[-1].append(row)

def translate(lang, chunk):
    query = urlencode(dict(client='gtx',sl='en',tl=lang,dt='t',q='\n'.join(chunk) if len(chunk)>1 else chunk[0][11:]))
    raw = check_output(['curl','-fsS','--retry','2','--max-time','28','https://translate.googleapis.com/translate_a/single?'+query])
    answer = ''.join(part[0] or '' for part in json.loads(raw)[0])
    if len(chunk)==1:
        return {int(chunk[0][3:7]):unescape(answer.strip())}
    marker = re.compile(r'QZX\s*(\d{4})\s*XZQ', re.I)
    expected = {int(row[3:7]):row for row in chunk}
    result = {}
    for line in answer.splitlines():
        matches = list(marker.finditer(line))
        if len(matches) == 1:
            result[int(matches[0][1])] = unescape(marker.sub('', line).strip())
    missing = [row for index,row in expected.items() if not result.get(index)]
    if len(missing) == len(chunk):
        midpoint = len(chunk)//2
        return translate(lang,chunk[:midpoint]) | translate(lang,chunk[midpoint:])
    if missing:
        result.update(translate(lang,missing))
    result = {index:result[index] for index in expected}
    return result

locale_dir=root/'locales'
locale_dir.mkdir(exist_ok=True)
with ThreadPoolExecutor(max_workers=16) as pool:
    english_file = locale_dir/'en.json'
    cached = {lang for lang in LANGUAGES if (locale_dir/f'{lang}.json').exists()} if (
        english_file.exists() and json.loads(english_file.read_text()) == messages
    ) else set()
    jobs={(lang,i):pool.submit(translate,lang,chunk) for lang in LANGUAGES if lang!='en' and lang not in cached for i,chunk in enumerate(chunks)}
    for lang in LANGUAGES:
        if lang in cached:
            continue
        output=dict(enumerate(messages)) if lang=='en' else {}
        if lang!='en':
            for i in range(len(chunks)):
                output.update(jobs[lang,i].result())
        assert len(output)==len(messages)
        (locale_dir/f'{lang}.json').write_text(json.dumps([output[i] for i in range(len(messages))],ensure_ascii=False))
        print(lang, len(output), flush=True)
for page, html in pages.items():
    page.write_text(html)
(root/'language.js').write_text(Path('language.js').read_text())
