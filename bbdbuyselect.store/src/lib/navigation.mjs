const rows = {
 en:['Home','Guides','Sources'], 'zh-CN':['首页','购物指南','参考来源'], de:['Startseite','Ratgeber','Quellen'],
 es:['Inicio','Guías','Fuentes'], fr:['Accueil','Guides','Sources'], it:['Home','Guide','Fonti'],
 pt:['Início','Guias','Fontes'], nl:['Home','Gidsen','Bronnen'], pl:['Strona główna','Poradniki','Źródła'],
 ro:['Acasă','Ghiduri','Surse'], sv:['Startsida','Guider','Källor'], da:['Forside','Vejledninger','Kilder'],
 fi:['Etusivu','Oppaat','Lähteet'], el:['Αρχική','Οδηγοί','Πηγές'], cs:['Úvod','Průvodci','Zdroje'],
 hu:['Kezdőlap','Útmutatók','Források'], bg:['Начало','Ръководства','Източници'], sk:['Úvod','Príručky','Zdroje'],
 hr:['Početna','Vodiči','Izvori'], tr:['Ana sayfa','Rehberler','Kaynaklar'], ja:['ホーム','ガイド','参考資料'], ko:['홈','가이드','출처'],
};
const faq = {
  en:'FAQ', 'zh-CN':'常见问题', de:'Häufige Fragen', es:'Preguntas frecuentes', fr:'Questions fréquentes',
  it:'Domande frequenti', pt:'Perguntas frequentes', nl:'Veelgestelde vragen', pl:'Częste pytania',
  ro:'Întrebări frecvente', sv:'Vanliga frågor', da:'Ofte stillede spørgsmål', fi:'Usein kysytyt kysymykset',
  el:'Συχνές ερωτήσεις', cs:'Časté dotazy', hu:'Gyakori kérdések', bg:'Често задавани въпроси',
  sk:'Časté otázky', hr:'Česta pitanja', tr:'Sık sorulan sorular', ja:'よくある質問', ko:'자주 묻는 질문',
};
export const navigation = Object.fromEntries(Object.entries(rows).map(([code,[home,guides,sources]]) => [code,{home,guides,sources,faq:faq[code]}]));
