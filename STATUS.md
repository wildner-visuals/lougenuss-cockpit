# Status: Lougenuss-Cockpit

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
- Offen: Einstellung „Mahnfrist“ wird nirgends ausgewertet. Summen in Listen sind ohne Umsatzsteuer, falls Kleinunternehmer ausgeschaltet ist.
