const rows = {
  en: 'FAQ|Guides|All questions|All guides|Sources',
  zh: '常见问题|代购指南|查看全部问题|查看全部指南|参考资料',
  de: 'Häufige Fragen|Ratgeber|Alle Fragen|Alle Ratgeber|Quellen',
  es: 'Preguntas frecuentes|Guías|Todas las preguntas|Todas las guías|Fuentes',
  fr: 'Questions fréquentes|Guides|Toutes les questions|Tous les guides|Sources',
  it: 'Domande frequenti|Guide|Tutte le domande|Tutte le guide|Fonti',
  pt: 'Perguntas frequentes|Guias|Todas as perguntas|Todos os guias|Fontes',
  pl: 'Częste pytania|Poradniki|Wszystkie pytania|Wszystkie poradniki|Źródła',
  nl: 'Veelgestelde vragen|Gidsen|Alle vragen|Alle gidsen|Bronnen',
  sv: 'Vanliga frågor|Guider|Alla frågor|Alla guider|Källor',
  da: 'Ofte stillede spørgsmål|Vejledninger|Alle spørgsmål|Alle vejledninger|Kilder',
  fi: 'Usein kysytyt kysymykset|Oppaat|Kaikki kysymykset|Kaikki oppaat|Lähteet',
  ro: 'Întrebări frecvente|Ghiduri|Toate întrebările|Toate ghidurile|Surse',
  el: 'Συχνές ερωτήσεις|Οδηγοί|Όλες οι ερωτήσεις|Όλοι οι οδηγοί|Πηγές',
  cs: 'Časté dotazy|Návody|Všechny dotazy|Všechny návody|Zdroje',
  hu: 'Gyakori kérdések|Útmutatók|Összes kérdés|Összes útmutató|Források',
  bg: 'Често задавани въпроси|Ръководства|Всички въпроси|Всички ръководства|Източници',
  sk: 'Časté otázky|Návody|Všetky otázky|Všetky návody|Zdroje',
  hr: 'Česta pitanja|Vodiči|Sva pitanja|Svi vodiči|Izvori',
  sl: 'Pogosta vprašanja|Vodniki|Vsa vprašanja|Vsi vodniki|Viri',
  ja: 'よくある質問|ガイド|すべての質問|すべてのガイド|出典',
  ko: '자주 묻는 질문|가이드|모든 질문|모든 가이드|출처',
  uk: 'Поширені запитання|Посібники|Усі запитання|Усі посібники|Джерела',
  tr: 'Sık sorulan sorular|Rehberler|Tüm sorular|Tüm rehberler|Kaynaklar',
};
export const resourceCopy = Object.fromEntries(Object.entries(rows).map(([language, row]) => {
  const [faq, guides, allFaq, allGuides, sources] = row.split('|');
  return [language, { faq, guides, allFaq, allGuides, sources }];
}));
