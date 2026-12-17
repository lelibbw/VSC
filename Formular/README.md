
# future. – Digitales Bewerbungsportal

## Projektbeschreibung

future. ist ein digitales Bewerbungsformular
für Praktikantinnen und Praktikanten.

Das Ziel des Projekts ist es, den Bewerbungsprozess
zu digitalisieren und eine moderne, übersichtliche
und benutzerfreundliche Eingabemaske zu erstellen.

## Dateistruktur

future/
    index.html
    styles.css
    app.js
    README.md

## Verwendete Technologien

| Technologie | Verwendung |
|-------------|------------|
| HTML5 | Aufbau des Formulars |
| CSS3 | Gestaltung und Animationen |
| Bootstrap 5 | Layout und Formularelemente |
| Bootstrap Icons | Icons |
| JavaScript | Interaktivität und Validierung |

## Formularabschnitte

### 1. Persönliche Angaben

- Geschlecht
- Vorname
- Nachname
- Geburtsdatum

### 2. Adresse und Kontakt

- Strasse
- Hausnummer
- PLZ
- Ort
- E-Mail
- Handynummer
- Bevorzugte Kontaktaufnahme

### 3. Bewerbungsunterlagen

- Motivationsschreiben
- Lebenslauf als PDF
- Optionaler Portfolio-Link

### 4. Datenschutz

- Externer Link zu Beispiel-Datenschutzbestimmungen
- Zustimmung zu den Datenschutzbestimmungen
- Absende-Button mit Mail-Icon

## Gestaltung

Das Formular verwendet ein modernes und responsives
Design mit violetten Farbakzenten, abgerundeten
Eingabefeldern und übersichtlichen Abschnitten.

Die Feldgrössen wurden entsprechend dem erwarteten
Inhalt gewählt.

Beispielsweise benötigen PLZ und Hausnummer weniger
Platz als Strasse und Wohnort.

Auf mobilen Geräten passt sich das Layout automatisch
der Bildschirmgrösse an.

## Formularvalidierung

Die browserseitige Validierung erfolgt mit HTML5,
CSS, Bootstrap und ergänzendem JavaScript.

### HTML-Attribute

- required
- pattern
- minlength
- maxlength
- min
- max
- accept
- type

### CSS-Pseudoklassen

- :hover
- :focus
- :focus-visible
- :focus-within
- :checked
- :active
- :valid
- :invalid
- :user-valid
- :user-invalid

Ungültige Eingaben werden rot dargestellt.

Gültige Pflichtfelder werden nach Benutzerinteraktion
grün dargestellt.

## Zusatzfunktionen

- Dynamische Fortschrittsanzeige
- Live-Zeichenzähler für das Motivationsschreiben
- PDF-Dateiformatprüfung
- Maximale Dateigrösse von 5 MB
- Verhindern zukünftiger Geburtsdaten
- Visuelle Fehlermeldungen
- Erfolgsmeldung nach erfolgreicher Validierung
- Subtile Hover- und Focus-Animationen
- Unterstützung reduzierter Animationen

## Datenübermittlung

Das Formular ist für einen späteren POST-Request
vorbereitet.

Die eingegebenen Daten werden mithilfe von FormData
zusammengestellt.

Aktuell wird noch kein Endpoint verwendet.
Es werden keine Bewerbungsdaten gespeichert oder
an einen Server übermittelt.

Bei einer späteren Anbindung muss zusätzlich eine
serverseitige Validierung umgesetzt werden.

## Installation

1. Projektordner in Visual Studio Code öffnen.
2. Alle vier Dateien im selben Ordner speichern.
3. Die index.html mit Live Server öffnen.

Für Bootstrap und Bootstrap Icons wird eine
Internetverbindung benötigt.

## Quellen

- https://wiki.selfhtml.org/wiki/HTML/Tutorials/Formulare
- https://getbootstrap.com/docs/5.3/forms/overview/
- https://getbootstrap.com/docs/5.3/forms/validation/
- https://icons.getbootstrap.com/
- https://developer.mozilla.org/
