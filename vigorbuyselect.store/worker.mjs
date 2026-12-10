const faq = [
['find-product','How do I find a product?','Enter the product name or original item ID and open the matching CNFansSP result. Compare the seller link before ordering.'],
['product-source','Where do these products and photos come from?','This catalog reads product listings and photo URLs directly from CNFansSP. Follow View details to see the source record.'],
['jersey-id','Which listing matches ID 7632511460?','CNFansSP lists it as Jersey-60. The Weidian item ID is 7632511460 and the CNFansSP detail page is 6667.html.'],
['spreadsheet','What is a VigorBuy spreadsheet?','It is a catalog of seller listings you can browse before opening the same listing with VigorBuy.'],
['categories','Where do category links lead?','Each opens the matching CNFansSP category, such as Shoes or Jersey.'],
['register','Where do I register for VigorBuy?','Use the Register link in the header to open the VigorBuy registration route.'],
['weidian','How do I open a Weidian item?','Copy the original Weidian listing URL and paste it into VigorBuy. Confirm that the item ID matches.'],
['taobao','Can I use a Taobao link?','Paste the full Taobao item URL into VigorBuy and check what the platform imports before selecting an option.'],
['1688','What should I check on a 1688 listing?','Check the quantity requirement and whether the shown price applies to your order size.'],
['unavailable','Why might a product fail to import?','Open the original seller page to check whether it is still live. If it works there, copy the full URL and retry on VigorBuy.'],
['price','Is the catalog price the final amount?','Check the selected variant on VigorBuy and review the order total. International shipping is a separate part of the cost.'],
['size','How do I choose a size?','Compare the seller chart with a garment you own, using the same measuring points and units.'],
['options','How do I verify color and style?','Check the seller’s option name and thumbnail together. Save the variant you selected so you can compare it with warehouse photos.'],
['qc','What are warehouse QC photos?','They are images of the item received at the agent warehouse. Compare them with your order before dispatch.'],
['qc-missing','What if a QC photo misses an important detail?','Check whether you can request another photo. Describe the area or measurement you need to see.'],
['qc-issue','What if a QC photo shows the wrong item?','Save the photo and original order selection, then contact support while the item is still at the warehouse.'],
['estimate','What goes into a shipping estimate?','Use your destination and estimated packed weight and dimensions. Check the carrier quote once your parcel is packed.'],
['weight','What is volumetric weight?','It is an estimate based on package dimensions. A shipping line may use it to calculate the charge.'],
['combine','Should I consolidate warehouse items?','Compare separate and combined parcel quotes. Check each route’s limits before combining bulky or restricted items.'],
['tracking','Where do I check parcel tracking?','Open the parcel record in your VigorBuy account. Once a tracking number appears, check it with the named carrier.'],
['returns','Can I request a return?','Check the order’s current return options and the seller’s conditions. Ask support about the deadline and charges before approving shipment.'],
['coupons','How do I check whether a coupon applies?','Check your VigorBuy account for the coupon’s expiry, minimum spend and eligible charges, then verify it appears in the total before paying.']
];

const guides = [
['vigorbuy-spreadsheet','How to use a VigorBuy spreadsheet','VigorBuy spreadsheet, CNFansSP catalog, product ID',
'Start with the product name or original seller item ID. For Jersey-60, the Weidian identifier is 7632511460. Searching the catalog by name is a useful fallback when an ID search does not return a result.',
'Open CNFansSP details to inspect the listing and follow the original seller link. Keep the product ID alongside the seller URL. The number in a CNFansSP detail address identifies the catalog page and can differ from the seller ID.',
'Compare the variant and current seller price in VigorBuy before ordering. Save the original listing and the selected option so you can check both against the warehouse photos later.'],
['weidian-vigorbuy','How to open a Weidian link in VigorBuy','VigorBuy Weidian link, item ID, import',
'Open the seller page and copy the full Weidian product URL. Look for the itemID parameter. If you copied a short share link, open it first and verify where it leads.',
'Paste the original URL into VigorBuy. A public example of its Weidian product route is /product/2/7632511460. Compare the resulting listing to Jersey-60 in CNFansSP and verify the selected option.',
'If the listing fails to load, test the seller link separately. A visible seller listing with a failed import is a useful case to report to support together with the full URL.'],
['taobao-vigorbuy','How to check a Taobao listing before ordering','VigorBuy Taobao link, seller variants',
'Open the original Taobao listing to find a direct item link. Storefront and campaign pages can show several products, so navigate to the exact item before copying.',
'Paste the link into VigorBuy. Compare thumbnails and option labels against the seller page, especially for listings that sell both a full item and individual parts.',
'Check current price, quantity and domestic fees before placing the order. Save the selected option and the seller size chart so you can refer to them during warehouse review.'],
['1688-vigorbuy','How to compare prices and quantities on 1688','VigorBuy 1688 link, minimum order quantity',
'Start with the specific offer URL and identify the minimum order quantity. Read the fine print under each price tier to see how many units it requires.',
'Open the offer in VigorBuy and select the intended variant. Check whether the listing sells by piece, set or pack. Multiply the unit price by the number of units and compare it with the quote.',
'Review domestic freight and seller return conditions for the requested quantity. If the agent quote differs from the tier you expected, ask which tier and unit count were used before ordering.'],
['qc-photos','How to inspect VigorBuy QC photos','VigorBuy QC photos, warehouse inspection',
'Open the warehouse record for your order and confirm the photos belong to the variant you selected. Check the overall color, label and count against the original listing.',
'Zoom into seams, fasteners and printed areas. For size-sensitive orders, compare a visible measurement with the seller chart and make sure the tape starts at the correct point.',
'If an important angle or measurement is missing, check the options for requesting another photo. Give support the exact order and explain what needs to be checked before approving dispatch.'],
['shipping-estimate','How to estimate VigorBuy shipping','VigorBuy shipping calculator, parcel estimate',
'Collect your destination, expected packed weight and dimensions. If only item weight is available, keep a separate estimate for packaging and mark the quote as provisional.',
'Compare the routes shown for the same inputs. Check which lines use volumetric weight and review parcel restrictions and any extra charges indicated by the estimator.',
'Run the estimate again with the final warehouse measurements. Record the route name and price together so a difference in the final quote can be traced to weight, dimensions or route choice.'],
['parcel-tracking','How to read VigorBuy parcel tracking','VigorBuy tracking, parcel status',
'Find the parcel record and note the carrier, tracking number and last update. Order processing, warehouse arrival and international dispatch are separate stages.',
'Once the carrier recognizes the number, read the most recent scan and its timestamp. When the last-mile carrier is listed, check whether it provides a more recent local delivery update.',
'If tracking stalls beyond the estimate shown for your route, contact support with the parcel ID, carrier, tracking number and last scan. Keep those details together in one message.'],
['returns','How to raise a warehouse issue with VigorBuy','VigorBuy returns, exchange, warehouse',
'Check the order and warehouse records as soon as inspection photos appear. If a variant is wrong or damaged, save the relevant image and the original seller selection.',
'Open the support option for the order before approving international dispatch. Describe the specific difference and ask which return, exchange or inspection options apply.',
'Confirm the deadline, domestic return cost and any other charges in writing. The available remedy can depend on the seller, item and current order status.'],
['real-cost','How to calculate the total cost of a VigorBuy order','VigorBuy fees, total order cost',
'Write down the current variant price and domestic shipping amount from the order page. Track the currency and exchange rate so you can compare quotes consistently.',
'Add the international shipping quote and any chosen services such as packing or extra photos. Check the checkout summary for the charges that actually apply to your parcel.',
'List possible destination charges separately where relevant. When comparing two orders, keep the same currency and include the same cost categories for both.'],
['first-order','How to place your first VigorBuy order','how to buy on VigorBuy, order guide',
'Register on VigorBuy, then open the original seller URL for the item you chose. Check the title, option thumbnails, size chart and quantity before paying.',
'After the order reaches the warehouse, compare the item photos with your record of the selected variant. Resolve any mismatch before selecting items for a parcel.',
'Review the packed parcel measurements and carrier quote. Save the parcel reference after submission and use it to follow tracking through delivery.']
];

const editorial = {
  "de": {
    "faq": [
      [
        "Wie finde ich ein Produkt?",
        "Geben Sie den Produktnamen oder die ursprüngliche Artikel-ID ein und öffnen Sie das entsprechende CNFansSP-Ergebnis. Vergleichen Sie vor der Bestellung den Verkäuferlink."
      ],
      [
        "Woher kommen diese Produkte und Fotos?",
        "Dieser Katalog liest Produktlisten und Foto-URLs direkt von CNFansSP. Klicken Sie auf „Details anzeigen“, um den Quelldatensatz anzuzeigen."
      ],
      [
        "Welcher Eintrag entspricht der ID 7632511460?",
        "CNFansSP listet es als Jersey-60 auf. Die Weidian-Artikel-ID lautet 7632511460 und die CNFansSP-Detailseite lautet 6667.html."
      ],
      [
        "Was ist eine VigorBuy-Tabelle?",
        "Es handelt sich um einen Katalog mit Verkäuferangeboten, die Sie durchsuchen können, bevor Sie dasselbe Angebot bei VigorBuy öffnen."
      ],
      [
        "Wohin führen Kategorielinks?",
        "Jeder öffnet die passende CNFansSP-Kategorie, z. B. Schuhe oder Trikot."
      ],
      [
        "Wo registriere ich mich für VigorBuy?",
        "Verwenden Sie den Link „Registrieren“ in der Kopfzeile, um den VigorBuy-Registrierungsweg zu öffnen."
      ],
      [
        "Wie öffne ich einen Weidian-Artikel?",
        "Kopieren Sie die ursprüngliche Weidian-Eintrags-URL und fügen Sie sie in VigorBuy ein. Bestätigen Sie, dass die Artikel-ID übereinstimmt."
      ],
      [
        "Kann ich einen Taobao-Link verwenden?",
        "Fügen Sie die vollständige Taobao-Artikel-URL in VigorBuy ein und prüfen Sie, was die Plattform importiert, bevor Sie eine Option auswählen."
      ],
      [
        "Was sollte ich bei einem 1688-Eintrag überprüfen?",
        "Überprüfen Sie den Mengenbedarf und ob der angezeigte Preis für Ihre Bestellgröße gilt."
      ],
      [
        "Warum schlägt der Import eines Produkts möglicherweise fehl?",
        "Öffnen Sie die ursprüngliche Verkäuferseite, um zu prüfen, ob sie noch verfügbar ist. Wenn es dort funktioniert, kopieren Sie die vollständige URL und versuchen Sie es erneut bei VigorBuy."
      ],
      [
        "Ist der Katalogpreis der Endpreis?",
        "Überprüfen Sie die ausgewählte Variante auf VigorBuy und überprüfen Sie die Bestellsumme. Der internationale Versand ist ein separater Teil der Kosten."
      ],
      [
        "Wie wähle ich eine Größe aus?",
        "Vergleichen Sie die Verkäufertabelle mit einem Kleidungsstück, das Sie besitzen, und verwenden Sie dabei dieselben Messpunkte und Einheiten."
      ],
      [
        "Wie überprüfe ich Farbe und Stil?",
        "Überprüfen Sie den Optionsnamen und das Miniaturbild des Verkäufers zusammen. Speichern Sie die von Ihnen ausgewählte Variante, damit Sie sie mit Lagerfotos vergleichen können."
      ],
      [
        "Was sind Lager-QC-Fotos?",
        "Es handelt sich um Bilder des Artikels, der im Lager des Agenten eingegangen ist. Vergleichen Sie diese vor dem Versand mit Ihrer Bestellung."
      ],
      [
        "Was passiert, wenn auf einem QC-Foto ein wichtiges Detail fehlt?",
        "Prüfen Sie, ob Sie ein weiteres Foto anfordern können. Beschreiben Sie den Bereich oder die Messung, die Sie sehen möchten."
      ],
      [
        "Was passiert, wenn ein QC-Foto den falschen Artikel zeigt?",
        "Speichern Sie das Foto und die ursprüngliche Bestellauswahl und wenden Sie sich dann an den Support, während sich der Artikel noch im Lager befindet."
      ],
      [
        "Was gehört in einen Kostenvoranschlag für den Versand?",
        "Geben Sie Ihr Ziel sowie das geschätzte Packgewicht und die geschätzten Abmessungen an. Überprüfen Sie das Angebot des Spediteurs, sobald Ihr Paket verpackt ist."
      ],
      [
        "Was ist das Volumengewicht?",
        "Es handelt sich um eine Schätzung basierend auf den Paketabmessungen. Eine Reederei kann es zur Berechnung der Gebühr verwenden."
      ],
      [
        "Soll ich Lagerartikel konsolidieren?",
        "Vergleichen Sie separate und kombinierte Paketangebote. Überprüfen Sie die Beschränkungen jeder Route, bevor Sie sperrige oder eingeschränkte Gegenstände kombinieren."
      ],
      [
        "Wo kann ich die Paketverfolgung überprüfen?",
        "Öffnen Sie den Paketdatensatz in Ihrem VigorBuy-Konto. Sobald eine Sendungsverfolgungsnummer angezeigt wird, überprüfen Sie diese beim benannten Spediteur."
      ],
      [
        "Kann ich eine Rücksendung beantragen?",
        "Überprüfen Sie die aktuellen Rückgabeoptionen der Bestellung und die Bedingungen des Verkäufers. Fragen Sie den Support nach der Frist und den Kosten, bevor Sie den Versand genehmigen."
      ],
      [
        "Wie überprüfe ich, ob ein Gutschein gültig ist?",
        "Überprüfen Sie in Ihrem VigorBuy-Konto den Ablauf des Gutscheins, die Mindestausgaben und die anrechenbaren Gebühren und vergewissern Sie sich dann, dass er im Gesamtbetrag erscheint, bevor Sie bezahlen."
      ]
    ],
    "guides": [
      [
        "So verwenden Sie eine VigorBuy-Tabelle",
        "Beginnen Sie mit dem Produktnamen oder der ursprünglichen Artikel-ID des Verkäufers. Für Jersey-60 lautet die Weidian-Kennung 7632511460. Die Suche im Katalog nach Namen ist eine nützliche Alternative, wenn eine ID-Suche kein Ergebnis liefert.",
        "Öffnen Sie die CNFansSP-Details, um das Angebot zu prüfen, und folgen Sie dem ursprünglichen Verkäuferlink. Bewahren Sie die Produkt-ID neben der Verkäufer-URL auf. Die Nummer in einer CNFansSP-Detailadresse identifiziert die Katalogseite und kann von der Verkäufer-ID abweichen.",
        "Vergleichen Sie vor der Bestellung die Variante und den aktuellen Verkäuferpreis in VigorBuy. Speichern Sie das ursprüngliche Angebot und die ausgewählte Option, damit Sie beide später anhand der Lagerfotos überprüfen können."
      ],
      [
        "So öffnen Sie einen Weidian-Link in VigorBuy",
        "Öffnen Sie die Verkäuferseite und kopieren Sie die vollständige Weidian-Produkt-URL. Suchen Sie nach dem Parameter itemID. Wenn Sie einen kurzen Freigabelink kopiert haben, öffnen Sie ihn zuerst und überprüfen Sie, wohin er führt.",
        "Fügen Sie die Original-URL in VigorBuy ein. Ein öffentliches Beispiel für die Weidian-Produktroute ist /product/2/7632511460. Vergleichen Sie die resultierende Auflistung mit Jersey-60 in CNFansSP und überprüfen Sie die ausgewählte Option.",
        "Wenn das Angebot nicht geladen werden kann, testen Sie den Verkäuferlink separat. Ein sichtbarer Verkäufereintrag mit einem fehlgeschlagenen Import ist ein nützlicher Fall, den Sie dem Support zusammen mit der vollständigen URL melden sollten."
      ],
      [
        "So überprüfen Sie einen Taobao-Eintrag vor der Bestellung",
        "Öffnen Sie die ursprüngliche Taobao-Liste, um einen direkten Artikellink zu finden. Auf Storefront- und Kampagnenseiten können mehrere Produkte angezeigt werden. Navigieren Sie daher vor dem Kopieren zum genauen Artikel.",
        "Fügen Sie den Link in VigorBuy ein. Vergleichen Sie Miniaturansichten und Optionsbezeichnungen mit der Verkäuferseite, insbesondere bei Angeboten, die sowohl einen vollständigen Artikel als auch einzelne Teile verkaufen.",
        "Überprüfen Sie den aktuellen Preis, die Menge und die inländischen Gebühren, bevor Sie die Bestellung aufgeben. Speichern Sie die ausgewählte Option und die Größentabelle des Verkäufers, damit Sie bei der Überprüfung des Lagers darauf zurückgreifen können."
      ],
      [
        "So vergleichen Sie Preise und Mengen auf 1688",
        "Beginnen Sie mit der spezifischen Angebots-URL und ermitteln Sie die Mindestbestellmenge. Lesen Sie das Kleingedruckte unter jeder Preisstufe, um zu sehen, wie viele Einheiten dafür erforderlich sind.",
        "Öffnen Sie das Angebot in VigorBuy und wählen Sie die gewünschte Variante aus. Überprüfen Sie, ob das Angebot einzeln, im Set oder in Packungen verkauft wird. Multiplizieren Sie den Stückpreis mit der Stückzahl und vergleichen Sie ihn mit dem Angebot.",
        "Überprüfen Sie die inländischen Fracht- und Verkäuferrückgabebedingungen für die angeforderte Menge. Wenn das Maklerangebot von der von Ihnen erwarteten Stufe abweicht, fragen Sie vor der Bestellung nach, welche Stufe und welche Einheitenanzahl verwendet wurden."
      ],
      [
        "So überprüfen Sie die QC-Fotos von VigorBuy",
        "Öffnen Sie den Lagerdatensatz für Ihre Bestellung und bestätigen Sie, dass die Fotos zu der von Ihnen ausgewählten Variante gehören. Überprüfen Sie die Gesamtfarbe, das Etikett und die Anzahl anhand des Originalangebots.",
        "Zoomen Sie in Nähte, Verschlüsse und bedruckte Bereiche. Vergleichen Sie bei größenabhängigen Bestellungen ein sichtbares Maß mit der Verkäufertabelle und stellen Sie sicher, dass das Maßband an der richtigen Stelle beginnt.",
        "Wenn ein wichtiger Winkel oder ein wichtiges Maß fehlt, prüfen Sie die Optionen zum Anfordern eines weiteren Fotos. Teilen Sie dem Support die genaue Bestellung mit und erklären Sie, was vor der Versandfreigabe überprüft werden muss."
      ],
      [
        "So schätzen Sie den VigorBuy-Versand ein",
        "Ermitteln Sie Ihr Ziel, das erwartete Packgewicht und die Abmessungen. Wenn nur das Artikelgewicht verfügbar ist, erstellen Sie einen separaten Kostenvoranschlag für die Verpackung und kennzeichnen Sie das Angebot als vorläufig.",
        "Vergleichen Sie die angezeigten Routen für dieselben Eingaben. Überprüfen Sie, welche Linien das Volumengewicht verwenden, und überprüfen Sie die Paketbeschränkungen und etwaige vom Schätzer angegebene Zusatzgebühren.",
        "Führen Sie die Schätzung erneut mit den endgültigen Lagermessungen durch. Notieren Sie den Routennamen und den Preis zusammen, damit ein Unterschied im endgültigen Angebot auf Gewicht, Abmessungen oder Routenwahl zurückgeführt werden kann."
      ],
      [
        "So lesen Sie die Paketverfolgung von VigorBuy",
        "Suchen Sie den Paketdatensatz und notieren Sie den Spediteur, die Sendungsverfolgungsnummer und die letzte Aktualisierung. Auftragsabwicklung, Lagereingang und internationaler Versand sind separate Schritte.",
        "Sobald der Netzbetreiber die Nummer erkennt, lesen Sie den letzten Scan und seinen Zeitstempel. Wenn der Last-Mile-Anbieter aufgeführt ist, prüfen Sie, ob er ein aktuelleres lokales Lieferupdate bereitstellt.",
        "Wenn die Sendungsverfolgung über die für Ihre Route angezeigte Schätzung hinaus ins Stocken gerät, wenden Sie sich mit der Paket-ID, dem Spediteur, der Sendungsverfolgungsnummer und dem letzten Scan an den Support. Halten Sie diese Details in einer Nachricht zusammen."
      ],
      [
        "So melden Sie ein Lagerproblem mit VigorBuy",
        "Überprüfen Sie die Auftrags- und Lagerunterlagen, sobald Inspektionsfotos angezeigt werden. Wenn eine Variante falsch oder beschädigt ist, speichern Sie das entsprechende Bild und die ursprüngliche Verkäuferauswahl.",
        "Öffnen Sie die Support-Option für die Bestellung, bevor Sie den internationalen Versand genehmigen. Beschreiben Sie den konkreten Unterschied und fragen Sie, welche Rückgabe-, Umtausch- oder Inspektionsmöglichkeiten gelten.",
        "Bestätigen Sie die Frist, die inländischen Rücksendekosten und alle anderen Kosten schriftlich. Die verfügbare Abhilfe kann vom Verkäufer, dem Artikel und dem aktuellen Bestellstatus abhängen."
      ],
      [
        "So berechnen Sie die Gesamtkosten einer VigorBuy-Bestellung",
        "Notieren Sie sich den aktuellen Variantenpreis und den Inlandsversandbetrag auf der Bestellseite. Verfolgen Sie die Währung und den Wechselkurs, damit Sie Angebote konsistent vergleichen können.",
        "Fügen Sie das internationale Versandangebot und alle ausgewählten Dienstleistungen wie Verpackung oder zusätzliche Fotos hinzu. Sehen Sie in der Checkout-Zusammenfassung nach, welche Gebühren tatsächlich für Ihr Paket anfallen.",
        "Führen Sie ggf. mögliche Zielgebühren separat auf. Behalten Sie beim Vergleich zweier Bestellungen die gleiche Währung bei und schließen Sie für beide die gleichen Kostenkategorien ein."
      ],
      [
        "So geben Sie Ihre erste VigorBuy-Bestellung auf",
        "Registrieren Sie sich bei VigorBuy und öffnen Sie dann die ursprüngliche Verkäufer-URL für den von Ihnen ausgewählten Artikel. Überprüfen Sie vor der Zahlung den Titel, die Miniaturansichten der Optionen, die Größentabelle und die Menge.",
        "Nachdem die Bestellung das Lager erreicht hat, vergleichen Sie die Artikelfotos mit Ihrem Datensatz der ausgewählten Variante. Beheben Sie alle Abweichungen, bevor Sie Artikel für ein Paket auswählen.",
        "Überprüfen Sie die Abmessungen verpackter Pakete und das Angebot des Spediteurs. Speichern Sie die Paketreferenz nach der Übermittlung und verfolgen Sie damit die Sendungsverfolgung bis zur Zustellung."
      ]
    ]
  },
  "nl": {
    "faq": [
      [
        "Hoe vind ik een product?",
        "Voer de productnaam of originele artikel-ID in en open het overeenkomende CNFansSP-resultaat. Vergelijk de verkoperlink voordat u bestelt."
      ],
      [
        "Waar komen deze producten en foto's vandaan?",
        "Deze catalogus leest productvermeldingen en foto-URL's rechtstreeks van CNFansSP. Volg Details bekijken om de bronrecord te bekijken."
      ],
      [
        "Welke advertentie komt overeen met ID 7632511460?",
        "CNFansSP vermeldt het als Jersey-60. De Weidian-item-ID is 7632511460 en de CNFansSP-detailpagina is 6667.html."
      ],
      [
        "Wat is een VigorBuy-spreadsheet?",
        "Het is een catalogus met verkopersaanbiedingen die u kunt doorbladeren voordat u dezelfde aanbieding opent met VigorBuy."
      ],
      [
        "Waar leiden categorielinks naartoe?",
        "Elk opent de overeenkomende CNFansSP-categorie, zoals Schoenen of Jersey."
      ],
      [
        "Waar kan ik mij registreren voor VigorBuy?",
        "Gebruik de link Registreren in de header om de VigorBuy-registratieroute te openen."
      ],
      [
        "Hoe open ik een Weidian-artikel?",
        "Kopieer de originele URL van de Weidian-lijst en plak deze in VigorBuy. Bevestig dat de item-ID overeenkomt."
      ],
      [
        "Kan ik een Taobao-link gebruiken?",
        "Plak de volledige URL van het Taobao-artikel in VigorBuy en controleer wat het platform importeert voordat u een optie selecteert."
      ],
      [
        "Wat moet ik controleren op een 1688-vermelding?",
        "Controleer de hoeveelheidsbehoefte en of de getoonde prijs van toepassing is op uw ordergrootte."
      ],
      [
        "Waarom kan een product niet worden geïmporteerd?",
        "Open de originele verkoperspagina om te controleren of deze nog live is. Als het daar werkt, kopieer dan de volledige URL en probeer het opnieuw op VigorBuy."
      ],
      [
        "Is de catalogusprijs het eindbedrag?",
        "Controleer de geselecteerde variant op VigorBuy en bekijk het besteltotaal. Internationale verzending is een apart onderdeel van de kosten."
      ],
      [
        "Hoe kies ik een maat?",
        "Vergelijk het verkopersdiagram met een kledingstuk dat u bezit, met dezelfde meetpunten en eenheden."
      ],
      [
        "Hoe controleer ik kleur en stijl?",
        "Controleer de optienaam en miniatuur van de verkoper samen. Bewaar de door u geselecteerde variant zodat u deze kunt vergelijken met magazijnfoto's."
      ],
      [
        "Wat zijn magazijn-QC-foto's?",
        "Dit zijn afbeeldingen van het artikel dat is ontvangen in het magazijn van de agent. Vergelijk ze vóór verzending met uw bestelling."
      ],
      [
        "Wat als een QC-foto een belangrijk detail mist?",
        "Controleer of u nog een foto kunt aanvragen. Beschrijf het gebied of de meting die u moet zien."
      ],
      [
        "Wat moet ik doen als een QC-foto het verkeerde artikel toont?",
        "Bewaar de foto en de originele bestelselectie en neem vervolgens contact op met de ondersteuning terwijl het artikel zich nog in het magazijn bevindt."
      ],
      [
        "Wat houdt een schatting van de verzending in?",
        "Gebruik uw bestemming en het geschatte verpakte gewicht en de afmetingen. Controleer de offerte van de vervoerder zodra uw pakket is ingepakt."
      ],
      [
        "Wat is volumetrisch gewicht?",
        "Het is een schatting op basis van de pakketafmetingen. Een rederij kan dit gebruiken om de kosten te berekenen."
      ],
      [
        "Moet ik magazijnartikelen consolideren?",
        "Vergelijk afzonderlijke en gecombineerde pakketoffertes. Controleer de limieten van elke route voordat u omvangrijke of beperkte items combineert."
      ],
      [
        "Waar kan ik de tracking van pakketten controleren?",
        "Open het pakketrecord in uw VigorBuy-account. Zodra een trackingnummer verschijnt, controleert u dit bij de genoemde vervoerder."
      ],
      [
        "Kan ik een retouraanvraag indienen?",
        "Controleer de huidige retourmogelijkheden van de bestelling en de voorwaarden van de verkoper. Vraag ondersteuning naar de deadline en kosten voordat u de verzending goedkeurt."
      ],
      [
        "Hoe controleer ik of een kortingsbon geldig is?",
        "Controleer uw VigorBuy-account op de vervaldatum van de coupon, de minimale besteding en de in aanmerking komende kosten en controleer vervolgens of deze in het totaal wordt weergegeven voordat u betaalt."
      ]
    ],
    "guides": [
      [
        "Een VigorBuy-spreadsheet gebruiken",
        "Begin met de productnaam of de oorspronkelijke item-ID van de verkoper. Voor Jersey-60 is de Weidian-identificatiecode 7632511460. Zoeken in de catalogus op naam is een nuttige terugval wanneer een ID-zoekopdracht geen resultaat oplevert.",
        "Open de CNFansSP-gegevens om de aanbieding te inspecteren en volg de oorspronkelijke verkoperlink. Bewaar de product-ID naast de verkoper-URL. Het nummer in een CNFansSP-detailadres identificeert de cataloguspagina en kan verschillen van de verkoper-ID.",
        "Vergelijk de variant en de huidige verkopersprijs in VigorBuy voordat u bestelt. Sla de originele aanbieding en de geselecteerde optie op, zodat u beide later kunt vergelijken met de magazijnfoto's."
      ],
      [
        "Hoe een Weidian-link te openen in VigorBuy",
        "Open de verkoperspagina en kopieer de volledige Weidian-product-URL. Zoek naar de itemID-parameter. Als u een korte deellink heeft gekopieerd, opent u deze eerst en controleert u waar deze naartoe leidt.",
        "Plak de originele URL in VigorBuy. Een openbaar voorbeeld van de Weidiaanse productroute is /product/2/7632511460. Vergelijk de resulterende vermelding met Jersey-60 in CNFansSP en verifieer de geselecteerde optie.",
        "Als de aanbieding niet kan worden geladen, test u de verkoperslink afzonderlijk. Een zichtbare verkopersvermelding met een mislukte import is een handig geval om samen met de volledige URL te melden aan de ondersteuning."
      ],
      [
        "Hoe u een Taobao-vermelding kunt controleren voordat u bestelt",
        "Open de originele Taobao-lijst om een directe itemlink te vinden. Op winkel- en campagnepagina's kunnen meerdere producten worden weergegeven, dus navigeer naar het exacte artikel voordat u kopieert.",
        "Plak de link in VigorBuy. Vergelijk thumbnails en optielabels met de verkoperspagina, vooral voor aanbiedingen die zowel een volledig item als afzonderlijke onderdelen verkopen.",
        "Controleer de huidige prijs, hoeveelheid en binnenlandse kosten voordat u de bestelling plaatst. Bewaar de geselecteerde optie en de maattabel van de verkoper, zodat u deze tijdens de magazijnbeoordeling kunt raadplegen."
      ],
      [
        "Prijzen en hoeveelheden vergelijken op 1688",
        "Begin met de specifieke aanbiedings-URL en identificeer de minimale bestelhoeveelheid. Lees de kleine lettertjes onder elk prijsniveau om te zien hoeveel eenheden ervoor nodig zijn.",
        "Open de aanbieding in VigorBuy en selecteer de gewenste variant. Controleer of de aanbieding per stuk, set of pakket wordt verkocht. Vermenigvuldig de stukprijs met het aantal eenheden en vergelijk deze met de offerte.",
        "Bekijk de binnenlandse vracht- en retourvoorwaarden van de verkoper voor de gevraagde hoeveelheid. Als de offerte van de agent afwijkt van het niveau dat u had verwacht, vraag dan welk niveau en aantal eenheden zijn gebruikt voordat u bestelt."
      ],
      [
        "Hoe VigorBuy QC-foto's inspecteren",
        "Open het magazijnrecord voor uw bestelling en bevestig dat de foto's bij de door u geselecteerde variant horen. Controleer de algehele kleur, het label en tel af op de originele aanbieding.",
        "Zoom in op naden, sluitingen en bedrukte gebieden. Voor maatgevoelige bestellingen vergelijkt u een zichtbare maat met de verkopersgrafiek en zorgt u ervoor dat de tape op het juiste punt begint.",
        "Indien een belangrijke hoek of maat ontbreekt, vink dan de mogelijkheden aan voor het aanvragen van een andere foto. Geef ondersteuning bij de exacte bestelling en leg uit wat er moet worden gecontroleerd voordat de verzending wordt goedgekeurd."
      ],
      [
        "Hoe u de verzendkosten van Vigor kunt schatten",
        "Verzamel uw bestemming, verwacht verpakt gewicht en afmetingen. Als alleen het artikelgewicht beschikbaar is, houd dan een aparte schatting voor de verpakking bij en markeer de offerte als voorlopig.",
        "Vergelijk de weergegeven routes voor dezelfde ingangen. Controleer welke lijnen volumetrisch gewicht gebruiken en bekijk de pakketbeperkingen en eventuele extra kosten aangegeven door de schatter.",
        "Voer de calculatie opnieuw uit met de laatste magazijnmetingen. Noteer de routenaam en prijs samen, zodat een verschil in de uiteindelijke offerte te herleiden is naar gewicht, afmetingen of routekeuze."
      ],
      [
        "Hoe VigorBuy pakkettracking lezen",
        "Zoek het pakketrecord en noteer de vervoerder, het trackingnummer en de laatste update. Orderverwerking, aankomst in het magazijn en internationale verzending zijn afzonderlijke fasen.",
        "Zodra de vervoerder het nummer herkent, leest u de meest recente scan en het bijbehorende tijdstempel. Wanneer de last mile-vervoerder in de lijst staat, controleer dan of deze een recentere lokale bezorgupdate biedt.",
        "Als de tracking langer duurt dan de weergegeven schatting voor uw route, neem dan contact op met de ondersteuning met de pakket-ID, vervoerder, trackingnummer en laatste scan. Bewaar deze gegevens samen in één bericht."
      ],
      [
        "Hoe u een magazijnprobleem kunt melden met VigorBuy",
        "Controleer de order- en magazijngegevens zodra inspectiefoto's verschijnen. Als een variant verkeerd of beschadigd is, bewaar dan de betreffende afbeelding en de oorspronkelijke verkopersselectie.",
        "Open de ondersteuningsoptie voor de bestelling voordat u internationale verzending goedkeurt. Beschrijf het specifieke verschil en vraag welke retour-, ruil- of inspectiemogelijkheden van toepassing zijn.",
        "Bevestig de deadline, de binnenlandse retourkosten en eventuele andere kosten schriftelijk. De beschikbare oplossing kan afhankelijk zijn van de verkoper, het artikel en de huidige bestelstatus."
      ],
      [
        "Zo berekent u de totale kosten van een VigorBuy-bestelling",
        "Noteer de huidige variantprijs en het binnenlandse verzendbedrag op de bestelpagina. Houd de valuta en wisselkoers bij, zodat u offertes consistent kunt vergelijken.",
        "Voeg de internationale verzendofferte toe en eventueel gekozen diensten zoals inpakken of extra foto's. Kijk in het afrekenoverzicht welke kosten daadwerkelijk van toepassing zijn op uw pakket.",
        "Vermeld mogelijke bestemmingstarieven indien relevant afzonderlijk. Houd bij het vergelijken van twee bestellingen dezelfde valuta aan en neem voor beide dezelfde kostencategorieën op."
      ],
      [
        "Hoe u uw eerste VigorBuy-bestelling plaatst",
        "Registreer u op VigorBuy en open vervolgens de oorspronkelijke verkoper-URL voor het door u gekozen item. Controleer de titel, optieminiaturen, maattabel en aantal voordat u betaalt.",
        "Nadat de bestelling het magazijn heeft bereikt, vergelijkt u de artikelfoto's met uw gegevens van de geselecteerde variant. Los eventuele discrepanties op voordat u artikelen voor een pakket selecteert.",
        "Bekijk de afmetingen van het verpakte pakket en de offerte van de vervoerder. Bewaar de pakketreferentie na indiening en gebruik deze om de tracking tot en met de levering te volgen."
      ]
    ]
  },
  "da": {
    "faq": [
      [
        "Hvordan finder jeg et produkt?",
        "Indtast produktnavnet eller det originale vare-id, og åbn det matchende CNFansSP-resultat. Sammenlign sælgerlinket før du bestiller."
      ],
      [
        "Hvor kommer disse produkter og billeder fra?",
        "Dette katalog læser produktlister og foto-URL'er direkte fra CNFansSP. Følg Se detaljer for at se kildeposten."
      ],
      [
        "Hvilken fortegnelse matcher ID 7632511460?",
        "CNFansSP angiver det som Jersey-60. Weidian-vare-id'et er 7632511460 og CNFansSP-detaljesiden er 6667.html."
      ],
      [
        "Hvad er et VigorBuy-regneark?",
        "Det er et katalog over sælgerlister, du kan gennemse, før du åbner den samme fortegnelse med VigorBuy."
      ],
      [
        "Hvor fører kategorilinks hen?",
        "Hver åbner den matchende CNFansSP-kategori, såsom Sko eller Jersey."
      ],
      [
        "Hvor tilmelder jeg mig til VigorBuy?",
        "Brug linket Registrer i overskriften for at åbne VigorBuy-registreringsruten."
      ],
      [
        "Hvordan åbner jeg en Weidian-vare?",
        "Kopier den originale Weidian-fortegnelses-URL og indsæt den i VigorBuy. Bekræft, at vare-id'et stemmer overens."
      ],
      [
        "Kan jeg bruge et Taobao-link?",
        "Indsæt den fulde Taobao-vare-URL i VigorBuy, og tjek, hvad platformen importerer, før du vælger en mulighed."
      ],
      [
        "Hvad skal jeg tjekke på en 1688-notering?",
        "Tjek mængdekravet og om den viste pris gælder for din ordrestørrelse."
      ],
      [
        "Hvorfor importeres et produkt muligvis ikke?",
        "Åbn den originale sælgerside for at kontrollere, om den stadig er aktiv. Hvis det virker der, kopier den fulde URL og prøv igen på VigorBuy."
      ],
      [
        "Er katalogprisen det endelige beløb?",
        "Tjek den valgte variant på VigorBuy og se den samlede ordre. International forsendelse er en separat del af prisen."
      ],
      [
        "Hvordan vælger jeg en størrelse?",
        "Sammenlign sælgeroversigten med en beklædningsgenstand, du ejer, ved at bruge de samme målepunkter og enheder."
      ],
      [
        "Hvordan verificerer jeg farve og stil?",
        "Tjek sælgerens valgmulighedsnavn og thumbnail sammen. Gem den variant, du har valgt, så du kan sammenligne den med lagerfotos."
      ],
      [
        "Hvad er lager QC-billeder?",
        "De er billeder af varen modtaget på agentlageret. Sammenlign dem med din ordre inden afsendelse."
      ],
      [
        "Hvad hvis et QC-billede mangler en vigtig detalje?",
        "Kontroller, om du kan anmode om et andet billede. Beskriv det område eller mål, du skal se."
      ],
      [
        "Hvad hvis et QC-foto viser det forkerte element?",
        "Gem billedet og det originale ordrevalg, og kontakt derefter support, mens varen stadig er på lageret."
      ],
      [
        "Hvad indgår i et forsendelsesestimat?",
        "Brug din destination og estimeret pakket vægt og dimensioner. Tjek fragtfirmaets tilbud, når din pakke er pakket."
      ],
      [
        "Hvad er volumetrisk vægt?",
        "Det er et skøn baseret på pakkedimensioner. Et fragtselskab kan bruge det til at beregne gebyret."
      ],
      [
        "Skal jeg konsolidere lagervarer?",
        "Sammenlign separate og kombinerede pakketilbud. Tjek hver rutes grænser, før du kombinerer omfangsrige eller begrænsede genstande."
      ],
      [
        "Hvor kontrollerer jeg pakkesporing?",
        "Åbn pakkeposten på din VigorBuy-konto. Når et sporingsnummer vises, skal du tjekke det hos den navngivne udbyder."
      ],
      [
        "Kan jeg anmode om en returnering?",
        "Tjek ordrens aktuelle returmuligheder og sælgers betingelser. Spørg support om deadline og gebyrer, før du godkender forsendelsen."
      ],
      [
        "Hvordan kontrollerer jeg, om en kupon gælder?",
        "Tjek din VigorBuy-konto for kuponens udløb, minimumsforbrug og kvalificerede gebyrer, og bekræft derefter, at den vises i totalen, før du betaler."
      ]
    ],
    "guides": [
      [
        "Sådan bruger du et VigorBuy-regneark",
        "Start med produktnavnet eller det originale sælgervare-id. For Jersey-60 er Weidian-id'et 7632511460. Søgning i kataloget efter navn er en nyttig reserve, når en ID-søgning ikke returnerer et resultat.",
        "Åbn CNFansSP-detaljerne for at inspicere fortegnelsen og følg det originale sælgerlink. Behold produkt-id'et ved siden af ​​sælger-URL'en. Nummeret i en CNFansSP-detaljeadresse identificerer katalogsiden og kan afvige fra sælger-id'et.",
        "Sammenlign varianten og den aktuelle sælgerpris i VigorBuy før du bestiller. Gem den originale fortegnelse og den valgte mulighed, så du kan tjekke begge mod lagerbillederne senere."
      ],
      [
        "Sådan åbnes et Weidian-link i VigorBuy",
        "Åbn sælgersiden og kopier den fulde Weidian-produkt-URL. Se efter itemID-parameteren. Hvis du kopierede et kort delelink, skal du åbne det først og kontrollere, hvor det fører hen.",
        "Indsæt den originale URL i VigorBuy. Et offentligt eksempel på dens Weidian-produktrute er /product/2/7632511460. Sammenlign den resulterende liste med Jersey-60 i CNFansSP og bekræft den valgte mulighed.",
        "Hvis fortegnelsen ikke indlæses, skal du teste sælgerlinket separat. En synlig sælgerliste med en mislykket import er en nyttig sag at rapportere til support sammen med den fulde URL."
      ],
      [
        "Sådan tjekker du en Taobao-fortegnelse, før du bestiller",
        "Åbn den originale Taobao-liste for at finde et direkte varelink. Forretnings- og kampagnesider kan vise flere produkter, så naviger til den nøjagtige vare, før du kopierer.",
        "Indsæt linket i VigorBuy. Sammenlign thumbnails og option-etiketter med sælgersiden, især for lister, der sælger både en hel vare og individuelle dele.",
        "Tjek den aktuelle pris, mængde og indenlandske gebyrer, før du afgiver ordren. Gem den valgte mulighed og sælgerstørrelsesdiagrammet, så du kan henvise til dem under lagergennemgang."
      ],
      [
        "Sådan sammenligner du priser og mængder på 1688",
        "Start med den specifikke tilbuds-URL og identificer den mindste ordremængde. Læs det med småt under hvert prisniveau for at se, hvor mange enheder det kræver.",
        "Åbn tilbuddet i VigorBuy og vælg den påtænkte variant. Tjek, om fortegnelsen sælges i styk, sæt eller pakke. Multiplicer enhedsprisen med antallet af enheder og sammenlign den med tilbuddet.",
        "Gennemgå indenlandsk fragt og sælgers returneringsbetingelser for den ønskede mængde. Hvis agenttilbuddet afviger fra det niveau, du forventede, skal du spørge, hvilket niveau og enhedsantal, der blev brugt, før du bestiller."
      ],
      [
        "Sådan inspiceres VigorBuy QC-billeder",
        "Åbn lagerposten for din ordre, og bekræft, at billederne tilhører den variant, du har valgt. Tjek den overordnede farve, etiket og tælle med den originale notering.",
        "Zoom ind i sømme, fastgørelseselementer og trykte områder. For størrelsesfølsomme ordrer skal du sammenligne en synlig måling med sælgerdiagrammet og sørge for, at båndet starter på det rigtige sted.",
        "Hvis en vigtig vinkel eller måling mangler, skal du kontrollere mulighederne for at anmode om et andet billede. Giv support den nøjagtige ordre og forklar, hvad der skal kontrolleres, før du godkender afsendelse."
      ],
      [
        "Sådan estimeres VigorBuy forsendelse",
        "Saml din destination, forventet pakket vægt og dimensioner. Hvis kun varens vægt er tilgængelig, skal du holde et særskilt estimat for emballage og markere tilbuddet som foreløbigt.",
        "Sammenlign de viste ruter for de samme indgange. Kontroller, hvilke linjer der bruger volumetrisk vægt, og gennemgå pakkebegrænsninger og eventuelle ekstra gebyrer angivet af estimatoren.",
        "Kør estimatet igen med de endelige lagermål. Notér rutenavn og pris sammen, så en forskel i det endelige tilbud kan spores til vægt, dimensioner eller rutevalg."
      ],
      [
        "Sådan læser du VigorBuy-pakkesporing",
        "Find pakkeposten og noter transportøren, sporingsnummeret og sidste opdatering. Ordrebehandling, lagerankomst og international forsendelse er separate faser.",
        "Når operatøren genkender nummeret, skal du læse den seneste scanning og dets tidsstempel. Når last-mile-operatøren er angivet, skal du kontrollere, om den giver en nyere lokal leveringsopdatering.",
        "Hvis sporingen går i stå ud over det estimat, der er vist for din rute, skal du kontakte support med pakke-id, transportør, sporingsnummer og sidste scanning. Gem disse detaljer sammen i én besked."
      ],
      [
        "Sådan rejser du et lagerproblem med VigorBuy",
        "Kontroller ordre- og lageroptegnelser, så snart inspektionsbilleder vises. Hvis en variant er forkert eller beskadiget, skal du gemme det relevante billede og det originale sælgervalg.",
        "Åbn supportmuligheden for ordren, før du godkender international afsendelse. Beskriv den specifikke forskel og spørg hvilke retur-, bytte- eller inspektionsmuligheder der gælder.",
        "Bekræft skriftligt fristen, indenlandske returomkostninger og eventuelle andre gebyrer. Den tilgængelige løsning kan afhænge af sælgeren, varen og den aktuelle ordrestatus."
      ],
      [
        "Sådan beregnes de samlede omkostninger for en VigorBuy-ordre",
        "Skriv den aktuelle variantpris og indenlandsk fragtbeløb ned fra ordresiden. Spor valutaen og valutakursen, så du konsekvent kan sammenligne tilbud.",
        "Tilføj det internationale forsendelsestilbud og eventuelle valgte tjenester såsom pakning eller ekstra billeder. Tjek kasseoversigten for de gebyrer, der faktisk gælder for din pakke.",
        "Angiv mulige destinationsafgifter separat, hvor det er relevant. Når du sammenligner to ordrer, skal du beholde den samme valuta og inkludere de samme omkostningskategorier for begge."
      ],
      [
        "Sådan afgiver du din første VigorBuy-ordre",
        "Registrer dig på VigorBuy, og åbn derefter den originale sælger-URL for den vare, du valgte. Tjek titlen, indstillingens miniaturebilleder, størrelsesdiagram og mængde, før du betaler.",
        "Når ordren når lageret, skal du sammenligne varebillederne med din registrering af den valgte variant. Løs eventuelle uoverensstemmelser, før du vælger varer til en pakke.",
        "Gennemgå de pakkede pakkemål og fragtmandstilbud. Gem pakkereferencen efter indsendelse og brug den til at følge sporing gennem levering."
      ]
    ]
  },
  "fi": {
    "faq": [
      [
        "Miten löydän tuotteen?",
        "Syötä tuotteen nimi tai alkuperäinen tuotetunnus ja avaa vastaava CNFansSP-tulos. Vertaa myyjälinkkiä ennen tilaamista."
      ],
      [
        "Mistä nämä tuotteet ja valokuvat ovat peräisin?",
        "Tämä luettelo lukee tuoteluettelot ja valokuvien URL-osoitteet suoraan CNFansSP:stä. Seuraa Näytä tiedot nähdäksesi lähdetietueen."
      ],
      [
        "Mikä listaus vastaa ID 7632511460?",
        "CNFansSP listaa sen nimellä Jersey-60. Weidian-tuotetunnus on 7632511460 ja CNFansSP-tietosivu on 6667.html."
      ],
      [
        "Mikä on VigorBuy-laskentataulukko?",
        "Se on luettelo myyjäluetteloista, joita voit selata ennen kuin avaat saman listauksen VigorBuylla."
      ],
      [
        "Mihin luokkalinkit johtavat?",
        "Jokainen avaa vastaavan CNFansSP-luokan, kuten Kengät tai Jersey."
      ],
      [
        "Missä voin rekisteröityä VigorBuy-palveluun?",
        "Käytä otsikon Rekisteröidy-linkkiä avataksesi VigorBuy-rekisteröintireitin."
      ],
      [
        "Kuinka avaan Weidian-tuotteen?",
        "Kopioi alkuperäinen Weidian-listauksen URL-osoite ja liitä se VigorBuyyn. Varmista, että nimikkeen tunnus vastaa."
      ],
      [
        "Voinko käyttää Taobao-linkkiä?",
        "Liitä Taobao-tuotteen koko URL-osoite VigorBuyhin ja tarkista, mitä alusta tuo, ennen kuin valitset vaihtoehdon."
      ],
      [
        "Mitä minun pitäisi tarkistaa 1688-listauksessa?",
        "Tarkista määrävaatimus ja koskeeko näytetty hinta tilauksesi kokoa."
      ],
      [
        "Miksi tuotteen tuonti ei ehkä onnistu?",
        "Avaa alkuperäinen myyjäsivu ja tarkista, onko se edelleen käytössä. Jos se toimii siellä, kopioi koko URL-osoite ja yritä uudelleen VigorBuyssa."
      ],
      [
        "Onko luettelohinta lopullinen summa?",
        "Tarkista valittu versio VigorBuysta ja tarkista tilauksen kokonaissumma. Kansainvälinen toimitus on erillinen osa kustannuksista."
      ],
      [
        "Kuinka valitsen koon?",
        "Vertaa myyjätaulukkoa omistamaasi vaatteeseen käyttämällä samoja mittauspisteitä ja yksiköitä."
      ],
      [
        "Kuinka tarkistan värin ja tyylin?",
        "Tarkista myyjän vaihtoehdon nimi ja pikkukuva yhdessä. Tallenna valitsemasi versio, jotta voit verrata sitä varastokuviin."
      ],
      [
        "Mitä ovat varaston QC-kuvat?",
        "Ne ovat kuvia agentin varastoon vastaanotetusta tuotteesta. Vertaa niitä tilaukseesi ennen lähettämistä."
      ],
      [
        "Entä jos QC-kuvasta puuttuu tärkeä yksityiskohta?",
        "Tarkista, voitko pyytää toista valokuvaa. Kuvaile alue tai mitta, jonka haluat nähdä."
      ],
      [
        "Mitä jos QC-kuvassa näkyy väärä kohde?",
        "Tallenna kuva ja alkuperäinen tilausvalikoima ja ota sitten yhteyttä tukeen, kun tuote on vielä varastossa."
      ],
      [
        "Mitä toimitusarvioon sisältyy?",
        "Käytä määränpäätäsi ja arvioitua pakatun painoa ja mittoja. Tarkista operaattorin tarjous, kun paketti on pakattu."
      ],
      [
        "Mikä on tilavuuspaino?",
        "Se on arvio, joka perustuu pakkauksen mittoihin. Laivayhtiö voi käyttää sitä maksun laskemiseen."
      ],
      [
        "Pitäisikö minun yhdistää varastotuotteet?",
        "Vertaa erillisiä ja yhdistettyjä pakettitarjouksia. Tarkista kunkin reitin rajat ennen kuin yhdistät isoja tai rajoitettuja kohteita."
      ],
      [
        "Mistä voin tarkistaa paketin seurannan?",
        "Avaa pakettitietue VigorBuy-tililläsi. Kun seurantanumero tulee näkyviin, tarkista se nimetyltä operaattorilta."
      ],
      [
        "Voinko pyytää palautusta?",
        "Tarkista tilauksen nykyiset palautusvaihtoehdot ja myyjän ehdot. Kysy tuelta määräajasta ja maksuista ennen lähetyksen hyväksymistä."
      ],
      [
        "Kuinka tarkistan, onko kuponki voimassa?",
        "Tarkista VigorBuy-tililtäsi kupongin vanheneminen, vähimmäiskulutus ja kelpoiset maksut ja varmista sitten, että se näkyy summassa ennen maksamista."
      ]
    ],
    "guides": [
      [
        "VigorBuy-laskentataulukon käyttäminen",
        "Aloita tuotteen nimellä tai alkuperäisellä myyjän nimikkeellä. Jersey-60:n Weidian-tunniste on 7632511460. Haku luettelosta nimen perusteella on hyödyllinen vaihtoehto, kun ID-haku ei tuota tulosta.",
        "Avaa CNFansSP-tiedot tarkistaaksesi listauksen ja seuraa alkuperäisen myyjän linkkiä. Säilytä tuotetunnus myyjän URL-osoitteen vieressä. CNFansSP-tietoosoitteessa oleva numero identifioi luettelosivun ja voi poiketa myyjän tunnuksesta.",
        "Vertaa muunnelmaa ja nykyistä myyjähintaa VigorBuyssa ennen tilaamista. Tallenna alkuperäinen listaus ja valittu vaihtoehto, jotta voit tarkistaa molemmat myöhemmin varastokuvista."
      ],
      [
        "Weidian-linkin avaaminen VigorBuyssa",
        "Avaa myyjäsivu ja kopioi Weidian-tuotteen täydellinen URL-osoite. Etsi itemID-parametri. Jos kopioit lyhyen jakolinkin, avaa se ensin ja tarkista, mihin se johtaa.",
        "Liitä alkuperäinen URL-osoite VigorBuyhin. Julkinen esimerkki sen Weidian-tuotereitistä on /product/2/7632511460. Vertaa tuloksena olevaa luetteloa Jersey-60:een CNFansSP:ssä ja tarkista valittu vaihtoehto.",
        "Jos ilmoitus ei lataudu, testaa myyjälinkkiä erikseen. Näkyvä myyjäluettelo epäonnistuneen tuonnin kanssa on hyödyllinen tapaus raportoida tuelle yhdessä täydellisen URL-osoitteen kanssa."
      ],
      [
        "Kuinka tarkistaa Taobao-listaus ennen tilaamista",
        "Avaa alkuperäinen Taobao-listaus löytääksesi suoran kohteen linkin. Julkisivu- ja kampanjasivuilla voidaan näyttää useita tuotteita, joten siirry tarkalleen tuotteen kohdalle ennen kopioimista.",
        "Liitä linkki VigorBuyyn. Vertaa pikkukuvia ja lisävarusteiden tarroja myyjäsivuun, erityisesti listauksissa, jotka myyvät sekä kokonaista tuotetta että yksittäisiä osia.",
        "Tarkista nykyinen hinta, määrä ja kotimaan maksut ennen tilauksen tekemistä. Tallenna valittu vaihtoehto ja myyjän kokotaulukko, jotta voit viitata niihin varastotarkastuksen aikana."
      ],
      [
        "Kuinka vertailla hintoja ja määriä numerossa 1688",
        "Aloita tarjouksen URL-osoitteella ja määritä tilausmäärän vähimmäismäärä. Lue kunkin hintatason alta pienet tekstit nähdäksesi kuinka monta yksikköä se vaatii.",
        "Avaa tarjous VigorBuyssa ja valitse haluamasi versio. Tarkista, myydäänkö ilmoitus kappaleittain, settinä vai pakkauksessa. Kerro yksikköhinta yksiköiden määrällä ja vertaa sitä tarjoukseen.",
        "Tarkista kotimaan rahti- ja myyjän palautusehdot pyydetylle määrälle. Jos välittäjän tarjous eroaa odottamastasi tasosta, kysy ennen tilaamista, mitä tasoa ja yksikkömäärää käytettiin."
      ],
      [
        "Vigorin tarkastaminenOsta QC-valokuvia",
        "Avaa tilauksesi varastotietue ja vahvista, että valokuvat kuuluvat valitsemaasi vaihtoehtoon. Tarkista yleinen väri, tarra ja laske alkuperäiseen luetteloon.",
        "Zoomaa saumoihin, kiinnikkeisiin ja painoalueisiin. Kokoherkissä tilauksissa vertaa näkyvää mittaa myyjätaulukkoon ja varmista, että nauha alkaa oikeasta kohdasta.",
        "Jos tärkeä kulma tai mitta puuttuu, tarkista vaihtoehdot toisen kuvan pyytämiseksi. Anna tuelle tarkka tilaus ja kerro, mitä tulee tarkistaa ennen lähetyksen hyväksymistä."
      ],
      [
        "Kuinka arvioida VigorOsta toimituskulut",
        "Kerää määränpääsi, arvioitu pakatun paino ja mitat. Jos saatavilla on vain tuotteen paino, säilytä erillinen arvio pakkauksesta ja merkitse tarjous alustavaksi.",
        "Vertaa samoille tuloille esitettyjä reittejä. Tarkista mitkä linjat käyttävät tilavuuspainoa ja tarkista pakettirajoitukset ja arvioijan ilmoittamat lisäkulut.",
        "Suorita arvio uudelleen lopullisilla varastomittauksilla. Kirjaa ylös reitin nimi ja hinta yhdessä, jotta lopullisen tarjouksen ero voidaan jäljittää painoon, mittoihin tai reitin valintaan."
      ],
      [
        "Kuinka lukea VigorBuy-pakettien seuranta",
        "Etsi pakettitietue ja merkitse rahdinkuljettaja, seurantanumero ja viimeisin päivitys. Tilausten käsittely, saapuminen varastoon ja kansainvälinen lähetys ovat erillisiä vaiheita.",
        "Kun operaattori on tunnistanut numeron, lue viimeisin skannaus ja sen aikaleima. Kun viimeisen kilometrin operaattori on luettelossa, tarkista, tarjoaako se uudemman paikallisen toimituspäivityksen.",
        "Jos seuranta pysähtyy reitin arvioitua pidemmälle, ota yhteyttä tukeen ja kerro paketin tunnus, rahdinkuljettaja, seurantanumero ja viimeinen skannaus. Pidä nämä tiedot yhdessä viestissä."
      ],
      [
        "Varastoongelman nostaminen VigorBuyn avulla",
        "Tarkista tilaus- ja varastotiedot heti, kun tarkastuskuvia tulee näkyviin. Jos versio on väärä tai vaurioitunut, tallenna asiaankuuluva kuva ja alkuperäinen myyjävalinta.",
        "Avaa tilauksen tukivaihtoehto ennen kansainvälisen lähetyksen hyväksymistä. Kuvaile erityinen ero ja kysy, mitkä palautus-, vaihto- tai tarkastusvaihtoehdot ovat voimassa.",
        "Vahvista määräaika, kotimaan palautuskustannukset ja muut kulut kirjallisesti. Käytettävissä oleva korjauskeino voi riippua myyjästä, tuotteesta ja tilauksen tilasta."
      ],
      [
        "Kuinka laskea VigorBuy-tilauksen kokonaishinta",
        "Kirjoita tilaussivulle muistiin nykyinen muunnelman hinta ja kotimaan toimitusmäärä. Seuraa valuuttaa ja valuuttakurssia, jotta voit vertailla tarjouksia johdonmukaisesti.",
        "Lisää kansainvälinen toimitustarjous ja valitsemasi palvelut, kuten pakkaus tai lisäkuvat. Tarkista pakettiasi todellisuudessa koskevat maksut kassayhteenvedosta.",
        "Luettele mahdolliset kohdemaksut erikseen tarvittaessa. Kun vertaat kahta tilausta, säilytä sama valuutta ja sisällytä molemmille samat kustannusluokat."
      ],
      [
        "Kuinka tehdä ensimmäinen VigorBuy-tilauksesi",
        "Rekisteröidy VigorBuyssa ja avaa sitten valitsemasi tuotteen alkuperäinen myyjän URL-osoite. Tarkista otsikko, vaihtoehtojen pikkukuvat, kokotaulukko ja määrä ennen maksamista.",
        "Kun tilaus on saapunut varastoon, vertaa tuotekuvia valitun muunnelman tietueisiin. Ratkaise mahdolliset ristiriidat ennen tuotteiden valitsemista paketille.",
        "Tarkista pakatun paketin mitat ja kuljettajan tarjous. Tallenna paketin viite lähetyksen jälkeen ja käytä sitä seurannan seuraamiseen toimituksen kautta."
      ]
    ]
  },
  "hu": {
    "faq": [
      [
        "Hogyan találhatok meg egy terméket?",
        "Adja meg a termék nevét vagy az eredeti cikkazonosítót, és nyissa meg a megfelelő CNFansSP eredményt. Hasonlítsa össze az eladó linkjét rendelés előtt."
      ],
      [
        "Honnan származnak ezek a termékek és fényképek?",
        "Ez a katalógus közvetlenül a CNFansSP-től olvassa be a terméklistákat és a fényképek URL-címeit. Kövesse a Részletek megtekintése lehetőséget a forrásrekord megtekintéséhez."
      ],
      [
        "Melyik hirdetés egyezik a 7632511460 azonosítóval?\nA",
        "A CNFansSP Jersey-60-nak nevezi. A Weidian elemazonosító 7632511460, a CNFansSP részletes oldala pedig 6667.html."
      ],
      [
        "Mi az a VigorBuy táblázat?",
        "Ez az eladói listák katalógusa, amelyet böngészhet, mielőtt megnyitná ugyanazt az adatlapot a VigorBuy segítségével."
      ],
      [
        "Hová vezetnek a kategórialinkek?",
        "Mindegyik megnyitja a megfelelő CNFansSP kategóriát, például cipőket vagy mezt."
      ],
      [
        "Hol regisztrálhatok a VigorBuy szolgáltatásra?",
        "A VigorBuy regisztrációs útvonal megnyitásához használja a fejlécben található Regisztráció hivatkozást."
      ],
      [
        "Hogyan nyithatok meg egy Weidian elemet?",
        "Másolja ki az eredeti Weidian-lista URL-címét, és illessze be a VigorBuy-ba. Győződjön meg arról, hogy az elemazonosító egyezik."
      ],
      [
        "Használhatok Taobao linket?",
        "Illessze be a Taobao tétel teljes URL-címét a VigorBuy-be, és ellenőrizze, hogy mit importál a platform, mielőtt kiválasztana egy lehetőséget."
      ],
      [
        "Mit kell ellenőriznem egy 1688-as adatlapon?",
        "Ellenőrizze a mennyiségi igényt és azt, hogy a feltüntetett ár vonatkozik-e a rendelési méretre."
      ],
      [
        "Miért nem sikerülhet a termék importálása?",
        "Nyissa meg az eredeti eladó oldalát, és ellenőrizze, hogy még mindig él-e. Ha ott működik, másolja ki a teljes URL-t, és próbálkozzon újra a VigorBuy szolgáltatással."
      ],
      [
        "A katalógus ár a végső összeg?",
        "Ellenőrizze a kiválasztott változatot a VigorBuy oldalon, és tekintse át a rendelés végösszegét. A nemzetközi szállítás a költség külön részét képezi."
      ],
      [
        "Hogyan válasszak méretet?",
        "Hasonlítsa össze az eladói táblázatot egy saját ruhadarabjával, ugyanazokat a mérési pontokat és mértékegységeket használva."
      ],
      [
        "Hogyan ellenőrizhetem a színt és a stílust?",
        "Ellenőrizze együtt az eladó opció nevét és indexképét. Mentse el a kiválasztott változatot, hogy összehasonlíthassa a raktári fotókkal."
      ],
      [
        "Mik azok a raktári QC fotók?",
        "Ezek az ügynök raktárába érkezett cikk képei. Kiszállítás előtt hasonlítsa össze őket a megrendelésével."
      ],
      [
        "Mi a teendő, ha egy QC-fotóról kimarad egy fontos részlet?",
        "Ellenőrizze, hogy kérhet-e másik fényképet. Írja le a területet vagy mérést, amelyet látnia kell."
      ],
      [
        "Mi van, ha a minőségellenőrzési fotón nem a megfelelő elem látható?",
        "Mentse el a fényképet és az eredeti rendelési kijelölést, majd vegye fel a kapcsolatot az ügyfélszolgálattal, amíg a cikk még a raktárban van."
      ],
      [
        "Mi számít bele a szállítási becslésbe?",
        "Használja az úticélt és a becsült csomagolt súlyt és méreteket. A csomag becsomagolása után ellenőrizze a szállítói árajánlatot."
      ],
      [
        "Mi a térfogatsúly?",
        "Ez a csomag méretein alapuló becslés. Egy szállítótársaság használhatja a díj kiszámításához."
      ],
      [
        "Konszolidáljam a raktári cikkeket?",
        "Hasonlítsa össze a különálló és kombinált csomagajánlatokat. A terjedelmes vagy korlátozott tételek kombinálása előtt ellenőrizze az egyes útvonalak határait."
      ],
      [
        "Hol tudom ellenőrizni a csomagkövetést?",
        "Nyissa meg a csomagnyilvántartást a VigorBuy fiókjában. Ha megjelenik egy nyomkövetési szám, ellenőrizze azt a megnevezett szolgáltatónál."
      ],
      [
        "Kérhetek visszaküldést?",
        "Ellenőrizze a megrendelés aktuális visszaküldési lehetőségeit és az eladó feltételeit. A szállítás jóváhagyása előtt kérdezze meg a támogatást a határidőről és a díjakról."
      ],
      [
        "Hogyan ellenőrizhetem, hogy érvényes-e a kupon?",
        "VigorBuy-fiókjában ellenőrizze a kupon lejáratát, a minimális költést és a jogosult költségeket, majd fizetés előtt ellenőrizze, hogy ez megjelenik-e a végösszegben."
      ]
    ],
    "guides": [
      [
        "A VigorBuy táblázat használata",
        "Kezdje a termék nevével vagy az eredeti eladó tételazonosítójával. A Jersey-60 esetében a Weidian azonosító 7632511460. A katalógus név szerinti keresése hasznos tartalék, ha az azonosító keresés nem ad eredményt.",
        "Nyissa meg a CNFansSP adatait az adatlap megtekintéséhez, és kövesse az eredeti eladó linkjét. Tartsa a termékazonosítót az eladó URL-je mellett. A CNFansSP részletes címében található szám azonosítja a katalógusoldalt, és eltérhet az eladó azonosítójától.",
        "Rendelés előtt hasonlítsa össze a változatot és az aktuális eladói árat a Vigorban. Mentse el az eredeti listát és a kiválasztott opciót, hogy később mindkettőt össze tudja hasonlítani a raktári fényképekkel."
      ],
      [
        "Weidian link megnyitása a VigorBuy-ban",
        "Nyissa meg az eladó oldalát, és másolja ki a Weidian termék teljes URL-címét. Keresse meg az itemID paramétert. Ha egy rövid megosztási linket másolt, először nyissa meg, és ellenőrizze, hová vezet.",
        "Illessze be az eredeti URL-t a VigorBuy-be. A Weidian termékútvonal nyilvános példája a /product/2/7632511460. Hasonlítsa össze a kapott listát a CNFansSP-ben található Jersey-60-zal, és ellenőrizze a kiválasztott lehetőséget.",
        "Ha a hirdetés nem töltődik be, tesztelje külön az eladó linkjét. A sikertelen importálást tartalmazó látható eladói adatlap hasznos eset, ha a teljes URL-lel együtt jelenteni kell az ügyfélszolgálatnak."
      ],
      [
        "Hogyan ellenőrizheti a Taobao-listát rendelés előtt",
        "Nyissa meg az eredeti Taobao-listát, hogy megtalálja a közvetlen hivatkozást. A kirakat- és kampányoldalakon több termék is megjelenhet, ezért másolás előtt keresse meg a pontos tételt.",
        "Illessze be a linket a VigorBuy-ba. Hasonlítsa össze a bélyegképeket és az opciós címkéket az eladói oldallal, különösen az olyan listák esetében, amelyek egy teljes terméket és egyes alkatrészeket is árulnak.",
        "Megrendelés előtt ellenőrizze az aktuális árat, mennyiséget és a belföldi díjakat. Mentse el a kiválasztott opciót és az eladó mérettáblázatát, hogy a raktári ellenőrzés során hivatkozhasson rájuk."
      ],
      [
        "Árak és mennyiségek összehasonlítása a 1688-as számon",
        "Kezdje az ajánlat konkrét URL-jével, és határozza meg a minimális rendelési mennyiséget. Olvassa el az egyes árszintek alatti apró betűs részt, hogy megtudja, hány egységet igényel.",
        "Nyissa meg az ajánlatot a VigorBuy-ban, és válassza ki a kívánt változatot. Ellenőrizze, hogy a hirdetés darabonként, készletenként vagy csomagonként értékesíthető-e. Szorozza meg az egységárat az egységek számával, és hasonlítsa össze az árajánlattal.",
        "Tekintse át a belföldi fuvarozási és az eladói visszaküldési feltételeket a kért mennyiségre vonatkozóan. Ha az ügynöki árajánlat eltér a várt szinttől, rendelés előtt kérdezze meg, hogy melyik szintet és egységszámot használta."
      ],
      [
        "A Vigor ellenőrzése Vásároljon QC fényképeket",
        "Nyissa meg a rendelés raktári nyilvántartását, és erősítse meg, hogy a fényképek a kiválasztott változathoz tartoznak. Ellenőrizze az általános színt, a címkét, és számolja össze az eredeti listával.",
        "Nagyítson rá varratokra, kötőelemekre és nyomtatott területekre. Méretérzékeny rendeléseknél hasonlítsa össze a látható méretet az eladói táblázattal, és győződjön meg arról, hogy a szalag a megfelelő ponttól kezdődik.",
        "Ha egy fontos szög vagy mérés hiányzik, ellenőrizze az újabb fénykép kérésének lehetőségeit. Adja meg a pontos sorrendet, és magyarázza el, mit kell ellenőrizni a feladás jóváhagyása előtt."
      ],
      [
        "A Vigor becslése Vásároljon szállítást",
        "Gyűjtsd össze az úticélt, a várható csomagolt súlyt és méreteket. Ha csak a tétel súlya áll rendelkezésre, készítsen külön becslést a csomagolásról, és jelölje meg az árajánlatot ideiglenesnek.",
        "Hasonlítsa össze az azonos bemenetekhez megjelenített útvonalakat. Ellenőrizze, hogy mely vonalak használnak térfogatsúlyt, és tekintse át a csomagkorlátozásokat és a becslő által jelzett extra költségeket.",
        "Futtassa újra a becslést a végső raktári mérésekkel. Jegyezze fel az útvonal nevét és az árat együtt, így a végső árajánlat különbsége a súlyra, a méretekre vagy az útvonalválasztásra vezethető vissza."
      ],
      [
        "Hogyan olvassa el a VigorBuy csomagkövetést",
        "Keresse meg a csomagrekordot, és jegyezze fel a szállítót, a nyomkövetési számot és az utolsó frissítést. A megrendelés feldolgozása, a raktárba érkezés és a nemzetközi kiszállítás külön szakaszok.",
        "Miután a szolgáltató felismerte a számot, olvassa el a legutóbbi szkennelést és annak időbélyegét. Amikor az utolsó mérföld fuvarozója szerepel a listában, ellenőrizze, hogy biztosít-e frissebb helyi kézbesítési frissítést.",
        "Ha a követés megakad az útvonalra vonatkozó becslésen túl, lépjen kapcsolatba az ügyfélszolgálattal a csomagazonosító, a szállító, a nyomkövetési szám és az utolsó vizsgálat megadásával. Tartsa ezeket az adatokat egy üzenetben."
      ],
      [
        "Raktári probléma felvetése a VigorBuy segítségével",
        "Ellenőrizze a rendelési és raktári nyilvántartásokat, amint megjelennek az ellenőrzési fotók. Ha egy változat hibás vagy sérült, mentse el a megfelelő képet és az eredeti eladóválasztást.",
        "Nyissa meg a rendelés támogatási opcióját a nemzetközi kiszállítás jóváhagyása előtt. Írja le a konkrét különbséget, és kérdezze meg, hogy melyik visszaküldési, csere- vagy ellenőrzési lehetőség érvényes.",
        "Írásban erősítse meg a határidőt, a belföldi visszaküldési költséget és az egyéb költségeket. Az elérhető jogorvoslat az eladótól, a tételtől és a megrendelés aktuális állapotától függhet."
      ],
      [
        "Egy VigorBuy rendelés teljes költségének kiszámítása",
        "A rendelési oldalon írja le az aktuális változat árat és a belföldi szállítás összegét. Kövesse nyomon a pénznemet és az árfolyamot, hogy következetesen összehasonlíthassa az árajánlatokat.",
        "Adja hozzá a nemzetközi szállítási árajánlatot és a kiválasztott szolgáltatásokat, például a csomagolást vagy az extra fényképeket. Tekintse meg a fizetési összesítést a csomagjára ténylegesen érvényes díjakról.",
        "Adott esetben külön sorolja fel a lehetséges úticél díjakat. Két rendelés összehasonlításakor tartsa meg ugyanazt a pénznemet, és mindkettőre ugyanazt a költségkategóriát adja meg."
      ],
      [
        "Első VigorBuy rendelés leadása",
        "Regisztráljon a VigorBuy oldalon, majd nyissa meg a kiválasztott cikk eredeti eladói URL-jét. Fizetés előtt ellenőrizze a címet, az opciók bélyegképét, a mérettáblázatot és a mennyiséget.",
        "Miután a megrendelés megérkezett a raktárba, hasonlítsa össze a cikk fotóit a kiválasztott változatról készült rekordjával. Szüntesse meg az eltéréseket, mielőtt kiválasztja a tételeket egy csomaghoz.",
        "Tekintse át a csomagolt csomag méreteit és a szállítói árajánlatot. Az elküldés után mentse el a csomag referenciáját, és használja a nyomon követéshez a kézbesítésig."
      ]
    ]
  },
  "bg": {
    "faq": [
      [
        "Как да намеря продукт?",
        "Въведете името на продукта или ИД на оригиналния артикул и отворете съответния CNFansSP резултат. Сравнете връзката на продавача, преди да поръчате."
      ],
      [
        "Откъде идват тези продукти и снимки?",
        "Този каталог чете списъци с продукти и URL адреси на снимки директно от CNFansSP. Следвайте Преглед на подробности, за да видите изходния запис."
      ],
      [
        "Коя обява съответства на ID 7632511460?",
        "CNFansSP го изброява като Jersey-60. ID на Weidian елемент е 7632511460, а страницата с подробности за CNFansSP е 6667.html."
      ],
      [
        "Какво е електронна таблица на VigorBuy?",
        "Това е каталог с обяви за продавачи, които можете да разгледате, преди да отворите същата обява с VigorBuy."
      ],
      [
        "Къде водят връзките към категории?",
        "Всеки отваря съответстващата категория CNFansSP, като Обувки или Джърси."
      ],
      [
        "Къде да се регистрирам за VigorBuy?",
        "Използвайте връзката Регистрация в заглавката, за да отворите маршрута за регистрация на VigorBuy."
      ],
      [
        "Как да отворя Weidian елемент?",
        "Копирайте оригиналния URL адрес на Weidian и го поставете във VigorBuy. Потвърдете, че идентификаторът на елемента съвпада."
      ],
      [
        "Мога ли да използвам връзка към Taobao?",
        "Поставете пълния URL адрес на артикул Taobao във VigorBuy и проверете какво импортира платформата, преди да изберете опция."
      ],
      [
        "Какво трябва да проверя в обява 1688?",
        "Проверете изискването за количество и дали показаната цена се отнася за размера на вашата поръчка."
      ],
      [
        "Защо даден продукт може да не успее да импортира?",
        "Отворете страницата на оригиналния продавач, за да проверите дали все още е на живо. Ако работи там, копирайте пълния URL адрес и опитайте отново във VigorBuy."
      ],
      [
        "Каталожната цена крайната сума ли е?",
        "Проверете избрания вариант на VigorBuy и прегледайте общата сума на поръчката. Международната доставка е отделна част от разходите."
      ],
      [
        "Как да избера размер?",
        "Сравнете диаграмата на продавача с дреха, която притежавате, като използвате същите точки на измерване и единици."
      ],
      [
        "Как да проверя цвят и стил?",
        "Проверете заедно името на опцията и миниатюрата на продавача. Запазете избрания от вас вариант, за да можете да го сравните със складови снимки."
      ],
      [
        "Какво представляват складовите QC снимки?",
        "Това са изображения на артикула, получен в склада на агента. Сравнете ги с вашата поръчка преди изпращане."
      ],
      [
        "Какво става, ако QC снимка пропусне важен детайл?",
        "Проверете дали можете да поискате друга снимка. Опишете площта или измерването, което трябва да видите."
      ],
      [
        "Какво става, ако QC снимка показва грешен артикул?",
        "Запазете снимката и оригиналния избор на поръчка, след което се свържете с поддръжката, докато артикулът е все още в склада."
      ],
      [
        "Какво влиза в прогнозата за доставка?",
        "Използвайте вашата дестинация и очакваното тегло и размери на опаковката. Проверете офертата на превозвача, след като пратката ви бъде опакована."
      ],
      [
        "Какво е обемно тегло?",
        "Това е приблизителна оценка въз основа на размерите на опаковката. Една корабна линия може да го използва за изчисляване на таксата."
      ],
      [
        "Трябва ли да консолидирам складови артикули?",
        "Сравнете отделни и комбинирани оферти за пратки. Проверете ограниченията на всеки маршрут, преди да комбинирате обемисти или ограничени елементи."
      ],
      [
        "Къде да проверя проследяването на пратки?",
        "Отворете записа на колета във вашия VigorBuy акаунт. След като се появи номер за проследяване, проверете го при посочения оператор."
      ],
      [
        "Мога ли да поискам връщане?",
        "Проверете текущите опции за връщане на поръчката и условията на продавача. Попитайте поддръжката за крайния срок и таксите, преди да одобрите пратката."
      ],
      [
        "Как да проверя дали важи купон?",
        "Проверете акаунта си във VigorBuy за изтичане на валидността на купона, минимални разходи и допустими такси, след което проверете дали се появява в общата сума, преди да платите."
      ]
    ],
    "guides": [
      [
        "Как да използвате електронна таблица на VigorBuy",
        "Започнете с името на продукта или оригиналния ID на артикула на продавача. За Jersey-60 идентификаторът на Weidian е 7632511460. Търсенето в каталога по име е полезен резервен вариант, когато търсенето на ID не върне резултат.",
        "Отворете подробностите за CNFansSP, за да прегледате обявата и следвайте връзката на оригиналния продавач. Запазете идентификатора на продукта до URL адреса на продавача. Номерът в подробния адрес на CNFansSP идентифицира страницата на каталога и може да се различава от идентификатора на продавача.",
        "Сравнете варианта и текущата продажна цена във VigorBuy, преди да поръчате. Запазете оригиналната обява и избраната опция, за да можете да проверите и двете спрямо снимките на склада по-късно."
      ],
      [
        "Как да отворите Weidian връзка във VigorBuy",
        "Отворете страницата на продавача и копирайте пълния URL адрес на продукта Weidian. Потърсете параметъра itemID. Ако сте копирали кратка връзка за споделяне, първо я отворете и проверете накъде води.",
        "Поставете оригиналния URL във VigorBuy. Публичен пример за продуктовия маршрут на Weidian е /product/2/7632511460. Сравнете получения списък с Jersey-60 в CNFansSP и проверете избраната опция.",
        "Ако обявата не успее да се зареди, тествайте връзката на продавача отделно. Видима обява на продавач с неуспешно импортиране е полезен случай за докладване на поддръжката заедно с пълния URL адрес."
      ],
      [
        "Как да проверите обява в Taobao, преди да поръчате",
        "Отворете оригиналния списък на Taobao, за да намерите директна връзка към артикул. Страниците на магазина и кампаниите могат да показват няколко продукта, така че навигирайте до точния артикул, преди да копирате.",
        "Поставете връзката във VigorBuy. Сравнете миниатюри и етикети с опции със страницата на продавача, особено за обяви, които продават както цял артикул, така и отделни части.",
        "Проверете текущата цена, количеството и вътрешните такси, преди да направите поръчката. Запазете избраната опция и таблицата с размери на продавача, за да можете да ги използвате по време на преглед на склада."
      ],
      [
        "Как да сравняваме цените и количествата на 1688",
        "Започнете с конкретния URL адрес на офертата и идентифицирайте минималното количество за поръчка. Прочетете дребния шрифт под всяко ценово ниво, за да видите колко единици изисква.",
        "Отворете офертата във VigorBuy и изберете желания вариант. Проверете дали обявата се продава на бройка, комплект или опаковка. Умножете единичната цена по броя на единиците и я сравнете с офертата.",
        "Прегледайте вътрешните условия за товари и връщане от продавача за заявеното количество. Ако офертата на агента се различава от нивото, което очаквате, попитайте кое ниво и брой единици са били използвани, преди да поръчате."
      ],
      [
        "Как да проверите снимките на VigorBuy QC",
        "Отворете записа на склада за вашата поръчка и потвърдете, че снимките принадлежат към избрания от вас вариант. Проверете общия цвят, етикет и брой спрямо оригиналния списък.",
        "Увеличете шевовете, закопчалките и отпечатаните области. За чувствителни към размера поръчки сравнете видимо измерване с диаграмата на продавача и се уверете, че лентата започва в правилната точка.",
        "Ако важен ъгъл или измерване липсва, проверете опциите за заявка на друга снимка. Дайте на поддръжката точната поръчка и обяснете какво трябва да се провери, преди да одобрите изпращането."
      ],
      [
        "Как да оцените доставката на VigorBuy",
        "Съберете вашата дестинация, очаквано тегло и размери на опаковката. Ако е налично само тегло на артикула, запазете отделна оценка за опаковката и маркирайте офертата като временна.",
        "Сравнете маршрутите, показани за едни и същи входове. Проверете кои линии използват обемно тегло и прегледайте ограниченията за пратки и всички допълнителни такси, посочени от оценителя.",
        "Изпълнете оценката отново с окончателните складови измервания. Запишете името на маршрута и цената заедно, така че разликата в крайната оферта да може да бъде проследена до тегло, размери или избор на маршрут."
      ],
      [
        "Как да четем проследяването на пратки VigorBuy",
        "Намерете записа на колета и отбележете превозвача, номера за проследяване и последната актуализация. Обработката на поръчката, пристигането в склада и международното изпращане са отделни етапи.",
        "След като операторът разпознае номера, прочетете последното сканиране и неговото клеймо за време. Когато превозвачът на последната миля е посочен, проверете дали предоставя по-нова актуализация за местна доставка.",
        "Ако проследяването се забави над приблизителната стойност, показана за вашия маршрут, свържете се с екипа за поддръжка с ID на колета, превозвач, номер за проследяване и последно сканиране. Съхранявайте тези подробности заедно в едно съобщение."
      ],
      [
        "Как да повдигнете проблем със склад с VigorBuy",
        "Проверете записите на поръчките и склада веднага щом се появят снимки от проверката. Ако даден вариант е грешен или повреден, запазете съответното изображение и оригиналния избор на продавача.",
        "Отворете опцията за поддръжка за поръчката, преди да одобрите международното изпращане. Опишете конкретната разлика и попитайте кои опции за връщане, замяна или проверка се прилагат.",
        "Потвърдете писмено крайния срок, разходите за връщане в страната и всички други такси. Наличното средство за защита може да зависи от продавача, артикула и текущия статус на поръчката."
      ],
      [
        "Как да изчислим общата цена на поръчка от VigorBuy",
        "Запишете текущата цена на варианта и сумата за вътрешна доставка от страницата за поръчка. Проследявайте валутата и обменния курс, за да можете последователно да сравнявате котировките.",
        "Добавете офертата за международна доставка и всички избрани услуги като опаковане или допълнителни снимки. Проверете обобщената информация за плащане за таксите, които действително се прилагат за вашата пратка.",
        "Избройте възможните дестинационни такси отделно, когато е приложимо. Когато сравнявате две поръчки, запазете една и съща валута и включете едни и същи разходни категории и за двете."
      ],
      [
        "Как да направите първата си поръчка от VigorBuy",
        "Регистрирайте се във VigorBuy, след което отворете URL адреса на оригиналния продавач за артикула, който сте избрали. Проверете заглавието, миниатюрите на опциите, таблицата с размери и количеството, преди да платите.",
        "След като поръчката стигне до склада, сравнете снимките на артикула с вашия запис на избрания вариант. Разрешете всяко несъответствие, преди да изберете елементи за колет.",
        "Прегледайте размерите на опакованите пратки и офертата на превозвача. Запазете препратката към колета след изпращане и я използвайте, за да следвате проследяването чрез доставка."
      ]
    ]
  },
  "lt": {
    "faq": [
      [
        "Kaip rasti prekę?",
        "Įveskite produkto pavadinimą arba originalios prekės ID ir atidarykite atitinkamą CNFansSP rezultatą. Prieš užsakydami palyginkite pardavėjo nuorodą."
      ],
      [
        "Iš kur gauti šie produktai ir nuotraukos?",
        "Šis katalogas nuskaito produktų sąrašus ir nuotraukų URL tiesiogiai iš CNFansSP. Norėdami pamatyti šaltinio įrašą, spustelėkite Rodyti išsamią informaciją."
      ],
      [
        "Kuris įrašas atitinka ID 7632511460?",
        "CNFansSP nurodo jį kaip Jersey-60. Weidian elemento ID yra 7632511460, o CNFansSP išsamios informacijos puslapis yra 6667.html."
      ],
      [
        "Kas yra VigorBuy skaičiuoklė?",
        "Tai pardavėjų sąrašų katalogas, kurį galite naršyti prieš atidarydami tą patį įrašą naudodami VigorBuy."
      ],
      [
        "Kur veda kategorijų nuorodos?",
        "Kiekvienas atveria atitinkamą CNFansSP kategoriją, pvz., Batai arba Džersis."
      ],
      [
        "Kur registruotis „VigorBuy“?",
        "Norėdami atidaryti VigorBuy registracijos maršrutą, naudokite antraštėje esančią nuorodą Registruotis."
      ],
      [
        "Kaip atidaryti Weidian prekę?",
        "Nukopijuokite pradinį Weidian sąrašo URL ir įklijuokite jį į VigorBuy. Patvirtinkite, kad prekės ID sutampa."
      ],
      [
        "Ar galiu naudoti Taobao nuorodą?",
        "Įklijuokite visą „Taobao“ prekės URL į „VigorBuy“ ir prieš pasirinkdami parinktį patikrinkite, ką platforma importuoja."
      ],
      [
        "Ką turėčiau patikrinti 1688 sąraše?",
        "Patikrinkite kiekio reikalavimą ir ar nurodyta kaina tinka jūsų užsakymo dydžiui."
      ],
      [
        "Kodėl gali nepavykti importuoti gaminio?",
        "Atidarykite pirminį pardavėjo puslapį, kad patikrintumėte, ar jis vis dar veikia. Jei jis veikia, nukopijuokite visą URL ir bandykite dar kartą naudodami „VigorBuy“."
      ],
      [
        "Ar katalogo kaina yra galutinė suma?",
        "Patikrinkite pasirinktą variantą VigorBuy ir peržiūrėkite bendrą užsakymo sumą. Tarptautinis siuntimas yra atskira išlaidų dalis."
      ],
      [
        "Kaip pasirinkti dydį?",
        "Palyginkite pardavėjo lentelę su jums priklausančiu drabužiu, naudodami tuos pačius matavimo taškus ir vienetus."
      ],
      [
        "Kaip patikrinti spalvą ir stilių?",
        "Kartu patikrinkite pardavėjo parinkties pavadinimą ir miniatiūrą. Išsaugokite pasirinktą variantą, kad galėtumėte palyginti jį su sandėlio nuotraukomis."
      ],
      [
        "Kas yra sandėlio QC nuotraukos?",
        "Tai yra agento sandėlyje gautos prekės vaizdai. Prieš išsiųsdami palyginkite juos su savo užsakymu."
      ],
      [
        "Ką daryti, jei QC nuotraukoje praleista svarbi detalė?",
        "Patikrinkite, ar galite paprašyti kitos nuotraukos. Aprašykite plotą arba matavimą, kurį turite pamatyti."
      ],
      [
        "Ką daryti, jei QC nuotraukoje rodomas netinkamas elementas?",
        "Išsaugokite nuotrauką ir originalų užsakymo pasirinkimą, tada susisiekite su palaikymo komanda, kol prekė vis dar yra sandėlyje."
      ],
      [
        "Kas įtraukiama į siuntimo sąmatą?",
        "Naudokite kelionės tikslą ir numatomą pakuotės svorį bei matmenis. Patikrinkite vežėjo pasiūlymą, kai jūsų siuntinys bus supakuotas."
      ],
      [
        "Kas yra tūrinis svoris?",
        "Tai įvertinimas, pagrįstas pakuotės matmenimis. Siuntimo linija gali jį naudoti apskaičiuodama mokestį."
      ],
      [
        "Ar turėčiau konsoliduoti sandėlio prekes?",
        "Palyginkite atskirų ir kombinuotų siuntų kainas. Prieš derindami didelių gabaritų ar ribotus elementus, patikrinkite kiekvieno maršruto ribas."
      ],
      [
        "Kur patikrinti siuntinio sekimą?",
        "Atidarykite siuntinio įrašą savo VigorBuy paskyroje. Kai pasirodys stebėjimo numeris, patikrinkite jį su nurodytu operatoriumi."
      ],
      [
        "Ar galiu prašyti grąžinimo?",
        "Patikrinkite dabartines užsakymo grąžinimo parinktis ir pardavėjo sąlygas. Prieš patvirtindami siuntą, teiraukitės pagalbos dėl termino ir mokesčių."
      ],
      [
        "Kaip patikrinti, ar kuponas galioja?",
        "Patikrinkite VigorBuy paskyroje kupono galiojimo pabaigą, minimalias išlaidas ir tinkamus mokesčius, tada prieš mokėdami patikrinkite, ar jie yra bendroje sumoje."
      ]
    ],
    "guides": [
      [
        "Kaip naudoti VigorBuy skaičiuoklę",
        "Pradėkite nuo produkto pavadinimo arba originalaus pardavėjo prekės ID. Jersey-60 Weidian identifikatorius yra 7632511460. Ieškoti kataloge pagal pavadinimą yra naudinga atsarginė priemonė, kai ID paieška negauna rezultato.",
        "Atidarykite CNFansSP informaciją, kad patikrintumėte sąrašą ir sekite originalią pardavėjo nuorodą. Produkto ID laikykite kartu su pardavėjo URL. CNFansSP išsamios informacijos adresu esantis numeris identifikuoja katalogo puslapį ir gali skirtis nuo pardavėjo ID.",
        "Prieš užsakydami palyginkite variantą ir dabartinę pardavėjo kainą VigorPirkdami. Išsaugokite pradinį sąrašą ir pasirinktą parinktį, kad vėliau galėtumėte juos patikrinti pagal sandėlio nuotraukas."
      ],
      [
        "Kaip atidaryti Weidian nuorodą VigorBuy",
        "Atidarykite pardavėjo puslapį ir nukopijuokite visą Weidian produkto URL. Ieškokite parametro itemID. Jei nukopijavote trumpą bendrinimo nuorodą, pirmiausia atidarykite ją ir patikrinkite, kur ji veda.",
        "Įklijuokite pradinį URL į VigorBuy. Viešas Weidian produkto maršruto pavyzdys yra /product/2/7632511460. Palyginkite gautą sąrašą su Jersey-60 CNFansSP ir patikrinkite pasirinktą parinktį.",
        "Jei įrašo nepavyksta įkelti, išbandykite pardavėjo nuorodą atskirai. Matomas pardavėjo sąrašas su nepavykusiu importavimu yra naudingas atvejis, apie kurį reikia pranešti palaikymo tarnybai kartu su visu URL."
      ],
      [
        "Kaip patikrinti „Taobao“ sąrašą prieš užsakant",
        "Atidarykite originalų Taobao sąrašą, kad rastumėte tiesioginę elemento nuorodą. Parduotuvės ir kampanijos puslapiuose gali būti rodomi keli produktai, todėl prieš kopijuodami eikite į konkretų elementą.",
        "Įklijuokite nuorodą į VigorBuy. Palyginkite miniatiūras ir parinkčių etiketes su pardavėjo puslapiu, ypač sąrašuose, kuriuose parduodama ir visa prekė, ir atskiros dalys.",
        "Prieš pateikdami užsakymą patikrinkite esamą kainą, kiekį ir vidaus mokesčius. Išsaugokite pasirinktą parinktį ir pardavėjo dydžių lentelę, kad galėtumėte jas peržiūrėti sandėlio peržiūros metu."
      ],
      [
        "Kaip palyginti kainas ir kiekius 1688",
        "Pradėkite nuo konkretaus pasiūlymo URL ir nurodykite minimalų užsakymo kiekį. Perskaitykite smulkiu šriftu po kiekviena kainų pakopa, kad sužinotumėte, kiek vienetų reikia.",
        "Atidarykite pasiūlymą VigorBuy ir pasirinkite norimą variantą. Patikrinkite, ar skelbimas parduodamas vienetais, rinkiniais ar pakuotėmis. Padauginkite vieneto kainą iš vienetų skaičiaus ir palyginkite ją su kaina.",
        "Peržiūrėkite pageidaujamo kiekio vidaus krovinių ir pardavėjo grąžinimo sąlygas. Jei agento pasiūlymas skiriasi nuo tos pakopos, kurios tikėjotės, prieš užsakydami paklauskite, kuri pakopa ir vienetų skaičius buvo naudojami."
      ],
      [
        "Kaip patikrinti VigorPirkite QC nuotraukas",
        "Atidarykite savo užsakymo sandėlio įrašą ir patvirtinkite, kad nuotraukos priklauso jūsų pasirinktam variantui. Patikrinkite bendrą spalvą, etiketę ir palyginkite su pradiniu sąrašu.",
        "Padidinkite siūles, tvirtinimo detales ir spausdintas vietas. Dydžiui jautrių užsakymų atveju palyginkite matomą išmatavimą su pardavėjo diagrama ir įsitikinkite, kad juosta prasideda reikiamame taške.",
        "Jei trūksta svarbaus kampo ar matavimo, patikrinkite parinktis, kad galėtumėte prašyti kitos nuotraukos. Pateikite tikslų užsakymą ir paaiškinkite, ką reikia patikrinti prieš patvirtinant siuntimą."
      ],
      [
        "Kaip apskaičiuoti VigorPirk pristatymą",
        "Surinkite kelionės tikslą, numatomą pakuotės svorį ir matmenis. Jei yra tik prekės svoris, pasirašykite atskirą pakuotės sąmatą ir pažymėkite kainą kaip preliminarią.",
        "Palyginkite tų pačių įėjimų rodomus maršrutus. Patikrinkite, kuriose linijose naudojamas tūrinis svoris, ir peržiūrėkite siuntų apribojimus bei visus papildomus mokesčius, kuriuos nurodo sąmatos.",
        "Dar kartą paleiskite sąmatą su galutiniais sandėlio matavimais. Įrašykite maršruto pavadinimą ir kainą kartu, kad galutinės kainos skirtumą būtų galima atsekti pagal svorį, matmenis arba maršruto pasirinkimą."
      ],
      [
        "Kaip perskaityti „VigorBuy“ siuntų sekimą",
        "Raskite siuntinio įrašą ir pažymėkite vežėją, sekimo numerį ir paskutinį atnaujinimą. Užsakymų apdorojimas, pristatymas į sandėlį ir tarptautinis išsiuntimas yra atskiri etapai.",
        "Kai vežėjas atpažins numerį, perskaitykite naujausią nuskaitymą ir jo laiko žymą. Kai sąraše yra paskutinės mylios vežėjas, patikrinkite, ar jis pateikia naujesnį vietinio pristatymo naujinį.",
        "Jei sekimas užstringa daugiau nei nurodyta jūsų maršrute, susisiekite su palaikymo tarnyba ir nurodykite siuntinio ID, vežėją, sekimo numerį ir paskutinį nuskaitymą. Laikykite šią informaciją kartu viename pranešime."
      ],
      [
        "Kaip iškelti sandėlio problemą naudojant VigorBuy",
        "Patikrinkite užsakymus ir sandėlio įrašus, kai tik pasirodys patikrinimo nuotraukos. Jei variantas netinkamas arba pažeistas, išsaugokite atitinkamą vaizdą ir pradinį pardavėjo pasirinkimą.",
        "Prieš patvirtindami tarptautinį siuntimą, atidarykite užsakymo palaikymo parinktį. Apibūdinkite konkretų skirtumą ir paklauskite, kurios grąžinimo, keitimo ar patikrinimo galimybės taikomos.",
        "Patvirtinkite terminą, vidaus grąžinimo išlaidas ir visus kitus mokesčius raštu. Galimos teisės gynimo priemonės gali priklausyti nuo pardavėjo, prekės ir esamos užsakymo būsenos."
      ],
      [
        "Kaip apskaičiuoti bendrą VigorBuy užsakymo kainą",
        "Užsakymo puslapyje užsirašykite esamą varianto kainą ir šalies pristatymo sumą. Stebėkite valiutą ir valiutos kursą, kad galėtumėte nuosekliai palyginti kainas.",
        "Pridėkite tarptautinio pristatymo kainą ir visas pasirinktas paslaugas, pvz., pakavimą ar papildomas nuotraukas. Patikrinimo suvestinėje rasite mokesčių, kurie iš tikrųjų taikomi jūsų siuntiniui.",
        "Jei reikia, atskirai išvardykite galimus kelionės tikslo mokesčius. Lygindami du užsakymus, palikite tą pačią valiutą ir įtraukite tas pačias abiejų išlaidų kategorijas."
      ],
      [
        "Kaip pateikti pirmąjį VigorBuy užsakymą",
        "Užsiregistruokite VigorBuy, tada atidarykite pradinį pasirinktos prekės pardavėjo URL. Prieš mokėdami patikrinkite pavadinimą, parinkčių miniatiūras, dydžių lentelę ir kiekį.",
        "Užsakymui pasiekus sandėlį, palyginkite prekės nuotraukas su savo įrašu apie pasirinktą variantą. Išspręskite visus neatitikimus prieš pasirinkdami siuntinio prekes.",
        "Peržiūrėkite supakuoto siuntinio išmatavimus ir vežėjo kainą. Išsaugokite siuntinio nuorodą po pateikimo ir naudokite ją sekdami siuntos pristatymą."
      ]
    ]
  },
  "ko": {
    "faq": [
      [
        "제품을 어떻게 찾나요?",
        "제품 이름 또는 원래 항목 ID를 입력하고 일치하는 CNFansSP 결과를 엽니다. 주문하기 전에 판매자 링크를 비교하세요."
      ],
      [
        "이 제품과 사진의 출처는 어디입니까?",
        "이 카탈로그는 CNFansSP에서 직접 제품 목록과 사진 URL을 읽습니다. 세부정보 보기를 따라 원본 레코드를 확인하세요."
      ],
      [
        "ID 7632511460과 일치하는 목록은 무엇입니까?",
        "CNFansSP는 이를 Jersey-60으로 표시합니다. Weidian 항목 ID는 7632511460이고 CNFansSP 세부 정보 페이지는 6667.html입니다."
      ],
      [
        "VigorBuy 스프레드시트란 무엇입니까?",
        "VigorBuy로 동일한 목록을 열기 전에 찾아볼 수 있는 판매자 목록 카탈로그입니다."
      ],
      [
        "카테고리 링크는 어디로 연결되나요?",
        "각각은 신발 또는 저지와 같은 일치하는 CNFansSP 범주를 엽니다."
      ],
      [
        "VigorBuy에 어디에서 등록합니까?",
        "헤더의 등록 링크를 사용하여 VigorBuy 등록 경로를 엽니다."
      ],
      [
        "웨이디안 아이템을 어떻게 열 수 있나요?",
        "원래 Weidian 목록 URL을 복사하여 VigorBuy에 붙여넣습니다. 항목 ID가 일치하는지 확인하세요."
      ],
      [
        "타오바오 링크를 사용할 수 있나요?",
        "전체 Taobao 항목 URL을 VigorBuy에 붙여넣고 옵션을 선택하기 전에 플랫폼에서 가져오는 항목을 확인하세요."
      ],
      [
        "1688 목록에서 무엇을 확인해야 합니까?",
        "수량 요구사항과 표시된 가격이 주문 크기에 적용되는지 확인하세요."
      ],
      [
        "제품 수입에 실패하는 이유는 무엇입니까?",
        "원래 판매자 페이지를 열어 아직 판매 중인지 확인하세요. 작동하는 경우 전체 URL을 복사하고 VigorBuy에서 다시 시도하세요."
      ],
      [
        "카탈로그 가격이 최종 금액인가요?",
        "VigorBuy에서 선택한 변형을 확인하고 총 주문량을 검토하세요. 국제배송비는 별도 비용입니다."
      ],
      [
        "사이즈는 어떻게 선택하나요?",
        "동일한 측정 지점과 단위를 사용하여 판매자 차트를 귀하가 소유한 의류와 비교하세요."
      ],
      [
        "색상과 스타일을 어떻게 확인합니까?",
        "판매자의 옵션명과 썸네일을 함께 확인해보세요. 선택한 변형을 저장하여 창고 사진과 비교할 수 있습니다."
      ],
      [
        "창고 QC 사진은 무엇입니까?",
        "대리점 창고에 입고된 물품의 이미지입니다. 발송하기 전에 주문한 내용과 비교하십시오."
      ],
      [
        "QC 사진에서 중요한 세부 사항을 놓치면 어떻게 됩니까?",
        "다른 사진을 요청할 수 있는지 확인하세요. 확인해야 할 영역이나 측정값을 설명하세요."
      ],
      [
        "QC 사진에 잘못된 항목이 표시되면 어떻게 되나요?",
        "사진과 원래 주문 선택 사항을 저장한 다음 품목이 아직 창고에 있는 동안 지원팀에 문의하세요."
      ],
      [
        "배송 견적에는 어떤 내용이 포함되나요?",
        "목적지와 예상 포장 중량 및 규격을 사용하세요. 소포가 포장되면 운송업체 견적을 확인하십시오."
      ],
      [
        "부피무게란 무엇입니까?",
        "패키지 크기를 기준으로 한 추정치입니다. 운송 회사는 이를 사용하여 요금을 계산할 수 있습니다."
      ],
      [
        "창고 품목을 통합해야 합니까?",
        "개별 소포 견적과 결합 소포 견적을 비교합니다. 부피가 크거나 제한된 물품을 합치기 전에 각 경로의 한도를 확인하세요."
      ],
      [
        "소포 추적은 어디서 확인하나요?",
        "VigorBuy 계정에서 소포 기록을 엽니다. 추적 번호가 나타나면 지정된 운송업체에 확인하세요."
      ],
      [
        "반품을 요청할 수 있나요?",
        "주문의 현재 반품 옵션과 판매자 조건을 확인하세요. 배송을 승인하기 전에 마감일과 요금에 대해 지원팀에 문의하세요."
      ],
      [
        "쿠폰 적용 여부는 어떻게 확인하나요?",
        "VigorBuy 계정에서 쿠폰 만료, 최소 지출 및 적격 요금을 확인한 다음 결제하기 전에 총액에 나타나는지 확인하세요."
      ]
    ],
    "guides": [
      [
        "VigorBuy 스프레드시트를 사용하는 방법",
        "제품 이름 또는 원래 판매자 항목 ID로 시작합니다. Jersey-60의 경우 Weidian 식별자는 7632511460입니다. ID 검색에서 결과가 반환되지 않을 경우 이름으로 카탈로그를 검색하는 것이 유용한 대체 방법입니다.",
        "CNFansSP 세부 정보를 열어 목록을 검사하고 원래 판매자 링크를 따르세요. 판매자 URL과 함께 제품 ID를 유지하세요. CNFansSP 세부 주소의 번호는 카탈로그 페이지를 식별하며 판매자 ID와 다를 수 있습니다.",
        "주문하기 전에 VigorBuy에서 변형 제품과 현재 판매자 가격을 비교하세요. 원래 목록과 선택한 옵션을 저장하면 나중에 창고 사진과 비교하여 확인할 수 있습니다."
      ],
      [
        "VigorBuy에서 Weidian 링크를 여는 방법",
        "판매자 페이지를 열고 전체 Weidian 제품 URL을 복사하세요. itemID 매개변수를 찾으세요. 짧은 공유 링크를 복사한 경우 먼저 링크를 열고 링크가 연결되는 위치를 확인하세요.",
        "원래 URL을 VigorBuy에 붙여넣습니다. Weidian 제품 경로의 공개 예는 /product/2/7632511460입니다. 결과 목록을 CNFansSP의 Jersey-60과 비교하고 선택한 옵션을 확인합니다.",
        "목록이 로드되지 않으면 판매자 링크를 별도로 테스트하십시오. 가져오기가 실패한 표시되는 판매자 목록은 전체 URL과 함께 지원팀에 보고하는 유용한 사례입니다."
      ],
      [
        "주문하기 전에 Taobao 목록을 확인하는 방법",
        "원본 Taobao 목록을 열어 직접 항목 링크를 찾으세요. 매장 및 캠페인 페이지에는 여러 제품이 표시될 수 있으므로 복사하기 전에 정확한 품목으로 이동하세요.",
        "VigorBuy에 링크를 붙여넣습니다. 특히 전체 품목과 개별 부품을 모두 판매하는 목록의 경우 축소판 및 옵션 라벨을 판매자 페이지와 비교하십시오.",
        "주문하기 전에 현재 가격, 수량, 국내 수수료를 확인하세요. 창고 검토 시 참조할 수 있도록 선택한 옵션과 판매자 사이즈 차트를 저장하세요."
      ],
      [
        "1688의 가격과 수량을 비교하는 방법",
        "특정 제안 URL로 시작하고 최소 주문 수량을 식별하십시오. 각 가격대 아래의 작은 글씨를 읽어보고 필요한 단위 수를 확인하세요.",
        "VigorBuy에서 제안을 열고 원하는 변형을 선택하십시오. 목록이 조각, 세트, ​​팩 단위로 판매되는지 확인하세요. 단가에 단가를 곱하여 견적과 비교해 보세요.",
        "요청 수량에 대한 국내 화물 및 판매자 반품 조건을 검토하세요. 상담원 견적이 예상한 계층과 다른 경우 주문하기 전에 어떤 계층과 단위 개수가 사용되었는지 문의하세요."
      ],
      [
        "VigorBuy QC 사진 검사 방법",
        "주문에 대한 창고 기록을 열고 사진이 선택한 변형에 속하는지 확인하십시오. 전체 색상, 라벨 및 개수를 원래 목록과 비교하여 확인하세요.",
        "솔기, 패스너 및 인쇄된 영역을 확대합니다. 크기에 민감한 주문의 경우 눈에 보이는 측정값을 판매자 차트와 비교하고 테이프가 올바른 지점에서 시작하는지 확인하세요.",
        "중요한 각도나 치수가 누락된 경우 추가 사진 요청 옵션을 확인하세요. 정확한 주문을 지원하고 배송을 승인하기 전에 확인해야 할 사항을 설명합니다."
      ],
      [
        "VigorBuy 배송비 추정 방법",
        "목적지, 예상 포장 중량 및 규격을 수집하세요. 품목 중량만 사용할 수 있는 경우 포장에 대한 별도 견적을 유지하고 견적을 임시로 표시하세요.",
        "동일한 입력에 대해 표시된 경로를 비교하십시오. 어떤 라인이 부피 중량을 사용하는지 확인하고 소포 제한 사항과 견적자가 표시한 추가 요금을 검토하세요.",
        "최종 창고 측정값으로 견적을 다시 실행합니다. 최종 견적의 차이를 무게, 치수 또는 경로 선택으로 추적할 수 있도록 경로 이름과 가격을 함께 기록하십시오."
      ],
      [
        "VigorBuy 소포 추적을 읽는 방법",
        "소포 기록을 찾아 운송업체, 추적 번호 및 마지막 업데이트를 기록해 둡니다. 주문 처리, 창고 도착 및 해외 배송은 별도의 단계입니다.",
        "이동통신사가 번호를 인식하면 가장 최근의 스캔과 해당 타임스탬프를 읽습니다. 라스트 마일 운송업체가 나열되면 최신 지역 배송 업데이트를 제공하는지 확인하세요.",
        "경로에 표시된 예상보다 추적이 지연되는 경우 소포 ID, 운송업체, 추적 번호 및 마지막 스캔을 통해 지원팀에 문의하세요. 해당 세부정보를 하나의 메시지에 함께 보관하세요."
      ],
      [
        "VigorBuy로 창고 문제를 제기하는 방법",
        "검사 사진이 나타나는 즉시 주문 및 창고 기록을 확인하세요. 변형 상품이 잘못되었거나 손상된 경우 관련 이미지와 원래 판매자 선택을 저장하세요.",
        "해외 배송을 승인하기 전에 주문에 대한 지원 옵션을 엽니다. 구체적인 차이점을 설명하고 어떤 반품, 교환 또는 검사 옵션이 적용되는지 문의하세요.",
        "기한, 국내 반품 비용 및 기타 비용을 서면으로 확인하십시오. 사용 가능한 구제 방법은 판매자, 품목 및 현재 주문 상태에 따라 달라질 수 있습니다."
      ],
      [
        "VigorBuy 주문의 총 비용을 계산하는 방법",
        "주문 페이지에서 현재 변형 가격과 국내 배송 금액을 적어주세요. 통화 및 환율을 추적하여 지속적으로 견적을 비교할 수 있습니다.",
        "국제 배송 견적과 포장, 추가 사진 등 선택한 서비스를 추가하세요. 실제로 소포에 적용되는 요금은 결제 요약에서 확인하세요.",
        "해당되는 경우 가능한 목적지 요금을 별도로 나열하십시오. 두 주문을 비교할 때 동일한 통화를 유지하고 두 주문 모두에 대해 동일한 비용 범주를 포함하십시오."
      ],
      [
        "첫 번째 VigorBuy 주문 방법",
        "VigorBuy에 등록한 다음 선택한 항목의 원래 판매자 URL을 엽니다. 결제 전 제목, 옵션 썸네일, 사이즈 차트, 수량을 확인하세요.",
        "주문이 창고에 도착한 후 항목 사진을 선택한 변형에 대한 기록과 비교하십시오. 소포에 대한 품목을 선택하기 전에 불일치를 해결하십시오.",
        "포장된 소포 치수 및 운송업체 견적을 검토합니다. 제출 후 소포 참조를 저장하고 배송까지 추적하는 데 사용합니다."
      ]
    ]
  },
  "es": {
    "faq": [
      [
        "¿Cómo encuentro un producto?",
        "Ingrese el nombre del producto o el ID del artículo original y abra el resultado CNFansSP correspondiente. Compara el enlace del vendedor antes de realizar el pedido."
      ],
      [
        "¿De dónde proceden estos productos y fotografías?",
        "Este catálogo lee listados de productos y URL de fotografías directamente desde CNFansSP. Siga Ver detalles para ver el registro de origen."
      ],
      [
        "¿Qué listado coincide con el ID 7632511460?",
        "CNFansSP lo enumera como Jersey-60. El ID del artículo de Weidian es 7632511460 y la página de detalles de CNFansSP es 6667.html."
      ],
      [
        "¿Qué es una hoja de cálculo de VigorBuy?",
        "Es un catálogo de listados de vendedores que puede explorar antes de abrir el mismo listado con VigorBuy."
      ],
      [
        "¿A dónde conducen los enlaces de categorías?",
        "Cada uno abre la categoría CNFansSP correspondiente, como Zapatos o Jersey."
      ],
      [
        "¿Dónde me registro en VigorBuy?",
        "Utilice el enlace Registrarse en el encabezado para abrir la ruta de registro de VigorBuy."
      ],
      [
        "¿Cómo abro un artículo Weidian?",
        "Copie la URL del listado original de Weidian y péguela en VigorBuy. Confirme que el ID del artículo coincida."
      ],
      [
        "¿Puedo utilizar un enlace de Taobao?",
        "Pegue la URL completa del artículo de Taobao en VigorBuy y verifique lo que importa la plataforma antes de seleccionar una opción."
      ],
      [
        "¿Qué debo verificar en un listado 1688?",
        "Verifique el requisito de cantidad y si el precio mostrado se aplica al tamaño de su pedido."
      ],
      [
        "¿Por qué podría no importarse un producto?",
        "Abra la página del vendedor original para comprobar si todavía está activa. Si funciona allí, copie la URL completa y vuelva a intentarlo en VigorBuy."
      ],
      [
        "¿El precio del catálogo es el importe final?",
        "Verifique la variante seleccionada en VigorBuy y revise el total del pedido. El envío internacional es una parte separada del costo."
      ],
      [
        "¿Cómo elijo una talla?",
        "Compara la tabla del vendedor con una prenda de tu propiedad, utilizando los mismos puntos y unidades de medida."
      ],
      [
        "¿Cómo verifico el color y el estilo?",
        "Verifique el nombre de la opción del vendedor y la miniatura juntos. Guarde la variante que seleccionó para poder compararla con las fotos del almacén."
      ],
      [
        "¿Qué son las fotos de control de calidad del almacén?",
        "Son imágenes del artículo recibido en el almacén del agente. Compárelos con su pedido antes del envío."
      ],
      [
        "¿Qué pasa si a una foto de control de calidad se le escapa un detalle importante?",
        "Consulta si puedes solicitar otra foto. Describe el área o medida que necesitas ver."
      ],
      [
        "¿Qué pasa si una foto de control de calidad muestra el artículo incorrecto?",
        "Guarde la foto y la selección del pedido original, luego comuníquese con el soporte mientras el artículo aún está en el almacén."
      ],
      [
        "¿Qué incluye una estimación de envío?",
        "Utilice su destino y el peso y las dimensiones estimados del embalaje. Consulte la cotización del transportista una vez que su paquete esté empaquetado."
      ],
      [
        "¿Qué es el peso volumétrico?",
        "Es una estimación basada en las dimensiones del paquete. Una línea naviera puede utilizarlo para calcular el cargo."
      ],
      [
        "¿Debo consolidar los artículos del almacén?",
        "Compare cotizaciones de paquetes separados y combinados. Verifique los límites de cada ruta antes de combinar artículos voluminosos o restringidos."
      ],
      [
        "¿Dónde verifico el seguimiento de paquetes?",
        "Abra el registro de paquete en su cuenta VigorBuy. Una vez que aparezca un número de seguimiento, verifíquelo con el transportista designado."
      ],
      [
        "¿Puedo solicitar una devolución?",
        "Consulta las opciones de devolución vigentes del pedido y las condiciones del vendedor. Pregunte a soporte sobre la fecha límite y los cargos antes de aprobar el envío."
      ],
      [
        "¿Cómo verifico si se aplica un cupón?",
        "Verifique en su cuenta VigorBuy el vencimiento del cupón, el gasto mínimo y los cargos elegibles, luego verifique que aparezca en el total antes de pagar."
      ]
    ],
    "guides": [
      [
        "Cómo utilizar una hoja de cálculo de VigorBuy",
        "Comience con el nombre del producto o el ID del artículo original del vendedor. Para Jersey-60, el identificador Weidian es 7632511460. Buscar en el catálogo por nombre es una alternativa útil cuando una búsqueda de ID no arroja ningún resultado.",
        "Abra los detalles de CNFansSP para inspeccionar el listado y siga el enlace original del vendedor. Mantenga el ID del producto junto con la URL del vendedor. El número en una dirección detallada de CNFansSP identifica la página del catálogo y puede diferir del ID del vendedor.",
        "Compare la variante y el precio de vendedor actual en VigorBuy antes de realizar el pedido. Guarde el listado original y la opción seleccionada para que pueda comparar ambas con las fotos del almacén más adelante."
      ],
      [
        "Cómo abrir un enlace Weidian en VigorBuy",
        "Abra la página del vendedor y copie la URL completa del producto Weidian. Busque el parámetro itemID. Si copió un enlace breve para compartir, ábralo primero y verifique a dónde conduce.",
        "Pegue la URL original en VigorBuy. Un ejemplo público de su ruta de productos Weidian es /product/2/7632511460. Compare el listado resultante con Jersey-60 en CNFansSP y verifique la opción seleccionada.",
        "Si el listado no se carga, pruebe el enlace del vendedor por separado. Un listado de vendedor visible con una importación fallida es un caso útil para informar al soporte junto con la URL completa."
      ],
      [
        "Cómo consultar un listado de Taobao antes de realizar el pedido",
        "Abra el listado original de Taobao para encontrar un enlace directo al artículo. Las páginas de escaparate y campaña pueden mostrar varios productos, así que navegue hasta el artículo exacto antes de copiar.",
        "Pegue el enlace en VigorBuy. Compare miniaturas y etiquetas de opciones con la página del vendedor, especialmente para listados que venden tanto un artículo completo como partes individuales.",
        "Verifique el precio actual, la cantidad y las tarifas nacionales antes de realizar el pedido. Guarde la opción seleccionada y la tabla de tallas del vendedor para poder consultarlas durante la revisión del almacén."
      ],
      [
        "Cómo comparar precios y cantidades en 1688",
        "Comience con la URL de oferta específica e identifique la cantidad mínima de pedido. Lea la letra pequeña debajo de cada nivel de precios para ver cuántas unidades requiere.",
        "Abra la oferta en VigorBuy y seleccione la variante deseada. Comprueba si el anuncio se vende por pieza, juego o paquete. Multiplica el precio unitario por el número de unidades y compáralo con la cotización.",
        "Revise el flete nacional y las condiciones de devolución del vendedor para la cantidad solicitada. Si la cotización del agente difiere del nivel que esperaba, pregunte qué nivel y recuento de unidades se utilizaron antes de realizar el pedido."
      ],
      [
        "Cómo inspeccionar VigorBuy fotos de control de calidad",
        "Abra el registro de almacén de su pedido y confirme que las fotos pertenecen a la variante que seleccionó. Verifique el color general, la etiqueta y cuente con el listado original.",
        "Amplíe las costuras, los sujetadores y las áreas impresas. Para pedidos en los que el tamaño es importante, compare una medida visible con la tabla del vendedor y asegúrese de que la cinta comience en el punto correcto.",
        "Si falta algún ángulo o medida importante, marca las opciones para solicitar otra foto. Proporcione al soporte el pedido exacto y explique qué se debe verificar antes de aprobar el envío."
      ],
      [
        "Cómo estimar VigorComprar envío",
        "Recoja su destino, peso y dimensiones esperados del embalaje. Si solo está disponible el peso del artículo, mantenga una estimación separada para el embalaje y márquela como provisional.",
        "Compare las rutas mostradas para las mismas entradas. Consulta qué líneas utilizan peso volumétrico y revisa las restricciones de paquetería y los cargos extras indicados por el perito.",
        "Ejecute nuevamente el presupuesto con las medidas finales del almacén. Registre el nombre de la ruta y el precio juntos para que se pueda atribuir una diferencia en la cotización final al peso, las dimensiones o la elección de la ruta."
      ],
      [
        "Cómo leer el seguimiento de paquetes de VigorBuy",
        "Busque el registro del paquete y anote el transportista, el número de seguimiento y la última actualización. El procesamiento de pedidos, la llegada al almacén y el envío internacional son etapas separadas.",
        "Una vez que el operador reconozca el número, lea el escaneo más reciente y su marca de tiempo. Cuando aparezca el transportista de última milla, verifique si proporciona una actualización de entrega local más reciente.",
        "Si el seguimiento se detiene más allá de la estimación mostrada para su ruta, comuníquese con el soporte con el ID del paquete, el transportista, el número de seguimiento y el último escaneo. Mantenga esos detalles juntos en un solo mensaje."
      ],
      [
        "Cómo plantear un problema de almacén con VigorBuy",
        "Verifique los registros de pedidos y de almacén tan pronto como aparezcan las fotos de inspección. Si una variante es incorrecta o está dañada, guarde la imagen correspondiente y la selección original del vendedor.",
        "Abra la opción de soporte para el pedido antes de aprobar el envío internacional. Describa la diferencia específica y pregunte qué opciones de devolución, cambio o inspección se aplican.",
        "Confirme la fecha límite, el costo de devolución nacional y cualquier otro cargo por escrito. El remedio disponible puede depender del vendedor, del artículo y del estado actual del pedido."
      ],
      [
        "Cómo calcular el coste total de un pedido de VigorBuy",
        "Anote el precio de la variante actual y el monto del envío nacional en la página del pedido. Realice un seguimiento de la moneda y el tipo de cambio para poder comparar cotizaciones de manera consistente.",
        "Agregue la cotización de envío internacional y cualquier servicio elegido, como embalaje o fotos adicionales. Consulte el resumen de pago para conocer los cargos que realmente se aplican a su paquete.",
        "Enumere los posibles cargos de destino por separado cuando corresponda. Al comparar dos pedidos, mantenga la misma moneda e incluya las mismas categorías de costos para ambos."
      ],
      [
        "Cómo realizar su primer pedido de VigorBuy",
        "Regístrese en VigorBuy, luego abra la URL del vendedor original para el artículo que eligió. Verifique el título, las miniaturas de las opciones, la tabla de tallas y la cantidad antes de pagar.",
        "Después de que el pedido llegue al almacén, compare las fotos del artículo con su registro de la variante seleccionada. Resuelva cualquier discrepancia antes de seleccionar artículos para un paquete.",
        "Revise las medidas del paquete empaquetado y la cotización del transportista. Guarde la referencia del paquete después del envío y utilícela para seguir el seguimiento hasta la entrega."
      ]
    ]
  },
  "fr": {
    "faq": [
      [
        "Comment trouver un produit ?",
        "Saisissez le nom du produit ou l'ID de l'article d'origine et ouvrez le résultat CNFansSP correspondant. Comparez le lien du vendeur avant de commander."
      ],
      [
        "D'où viennent ces produits et ces photos ?",
        "Ce catalogue lit les listes de produits et les URL de photos directement depuis CNFansSP. Suivez Afficher les détails pour voir l’enregistrement source."
      ],
      [
        "Quelle annonce correspond à l'ID 7632511460 ?",
        "CNFansSP le répertorie comme Jersey-60. L'ID de l'article Weidian est 7632511460 et la page de détails du CNFansSP est 6667.html."
      ],
      [
        "Qu'est-ce qu'une feuille de calcul VigorBuy ?",
        "Il s'agit d'un catalogue d'annonces de vendeurs que vous pouvez parcourir avant d'ouvrir la même annonce avec VigorBuy."
      ],
      [
        "Où mènent les liens de catégorie ?",
        "Chacun ouvre la catégorie CNFansSP correspondante, telle que Chaussures ou Maillot."
      ],
      [
        "Où puis-je m'inscrire à VigorBuy ?",
        "Utilisez le lien S'inscrire dans l'en-tête pour ouvrir la voie d'inscription VigorBuy."
      ],
      [
        "Comment ouvrir un article Weidian ?",
        "Copiez l'URL originale de la liste Weidian et collez-la dans VigorBuy. Confirmez que l'ID de l'article correspond."
      ],
      [
        "Puis-je utiliser un lien Taobao ?",
        "Collez l'URL complète de l'article Taobao dans VigorBuy et vérifiez ce que la plateforme importe avant de sélectionner une option."
      ],
      [
        "Que dois-je vérifier sur une annonce 1688 ?",
        "Vérifiez la quantité requise et si le prix affiché s'applique à la taille de votre commande."
      ],
      [
        "Pourquoi l'importation d'un produit peut-elle échouer ?",
        "Ouvrez la page du vendeur d'origine pour vérifier si elle est toujours en ligne. Si cela fonctionne là-bas, copiez l'URL complète et réessayez sur VigorBuy."
      ],
      [
        "Le prix catalogue est-il le montant final ?",
        "Vérifiez la variante sélectionnée sur VigorBuy et consultez le total de la commande. L’expédition internationale constitue une partie distincte du coût."
      ],
      [
        "Comment choisir une taille ?",
        "Comparez le tableau du vendeur avec un vêtement que vous possédez, en utilisant les mêmes points et unités de mesure."
      ],
      [
        "Comment puis-je vérifier la couleur et le style ?",
        "Vérifiez ensemble le nom et la vignette de l’option du vendeur. Enregistrez la variante que vous avez sélectionnée afin de pouvoir la comparer avec les photos de l'entrepôt."
      ],
      [
        "Que sont les photos de contrôle qualité de l'entrepôt ?",
        "Ce sont des images de l'article reçu à l'entrepôt de l'agent. Comparez-les avec votre commande avant expédition."
      ],
      [
        "Que faire si une photo QC manque un détail important ?",
        "Vérifiez si vous pouvez demander une autre photo. Décrivez la zone ou la mesure que vous devez voir."
      ],
      [
        "Que se passe-t-il si une photo QC montre le mauvais article ?",
        "Enregistrez la photo et la sélection de commande originale, puis contactez l'assistance pendant que l'article est encore à l'entrepôt."
      ],
      [
        "Qu'est-ce qui entre dans une estimation d'expédition ?",
        "Utilisez votre destination ainsi que le poids et les dimensions estimés de l'emballage. Vérifiez le devis du transporteur une fois votre colis emballé."
      ],
      [
        "Qu'est-ce que le poids volumétrique ?",
        "Il s'agit d'une estimation basée sur les dimensions du colis. Une compagnie maritime peut l’utiliser pour calculer les frais."
      ],
      [
        "Dois-je regrouper les articles de l’entrepôt ?",
        "Comparez les devis de colis séparés et combinés. Vérifiez les limites de chaque itinéraire avant de combiner des articles volumineux ou restreints."
      ],
      [
        "Où puis-je vérifier le suivi des colis ?",
        "Ouvrez le dossier de colis dans votre compte VigorBuy. Une fois qu'un numéro de suivi apparaît, vérifiez-le auprès du transporteur désigné."
      ],
      [
        "Puis-je demander un retour ?",
        "Vérifiez les options de retour actuelles de la commande et les conditions du vendeur. Renseignez-vous sur le délai et les frais avant d'approuver l'expédition."
      ],
      [
        "Comment puis-je vérifier si un coupon s'applique ?",
        "Vérifiez votre compte VigorBuy pour connaître l'expiration du coupon, la dépense minimale et les frais éligibles, puis vérifiez qu'il apparaît dans le total avant de payer."
      ]
    ],
    "guides": [
      [
        "Comment utiliser une feuille de calcul VigorBuy",
        "Commencez par le nom du produit ou l'ID d'article du vendeur d'origine. Pour Jersey-60, l'identifiant Weidian est 7632511460. La recherche dans le catalogue par nom est une solution de secours utile lorsqu'une recherche d'ID ne renvoie pas de résultat.",
        "Ouvrez les détails du CNFansSP pour inspecter la liste et suivez le lien du vendeur d'origine. Conservez l'ID du produit à côté de l'URL du vendeur. Le numéro dans une adresse détaillée du CNFansSP identifie la page du catalogue et peut différer de l'identifiant du vendeur.",
        "Comparez la variante et le prix vendeur actuel dans VigorBuy avant de commander. Enregistrez la liste d'origine et l'option sélectionnée afin de pouvoir vérifier les deux plus tard par rapport aux photos de l'entrepôt."
      ],
      [
        "Comment ouvrir un lien Weidian dans VigorBuy",
        "Ouvrez la page du vendeur et copiez l'URL complète du produit Weidian. Recherchez le paramètre itemID. Si vous avez copié un court lien de partage, ouvrez-le d'abord et vérifiez où il mène.",
        "Collez l'URL d'origine dans VigorBuy. Un exemple public de sa gamme de produits Weidian est /product/2/7632511460. Comparez la liste obtenue avec Jersey-60 dans CNFansSP et vérifiez l'option sélectionnée.",
        "Si l'annonce ne se charge pas, testez le lien du vendeur séparément. Une liste de vendeurs visible avec un échec d'importation est un cas utile à signaler au support avec l'URL complète."
      ],
      [
        "Comment vérifier une liste Taobao avant de commander",
        "Ouvrez la liste Taobao originale pour trouver un lien direct vers un article. Les pages de vitrine et de campagne peuvent afficher plusieurs produits, alors accédez à l'article exact avant de le copier.",
        "Collez le lien dans VigorBuy. Comparez les vignettes et les étiquettes d'options avec la page du vendeur, en particulier pour les annonces qui vendent à la fois un article complet et des pièces individuelles.",
        "Vérifiez le prix actuel, la quantité et les frais nationaux avant de passer la commande. Enregistrez l'option sélectionnée et le tableau des tailles du vendeur afin de pouvoir vous y référer lors de l'examen de l'entrepôt."
      ],
      [
        "Comment comparer les prix et les quantités sur 1688",
        "Commencez par l'URL de l'offre spécifique et identifiez la quantité minimale de commande. Lisez les petits caractères sous chaque niveau de prix pour voir combien d’unités il nécessite.",
        "Ouvrez l'offre dans VigorBuy et sélectionnez la variante souhaitée. Vérifiez si l'annonce se vend à la pièce, en ensemble ou en pack. Multipliez le prix unitaire par le nombre d'unités et comparez-le avec le devis.",
        "Vérifiez les conditions de transport intérieur et de retour du vendeur pour la quantité demandée. Si le devis de l'agent diffère du niveau auquel vous vous attendiez, demandez quel niveau et quel nombre d'unités ont été utilisés avant de commander."
      ],
      [
        "Comment inspecter les photos VigorBuy QC",
        "Ouvrez l'enregistrement d'entrepôt de votre commande et confirmez que les photos appartiennent à la variante que vous avez sélectionnée. Vérifiez la couleur générale, l’étiquette et comptez par rapport à la liste originale.",
        "Zoomez sur les coutures, les attaches et les zones imprimées. Pour les commandes sensibles à la taille, comparez une mesure visible avec le tableau du vendeur et assurez-vous que le ruban commence au bon point.",
        "S'il manque un angle ou une mesure importante, vérifiez les options pour demander une autre photo. Donnez à l'assistance la commande exacte et expliquez ce qui doit être vérifié avant d'approuver l'expédition."
      ],
      [
        "Comment estimer l'expédition VigorBuy",
        "Collectez votre destination, le poids et les dimensions emballés prévus. Si seul le poids de l'article est disponible, conservez une estimation distincte pour l'emballage et marquez le devis comme provisoire.",
        "Comparez les itinéraires affichés pour les mêmes entrées. Vérifiez quelles lignes utilisent le poids volumétrique et examinez les restrictions de colis et tous les frais supplémentaires indiqués par l'estimateur.",
        "Exécutez à nouveau l'estimation avec les mesures finales de l'entrepôt. Enregistrez le nom de l'itinéraire et le prix ensemble afin qu'une différence dans le devis final puisse être attribuée au poids, aux dimensions ou au choix de l'itinéraire."
      ],
      [
        "Comment lire le suivi des colis VigorBuy",
        "Recherchez le dossier du colis et notez le transporteur, le numéro de suivi et la dernière mise à jour. Le traitement des commandes, l’arrivée à l’entrepôt et l’expédition internationale sont des étapes distinctes.",
        "Une fois que l'opérateur reconnaît le numéro, lisez l'analyse la plus récente et son horodatage. Lorsque le transporteur du dernier kilomètre est répertorié, vérifiez s'il fournit une mise à jour de livraison locale plus récente.",
        "Si le suivi s'arrête au-delà de l'estimation indiquée pour votre itinéraire, contactez l'assistance avec l'identifiant du colis, le transporteur, le numéro de suivi et le dernier scan. Conservez ces détails ensemble dans un seul message."
      ],
      [
        "Comment soulever un problème d'entrepôt avec VigorBuy",
        "Vérifiez les enregistrements de commande et d'entrepôt dès que les photos d'inspection apparaissent. Si une variante est erronée ou endommagée, enregistrez l'image correspondante et la sélection originale du vendeur.",
        "Ouvrez l'option d'assistance pour la commande avant d'approuver l'expédition internationale. Décrivez la différence spécifique et demandez quelles options de retour, d'échange ou d'inspection s'appliquent.",
        "Confirmez par écrit la date limite, les frais de retour nationaux et tous les autres frais. Le recours disponible peut dépendre du vendeur, de l'article et de l'état actuel de la commande."
      ],
      [
        "Comment calculer le coût total d'une commande VigorBuy",
        "Notez le prix actuel de la variante et le montant de l'expédition nationale à partir de la page de commande. Suivez la devise et le taux de change afin de pouvoir comparer les devis de manière cohérente.",
        "Ajoutez le devis d'expédition internationale et les services choisis tels que l'emballage ou des photos supplémentaires. Consultez le récapitulatif de paiement pour connaître les frais qui s'appliquent réellement à votre colis.",
        "Répertoriez séparément les frais de destination possibles, le cas échéant. Lorsque vous comparez deux commandes, conservez la même devise et incluez les mêmes catégories de coûts pour les deux."
      ],
      [
        "Comment passer votre première commande VigorBuy",
        "Inscrivez-vous sur VigorBuy, puis ouvrez l'URL du vendeur d'origine pour l'article que vous avez choisi. Vérifiez le titre, les vignettes des options, le tableau des tailles et la quantité avant de payer.",
        "Une fois la commande arrivée à l'entrepôt, comparez les photos des articles avec votre enregistrement de la variante sélectionnée. Résolvez toute incohérence avant de sélectionner des articles pour une parcelle.",
        "Consultez les mesures du colis emballé et le devis du transporteur. Enregistrez la référence du colis après soumission et utilisez-la pour suivre le suivi jusqu'à la livraison."
      ]
    ]
  },
  "it": {
    "faq": [
      [
        "Come trovo un prodotto?",
        "Inserisci il nome del prodotto o l'ID articolo originale e apri il risultato CNFansSP corrispondente. Confronta il link del venditore prima di ordinare."
      ],
      [
        "Da dove provengono questi prodotti e queste foto?",
        "Questo catalogo legge elenchi di prodotti e URL di foto direttamente da CNFansSP. Segui Visualizza dettagli per vedere il record di origine."
      ],
      [
        "Quale inserzione corrisponde all'ID 7632511460?",
        "CNFansSP lo elenca come Jersey-60. L'ID articolo Weidian è 7632511460 e la pagina dei dettagli CNFansSP è 6667.html."
      ],
      [
        "Cos'è un foglio di calcolo VigorBuy?",
        "È un catalogo di inserzioni di venditori che puoi sfogliare prima di aprire la stessa inserzione con VigorBuy."
      ],
      [
        "Dove portano i collegamenti di categoria?",
        "Ciascuno apre la categoria CNFansSP corrispondente, ad esempio Scarpe o Maglia."
      ],
      [
        "Dove posso registrarmi per VigorBuy?",
        "Utilizza il collegamento Registrati nell'intestazione per aprire il percorso di registrazione di VigorBuy."
      ],
      [
        "Come faccio ad aprire un oggetto Weidian?",
        "Copia l'URL dell'elenco Weidian originale e incollalo in VigorBuy. Conferma che l'ID dell'articolo corrisponde."
      ],
      [
        "Posso usare un collegamento Taobao?",
        "Incolla l'URL completo dell'articolo Taobao in VigorBuy e controlla cosa importa la piattaforma prima di selezionare un'opzione."
      ],
      [
        "Cosa devo controllare su un elenco 1688?",
        "Controlla i requisiti di quantità e se il prezzo indicato si applica alla dimensione del tuo ordine."
      ],
      [
        "Perché l'importazione di un prodotto potrebbe non riuscire?",
        "Apri la pagina del venditore originale per verificare se è ancora attiva. Se funziona, copia l'URL completo e riprova su VigorBuy."
      ],
      [
        "Il prezzo di catalogo è l'importo finale?",
        "Controlla la variante selezionata su VigorBuy e controlla il totale dell'ordine. La spedizione internazionale è una parte separata del costo."
      ],
      [
        "Come faccio a scegliere la taglia?",
        "Confronta la tabella del venditore con un capo che possiedi, utilizzando gli stessi punti e unità di misura."
      ],
      [
        "Come posso verificare colore e stile?",
        "Controlla insieme il nome dell'opzione del venditore e la miniatura. Salva la variante selezionata per poterla confrontare con le foto del magazzino."
      ],
      [
        "Cosa sono le foto del controllo di qualità del magazzino?",
        "Sono immagini dell'articolo ricevuto presso il magazzino dell'agente. Confrontali con il tuo ordine prima della spedizione."
      ],
      [
        "Cosa succede se in una foto del controllo qualità manca un dettaglio importante?",
        "Verifica se puoi richiedere un'altra foto. Descrivi l'area o la misurazione che devi vedere."
      ],
      [
        "Cosa succede se una foto del controllo qualità mostra l'articolo sbagliato?",
        "Salva la foto e la selezione dell'ordine originale, quindi contatta l'assistenza mentre l'articolo è ancora in magazzino."
      ],
      [
        "Cosa include una stima di spedizione?",
        "Utilizza la destinazione e il peso e le dimensioni stimate dell'imballaggio. Controlla il preventivo del corriere una volta imballato il pacco."
      ],
      [
        "Cos'è il peso volumetrico?",
        "Si tratta di una stima basata sulle dimensioni del pacco. Una compagnia di navigazione può utilizzarlo per calcolare la tariffa."
      ],
      [
        "Devo consolidare gli articoli di magazzino?",
        "Confronta preventivi di pacchi separati e combinati. Controlla i limiti di ciascun percorso prima di combinare articoli ingombranti o soggetti a restrizioni."
      ],
      [
        "Dove posso verificare la tracciabilità del pacco?",
        "Apri il registro dei pacchi nel tuo account VigorBuy. Una volta visualizzato il numero di tracciabilità, verificalo con il corriere indicato."
      ],
      [
        "Posso richiedere un reso?",
        "Controlla le attuali opzioni di reso dell'ordine e le condizioni del venditore. Chiedi supporto in merito alla scadenza e ai costi prima di approvare la spedizione."
      ],
      [
        "Come posso verificare se è valido un coupon?",
        "Controlla il tuo account VigorBuy per la scadenza del coupon, la spesa minima e le spese idonee, quindi verifica che appaia nel totale prima di pagare."
      ]
    ],
    "guides": [
      [
        "Come utilizzare un foglio di calcolo VigorBuy",
        "Inizia con il nome del prodotto o l'ID articolo originale del venditore. Per Jersey-60, l'identificatore Weidian è 7632511460. La ricerca nel catalogo per nome è un utile fallback quando una ricerca ID non restituisce un risultato.",
        "Apri i dettagli CNFansSP per controllare l'elenco e seguire il collegamento originale del venditore. Mantieni l'ID prodotto accanto all'URL del venditore. Il numero nell'indirizzo di dettaglio CNFansSP identifica la pagina del catalogo e può differire dall'ID del venditore.",
        "Confronta la variante e il prezzo attuale del venditore in VigorBuy prima di ordinare. Salva l'inserzione originale e l'opzione selezionata in modo da poterle confrontare entrambe con le foto del magazzino in seguito."
      ],
      [
        "Come aprire un collegamento Weidian in VigorBuy",
        "Apri la pagina del venditore e copia l'URL completo del prodotto Weidian. Cerca il parametro itemID. Se hai copiato un breve link di condivisione, aprilo prima e verifica dove conduce.",
        "Incolla l'URL originale in VigorBuy. Un esempio pubblico del percorso del prodotto Weidiano è /product/2/7632511460. Confronta l'elenco risultante con Jersey-60 in CNFansSP e verifica l'opzione selezionata.",
        "Se l'elenco non viene caricato, prova il collegamento del venditore separatamente. Un elenco di venditori visibile con un'importazione non riuscita è un caso utile da segnalare all'assistenza insieme all'URL completo."
      ],
      [
        "Come controllare un elenco Taobao prima di ordinare",
        "Apri l'elenco Taobao originale per trovare un collegamento diretto all'articolo. Le pagine del negozio e della campagna possono mostrare diversi prodotti, quindi vai all'articolo esatto prima di copiarlo.",
        "Incolla il collegamento in VigorBuy. Confronta le miniature e le etichette delle opzioni con la pagina del venditore, soprattutto per le inserzioni che vendono sia un articolo completo che singole parti.",
        "Controlla il prezzo attuale, la quantità e le tariffe nazionali prima di effettuare l'ordine. Salva l'opzione selezionata e la tabella delle taglie del venditore in modo da potervi fare riferimento durante la revisione del magazzino."
      ],
      [
        "Come confrontare prezzi e quantità su 1688",
        "Inizia con l'URL dell'offerta specifica e identifica la quantità minima dell'ordine. Leggi le clausole scritte in piccolo sotto ogni fascia di prezzo per vedere quante unità richiede.",
        "Apri l'offerta in VigorBuy e seleziona la variante desiderata. Controlla se l'inserzione vende per pezzo, set o confezione. Moltiplicare il prezzo unitario per il numero di unità e confrontarlo con il preventivo.",
        "Esaminare le condizioni di trasporto nazionale e di restituzione del venditore per la quantità richiesta. Se il preventivo dell'agente è diverso dal livello previsto, chiedi quale livello e numero di unità sono stati utilizzati prima di ordinare."
      ],
      [
        "Come ispezionare le foto QC di VigorBuy",
        "Apri il record di magazzino del tuo ordine e conferma che le foto appartengono alla variante selezionata. Controlla il colore generale, l'etichetta e conta rispetto all'elenco originale.",
        "Zoom su cuciture, elementi di fissaggio e aree stampate. Per ordini sensibili alle dimensioni, confronta una misura visibile con la tabella del venditore e assicurati che il nastro inizi nel punto corretto.",
        "Se manca un angolo o una misura importante, controlla le opzioni per richiedere un'altra foto. Fornisci al supporto l'ordine esatto e spiega cosa deve essere controllato prima di approvare la spedizione."
      ],
      [
        "Come stimare la spedizione di VigorBuy",
        "Raccogli la tua destinazione, il peso e le dimensioni previste per l'imballaggio. Se è disponibile solo il peso dell'articolo, tieni un preventivo separato per l'imballaggio e contrassegna il preventivo come provvisorio.",
        "Confrontare i percorsi indicati per gli stessi ingressi. Verifica quali linee utilizzano il peso volumetrico e rivedi le restrizioni sui pacchi e gli eventuali costi aggiuntivi indicati dal preventivo.",
        "Eseguire nuovamente il preventivo con le misure definitive del magazzino. Registra insieme il nome del percorso e il prezzo in modo che una differenza nel preventivo finale possa essere ricondotta al peso, alle dimensioni o alla scelta del percorso."
      ],
      [
        "Come leggere il tracciamento dei pacchi VigorBuy",
        "Trova il record del pacco e annota il corriere, il numero di tracciabilità e l'ultimo aggiornamento. L'elaborazione degli ordini, l'arrivo al magazzino e la spedizione internazionale sono fasi separate.",
        "Una volta che il corriere riconosce il numero, leggi la scansione più recente e il suo timestamp. Quando viene elencato il corriere dell'ultimo miglio, controlla se fornisce un aggiornamento più recente sulla consegna locale.",
        "Se il monitoraggio delle bancarelle supera la stima mostrata per il tuo percorso, contatta l'assistenza con l'ID del pacco, il corriere, il numero di tracciamento e l'ultima scansione. Conserva questi dettagli insieme in un unico messaggio."
      ],
      [
        "Come sollevare un problema di magazzino con VigorBuy",
        "Controlla gli ordini e i registri di magazzino non appena compaiono le foto dell'ispezione. Se una variante è sbagliata o danneggiata, salva l'immagine pertinente e la selezione originale del venditore.",
        "Apri l'opzione di supporto per l'ordine prima di approvare la spedizione internazionale. Descrivi la differenza specifica e chiedi quali opzioni di reso, cambio o ispezione si applicano.",
        "Confermare per iscritto la scadenza, i costi di restituzione nazionali e qualsiasi altro addebito. Il rimedio disponibile può dipendere dal venditore, dall'articolo e dallo stato attuale dell'ordine."
      ],
      [
        "Come calcolare il costo totale di un ordine VigorBuy",
        "Annota il prezzo della variante corrente e l'importo della spedizione nazionale dalla pagina dell'ordine. Tieni traccia della valuta e del tasso di cambio in modo da poter confrontare le quotazioni in modo coerente.",
        "Aggiungi il preventivo di spedizione internazionale ed eventuali servizi scelti come imballaggio o foto extra. Controlla il riepilogo del check-out per verificare le spese effettivamente applicate al tuo pacco.",
        "Elencare separatamente le possibili spese di destinazione, ove pertinenti. Quando confronti due ordini, mantieni la stessa valuta e includi le stesse categorie di costo per entrambi."
      ],
      [
        "Come effettuare il tuo primo ordine VigorBuy",
        "Registrati su VigorBuy, quindi apri l'URL del venditore originale per l'articolo che hai scelto. Controlla il titolo, le miniature delle opzioni, la tabella delle taglie e la quantità prima di pagare.",
        "Una volta che l'ordine raggiunge il magazzino, confronta le foto dell'articolo con il tuo record della variante selezionata. Risolvere eventuali discrepanze prima di selezionare gli articoli per un pacco.",
        "Controlla le misure dei pacchi imballati e il preventivo del corriere. Salva il riferimento del pacco dopo l'invio e utilizzalo per seguire il tracciamento fino alla consegna."
      ]
    ]
  },
  "pl": {
    "faq": [
      [
        "Jak znaleźć produkt?",
        "Wprowadź nazwę produktu lub oryginalny identyfikator przedmiotu i otwórz pasujący wynik CNFansSP. Przed złożeniem zamówienia porównaj link sprzedawcy."
      ],
      [
        "Skąd pochodzą te produkty i zdjęcia?",
        "Ten katalog odczytuje listy produktów i adresy URL zdjęć bezpośrednio z CNFansSP. Kliknij opcję Wyświetl szczegóły, aby wyświetlić rekord źródłowy."
      ],
      [
        "Który wpis pasuje do identyfikatora 7632511460?",
        "CNFansSP wymienia go jako Jersey-60. Identyfikator produktu Weidian to 7632511460, a strona szczegółów CNFansSP to 6667.html."
      ],
      [
        "Co to jest arkusz kalkulacyjny VigorBuy?",
        "Jest to katalog ofert sprzedawców, który możesz przeglądać przed otwarciem tej samej aukcji w VigorBuy."
      ],
      [
        "Dokąd prowadzą linki kategorii?",
        "Każdy otwiera pasującą kategorię CNFansSP, taką jak Buty lub Koszulka."
      ],
      [
        "Gdzie mogę zarejestrować się w VigorBuy?",
        "Użyj linku Zarejestruj się w nagłówku, aby otworzyć ścieżkę rejestracji VigorBuy."
      ],
      [
        "Jak otworzyć przedmiot Weidian?",
        "Skopiuj oryginalny adres URL aukcji Weidian i wklej go do VigorBuy. Sprawdź, czy identyfikator przedmiotu jest zgodny."
      ],
      [
        "Czy mogę używać łącza Taobao?",
        "Wklej pełny adres URL przedmiotu Taobao do VigorBuy i sprawdź, co platforma importuje przed wybraniem opcji."
      ],
      [
        "Co powinienem sprawdzić na liście 1688?",
        "Sprawdź zapotrzebowanie ilościowe i czy wyświetlana cena dotyczy wielkości Twojego zamówienia."
      ],
      [
        "Dlaczego import produktu może się nie udać?",
        "Otwórz oryginalną stronę sprzedawcy, aby sprawdzić, czy jest nadal aktualna. Jeśli tam zadziała, skopiuj pełny adres URL i spróbuj ponownie na VigorBuy."
      ],
      [
        "Czy cena katalogowa jest kwotą ostateczną?",
        "Sprawdź wybrany wariant na VigorBuy i przejrzyj sumę zamówienia. Wysyłka międzynarodowa stanowi osobną część kosztów."
      ],
      [
        "Jak wybrać rozmiar?",
        "Porównaj tabelę sprzedawców z posiadaną odzieżą, używając tych samych punktów pomiarowych i jednostek."
      ],
      [
        "Jak sprawdzić kolor i styl?",
        "Sprawdź jednocześnie nazwę opcji sprzedającego i miniaturę. Zapisz wybrany wariant, aby móc go porównać ze zdjęciami magazynowymi."
      ],
      [
        "Czym są zdjęcia QC magazynu?",
        "Są to zdjęcia towaru otrzymanego z magazynu agenta. Porównaj je z zamówieniem przed wysyłką."
      ],
      [
        "Co się stanie, jeśli na zdjęciu kontroli jakości pominie się ważny szczegół?",
        "Sprawdź, czy możesz poprosić o kolejne zdjęcie. Opisz obszar lub pomiar, który chcesz zobaczyć."
      ],
      [
        "Co się stanie, jeśli zdjęcie kontroli jakości pokaże niewłaściwy element?",
        "Zapisz zdjęcie i pierwotny wybór zamówienia, a następnie skontaktuj się z obsługą, gdy przedmiot jest jeszcze w magazynie."
      ],
      [
        "Co obejmuje kosztorys wysyłki?",
        "Podaj miejsce docelowe oraz szacunkową wagę i wymiary opakowania. Sprawdź wycenę przewoźnika po spakowaniu przesyłki."
      ],
      [
        "Co to jest masa objętościowa?",
        "Jest to wycena oparta na wymiarach opakowania. Linia żeglugowa może wykorzystać je do obliczenia opłaty."
      ],
      [
        "Czy powinienem konsolidować pozycje magazynowe?",
        "Porównaj oddzielne i łączone oferty przesyłek. Przed połączeniem przedmiotów nieporęcznych lub objętych ograniczeniami sprawdź ograniczenia każdej trasy."
      ],
      [
        "Gdzie mogę sprawdzić śledzenie przesyłki?",
        "Otwórz zapis przesyłek na swoim koncie VigorBuy. Gdy pojawi się numer śledzenia, sprawdź go u wskazanego przewoźnika."
      ],
      [
        "Czy mogę poprosić o zwrot?",
        "Sprawdź aktualne możliwości zwrotu zamówienia i warunki sprzedawcy. Przed zatwierdzeniem wysyłki zapytaj dział obsługi klienta o termin i opłaty."
      ],
      [
        "Jak sprawdzić, czy kupon ma zastosowanie?",
        "Sprawdź swoje konto VigorBuy pod kątem wygaśnięcia kuponu, minimalnych wydatków i kwalifikujących się opłat, a następnie sprawdź, czy pojawia się ono w sumie przed dokonaniem płatności."
      ]
    ],
    "guides": [
      [
        "Jak korzystać z arkusza kalkulacyjnego VigorBuy",
        "Zacznij od nazwy produktu lub identyfikatora oryginalnego przedmiotu sprzedawcy. W przypadku Jersey-60 identyfikator Weidian to 7632511460. Przeszukiwanie katalogu według nazwy jest przydatnym rozwiązaniem awaryjnym, gdy wyszukiwanie identyfikatora nie zwraca wyniku.",
        "Otwórz szczegóły CNFansSP, aby sprawdzić ofertę i skorzystać z oryginalnego linku sprzedawcy. Zachowaj identyfikator produktu obok adresu URL sprzedawcy. Numer w szczegółowym adresie CNFansSP identyfikuje stronę katalogu i może różnić się od identyfikatora sprzedawcy.",
        "Porównaj wariant i aktualną cenę sprzedawcy w VigorBuy przed złożeniem zamówienia. Zapisz oryginalną ofertę i wybraną opcję, aby móc później porównać obie oferty ze zdjęciami magazynu."
      ],
      [
        "Jak otworzyć link Weidian w VigorBuy",
        "Otwórz stronę sprzedawcy i skopiuj pełny adres URL produktu Weidian. Poszukaj parametru itemID. Jeśli skopiowałeś krótki link do udostępniania, otwórz go najpierw i sprawdź, dokąd prowadzi.",
        "Wklej oryginalny adres URL do VigorBuy. Publiczny przykład ścieżki produktów Weidian to /product/2/7632511460. Porównaj wynikową listę z Jersey-60 w CNFansSP i zweryfikuj wybraną opcję.",
        "Jeśli aukcja nie zostanie załadowana, przetestuj osobno link sprzedawcy. Widoczna informacja o sprzedającym z nieudanym importem to przydatny przypadek, który należy zgłosić do działu pomocy wraz z pełnym adresem URL."
      ],
      [
        "Jak sprawdzić listę Taobao przed złożeniem zamówienia",
        "Otwórz oryginalną ofertę Taobao, aby znaleźć bezpośredni link do przedmiotu. Strony sklepu i strony kampanii mogą pokazywać kilka produktów, dlatego przed kopiowaniem przejdź do konkretnego produktu.",
        "Wklej link do VigorBuy. Porównaj miniatury i etykiety opcji ze stroną sprzedawcy, szczególnie w przypadku aukcji, które sprzedają zarówno cały przedmiot, jak i jego poszczególne części.",
        "Przed złożeniem zamówienia sprawdź aktualną cenę, ilość i opłaty krajowe. Zapisz wybraną opcję oraz tabelę rozmiarów sprzedawcy, aby móc się do nich odnieść podczas przeglądu magazynu."
      ],
      [
        "Jak porównać ceny i ilości na 1688",
        "Zacznij od adresu URL konkretnej oferty i określ minimalną ilość zamówienia. Przeczytaj drobny druk pod każdym poziomem cenowym, aby zobaczyć, ile jednostek wymaga.",
        "Otwórz ofertę w VigorBuy i wybierz odpowiedni wariant. Sprawdź, czy aukcja jest sprzedawana na sztuki, zestawy czy paczki. Pomnóż cenę jednostkową przez liczbę jednostek i porównaj z wyceną.",
        "Sprawdź warunki transportu krajowego i zwrotu sprzedawcy dla żądanej ilości. Jeśli wycena agenta różni się od oczekiwanego poziomu, przed złożeniem zamówienia zapytaj, jaki poziom i liczbę jednostek zastosowano."
      ],
      [
        "Jak sprawdzić zdjęcia VigorKup QC",
        "Otwórz zapis magazynowy swojego zamówienia i potwierdź, że zdjęcia należą do wybranego wariantu. Sprawdź ogólny kolor, etykietę i licznik w stosunku do oryginalnej aukcji.",
        "Powiększ szwy, elementy złączne i obszary zadrukowane. W przypadku zamówień, w których zależy od rozmiaru, porównaj widoczny pomiar z tabelą sprzedawcy i upewnij się, że taśma zaczyna się we właściwym miejscu.",
        "Jeśli brakuje ważnego kąta lub pomiaru, sprawdź opcje żądania kolejnego zdjęcia. Przekaż obsłudze dokładne zamówienie i wyjaśnij, co należy sprawdzić przed zatwierdzeniem wysyłki."
      ],
      [
        "Jak oszacować wysyłkę VigorKup",
        "Podaj miejsce docelowe, oczekiwaną wagę i wymiary opakowania. Jeśli dostępna jest tylko waga przedmiotu, należy sporządzić oddzielną wycenę opakowania i oznaczyć wycenę jako tymczasową.",
        "Porównaj trasy pokazane dla tych samych wejść. Sprawdź, które linie korzystają z wagi objętościowej i przejrzyj ograniczenia przesyłek oraz wszelkie dodatkowe opłaty wskazane przez estymator.",
        "Uruchom ponownie oszacowanie, uwzględniając końcowe pomiary magazynowe. Zapisz razem nazwę trasy i cenę, aby różnicę w ostatecznej wycenie można było prześledzić pod względem wagi, wymiarów lub wyboru trasy."
      ],
      [
        "Jak czytać śledzenie przesyłek VigorBuy",
        "Znajdź rejestr przesyłek i zanotuj przewoźnika, numer śledzenia i ostatnią aktualizację. Realizacja zamówienia, przybycie do magazynu i wysyłka międzynarodowa to oddzielne etapy.",
        "Gdy operator rozpozna numer, przeczytaj najnowszy skan i jego sygnaturę czasową. Gdy na liście pojawi się przewoźnik ostatniej mili, sprawdź, czy udostępnia nowszą aktualizację dotyczącą dostawy lokalnej.",
        "Jeśli śledzenie opóźnia się poza szacunkową wartość pokazaną dla Twojej trasy, skontaktuj się z pomocą techniczną, podając identyfikator przesyłki, przewoźnika, numer śledzenia i ostatni skan. Zachowaj te szczegóły w jednej wiadomości."
      ],
      [
        "Jak zgłosić problem magazynowy za pomocą VigorBuy",
        "Sprawdź zamówienia i zapisy magazynowe, gdy tylko pojawią się zdjęcia z kontroli. Jeśli wariant jest nieprawidłowy lub uszkodzony, zapisz odpowiedni obraz i pierwotny wybór sprzedawcy.",
        "Otwórz opcję wsparcia dla zamówienia przed zatwierdzeniem wysyłki międzynarodowej. Opisz konkretną różnicę i zapytaj, jakie opcje zwrotu, wymiany lub kontroli mają zastosowanie.",
        "Potwierdź termin, koszty zwrotu krajowego i wszelkie inne opłaty na piśmie. Dostępne środki zaradcze mogą zależeć od sprzedawcy, przedmiotu i aktualnego statusu zamówienia."
      ],
      [
        "Jak obliczyć całkowity koszt zamówienia VigorBuy",
        "Zapisz aktualną cenę wariantu i kwotę wysyłki krajowej ze strony zamówienia. Śledź walutę i kurs wymiany, aby móc stale porównywać oferty.",
        "Dodaj wycenę wysyłki międzynarodowej oraz wybrane usługi, takie jak pakowanie lub dodatkowe zdjęcia. Sprawdź podsumowanie transakcji, aby dowiedzieć się, jakie opłaty faktycznie dotyczą Twojej przesyłki.",
        "W stosownych przypadkach należy osobno podać możliwe opłaty za miejsce docelowe. Porównując dwa zamówienia, zachowaj tę samą walutę i uwzględnij w obu przypadkach te same kategorie kosztów."
      ],
      [
        "Jak złożyć pierwsze zamówienie VigorBuy",
        "Zarejestruj się w VigorBuy, a następnie otwórz adres URL oryginalnego sprzedawcy wybranego przedmiotu. Przed dokonaniem płatności sprawdź tytuł, miniatury opcji, tabelę rozmiarów i ilość.",
        "Po dotarciu zamówienia do magazynu porównaj zdjęcia przedmiotu z zapisem wybranego wariantu. Rozwiąż wszelkie niedopasowania przed wybraniem elementów do przesyłki.",
        "Sprawdź wymiary zapakowanej przesyłki i wycenę przewoźnika. Zapisz numer przesyłki po przesłaniu i użyj go do śledzenia przesyłki."
      ]
    ]
  },
  "pt": {
    "faq": [
      [
        "Como encontro um produto?",
        "Insira o nome do produto ou ID do item original e abra o resultado CNFansSP correspondente. Compare o link do vendedor antes de fazer o pedido."
      ],
      [
        "De onde vêm esses produtos e fotos?",
        "Este catálogo lê listas de produtos e URLs de fotos diretamente do CNFansSP. Siga Ver detalhes para ver o registro de origem."
      ],
      [
        "Qual listagem corresponde ao ID 7632511460?",
        "CNFansSP o lista como Jersey-60. O ID do item Weidian é 7632511460 e a página de detalhes do CNFansSP é 6667.html."
      ],
      [
        "O que é uma planilha VigorBuy?",
        "É um catálogo de listagens de vendedores que você pode navegar antes de abrir a mesma listagem com VigorBuy."
      ],
      [
        "Para onde levam os links de categoria?",
        "Cada um abre a categoria CNFansSP correspondente, como Sapatos ou Jersey."
      ],
      [
        "Onde me registro no VigorBuy?",
        "Use o link Registrar no cabeçalho para abrir a rota de registro do VigorBuy."
      ],
      [
        "Como abro um item Weidian?",
        "Copie o URL original da listagem Weidian e cole-o no VigorBuy. Confirme se o ID do item corresponde."
      ],
      [
        "Posso usar um link Taobao?",
        "Cole o URL completo do item Taobao no VigorBuy e verifique o que a plataforma importa antes de selecionar uma opção."
      ],
      [
        "O que devo verificar em uma listagem 1688?",
        "Verifique a quantidade necessária e se o preço mostrado se aplica ao tamanho do seu pedido."
      ],
      [
        "Por que um produto pode falhar na importação?",
        "Abra a página do vendedor original para verificar se ela ainda está ativa. Se funcionar aí, copie o URL completo e tente novamente no VigorBuy."
      ],
      [
        "O preço de catálogo é o valor final?",
        "Verifique a variante selecionada no VigorBuy e revise o total do pedido. O envio internacional é uma parte separada do custo."
      ],
      [
        "Como escolho um tamanho?",
        "Compare a tabela do vendedor com uma peça de roupa que você possui, usando os mesmos pontos de medição e unidades."
      ],
      [
        "Como verifico a cor e o estilo?",
        "Verifique o nome da opção do vendedor e a miniatura juntos. Salve a variante selecionada para poder compará-la com as fotos do armazém."
      ],
      [
        "O que são fotos de controle de qualidade do armazém?",
        "São imagens do item recebido no armazém do agente. Compare-os com o seu pedido antes do envio."
      ],
      [
        "E se uma foto de controle de qualidade perder um detalhe importante?",
        "Verifique se você pode solicitar outra foto. Descreva a área ou medida que você precisa ver."
      ],
      [
        "E se uma foto de controle de qualidade mostrar o item errado?",
        "Salve a foto e a seleção original do pedido e entre em contato com o suporte enquanto o item ainda estiver no armazém."
      ],
      [
        "O que entra em uma estimativa de envio?",
        "Use seu destino e peso e dimensões embalados estimados. Verifique a cotação da transportadora assim que seu pacote estiver embalado."
      ],
      [
        "O que é peso volumétrico?",
        "É uma estimativa baseada nas dimensões da embalagem. Uma companhia marítima pode usá-lo para calcular a cobrança."
      ],
      [
        "Devo consolidar itens do armazém?",
        "Compare cotações de pacotes separados e combinados. Verifique os limites de cada rota antes de combinar itens volumosos ou restritos."
      ],
      [
        "Onde posso verificar o rastreamento de encomendas?",
        "Abra o registro do pacote em sua conta VigorBuy. Assim que um número de rastreamento aparecer, verifique-o com a transportadora indicada."
      ],
      [
        "Posso solicitar uma devolução?",
        "Verifique as opções atuais de devolução do pedido e as condições do vendedor. Pergunte ao suporte sobre prazo e cobranças antes de aprovar o envio."
      ],
      [
        "Como posso verificar se um cupom se aplica?",
        "Verifique em sua conta VigorBuy a validade do cupom, gasto mínimo e cobranças elegíveis e, em seguida, verifique se ele aparece no total antes de pagar."
      ]
    ],
    "guides": [
      [
        "Como usar uma planilha VigorBuy",
        "Comece com o nome do produto ou ID do item do vendedor original. Para Jersey-60, o identificador Weidian é 7632511460. A pesquisa no catálogo por nome é uma alternativa útil quando uma pesquisa de ID não retorna um resultado.",
        "Abra os detalhes do CNFansSP para inspecionar a listagem e siga o link do vendedor original. Mantenha o ID do produto junto com o URL do vendedor. O número em um endereço detalhado do CNFansSP identifica a página do catálogo e pode ser diferente do ID do vendedor.",
        "Compare a variante e o preço atual do vendedor no VigorBuy antes de fazer o pedido. Salve a listagem original e a opção selecionada para que você possa verificar ambas nas fotos do armazém mais tarde."
      ],
      [
        "Como abrir um link Weidian no VigorBuy",
        "Abra a página do vendedor e copie o URL completo do produto Weidian. Procure o parâmetro itemID. Se você copiou um link de compartilhamento curto, abra-o primeiro e verifique aonde ele leva.",
        "Cole o URL original no VigorBuy. Um exemplo público de sua rota de produto Weidian é /product/2/7632511460. Compare a listagem resultante com Jersey-60 no CNFansSP e verifique a opção selecionada.",
        "Se a listagem não carregar, teste o link do vendedor separadamente. Uma listagem de vendedor visível com falha na importação é um caso útil para relatar ao suporte junto com o URL completo."
      ],
      [
        "Como verificar uma listagem do Taobao antes de fazer um pedido",
        "Abra a listagem original do Taobao para encontrar um link direto do item. As páginas da vitrine e da campanha podem mostrar vários produtos, portanto, navegue até o item exato antes de copiar.",
        "Cole o link no VigorBuy. Compare miniaturas e rótulos de opções com a página do vendedor, especialmente para listagens que vendem um item completo e peças individuais.",
        "Verifique o preço atual, a quantidade e as taxas nacionais antes de fazer o pedido. Salve a opção selecionada e a tabela de tamanhos do vendedor para que você possa consultá-las durante a revisão do armazém."
      ],
      [
        "Como comparar preços e quantidades em 1688",
        "Comece com o URL da oferta específica e identifique a quantidade mínima do pedido. Leia as letras miúdas de cada faixa de preço para ver quantas unidades são necessárias.",
        "Abra a oferta no VigorBuy e selecione a variante pretendida. Verifique se a listagem vende por peça, conjunto ou pacote. Multiplique o preço unitário pelo número de unidades e compare com a cotação.",
        "Revise as condições de frete doméstico e devolução do vendedor para a quantidade solicitada. Se a cotação do agente for diferente do nível esperado, pergunte qual nível e contagem de unidades foram usados ​​antes de fazer o pedido."
      ],
      [
        "Como inspecionar fotos VigorBuy QC",
        "Abra o registro do armazém do seu pedido e confirme se as fotos pertencem à variante selecionada. Verifique a cor geral, o rótulo e a contagem em relação à listagem original.",
        "Amplie costuras, fixadores e áreas impressas. Para pedidos sensíveis ao tamanho, compare uma medida visível com a tabela do vendedor e certifique-se de que a fita comece no ponto correto.",
        "Caso falte um ângulo ou medida importante, verifique as opções para solicitar outra foto. Forneça ao suporte o pedido exato e explique o que precisa ser verificado antes de aprovar o envio."
      ],
      [
        "Como estimar o frete VigorBuy",
        "Colete seu destino, peso e dimensões embalados esperados. Se apenas o peso do item estiver disponível, mantenha uma estimativa separada para embalagem e marque a cotação como provisória.",
        "Compare as rotas mostradas para as mesmas entradas. Verifique quais linhas utilizam peso volumétrico e revise as restrições de parcelas e quaisquer cobranças extras indicadas pelo estimador.",
        "Execute o orçamento novamente com as medições finais do armazém. Registre o nome da rota e o preço juntos para que a diferença na cotação final possa ser atribuída ao peso, às dimensões ou à escolha da rota."
      ],
      [
        "Como ler o rastreamento de pacotes VigorBuy",
        "Encontre o registro do pacote e anote a transportadora, número de rastreamento e última atualização. O processamento de pedidos, a chegada ao armazém e o envio internacional são etapas distintas.",
        "Assim que a operadora reconhecer o número, leia a varredura mais recente e seu carimbo de data/hora. Quando a transportadora de última milha estiver listada, verifique se ela fornece uma atualização de entrega local mais recente.",
        "Se o rastreamento parar além da estimativa mostrada para sua rota, entre em contato com o suporte com o ID do pacote, transportadora, número de rastreamento e última digitalização. Mantenha esses detalhes juntos em uma mensagem."
      ],
      [
        "Como levantar um problema de armazém com VigorBuy",
        "Verifique os registros do pedido e do armazém assim que as fotos de inspeção aparecerem. Se uma variante estiver errada ou danificada, salve a imagem relevante e a seleção original do vendedor.",
        "Abra a opção de suporte para o pedido antes de aprovar o envio internacional. Descreva a diferença específica e pergunte quais opções de devolução, troca ou inspeção se aplicam.",
        "Confirme o prazo, custo de devolução nacional e quaisquer outros encargos por escrito. A solução disponível pode depender do vendedor, do item e do status atual do pedido."
      ],
      [
        "Como calcular o custo total de um pedido VigorBuy",
        "Anote o preço da variante atual e o valor do frete doméstico na página do pedido. Acompanhe a moeda e a taxa de câmbio para poder comparar cotações de forma consistente.",
        "Adicione a cotação de frete internacional e quaisquer serviços escolhidos, como embalagem ou fotos extras. Verifique no resumo da compra as cobranças que realmente se aplicam ao seu pacote.",
        "Liste possíveis tarifas de destino separadamente, quando relevante. Ao comparar dois pedidos, mantenha a mesma moeda e inclua as mesmas categorias de custo para ambos."
      ],
      [
        "Como fazer seu primeiro pedido VigorBuy",
        "Registre-se no VigorBuy e abra o URL original do vendedor do item que você escolheu. Verifique o título, miniaturas das opções, tabela de tamanhos e quantidade antes de pagar.",
        "Após o pedido chegar ao armazém, compare as fotos do item com o seu registro da variante selecionada. Resolva qualquer incompatibilidade antes de selecionar itens para um pacote.",
        "Revise as medidas do pacote embalado e a cotação da transportadora. Salve a referência do pacote após o envio e utilize-a para acompanhar o rastreamento até a entrega."
      ]
    ]
  },
  "ro": {
    "faq": [
      [
        "Cum găsesc un produs?",
        "Introduceți numele produsului sau ID-ul articolului original și deschideți rezultatul CNFansSP potrivit. Comparați linkul vânzătorului înainte de a comanda."
      ],
      [
        "De unde provin aceste produse și fotografii?",
        "Acest catalog citește listele de produse și adresele URL ale fotografiilor direct de la CNFansSP. Urmați Vizualizare detalii pentru a vedea înregistrarea sursă."
      ],
      [
        "Care listă se potrivește cu ID-ul 7632511460?",
        "CNFansSP îl listează ca Jersey-60. ID-ul articolului Weidian este 7632511460, iar pagina de detalii CNFansSP este 6667.html."
      ],
      [
        "Ce este o foaie de calcul VigorBuy?",
        "Este un catalog de listări de vânzători pe care le puteți răsfoi înainte de a deschide aceeași listă cu VigorBuy."
      ],
      [
        "Unde duc linkurile de categorii?",
        "Fiecare deschide categoria CNFansSP potrivită, cum ar fi Pantofi sau Jersey."
      ],
      [
        "Unde mă înregistrez pentru VigorBuy?",
        "Utilizați linkul Înregistrare din antet pentru a deschide ruta de înregistrare VigorBuy."
      ],
      [
        "Cum deschid un articol Weidian?",
        "Copiați URL-ul original al listei Weidian și inserați-l în VigorBuy. Confirmați că ID-ul articolului se potrivește."
      ],
      [
        "Pot folosi un link Taobao?",
        "Lipiți adresa URL completă a articolului Taobao în VigorBuy și verificați ce importă platforma înainte de a selecta o opțiune."
      ],
      [
        "Ce ar trebui să verific pe o listă 1688?",
        "Verificați cantitatea necesară și dacă prețul afișat se aplică mărimii comenzii dvs."
      ],
      [
        "De ce ar putea un produs să nu reușească să importe?",
        "Deschideți pagina originală a vânzătorului pentru a verifica dacă este încă activă. Dacă funcționează acolo, copiați adresa URL completă și reîncercați pe VigorBuy."
      ],
      [
        "Este prețul de catalog suma finală?",
        "Verificați varianta selectată pe VigorBuy și verificați totalul comenzii. Transportul internațional este o parte separată a costului."
      ],
      [
        "Cum aleg o mărime?",
        "Comparați graficul vânzătorului cu un articol de îmbrăcăminte pe care îl dețineți, folosind aceleași puncte de măsurare și unități."
      ],
      [
        "Cum verific culoarea și stilul?",
        "Verificați împreună numele opțiunii și miniatura vânzătorului. Salvați varianta selectată pentru a o putea compara cu fotografiile din depozit."
      ],
      [
        "Ce sunt fotografiile QC ale depozitului?",
        "Sunt imagini ale articolului primit la depozitul agentului. Comparați-le cu comanda dumneavoastră înainte de expediere."
      ],
      [
        "Ce se întâmplă dacă o fotografie QC ratează un detaliu important?",
        "Verificați dacă puteți solicita o altă fotografie. Descrieți zona sau măsurarea pe care trebuie să o vedeți."
      ],
      [
        "Ce se întâmplă dacă o fotografie QC arată articolul greșit?",
        "Salvați fotografia și selecția originală a comenzii, apoi contactați asistența în timp ce articolul se află încă în depozit."
      ],
      [
        "Ce include o estimare de livrare?",
        "Utilizați destinația dvs. și greutatea și dimensiunile estimate ale ambalajului. Verificați oferta de transport după ce coletul este împachetat."
      ],
      [
        "Ce este greutatea volumetrică?",
        "Este o estimare bazată pe dimensiunile pachetului. O companie de transport maritim o poate folosi pentru a calcula taxa."
      ],
      [
        "Ar trebui să consolidez articolele din depozit?",
        "Comparați ofertele de pachete separate și combinate. Verificați limitele fiecărei rute înainte de a combina articole voluminoase sau restricționate."
      ],
      [
        "Unde verific urmărirea coletului?",
        "Deschideți înregistrarea coletului în contul dvs. VigorBuy. Odată ce apare un număr de urmărire, verificați-l cu operatorul de transport numit."
      ],
      [
        "Pot solicita retur?",
        "Verificați opțiunile de returnare curente ale comenzii și condițiile vânzătorului. Solicitați asistență despre termenul limită și taxele înainte de a aproba expedierea."
      ],
      [
        "Cum verific dacă se aplică un cupon?",
        "Verificați contul VigorBuy pentru expirarea cuponului, cheltuielile minime și taxele eligibile, apoi verificați că acesta apare în total înainte de a plăti."
      ]
    ],
    "guides": [
      [
        "Cum să utilizați o foaie de calcul VigorBuy",
        "Începeți cu numele produsului sau ID-ul original al articolului vânzătorului. Pentru Jersey-60, identificatorul Weidian este 7632511460. Căutarea în catalog după nume este o alternativă utilă atunci când o căutare ID nu returnează un rezultat.",
        "Deschideți detaliile CNFansSP pentru a inspecta lista și urmați linkul original al vânzătorului. Păstrați ID-ul produsului alături de adresa URL a vânzătorului. Numărul dintr-o adresă de detaliu CNFansSP identifică pagina de catalog și poate diferi de ID-ul vânzătorului.",
        "Comparați varianta și prețul vânzătorului curent în VigorBuy înainte de a comanda. Salvați lista originală și opțiunea selectată, astfel încât să le puteți verifica pe ambele cu fotografiile din depozit mai târziu."
      ],
      [
        "Cum se deschide un link Weidian în VigorBuy",
        "Deschideți pagina vânzătorului și copiați adresa URL completă a produsului Weidian. Căutați parametrul itemID. Dacă ați copiat un link de distribuire scurt, deschideți-l mai întâi și verificați unde duce.",
        "Lipiți adresa URL originală în VigorBuy. Un exemplu public al traseului produsului Weidian este /product/2/7632511460. Comparați lista rezultată cu Jersey-60 în CNFansSP și verificați opțiunea selectată.",
        "Dacă lista nu se încarcă, testați separat linkul vânzătorului. O înregistrare de vânzător vizibilă cu un import eșuat este un caz util de raportat pentru asistență împreună cu adresa URL completă."
      ],
      [
        "Cum să verificați o listă Taobao înainte de a comanda",
        "Deschideți lista originală Taobao pentru a găsi un link direct la articol. Paginile de vitrine și campanii pot afișa mai multe produse, așa că navigați la articolul exact înainte de a copia.",
        "Lipiți linkul în VigorBuy. Comparați miniaturile și etichetele opțiunilor cu pagina vânzătorului, în special pentru înregistrările care vând atât un articol complet, cât și piese individuale.",
        "Verificați prețul curent, cantitatea și taxele interne înainte de a plasa comanda. Salvați opțiunea selectată și tabelul de mărimi a vânzătorului, astfel încât să vă puteți referi la ele în timpul examinării depozitului."
      ],
      [
        "Cum se compară prețurile și cantitățile pe 1688",
        "Începeți cu adresa URL a ofertei specifice și identificați cantitatea minimă de comandă. Citiți literele mici de sub fiecare nivel de preț pentru a vedea de câte unități necesită.",
        "Deschide oferta în VigorBuy și selectează varianta dorită. Verificați dacă lista se vinde la bucată, set sau pachet. Înmulțiți prețul unitar cu numărul de unități și comparați-l cu cotația.",
        "Consultați condițiile de transport intern și de returnare a vânzătorului pentru cantitatea solicitată. Dacă oferta agentului diferă de nivelul la care vă așteptați, întrebați ce nivel și numărul de unități au fost utilizate înainte de a comanda."
      ],
      [
        "Cum să inspectați fotografiile VigorBuy QC",
        "Deschideți înregistrarea depozitului pentru comanda dumneavoastră și confirmați că fotografiile aparțin variantei pe care ați selectat-o. Verificați culoarea generală, eticheta și numărarea față de lista originală.",
        "Măriți cusăturile, elementele de fixare și zonele imprimate. Pentru comenzile sensibile la dimensiune, comparați o măsură vizibilă cu graficul vânzătorului și asigurați-vă că banda începe în punctul corect.",
        "Dacă lipsește un unghi sau o măsurătoare importantă, verificați opțiunile pentru a solicita o altă fotografie. Oferiți asistență comanda exactă și explicați ce trebuie verificat înainte de a aproba expedierea."
      ],
      [
        "Cum să estimați transportul VigorBuy",
        "Colectați destinația, greutatea estimată a ambalajului și dimensiunile. Dacă este disponibilă doar greutatea articolului, păstrați o estimare separată pentru ambalare și marcați oferta ca fiind provizorie.",
        "Comparați rutele afișate pentru aceleași intrări. Verificați ce linii utilizează greutatea volumetrică și examinați restricțiile privind coletele și orice taxe suplimentare indicate de estimator.",
        "Rulați din nou estimarea cu măsurătorile finale ale depozitului. Înregistrați împreună numele rutei și prețul, astfel încât o diferență în oferta finală să poată fi urmărită în funcție de greutate, dimensiuni sau alegerea rutei."
      ],
      [
        "Cum să citiți urmărirea pachetelor VigorBuy",
        "Găsiți înregistrarea coletului și notați transportatorul, numărul de urmărire și ultima actualizare. Procesarea comenzii, sosirea în depozit și expedierea internațională sunt etape separate.",
        "Odată ce transportatorul recunoaște numărul, citiți cea mai recentă scanare și marcajul de timp al acesteia. Când este listat transportatorul de pe ultimul kilometru, verificați dacă oferă o actualizare mai recentă a livrării locale.",
        "Dacă urmărirea se blochează dincolo de estimarea afișată pentru ruta dvs., contactați asistența cu ID-ul coletului, transportatorul, numărul de urmărire și ultima scanare. Păstrați aceste detalii împreună într-un singur mesaj."
      ],
      [
        "Cum să ridicați o problemă de depozit cu VigorBuy",
        "Verificați înregistrările comenzii și ale depozitului de îndată ce apar fotografiile de inspecție. Dacă o variantă este greșită sau deteriorată, salvați imaginea relevantă și selecția originală a vânzătorului.",
        "Deschideți opțiunea de asistență pentru comandă înainte de a aproba expedierea internațională. Descrieți diferența specifică și întrebați ce opțiuni de returnare, schimb sau inspecție se aplică.",
        "Confirmați în scris termenul limită, costul de retur intern și orice alte taxe. Remediul disponibil poate depinde de vânzător, articol și starea curentă a comenzii."
      ],
      [
        "Cum se calculează costul total al unei comenzi VigorBuy",
        "Notați prețul actual al variantei și suma de transport intern din pagina de comandă. Urmăriți moneda și cursul de schimb, astfel încât să puteți compara cotațiile în mod constant.",
        "Adăugați cotația de transport internațional și orice servicii alese, cum ar fi ambalarea sau fotografii suplimentare. Verificați rezumatul plății pentru taxele care se aplică efectiv coletului dvs.",
        "Enumerați taxele de destinație posibile separat, acolo unde este cazul. Când comparați două comenzi, păstrați aceeași monedă și includeți aceleași categorii de cost pentru ambele."
      ],
      [
        "Cum să plasați prima comandă VigorBuy",
        "Înregistrați-vă pe VigorBuy, apoi deschideți adresa URL inițială a vânzătorului pentru articolul pe care l-ați ales. Verificați titlul, miniaturile opțiunii, tabelul cu mărimi și cantitatea înainte de a plăti.",
        "După ce comanda ajunge la depozit, comparați fotografiile articolului cu înregistrarea dvs. a variantei selectate. Rezolvați orice nepotrivire înainte de a selecta articolele pentru un colet.",
        "Examinați măsurătorile coletului ambalat și oferta de transport. Salvați referința coletului după trimitere și utilizați-o pentru a urmări urmărirea până la livrare."
      ]
    ]
  },
  "sv": {
    "faq": [
      [
        "Hur hittar jag en produkt?",
        "Ange produktnamnet eller originalartikel-ID och öppna det matchande CNFansSP-resultatet. Jämför säljarlänken innan du beställer."
      ],
      [
        "Var kommer dessa produkter och foton ifrån?",
        "Den här katalogen läser produktlistor och fotowebbadresser direkt från CNFansSP. Följ Visa detaljer för att se källposten."
      ],
      [
        "Vilken lista matchar ID 7632511460?",
        "CNFansSP listar den som Jersey-60. Weidian artikel-ID är 7632511460 och CNFansSP-detaljsidan är 6667.html."
      ],
      [
        "Vad är ett VigorBuy-kalkylblad?",
        "Det är en katalog med säljarlistor som du kan bläddra i innan du öppnar samma lista med VigorBuy."
      ],
      [
        "Vart leder kategorilänkar?",
        "Varje öppnar den matchande CNFansSP-kategorin, som skor eller tröja."
      ],
      [
        "Var registrerar jag mig för VigorBuy?",
        "Använd länken Registrera i rubriken för att öppna registreringsrutten för VigorBuy."
      ],
      [
        "Hur öppnar jag ett Weidian-objekt?",
        "Kopiera den ursprungliga Weidian listadressen och klistra in den i VigorBuy. Bekräfta att artikel-ID:t matchar."
      ],
      [
        "Kan jag använda en Taobao-länk?",
        "Klistra in hela Taobao-artikelns URL i VigorBuy och kontrollera vad plattformen importerar innan du väljer ett alternativ."
      ],
      [
        "Vad ska jag kontrollera på en 1688-lista?",
        "Kontrollera kvantitetskravet och om det visade priset gäller din orderstorlek."
      ],
      [
        "Varför kan en produkt inte importeras?",
        "Öppna den ursprungliga säljarsidan för att kontrollera om den fortfarande är aktiv. Om det fungerar där, kopiera hela URL:en och försök igen på VigorBuy."
      ],
      [
        "Är katalogpriset det slutliga beloppet?",
        "Kontrollera den valda varianten på VigorBuy och granska ordersumman. Internationell frakt är en separat del av kostnaden."
      ],
      [
        "Hur väljer jag en storlek?",
        "Jämför säljartabellen med ett plagg du äger, med samma mätpunkter och enheter."
      ],
      [
        "Hur verifierar jag färg och stil?",
        "Kontrollera säljarens alternativnamn och miniatyrbild tillsammans. Spara varianten du valt så att du kan jämföra den med lagerfoton."
      ],
      [
        "Vad är lager QC-bilder?",
        "De är bilder på varan som tas emot på agentlagret. Jämför dem med din beställning innan de skickas."
      ],
      [
        "Vad händer om ett QC-foto missar en viktig detalj?",
        "Kontrollera om du kan begära ett annat foto. Beskriv området eller måttet du behöver se."
      ],
      [
        "Vad händer om ett QC-foto visar fel föremål?",
        "Spara fotot och originalbeställningsurvalet, kontakta sedan support medan varan fortfarande finns på lagret."
      ],
      [
        "Vad ingår i en leveransuppskattning?",
        "Använd din destination och beräknad packad vikt och dimensioner. Kontrollera fraktförslaget när ditt paket är packat."
      ],
      [
        "Vad är volymetrisk vikt?",
        "Det är en uppskattning baserad på förpackningsdimensioner. Ett fraktbolag kan använda det för att beräkna avgiften."
      ],
      [
        "Ska jag konsolidera lagerartiklar?",
        "Jämför separata och kombinerade paketofferter. Kontrollera varje rutts gränser innan du kombinerar skrymmande eller begränsade föremål."
      ],
      [
        "Var kontrollerar jag paketspårning?",
        "Öppna paketposten på ditt VigorBuy-konto. När ett spårningsnummer visas, kontrollera det med den namngivna operatören."
      ],
      [
        "Kan jag begära en retur?",
        "Kontrollera beställningens aktuella returalternativ och säljarens villkor. Fråga support om deadline och avgifter innan du godkänner leverans."
      ],
      [
        "Hur kontrollerar jag om en kupong gäller?",
        "Kontrollera ditt VigorBuy-konto för kupongens giltighetstid, lägsta utgifter och kvalificerade avgifter, och verifiera sedan att den visas i summan innan du betalar."
      ]
    ],
    "guides": [
      [
        "Hur man använder ett VigorBuy-kalkylblad",
        "Börja med produktnamnet eller det ursprungliga säljarens artikel-ID. För Jersey-60 är Weidian-identifieraren 7632511460. Att söka i katalogen efter namn är en användbar reserv när en ID-sökning inte ger något resultat.",
        "Öppna CNFansSP-detaljer för att inspektera annonsen och följ den ursprungliga säljarlänken. Behåll produkt-id:t bredvid säljarens webbadress. Numret i en CNFansSP-detaljadress identifierar katalogsidan och kan skilja sig från säljarens ID.",
        "Jämför variant och aktuellt försäljningspris i VigorBuy innan du beställer. Spara den ursprungliga noteringen och det valda alternativet så att du kan kontrollera båda mot lagerfotona senare."
      ],
      [
        "Hur man öppnar en Weidian-länk i VigorBuy",
        "Öppna säljarsidan och kopiera hela Weidian-produktens URL. Leta efter parametern itemID. Om du kopierade en kort delningslänk, öppna den först och kontrollera vart den leder.",
        "Klistra in den ursprungliga URL:en i VigorBuy. Ett offentligt exempel på dess Weidian-produktrutt är /product/2/7632511460. Jämför den resulterande noteringen med Jersey-60 i CNFansSP och verifiera det valda alternativet.",
        "Om annonsen inte laddas, testa säljarlänken separat. En synlig säljarlistning med misslyckad import är ett användbart fall att rapportera till support tillsammans med den fullständiga webbadressen."
      ],
      [
        "Så här kontrollerar du en Taobao-lista innan du beställer",
        "Öppna den ursprungliga Taobao-listan för att hitta en direkt artikellänk. Skyltfönster och kampanjsidor kan visa flera produkter, så navigera till det exakta föremålet innan du kopierar.",
        "Klistra in länken i VigorBuy. Jämför miniatyrer och alternativetiketter mot säljarsidan, särskilt för listor som säljer både en fullständig artikel och enskilda delar.",
        "Kontrollera aktuellt pris, kvantitet och inhemska avgifter innan du lägger beställningen. Spara det valda alternativet och säljarens storlekstabell så att du kan referera till dem under lagergranskning."
      ],
      [
        "Hur man jämför priser och kvantiteter på 1688",
        "Börja med den specifika erbjudandets URL och identifiera den minsta beställningskvantiteten. Läs det finstilta under varje prisklass för att se hur många enheter det kräver.",
        "Öppna erbjudandet i VigorBuy och välj den avsedda varianten. Kontrollera om annonsen säljs per styck, set eller förpackning. Multiplicera enhetspriset med antalet enheter och jämför det med offerten.",
        "Granska inrikes frakt- och säljarens returvillkor för den begärda kvantiteten. Om agentpriset skiljer sig från den nivå du förväntade dig, fråga vilken nivå och enhetsantal som användes innan du beställde."
      ],
      [
        "Hur man inspekterar VigorBuy QC-foton",
        "Öppna lagerposten för din beställning och bekräfta att fotona tillhör den variant du valt. Kontrollera den övergripande färgen, etiketten och räkna mot den ursprungliga noteringen.",
        "Zooma in i sömmar, fästelement och tryckta områden. För storlekskänsliga beställningar, jämför ett synligt mått med säljartabellen och se till att bandet börjar vid rätt ställe.",
        "Om en viktig vinkel eller mått saknas, kontrollera alternativen för att begära ett annat foto. Ge support den exakta beställningen och förklara vad som behöver kontrolleras innan du godkänner leverans."
      ],
      [
        "Hur man uppskattar VigorKöp frakt",
        "Samla din destination, förväntad packad vikt och dimensioner. Om endast artikelvikten är tillgänglig, gör en separat uppskattning för förpackning och markera offerten som preliminär.",
        "Jämför rutterna som visas för samma ingångar. Kontrollera vilka linjer som använder volymetrisk vikt och granska paketrestriktioner och eventuella extra avgifter som anges av skattaren.",
        "Kör uppskattningen igen med de slutliga lagermåtten. Anteckna ruttens namn och pris tillsammans så att skillnaden i den slutliga offerten kan spåras till vikt, dimensioner eller vägval."
      ],
      [
        "Så här läser du VigorBuy-paketspårning",
        "Hitta paketposten och notera transportören, spårningsnummer och senaste uppdatering. Orderhantering, lagerankomst och internationell leverans är separata steg.",
        "När operatören känner igen numret, läs den senaste skanningen och dess tidsstämpel. När last-mile-operatören är listad, kontrollera om den tillhandahåller en nyare lokal leveransuppdatering.",
        "Om spårningen stannar utöver den uppskattning som visas för din rutt, kontakta supporten med paket-ID, transportör, spårningsnummer och senaste skanning. Håll dessa detaljer tillsammans i ett meddelande."
      ],
      [
        "Hur man tar upp ett lagerproblem med VigorBuy",
        "Kontrollera order- och lagerboken så snart inspektionsfoton dyker upp. Om en variant är felaktig eller skadad, spara den relevanta bilden och det ursprungliga säljarvalet.",
        "Öppna supportalternativet för beställningen innan du godkänner internationell leverans. Beskriv den specifika skillnaden och fråga vilka retur-, bytes- eller besiktningsalternativ som gäller.",
        "Bekräfta deadline, inhemsk returkostnad och eventuella andra avgifter skriftligen. Den tillgängliga lösningen kan bero på säljaren, artikeln och aktuell orderstatus."
      ],
      [
        "Hur man beräknar den totala kostnaden för en VigorBuy-order",
        "Skriv ner aktuellt variantpris och inrikes fraktbelopp från beställningssidan. Spåra valuta och växelkurs så att du kan jämföra offerter konsekvent.",
        "Lägg till den internationella fraktofferten och eventuella valda tjänster som packning eller extra bilder. Kontrollera kassaöversikten för de avgifter som faktiskt gäller för ditt paket.",
        "Ange möjliga destinationsavgifter separat där det är relevant. När du jämför två beställningar, behåll samma valuta och inkludera samma kostnadskategorier för båda."
      ],
      [
        "Så här lägger du din första VigorBuy-beställning",
        "Registrera dig på VigorBuy och öppna sedan den ursprungliga säljarens URL för varan du valde. Kontrollera titel, alternativminiatyrer, storlekstabell och kvantitet innan du betalar.",
        "Efter att beställningen når lagret, jämför artikelfoton med ditt register över den valda varianten. Lös eventuella missmatchningar innan du väljer artiklar för ett paket.",
        "Granska de packade paketmåtten och fraktförfrågan. Spara paketreferensen efter inlämning och använd den för att följa spårning genom leverans."
      ]
    ]
  },
  "el": {
    "faq": [
      [
        "Πώς μπορώ να βρω ένα προϊόν;",
        "Εισαγάγετε το όνομα προϊόντος ή το αρχικό αναγνωριστικό στοιχείου και ανοίξτε το αντίστοιχο αποτέλεσμα CNFansSP. Συγκρίνετε τον σύνδεσμο πωλητή πριν παραγγείλετε."
      ],
      [
        "Από πού προέρχονται αυτά τα προϊόντα και οι φωτογραφίες;",
        "Αυτός ο κατάλογος διαβάζει καταχωρίσεις προϊόντων και διευθύνσεις URL φωτογραφιών απευθείας από το CNFansSP. Ακολουθήστε την Προβολή λεπτομερειών για να δείτε την εγγραφή πηγής."
      ],
      [
        "Ποια καταχώριση αντιστοιχεί στο ID 7632511460;\nΤο",
        "CNFansSP το αναφέρει ως Jersey-60. Το αναγνωριστικό στοιχείου Weidian είναι 7632511460 και η σελίδα λεπτομερειών CNFansSP είναι 6667.html."
      ],
      [
        "Τι είναι το υπολογιστικό φύλλο VigorBuy;",
        "Είναι ένας κατάλογος με καταχωρίσεις πωλητών που μπορείτε να περιηγηθείτε πριν ανοίξετε την ίδια καταχώρηση με το VigorBuy."
      ],
      [
        "Πού οδηγούν οι σύνδεσμοι κατηγορίας;",
        "Κάθε ένα ανοίγει την αντίστοιχη κατηγορία CNFansSP, όπως Παπούτσια ή Ζέρσεϊ."
      ],
      [
        "Πού μπορώ να εγγραφώ στο VigorBuy;",
        "Χρησιμοποιήστε το σύνδεσμο Εγγραφή στην κεφαλίδα για να ανοίξετε τη διαδρομή εγγραφής VigorBuy."
      ],
      [
        "Πώς μπορώ να ανοίξω ένα αντικείμενο Weidian;",
        "Αντιγράψτε την αρχική διεύθυνση URL καταχώρισης Weidian και επικολλήστε την στο VigorBuy. Επιβεβαιώστε ότι το αναγνωριστικό στοιχείου ταιριάζει."
      ],
      [
        "Μπορώ να χρησιμοποιήσω έναν σύνδεσμο Taobao;",
        "Επικολλήστε την πλήρη διεύθυνση URL του στοιχείου Taobao στο VigorBuy και ελέγξτε τι εισάγει η πλατφόρμα πριν ορίσετε μια επιλογή."
      ],
      [
        "Τι πρέπει να ελέγξω σε μια καταχώριση 1688;",
        "Ελέγξτε την απαίτηση ποσότητας και εάν η αναγραφόμενη τιμή ισχύει για το μέγεθος της παραγγελίας σας."
      ],
      [
        "Γιατί μπορεί να αποτύχει η εισαγωγή ενός προϊόντος;",
        "Ανοίξτε την αρχική σελίδα πωλητή για να ελέγξετε αν είναι ακόμα ζωντανή. Εάν λειτουργεί εκεί, αντιγράψτε την πλήρη διεύθυνση URL και δοκιμάστε ξανά στο VigorBuy."
      ],
      [
        "Είναι η τιμή καταλόγου το τελικό ποσό;",
        "Ελέγξτε την επιλεγμένη παραλλαγή στο VigorBuy και ελέγξτε το σύνολο της παραγγελίας. Η διεθνής αποστολή αποτελεί ξεχωριστό μέρος του κόστους."
      ],
      [
        "Πώς μπορώ να επιλέξω ένα μέγεθος;",
        "Συγκρίνετε το γράφημα πωλητών με ένα ρούχο που σας ανήκει, χρησιμοποιώντας τα ίδια σημεία μέτρησης και μονάδες."
      ],
      [
        "Πώς μπορώ να επαληθεύσω το χρώμα και το στυλ;",
        "Ελέγξτε μαζί το όνομα και τη μικρογραφία της επιλογής του πωλητή. Αποθηκεύστε την παραλλαγή που επιλέξατε για να μπορείτε να τη συγκρίνετε με φωτογραφίες αποθήκης."
      ],
      [
        "Τι είναι οι φωτογραφίες QC αποθήκης;",
        "Είναι εικόνες του αντικειμένου που παραλήφθηκαν στην αποθήκη αντιπροσώπου. Συγκρίνετε τα με την παραγγελία σας πριν την αποστολή."
      ],
      [
        "Τι γίνεται αν μια φωτογραφία QC χάσει μια σημαντική λεπτομέρεια;",
        "Ελέγξτε εάν μπορείτε να ζητήσετε άλλη φωτογραφία. Περιγράψτε την περιοχή ή τη μέτρηση που πρέπει να δείτε."
      ],
      [
        "Τι γίνεται αν μια φωτογραφία QC δείχνει το λάθος στοιχείο;",
        "Αποθηκεύστε τη φωτογραφία και την αρχική επιλογή παραγγελίας και, στη συνέχεια, επικοινωνήστε με την υποστήριξη ενώ το προϊόν βρίσκεται ακόμα στην αποθήκη."
      ],
      [
        "Τι περιλαμβάνει μια εκτίμηση αποστολής;",
        "Χρησιμοποιήστε τον προορισμό σας και το εκτιμώμενο βάρος και τις διαστάσεις σας. Ελέγξτε την προσφορά του μεταφορέα μόλις συσκευαστεί το δέμα σας."
      ],
      [
        "Τι είναι το ογκομετρικό βάρος;",
        "Είναι μια εκτίμηση που βασίζεται στις διαστάσεις της συσκευασίας. Μια ναυτιλιακή γραμμή μπορεί να το χρησιμοποιήσει για να υπολογίσει τη χρέωση."
      ],
      [
        "Πρέπει να ενοποιήσω τα είδη της αποθήκης;",
        "Συγκρίνετε ξεχωριστές και συνδυασμένες τιμές δεμάτων. Ελέγξτε τα όρια κάθε διαδρομής πριν συνδυάσετε ογκώδη ή περιορισμένα αντικείμενα."
      ],
      [
        "Πού μπορώ να ελέγξω την παρακολούθηση δεμάτων;",
        "Ανοίξτε την εγγραφή δεμάτων στον λογαριασμό σας VigorBuy. Μόλις εμφανιστεί ένας αριθμός παρακολούθησης, ελέγξτε τον με την επώνυμη εταιρεία κινητής τηλεφωνίας."
      ],
      [
        "Μπορώ να ζητήσω επιστροφή;",
        "Ελέγξτε τις τρέχουσες επιλογές επιστροφής της παραγγελίας και τους όρους του πωλητή. Ζητήστε υποστήριξη σχετικά με την προθεσμία και τις χρεώσεις πριν εγκρίνετε την αποστολή."
      ],
      [
        "Πώς μπορώ να ελέγξω εάν ισχύει ένα κουπόνι;",
        "Ελέγξτε τον λογαριασμό σας VigorBuy για τη λήξη του κουπονιού, την ελάχιστη δαπάνη και τις επιλέξιμες χρεώσεις και, στη συνέχεια, επαληθεύστε ότι εμφανίζεται στο σύνολο πριν πληρώσετε."
      ]
    ],
    "guides": [
      [
        "Πώς να χρησιμοποιήσετε ένα υπολογιστικό φύλλο VigorBuy",
        "Ξεκινήστε με το όνομα προϊόντος ή το αρχικό αναγνωριστικό προϊόντος πωλητή. Για το Jersey-60, το αναγνωριστικό Weidian είναι 7632511460. Η αναζήτηση στον κατάλογο με το όνομα είναι μια χρήσιμη εναλλακτική λύση όταν μια αναζήτηση αναγνωριστικού δεν επιστρέφει αποτέλεσμα.",
        "Ανοίξτε τις λεπτομέρειες του CNFansSP για να επιθεωρήσετε την καταχώριση και ακολουθήστε τον αρχικό σύνδεσμο πωλητή. Διατηρήστε το αναγνωριστικό προϊόντος δίπλα στη διεύθυνση URL πωλητή. Ο αριθμός σε μια διεύθυνση λεπτομερειών CNFansSP προσδιορίζει τη σελίδα καταλόγου και μπορεί να διαφέρει από το αναγνωριστικό πωλητή.",
        "Συγκρίνετε την παραλλαγή και την τρέχουσα τιμή πωλητή στο VigorBuy πριν την παραγγελία. Αποθηκεύστε την αρχική καταχώριση και την επιλεγμένη επιλογή, ώστε να μπορείτε να ελέγξετε και τις δύο με τις φωτογραφίες της αποθήκης αργότερα."
      ],
      [
        "Πώς να ανοίξετε έναν σύνδεσμο Weidian στο VigorBuy",
        "Ανοίξτε τη σελίδα πωλητή και αντιγράψτε την πλήρη διεύθυνση URL του προϊόντος Weidian. Αναζητήστε την παράμετρο itemID. Εάν αντιγράψατε έναν σύντομο σύνδεσμο κοινής χρήσης, ανοίξτε τον πρώτα και επαληθεύστε πού οδηγεί.",
        "Επικολλήστε την αρχική διεύθυνση URL στο VigorBuy. Ένα δημόσιο παράδειγμα της διαδρομής προϊόντων Weidian είναι το /product/2/7632511460. Συγκρίνετε την καταχώριση που προκύπτει με το Jersey-60 στο CNFansSP και επαληθεύστε την επιλεγμένη επιλογή.",
        "Εάν η καταχώριση αποτύχει να φορτωθεί, δοκιμάστε τον σύνδεσμο πωλητή ξεχωριστά. Μια ορατή καταχώριση πωλητή με αποτυχημένη εισαγωγή είναι μια χρήσιμη περίπτωση για αναφορά στην υποστήριξη μαζί με την πλήρη διεύθυνση URL."
      ],
      [
        "Πώς να ελέγξετε μια καταχώριση Taobao πριν την παραγγελία",
        "Ανοίξτε την αρχική καταχώριση Taobao για να βρείτε έναν άμεσο σύνδεσμο αντικειμένου. Οι σελίδες της βιτρίνας και της καμπάνιας μπορούν να εμφανίζουν πολλά προϊόντα, επομένως πλοηγηθείτε στο ακριβές αντικείμενο πριν από την αντιγραφή.",
        "Επικολλήστε τον σύνδεσμο στο VigorBuy. Συγκρίνετε μικρογραφίες και ετικέτες επιλογών με τη σελίδα πωλητή, ειδικά για καταχωρίσεις που πωλούν ένα πλήρες προϊόν και μεμονωμένα εξαρτήματα.",
        "Ελέγξτε την τρέχουσα τιμή, την ποσότητα και τις εγχώριες χρεώσεις πριν κάνετε την παραγγελία. Αποθηκεύστε την επιλεγμένη επιλογή και το γράφημα μεγεθών πωλητή, ώστε να μπορείτε να ανατρέξετε σε αυτά κατά τον έλεγχο της αποθήκης."
      ],
      [
        "Πώς να συγκρίνετε τιμές και ποσότητες στο 1688",
        "Ξεκινήστε με τη συγκεκριμένη διεύθυνση URL προσφοράς και προσδιορίστε την ελάχιστη ποσότητα παραγγελίας. Διαβάστε τα ψιλά γράμματα κάτω από κάθε επίπεδο τιμής για να δείτε πόσες μονάδες απαιτεί.",
        "Ανοίξτε την προσφορά στο VigorBuy και επιλέξτε την προβλεπόμενη παραλλαγή. Ελέγξτε εάν η καταχώριση πωλείται ανά κομμάτι, σετ ή συσκευασία. Πολλαπλασιάστε την τιμή μονάδας με τον αριθμό των μονάδων και συγκρίνετε την με την προσφορά.",
        "Ελέγξτε τις συνθήκες μεταφοράς εσωτερικού φορτίου και επιστροφής πωλητή για την ζητούμενη ποσότητα. Εάν η προσφορά αντιπροσώπου διαφέρει από τη βαθμίδα που περιμένατε, ρωτήστε ποια βαθμίδα και πλήθος μονάδων χρησιμοποιήθηκαν πριν την παραγγελία."
      ],
      [
        "Πώς να επιθεωρήσετε φωτογραφίες του VigorBuy QC",
        "Ανοίξτε το αρχείο αποθήκης για την παραγγελία σας και επιβεβαιώστε ότι οι φωτογραφίες ανήκουν στην παραλλαγή που επιλέξατε. Ελέγξτε το συνολικό χρώμα, την ετικέτα και μετρήστε στην αρχική καταχώριση.",
        "Μεγέθυνση σε ραφές, συνδετήρες και εκτυπωμένες περιοχές. Για παραγγελίες ευαίσθητες στο μέγεθος, συγκρίνετε μια ορατή μέτρηση με το γράφημα πωλητή και βεβαιωθείτε ότι η ταινία ξεκινά από το σωστό σημείο.",
        "Εάν λείπει μια σημαντική γωνία ή μέτρηση, ελέγξτε τις επιλογές για να ζητήσετε άλλη φωτογραφία. Δώστε υποστήριξη για την ακριβή παραγγελία και εξηγήστε τι πρέπει να ελεγχθεί πριν εγκρίνετε την αποστολή."
      ],
      [
        "Πώς να υπολογίσετε την αποστολή VigorBuy",
        "Συλλέξτε τον προορισμό σας, το αναμενόμενο βάρος και τις διαστάσεις σας. Εάν είναι διαθέσιμο μόνο το βάρος του προϊόντος, κρατήστε ξεχωριστή εκτίμηση για τη συσκευασία και σημειώστε την προσφορά ως προσωρινή.",
        "Συγκρίνετε τις διαδρομές που εμφανίζονται για τις ίδιες εισόδους. Ελέγξτε ποιες γραμμές χρησιμοποιούν ογκομετρικό βάρος και ελέγξτε τους περιορισμούς των δεμάτων και τυχόν επιπλέον χρεώσεις που υποδεικνύονται από τον εκτιμητή.",
        "Εκτελέστε ξανά την εκτίμηση με τις τελικές μετρήσεις αποθήκης. Καταγράψτε το όνομα της διαδρομής και την τιμή μαζί, ώστε η διαφορά στην τελική προσφορά να μπορεί να εντοπιστεί στο βάρος, τις διαστάσεις ή την επιλογή διαδρομής."
      ],
      [
        "Πώς να διαβάσετε την παρακολούθηση δεμάτων VigorBuy",
        "Βρείτε το αρχείο δεμάτων και σημειώστε τον μεταφορέα, τον αριθμό παρακολούθησης και την τελευταία ενημέρωση. Η επεξεργασία της παραγγελίας, η άφιξη στην αποθήκη και η διεθνής αποστολή είναι ξεχωριστά στάδια.",
        "Μόλις ο πάροχος αναγνωρίσει τον αριθμό, διαβάστε την πιο πρόσφατη σάρωση και τη χρονική της σήμανση. Όταν αναφέρεται η εταιρεία κινητής τηλεφωνίας του τελευταίου μιλίου, ελέγξτε εάν παρέχει μια πιο πρόσφατη ενημέρωση τοπικής παράδοσης.",
        "Εάν η παρακολούθηση καθυστερήσει πέρα ​​από την εκτίμηση που εμφανίζεται για τη διαδρομή σας, επικοινωνήστε με την υποστήριξη με το αναγνωριστικό δέματος, τον μεταφορέα, τον αριθμό παρακολούθησης και την τελευταία σάρωση. Κρατήστε αυτές τις λεπτομέρειες μαζί σε ένα μήνυμα."
      ],
      [
        "Πώς να εγείρετε ένα ζήτημα αποθήκης με το VigorBuy",
        "Ελέγξτε την παραγγελία και τα αρχεία αποθήκης μόλις εμφανιστούν οι φωτογραφίες επιθεώρησης. Εάν μια παραλλαγή είναι λανθασμένη ή κατεστραμμένη, αποθηκεύστε τη σχετική εικόνα και την αρχική επιλογή πωλητή.",
        "Ανοίξτε την επιλογή υποστήριξης για την παραγγελία πριν εγκρίνετε τη διεθνή αποστολή. Περιγράψτε τη συγκεκριμένη διαφορά και ρωτήστε ποιες επιλογές επιστροφής, ανταλλαγής ή επιθεώρησης ισχύουν.",
        "Επιβεβαιώστε γραπτώς την προθεσμία, το κόστος επιστροφής εσωτερικού και τυχόν άλλες χρεώσεις. Η διαθέσιμη λύση μπορεί να εξαρτάται από τον πωλητή, το προϊόν και την τρέχουσα κατάσταση παραγγελίας."
      ],
      [
        "Πώς να υπολογίσετε το συνολικό κόστος μιας παραγγελίας VigorBuy",
        "Σημειώστε την τρέχουσα τιμή παραλλαγής και το ποσό αποστολής εσωτερικού από τη σελίδα παραγγελίας. Παρακολουθήστε το νόμισμα και τη συναλλαγματική ισοτιμία, ώστε να μπορείτε να συγκρίνετε τις τιμές με συνέπεια.",
        "Προσθέστε την προσφορά διεθνούς αποστολής και τυχόν επιλεγμένες υπηρεσίες, όπως συσκευασία ή επιπλέον φωτογραφίες. Ελέγξτε τη σύνοψη του ταμείου για τις χρεώσεις που ισχύουν πραγματικά για το δέμα σας.",
        "Καταχωρίστε τις πιθανές χρεώσεις προορισμού χωριστά, όπου χρειάζεται. Όταν συγκρίνετε δύο παραγγελίες, διατηρήστε το ίδιο νόμισμα και συμπεριλάβετε τις ίδιες κατηγορίες κόστους και για τις δύο."
      ],
      [
        "Πώς να κάνετε την πρώτη σας παραγγελία VigorBuy",
        "Εγγραφείτε στο VigorBuy και, στη συνέχεια, ανοίξτε την αρχική διεύθυνση URL πωλητή για το προϊόν που επιλέξατε. Ελέγξτε τον τίτλο, τις μικρογραφίες επιλογών, το διάγραμμα μεγεθών και την ποσότητα πριν πληρώσετε.",
        "Αφού φτάσει η παραγγελία στην αποθήκη, συγκρίνετε τις φωτογραφίες των αντικειμένων με την εγγραφή σας για την επιλεγμένη παραλλαγή. Επιλύστε τυχόν αναντιστοιχία πριν επιλέξετε στοιχεία για ένα δέμα.",
        "Ελέγξτε τις μετρήσεις του πακέτου και την προσφορά του μεταφορέα. Αποθηκεύστε την αναφορά του δέματος μετά την υποβολή και χρησιμοποιήστε την για να ακολουθήσετε την παρακολούθηση μέχρι την παράδοση."
      ]
    ]
  },
  "cs": {
    "faq": [
      [
        "Jak najdu produkt?",
        "Zadejte název produktu nebo původní ID položky a otevřete odpovídající výsledek CNFansSP. Před objednáním porovnejte odkaz prodejce."
      ],
      [
        "Odkud tyto produkty a fotografie pocházejí?",
        "Tento katalog čte seznamy produktů a adresy URL fotografií přímo z CNFansSP. Chcete-li zobrazit zdrojový záznam, postupujte podle Zobrazit podrobnosti."
      ],
      [
        "Který zápis odpovídá ID 7632511460?",
        "CNFansSP jej uvádí jako Jersey-60. ID položky Weidian je 7632511460 a stránka podrobností CNFansSP je 6667.html."
      ],
      [
        "Co je tabulka VigorBuy?",
        "Je to katalog nabídek prodejců, které můžete procházet před otevřením stejné nabídky ve VigorBuy."
      ],
      [
        "Kam vedou odkazy kategorií?",
        "Každý otevírá odpovídající kategorii CNFansSP, jako jsou boty nebo dres."
      ],
      [
        "Kde se mohu zaregistrovat do VigorBuy?",
        "Pomocí odkazu Registrovat v záhlaví otevřete registrační cestu VigorBuy."
      ],
      [
        "Jak otevřu položku Weidian?",
        "Zkopírujte původní adresu URL Weidian výpisu a vložte ji do VigorBuy. Potvrďte, že se ID položky shoduje."
      ],
      [
        "Mohu použít odkaz na Taobao?",
        "Vložte celou adresu URL položky Taobao do VigorBuy a před výběrem možnosti zkontrolujte, co platforma importuje."
      ],
      [
        "Co mám zkontrolovat u zápisu 1688?",
        "Zkontrolujte požadavek na množství a zda uvedená cena platí pro vaši velikost objednávky."
      ],
      [
        "Proč může import produktu selhat?",
        "Otevřete původní stránku prodejce a zkontrolujte, zda je stále aktivní. Pokud to tam funguje, zkopírujte celou URL a zkuste to znovu na VigorBuy."
      ],
      [
        "Je katalogová cena konečná částka?",
        "Zkontrolujte vybranou variantu na VigorBuy a zkontrolujte celkovou objednávku. Mezinárodní doprava je samostatná část nákladů."
      ],
      [
        "Jak mohu vybrat velikost?",
        "Porovnejte tabulku prodejců s oděvem, který vlastníte, pomocí stejných měřicích bodů a jednotek."
      ],
      [
        "Jak ověřím barvu a styl?",
        "Zkontrolujte společně název a miniaturu možnosti prodejce. Vybranou variantu si uložte, abyste ji mohli porovnat s fotografiemi skladu."
      ],
      [
        "Co jsou fotografie kontroly kvality skladu?",
        "Jsou to obrázky položky přijaté do skladu agenta. Před odesláním je porovnejte s vaší objednávkou."
      ],
      [
        "Co když fotografie kontroly kvality postrádá důležitý detail?",
        "Zkontrolujte, zda si můžete vyžádat další fotografii. Popište oblast nebo měření, které potřebujete vidět."
      ],
      [
        "Co když fotografie kontroly kvality zobrazuje nesprávnou položku?",
        "Uložte fotografii a původní výběr objednávky a poté kontaktujte podporu, dokud je položka stále ve skladu."
      ],
      [
        "Co zahrnuje odhad dopravy?",
        "Použijte svůj cíl a odhadovanou hmotnost a rozměry v balení. Po zabalení zásilky zkontrolujte nabídku přepravce."
      ],
      [
        "Co je to objemová hmotnost?",
        "Jedná se o odhad založený na rozměrech balení. Přepravní linka jej může použít k výpočtu poplatku."
      ],
      [
        "Mám konsolidovat skladové položky?",
        "Porovnejte samostatné a kombinované nabídky balíků. Než zkombinujete objemné nebo omezené položky, zkontrolujte limity každé trasy."
      ],
      [
        "Kde zkontroluji sledování zásilky?",
        "Otevřete záznam zásilky ve svém účtu VigorBuy. Jakmile se objeví sledovací číslo, ověřte si ho u jmenovaného dopravce."
      ],
      [
        "Mohu požádat o vrácení?",
        "Zkontrolujte aktuální možnosti vrácení objednávky a podmínky prodejce. Před schválením zásilky se zeptejte podpory na termín a poplatky."
      ],
      [
        "Jak zjistím, zda se kupón vztahuje?",
        "Zkontrolujte svůj účet VigorBuy pro vypršení platnosti kupónu, minimální útratu a způsobilé poplatky a před zaplacením ověřte, zda je v součtu uveden."
      ]
    ],
    "guides": [
      [
        "Jak používat tabulku VigorBuy",
        "Začněte názvem produktu nebo ID původní položky prodejce. Pro Jersey-60 je Weidian identifikátor 7632511460. Vyhledávání katalogu podle názvu je užitečná záložní možnost, když vyhledávání ID nevrátí výsledek.",
        "Otevřete podrobnosti CNFansSP, prohlédněte si nabídku a přejděte na odkaz původního prodejce. Uchovávejte ID produktu vedle adresy URL prodejce. Číslo v podrobné adrese CNFansSP identifikuje stránku katalogu a může se lišit od ID prodejce.",
        "Před objednáním porovnejte variantu a aktuální prodejní cenu ve VigorBuy. Uložte původní výpis a vybranou možnost, abyste je mohli později porovnat s fotografiemi skladu."
      ],
      [
        "Jak otevřít odkaz Weidian ve VigorBuy",
        "Otevřete stránku prodejce a zkopírujte celou adresu URL produktu Weidian. Hledejte parametr itemID. Pokud jste zkopírovali krátký odkaz pro sdílení, nejprve jej otevřete a ověřte, kam vede.",
        "Vložte původní URL do VigorBuy. Veřejným příkladem cesty produktu Weidian je /product/2/7632511460. Porovnejte výsledný výpis s Jersey-60 v CNFansSP a ověřte vybranou možnost.",
        "Pokud se záznam nepodaří načíst, otestujte odkaz prodejce samostatně. Viditelný záznam prodejce s neúspěšným importem je užitečné nahlásit podpoře spolu s úplnou adresou URL."
      ],
      [
        "Jak zkontrolovat nabídku Taobao před objednáním",
        "Otevřete původní seznam Taobao a vyhledejte přímý odkaz na položku. Stránky výlohy a kampaně mohou zobrazovat několik produktů, takže před kopírováním přejděte na přesnou položku.",
        "Vložte odkaz do VigorBuy. Porovnejte miniatury a štítky možností se stránkou prodejce, zejména u záznamů, které prodávají celou položku i jednotlivé části.",
        "Před zadáním objednávky zkontrolujte aktuální cenu, množství a vnitrostátní poplatky. Uložte vybranou možnost a tabulku velikostí prodejce, abyste na ně mohli odkazovat při kontrole skladu."
      ],
      [
        "Jak porovnat ceny a množství na 1688",
        "Začněte s konkrétní adresou URL nabídky a určete minimální množství objednávky. Přečtěte si drobné písmo pod každou cenovou úrovní, abyste viděli, kolik jednotek vyžaduje.",
        "Otevřete nabídku ve VigorBuy a vyberte zamýšlenou variantu. Zkontrolujte, zda se nabídka prodává po kusech, sadách nebo baleních. Vynásobte jednotkovou cenu počtem jednotek a porovnejte ji s nabídkou.",
        "Prostudujte si vnitrostátní přepravní podmínky a podmínky vrácení prodejce pro požadované množství. Pokud se nabídka agenta liší od úrovně, kterou jste očekávali, zeptejte se před objednávkou, která úroveň a počet jednotek byly použity."
      ],
      [
        "Jak zkontrolovat fotografie VigorBuy QC",
        "Otevřete skladový záznam vaší objednávky a potvrďte, že fotografie patří k vámi vybrané variantě. Zkontrolujte celkovou barvu, štítek a počítejte s původním výpisem.",
        "Přibližte švy, spojovací prvky a potištěné oblasti. U objednávek citlivých na velikost porovnejte viditelné měření s tabulkou prodejce a ujistěte se, že páska začíná ve správném bodě.",
        "Pokud chybí důležitý úhel nebo měření, zkontrolujte možnosti pro vyžádání další fotografie. Poskytněte podporu přesné objednávce a vysvětlete, co je třeba zkontrolovat před schválením odeslání."
      ],
      [
        "Jak odhadnout přepravu VigorBuy",
        "Shromážděte si cíl, očekávanou hmotnost a rozměry. Pokud je k dispozici pouze hmotnost položky, ponechte si samostatný odhad pro balení a označte nabídku jako provizorní.",
        "Porovnejte zobrazené trasy pro stejné vstupy. Zkontrolujte, které řádky používají objemovou hmotnost a zkontrolujte omezení zásilek a případné další poplatky uvedené odhadcem.",
        "Spusťte odhad znovu s konečnými měřeními skladu. Zaznamenejte společně název trasy a cenu, aby bylo možné vysledovat rozdíl v konečné nabídce v hmotnosti, rozměrech nebo výběru trasy."
      ],
      [
        "Jak číst VigorBuy sledování balíků",
        "Najděte záznam balíku a poznamenejte si dopravce, sledovací číslo a poslední aktualizaci. Zpracování objednávek, příchod na sklad a mezinárodní expedice jsou samostatné fáze.",
        "Jakmile operátor číslo rozpozná, přečtěte si poslední sken a jeho časové razítko. Když je uveden dopravce poslední míle, zkontrolujte, zda poskytuje novější aktualizaci místního doručení.",
        "Pokud se sledování zastaví nad odhadem uvedeným pro vaši trasu, kontaktujte podporu a uveďte ID zásilky, přepravce, číslo sledování a poslední skenování. Udržujte tyto podrobnosti pohromadě v jedné zprávě."
      ],
      [
        "Jak upozornit na problém se skladem pomocí VigorBuy",
        "Zkontrolujte objednávkové a skladové záznamy, jakmile se objeví kontrolní fotografie. Pokud je varianta chybná nebo poškozená, uložte si příslušný obrázek a původní výběr prodejce.",
        "Před schválením mezinárodního odeslání otevřete možnost podpory pro objednávku. Popište konkrétní rozdíl a zeptejte se, jaké možnosti vrácení, výměny nebo kontroly platí.",
        "Písemně potvrďte termín, náklady na vnitrostátní vrácení a jakékoli další poplatky. Dostupná náprava může záviset na prodejci, položce a aktuálním stavu objednávky."
      ],
      [
        "Jak vypočítat celkovou cenu objednávky VigorBuy",
        "Zapište si aktuální cenu varianty a částku vnitrostátní dopravy ze stránky objednávky. Sledujte měnu a směnný kurz, abyste mohli konzistentně porovnávat nabídky.",
        "Přidejte mezinárodní přepravní nabídku a jakékoli vybrané služby, jako je balení nebo další fotografie. Podívejte se na souhrnné informace o poplatcích, které se na váš balíček skutečně vztahují.",
        "Případné poplatky za místo určení uveďte samostatně. Při porovnávání dvou objednávek ponechte stejnou měnu a u obou zahrňte stejné kategorie nákladů."
      ],
      [
        "Jak zadat svou první objednávku VigorBuy",
        "Zaregistrujte se na VigorBuy a poté otevřete původní URL prodejce pro vybranou položku. Před zaplacením zkontrolujte název, miniatury možností, tabulku velikostí a množství.",
        "Poté, co objednávka dorazí na sklad, porovnejte fotografie položky s vaším záznamem vybrané varianty. Před výběrem položek pro balík vyřešte jakýkoli nesoulad.",
        "Zkontrolujte rozměry zabaleného balíku a cenovou nabídku dopravce. Po odeslání uložte referenci zásilky a použijte ji ke sledování zásilky."
      ]
    ]
  },
  "sk": {
    "faq": [
      [
        "Ako nájdem produkt?",
        "Zadajte názov produktu alebo pôvodné ID položky a otvorte zodpovedajúci výsledok CNFansSP. Pred objednaním porovnajte odkaz predajcu."
      ],
      [
        "Odkiaľ pochádzajú tieto produkty a fotografie?",
        "Tento katalóg číta zoznamy produktov a adresy URL fotografií priamo z CNFansSP. Ak chcete zobraziť zdrojový záznam, postupujte podľa Zobraziť podrobnosti."
      ],
      [
        "Ktorý záznam sa zhoduje s ID 7632511460?",
        "CNFansSP ho uvádza ako Jersey-60. ID položky Weidian je 7632511460 a stránka podrobností CNFansSP je 6667.html."
      ],
      [
        "Čo je tabuľka VigorBuy?",
        "Je to katalóg záznamov predajcov, ktoré si môžete prezerať pred otvorením toho istého záznamu cez VigorBuy."
      ],
      [
        "Kam vedú odkazy kategórií?",
        "Každý otvára zodpovedajúcu kategóriu CNFansSP, ako napríklad Topánky alebo Dres."
      ],
      [
        "Kde sa môžem zaregistrovať na VigorBuy?",
        "Na otvorenie registračnej cesty VigorBuy použite odkaz Registrovať v hlavičke."
      ],
      [
        "Ako otvorím položku Weidian?",
        "Skopírujte pôvodnú webovú adresu weidianskeho záznamu a vložte ju do VigorBuy. Potvrďte, že sa ID položky zhoduje."
      ],
      [
        "Môžem použiť odkaz na Taobao?",
        "Prilepte celú adresu URL položky Taobao do VigorBuy a pred výberom možnosti skontrolujte, čo platforma importuje."
      ],
      [
        "Čo by som mal skontrolovať v zozname 1688?",
        "Skontrolujte požiadavku na množstvo a či sa uvedená cena vzťahuje na veľkosť vašej objednávky."
      ],
      [
        "Prečo môže import produktu zlyhať?",
        "Otvorte pôvodnú stránku predajcu a skontrolujte, či je stále aktívna. Ak to tam funguje, skopírujte celú URL a skúste to znova na VigorBuy."
      ],
      [
        "Je katalógová cena konečná suma?",
        "Skontrolujte vybraný variant na VigorBuy a skontrolujte celkovú objednávku. Medzinárodná doprava je samostatná časť nákladov."
      ],
      [
        "Ako si vyberiem veľkosť?",
        "Porovnajte tabuľku predajcov s odevom, ktorý vlastníte, pomocou rovnakých meracích bodov a jednotiek."
      ],
      [
        "Ako overím farbu a štýl?",
        "Skontrolujte spolu názov možnosti predajcu a miniatúru. Uložte si vybraný variant, aby ste ho mohli porovnať s fotografiami skladu."
      ],
      [
        "Čo sú fotografie kontroly kvality skladu?",
        "Sú to obrázky položky prijatej v sklade agenta. Pred odoslaním ich porovnajte s vašou objednávkou."
      ],
      [
        "Čo ak na fotke kontroly kvality chýba dôležitý detail?",
        "Skontrolujte, či môžete požiadať o ďalšiu fotografiu. Popíšte oblasť alebo meranie, ktoré potrebujete vidieť."
      ],
      [
        "Čo ak fotografia kontroly kvality zobrazuje nesprávnu položku?",
        "Uložte fotografiu a pôvodný výber objednávky a potom kontaktujte podporu, kým je položka stále na sklade."
      ],
      [
        "Čo zahŕňa odhad prepravy?",
        "Použite svoj cieľ a odhadovanú hmotnosť a rozmery v balení. Po zabalení balíka skontrolujte cenovú ponuku prepravcu."
      ],
      [
        "Čo je to objemová hmotnosť?",
        "Je to odhad založený na rozmeroch balenia. Prepravná spoločnosť ho môže použiť na výpočet poplatku."
      ],
      [
        "Mám konsolidovať skladové položky?",
        "Porovnajte samostatné a kombinované ceny balíkov. Pred kombinovaním objemných alebo obmedzených položiek skontrolujte limity každej trasy."
      ],
      [
        "Kde skontrolujem sledovanie zásielok?",
        "Otvorte záznam balíka vo svojom účte VigorBuy. Keď sa zobrazí sledovacie číslo, overte si ho u uvedeného prepravcu."
      ],
      [
        "Môžem požiadať o vrátenie?",
        "Skontrolujte si aktuálne možnosti vrátenia objednávky a podmienky predajcu. Pred schválením zásielky sa opýtajte podpory na termín a poplatky."
      ],
      [
        "Ako skontrolujem, či sa kupón vzťahuje?",
        "Skontrolujte si na svojom účte VigorBuy vypršanie platnosti kupónu, minimálnu útratu a oprávnené poplatky a potom pred platbou overte, či je uvedený v celkovej sume."
      ]
    ],
    "guides": [
      [
        "Ako používať tabuľku VigorBuy",
        "Začnite názvom produktu alebo ID položky pôvodného predajcu. Pre Jersey-60 je Weidian identifikátor 7632511460. Vyhľadávanie katalógu podľa názvu je užitočná pomoc, keď vyhľadávanie ID nevráti výsledok.",
        "Otvorte podrobnosti CNFansSP, aby ste si prezreli zoznam a postupujte podľa pôvodného odkazu predajcu. Uchovajte ID produktu vedľa adresy URL predajcu. Číslo v detailnej adrese CNFansSP identifikuje stránku katalógu a môže sa líšiť od ID predajcu.",
        "Pred objednaním porovnajte variant a aktuálnu predajnú cenu vo VigorBuy. Uložte pôvodný zoznam a vybratú možnosť, aby ste ich mohli neskôr porovnať s fotografiami skladu."
      ],
      [
        "Ako otvoriť odkaz Weidian vo VigorBuy",
        "Otvorte stránku predajcu a skopírujte celú webovú adresu produktu Weidian. Vyhľadajte parameter itemID. Ak ste skopírovali krátky odkaz na zdieľanie, najskôr ho otvorte a overte, kam vedie.",
        "Vložte pôvodnú URL do VigorBuy. Verejným príkladom cesty produktu Weidian je /product/2/7632511460. Porovnajte výsledný záznam s Jersey-60 v CNFansSP a overte vybranú možnosť.",
        "Ak sa záznam nepodarí načítať, otestujte odkaz predajcu samostatne. Viditeľný záznam predajcu s neúspešným importom je užitočný prípad, ktorý treba nahlásiť podpore spolu s úplnou adresou URL."
      ],
      [
        "Ako skontrolovať záznam Taobao pred objednaním",
        "Otvorte pôvodný zoznam Taobao a nájdite priamy odkaz na položku. Stránky výkladu a kampane môžu zobrazovať niekoľko produktov, preto pred kopírovaním prejdite na presnú položku.",
        "Vložte odkaz do VigorBuy. Porovnajte miniatúry a štítky možností so stránkou predajcu, najmä v prípade záznamov, ktoré predávajú celú položku aj jednotlivé časti.",
        "Pred zadaním objednávky skontrolujte aktuálnu cenu, množstvo a domáce poplatky. Uložte vybranú možnosť a tabuľku veľkostí predajcu, aby ste sa na ne mohli odvolávať pri kontrole skladu."
      ],
      [
        "Ako porovnať ceny a množstvá na 1688",
        "Začnite s adresou URL konkrétnej ponuky a identifikujte minimálne množstvo objednávky. Prečítajte si drobné písmo pod každou cenovou úrovňou, aby ste videli, koľko jednotiek vyžaduje.",
        "Otvorte ponuku vo VigorBuy a vyberte zamýšľaný variant. Skontrolujte, či sa ponuka predáva po kuse, súprave alebo balení. Vynásobte jednotkovú cenu počtom jednotiek a porovnajte ju s cenovou ponukou.",
        "Prezrite si vnútroštátne prepravné podmienky a podmienky vrátenia predajcu pre požadované množstvo. Ak sa cenová ponuka agenta líši od úrovne, ktorú ste očakávali, pred objednaním sa opýtajte, ktorá úroveň a počet jednotiek boli použité."
      ],
      [
        "Ako skontrolovať fotografie VigorBuy QC",
        "Otvorte skladový záznam pre vašu objednávku a potvrďte, že fotografie patria k variantu, ktorý ste si vybrali. Skontrolujte celkovú farbu, štítok a počítajte oproti pôvodnému záznamu.",
        "Priblížte švy, spojovacie prvky a oblasti s potlačou. Pri objednávkach citlivých na veľkosť porovnajte viditeľné meranie s tabuľkou predajcu a uistite sa, že páska začína v správnom bode.",
        "Ak chýba dôležitý uhol alebo meranie, skontrolujte možnosti vyžiadania ďalšej fotografie. Poskytnite podporu presnej objednávke a vysvetlite, čo je potrebné skontrolovať pred schválením odoslania."
      ],
      [
        "Ako odhadnúť prepravu VigorBuy",
        "Zoberte si miesto určenia, predpokladanú hmotnosť a rozmery. Ak je k dispozícii iba hmotnosť položky, ponechajte si samostatný odhad balenia a označte cenovú ponuku ako predbežnú.",
        "Porovnajte zobrazené trasy pre rovnaké vstupy. Skontrolujte, ktoré riadky používajú objemovú hmotnosť a skontrolujte obmedzenia balíkov a všetky dodatočné poplatky uvedené odhadcom.",
        "Znova spustite odhad s konečnými rozmermi skladu. Zaznamenajte si názov trasy a cenu spolu, aby sa rozdiel v konečnej cenovej ponuke dal vysledovať podľa hmotnosti, rozmerov alebo výberu trasy."
      ],
      [
        "Ako čítať sledovanie balíkov VigorBuy",
        "Nájdite záznam balíka a poznačte si dopravcu, sledovacie číslo a poslednú aktualizáciu. Spracovanie objednávky, príchod do skladu a medzinárodná expedícia sú samostatné etapy.",
        "Keď operátor rozpozná číslo, prečítajte si posledný sken a jeho časovú pečiatku. Keď je uvedený dopravca poslednej míle, skontrolujte, či poskytuje novšiu aktualizáciu miestneho doručenia.",
        "Ak sa sledovanie zastaví nad odhadom zobrazeným pre vašu trasu, kontaktujte podporu a uveďte ID zásielky, dopravcu, číslo sledovania a posledný sken. Uchovajte tieto podrobnosti v jednej správe."
      ],
      [
        "Ako upozorniť na problém so skladom pomocou VigorBuy",
        "Skontrolujte objednávku a skladové záznamy hneď, ako sa objavia fotografie kontroly. Ak je variant nesprávny alebo poškodený, uložte si príslušný obrázok a pôvodný výber predajcu.",
        "Pred schválením medzinárodnej zásielky otvorte možnosť podpory pre objednávku. Popíšte konkrétny rozdiel a opýtajte sa, ktoré možnosti vrátenia, výmeny alebo kontroly platia.",
        "Písomne ​​potvrďte termín, náklady na domáce vrátenie a akékoľvek ďalšie poplatky. Dostupná náprava môže závisieť od predajcu, položky a aktuálneho stavu objednávky."
      ],
      [
        "Ako vypočítať celkovú cenu objednávky VigorBuy",
        "Zapíšte si aktuálnu cenu variantu a výšku vnútroštátnej dopravy zo stránky objednávky. Sledujte menu a výmenný kurz, aby ste mohli konzistentne porovnávať cenové ponuky.",
        "Pridajte medzinárodnú prepravnú cenu a akékoľvek vybrané služby, ako je balenie alebo ďalšie fotografie. Poplatky, ktoré sa skutočne vzťahujú na váš balík, nájdete v súhrne pokladne.",
        "Ak je to relevantné, uveďte prípadné cieľové poplatky samostatne. Pri porovnávaní dvoch objednávok ponechajte rovnakú menu a zahrňte pre obe rovnaké cenové kategórie."
      ],
      [
        "Ako zadať svoju prvú objednávku VigorBuy",
        "Zaregistrujte sa na VigorBuy a potom otvorte pôvodnú URL predajcu pre položku, ktorú ste si vybrali. Pred zaplatením skontrolujte názov, miniatúry možností, tabuľku veľkostí a množstvo.",
        "Po doručení objednávky na sklad porovnajte fotografie položky so záznamom vybraného variantu. Pred výberom položiek pre balík vyriešte akýkoľvek nesúlad.",
        "Pozrite si rozmery balíka a cenovú ponuku prepravcu. Po odoslaní uložte referenciu zásielky a použite ju na sledovanie zásielky."
      ]
    ]
  },
  "hr": {
    "faq": [
      [
        "Kako mogu pronaći proizvod?",
        "Unesite naziv proizvoda ili izvorni ID artikla i otvorite odgovarajući CNFansSP rezultat. Prije narudžbe usporedite vezu prodavača."
      ],
      [
        "Odakle dolaze ovi proizvodi i fotografije?",
        "Ovaj katalog čita popise proizvoda i URL-ove fotografija izravno s CNFansSP-a. Slijedite Prikaz pojedinosti da biste vidjeli izvorni zapis."
      ],
      [
        "Koji oglas odgovara ID-u 7632511460?",
        "CNFansSP ga navodi kao Jersey-60. ID Weidian artikla je 7632511460, a stranica s detaljima CNFansSP je 6667.html."
      ],
      [
        "Što je proračunska tablica VigorBuy?",
        "To je katalog popisa prodavača koji možete pregledavati prije otvaranja istog popisa s VigorBuyem."
      ],
      [
        "Kamo vode veze kategorija?",
        "Svaki otvara odgovarajuću kategoriju CNFansSP, kao što su Cipele ili Dres."
      ],
      [
        "Gdje se mogu registrirati za VigorBuy?",
        "Upotrijebite poveznicu za registraciju u zaglavlju kako biste otvorili put registracije za VigorBuy."
      ],
      [
        "Kako mogu otvoriti Weidian stavku?",
        "Kopirajte izvorni Weidian URL unosa i zalijepite ga u VigorBuy. Potvrdite da ID artikla odgovara."
      ],
      [
        "Mogu li koristiti Taobao vezu?",
        "Zalijepite puni URL Taobao artikla u VigorBuy i provjerite što platforma uvozi prije odabira opcije."
      ],
      [
        "Što trebam provjeriti na popisu 1688?",
        "Provjerite potrebnu količinu i odnosi li se prikazana cijena na veličinu vaše narudžbe."
      ],
      [
        "Zašto se uvoz proizvoda možda neće uspjeti?",
        "Otvorite originalnu stranicu prodavača da provjerite je li još uvijek aktivna. Ako tamo radi, kopirajte cijeli URL i pokušajte ponovno na VigorBuyu."
      ],
      [
        "Je li kataloška cijena konačni iznos?",
        "Provjerite odabranu varijantu na VigorBuyu i pregledajte ukupan iznos narudžbe. Međunarodna dostava poseban je dio troška."
      ],
      [
        "Kako da odaberem veličinu?",
        "Usporedite tablicu prodavača s odjevnim predmetom koji posjedujete, koristeći iste mjerne točke i jedinice."
      ],
      [
        "Kako mogu provjeriti boju i stil?",
        "Provjerite zajedno naziv opcije prodavatelja i sličicu. Spremite varijantu koju ste odabrali kako biste je mogli usporediti sa fotografijama skladišta."
      ],
      [
        "Što su skladišne ​​QC fotografije?",
        "To su slike artikla primljenog na skladište agenta. Usporedite ih sa svojom narudžbom prije slanja."
      ],
      [
        "Što ako na QC fotografiji nedostaje važan detalj?",
        "Provjerite možete li zatražiti drugu fotografiju. Opišite područje ili mjerenje koje trebate vidjeti."
      ],
      [
        "Što ako QC fotografija prikazuje pogrešan artikl?",
        "Spremite fotografiju i izvorni odabir narudžbe, zatim kontaktirajte podršku dok je artikl još u skladištu."
      ],
      [
        "Što ulazi u procjenu dostave?",
        "Koristite svoje odredište i procijenjenu težinu i dimenzije pakiranja. Provjerite ponudu prijevoznika nakon što je vaša pošiljka spakirana."
      ],
      [
        "Što je volumetrijska težina?",
        "To je procjena na temelju dimenzija paketa. Pomorska kompanija to može koristiti za izračun naknade."
      ],
      [
        "Trebam li konsolidirati skladišne ​​stavke?",
        "Usporedite zasebne i kombinirane ponude paketa. Prije kombiniranja glomaznih ili ograničenih predmeta provjerite ograničenja svake rute."
      ],
      [
        "Gdje mogu provjeriti praćenje paketa?",
        "Otvorite evidenciju paketa na svom VigorBuy računu. Nakon što se pojavi broj za praćenje, provjerite ga kod navedenog operatera."
      ],
      [
        "Mogu li zatražiti povrat?",
        "Provjerite trenutne opcije povrata narudžbe i uvjete prodavatelja. Pitajte podršku o roku i troškovima prije nego što odobrite pošiljku."
      ],
      [
        "Kako mogu provjeriti vrijedi li kupon?",
        "Provjerite svoj VigorBuy račun za istek kupona, minimalnu potrošnju i prihvatljive troškove, zatim provjerite da li se pojavljuje u ukupnom iznosu prije plaćanja."
      ]
    ],
    "guides": [
      [
        "Kako koristiti proračunsku tablicu VigorBuy",
        "Započnite s nazivom proizvoda ili originalnim ID-om artikla prodavatelja. Za Jersey-60, Weidian identifikator je 7632511460. Pretraživanje kataloga po nazivu korisna je zamjena kada pretraživanje ID-a ne vrati rezultat.",
        "Otvorite pojedinosti CNFansSP-a da pregledate popis i slijedite poveznicu originalnog prodavatelja. Držite ID proizvoda uz URL prodavača. Broj u adresi detalja CNFansSP identificira stranicu kataloga i može se razlikovati od ID-a prodavatelja.",
        "Prije naručivanja usporedite varijantu i trenutnu prodajnu cijenu u VigorBuyu. Spremite izvorni popis i odabranu opciju kako biste ih kasnije mogli provjeriti na fotografijama skladišta."
      ],
      [
        "Kako otvoriti Weidian vezu u VigorBuyu",
        "Otvorite stranicu prodavača i kopirajte puni URL Weidian proizvoda. Potražite parametar itemID. Ako ste kopirali kratku poveznicu za dijeljenje, prvo je otvorite i provjerite kamo vodi.",
        "Zalijepite izvorni URL u VigorBuy. Javni primjer Weidian proizvodne rute je /product/2/7632511460. Usporedite dobiveni popis s Jersey-60 u CNFansSP i provjerite odabranu opciju.",
        "Ako se popis ne uspije učitati, zasebno testirajte vezu prodavača. Vidljivi popis prodavatelja s neuspjelim uvozom koristan je slučaj za prijavu podršci zajedno s punim URL-om."
      ],
      [
        "Kako provjeriti Taobao popis prije naručivanja",
        "Otvorite izvorni Taobao popis kako biste pronašli izravnu poveznicu za stavku. Stranice prodajnog izloga i kampanje mogu prikazivati ​​nekoliko proizvoda, pa prije kopiranja prijeđite na točnu stavku.",
        "Zalijepite vezu u VigorBuy. Usporedite sličice i oznake opcija sa stranicom prodavača, posebno za popise koji prodaju i cijeli artikl i pojedinačne dijelove.",
        "Prije naručivanja provjerite trenutnu cijenu, količinu i domaće naknade. Spremite odabranu opciju i tablicu veličina prodavatelja kako biste ih mogli koristiti tijekom pregleda skladišta."
      ],
      [
        "Kako usporediti cijene i količine na 1688",
        "Započnite s određenim URL-om ponude i odredite minimalnu količinu narudžbe. Pročitajte sitni tisak ispod svake cjenovne razine da biste vidjeli koliko je jedinica potrebno.",
        "Otvorite ponudu u VigorBuyu i odaberite željenu varijantu. Provjerite prodaje li se oglas po komadu, kompletu ili pakiranju. Pomnožite jediničnu cijenu s brojem jedinica i usporedite je s ponudom.",
        "Pregledajte uvjete domaćeg prijevoza i povrata prodavača za traženu količinu. Ako se ponuda agenta razlikuje od razine koju ste očekivali, pitajte koja je razina i broj jedinica korišten prije naručivanja."
      ],
      [
        "Kako pregledati VigorBuy QC fotografije",
        "Otvorite evidenciju skladišta za svoju narudžbu i potvrdite da fotografije pripadaju varijanti koju ste odabrali. Provjerite ukupnu boju, oznaku i broj u odnosu na izvorni popis.",
        "Zumirajte šavove, spojnice i ispisana područja. Za narudžbe koje su osjetljive na veličinu, usporedite vidljivu mjeru s tablicom prodavatelja i provjerite počinje li vrpca na ispravnoj točki.",
        "Ako nedostaje važan kut ili mjera, provjerite opcije za traženje druge fotografije. Dajte podršci točnu narudžbu i objasnite što treba provjeriti prije odobravanja otpreme."
      ],
      [
        "Kako procijeniti otpremu VigorBuya",
        "Prikupite svoje odredište, očekivanu težinu pakiranja i dimenzije. Ako je dostupna samo težina artikla, vodite zasebnu procjenu za pakiranje i označite ponudu kao privremenu.",
        "Usporedite prikazane rute za iste ulaze. Provjerite koje linije koriste volumetrijsku težinu i pregledajte ograničenja paketa i sve dodatne troškove koje je naznačio procjenitelj.",
        "Ponovno pokrenite procjenu s konačnim mjerenjima skladišta. Zabilježite zajedno naziv rute i cijenu kako bi se razlika u konačnoj ponudi mogla pratiti do težine, dimenzija ili izbora rute."
      ],
      [
        "Kako čitati VigorBuy praćenje paketa",
        "Pronađite evidenciju paketa i zabilježite prijevoznika, broj za praćenje i zadnje ažuriranje. Obrada narudžbi, dolazak u skladište i međunarodna otprema odvojene su faze.",
        "Nakon što operater prepozna broj, pročitajte najnovije skeniranje i njegovu vremensku oznaku. Kada je prijevoznik zadnje milje naveden, provjerite pruža li novije ažuriranje lokalne dostave.",
        "Ako praćenje zastane više od procjene prikazane za vašu rutu, kontaktirajte podršku s ID-om paketa, prijevoznikom, brojem za praćenje i zadnjim skeniranjem. Držite te detalje zajedno u jednoj poruci."
      ],
      [
        "Kako pokrenuti problem skladišta s VigorBuyem",
        "Provjerite evidenciju narudžbi i skladišta čim se pojave inspekcijske fotografije. Ako je varijanta pogrešna ili oštećena, spremite odgovarajuću sliku i izvorni odabir prodavatelja.",
        "Otvorite opciju podrške za narudžbu prije odobravanja međunarodne otpreme. Opišite konkretnu razliku i pitajte koje se mogućnosti povrata, zamjene ili pregleda primjenjuju.",
        "Pismeno potvrdite rok, domaće troškove povrata i sve druge troškove. Dostupni pravni lijek može ovisiti o prodavatelju, artiklu i trenutnom statusu narudžbe."
      ],
      [
        "Kako izračunati ukupnu cijenu VigorBuy narudžbe",
        "Zapišite trenutnu cijenu varijante i iznos domaće dostave sa stranice narudžbe. Pratite valutu i tečaj kako biste mogli dosljedno uspoređivati ​​ponude.",
        "Dodajte ponudu međunarodne dostave i sve odabrane usluge poput pakiranja ili dodatnih fotografija. Provjerite sažetak naplate za naknade koje se stvarno odnose na vašu pošiljku.",
        "Odvojeno navedite moguće odredišne ​​pristojbe gdje je relevantno. Kada uspoređujete dvije narudžbe, zadržite istu valutu i uključite iste kategorije troškova za obje."
      ],
      [
        "Kako napraviti svoju prvu VigorBuy narudžbu",
        "Registrirajte se na VigorBuy, zatim otvorite izvorni URL prodavača za artikl koji ste odabrali. Provjerite naslov, sličice opcija, tablicu veličina i količinu prije plaćanja.",
        "Nakon što narudžba stigne u skladište, usporedite fotografije artikala sa svojom evidencijom odabrane varijante. Riješite sva neslaganja prije odabira stavki za paket.",
        "Pregledajte mjere pakiranih paketa i ponudu prijevoznika. Spremite referencu paketa nakon predaje i koristite je za praćenje praćenja isporuke."
      ]
    ]
  },
  "sl": {
    "faq": [
      [
        "Kako najdem izdelek?",
        "Vnesite ime izdelka ali izvirni ID artikla in odprite ustrezen rezultat CNFansSP. Pred naročilom primerjajte povezavo prodajalca."
      ],
      [
        "Od kod prihajajo ti izdelki in fotografije?",
        "Ta katalog bere sezname izdelkov in URL-je fotografij neposredno iz CNFansSP. Za ogled izvornega zapisa sledite Ogled podrobnosti."
      ],
      [
        "Kateri seznam ustreza ID-ju 7632511460?",
        "CNFansSP ga navaja kot Jersey-60. ID artikla Weidian je 7632511460, stran s podrobnostmi CNFansSP pa 6667.html."
      ],
      [
        "Kaj je preglednica VigorBuy?",
        "To je katalog seznamov prodajalcev, ki jih lahko brskate, preden odprete isti oglas z VigorBuy."
      ],
      [
        "Kam vodijo povezave kategorij?",
        "Vsaka odpre ustrezno kategorijo CNFansSP, na primer Čevlji ali Jersey."
      ],
      [
        "Kje se registriram za VigorBuy?",
        "Uporabite povezavo Registracija v glavi, da odprete pot registracije VigorBuy."
      ],
      [
        "Kako odprem element Weidian?",
        "Kopirajte izvirni URL vnosa Weidian in ga prilepite v VigorBuy. Potrdite, da se ID artikla ujema."
      ],
      [
        "Ali lahko uporabim povezavo Taobao?",
        "Prilepite celoten URL artikla Taobao v VigorBuy in preverite, kaj platforma uvozi, preden izberete možnost."
      ],
      [
        "Kaj naj preverim na seznamu 1688?",
        "Preverite zahtevano količino in ali prikazana cena ustreza velikosti vašega naročila."
      ],
      [
        "Zakaj izdelka morda ne uspe uvoziti?",
        "Odprite izvirno stran prodajalca, da preverite, ali je še vedno v živo. Če tam deluje, kopirajte celoten URL in poskusite znova na VigorBuy."
      ],
      [
        "Je kataloška cena končni znesek?",
        "Preverite izbrano varianto na VigorBuy in preglejte skupno vrednost naročila. Mednarodno pošiljanje je ločen del stroškov."
      ],
      [
        "Kako izberem velikost?",
        "Primerjajte tabelo prodajalcev z oblačilom, ki ga imate, z uporabo istih merskih točk in enot."
      ],
      [
        "Kako preverim barvo in slog?",
        "Skupaj preverite ime in sličico možnosti prodajalca. Shranite izbrano varianto, da jo lahko primerjate s fotografijami skladišča."
      ],
      [
        "Kaj so fotografije QC skladišča?",
        "So slike artikla, prejetega v zastopniško skladišče. Pred odpremo jih primerjajte s svojim naročilom."
      ],
      [
        "Kaj pa, če na fotografiji QC manjka pomembna podrobnost?",
        "Preverite, ali lahko zahtevate še eno fotografijo. Opišite območje ali meritev, ki jo morate videti."
      ],
      [
        "Kaj pa, če fotografija QC prikazuje napačen predmet?",
        "Shranite fotografijo in prvotni izbor naročila, nato pa se obrnite na podporo, medtem ko je artikel še v skladišču."
      ],
      [
        "Kaj je vključeno v oceno pošiljanja?",
        "Uporabite svoj cilj ter ocenjeno težo in mere pakiranega. Ko je paket zapakiran, preverite ponudbo prevoznika."
      ],
      [
        "Kaj je volumetrična teža?",
        "To je ocena na podlagi dimenzij paketa. Ladijski prevoznik ga lahko uporabi za izračun stroškov."
      ],
      [
        "Ali naj konsolidiram skladiščne postavke?",
        "Primerjajte ločene in kombinirane paketne ponudbe. Preverite omejitve vsake poti, preden združite kosovne ali omejene predmete."
      ],
      [
        "Kje preverim sledenje paketom?",
        "Odprite evidenco paketov v svojem računu VigorBuy. Ko se prikaže številka za sledenje, jo preverite pri imenovanem operaterju."
      ],
      [
        "Ali lahko zahtevam vračilo?",
        "Preverite trenutne možnosti vračila naročila in pogoje prodajalca. Preden odobrite pošiljko, povprašajte podporo o roku in stroških."
      ],
      [
        "Kako preverim, ali velja kupon?",
        "V svojem računu VigorBuy preverite potek veljavnosti kupona, minimalno porabo in upravičene stroške, nato pa pred plačilom preverite, ali je prikazan v skupnem znesku."
      ]
    ],
    "guides": [
      [
        "Kako uporabljati preglednico VigorBuy",
        "Začnite z imenom izdelka ali prvotnim ID-jem artikla prodajalca. Za Jersey-60 je identifikator Weidian 7632511460. Iskanje v katalogu po imenu je uporabna nadomestna možnost, ko iskanje ID-ja ne vrne rezultata.",
        "Odprite podrobnosti CNFansSP, da pregledate seznam in sledite prvotni povezavi prodajalca. ID izdelka hranite poleg URL-ja prodajalca. Številka v podrobnem naslovu CNFansSP identificira stran kataloga in se lahko razlikuje od ID-ja prodajalca.",
        "Pred naročilom primerjajte različico in trenutno prodajno ceno v VigorBuy. Shranite prvotni seznam in izbrano možnost, da boste lahko pozneje preverili oboje s fotografijami skladišča."
      ],
      [
        "Kako odpreti povezavo Weidian v VigorBuy",
        "Odprite stran prodajalca in kopirajte celoten URL izdelka Weidian. Poiščite parameter itemID. Če ste kopirali kratko povezavo za skupno rabo, jo najprej odprite in preverite, kam vodi.",
        "Prilepite izvirni URL v VigorBuy. Javni primer njegove proizvodne poti Weidian je /product/2/7632511460. Primerjajte nastali seznam z Jersey-60 v CNFansSP in preverite izbrano možnost.",
        "Če se seznam ne naloži, ločeno preizkusite povezavo prodajalca. Viden seznam prodajalcev z neuspelim uvozom je koristen primer, ki ga skupaj s celotnim URL-jem prijavite podpori."
      ],
      [
        "Kako preveriti seznam Taobao pred naročilom",
        "Odprite originalni seznam Taobao in poiščite neposredno povezavo do predmeta. Na straneh izložbe in oglaševalskih akcij je lahko prikazanih več izdelkov, zato se pred kopiranjem pomaknite do točno določenega artikla.",
        "Prilepite povezavo v VigorBuy. Primerjajte sličice in oznake možnosti s stranjo prodajalca, zlasti za sezname, ki prodajajo celoten izdelek in posamezne dele.",
        "Pred oddajo naročila preverite trenutno ceno, količino in domače pristojbine. Shranite izbrano opcijo in tabelo velikosti prodajalca, da ju boste lahko uporabili pri pregledu skladišča."
      ],
      [
        "Kako primerjati cene in količine na 1688",
        "Začnite s specifičnim URL-jem ponudbe in določite najmanjšo količino naročila. Preberite drobni tisk pod vsako cenovno stopnjo, da vidite, koliko enot zahteva.",
        "Odprite ponudbo v VigorBuy in izberite želeno varianto. Preverite, ali se oglas prodaja po kosih, v kompletu ali v paketu. Pomnožite ceno na enoto s številom enot in jo primerjajte s ponudbo.",
        "Oglejte si pogoje domačega tovora in vračila prodajalca za zahtevano količino. Če se ponudba zastopnika razlikuje od stopnje, ki ste jo pričakovali, pred naročilom vprašajte, katera raven in število enot sta bila uporabljena."
      ],
      [
        "Kako pregledati fotografije VigorBuy QC",
        "Odprite evidenco skladišča za vaše naročilo in potrdite, da fotografije pripadajo varianti, ki ste jo izbrali. Preverite splošno barvo, oznako in štetje glede na prvotni seznam.",
        "Povečajte šive, pritrdilne elemente in natisnjena področja. Pri naročilih, ki so občutljiva na velikost, primerjajte vidno meritev s tabelo prodajalca in se prepričajte, da se trak začne na pravi točki.",
        "Če manjka pomemben kot ali meritev, preverite možnosti za zahtevanje druge fotografije. Podpori navedite natančno naročilo in pojasnite, kaj je treba preveriti, preden odobrite pošiljanje."
      ],
      [
        "Kako oceniti poštnino VigorBuy",
        "Zberite cilj, pričakovano težo in mere pakiranega. Če je na voljo samo teža artikla, hranite ločeno oceno za embalažo in ponudbo označite kot začasno.",
        "Primerjaj prikazane poti za iste vnose. Preverite, katere linije uporabljajo volumetrično težo in preglejte omejitve paketov ter morebitne dodatne stroške, ki jih navede cenilec.",
        "Ponovno zaženite oceno s končnimi meritvami skladišča. Zabeležite ime poti in ceno skupaj, da bo razlika v končni ponudbi razvidna iz teže, dimenzij ali izbire poti."
      ],
      [
        "Kako brati sledenje paketov VigorBuy",
        "Poiščite evidenco paketa in zabeležite prevoznika, sledilno številko in zadnjo posodobitev. Obdelava naročila, prihod v skladišče in mednarodna odprema so ločene faze.",
        "Ko operater prepozna številko, preberite najnovejši pregled in njegov časovni žig. Ko je prevoznik zadnje milje naveden, preverite, ali zagotavlja novejšo posodobitev lokalne dostave.",
        "Če se sledenje ustavi prek ocene, prikazane za vašo pot, se obrnite na podporo z ID-jem paketa, prevoznikom, številko za sledenje in zadnjim skeniranjem. Te podrobnosti hranite skupaj v enem sporočilu."
      ],
      [
        "Kako sprožiti težavo s skladiščem pri VigorBuy",
        "Preverite naročila in evidenco skladišča takoj, ko se prikažejo pregledne fotografije. Če je različica napačna ali poškodovana, shranite ustrezno sliko in prvotni izbor prodajalca.",
        "Odprite možnost podpore za naročilo, preden odobrite mednarodno pošiljanje. Opišite posebno razliko in vprašajte, katere možnosti vračila, zamenjave ali pregleda veljajo.",
        "Pisno potrdite rok, domače stroške vračila in vse druge stroške. Razpoložljivo pravno sredstvo je lahko odvisno od prodajalca, predmeta in trenutnega statusa naročila."
      ],
      [
        "Kako izračunati skupne stroške naročila VigorBuy",
        "Zapišite trenutno ceno različice in znesek domače dostave na strani za naročilo. Sledite valuti in menjalnemu tečaju, da lahko dosledno primerjate ponudbe.",
        "Dodajte ponudbo mednarodnega pošiljanja in morebitne izbrane storitve, kot so pakiranje ali dodatne fotografije. Preverite povzetek plačila za stroške, ki dejansko veljajo za vaš paket.",
        "Ločeno navedite možne namembne pristojbine, kjer je to ustrezno. Ko primerjate dve naročili, ohranite isto valuto in vključite iste kategorije stroškov za obe."
      ],
      [
        "Kako oddati svoje prvo naročilo VigorBuy",
        "Registrirajte se na VigorBuy, nato odprite prvotni URL prodajalca za izdelek, ki ste ga izbrali. Pred plačilom preverite naslov, sličice možnosti, tabelo velikosti in količino.",
        "Ko naročilo prispe v skladišče, primerjajte fotografije artiklov z vašim zapisom izbrane variante. Odpravite morebitna neujemanja, preden izberete predmete za paket.",
        "Preglejte mere pakiranih paketov in ponudbo prevoznika. Po oddaji shranite sklic na paket in ga uporabite za sledenje do dostave."
      ]
    ]
  },
  "ja": {
    "faq": [
      [
        "製品を見つけるにはどうすればよいですか?",
        "製品名または元のアイテム ID を入力し、一致する CNFansSP の結果を開きます。注文する前に販売者のリンクを比較してください。"
      ],
      [
        "これらの商品と写真はどこから来たのですか?",
        "このカタログは、製品リストと写真の URL を CNFansSP から直接読み取ります。詳細の表示に従ってソース レコードを表示します。"
      ],
      [
        "ID 7632511460 に一致するリストはどれですか?",
        "CNFansSP では Jersey-60 としてリストされています。 Weidian アイテム ID は 7632511460 で、CNFansSP 詳細ページは 6667.html です。"
      ],
      [
        "VigorBuy スプレッドシートとは何ですか?",
        "これは、VigorBuy で同じ出品を開く前に閲覧できる販売者出品のカタログです。"
      ],
      [
        "カテゴリのリンクはどこにつながりますか?",
        "それぞれ、靴やジャージなど、一致する CNFansSP カテゴリが開きます。"
      ],
      [
        "VigorBuy にはどこで登録できますか?",
        "ヘッダーの [登録] リンクを使用して、VigorBuy 登録ルートを開きます。"
      ],
      [
        "Weidian アイテムを開くにはどうすればよいですか?",
        "元の Weidian リスト URL をコピーし、VigorBuy に貼り付けます。アイテムIDが一致していることを確認してください。"
      ],
      [
        "タオバオのリンクを使用できますか?",
        "タオバオ商品の完全な URL を VigorBuy に貼り付け、オプションを選択する前にプラットフォームが何をインポートするかを確認してください。"
      ],
      [
        "1688 のリストでは何を確認すればよいですか?",
        "数量要件と、表示されている価格が注文サイズに適用されるかどうかを確認してください。"
      ],
      [
        "製品のインポートが失敗するのはなぜですか?",
        "元の販売者ページを開いて、まだ公開されているかどうかを確認してください。そこで機能する場合は、完全な URL をコピーして、VigorBuy で再試行してください。"
      ],
      [
        "カタログ価格が最終金額ですか？",
        "VigorBuy で選択したバリエーションを確認し、注文合計を確認します。国際配送料は別途費用がかかります。"
      ],
      [
        "サイズはどうやって選べばいいですか？",
        "同じ測定ポイントと単位を使用して、販売者チャートと所有している衣類を比較してください。"
      ],
      [
        "色とスタイルを確認するにはどうすればよいですか?",
        "販売者のオプション名とサムネイルを合わせてご確認ください。選択したバリエーションを保存して、倉庫の写真と比較できるようにします。"
      ],
      [
        "倉庫 QC 写真とは何ですか?",
        "代理店倉庫に入荷した商品の画像です。発送前に注文内容と比較してください。"
      ],
      [
        "QC 写真に重要な詳細が欠けている場合はどうなりますか?",
        "別の写真をリクエストできるかどうかを確認してください。確認する必要がある領域または測定値について説明します。"
      ],
      [
        "QC 写真に間違った商品が写っていたらどうなりますか?",
        "写真と元の注文選択を保存し、商品がまだ倉庫にある間にサポートにお問い合わせください。"
      ],
      [
        "配送料の見積もりには何が含まれますか?",
        "目的地と推定梱包重量と寸法を使用してください。荷物が梱包されたら、配送業者の見積もりを確認してください。"
      ],
      [
        "体積重量とは何ですか?",
        "パッケージ寸法に基づく概算です。配送会社はこれを使用して料金を計算する場合があります。"
      ],
      [
        "倉庫アイテムを統合する必要がありますか?",
        "個別の小包見積もりと組み合わせた小包見積もりを比較します。かさばるアイテムや制限されているアイテムを組み合わせる前に、各ルートの制限を確認してください。"
      ],
      [
        "荷物追跡はどこで確認できますか?",
        "VigorBuy アカウントで小包レコードを開きます。追跡番号が表示されたら、指定された配送業者に確認してください。"
      ],
      [
        "返品をリクエストできますか?",
        "注文の現在の返品オプションと販売者の条件を確認してください。発送を承認する前に、期限と料金についてサポートにお問い合わせください。"
      ],
      [
        "クーポンが適用されているかどうかを確認するにはどうすればよいですか?",
        "VigorBuy アカウントでクーポンの有効期限、最低利用額、対象となる料金を確認し、支払う前に合計金額に表示されていることを確認してください。"
      ]
    ],
    "guides": [
      [
        "VigorBuy スプレッドシートの使用方法",
        "製品名または元の販売者の商品 ID から始めます。 Jersey-60 の場合、Weidian 識別子は 7632511460 です。名前によるカタログの検索は、ID 検索で結果が返されない場合に便利なフォールバックです。",
        "CNFansSP の詳細を開いてリストを調べ、元の販売者のリンクをクリックします。製品 ID を販売者の URL と一緒に保管してください。 CNFansSP 詳細アドレスの番号はカタログ ページを識別し、販売者 ID とは異なる場合があります。",
        "注文する前に、VigorBuy でバリエーションと現在の販売者の価格を比較してください。元のリストと選択したオプションを保存して、後で倉庫の写真と照らし合わせて両方を確認できるようにします。"
      ],
      [
        "VigorBuy で Weidian リンクを開く方法",
        "販売者ページを開き、Weidian 製品の完全な URL をコピーします。 itemID パラメータを探します。短い共有リンクをコピーした場合は、まずそれを開いて、リンクがどこにつながっているかを確認してください。",
        "元の URL を VigorBuy に貼り付けます。 Weidian 製品ルートの公開例は /product/2/7632511460 です。結果のリストを CNFansSP の Jersey-60 と比較し、選択したオプションを確認します。",
        "リストの読み込みに失敗した場合は、販売者のリンクを個別にテストしてください。インポートに失敗した販売者リストが表示されている場合は、完全な URL とともにサポートに報告すると便利です。"
      ],
      [
        "注文前にタオバオの出品を確認する方法",
        "タオバオの元のリストを開いて、直接商品リンクを見つけてください。ストアフロント ページとキャンペーン ページには複数の商品が表示される場合があるため、コピーする前に正確な商品に移動してください。",
        "リンクを VigorBuy に貼り付けます。特に商品全体と個々のパーツの両方を販売する出品の場合、サムネイルとオプションのラベルを販売者ページと比較します。",
        "ご注文前に現在の価格、数量、国内手数料をご確認ください。選択したオプションと販売者のサイズ表を保存して、倉庫レビュー時に参照できるようにします。"
      ],
      [
        "1688 の価格と数量を比較する方法",
        "特定のオファー URL から始めて、最小注文数量を特定します。各価格帯の下にある細字部分を読んで、必要なユニット数を確認してください。",
        "VigorBuy でオファーを開き、目的のバリアントを選択します。出品がピース、セット、またはパックで販売されているかどうかを確認してください。単価に台数を掛けて見積書と比較します。",
        "要求された数量に対する国内の輸送条件と販売者の返品条件を確認してください。エージェントの見積もりが予想した階層と異なる場合は、注文する前にどの階層とユニット数が使用されたかを尋ねてください。"
      ],
      [
        "VigorBuy QC 写真を検査する方法",
        "注文の倉庫記録を開き、写真が選択したバリエーションに属していることを確認します。全体の色、ラベル、カウントを元のリストと照らし合わせて確認してください。",
        "縫い目、ファスナー、プリント領域を拡大します。サイズに敏感な注文の場合は、目に見える寸法と販売者チャートを比較し、テープが正しい位置から始まっていることを確認してください。",
        "重要な角度や測定値が不足している場合は、別の写真をリクエストするオプションを確認してください。サポートに正確な注文を与え、発送を承認する前に確認する必要があることを説明します。"
      ],
      [
        "VigorBuy の送料の見積もり方法",
        "目的地、予想される梱包重量と寸法を収集します。商品の重量のみが利用可能な場合は、梱包に関する別途の見積もりを保持し、その見積もりを暫定的なものとしてマークします。",
        "同じ入力に対して表示されたルートを比較します。どの路線が容積重量を使用しているかを確認し、小包制限と見積もりによって示された追加料金を確認してください。",
        "倉庫の最終測定値を使用して推定を再度実行します。ルート名と価格を一緒に記録すると、最終的な見積もりの​​差が重量、寸法、またはルートの選択によるものであるかどうかを追跡できます。"
      ],
      [
        "VigorBuy の小包追跡の読み方",
        "小包記録を見つけて、配送業者、追跡番号、最終更新をメモします。注文処理、倉庫到着、国際発送は別の段階です。",
        "通信事業者が番号を認識したら、最新のスキャンとそのタイムスタンプを読み取ります。ラストマイル運送業者がリストに記載されている場合は、その運送業者が最新の地域配送最新情報を提供しているかどうかを確認してください。",
        "ルートに表示されている推定値を超えて追跡が停止した場合は、小包 ID、配送業者、追跡番号、最後のスキャンを添えてサポートに連絡してください。これらの詳細を 1 つのメッセージにまとめてください。"
      ],
      [
        "VigorBuy で倉庫の問題を提起する方法",
        "検査写真が表示されたらすぐに注文と倉庫の記録を確認してください。バリエーションが間違っているか破損している場合は、関連する画像と元の販売者の選択内容を保存してください。",
        "国際発送を承認する前に、注文のサポート オプションを開いてください。具体的な違いを説明し、どの返品、交換、または検査オプションが適用されるかを尋ねます。",
        "期限、国内返品費用、その他の料金を書面で確認してください。利用可能な救済策は、販売者、商品、現在の注文状況によって異なります。"
      ],
      [
        "VigorBuy 注文の合計コストを計算する方法",
        "注文ページから現在のバリアント価格と国内送料を記入してください。通貨と為替レートを追跡することで、一貫して見積もりを比較できます。",
        "国際配送の見積もりと、梱包や追加の写真などの選択したサービスを追加します。荷物に実際に適用される料金については、チェックアウト概要を確認してください。",
        "該当する場合、考えられる目的地料金を個別にリストします。 2 つの注文を比較する場合は、同じ通貨を維持し、両方に同じコスト カテゴリを含めます。"
      ],
      [
        "VigorBuy の最初の注文方法",
        "VigorBuy に登録し、選択した商品の元の販売者の URL を開きます。支払う前に、タイトル、オプションのサムネイル、サイズ表、数量を確認してください。",
        "注文が倉庫に到着したら、商品の写真と選択したバリエーションの記録を比較してください。小包のアイテムを選択する前に、不一致を解決してください。",
        "梱包された荷物の寸法と配送業者の見積もりを確認します。送信後に小包参照を保存し、配達までの追跡に使用します。"
      ]
    ]
  }
};


const en={ui:['Register','VigorBuy Catalog','Browse products from CNFansSP.','Search products','Search','Product catalog','View details','Buy on VigorBuy','The catalog is temporarily unavailable.','Open CNFansSP','Home','Categories','FAQ','Guides','Latest FAQ','Latest guides','Sources','Language','All','Shoes','Sweatshirts','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Short Sets','Electronics','Other Stuff','Jersey'],faq:faq.map(x=>x.slice(1)),guides:guides.map(x=>[x[1],...x.slice(3)])};
const zh={ui:'注册|VigorBuy 商品目录|浏览 CNFansSP 的商品。|搜索商品|搜索|商品目录|查看详情|前往 VigorBuy 购买|暂时无法读取商品目录。|打开 CNFansSP|首页|分类|常见问题|购买指南|最新常见问题|最新指南|参考来源|语言|全部|鞋类|卫衣|T 恤|夹克|裤装／短裤|帽饰|配饰|短装套装|电子产品|其他|球衣'.split('|'),
faq:[
['怎么找商品？','输入商品名或卖家商品编号，打开对应的 CNFansSP 搜索结果，下单前核对原始卖家链接。'],
['商品和图片来自哪里？','本目录直接读取 CNFansSP 的商品记录和图片地址，点击查看详情即可打开原记录。'],
['编号 7632511460 对应什么商品？','主站记录为 Jersey-60，微店商品号是 7632511460，主站详情页是 6667.html。'],
['什么是 VigorBuy 商品表？','它是一个卖家商品目录。找到商品后，可以在 VigorBuy 打开同一条卖家商品链接。'],
['分类会跳转到哪里？','每个分类都打开 CNFansSP 的对应类别，例如鞋类或球衣。'],
['在哪里注册 VigorBuy？','点击顶部注册按钮，即可打开 VigorBuy 注册入口。'],
['如何打开微店商品？','把完整微店商品链接粘贴到 VigorBuy，确认导入结果的商品编号一致。'],
['淘宝链接可以用吗？','将完整淘宝商品链接粘贴到 VigorBuy，选规格前核对导入结果。'],
['看 1688 商品要注意什么？','先核对起订量和计价单位，再确认标价适用的采购数量。'],
['商品链接为什么导入失败？','先打开卖家原页检查链接是否有效。原页可访问时，把完整链接复制到 VigorBuy 再试。'],
['目录价格就是实付金额吗？','到 VigorBuy 核对所选规格和订单金额，国际运费另外计算。'],
['如何选尺码？','用相同测量位置和单位，对照卖家尺码表与你手边合身的衣物。'],
['如何核对颜色和款式？','一起核对规格名称和缩略图，保存选中的选项，入库后可对照照片。'],
['什么是仓库 QC 照片？','这是代购仓库收到商品后拍摄的检查照片。发出国际包裹之前可对照订单。'],
['QC 照片没拍到关键部位怎么办？','查看是否可申请补拍，并明确需要看哪个位置或测量哪一段。'],
['QC 照片显示发错货怎么办？','保存照片和原订单规格，在商品还在仓库时联系客服。'],
['估算运费需要什么？','准备目的地、估计打包重量和尺寸。实际费用以打包完成后的线路报价为准。'],
['什么是体积重？','它是按包裹外部尺寸计算的重量参数，有些线路会用它计算运费。'],
['要把仓库里的商品合箱吗？','比较分寄与合箱报价。大件或限运商品先核对线路限制。'],
['包裹物流在哪里查？','打开 VigorBuy 账户内的包裹记录，取得运单号后可到对应承运商查询。'],
['可以申请退货吗？','查看订单当前可用的售后选项和卖家条件，发货前向客服确认时限和费用。'],
['怎么知道优惠券可用？','检查账户里显示的有效期、门槛和适用费用，并在支付前核对结算金额是否已抵扣。']
],
guides:[
['如何使用 VigorBuy 商品目录','先用商品名或卖家编号找货。以 Jersey-60 为例，微店编号为 7632511460。编号搜索没有结果时，可以改用商品名。','打开 CNFansSP 商品详情，找到卖家原始链接。保存编号和卖家链接。CNFansSP 的详情页编号和卖家商品编号可能不同。','在 VigorBuy 核对规格及当前卖家报价后再下单。保留原链接和确认的规格，便于入仓后对照 QC 照片。'],
['如何在 VigorBuy 打开微店链接','打开卖家原始页面，复制包含 itemID 的完整商品链接。如果拿到的是分享短链接，先打开确认跳转目标。','将链接粘贴到 VigorBuy。微店商品路径示例为 /product/2/7632511460。用 CNFansSP 的 Jersey-60 记录对照导入结果。','如果导入失败，单独打开卖家链接。原页正常而导入失败时，可以把完整地址发给平台客服排查。'],
['淘宝链接导入 VigorBuy 后如何核对','在淘宝找到具体商品页面再复制链接。店铺首页和活动聚合页可能包含多个商品。','将商品链接粘贴到 VigorBuy，对照卖家页面的缩略图和选项名称。注意同一链接可能同时出售整件商品和配件。','付款前核对当前报价、数量和国内费用。保存已选规格和尺码表，入仓后还可以再次核对。'],
['如何核对 1688 报价和起订量','打开对应报价页，确认起订量，并核对每档价格适用的数量。','将报价链接导入 VigorBuy，检查计价单位是件、套还是包。按实际数量计算金额并与订单报价对照。','查看该数量对应的国内运费和售后条件。报价不一致时，付款前向客服确认适用档位和计价单位。'],
['如何检查 VigorBuy 的 QC 照片','打开订单的仓库记录，核对照片里的颜色、标签和数量是否与买下的规格一致。','放大查看接缝、配件和印花。需要核实尺寸时，对照尺码表，并确认照片中卷尺的起止位置。','关键部位没拍清楚时，先查看补拍选项。提交订单号和具体测量位置，确认后再安排发货。'],
['如何估算 VigorBuy 国际运费','准备目的地、预计打包重量和尺寸。只有商品重量时，另计包装，并把报价视为暂估。','用同一组参数比较线路，查看是否按体积重计费，以及线路限制和附加费。','拿到最终包裹尺寸后重新估算。记下线路和价格，方便对照实际账单中的重量、尺寸和线路变化。'],
['如何查看 VigorBuy 包裹物流','从包裹记录找到承运商、运单号和最近更新时间。采购、入库和国际发运属于不同阶段。','承运商识别单号后，查看最新扫描时间。如果有末端配送商，也可以查当地派送进度。','如果物流长时间未更新且超过该线路显示的预计范围，联系客服时附上包裹编号、承运商、运单号及最后一次扫描。'],
['VigorBuy 入库发现问题怎么处理','收到 QC 照片后就检查订单和仓库记录。发现错发或破损，保留相关照片和原始规格截图。','批准国际发货前从订单发起咨询，说明具体差异，确认是否可以补拍、换货或退货。','书面核对期限、国内退货运费及其他收费。处理方式取决于卖家、商品和当前订单状态。'],
['如何计算 VigorBuy 订单总成本','记录所选规格的售价与国内运费，并标清币种和汇率。','加上国际运费报价以及选用的打包或补拍服务。检查结算页面实际列出的收费项目。','可能涉及的目的地费用单独记录。比较多个订单时，统一币种和费用口径。'],
['第一次如何在 VigorBuy 下单','注册后打开选中的卖家原始链接。支付之前核对商品名、规格缩略图、尺码表和数量。','商品到仓后，对照下单记录查看 QC 照片。发现不符时，先处理再提交包裹。','确认打包后尺寸和承运商报价。提交包裹后保存包裹编号，便于查询运输进度。']
]};

const interfaceText={
de:'Registrieren|VigorBuy-Katalog|Produkte von CNFansSP ansehen.|Produkte suchen|Suchen|Produktkatalog|Details ansehen|Bei VigorBuy kaufen|Katalog vorübergehend nicht verfügbar.|CNFansSP öffnen|Startseite|Kategorien|Häufige Fragen|Ratgeber|Neueste Fragen|Neueste Ratgeber|Quellen|Sprache|Alle|Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen/Shorts|Kopfbedeckungen|Zubehör|Kurze Sets|Elektronik|Sonstiges|Trikots',
es:'Registrarse|Catálogo VigorBuy|Explora los productos de CNFansSP.|Buscar productos|Buscar|Catálogo de productos|Ver detalles|Comprar en VigorBuy|Catálogo temporalmente no disponible.|Abrir CNFansSP|Inicio|Categorías|Preguntas frecuentes|Guías|Últimas preguntas|Últimas guías|Fuentes|Idioma|Todo|Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras|Accesorios|Conjuntos cortos|Electrónica|Otros|Camisetas deportivas',
fr:'S’inscrire|Catalogue VigorBuy|Découvrez les produits de CNFansSP.|Rechercher des produits|Rechercher|Catalogue de produits|Voir les détails|Acheter sur VigorBuy|Catalogue temporairement indisponible.|Ouvrir CNFansSP|Accueil|Catégories|Questions fréquentes|Guides|Dernières questions|Derniers guides|Sources|Langue|Tout|Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Coiffures|Accessoires|Ensembles courts|Électronique|Autres|Maillots',
it:'Registrati|Catalogo VigorBuy|Esplora i prodotti di CNFansSP.|Cerca prodotti|Cerca|Catalogo prodotti|Vedi dettagli|Acquista su VigorBuy|Catalogo temporaneamente non disponibile.|Apri CNFansSP|Home|Categorie|Domande frequenti|Guide|Ultime domande|Ultime guide|Fonti|Lingua|Tutti|Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Completi corti|Elettronica|Altro|Maglie sportive',
pt:'Cadastrar-se|Catálogo VigorBuy|Veja os produtos da CNFansSP.|Pesquisar produtos|Pesquisar|Catálogo de produtos|Ver detalhes|Comprar na VigorBuy|Catálogo temporariamente indisponível.|Abrir CNFansSP|Início|Categorias|Perguntas frequentes|Guias|Perguntas recentes|Guias recentes|Fontes|Idioma|Todos|Calçados|Moletons|Camisetas|Casacos|Calças e shorts|Chapéus|Acessórios|Conjuntos curtos|Eletrônicos|Outros|Camisas esportivas',
pl:'Zarejestruj się|Katalog VigorBuy|Przeglądaj produkty z CNFansSP.|Szukaj produktów|Szukaj|Katalog produktów|Zobacz szczegóły|Kup w VigorBuy|Katalog chwilowo niedostępny.|Otwórz CNFansSP|Strona główna|Kategorie|Częste pytania|Poradniki|Najnowsze pytania|Najnowsze poradniki|Źródła|Język|Wszystko|Buty|Bluzy|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Krótkie komplety|Elektronika|Inne|Koszulki sportowe',
ja:'登録|VigorBuy 商品カタログ|CNFansSP の商品をご覧ください。|商品を検索|検索|商品カタログ|詳細を見る|VigorBuyで購入|現在カタログを取得できません。|CNFansSPを開く|ホーム|カテゴリー|よくある質問|ガイド|最新の質問|最新ガイド|参考資料|言語|すべて|靴|スウェット|Tシャツ|ジャケット|パンツ・短パン|帽子|アクセサリー|ショートセット|電子機器|その他|ユニフォーム',
ko:'가입|VigorBuy 상품 목록|CNFansSP 상품을 둘러보세요.|상품 검색|검색|상품 목록|상세 보기|VigorBuy에서 구매|상품 목록을 불러올 수 없습니다.|CNFansSP 열기|홈|카테고리|자주 묻는 질문|가이드|최신 질문|최신 가이드|출처|언어|전체|신발|맨투맨|티셔츠|재킷|바지 및 반바지|모자|액세서리|반바지 세트|전자제품|기타|유니폼',
nl:'Registreren|VigorBuy-catalogus|Bekijk producten van CNFansSP.|Producten zoeken|Zoeken|Productcatalogus|Details bekijken|Kopen bij VigorBuy|Catalogus tijdelijk onbeschikbaar.|CNFansSP openen|Start|Categorieën|Veelgestelde vragen|Gidsen|Nieuwste vragen|Nieuwste gidsen|Bronnen|Taal|Alles|Schoenen|Sweatshirts|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Korte sets|Elektronica|Overig|Sportshirts',
sv:'Registrera|VigorBuy-katalog|Bläddra bland produkter från CNFansSP.|Sök produkter|Sök|Produktkatalog|Visa detaljer|Köp på VigorBuy|Katalogen är tillfälligt otillgänglig.|Öppna CNFansSP|Hem|Kategorier|Vanliga frågor|Guider|Senaste frågor|Senaste guider|Källor|Språk|Alla|Skor|Sweatshirts|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Tillbehör|Korta set|Elektronik|Övrigt|Matchtröjor',
da:'Registrer|VigorBuy-katalog|Se produkter fra CNFansSP.|Søg efter produkter|Søg|Produktkatalog|Se detaljer|Køb hos VigorBuy|Kataloget er midlertidigt utilgængeligt.|Åbn CNFansSP|Forside|Kategorier|Ofte stillede spørgsmål|Guides|Seneste spørgsmål|Seneste guides|Kilder|Sprog|Alle|Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Korte sæt|Elektronik|Andet|Sportstrøjer',
fi:'Rekisteröidy|VigorBuy-luettelo|Selaa CNFansSP:n tuotteita.|Hae tuotteita|Hae|Tuoteluettelo|Näytä tiedot|Osta VigorBuyssa|Luettelo ei ole tilapäisesti saatavilla.|Avaa CNFansSP|Etusivu|Luokat|Usein kysytyt kysymykset|Oppaat|Uusimmat kysymykset|Uusimmat oppaat|Lähteet|Kieli|Kaikki|Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Lyhyet asut|Elektroniikka|Muut|Pelipaidat',
ro:'Înregistrare|Catalog VigorBuy|Răsfoiește produsele CNFansSP.|Caută produse|Caută|Catalog de produse|Vezi detalii|Cumpără pe VigorBuy|Catalogul este temporar indisponibil.|Deschide CNFansSP|Acasă|Categorii|Întrebări frecvente|Ghiduri|Întrebări recente|Ghiduri recente|Surse|Limbă|Toate|Pantofi|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Articole pentru cap|Accesorii|Seturi scurte|Electronice|Altele|Tricouri sportive',
cs:'Registrace|Katalog VigorBuy|Prohlédněte si produkty CNFansSP.|Hledat produkty|Hledat|Katalog produktů|Zobrazit detail|Koupit na VigorBuy|Katalog je dočasně nedostupný.|Otevřít CNFansSP|Domů|Kategorie|Časté dotazy|Průvodci|Nejnovější dotazy|Nejnovější průvodci|Zdroje|Jazyk|Vše|Boty|Mikiny|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Krátké soupravy|Elektronika|Ostatní|Dresy',
sk:'Registrácia|Katalóg VigorBuy|Prezrite si produkty CNFansSP.|Hľadať produkty|Hľadať|Katalóg produktov|Zobraziť detail|Kúpiť na VigorBuy|Katalóg je dočasne nedostupný.|Otvoriť CNFansSP|Domov|Kategórie|Časté otázky|Príručky|Najnovšie otázky|Najnovšie príručky|Zdroje|Jazyk|Všetky|Topánky|Mikiny|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Krátke súpravy|Elektronika|Ostatné|Dresy',
hu:'Regisztráció|VigorBuy katalógus|Böngéssz a CNFansSP termékei között.|Termékek keresése|Keresés|Termékkatalógus|Részletek|Vásárlás a VigorBuyon|A katalógus átmenetileg nem elérhető.|CNFansSP megnyitása|Kezdőlap|Kategóriák|Gyakori kérdések|Útmutatók|Legújabb kérdések|Legújabb útmutatók|Források|Nyelv|Mind|Cipők|Pulóverek|Pólók|Kabátok|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Rövid szettek|Elektronika|Egyéb|Mezek',
el:'Εγγραφή|Κατάλογος VigorBuy|Δείτε προϊόντα από το CNFansSP.|Αναζήτηση προϊόντων|Αναζήτηση|Κατάλογος προϊόντων|Προβολή λεπτομερειών|Αγορά στο VigorBuy|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος.|Άνοιγμα CNFansSP|Αρχική|Κατηγορίες|Συχνές ερωτήσεις|Οδηγοί|Νεότερες ερωτήσεις|Νεότεροι οδηγοί|Πηγές|Γλώσσα|Όλα|Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Κοντά σετ|Ηλεκτρονικά|Λοιπά|Αθλητικές φανέλες',
bg:'Регистрация|Каталог VigorBuy|Разгледайте продуктите от CNFansSP.|Търсене на продукти|Търсене|Каталог на продукти|Вижте подробности|Купете във VigorBuy|Каталогът временно не е достъпен.|Отворете CNFansSP|Начало|Категории|Често задавани въпроси|Ръководства|Последни въпроси|Последни ръководства|Източници|Език|Всички|Обувки|Суитшърти|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Къси комплекти|Електроника|Други|Спортни фланелки',
hr:'Registracija|Katalog VigorBuy|Pregledajte proizvode s CNFansSP-a.|Pretraži proizvode|Pretraži|Katalog proizvoda|Vidi detalje|Kupi na VigorBuyu|Katalog je privremeno nedostupan.|Otvori CNFansSP|Početna|Kategorije|Česta pitanja|Vodiči|Najnovija pitanja|Najnoviji vodiči|Izvori|Jezik|Sve|Obuća|Majice dugih rukava|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Kratki kompleti|Elektronika|Ostalo|Dresovi',
sl:'Registracija|Katalog VigorBuy|Oglejte si izdelke s CNFansSP.|Išči izdelke|Išči|Katalog izdelkov|Poglej podrobnosti|Kupi na VigorBuy|Katalog začasno ni na voljo.|Odpri CNFansSP|Domov|Kategorije|Pogosta vprašanja|Vodniki|Najnovejša vprašanja|Najnovejši vodniki|Viri|Jezik|Vse|Obutev|Puloverji|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Kratki kompleti|Elektronika|Drugo|Dresi',
lt:'Registruotis|VigorBuy katalogas|Peržiūrėkite CNFansSP prekes.|Ieškoti prekių|Ieškoti|Prekių katalogas|Žiūrėti informaciją|Pirkti per VigorBuy|Katalogas laikinai nepasiekiamas.|Atidaryti CNFansSP|Pradžia|Kategorijos|Dažni klausimai|Vadovai|Naujausi klausimai|Naujausi vadovai|Šaltiniai|Kalba|Visos|Avalynė|Džemperiai|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Priedai|Trumpi komplektai|Elektronika|Kita|Sportiniai marškinėliai'
};
const locales = {en,'zh-CN':zh,...Object.fromEntries(Object.entries(interfaceText).map(([lang,text])=>[lang,{...editorial[lang],ui:text.split('|')}]))};

const main = 'https://www.cnfanssp.com';
const catalog = main + '/AllProducts/';
const sample = '/AllProducts/6667.html';
const agent = 'https://vigorbuy.com';
const esc = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const css = `
*{box-sizing:border-box}body{margin:0;background:#f2f6f3;color:#12291f;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #d78422;outline-offset:3px}.wrap{width:min(1160px,calc(100% - 40px));margin:auto}header{background:#fff;border-bottom:1px solid #dce7df}header .wrap,.tools{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}header .wrap{min-height:76px;padding:10px 0}.brand{font-size:24px;font-weight:850;letter-spacing:-1px}.brand b{color:#168458}.tools{justify-content:flex-end}select,.button,button{border:1px solid #cadbd0;border-radius:9px;padding:10px 14px;font:inherit;background:#fff;color:#123425;cursor:pointer}.solid,button{background:#13764f;color:#fff;border-color:#13764f;font-weight:670}.hero{background:#103d2d;color:#fff;border-radius:24px;padding:clamp(26px,6vw,66px);margin:30px 0 22px}h1{font-size:clamp(39px,7vw,76px);letter-spacing:-.065em;line-height:1;margin:0 0 15px}.hero p{color:#cde8d9;margin:0 0 26px}form{display:flex;gap:8px;max-width:620px;background:#fff;border-radius:12px;padding:6px}input{border:0;min-width:0;flex:1;font:inherit;padding:10px;color:#15291f}nav{display:flex;gap:8px;overflow:auto;padding:4px 0 12px}nav a{white-space:nowrap;background:white;border:1px solid #dce7df;border-radius:999px;padding:8px 14px}h2{margin:20px 0 12px;font-size:26px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}.card{background:white;border:1px solid #dce7df;border-radius:15px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#e3ebe6}.card div{padding:13px}.card h3{margin:0 0 9px;font-size:17px}.card p{margin:0 0 9px;color:#3a6550}.buy{display:inline-block;margin-top:10px;color:#126746;font-weight:bold}.card a:hover,footer a:hover{text-decoration:underline}footer{padding:36px 0;color:#3e6050}@media(max-width:760px){.grid{grid-template-columns:repeat(2,1fr)}.wrap{width:calc(100% - 24px)}}@media(max-width:360px){.tools{justify-content:flex-start}}
`;

const languages = {'en':'English','zh-CN':'简体中文',de:'Deutsch',es:'Español',fr:'Français',it:'Italiano',pl:'Polski',pt:'Português',ro:'Română',sv:'Svenska',nl:'Nederlands',da:'Dansk',fi:'Suomi',el:'Ελληνικά',cs:'Čeština',hu:'Magyar',bg:'Български',sk:'Slovenčina',hr:'Hrvatski',sl:'Slovenščina',lt:'Lietuvių',lv:'Latviešu',et:'Eesti',ga:'Gaeilge',mt:'Malti',ja:'日本語',ko:'한국어'};
const paths=['/AllProducts/','/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/short-sets/','/electronics/','/other-stuff/','/jersey/'];
const icon = 'https://cdn.static.vigorbuy.com/assets/favicon/favicon_48.ico';
const references = [
 ['CNFansSP · Jersey-60',main+sample],
 ['VigorBuy Findsheets','https://vigorbuyfindsheet.com/guides/how-to-buy/',13],
 ['VigorBuy Findsheets','https://vigorbuyfindsheet.com/faq/',12],
 ['SSFinds','https://ssfinds.com/vigorbuy-spreadsheet'],
 ['Rep.tools','https://rep.tools/guides/vigorbuy-spreadsheet']
];

async function upstream(address) {
  try {
    const res=await fetch(address,{signal:AbortSignal.timeout(7000)});
    if(res.ok) return await res.text();
  } catch {}
  return '';
}

function items(html){
  return [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)" alt="([^"]*)"/g)]
    .map(([,path,img,name])=>({path,img,name}));
}
const catalogTitleKeys = new Map([
  ['shoes',19],['sweatshirts',20],['t-shirts',21],['jackets',22],
  ['pants/shorts',23],['shorts',23],['headwear',24],['accessories',25],
  ['short sets',26],['electronics',27],['other stuff',28],['jersey',29]
]);
function card({path,img,name},labels,lang){
  const numberedTitle=name.trim().match(/^(.+?)(-\d+)$/);
  const key=numberedTitle && catalogTitleKeys.get(numberedTitle[1].toLowerCase());
  const title=lang!=='en' && key ? labels[key]+numberedTitle[2] : esc(name);
  return `<article class="card"><a href="${main+path}"><img src="${main+esc(img)}" alt="${title}" loading="lazy"></a><div><h3>${title}</h3><a href="${main+path}">${labels[6]}</a>${path===sample?`<br><a class="buy" href="${agent}/product/2/7632511460">${labels[7]}</a>`:''}</div></article>`;
}
function categoryLinks(feed,labels){
  return [...feed.matchAll(/class="filter-btn[^"]*" onclick="window.location.href='(\/[\w/-]+)'">\s*<span class="btn-text">([^<]+)</g)]
    .map(([,path,name])=>`<a href="${main+path}">${labels[18+paths.indexOf(path)] && paths.includes(path)?labels[18+paths.indexOf(path)]:esc(name)}</a>`).join('');
}
function contentCards(type,records,translated,limit=records.length){
  return `<div class="links">${records.slice(0,limit).map(([slug],i)=>`<a href="/${type}/${slug}/">${esc(translated[i][0])}</a>`).join('')}</div>`;
}
function articleSources(type,i,labels){
  const selected=type==='faq'?[0,2]:[[0,4],[0,1],[1,3],[3,4],[1,2],[1,2],[1,2],[2],[1,3],[1,2]][i];
  return `<details class="sources"><summary>${labels[16]}</summary><ul>${selected.map(index=>{const [name,url,label]=references[index];return `<li><a href="${url}">${name}${label?' · '+labels[label]:''}</a></li>`}).join('')}</ul></details>`;
}

const production = 'https://vigorbuyselect.store';
const publicPaths = ['/', '/categories/', '/faq/', '/guides/',
  ...faq.map(([slug]) => '/faq/'+slug+'/'),
  ...guides.map(([slug]) => '/guides/'+slug+'/')];

export default {async fetch(request, env = {}){
  const url=new URL(request.url);
  const isProduction = url.origin === production;
  if (url.pathname === '/robots.txt') {
    return new Response(isProduction ? 'User-agent: *\nAllow: /\nSitemap: '+production+'/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n',
      {headers:{'content-type':'text/plain; charset=utf-8'}});
  }
  if (url.pathname === '/sitemap.xml') {
    return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
      publicPaths.map(path=>'<url><loc>'+production+path+'</loc></url>').join('')+'</urlset>',
      {headers:{'content-type':'application/xml; charset=utf-8'}});
  }
  const gaId = isProduction && /^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID || '') ? env.GA_MEASUREMENT_ID : '';
  const analytics = gaId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');</script>` : '';
  const chosen=url.searchParams.get('lang') || request.headers.get('cookie')?.match(/(?:^|;\s*)language=([\w-]+)/)?.[1] || 'en';
  const lang=Object.hasOwn(locales,chosen)?chosen:'en';
  const t=locales[lang], labels=t.ui.map(esc);
  const pathname=url.pathname.replace(/\/$/,'');
  let title=labels[1], body='', status=200;
  if(!pathname || pathname==='/categories'){
    const [feed,detail]=await Promise.all([upstream(catalog),pathname?Promise.resolve(''):upstream(main+sample)]);
    const categories=categoryLinks(feed,labels);
    if(pathname){
      title=labels[11]; body=`<section class="reading"><h1>${title}</h1><nav class="category-page">${categories || `<a href="${catalog}">${labels[9]}</a>`}</nav></section>`;
    } else {
      const records=items(feed);
      const image=detail.match(/<img[^>]+src="(\/uploads\/[^"]+)"[^>]+alt="Jersey-60"/);
      if(image) records.unshift({path:sample,img:image[1],name:'Jersey-60'});
      const products=[...new Map(records.map(item=>[item.path,item])).values()].slice(0,16);
      body=`<section class="hero"><h1>${title}</h1><p>${labels[2]}</p><form action="${main}/search.html"><input type="hidden" name="channelid" value="2"><input required name="keywords" placeholder="${labels[3]}" aria-label="${labels[3]}"><button>${labels[4]}</button></form></section><nav aria-label="${labels[11]}">${categories}</nav><h2>${labels[5]}</h2><div class="grid">${products.map(p=>card(p,labels,lang)).join('')}</div>${products.length?'':`<p>${labels[8]}</p>`}<div class="latest"><section><h2><a href="/faq/">${labels[14]}</a></h2>${contentCards('faq',faq,t.faq,3)}</section><section><h2><a href="/guides/">${labels[15]}</a></h2>${contentCards('guides',guides,t.guides,3)}</section></div>`;
    }
  } else {
    const [,type,slug,extra]=pathname.split('/');
    if(extra || !['faq','guides'].includes(type)) return new Response(null,{status:404});
    const records=type==='faq'?faq:guides, translated=t[type];
    const section=type==='faq'?labels[12]:labels[13];
    if(!slug){
      title=section;
      body=`<section class="reading"><h1>${title}</h1>${contentCards(type,records,translated)}</section>`;
    } else {
      const i=records.findIndex(record=>record[0]===slug);
      if(i<0) return new Response(null,{status:404});
      const [heading,...paragraphs]=translated[i];
      title=esc(heading);
      body=`<article class="reading"><a href="/${type}/">${section}</a><h1>${title}</h1>${paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}${articleSources(type,i,labels)}</article>`;
    }
  }
  const options=Object.entries(languages).filter(([code])=>Object.hasOwn(locales,code)).map(([code,name])=>`<option value="${code}"${code===lang?' selected':''}>${name}</option>`).join('');
  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${isProduction ? `<link rel="canonical" href="${production+(pathname ? pathname+"/" : "/")}">` : '<meta name="robots" content="noindex,nofollow">'}${analytics}<link rel="icon" href="https://cdn.static.vigorbuy.com/assets/favicon/favicon_32.ico"><title>${title}</title><style>${css}
  .brand{display:flex;align-items:center;gap:9px}.brand img{width:34px;height:34px;object-fit:contain}.menu{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.menu a[aria-current],.menu a:hover{color:#13764f;text-decoration:underline}.reading{max-width:790px;margin:24px auto 0;padding:clamp(18px,4vw,42px);background:white;border:1px solid #dce7df;border-radius:19px}.reading h1{font-size:clamp(32px,5vw,54px);letter-spacing:-.04em;margin:12px 0 20px}.reading p{line-height:1.55}.links{display:grid;gap:8px}.links a{display:flex;align-items:center;min-height:44px;padding:10px 13px;background:#fff;border:1px solid #dce7df;border-radius:8px}.links a:hover{background:#e4f1e9}.latest{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:16px 0}.category-page{flex-wrap:wrap}.sources{margin-top:18px}.sources a,.reading>a{color:#13764f;text-decoration:underline}@media(max-width:760px){header .wrap{gap:8px}.menu{order:3;flex-basis:100%;padding:4px 0}.tools{gap:6px}.tools select,.tools .button{max-width:125px;padding:7px 8px}.brand{font-size:19px}.brand img{width:27px;height:27px}.latest{grid-template-columns:1fr;gap:4px}.reading{margin-top:13px}.reading .links a{padding-block:7px}.reading h1{margin-bottom:14px}footer{padding:22px 0}}
  </style></head><body><header><div class="wrap"><a class="brand" href="/"><img src="${icon}" alt=""><span>Vigor<b>Buy</b></span></a><div class="menu">${[['/',10],['/categories/',11],['/faq/',12],['/guides/',13]].map(([href,i])=>`<a href="${href}"${url.pathname===href?' aria-current="page"':''}>${labels[i]}</a>`).join('')}</div><div class="tools"><select aria-label="${labels[17]}" id="language">${options}</select><a class="button solid" href="${agent}/signUp">${labels[0]}</a></div></div></header><main class="wrap">${body}</main><footer class="wrap"><a href="${catalog}">${labels[9]}</a></footer><script>
  document.addEventListener('change',async event=>{
    if(event.target.id!=='language')return;
    const select=event.target, next=select.value, previous=document.documentElement.lang;
    const url=new URL(location.href);url.searchParams.set('lang',next);
    select.disabled=true;
    try{
      const response=await fetch(url);
      if(!response.ok)throw new Error();
      const doc=new DOMParser().parseFromString(await response.text(),'text/html');
      const query=document.querySelector('[name=keywords]')?.value;
      const open=document.querySelector('.sources')?.open;
      document.title=doc.title;
      document.documentElement.lang=doc.documentElement.lang;
      document.querySelector('header').replaceWith(doc.querySelector('header'));
      document.querySelector('main').replaceWith(doc.querySelector('main'));
      document.querySelector('footer').replaceWith(doc.querySelector('footer'));
      if(query!==undefined)document.querySelector('[name=keywords]').value=query;
      if(open)document.querySelector('.sources').open=true;
      document.querySelector('#language').focus({preventScroll:true});
    }catch{select.value=previous;select.disabled=false;}
  });
  </script></body></html>`,{status,headers:{'content-type':'text/html;charset=UTF-8',...(!isProduction?{'x-robots-tag':'noindex, nofollow'}:{}),'cache-control':'no-store',...(url.searchParams.has('lang')?{'set-cookie':`language=${lang}; Path=/; Max-Age=31536000; Secure; SameSite=Lax`}:{})}});
}};
