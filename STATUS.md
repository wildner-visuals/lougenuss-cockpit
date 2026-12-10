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
