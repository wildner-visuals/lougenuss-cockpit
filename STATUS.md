## 25. Dezember 2026: Verbesserungslauf (Branch claude/verbesserungen, noch nicht live)
- Lange Namen umbrechen; Rechnungsbogen passt auf 390 px; Kreuz bei den Stunden ist klein; Support-Knopf wird nicht mitgedruckt; zurück auf „Offen“ löscht das Zahlungsdatum.
- Warum: Fehler aus dem Test mit erfundenen Daten in Handygröße. Nicht am iPhone geprüft. Vor dem Live-Gehen `VERSION` in `sw.js` erhöhen.

## 22.12.2026 abends: Lebender Hintergrund
- Neu: `szene.js` (gemeinsamer Baustein aus `_gemeinsam`), Motiv: Blüten und Puderzucker. Warum: Julius wollte alle Apps und Websites schöner, mit Animation im Hintergrund; jede soll ein eigenes, passendes Motiv haben.
- 30 Bilder pro Sekunde, Pause beim Scrollen und im Hintergrund, Standbild bei „Bewegung reduzieren“. Warum: Akku und Lesbarkeit.
- Roter Kasten um das Passwort-Auge entfernt.
- Geprüft am Mac (headless, hell und dunkel, erfundene Daten). Nicht geprüft: iPhone, Akkuverbrauch, angemeldete Ansicht mit echten Daten.

# Status: Lougenuss-Cockpit

## 22. Dezember 2026 (v28): Mehrwertsteuer einstellbar
- Neu: Satz unter „Einstellungen“ (ohne Eingabe 19 %). Jedes neue Angebot und jede neue Rechnung speichert seinen Satz (Feld `mwst`); ältere ohne Feld bleiben bei 19 %. „In Rechnung umwandeln“ übernimmt den Satz des Angebots.
- Warum: Julius will den Satz selbst wählen; Kuchen sind oft 7 %.
- Offen: ein Satz je Beleg, nicht je Zeile. Der Schalter „Kleinunternehmer“ wirkt wie bisher auf alle Belege, auch alte.

## 22. Dezember 2026 (v27): tiefe Prüfung
- Behoben: Speichern ohne Name oder Datum war möglich (Rechnung ohne Datum zeigte kaputtes Fälligkeitsdatum). Zeilen mit Preis ohne Namen wurden still verworfen. Ein Doppeltipp nach „In Rechnung umwandeln“ markierte die neue Rechnung gleich als bezahlt. Bei vollem Speicher stand trotzdem „Gespeichert“. Der Erinnerungstext nannte ohne Kleinunternehmer den Netto-Betrag. Rechnungszeilen ergaben teils 1 Cent neben der Summe.
- Neu: Nachfrage vor dem Verwerfen ungespeicherter Eingaben, Warnung bei doppelter Rechnungsnummer, verpasste Lieferungen (14 Tage) auf „Heute“. Warum: nichts geht unbemerkt verloren.
- Offen: USt ist fest auf 19 % (Kuchen sind meist 7 %), bitte mit der Steuerberatung klären, bevor Kleinunternehmer ausgeschaltet wird. Listen-Summen weiterhin netto. Nicht am iPhone geprüft.

## 21. Dezember 2026 (v25): neues Logo
- Symbole der App (Favicon, Apple-Touch-Icon, 192 und 512) und der Kopf der Anmeldung (`kopf.svg`) zeigen das Logo von Julius. Das alte Bild mit Verlauf ist ersetzt.
- Warum: Julius hat das Logo vorgegeben. Die Kopie in Jarvis (`Apps/Jarvis/apps/lougenuss`) wird mit `apps-holen.py` aktualisiert.
- Service Worker VERSION v25, damit die neuen Symbole ankommen.

## 18. Dezember 2026 (v17)
- Die App öffnet immer auf „Heute“ (erste Leiste): heutige Termine und Lieferungen, offene Punkte von früher, überfällige Zahlungen, neue Anfragen. Beim Zurückkehren in die App wieder „Heute“, außer ein Formular ist offen. Warum: Julius will beim Öffnen zuerst sehen, was heute ansteht.
- Das bisherige Übersichts-Dashboard (Kacheln, 14-Tage-Termine, Material) ist über „Dashboard“ auf der Heute-Seite erreichbar.
- Offen: auf dem echten iPhone nicht getestet. Die Anzeige „Heute“ ist nur mit erfundenen Daten geprüft.

## 18. Dezember 2026 (v14)
- Umsatz je Monat als Diagramm in der Auswertung. Warum: Jahreszahl allein zeigt keine Spitzen.
- Offen: nicht auf dem echten iPhone getestet.

Stand: 10.12.2026 (Version 1 mit drei Design-Runden plus Optik-Durchgang, Service Worker v9)

## Version 1 (live, lokal im Browser)
- Übersicht mit offenen Zahlungen, Terminen, Anfragen und Material-Warnungen
- Projekte mit Zutaten, Stunden, Kalkulation (Aufschlag), Planer, Fotos, Rezept-Verknüpfung
- Angebote und Rechnungen: aus dem Projekt übernehmen, in Rechnung umwandeln, als bezahlt markieren, drucken oder als PDF sichern
- Offene Posten mit Erinnerungstext zum Kopieren
- Planer nach Tagen, mit Erledigt-Haken
- Rezepte, Material mit Mindestbestand, Anfragen (in Projekt umwandeln), Galerie (Freigabe pro Foto)
- Auswertung pro Jahr mit CSV-Export; Einstellungen für Firma, Stundensatz, Aufschlag, Zahlungsziel, Kleinunternehmer
- Backup als JSON

## Offen (nicht blockierend)
- Daten liegen nur auf diesem Gerät. Sync über Supabase kann später kommen, wenn Lou ein eigenes Konto bekommt.
- Kleinunternehmer-Hinweis und Steuer-Angaben vor dem ersten echten Rechnungsversand von Lou prüfen lassen.
- Die Anfrage-Formular-Funktion auf der Lougenuss-Webseite ist noch nicht verbunden.

## Design-Runden
- Runde 1: Akzente, Kacheln, Buttons, Rechnungskopf mit Farbstreifen
- Runde 2: Abstände, Fokus-Stil, Planer-Zeilen, Kacheln
- Runde 3: Hintergrund, Formular-Feinschliff, Startzeile für neue Projekte
- Hinweis: Schriften Jost und Cormorant sind nur als Namen hinterlegt (keine Dateien geladen, keine CDN). Es greift die Systemschrift.

## Optik-Durchgang 10.12.2026
- Sanfte Seitenwechsel (gestaffelt), Erfolgsanimation beim Abhaken im Planer, Tipp-Flächen ab 44 px
- Anmeldefenster im warmen App-Design (per style.css, cloud.js unverändert)
- Support-Fenster (`hilfe.js` aus `_gemeinsam`) und Neuigkeiten-Fenster (`news.js`, NEWS_ID 2026-12-10-optik)

## Änderung 17.12.2026 (SW v12)
- `groesse.js` + `mengen.js` (Kopie aus Kochbuch-App): Rezepte auf andere Formen umrechnen. Grund für den Rechenweg über die Grundfläche: Bei gleicher Höhe wächst der Teig mit der Fläche, nicht mit dem Durchmesser. Etagen werden addiert. Neues Feld `rezepte[].groesse`.
- `kalender.js` (aus `_gemeinsam`): Planer-Termine und Lieferungen in den Handy-Kalender, ohne Server. Neues Feld `zeit` bei Planer und Projekt. Erneutes Übergeben nutzt dieselbe Termin-Kennung.
- Behoben: „1.250,50“ wurde als 1,25 gelesen; nach Mitternacht galt noch das Datum vom Vortag; überfällige Aufgaben fehlten auf der Übersicht; Planer-Einträge ließen sich nicht bearbeiten; der Text bei „Alle Daten löschen“ verschwieg die Cloud.
- Optik: Linien-Symbole statt Emojis, Systemschriften passend zum Stil, dunklere Knöpfe für besseren Kontrast.
- Offen: Summen in Listen sind ohne Umsatzsteuer, falls Kleinunternehmer ausgeschaltet ist.

## Optik-Runde 2, 17.12.2026 (SW v13)
- Neues App-Symbol und Anmelde-Kopfbild: Blüte mit L wie auf der Website, auf Terrakotta statt Dunkelrot, damit man App und Website auf dem Handy unterscheidet. Das alte L war klein und hatte durchsichtige Ecken.
- „Mahnfrist“ wird ausgewertet: Überfällige Rechnungen stehen auf der Übersicht über den Terminen. Vor Ablauf der Frist steht dort „Erinnern ab …“, danach der Knopf „Erinnerungstext kopieren“ (auch in der Rechnung). Es wird nichts verschickt. 0 Tage heißt: ab dem ersten Tag Verzug. Vorbild geprüft: QuickBooks und Autobooks (überfällig als eigener Zustand, Hinweis nur wenn nötig).
- Offen: Das Cockpit merkt sich nicht, ob schon erinnert wurde. Das wäre eine neue Funktion.
- Dunkle Ansicht folgt dem Handy. Der Rechnungsbogen bleibt weiß, weil er so gedruckt wird.
- Ein Terrakotta (#B5563A) statt zwei, weil Weiß auf dem helleren schlecht lesbar war. Termine ohne Kasten im Kasten, Plus und Minus beim Material als runde Knöpfe.
- Getestet mit erfundenen Daten. Nicht getestet: echtes iPhone, Ausdruck auf Papier.

## Heute einstellen, 19.12.2026 (SW v19)
- Einstellungen → Heute: drei Schalter (Noch offen von früher, Überfällige Zahlungen, Neue Anfragen) steuern, was auf „Heute“ erscheint. Knopf „Heute einstellen“ direkt auf der Heute-Seite. Grund: Julius fand die Heute-Einstellungen nicht. Start auf „Heute“ war schon in v17 drin.
- Offen: Termine und Lieferungen von heute bleiben immer sichtbar (kein Schalter).
- Nicht im Browser geprüft, nur Syntax-Check.

## Heute schlauer, 19.12.2026 (SW v20)
- Reihenfolge auf „Heute“: erst überfällige Zahlungen, dann offen von früher, dann heute. Bei einem freien Tag steht ein kurzer Hinweis statt leerer Karten. Grund: Das Dringende soll zuerst auffallen.
- Offen: Kein Schalter für die Termine von heute (Heute-Karte bleibt immer).
- Nur Syntax-Check, nicht im Browser geprüft.

## Schalter Termine heute, 19.12.2026 (SW v21)
- Neuer Schalter „Termine und Lieferungen von heute“ unter Einstellungen → Heute. Ist er aus, verschwindet die Heute-Karte. Grund: Julius wollte die Schalter für alle Karten.
- Nur Syntax-Check, nicht im Browser geprüft.

## Umzug zurückgenommen, 19.12.2026 (SW v23)
- Der Umzug auf Gruppen (v22) ist zurückgenommen: Das Cockpit bleibt beim Login mit Pan und Tinkerbell (`cloud.js`). Julius: lass es mit Pan und Tinkerbell. Die Heute-Einstellungen (v19 bis v21) bleiben.
- Kein Heute-Eintrag fürs Cockpit, weil die Daten nicht in der allgemeinen Gruppe liegen.

## 21.12.2026 Feinschliff-Durchgang
- Knöpfe reagieren beim Antippen, sauberere Überschriften, sichtbarer Tastaturfokus; wo vorhanden: Support/Account scrollen mit statt zu verdecken, Anmelde-Tor in App-Farbe mit Symbol. Warum: Julius wollte alle Apps schöner und feiner. Geprüft: Mac (headless, erfundene Daten), nicht am iPhone.
