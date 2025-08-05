# FIBS Fortbildungsportal - Lokale Version

## Struktur
```
FIBS/
├── index.html          # Hauptseite
├── styles.css          # Alle Styles
├── script.js           # JavaScript Funktionalität
├── themes.js           # Netflix-artige Themenseiten (ausgelagert)
├── images/            # Platzhalter für Bilder
├── modals/           # Modal-Dialoge für Themenseiten
│   ├── ki-unterricht.html
│   ├── lehrergesundheit.html
│   ├── mathematik-digital.html
│   └── weitere...
└── README.md          # Diese Datei
```

## Features
- ✅ **Netflix-artige Themenseiten** - Kompakte Kacheln mit horizontalem Scrollen
- ✅ **Animierte "Alle Themenwelten" Erweiterung** - Smooth Loading neuer Kategorien
- ✅ **Professionelle Listendarstellung** - Übersichtlich und elegant
- ✅ **Aufklappbare Details** - Titel und Button sichtbar, Details auf Wunsch
- ✅ **ONLINE/PRÄSENZ Toggle-Switch** - Wechsel zwischen Online- und Präsenz-Kursen
- ✅ **Dynamische Filter** - Format/Fach, DigCompEdu Bavaria, Anbieter
- ✅ **Live-Suche** - Sofortige Filterung beim Tippen
- ✅ **16 Beispielkurse** - 8 Online, 8 Präsenz mit realistischen Titeln
- ✅ **"Jetzt Buchen" → "Zum Kurs"** - Buchungsfunktionalität für Online-Kurse
- ✅ **Responsive Design** - Optimiert für alle Bildschirmgrößen
- ✅ **Kompakte Featured Cards** oben
- ✅ **Performance-optimiert** - Keine verschwindenden Elemente beim Scrollen
- ✅ **Modularer Aufbau** - Themenseiten in separate themes.js ausgelagert

## Design & UX

### Listendarstellung
- **Kompakte Zeilen**: Nur Titel und wichtigste Infos sichtbar
- **Aufklappbar**: "Details" Button zum Erweitern
- **Farbkodierte Tags**: Format/Fach, DigCompEdu, Anbieter
- **Hover-Effekte**: Subtile Interaktionsfeedbacks

### Online-Kurse Layout
```
[Titel] [Format-Tag] [DigCompEdu-Tag] [Details ▼] [Jetzt Buchen]
```

### Präsenz-Kurse Layout  
```
[Titel] [Fach-Tag] [Anbieter-Tag] [DigCompEdu-Tag] [Details ▼]
```

### Aufgeklappte Details
- Beschreibungstext
- Termininformationen in Box
- Schlichtes, professionelles Design

## Bilder
- Verwendet lizenzfreie Unsplash-Bilder
- Zentrierte Unicode-Symbole (🎙️ 💻 🚴 🧠) über den Bildern
- Keine lokalen Bild-Dateien nötig

## Verwendung
1. Datei `index.html` in einem Browser öffnen
2. Alle Dateien sind voneinander getrennt (HTML/CSS/JS)
3. **themes.js** enthält die Netflix-artigen Themenseiten (modular)
4. Responsive Design funktioniert auf allen Bildschirmgrößen

## Themenseiten
- **Trending** und **Neu** werden initial angezeigt
- "Alle Themenwelten entdecken" lädt 3 weitere Kategorien mit Animation:
  - 🔬 MINT & Naturwissenschaften
  - 🗣️ Sprachen & Kommunikation  
  - 🏫 Schulentwicklung & Führung
- Alle Kacheln verlinken auf vorhandene Modal-Dialoge
- Horizontales Scrollen durch viele Kacheln pro Kategorie

## Nächste Schritte
- Echte Bilder hinzufügen
- UX-Verbesserungen implementieren
- Weitere Funktionalitäten nach Bedarf

## Technische Details
- Vanilla HTML5/CSS3/JavaScript
- CSS Grid und Flexbox für Layout
- Intersection Observer API für Animationen
- Mobile-first responsive Design