export const labels = {
  en: ['Home','Guides','Sources','Read guide','Back to guides','Back to FAQ','This article is currently shown in English.'],
  zh: ['首页','指南','参考来源','阅读指南','返回指南','返回常见问题','此篇文章目前显示英文。'],
  de: ['Startseite','Ratgeber','Quellen','Ratgeber lesen','Alle Ratgeber','Zurück zu den Fragen','Dieser Beitrag wird derzeit auf Englisch angezeigt.'],
  es: ['Inicio','Guías','Fuentes','Leer guía','Volver a las guías','Volver a las preguntas','Este artículo se muestra en inglés.'],
  fr: ['Accueil','Guides','Sources','Lire le guide','Retour aux guides','Retour aux questions','Cet article est actuellement affiché en anglais.'],
  it: ['Home','Guide','Fonti','Leggi la guida','Torna alle guide','Torna alle domande','Questo articolo è visualizzato in inglese.'],
  pt: ['Início','Guias','Fontes','Ler guia','Voltar aos guias','Voltar às perguntas','Este artigo está a ser apresentado em inglês.'],
  nl: ['Startpagina','Gidsen','Bronnen','Lees de gids','Terug naar de gidsen','Terug naar de vragen','Dit artikel wordt momenteel in het Engels weergegeven.'],
  pl: ['Start','Poradniki','Źródła','Czytaj poradnik','Wróć do poradników','Wróć do pytań','Ten artykuł jest wyświetlany po angielsku.'],
  ro: ['Acasă','Ghiduri','Surse','Citește ghidul','Înapoi la ghiduri','Înapoi la întrebări','Acest articol este afișat în limba engleză.'],
  sv: ['Hem','Guider','Källor','Läs guiden','Tillbaka till guider','Tillbaka till frågorna','Artikeln visas på engelska.'],
  da: ['Forside','Guider','Kilder','Læs guiden','Tilbage til guiderne','Tilbage til spørgsmålene','Artiklen vises på engelsk.'],
  fi: ['Etusivu','Oppaat','Lähteet','Lue opas','Takaisin oppaisiin','Takaisin kysymyksiin','Artikkeli näytetään englanniksi.'],
  el: ['Αρχική','Οδηγοί','Πηγές','Διαβάστε τον οδηγό','Πίσω στους οδηγούς','Πίσω στις ερωτήσεις','Το άρθρο προβάλλεται στα αγγλικά.'],
  cs: ['Úvod','Průvodci','Zdroje','Přečíst průvodce','Zpět na průvodce','Zpět na dotazy','Článek se nyní zobrazuje anglicky.'],
  hu: ['Kezdőlap','Útmutatók','Források','Útmutató olvasása','Vissza az útmutatókhoz','Vissza a kérdésekhez','A cikk jelenleg angolul látható.'],
  bg: ['Начало','Ръководства','Източници','Прочетете ръководството','Към ръководствата','Към въпросите','Статията в момента се показва на английски.'],
  sk: ['Domov','Sprievodcovia','Zdroje','Prečítať sprievodcu','Späť na sprievodcov','Späť na otázky','Tento článok je zobrazený v angličtine.'],
  hr: ['Početna','Vodiči','Izvori','Pročitaj vodič','Natrag na vodiče','Natrag na pitanja','Članak se trenutačno prikazuje na engleskom.'],
  tr: ['Ana sayfa','Rehberler','Kaynaklar','Rehberi oku','Rehberlere dön','Sorulara dön','Bu makale şu anda İngilizce gösteriliyor.'],
  ja: ['ホーム','ガイド','出典','ガイドを読む','ガイド一覧へ','質問一覧へ','この記事は現在、英語で表示されています。'],
  ar: ['الرئيسية','الأدلة','المصادر','اقرأ الدليل','العودة إلى الأدلة','العودة إلى الأسئلة','يُعرض هذا المقال حاليًا باللغة الإنجليزية.']
};

const keys = ['home','guides','sources','readGuide','backGuides','backFaq','fallback'];
export const editorialUi = Object.fromEntries(Object.entries(labels).map(([locale, words]) => [
  locale, Object.fromEntries(keys.map((key, index) => [key, words[index]]))
]));
