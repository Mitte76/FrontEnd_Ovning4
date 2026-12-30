# SmartParking Admin

En responsiv administrationsdashboard för SmartParking, byggd som en statisk frontendövning i HTML, CSS och JavaScript.

## Funktioner

- Översikt över dagens intäkter, beläggning och antal felanmällda rutor
- Tabell med senaste parkeringsaktivitet
- Lista över aktuella felanmälningar
- Möjlighet att lägga till nya felanmälningar
- Bekräftelsemodal för att markera felanmälningar som åtgärdade
- Responsiv navigering med mobilmeny
- Mörkt tema, tangentbordsfokus och stöd för skärmläsare

## Teknisk stack

- HTML5
- CSS3
- JavaScript
- [Bootstrap 5.3](https://getbootstrap.com/)

Bootstrap finns lokalt i `assets/`, så projektet kräver ingen internetuppkoppling för att ladda biblioteket. Projektet innehåller inga backend-tjänster eller databasfunktioner.

## Så kör du projektet

1. Klona eller ladda ner projektet.
2. Öppna `index.html` i en webbläsare.

För en enklare lokal utvecklingsmiljö kan du exempelvis starta en statisk server i projektmappen:

```powershell
python -m http.server 8000
```

Öppna sedan `http://localhost:8000` i webbläsaren.

## Projektstruktur

```text
FrontEnd_Ovning4/
├── index.html
├── styles.css
├── script.js
├── README.md
├── assets/
├── Övning/
└── Exempel/
```

## Bilder

### Desktop

![SmartParking-administration i desktopvy](assets/smartparking-desktop.png)

### Mobil med öppen meny

![SmartParking-administration i mobilvy med meny](assets/smartparking-mobile-menu.png)

### Mobil utan meny

![SmartParking-administration i mobilvy utan meny](assets/smartparking-mobile.png)

## Demonstrationsdata

Felanmälningar läggs endast till i webbläsarens minne. Ändringar sparas inte och försvinner när sidan laddas om.
