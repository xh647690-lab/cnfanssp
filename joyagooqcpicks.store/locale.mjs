import { baseLocales, baseCategories, baseEditorLabels } from './locale-base.mjs';
import { translations } from './translations.mjs';

// Short navigation labels are reviewed separately from the translated prose.
const navigation = {
  it: ['Catalogo', 'Categorie', 'Registrati', 'Cerca', 'Domande frequenti', 'Guide all’acquisto'],
  pl: ['Katalog', 'Kategorie', 'Zarejestruj się', 'Szukaj', 'Najczęstsze pytania', 'Poradniki zakupowe'],
  pt: ['Catálogo', 'Categorias', 'Registar', 'Pesquisar', 'Perguntas frequentes', 'Guias de compras'],
  ro: ['Catalog', 'Categorii', 'Înregistrare', 'Caută', 'Întrebări frecvente', 'Ghiduri de cumpărături'],
  sv: ['Katalog', 'Kategorier', 'Registrera dig', 'Sök', 'Vanliga frågor', 'Köpguider'],
  nl: ['Catalogus', 'Categorieën', 'Registreren', 'Zoeken', 'Veelgestelde vragen', 'Koopgidsen'],
  da: ['Katalog', 'Kategorier', 'Opret konto', 'Søg', 'Ofte stillede spørgsmål', 'Købsguider'],
  fi: ['Tuoteluettelo', 'Kategoriat', 'Rekisteröidy', 'Hae', 'Usein kysytyt kysymykset', 'Osto-oppaat'],
  el: ['Κατάλογος', 'Κατηγορίες', 'Εγγραφή', 'Αναζήτηση', 'Συχνές ερωτήσεις', 'Οδηγοί αγορών'],
  cs: ['Katalog', 'Kategorie', 'Registrace', 'Hledat', 'Časté otázky', 'Nákupní průvodci'],
  hu: ['Katalógus', 'Kategóriák', 'Regisztráció', 'Keresés', 'Gyakori kérdések', 'Vásárlási útmutatók'],
  bg: ['Каталог', 'Категории', 'Регистрация', 'Търсене', 'Често задавани въпроси', 'Ръководства за пазаруване'],
  sk: ['Katalóg', 'Kategórie', 'Registrácia', 'Hľadať', 'Časté otázky', 'Nákupné príručky'],
  hr: ['Katalog', 'Kategorije', 'Registracija', 'Pretraži', 'Česta pitanja', 'Vodiči za kupnju'],
  sl: ['Katalog', 'Kategorije', 'Registracija', 'Iskanje', 'Pogosta vprašanja', 'Nakupovalni vodiči'],
  lt: ['Katalogas', 'Kategorijos', 'Registruotis', 'Ieškoti', 'Dažniausiai užduodami klausimai', 'Pirkimo vadovai'],
  lv: ['Katalogs', 'Kategorijas', 'Reģistrēties', 'Meklēt', 'Biežāk uzdotie jautājumi', 'Iepirkšanās ceļveži'],
  et: ['Kataloog', 'Kategooriad', 'Registreeru', 'Otsi', 'Korduma kippuvad küsimused', 'Ostujuhendid'],
  ga: ['Catalóg', 'Catagóirí', 'Cláraigh', 'Cuardaigh', 'Ceisteanna coitianta', 'Treoracha siopadóireachta'],
  mt: ['Katalgu', 'Kategoriji', 'Irreġistra', 'Fittex', 'Mistoqsijiet frekwenti', 'Gwidi tax-xiri'],
};

const spreadsheetTitles = {
  it: 'Elenco prodotti JoyaGoo', pl: 'Arkusz produktów JoyaGoo', pt: 'Lista de produtos JoyaGoo',
  ro: 'Lista de produse JoyaGoo', sv: 'JoyaGoo produktlista', nl: 'JoyaGoo-productlijst',
  da: 'JoyaGoo-produktliste', fi: 'JoyaGoo-tuotelista', el: 'Λίστα προϊόντων JoyaGoo',
  cs: 'Přehled produktů JoyaGoo', hu: 'JoyaGoo terméklista', bg: 'Списък с продукти на JoyaGoo',
  sk: 'Zoznam produktov JoyaGoo', hr: 'JoyaGoo popis proizvoda', sl: 'Seznam izdelkov JoyaGoo',
  lt: 'JoyaGoo prekių sąrašas', lv: 'JoyaGoo preču saraksts', et: 'JoyaGoo toodete nimekiri',
  ga: 'Liosta táirgí JoyaGoo', mt: 'Lista tal-prodotti ta’ JoyaGoo',
};

function navigationLabels(code, strings) {
  const labels = [strings.name, ...strings.ui];
  const reviewed = navigation[code];
  if (reviewed) [labels[1], labels[2], labels[3], labels[8]] = reviewed;
  if (spreadsheetTitles[code]) labels[4] = spreadsheetTitles[code];
  return baseLocales[code] ?? labels;
}

const editorLabelIndices = [0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13];
export const locales = {
  en: baseLocales.en,
  ...Object.fromEntries(Object.entries(translations).map(([code, strings]) => [
    code, navigationLabels(code, strings),
  ])),
  zh: baseLocales.zh,
};
export const categoryLabels = {
  ...Object.fromEntries(Object.entries(translations).map(([code, strings]) => [code, strings.categories])),
  ...baseCategories,
};
function articleLabels(code, strings) {
  const labels = Object.fromEntries(editorLabelIndices.map((index, i) => [index, strings.editor[i]]));
  const reviewed = navigation[code];
  if (reviewed) [labels[0], labels[1]] = reviewed.slice(4);
  return labels;
}

export const editorLabels = {
  ...Object.fromEntries(Object.entries(translations).map(([code, strings]) => [code, articleLabels(code, strings)])),
  ...baseEditorLabels,
};
export const localized = translations;
export const textEscape = (value = '') => value.replace(/[&<>"']/g, char => (
  {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]
));
