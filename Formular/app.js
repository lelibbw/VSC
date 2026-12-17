

'use strict';


// ==========================================
// HTML-ELEMENTE AUSLESEN
// ==========================================

const form = document.getElementById('applicationForm');
const birthdate = document.getElementById('birthdate');
const motivation = document.getElementById('motivation');
const characterCount = document.getElementById('characterCount');
const cv = document.getElementById('cv');
const fileInfo = document.getElementById('fileInfo');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const contactError = document.getElementById('contactError');


// ==========================================
// GEBURTSDATUM VALIDIEREN
// ==========================================

// Heutiges Datum bestimmen

const today = new Date();

const year = today.getFullYear();

const month = String(
    today.getMonth() + 1
).padStart(2, '0');

const day = String(
    today.getDate()
).padStart(2, '0');


// Geburtsdatum darf nicht in der Zukunft liegen

birthdate.max = `${year}-${month}-${day}`;


// ==========================================
// MOTIVATIONSSCHREIBEN
// ==========================================

function validateMotivation() {

    const length = motivation.value.length;

    const trimmedLength = motivation.value.trim().length;


    // Aktuelle Zeichenanzahl anzeigen

    characterCount.textContent = `${length} / 2000`;


    // Mindestens 50 Zeichen verlangen

    if (length > 0 && trimmedLength < 50) {

        motivation.setCustomValidity(
            'Bitte schreibe mindestens 50 Zeichen.'
        );

    } else {

        motivation.setCustomValidity('');

    }


    // Zeichenzähler farblich anpassen

    characterCount.classList.toggle(
        'text-success',
        trimmedLength >= 50
    );

    characterCount.classList.toggle(
        'text-danger',
        length > 0 && trimmedLength < 50
    );

}


// Bei jeder Eingabe Zeichenzähler aktualisieren

motivation.addEventListener(
    'input',
    validateMotivation
);


// ==========================================
// PDF-DATEI VALIDIEREN
// ==========================================

function validateFile() {

    const file = cv.files[0];


    // Maximale Dateigrösse: 5 MB

    const maxSize = 5 * 1024 * 1024;


    // Vorherige Fehlermeldungen zurücksetzen

    cv.setCustomValidity('');

    fileInfo.textContent = '';

    fileInfo.classList.remove(
        'text-success',
        'text-danger'
    );


    // Prüfen, ob eine Datei ausgewählt wurde

    if (!file) {

        return;

    }


    // Dateiformat prüfen

    const isPDF =
        file.name.toLowerCase().endsWith('.pdf') &&
        (
            file.type === 'application/pdf' ||
            file.type === ''
        );


    // Ungültiges Dateiformat

    if (!isPDF) {

        const message =
            'Bitte lade ausschliesslich PDF-Dateien hoch.';

        cv.setCustomValidity(message);

        fileInfo.textContent = message;

        fileInfo.classList.add('text-danger');

        return;

    }


    // Dateigrösse überprüfen

    if (file.size > maxSize) {

        const message =
            'Die Datei darf maximal 5 MB gross sein.';

        cv.setCustomValidity(message);

        fileInfo.textContent = message;

        fileInfo.classList.add('text-danger');

        return;

    }


    // Leere Dateien verhindern

    if (file.size === 0) {

        const message = 'Die Datei ist leer.';

        cv.setCustomValidity(message);

        fileInfo.textContent = message;

        fileInfo.classList.add('text-danger');

        return;

    }


    // Gültige Datei anzeigen

    const size = (
        file.size / 1024 / 1024
    ).toFixed(2);

    fileInfo.textContent =
        `✓ ${file.name} · ${size} MB`;

    fileInfo.classList.add('text-success');

}


// Datei bei Auswahl überprüfen

cv.addEventListener(
    'change',
    validateFile
);


// ==========================================
// FORTSCHRITTSANZEIGE
// ==========================================

function updateProgress() {

    // Alle Pflichtfelder auswählen

    const requiredFields = form.querySelectorAll(
        'input[required], select[required], textarea[required]'
    );


    let total = 0;

    let completed = 0;


    // Radio-Gruppen nur einmal zählen

    const radioGroups = new Set();


    requiredFields.forEach(function (field) {

        if (field.type === 'radio') {

            if (radioGroups.has(field.name)) {

                return;

            }

            radioGroups.add(field.name);

            total++;


            // Prüfen, ob eine Kontaktart ausgewählt wurde

            const selected = Array.from(requiredFields)
                .some(item =>
                    item.name === field.name &&
                    item.checked
                );

            if (selected) {

                completed++;

            }

            return;

        }


        total++;


        // Gültige Pflichtfelder zählen

        if (field.validity.valid) {

            completed++;

        }

    });


    // Fortschritt in Prozent berechnen

    const progress = total
        ? Math.round((completed / total) * 100)
        : 0;


    // Fortschrittsbalken aktualisieren

    progressBar.style.width = progress + '%';

    progressBar.setAttribute(
        'aria-valuenow',
        progress
    );

    progressText.textContent = progress + ' %';


    // Fehlermeldung der Radio-Gruppe

    const contactSelected = form.querySelector(
        'input[name="contact"]:checked'
    );

    contactError.hidden =
        Boolean(contactSelected) ||
        !form.classList.contains('was-validated');

}


// ==========================================
// EVENTS BEI EINGABEN
// ==========================================

// Fortschritt bei jeder Eingabe aktualisieren

form.addEventListener('input', function () {

    updateProgress();

});


form.addEventListener('change', function () {

    updateProgress();

});


// ==========================================
// BOOTSTRAP-VALIDIERUNG
// ==========================================

// Bei ungültigen Eingaben nach Absendeversuch
// die Bootstrap-Validierung aktivieren.

form.addEventListener('invalid', function () {

    form.classList.add('was-validated');

    updateProgress();

}, true);


// ==========================================
// FORMULAR ABSENDEN / WEBHOOK
// ==========================================

form.addEventListener('submit', function (event) {

    // Zusätzliche Validierungen durchführen

    validateMotivation();

    validateFile();


    // Bootstrap-Validierung aktivieren

    form.classList.add('was-validated');


    // Fortschritt aktualisieren

    updateProgress();


    // Formular vollständig überprüfen

    if (!form.checkValidity()) {

        // Versand bei ungültigen Eingaben verhindern

        event.preventDefault();

        form.reportValidity();

        return;

    }


    // Gültige Formulare werden automatisch
    // per HTTP POST an Webhook.site gesendet.

    // Die Endpoint-URL befindet sich im
    // action-Attribut der index.html.

    // Der Browser zeigt anschliessend
    // die HTTP-Response des Servers an.

});


// ==========================================
// INITIALISIERUNG
// ==========================================

validateMotivation();

validateFile();

updateProgress();
