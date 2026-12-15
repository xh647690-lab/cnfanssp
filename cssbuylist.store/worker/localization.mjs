function localizePage(response, cookie) {
  const code = cookie?.split(';').map(value => value.trim()).find(value => value.startsWith(localeCookie + '='))?.slice(localeCookie.length + 1);
  if (!code || code === 'en' || !Object.hasOwn(locales, code)) return response;
  const { translations, categoryLabels } = getLocalization(code, editorialDictionaries[code]);
  return new HTMLRewriter()
    .on('html', { element(node) { node.setAttribute('lang', code); } })
    .on('[data-t]', { element(node) { node.setInnerContent(translations[node.getAttribute('data-t')]); } })
    .on('[data-label]', { element(node) { node.setAttribute('aria-label', translations[node.getAttribute('data-label')]); } })
    .on('[data-category]', { element(node) { node.setInnerContent(categoryLabels[Number(node.getAttribute('data-category'))]); } })
    .on('[data-placeholder]', { element(node) { node.setAttribute('placeholder', translations[node.getAttribute('data-placeholder')]); } })
    .on('[data-product-name]', {
      element(node) {
        const name = localizeProduct(node.getAttribute('data-product-name'), categoryLabels, code);
        if (node.tagName === 'img') node.setAttribute('alt', name);
        else if (node.hasAttribute('aria-label')) node.setAttribute('aria-label', name);
        else node.setInnerContent(name);
      },
    })
    .on('title[data-page-title]', {
      element(node) { node.setInnerContent(localizedTitle(code, node.getAttribute('data-page-title'), translations)); },
    })
    .on('meta[data-t-content]', {
      element(node) { node.setAttribute('content', translations[node.getAttribute('data-t-content')]); },
    })
    .on('#language', { element(node) {
      node.setAttribute('aria-label', translations.choose);
      node.setInnerContent(Object.entries(locales).map(([value,[name]]) =>
        '<option value="' + value + '" lang="' + value + '"' + (value === code ? ' selected' : '') + '>' + name + '</option>'
      ).join(''), { html:true });
    } })
    .transform(response);
}
