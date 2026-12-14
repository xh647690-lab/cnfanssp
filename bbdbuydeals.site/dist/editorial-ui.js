const keys = 'home catalog faq guides view sources ordering warehouse shipping allGuides'.split(' ');

const labels = {
  en: 'Home|Catalog|FAQ|Guides|View all|Sources|Orders & account|Warehouse & QC|Shipping|All guides',
  'zh-CN': '首页|商品目录|常见问题|购物指南|查看全部|资料来源|下单与账户|仓储与验货|国际运输|全部指南',
  es: 'Inicio|Catálogo|Preguntas frecuentes|Guías|Ver todo|Fuentes|Pedidos y cuenta|Almacén e inspección|Envíos|Todas las guías',
  fr: 'Accueil|Catalogue|FAQ|Guides|Tout voir|Sources|Commandes et compte|Entrepôt et contrôle|Livraison|Tous les guides',
  de: 'Startseite|Katalog|Häufige Fragen|Ratgeber|Alle ansehen|Quellen|Bestellungen und Konto|Lager und Prüfung|Versand|Alle Ratgeber',
  it: 'Home|Catalogo|Domande frequenti|Guide|Vedi tutto|Fonti|Ordini e account|Magazzino e controllo|Spedizione|Tutte le guide',
  pt: 'Início|Catálogo|Perguntas frequentes|Guias|Ver tudo|Fontes|Encomendas e conta|Armazém e inspeção|Envio|Todos os guias',
  nl: 'Start|Catalogus|Veelgestelde vragen|Gidsen|Alles bekijken|Bronnen|Bestellingen en account|Magazijn en controle|Verzending|Alle gidsen',
  pl: 'Strona główna|Katalog|Częste pytania|Poradniki|Zobacz wszystko|Źródła|Zamówienia i konto|Magazyn i kontrola|Wysyłka|Wszystkie poradniki',
  ro: 'Acasă|Catalog|Întrebări frecvente|Ghiduri|Vezi tot|Surse|Comenzi și cont|Depozit și verificare|Expediere|Toate ghidurile',
  sv: 'Hem|Katalog|Vanliga frågor|Guider|Visa alla|Källor|Beställningar och konto|Lager och kontroll|Frakt|Alla guider',
  da: 'Forside|Katalog|Ofte stillede spørgsmål|Vejledninger|Se alle|Kilder|Ordrer og konto|Lager og kontrol|Forsendelse|Alle vejledninger',
  fi: 'Etusivu|Luettelo|Usein kysyttyä|Oppaat|Näytä kaikki|Lähteet|Tilaukset ja tili|Varasto ja tarkastus|Toimitus|Kaikki oppaat',
  cs: 'Úvod|Katalog|Časté otázky|Průvodci|Zobrazit vše|Zdroje|Objednávky a účet|Sklad a kontrola|Doprava|Všechny průvodce',
  sk: 'Domov|Katalóg|Časté otázky|Sprievodcovia|Zobraziť všetko|Zdroje|Objednávky a účet|Sklad a kontrola|Doprava|Všetci sprievodcovia',
  hu: 'Kezdőlap|Katalógus|Gyakori kérdések|Útmutatók|Összes megtekintése|Források|Rendelések és fiók|Raktár és ellenőrzés|Szállítás|Összes útmutató',
  el: 'Αρχική|Κατάλογος|Συχνές ερωτήσεις|Οδηγοί|Δείτε όλα|Πηγές|Παραγγελίες και λογαριασμός|Αποθήκη και έλεγχος|Αποστολή|Όλοι οι οδηγοί',
  hr: 'Početna|Katalog|Česta pitanja|Vodiči|Prikaži sve|Izvori|Narudžbe i račun|Skladište i kontrola|Dostava|Svi vodiči',
  bg: 'Начало|Каталог|Чести въпроси|Ръководства|Вижте всичко|Източници|Поръчки и профил|Склад и проверка|Доставка|Всички ръководства',
  lt: 'Pradžia|Katalogas|Dažniausi klausimai|Vadovai|Peržiūrėti viską|Šaltiniai|Užsakymai ir paskyra|Sandėlis ir patikra|Siuntimas|Visi vadovai',
  lv: 'Sākums|Katalogs|Biežākie jautājumi|Ceļveži|Skatīt visu|Avoti|Pasūtījumi un konts|Noliktava un pārbaude|Piegāde|Visi ceļveži',
  et: 'Avaleht|Kataloog|Korduma kippuvad küsimused|Juhendid|Vaata kõiki|Allikad|Tellimused ja konto|Ladu ja kontroll|Tarne|Kõik juhendid',
};

export function editorialUI(code) {
  const values = labels[code].split('|');
  return Object.fromEntries(keys.map((key, index) => [key, values[index]]));
}
