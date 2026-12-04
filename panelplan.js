'use strict';
const descriptions=[
 ['Hero / Einstieg','Imagevideo (Standbild) mit Hauptüberschrift, Bewertungen, Eckdaten und Verfügbarkeitsbutton.',['Bild','Bewertungen','Preis · Gruppengröße · Dauer','Verfügbarkeit']],
 ['Schnelleinstieg','Drei Sprunglinks zu den Planungsbereichen.',['Ablauf & Termine','Preise ansehen','Angebot anfordern']],
 ['Kundenlogos','Logo-Leiste der bisherigen Firmenkunden.',['Firmenlogos']],
 ['Erlebnis auf einen Blick','„Euer Team. Eure Gameshow.“ – Bildpanel mit Vorteilen und Kundenstimmen.',['2,5 Stunden','Spiele · eigene Gruppe','Alter · Gruppengröße','Teamevent sichern']],
 ['Anlässe & Vorteile','Vier Gründe für Betriebsausflug, Teambuilding, Betriebsfeier und gemeinsame Aktivität.',['Vier Anlässe','Vorteilstexte','Termin sichern']],
 ['Impressionen & Bewertung','Bildeindrücke mit Google-Bewertung.',['Fotostrecke','Google-Bewertung']],
 ['Spielwelten','Die Spiele in vier Themenwelten mit Bildauswahl.',['Wissen','Geschick','Action','Gemeinsam feiern']],
 ['Termin-CTA','Kurzer Zwischenblock: „Bereit für euer Teamevent?“',['Termin sichern','Personenzahl anpassbar']],
 ['Ablauf & Planung','Zwei Phasen: Termin und Gruppe planen, danach das Event erleben.',['Phase 1: Personen · Kalender','Schwerpunkt · Fokus · Sprache','Phase 2: Team-Highlight','Kundenstimmen']],
 ['Termin / Angebot / Telefon','Zweiter kurzer Handlungsblock nach dem Ablauf.',['Termin sichern','Angebot anfordern','Telefon']],
 ['Preise & Getränke','Preisstaffel und optionale Getränke-Flatrate.',['Gameshow-Preise','Termin sichern','Getränke-Flatrate']],
 ['Häufige Fragen','Antworten nach Themen geordnet.',['Planung','Gameshow','Änderungen','Essen','Anreise']],
 ['Anfrage & Kontakt','Angebotsformular neben dem direkten Kontaktpanel.',['Formular','Telefon · WhatsApp','Telefonzeiten']],
 ['Weitere Anlässe','Weiterführende Eventseiten.',['Weihnachtsfeier','Sportvereine','Freunde & Familie']],
 ['Footer','Kontakt, Öffnungszeiten und weiterführende Links.',['Adresse · Kontakt','Events','Unternehmen','Rechtliches']]
];
const ratings=[
  {
    "ads": 3,
    "adsReason": "Anlass, Hamburg und Eckdaten passen zum Firmeneinstieg. Beim Ab-Preis fehlt die Bedingung ab 20 Personen; der Beliebtheitstitel ist im Audit nicht unabhängig belegt. Das ist ein Klarheitsbefund, keine festgestellte Google-Abwertung.",
    "cards": "LP-01, LP-02, LP-08, LP-11"
  },
  {
    "ads": 5,
    "adsReason": "Ablauf, Preise und Firmenangebot sind direkt über klar beschriftete Sprünge erreichbar. Für die sichtbare Orientierungsaufgabe sehr stark; keine Bewertung des späteren Abschlusses.",
    "cards": "LP-09, LP-14, LP-19"
  },
  {
    "ads": 3,
    "adsReason": "Die Firmenlogos erfüllen eine Vertrauensaufgabe und müssen keine Preis- oder Planungsdaten liefern. Die sichtbare Aussage über 5.000 glückliche Kunden lässt Bezugsgröße und Herkunft offen; Logos belegen keine umfassende Firmenempfehlung. Deshalb bleibt die Einschätzung gemischt.",
    "cards": "LP-11, LP-12"
  },
  {
    "ads": 4,
    "adsReason": "Dauer, Moderation, Spielrepertoire und eigene Gruppe werden konkret erklärt. Der nächste Schritt ist sichtbar; Grenzen der pauschalen Alterseignung stehen hier nicht dabei. Gute sichtbare Leistungsorientierung, keine vollständige Eignungsprüfung.",
    "cards": "LP-02, LP-03, LP-04, LP-06, LP-11"
  },
  {
    "ads": 4,
    "adsReason": "Die vier Anlässe werden mit konkreten Merkmalen verbunden: Indoor, gemischte Teams, Moderation und unterschiedliche Spiele. Kundenanzahl und Zwei-Minuten-Aussage sind keine neu nachgewiesenen Leistungsdaten; allgemeine Eignungsbehauptungen bleiben prüfbedürftig.",
    "cards": "LP-01, LP-03, LP-22"
  },
  {
    "ads": 4,
    "adsReason": "Die Fotos zeigen konkrete Spielsituationen und ergänzen damit die Angebotsklärung. Fehlende Preis- oder Planungstexte sind bei dieser Bildaufgabe kein Mangel. Der Bewertungsstand ist ein datierter Bestandsinhalt, hier nicht erneut extern verifiziert.",
    "cards": "LP-04, LP-11"
  },
  {
    "ads": 4,
    "adsReason": "Spielarten und konkrete Beispiele machen das Angebot verständlich. Die Überschrift mit 30+ Spielen grenzt das Repertoire weniger klar vom Umfang eines einzelnen Events ab als B04. Bedienung und Ladeverhalten sind nicht aus dem Standbild bewertbar.",
    "cards": "LP-04, LP-06, LP-23"
  },
  {
    "ads": 4,
    "adsReason": "Der Terminweg ist deutlich; die anpassbare Personenzahl ergänzt eine relevante Bedingung. „Termin sichern“ benennt den nächsten Prüfschritt weniger genau als die spätere Buchung.",
    "cards": "LP-13, LP-14, LP-30"
  },
  {
    "ads": 3,
    "adsReason": "Personen, Datum und Wünsche sind sichtbar. Unter Ablauf stehen jedoch vor allem Terminplanung und Erlebnisbilder; Vorbereitung und tatsächliche Eventschritte werden kaum erklärt. Die Einleitung nennt Anfrage, obwohl hier der Terminweg beginnt. Kalenderfehler ist aufnahmebedingt und zählt nicht.",
    "cards": "LP-07, LP-10, LP-15"
  },
  {
    "ads": 4,
    "adsReason": "Termin, Firmenangebot und Telefon sind erkennbar getrennte Wege. Termin sichern ist weniger präzise als Verfügbarkeit prüfen; vollständige Zielstrecken bleiben ungeprüft. Gute sichtbare Handlungsorientierung.",
    "cards": "LP-14, LP-15, LP-18"
  },
  {
    "ads": 3,
    "adsReason": "Staffel, Mehrwertsteuer und optionale Getränke sind erkennbar. Alles inklusive kann trotz der getrennten Getränkekarte zu weit verstanden werden; die gruppenweite Flatrate wird hier nicht erklärt. Mindesttarif 1–4 und allgemeiner Rahmen 4–120 bleiben getrennt einzuordnen.",
    "cards": "LP-08, LP-09, LP-13"
  },
  {
    "ads": 4,
    "adsReason": "Rechnung, Anpassungslink, Teilnahme, Essen und Anreise sind nach Themen geordnet. Unter Stornierung wird nur kostenlose Umbuchung ausdrücklich erklärt und für Details auf AGB verwiesen. Wichtige Bedingungen sollten am Entscheidungsweg zusätzlich kurz erscheinen.",
    "cards": "LP-13, LP-20, LP-22"
  },
  {
    "ads": 4,
    "adsReason": "Anfrageformular und Kontakte sind erkennbar; drei Pflichtfelder und optionale Planung. Unverbindlichkeit steht unter dem Button. Die 24-Stunden-Aussage ist vorhandene Angebotskommunikation, kein gemessener Service-Nachweis.",
    "cards": "LP-16, LP-17, LP-18"
  },
  {
    "ads": 3,
    "adsReason": "Weihnachtsfeier ist eine passende Firmenalternative; Sportvereine und Freunde/Familie sind weniger eng auf die aktuelle Firmenaufgabe bezogen. Auch die Karten nennen einen Ab-Preis ohne Staffelbedingung. Keine behauptete Google-Abwertung.",
    "cards": "LP-01, LP-15, LP-19"
  },
  {
    "ads": 4,
    "adsReason": "Adresse, Kontakt, Öffnungs- und Telefonzeiten sowie Rechtslinks stützen Transparenz. Die WhatsApp-Antwortgarantie ist nicht als Serviceleistung belegt. Gute sichtbare Anbieterorientierung; Linkziele und Service bleiben gesondert zu prüfen.",
    "cards": "LP-12, LP-18, LP-21, LP-28"
  }
];
function stars(value,label){const span=document.createElement('span');span.className='stars';span.setAttribute('role','img');span.setAttribute('aria-label',`${label}: ${value} von 5 Sternen`);for(let n=1;n<=5;n++){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add(n<=value?'filled':'empty');const shape=document.createElementNS('http://www.w3.org/2000/svg','path');shape.setAttribute('d','m12 2.5 2.9 6 6.6 1-4.8 4.7 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6L2.5 9.5l6.6-1Z');svg.append(shape);span.append(svg)}return span;}
const ccdRatings=[
  {
    "value": 3,
    "criteria": [
      "±",
      "+",
      "±",
      "+",
      "+",
      "−",
      "±"
    ],
    "observation": "Gameshow-Überzeile, Hamburg, Eckdaten, sichtbare Bewertungsanzeigen und ein hervorgehobener Verfügbarkeitsbutton leisten den Einstieg. Die dominante Beliebtheitsbehauptung hat im Audit keinen unabhängigen Nachweis. Die Preiszeile nennt den niedrigsten Staffelpreis ohne Gruppenschwelle. Die breite Hauptnavigation wird zusätzlich separat betrachtet.",
    "reason": "Nutzenbild und Handlungspriorität sind erkennbar; Vertrauen und Preisverständnis haben erhebliche Vorbehalte. Deshalb gemischt, keine Abwertung des Imagevideos anhand eines einzelnen Frames.",
    "proposal": "Beschlossene B01-Fassung weiterführen: „Euer Teamevent in Hamburg“ / „Gameshow an. Alltag aus.“ beseitigt den Superlativ und nennt Erlebnis/Anlass. Diese Fassung ist nicht der bewertete Bestand und erhält noch keine neue Note. Video, Bewertungsposition, CTA und Eckdaten bleiben gemäß Philip erhalten. Preisbedingung im unmittelbar erreichbaren Preisweg sichtbar halten; eine Ergänzung im Hero wäre eine ausdrücklich erneut abzuwägende Revision der Nutzerentscheidung, kein beschlossener Fix.",
    "evidence": "Neue Texte über die gesamte Videoszenenfolge mobil/desktop prüfen; Besucher sollen Angebot, nächsten Schritt und Preis für ihre Gruppe korrekt erklären können. Ein sauberer Verständnistest könnte den Klarheitsvorbehalt mindern; eine höhere Conversion ist dadurch noch nicht bewiesen."
  },
  {
    "value": 2,
    "criteria": [
      "−",
      "±",
      "±",
      "–",
      "−",
      "–",
      "+"
    ],
    "observation": "Direkt nach dem Hero stehen drei gleich gestaltete gelbe Buttons: „Ablauf & Termine“, „Preise ansehen“, „Angebot anfordern“. Laut ergänzender DOM-Aufnahme führen alle zu Abschnitten derselben Seite; es sind keine drei externen Ausstiege. Sie mischen Information, Terminplanung und den sekundären Anfrageweg.",
    "reason": "Der direkte Preiszugang reduziert Suche (R+). Die gleichrangige Präsentation hebt aber die gerade etablierte Hauptaktion wieder auf (F−/A−). Dieser konkrete Hierarchiekonflikt trägt die Note; weder Linkanzahl noch angeblich nachgewiesene Überforderung tun das. Der frühere hohe Orientierungswert bleibt unter seinem alten Maßstab verständlich.",
    "proposal": "Den eigenständigen Drei-Button-Block auflösen oder klar unterordnen: „Verfügbarkeit prüfen“ als Hauptweg; „Preise“ und „Ablauf“ als kompakte erkennbare Informationssprünge; „Angebot anfordern“ als nachrangige Firmenalternative am passenden Entscheidungspunkt. Preiszugang erhalten. Kein Beschluss über Wegfall oder endgültige Position.",
    "evidence": "Gegenprobe mit Nutzern, die sofort buchen, erst den Preis klären oder ein Firmenangebot benötigen: Finden alle ihren Weg und erkennen die Hauptaktion? Falls der reduzierte Einstieg Preis-/Angebotssuche erschwert, Sprünge sichtbarer erhalten. Erst später echter Conversionvergleich; Q3/Q4 erlauben keine pauschale Wegfallgarantie."
  },
  {
    "value": 3,
    "criteria": [
      "+",
      "+",
      "±",
      "–",
      "±",
      "−",
      "–"
    ],
    "observation": "Bekannte Firmenlogos unter einer Aussage über glückliche Kunden. Zahl, Bezugsgröße und Zufriedenheitsnachweis sind hier nicht erklärt. Die Logos tragen unterschiedliche kräftige Farben.",
    "reason": "Frühe Firmenreferenzen passen zur Vertrauensaufgabe, benötigen keinen eigenen CTA. Der unbelegte Übergang von Kundenbestand zu Zufriedenheit betrifft jedoch gerade die zentrale Beweisfunktion (V−); visuelle Konkurrenz ist ein begrenzter Vorbehalt.",
    "proposal": "Kompakten Referenzblock behalten, Aussage nur mit belegbarer Bezugsgröße formulieren. Firmenbezug konkretisieren, soweit nachweisbar; Logos ruhiger gewichten, ohne neue Referenzen zu erfinden.",
    "evidence": "Herkunft und Bedeutung der Kundenangabe sowie tatsächlichen Referenzbezug prüfen. Eine belegte Aussage könnte den Vertrauensvorbehalt aufheben; Logos allein beweisen keine Empfehlung des gesamten Unternehmens."
  },
  {
    "value": 4,
    "criteria": [
      "+",
      "+",
      "±",
      "+",
      "+",
      "±",
      "+"
    ],
    "observation": "Eigenes Gruppenerlebnis, Dauer, Live-Moderation, Spielrepertoire und Gruppengröße stehen neben einem Gruppenbild und Kundenstimmen. Ein Hauptbutton folgt. Pauschale Alterseignung und „Teamevent sichern“ bleiben weniger präzise.",
    "reason": "Das Panel beantwortet früh, was man bekommt, und führt sichtbar weiter. Die begrenzten Claims-/Wortlautvorbehalte verdrängen diese klare Hauptaufgabe nicht.",
    "proposal": "Als tragenden Nutzenblock erhalten; Moderation und Spielen unter sich priorisieren. Zum gleichen Terminziel konsistent „Verfügbarkeit prüfen“ verwenden. Eignung differenziert aus bestehenden Fakten erklären.",
    "evidence": "Verstehen Besucher, dass aus dem Repertoire ein Mix gespielt wird und nicht jedes Spiel? Stimmenherkunft und konkrete Eignungsgrenzen prüfen; Bild-/Textgewicht mobil ansehen."
  },
  {
    "value": 3,
    "criteria": [
      "+",
      "±",
      "±",
      "+",
      "±",
      "±",
      "±"
    ],
    "observation": "Vier längere Karten erklären Indoor, Teamdurchmischung, Organisationsentlastung und Spielvielfalt. Sie sind inhaltliche Nutzenblöcke, kein belegter externer Anlasswechsel. Themen aus B04 und spätere Spielbilder wiederholen sich; ein Terminbutton schließt an.",
    "reason": "Nutzen und Ziel passen. Der Umfang zwischen erster Angebotsklärung und Kosten/Planung bleibt im Seitenzusammenhang wenig priorisiert. Kunden-/Zeit- und breite Eignungsaussagen sind nicht durch diesen Review neu belegt. Gemischter zusätzlicher Beitrag, kein Nachweis schädlicher Wiederholung.",
    "proposal": "Die stärksten Organisatorenvorteile kompakt in B04 integrieren oder als kürzeren eigenen Block führen. Einzigartige Argumente erhalten; kein pauschales Streichen aller vier Themen.",
    "evidence": "Können Besucher nach B04 bereits dieselben Vorteile erklären, oder liefert B05 entscheidende neue Antworten? Wenn die längere Fassung nachweisbar relevante Einwände löst, separat erhalten. Zeitversprechen gesondert prüfen."
  },
  {
    "value": 4,
    "criteria": [
      "+",
      "±",
      "+",
      "+",
      "+",
      "±",
      "?"
    ],
    "observation": "Konkrete Gruppen-/Spielszenen neben einer Bewertungsanzeige; kompakter als die benachbarten Text-/Spielblöcke. Motive erscheinen später erneut.",
    "reason": "Die sichtbare Erlebnisprobe erfüllt ihre Aufgabe und unterstützt das Angebot. Kein eigener CTA nötig. Wiederholung begrenzt den Zusatznutzen, belegt aber keinen Ablenkungseffekt. Bewertungsstand ist nur der Aufnahmeinhalt, nicht frisch extern bestätigt.",
    "proposal": "Ausgewählte Impressionen erhalten; mit B07/B09 auf doppelte Motive prüfen und gemeinsam einen klaren Erlebnisabschnitt bilden. Keine neue Bildbearbeitung beauftragt.",
    "evidence": "Mobil, Bewegung und Bedienung gesondert prüfen; Motive sollten unterschiedliche Aspekte verständlich zeigen. Falls die Doppelung keine zusätzliche Vorstellung schafft, Umfang reduzieren. R bleibt für die tatsächliche Galerienutzung unbekannt."
  },
  {
    "value": 3,
    "criteria": [
      "+",
      "±",
      "±",
      "+",
      "±",
      "±",
      "±"
    ],
    "observation": "Große aktive Spielkategorie, weitere Kategorien als schmale vertikale Titel; Beispiele nur in der offenen Kategorie. Die Headline nennt das gesamte Repertoire, während B04 den ausgewählten Mix erklärt.",
    "reason": "Anschauliche Differenzierung, aber sichtbare Informationsasymmetrie und unklarer Umfang eines einzelnen Events. Der weitere große Erlebnisblock vor Preis/Planung verlängert den Weg. Keine Behauptung, dass die Kategorien technisch schlecht bedienbar seien.",
    "proposal": "Vielfalt behalten, den moderierten Mix aus dem Repertoire explizit machen. Kernkategorien leichter gleichzeitig erfassbar darstellen; B06/B07 als gemeinsamen Erlebnisbeweis planen, statt eine feste zusätzliche Seitenlänge vorzuschreiben.",
    "evidence": "Können Besucher Spielarten und tatsächlichen Eventumfang richtig wiedergeben? Alle Kategorien mobil und mit Tastatur prüfen. Gute Auffindbarkeit/Verständnis könnte den Vorbehalt reduzieren; reine Interaktionszahlen beweisen keinen Buchungsnutzen."
  },
  {
    "value": 4,
    "criteria": [
      "+",
      "+",
      "±",
      "+",
      "+",
      "+",
      "+"
    ],
    "observation": "Ein hervorgehobener Terminbutton nach dem Erlebnisabschnitt, direkt darunter der Hinweis auf anpassbare Personenzahl. Der Angebotsabgleich stützt die bestehende Änderungsregel.",
    "reason": "Klare Handlung plus relevanter Unsicherheitsabbau. Wiederholung desselben Abschlusswegs ist sinnvoll möglich; „Termin sichern“ beschreibt den zunächst öffnenden Buchungsweg weniger genau als B01.",
    "proposal": "Diese Rolle erhalten, mit einheitlichem Verfügbarkeitswortlaut. Platzierung nach einem kompakten Erlebnisbeweis; keinen eigenen großen Abschnitt allein wegen der bisherigen B-Nummer verlangen.",
    "evidence": "Ziel und Verbindlichkeit beim Klick müssen verstanden werden; notwendige Einschränkungen der Änderungsregel im anschließenden Weg erreichbar halten. Keine künstliche Dringlichkeit ergänzen."
  },
  {
    "value": 2,
    "criteria": [
      "±",
      "−",
      "−",
      "+",
      "−",
      "±",
      "−"
    ],
    "observation": "Unter einer Ablaufüberschrift stehen Kalender/Personenzahl und zahlreiche Schwerpunkt-, Fokus-, Bewegungs- und Sprachoptionen gleichzeitig. Die zweite Phase besteht überwiegend aus Impressionen und Stimmen. Der Text kündigt Anfrage an; der sichtbare Einstieg beginnt mit Terminplanung. B09 erklärt bereits rechts unten, dass der Schwerpunkt auch nach der Buchung anpassbar bleibt. Erst B12 erläutert den Anpassungslink und dass die Moderatoren auch ohne ausgefülltes Formular ein Event zusammenstellen.",
    "reason": "Hauptaufgabe Abschlussvorbereitung wird mit Erlebnisdarstellung und Personalisierung vermischt. Der sichtbare Flexibilitätshinweis entlastet, trennt aber die gleichzeitig präsenten Optionen nicht klar in erforderliche und aufschiebbare Entscheidungen (S−/K−/A−/R−). Die aufnahmebedingte Kalenderfehlermeldung zählt ausdrücklich nicht zur Note. Ein tatsächlicher Buchungsabbruch ist nicht belegt.",
    "proposal": "Kurzen tatsächlichen Ablauf von Terminwahl/Planung trennen. Personen/Datum als ersten Planungsschritt zeigen; bestehende optionale Wünsche nachrangig erreichbar machen, sofern technisch und fachlich passend. Nicht behaupten, die bestehenden Felder seien Pflicht. Stimmen zum passenden Erlebnis-/Vertrauensblock verschieben.",
    "evidence": "In einem kontrollierten lokalen Funktionsdurchgang prüfen, was tatsächlich nötig ist, was gespeichert/übergeben wird und was später angepasst werden kann. Können Besucher ohne zusätzliche Erklärung den nächsten notwendigen Schritt finden? Wenn die sichtbare Personalisierung für die Terminentscheidung gebraucht wird, ihre frühe Rolle erhalten."
  },
  {
    "value": 2,
    "criteria": [
      "−",
      "±",
      "±",
      "–",
      "−",
      "–",
      "±"
    ],
    "observation": "Die Headline fordert zur Terminsicherung auf, darunter stehen Termin und Angebot als zwei gleich gelbe große Buttons. Telefon ist bereits nachrangig. Das Panel folgt direkt auf die Planung.",
    "reason": "Beide Wege sind geschäftlich sinnvoll, aber ihre visuelle Gleichrangigkeit eröffnet die Grundentscheidung erneut, statt den Hauptweg fortzusetzen. Der Konflikt betrifft die Kernaufgabe des CTA-Panels, deshalb deutlicher als im Kontaktpanel B13.",
    "proposal": "Ein dominanter Verfügbarkeitsweg; daneben sichtbar, aber schwächer „Firmenangebot anfordern“, mit kurzer situationsbezogener Einordnung. Telefon als Hilfe erhalten. B08/B10 können als wiederkehrende CTA-Rolle geplant werden; keine Pflicht zu zwei eigenständigen Panels.",
    "evidence": "Buchungsbereite und intern abstimmungspflichtige Organisatoren sollen den passenden Weg erkennen. Wenn Anfragen der tatsächlich gewählte Hauptzweck werden, Priorität umkehren und diese Note neu bestimmen."
  },
  {
    "value": 3,
    "criteria": [
      "+",
      "±",
      "−",
      "+",
      "+",
      "±",
      "−"
    ],
    "observation": "Die Staffel und Mehrwertsteuer sind sichtbar; Getränkeflatrate steht als Zusatz daneben. „Alles inklusive“ ist weiter gefasst als der daneben erklärte Zusatz. Gruppenweite Flatrate und konkreter Gesamtpreis der gewählten Gruppe stehen nicht dort. Der ausführliche Preisblock kommt nach Planung und mehreren Buchungsbuttons; B02 bietet jedoch einen frühen Sprung.",
    "reason": "Nötige Kalkulationsgrundlage vorhanden, aber Interpretation/Rechnen und Leistungsumfang bleiben unklar. Frühe Buchungsbuttons sind an sich kein Fehler: Vor verbindlichem Abschluss muss der Preis klar sein; ob der Anschlussweg das vollständig leistet, wurde hier nicht geprüft. Deshalb keine Behauptung versteckter Gesamtkosten.",
    "proposal": "Preise näher an Termin-/Personenwahl bringen oder von dort unmittelbar sichtbar machen. Bestehende Staffel erhalten, Gesamtpreis ergänzen; enthaltene Moderation/Spiele und optionale Getränke trennen, gruppenweite Flat erklären. Der frühe vollständige Preisblock bleibt ein Vorschlag, keine bereits getroffene Philip-Entscheidung.",
    "evidence": "Preisverständnis mit unterschiedlichen Gruppengrößen und Getränkewünschen prüfen, inklusive Staffelgrenzen. Bestehende Diskrepanz allgemeine Gruppengröße/Mindesttarif bleibt dokumentiert; keine Angebotsänderung daraus ableiten."
  },
  {
    "value": 3,
    "criteria": [
      "±",
      "−",
      "±",
      "+",
      "±",
      "±",
      "±"
    ],
    "observation": "Hilfreiche Antworten zu Rechnung, späterer Anpassung, Ablauf, Änderungen, Essen und Anreise; lange gleichzeitig sichtbare Blöcke. Entscheidende Entlastungen kommen erst nach dem Planungsmodul. Restaurantlinks führen aus der Seite; im Änderungsabschnitt wird Umbuchung konkret erklärt, Stornierung auf die AGB verwiesen.",
    "reason": "Relevante Einwandbehandlung, aber zu spät gebündelte Entscheidungshilfen und gleichzeitige Randthemen schwächen die Führung. Fehlender CTA ist nicht der Mangel. Der ausführliche Inhalt darf erhalten bleiben, ohne alles gleich prominent zu zeigen.",
    "proposal": "Firmenrechnung, Anpassbarkeit und maßgebliche Bedingungen kurz an Preis/Planung platzieren. Übrige FAQ nach Fragen gliedern; Aufklappen nur dort, wo wichtige Antworten auffindbar bleiben. Restaurantdetails als nachrangige Planungshilfe. Keine eigenständige Rechtsauslegung oder AGB-Änderung.",
    "evidence": "Finden Organisatoren Rechnung, Änderungsweg, Anreise und Bedingungen? Wenn Verstecken das verschlechtert, betreffende Antworten offen lassen. Kein neues Zusammenziehen widersprüchlicher Essens-/AGB-Aussagen ohne Quellenklärung."
  },
  {
    "value": 3,
    "criteria": [
      "±",
      "+",
      "+",
      "+",
      "±",
      "±",
      "±"
    ],
    "observation": "Firmenangebot mit drei markierten Pflichtfeldern und optionaler Planung; daneben Telefon/WhatsApp. Sowohl Formularabsendung als auch Anruf haben gelbe Buttons. Kostenlosigkeit/Unverbindlichkeit steht klein unter dem Formularbutton; Antwortfrist ist vorhandene Kommunikation, keine gemessene Serviceleistung.",
    "reason": "Sinnvoller sekundärer Abschluss für Firmen, kein unnötiger Fremdweg. Innerhalb dieser Aufgabe konkurrieren jedoch Absenden und Anrufen; die unmittelbare Konsequenz der Anfrage ist visuell schwächer als die Aktionen. Relevanter, aber gemischter Beitrag.",
    "proposal": "Firmenangebot als klare Panelaufgabe; Unverbindlichkeit näher am Handlungspunkt lesbar machen, Kontakt als Hilfe unterordnen. Bestehende Felder nicht ohne fachliche Prüfung entfernen. Anfrage nicht als automatische Terminreservierung darstellen.",
    "evidence": "Formularfehler, Erfolg, Datenerhalt, tatsächliche Pflichtfelder und Unterschied Anfrage/Buchung lokal prüfen; Antwortzusage gegen Betrieb abgleichen. Steigt durch eine Reduktion die Zahl unbrauchbarer Anfragen, ist sie kein Erfolg. Bei Lead-Primärziel gesondert neu bewerten."
  },
  {
    "value": 1,
    "criteria": [
      "−",
      "−",
      "±",
      "±",
      "±",
      "±",
      "±"
    ],
    "observation": "Nach dem Anfrageblock werden Weihnachtsfeier, Sportvereine und Freunde/Familie mit eigenen Teasern angeboten. Die Dominanz dieser Panelaufgabe ist der Wechsel zu anderen Anlässen, nicht die bestehende Teamevent-Entscheidung. Weihnachtsfeier kann für dieselbe Firma relevant sein.",
    "reason": "Unter dem festgelegten Teamevent-Hauptziel ist der eigenständige Empfehlungsblock der klarste Fokuskonflikt. Die niedrige Note bewertet diesen Einsatzort/Zweck, nicht die Qualität der anderen Angebote oder die Website insgesamt. Tatsächliche Abwanderung ist nicht gemessen.",
    "proposal": "Eigenständigen Kartenblock aus dem geführten Teamevent-Verlauf entfernen. Notwendige Anlassorientierung höchstens nachrangig erhalten, z. B. im reduzierten Footer; so blieben Ziele erreichbar, die bisherigen Teasertexte jedoch nicht. Das ist ein Vorschlag, keine Löschfreigabe oder Nutzerentscheidung.",
    "evidence": "Nutzen relevante Firmen die Karten tatsächlich zur besseren Passung und schließen anschließend ab? Ein solcher belegter Beitrag würde die Empfehlung und Note revidieren; Klicks allein genügen nicht."
  },
  {
    "value": 3,
    "criteria": [
      "±",
      "+",
      "±",
      "–",
      "+",
      "±",
      "+"
    ],
    "observation": "Anbieter, Anschrift, Kontakt-/Öffnungszeiten, Rechtslinks und ein einzelner hervorgehobener Verfügbarkeitsbutton. Daneben große Verzeichnisse weiterer Events/Unternehmensseiten und eine nicht verifizierte schnelle Antwortgarantie.",
    "reason": "Gute Vertrauens-/Nachschlagefunktion und erkennbarer Abschlussweg. Unter CCD stehen breite Exploration und ungeklärte Servicebehauptung als Vorbehalte daneben. Rechts-/Kontaktinformationen sind kein pauschal zu entfernender Fokusfehler.",
    "proposal": "Kontakt, Anschrift, relevante Zeiten und Rechtswege erhalten. Weitere Anlass-/Unternehmenslinks kompakter und nachrangig führen; Antwortbehauptungen belegen oder präzisieren. Kein neuer Benefitblock nötig.",
    "evidence": "Hilfreiche Informationswege müssen auffindbar bleiben; Linkziele und Serviceaussagen prüfen. Tatsächliche Abschlüsse über Footerumwege könnten gegen stärkere Reduktion sprechen."
  }
];
const adsFlow=[
  {
    "title": "Einstieg",
    "text": "moderierte Indoor-Gameshow für Teams in Hamburg, Dauer, Gruppenrahmen, qualifizierter Ab-Preis, nächster Schritt.",
    "source": [
      1
    ]
  },
  {
    "title": "Schnelleinstieg",
    "text": "direkte Sprünge zu Preisen, Terminen und Firmenangebot.",
    "source": [
      2
    ]
  },
  {
    "title": "Erlebnis & Leistung",
    "text": "Was ist enthalten, was macht die Gruppe, was übernimmt die Moderation?",
    "source": [
      4
    ]
  },
  {
    "title": "Preise & Getränke",
    "text": "bestehende Staffel, Gesamtpreis verständlich machen, Mehrwertsteuer und optionale Getränke.",
    "source": [
      11
    ]
  },
  {
    "title": "Ablauf & Planung",
    "text": "kurzen Ablauf und Vorbereitung erklären (B12), Personen/Datum/Verfügbarkeit prüfen (B09); zusätzliche Wünsche erkennbar ergänzen.",
    "source": [
      9,
      12
    ]
  },
  {
    "title": "Impressionen & Spielwelten",
    "text": "konkrete Beispiele vertiefen das vorher beschriebene Angebot.",
    "source": [
      6,
      7
    ]
  },
  {
    "title": "Anlässe & Eignung",
    "text": "noch offene Passungsfragen für den eigenen Betrieb beantworten.",
    "source": [
      5,
      12
    ]
  },
  {
    "title": "Kundenstimmen & Logos",
    "text": "relevante Kundenstimmen und Firmenreferenzen vertiefen den frühen Eindruck.",
    "source": [
      3,
      4,
      6,
      9
    ]
  },
  {
    "title": "FAQ",
    "text": "verbleibende Fragen zu Änderungen, Rechnung, Teilnahme, Essen und Anreise.",
    "source": [
      12
    ]
  },
  {
    "title": "Anfrage & Kontakt",
    "text": "vorhandenes Formular sowie Telefon/WhatsApp, klar vom verbindlichen Buchungsweg getrennt.",
    "source": [
      13
    ]
  },
  {
    "title": "Footer & Anlasslinks",
    "text": "Standort, Kontakt, Pflichtinformationen und ergänzende Anlasslinks.",
    "source": [
      14,
      15
    ]
  }
];
const ccdFlow=[
  {
    "title": "Einstieg",
    "source": [
      1
    ],
    "text": "Beschlossene Hero-Texte ausarbeiten; dominanter Verfügbarkeitsweg. Bewertet ist der Originalbestand, nicht der Entwurf."
  },
  {
    "title": "Infosprünge & Referenzen",
    "source": [
      2,
      3
    ],
    "text": "Kompakte nachrangige Preis-/Ablaufsprünge und belegte Firmenreferenzen. B02 nicht als drei gleichrangige Abschlussbuttons weiterführen."
  },
  {
    "title": "Erlebnis & Nutzen",
    "source": [
      4,
      5
    ],
    "text": "Was die Gruppe erlebt und was Moderation/Planung abnimmt; ausgewählte Vorteile aus B05 integrieren."
  },
  {
    "title": "Impressionen & Spielwelten",
    "source": [
      6,
      7,
      9
    ],
    "text": "Unterschiedliche Motive und Spielarten, dazu passende Stimmen aus B09. Ein B08-CTA kann hier folgen; genaue Position offen."
  },
  {
    "title": "Ablauf & Vorbereitung",
    "source": [
      9,
      12
    ],
    "text": "Tatsächlichen Ablauf, geringe Vorbereitung und spätere Anpassung verständlich machen; wichtige FAQ-Antworten vorziehen."
  },
  {
    "title": "Preise & Terminwahl",
    "source": [
      11,
      9
    ],
    "text": "Kosten, Personenzahl und Terminfindung eng verbinden. Gesamtpreis ergänzen, optionale Wünsche unterordnen; Detailanordnung offen."
  },
  {
    "title": "Nächster Schritt",
    "source": [
      8,
      10
    ],
    "text": "Ein dominanter Verfügbarkeitsweg; Firmenangebot als Alternative. Wiederkehrende CTA-Rolle, konkrete Positionen noch offen."
  },
  {
    "title": "Fragen & Firmenanfrage",
    "source": [
      12,
      13
    ],
    "text": "Verbleibende Fragen und Firmenangebot; notwendige Kontaktwege erhalten."
  },
  {
    "title": "Footer",
    "source": [
      15,
      14
    ],
    "text": "Anbieter, Kontakt und Rechtsinformationen. B14-Karten entfallen im Vorschlag; reduzierte Anlasslinks allenfalls optional."
  }
];

const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,'0');
const names=['Einstieg','Schnelleinstieg','Kundenlogos','Erlebnis & Leistung','Anlässe & Eignung','Impressionen & Bewertung','Spielwelten','Termin-CTA','Ablauf & Planung','Termin · Angebot · Telefon','Preise & Getränke','FAQ','Anfrage & Kontakt','Weitere Anlässe','Footer'];
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
let markedSources=[];let previewId=0;let previewGroup=[];
function mark(source,previewSources=source){
 markedSources=source;$('#diagram').classList.toggle('has-selection',source.length>0);
 document.querySelectorAll('[data-source]').forEach(n=>{const match=n.dataset.source.split(',').map(Number).some(id=>source.includes(id));n.classList.toggle('related',match);const button=n.querySelector('.node');if(button)button.setAttribute('aria-pressed',String(match))});
 updateEdges();
 if(source.length)showPreview(source[0],previewSources);
 $('#clear').hidden=!source.length;
 if(source.length){$('#selection').textContent=source.map(n=>'B'+pad(n)+' '+names[n-1]).join(' · ')}else $('#selection').innerHTML='Panel wählen: Pfeile anzeigen <span class="legend-divider">/</span> <b class="removed-key">Rot: Integrationsvorschlag</b>';
}
function sourceLink(n){const a=el('a','source-link','B'+pad(n));a.href='#screen-'+n;a.setAttribute('aria-label',`Originalscreen B${pad(n)}: ${names[n-1]}`);a.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();mark([n]);history.replaceState(null,'',`#panel-${n}`);if(matchMedia('(max-width:1239px)').matches)$('#panel-preview').scrollIntoView({block:'start'})});a.addEventListener('pointerenter',()=>mark([n]));a.addEventListener('focus',()=>mark([n]));return a}
function flowNode(title,source,index,id,extra='',description=''){
 const li=el('li','flow-cell');li.id=id;li.dataset.source=source.join(',');
 const button=el('button','node');button.type='button';button.setAttribute('aria-pressed','false');button.append(el('span','step',pad(index+1)),el('span','node-label',title));button.addEventListener('click',()=>mark(source));button.addEventListener('focus',()=>mark(source));button.addEventListener('pointerenter',()=>mark(source));if(description)button.title=description;
 const meta=el('div','cell-meta');source.forEach(n=>meta.append(sourceLink(n)));
 if(source.length>1)meta.append(el('span','treatment','kombiniert'));if(extra==='Teil')meta.append(el('span','treatment','Teil'));
 if(extra&&extra!=='Teil')meta.append(el('span','new',extra));li.append(button,meta);return li;
}
names.forEach((title,i)=>$('#current-flow').append(flowNode(title,[i+1],i,'current-'+(i+1))));
adsFlow.forEach((content,i)=>{
 const split=content.source.some(n=>adsFlow.filter(row=>row.source.includes(n)).length>1);
 const node=flowNode(content.title,content.source,i,'ads-'+(i+1),split?'Teil':'',content.text);
 if(content.source.includes(11))node.querySelector('.cell-meta').append(el('span','new','+ Neu: Gesamtpreis'));
 $('#ads-flow').append(node);
});
const adsRemovals=[[6,'Impressionen','in Spielwelten & Vertrauen'],[8,'Termin-CTA','Button · Position offen'],[10,'Angebot / Telefon','Buttons · Position offen'],[14,'Weitere Anlässe','Links im Footer; Kurztexte entfallen']];
for(const [n,title,note] of adsRemovals){
 const li=el('li','removed-item');li.id='ads-removed-'+n;li.dataset.source=String(n);const button=el('button','node',title);button.type='button';button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>mark([n]));button.addEventListener('focus',()=>mark([n]));button.addEventListener('pointerenter',()=>mark([n]));const meta=el('div','removed-meta');meta.append(sourceLink(n),el('span','',note));li.append(button,meta);$('#ads-removed').append(li);
}
ccdFlow.forEach((content,i)=>{
 const split=content.source.some(n=>ccdFlow.filter(row=>row.source.includes(n)).length>1);
 const node=flowNode(content.title,content.source,i,'ccd-'+(i+1),split?'Teil':'',content.text);
 if(content.source.includes(11))node.querySelector('.cell-meta').append(el('span','new','+ Neu: Gesamtpreis'));
 if(i===6)node.querySelector('.cell-meta').append(el('span','treatment','Position offen'));
 if(i===8)node.querySelector('.cell-meta').append(el('span','treatment','B14: Links optional'));
 $('#ccd-flow').append(node);
 const item=el('li');item.append(el('strong','',`${i+1}. ${content.title}`),el('p','',content.text));$('#flow-details').append(item);
});
const removals=[[5,'Anlässe & Vorteile','ausgewählte Inhalte im Nutzenblock'],[6,'Impressionen','mit Spielwelten gebündelt'],[7,'Spielwelten','im gemeinsamen Erlebnisblock'],[8,'Termin-CTA','wiederkehrende Rolle · Position offen'],[10,'Termin / Angebot','wiederkehrende Rolle · Position offen'],[14,'Weitere Anlässe','Karten entfallen · Links optional']];
for(const [n,title,note] of removals){
 const li=el('li','removed-item');li.id='ccd-removed-'+n;li.dataset.source=String(n);const button=el('button','node',title);button.type='button';button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>mark([n]));button.addEventListener('focus',()=>mark([n]));button.addEventListener('pointerenter',()=>mark([n]));const meta=el('div','removed-meta');meta.append(sourceLink(n),el('span','',note));li.append(button,meta);$('#ccd-removed').append(li);
}
const svgNS='http://www.w3.org/2000/svg';
function svgEl(tag,attrs){const node=document.createElementNS(svgNS,tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);return node}
function drawConnections(){
 const diagram=$('#diagram'),svg=$('#connections'),bounds=diagram.getBoundingClientRect();if(!bounds.width)return;
 svg.setAttribute('viewBox',`0 0 ${bounds.width} ${bounds.height}`);svg.setAttribute('width',bounds.width);svg.setAttribute('height',bounds.height);svg.replaceChildren();
 const defs=svgEl('defs',{});for(const [name,color] of [['normal','#78938a'],['active','#075b68'],['removed','#b53b37']]){const marker=svgEl('marker',{id:'arrow-'+name,viewBox:'0 0 8 8',refX:7,refY:4,markerWidth:6,markerHeight:6,orient:'auto',markerUnits:'userSpaceOnUse'});marker.append(svgEl('path',{d:'M 1 1 L 7 4 L 1 7',fill:'none',stroke:color,'stroke-width':1.5}));defs.append(marker)}svg.append(defs);
 function connect(n,target,side,removed=false){
  const from=$('#current-'+n).getBoundingClientRect(),to=$('#'+target).getBoundingClientRect();const x1=(side==='ads'?from.left-2:from.right+2)-bounds.left,x2=(side==='ads'?to.right+3:to.left-3)-bounds.left,y1=from.top+from.height/2-bounds.top,y2=to.top+to.height/2-bounds.top,mid=(x1+x2)/2;
  const path=svgEl('path',{d:`M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`,class:'edge'+(removed?' removed-edge':''),'data-source':n,'data-target':target,'data-side':side,fill:'none','marker-end':'url(#arrow-'+(removed?'removed':'normal')+')'});svg.append(path);
 }
 adsFlow.forEach((content,i)=>content.source.forEach(n=>connect(n,'ads-'+(i+1),'ads')));
 for(const n of [8,10])connect(n,'ads-removed-'+n,'ads',true);
 ccdFlow.forEach((content,i)=>content.source.forEach(n=>connect(n,'ccd-'+(i+1),'ccd',i===6||n===14)));
 updateEdges();
}
function updateEdges(){document.querySelectorAll('.edge').forEach(path=>{const active=markedSources.includes(Number(path.dataset.source));path.classList.toggle('related',active);path.setAttribute('marker-end','url(#arrow-'+(active?'active':path.classList.contains('removed-edge')?'removed':'normal')+')');if(active)path.parentNode.append(path)})}
let drawPending=false;function scheduleDraw(){if(drawPending)return;drawPending=true;requestAnimationFrame(()=>{drawPending=false;drawConnections()})}
new ResizeObserver(scheduleDraw).observe($('#diagram'));window.addEventListener('resize',scheduleDraw);document.fonts.ready.then(scheduleDraw);scheduleDraw();
function crop(n,small){const panel=window.panelStructure.panels[n-1];const box=el('span','crop');box.style.aspectRatio=`1440 / ${panel.height}`;if(small)box.style.width=`min(100%, ${260*1440/panel.height}px)`;const img=el('img');img.src='./panelplan-page.jpg';img.alt=`Originalscreen B${pad(n)}: ${names[n-1]}`;img.loading='lazy';img.style.transform=`translateY(-${panel.y/window.panelStructure.height*100}%)`;box.append(img);return box}
function scores(i){const block=el('span','scores');for(const [label,value] of [['Google Ads',ratings[i].ads],['CCD',ccdRatings[i].value]]){const row=el('span','score');row.append(el('span','score-label',label),stars(value,label+' – eigene Teilbewertung'),el('span','score-value',`${value}/5`));block.append(row)}return block}
for(let i=0;i<15;i++){
 const n=i+1,card=el('details','screen-card');card.id='screen-'+n;card.dataset.source=String(n);
 const summary=el('summary');summary.setAttribute('aria-label',`B${pad(n)} ${names[i]} – Großansicht und Begründungen`);
 const heading=el('span','screen-heading');heading.append(el('span','screen-id','B'+pad(n)),el('span','screen-name',names[i]));
 const stage=el('span','screen-stage');stage.append(crop(n,true));summary.append(heading,stage,scores(i),el('span','open-label','Großansicht & Begründungen'));
 const full=el('div','screen-full'),toolbar=el('div','screen-toolbar'),close=el('button','close-screen','Großansicht schließen');close.type='button';close.addEventListener('click',()=>{card.open=false;summary.focus({preventScroll:true});card.scrollIntoView({block:'start'})});
 const back=el('a','','Zu den Abläufen ↑');back.href='#ablaeufe';toolbar.append(back,close);full.append(toolbar,crop(n,false));
 const reasons=el('div','reasons');for(const [label,key] of [['Beobachtung','observation'],['CCD-Begründung','reason'],['Vorschlag · offen','proposal'],['Offener Nachweis','evidence']]){const section=el('div');section.append(el('h3','',label),el('p','',ccdRatings[i][key]));reasons.append(section)}
 const criteria=el('dl','criteria');const criterionNames=['Fokus','Struktur','Konsistenz','Nutzen','Aufmerksamkeit','Vertrauen','Reibung'];const meanings={'+':'passend','±':'gemischt','−':'wesentlicher Konflikt','?':'unbekannt','–':'nicht zuständig'};
 criterionNames.forEach((name,k)=>{const group=el('div');group.append(el('dt','',name),el('dd','',meanings[ccdRatings[i].criteria[k]]));criteria.append(group)});
 const adsReason=el('section','ads-reason');adsReason.append(el('h3','','Google Ads · Teilbewertung'),el('p','',ratings[i].adsReason));
 full.append(el('p','assessment-date','Eigene Teilbewertungen · 18.11.2026 · keine Google-Note oder gemessene Wirkung'),adsReason,criteria,reasons);
 card.append(summary,full);card.addEventListener('toggle',()=>{if(card.open){document.querySelectorAll('.screen-card[open]').forEach(other=>{if(other!==card)other.open=false});mark([n]);requestAnimationFrame(()=>{if(card.open)card.scrollIntoView({block:'start'})})}});$('#screen-gallery').append(card);
}
function fitPreview(){
 const stage=$('#preview-stage'),box=stage.querySelector('.crop');if(!box||!previewId)return;
 const panel=window.panelStructure.panels[previewId-1];box.style.width=Math.max(0,Math.min(stage.clientWidth-24,(stage.clientHeight-24)*1440/panel.height))+'px';
}
function showPreview(n,group=[n]){
 const changed=previewId!==n,groupChanged=previewGroup.join(',')!==group.join(',');previewId=n;
 if(groupChanged){previewGroup=[...group];$('#preview-sources').replaceChildren(...group.map(id=>{const button=el('button','',`B${pad(id)}`);button.type='button';button.dataset.panel=String(id);button.setAttribute('aria-label',`Original B${pad(id)}: ${names[id-1]}`);button.addEventListener('click',()=>mark([id],group));return button}));}
 $('#preview-sources').hidden=group.length<2;$('#preview-sources').querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.panel)===n)));
 if(changed){$('#preview-title').textContent=`B${pad(n)} · ${names[n-1]}`;$('#preview-scores').replaceChildren(scores(n-1));$('#preview-stage').replaceChildren(crop(n,false));$('#preview-stage img').loading='eager';$('#preview-gallery').href='#screen-'+n;}
 $('#preview-previous').disabled=n===1;$('#preview-next').disabled=n===15;fitPreview();
}
$('#preview-previous').addEventListener('click',()=>mark([previewId-1]));$('#preview-next').addEventListener('click',()=>mark([previewId+1]));
$('#preview-gallery').addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;$('#screen-'+previewId).open=true;});
new ResizeObserver(fitPreview).observe($('#preview-stage'));
showPreview(1);
$('#clear').addEventListener('click',()=>mark([]));
const scroller=$('.comparison-scroll');
function scrollButtons(){const max=scroller.scrollWidth-scroller.clientWidth;$('#scroll-left').disabled=scroller.scrollLeft<2;$('#scroll-right').disabled=scroller.scrollLeft>=max-2}
$('#scroll-left').addEventListener('click',()=>scroller.scrollBy({left:-280,behavior:'auto'}));$('#scroll-right').addEventListener('click',()=>scroller.scrollBy({left:280,behavior:'auto'}));scroller.addEventListener('scroll',scrollButtons);window.addEventListener('resize',scrollButtons);scrollButtons();
$('#captured').textContent=new Intl.DateTimeFormat('de-DE',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Berlin'}).format(new Date(window.panelStructure.captured))+' Uhr';
function fromHash(){const match=location.hash.match(/^#(?:screen-|panel-)(\d+)$/);if(match&&Number(match[1])>=1&&Number(match[1])<=15){const n=Number(match[1]);mark([n]);if(location.hash.startsWith('#screen-'))requestAnimationFrame(()=>$('#screen-'+n).scrollIntoView({block:'start'}))}}
window.addEventListener('hashchange',fromHash);fromHash();
