const rows = {
  en: 'Home|Guides|Latest FAQs|Latest guides|Sources',
  zh: '首页|购买指南|最新常见问题|最新指南|资料来源',
  de: 'Startseite|Ratgeber|Neueste Fragen|Neueste Ratgeber|Quellen',
  es: 'Inicio|Guías|Preguntas recientes|Últimas guías|Fuentes',
  fr: 'Accueil|Guides|Questions récentes|Derniers guides|Sources',
  it: 'Inizio|Guide|Ultime domande|Ultime guide|Fonti',
  pt: 'Início|Guias|Perguntas recentes|Últimos guias|Fontes',
  nl: 'Home|Gidsen|Recente vragen|Nieuwste gidsen|Bronnen',
  pl: 'Start|Poradniki|Najnowsze pytania|Najnowsze poradniki|Źródła',
  ro: 'Acasă|Ghiduri|Întrebări recente|Ghiduri noi|Surse',
  sv: 'Hem|Guider|Senaste frågorna|Senaste guiderna|Källor',
  da: 'Forside|Guider|Nyeste spørgsmål|Nyeste guider|Kilder',
  fi: 'Etusivu|Oppaat|Uusimmat kysymykset|Uusimmat oppaat|Lähteet',
  cs: 'Domů|Průvodci|Nejnovější dotazy|Nejnovější průvodci|Zdroje',
  sk: 'Domov|Príručky|Najnovšie otázky|Najnovšie príručky|Zdroje',
  hu: 'Kezdőlap|Útmutatók|Legújabb kérdések|Legújabb útmutatók|Források',
  hr: 'Početna|Vodiči|Najnovija pitanja|Najnoviji vodiči|Izvori',
  el: 'Αρχική|Οδηγοί|Νεότερες ερωτήσεις|Νεότεροι οδηγοί|Πηγές',
  ja: 'ホーム|ガイド|最新の質問|最新のガイド|出典',
  ko: '홈|가이드|최신 질문|최신 가이드|출처',
  tr: 'Ana Sayfa|Rehberler|Son sorular|Son rehberler|Kaynaklar',
  id: 'Beranda|Panduan|Pertanyaan terbaru|Panduan terbaru|Sumber',
};
const keys = ['home', 'guides', 'recentFaq', 'recentGuides', 'sources'];
export const navigation = Object.fromEntries(Object.entries(rows).map(([code, copy]) =>
  [code, Object.fromEntries(copy.split('|').map((text, index) => [keys[index], text]))]
));
