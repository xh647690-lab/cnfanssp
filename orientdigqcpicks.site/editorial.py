from html import escape
from pathlib import Path

def lines(filename):
    return Path(filename).read_text().strip().splitlines()

def guides(folder):
    entries = lines(folder / 'guides.txt')
    assert len(entries) % 5 == 0
    return [(tuple(entries[i].split('|')), entries[i+1:i+4], entries[i+4])
            for i in range(0, len(entries), 5)]

def faqs(folder):
    groups = []
    for line in lines(folder / 'faq.txt'):
        key, value = line.split('|')
        if key.isascii() and key.isalpha() and key.islower():
            groups.append((key, value, []))
        else:
            groups[-1][2].append((key, value))
    return groups

def tiles(items):
    return '<div class="tiles">' + ''.join(f'<a href="{href}">{escape(title)}</a>' for href,title in items) + '</div>'

def editorial_pages(render, folder, prefix, faq_label, guides_label, source_label):
    group_data = faqs(folder)
    guide_data = guides(folder)
    faq_url = prefix + 'faq/'
    guides_url = prefix + 'guides/'
    render(faq_url, faq_label, tiles((f'{faq_url}{slug}/', title) for slug,title,_ in group_data))
    for slug,title,items in group_data:
        body = '<div class="answers">' + ''.join(
            f'<details id="q{i}"><summary>{escape(q)}</summary><p>{escape(a)}</p></details>'
            for i,(q,a) in enumerate(items,1)) + '</div>'
        render(f'{faq_url}{slug}/', title, f'<a href="{faq_url}">{escape(faq_label)}</a>' + body +
            f'<p><a href="{guides_url}">{escape(guides_label)}</a></p>' +
            '<script>const item=document.getElementById(location.hash.slice(1));if(item?.tagName==="DETAILS")item.open=true;</script>')
    render(guides_url, guides_label, tiles((f'{guides_url}{slug}/', title) for (slug,title,_),_,_ in guide_data))
    for (slug,title,intro),paras,source in guide_data:
        body = f'<a href="{guides_url}">{escape(guides_label)}</a><p class="intro">{escape(intro)}</p>'
        body += ''.join(f'<p>{escape(p)}</p>' for p in paras)
        body += f'<p><a href="{escape(source,quote=True)}">{escape(source_label)}</a></p>'
        render(f'{guides_url}{slug}/', title, body)
    return (
        tiles((f'{faq_url}{slug}/#q{i}', q) for slug,_,items in group_data[-1:] for i,(q,_) in list(enumerate(items,1))[-3:][::-1]),
        tiles((f'{guides_url}{slug}/', title) for (slug,title,_),_,_ in guide_data[-3:][::-1])
    )
