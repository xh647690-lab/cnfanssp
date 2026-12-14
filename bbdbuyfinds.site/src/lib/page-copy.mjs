const dictionaries = import.meta.glob('./locales/*.json', {eager:true, import:'default'});

export function pageCopy(keys) {
  const locales = {};
  if (!keys.length) return locales;
  for (const [path,dictionary] of Object.entries(dictionaries)) {
    const locale = path.split('/').at(-1).replace('.json','');
    locales[locale] = Object.fromEntries(keys.map(key => {
      const value = dictionary[key];
      if (!value) throw new Error('Missing ' + locale + ' translation for ' + key);
      return [key,value];
    }));
  }
  return locales;
}
