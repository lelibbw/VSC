
# API Studio – Die Welt in Daten

## Projektbeschreibung

API Studio ist eine responsive Webapplikation,
welche verschiedene externe APIs miteinander
kombiniert und deren Daten benutzerfreundlich
darstellt.

Das Ziel des Projektes ist es, den Umgang mit
Bootstrap, JavaScript, jQuery, APIs und
DOM-Manipulationen zu erlernen.

## Funktionen

- Zufällige Katzenbilder anzeigen
- Aktuellen Bitcoin-Preis in USD und CHF abrufen
- Aktuelles Wetter für Zürich anzeigen
- 5-Tage-Wetterprognose visualisieren
- Fünf nächstgelegene Strom-Tankstellen anzeigen
- Ladestationen anhand einer PLZ suchen
- Interaktive Schweizer Karte anzeigen
- Karte anhand eines Ortes zentrieren
- Google-Bildersuche mittels GET-Request öffnen
- Dark Mode und Light Mode wechseln
- Aktuelles Datum und Uhrzeit anzeigen

## Verwendete Technologien

| Technologie | Verwendung |
|-------------|------------|
| HTML5 | Aufbau der Webseite |
| CSS3 | Individuelles Design |
| Bootstrap 5 | Responsives Layout |
| Bootstrap Icons | Icons |
| JavaScript | Logik und API-Abfragen |
| jQuery | Events und DOM-Manipulation |
| Highcharts | Wetterdiagramm |
| Leaflet | Interaktive Karte |
| Fetch API | HTTP-Requests |
| JSON | Datenaustausch |

## Dateistruktur

api-dashboard/
    index.html
    styles.css
    app.js
    README.md

## Wireframe

+------------------------------------------------------+
| API Studio                           Design wechseln |
+------------------------------------------------------+
|                                                      |
| Die Welt in Daten.                                   |
| Datum und Uhrzeit                                    |
|                                                      |
+------------------+-----------------+-----------------+
| Katzenbilder     | Bitcoin         | Wetter Zürich   |
|                  |                 |                 |
| Bild             | USD / CHF       | Wetterdaten     |
|                  |                 |                 |
| [Bild laden]     | [Preis abrufen] | [Wetter laden]  |
+------------------+-----------------+-----------------+
|                                                      |
| 5-Tage-Wetterdiagramm                                 |
|                                                      |
+--------------------------+---------------------------+
| Strom-Tankstellen        | Interaktive Karte         |
|                          |                           |
| [Winterthur]             | [Karte Zürich]            |
| [PLZ] [Suchen]           | [Ort] [Suchen]            |
|                          |                           |
| Liste der Ladestationen  | Karte                     |
+--------------------------+---------------------------+
|                                                      |
| Google-Bildersuche                                   |
| [Lieblingstier] [Bilder suchen]                       |
|                                                      |
+------------------------------------------------------+

Auf mobilen Geräten werden die Cards untereinander
angezeigt.

## Verwendete APIs

### The Cat API
https://api.thecatapi.com/v1/images/search

### CoinGecko
https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,chf

### Open-Meteo
https://open-meteo.com/

### Ladestationen
https://opendata.swiss/de/dataset/ladestationen-fuer-elektroautos

### GeoAdmin
https://api3.geo.admin.ch/index.html

### Google-Bildersuche
https://www.google.com/search

## Zusatzfeatures

Zusätzlich zu den Pflichtaufgaben wurden folgende
Funktionen implementiert:

- 5-Tage-Wetterdiagramm
- PLZ-Suche
- Ortssuche
- Dark Mode
- Live-Uhr
- Animationen beim Hover über Cards
- Ladeanzeigen
- Fehlerbehandlung

## Installation

1. Projektordner in Visual Studio Code öffnen.
2. Alle vier Dateien im selben Ordner speichern.
3. Live Server installieren.
4. Rechtsklick auf index.html.
5. Open with Live Server auswählen.

Eine Internetverbindung ist erforderlich.

## Funktionsweise

Beim Klick auf einen Button wird eine
JavaScript-Funktion ausgeführt.

Diese sendet mithilfe von fetch() einen
GET-Request an die entsprechende API.

Die empfangenen JSON-Daten werden verarbeitet
und mithilfe von jQuery im DOM angezeigt.

Die Ladestationen werden anhand ihrer Entfernung
per Luftlinie sortiert.

## Quellen

- https://getbootstrap.com/docs/5.3/
- https://developer.mozilla.org/
- https://jquery.com/
- https://www.highcharts.com/docs/
- https://leafletjs.com/
- https://open-meteo.com/
- https://opendata.swiss/
- https://api3.geo.admin.ch/
