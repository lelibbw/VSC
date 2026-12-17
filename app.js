
'use strict';

// ==========================================
// KONSTANTEN UND VARIABLEN
// ==========================================

// Koordinaten Zürich
const LAT = 47.3769;
const LON = 8.5417;

// Koordinaten Winterthur
const WINT_LAT = 47.4988;
const WINT_LON = 8.7237;

// API für Ladestationen
const CHARGE_URL =
    'https://data.geo.admin.ch/ch.bfe.ladestellen-elektromobilitaet/data/ch.bfe.ladestellen-elektromobilitaet.json';

let map;
let marker;
let stationCache;


// ==========================================
// ALLGEMEINE HILFSFUNKTIONEN
// ==========================================

// Daten von einer API abrufen
async function getJSON(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('HTTP ' + response.status);
    }

    return response.json();
}


// Fehlermeldung anzeigen
function errorMessage(target, error) {

    $(target).empty().append(
        $('<div>')
            .addClass('text-danger')
            .text(
                'Abruf fehlgeschlagen. Bitte erneut versuchen. (' +
                error.message + ')'
            )
    );
}


// Ladeanzeige und Fehlerbehandlung
async function run(button, target, action) {

    const btn = $(button);
    const old = btn.html();

    btn.prop('disabled', true);
    btn.text('Wird geladen …');

    $(target).text('Daten werden geladen …');

    try {

        await action();

    } catch (error) {

        errorMessage(target, error);

    } finally {

        btn.prop('disabled', false);
        btn.html(old);

    }
}


// ==========================================
// A) ZUFÄLLIGES KATZENBILD
// ==========================================

async function loadCat() {

    const url =
        'https://api.thecatapi.com/v1/images/search';

    const data = await getJSON(url);

    if (!data[0]?.url) {
        throw new Error('Kein Bild gefunden');
    }

    const img = $('<img>')
        .addClass('cat-photo')
        .attr({
            src: data[0].url,
            alt: 'Zufälliges Katzenbild'
        });

    img.on('error', function () {

        errorMessage(
            '#catResult',
            new Error('Bild nicht verfügbar')
        );

    });

    $('#catResult').empty().append(img);
}


// ==========================================
// B) BITCOIN-PREIS IN USD UND CHF
// ==========================================

async function loadBitcoin() {

    const url =
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,chf';

    const data = await getJSON(url);

    const bitcoin = data.bitcoin;

    const box = $('#btcResult').empty();

    for (const currency of ['USD', 'CHF']) {

        const price = bitcoin?.[currency.toLowerCase()];

        if (!Number.isFinite(price)) {
            throw new Error('Kurs fehlt');
        }

        const formattedPrice =
            new Intl.NumberFormat('de-CH', {
                style: 'currency',
                currency: currency
            }).format(price);

        box.append(

            $('<div>')
                .addClass('small text-body-secondary')
                .text(currency),

            $('<div>')
                .addClass('metric mb-2')
                .text(formattedPrice)

        );
    }

    box.append(

        $('<small>').text(
            'Abgerufen: ' +
            new Date().toLocaleTimeString('de-CH')
        )

    );
}


// ==========================================
// C) AKTUELLES WETTER IN ZÜRICH
// ==========================================

async function loadWeather() {

    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&hourly=temperature_2m,precipitation&forecast_days=5&timezone=Europe/Zurich`;

    const data = await getJSON(url);

    const box = $('#weatherResult').empty();

    // Aktuelle Temperatur
    box.append(

        $('<div>')
            .addClass('metric')
            .text(data.current.temperature_2m + ' °C aktuell')

    );

    // Weitere Wetterwerte
    const values = [

        [
            'Maximum',
            data.daily.temperature_2m_max[0] + ' °C'
        ],

        [
            'Minimum',
            data.daily.temperature_2m_min[0] + ' °C'
        ],

        [
            'Niederschlag heute',
            data.daily.precipitation_sum[0] + ' mm'
        ]

    ];

    for (const [label, value] of values) {

        box.append(

            $('<div>')
                .addClass('d-flex justify-content-between gap-2')
                .append(
                    $('<span>').text(label),
                    $('<strong>').text(value)
                )

        );
    }

    // Zusatzaufgabe: Wetterdiagramm anzeigen
    showWeatherChart(data);
}


// ==========================================
// ZUSATZAUFGABE: HIGHCHARTS
// 5-TAGE-WETTERPROGNOSE
// ==========================================

function showWeatherChart(data) {

    $('#forecastSection').prop('hidden', false);

    Highcharts.chart('forecast', {

        chart: {
            backgroundColor: 'transparent'
        },

        title: {
            text: null
        },

        xAxis: {

            categories: data.hourly.time.map(
                time => time.slice(5).replace('T', ' ')
            ),

            tickInterval: 12
        },

        yAxis: [

            {
                title: {
                    text: 'Temperatur (°C)'
                }
            },

            {
                title: {
                    text: 'Niederschlag (mm)'
                },

                min: 0,
                opposite: true
            }

        ],

        tooltip: {
            shared: true
        },

        series: [

            {
                name: 'Temperatur',
                type: 'spline',
                color: '#6555d9',
                data: data.hourly.temperature_2m,

                tooltip: {
                    valueSuffix: ' °C'
                }
            },

            {
                name: 'Niederschlag',
                type: 'column',
                color: '#82b9ed',
                yAxis: 1,
                data: data.hourly.precipitation,

                tooltip: {
                    valueSuffix: ' mm'
                }
            }

        ],

        credits: {
            text: 'Open-Meteo',
            href: 'https://open-meteo.com/'
        }

    });
}


// ==========================================
// D) STROM-TANKSTELLEN
// ==========================================

// Entfernung zwischen zwei Koordinaten berechnen
// Haversine-Formel

function distance(lat1, lon1, lat2, lon2) {

    const rad = number => number * Math.PI / 180;

    const a =

        Math.sin(rad(lat2 - lat1) / 2) ** 2 +

        Math.cos(rad(lat1)) *
        Math.cos(rad(lat2)) *
        Math.sin(rad(lon2 - lon1) / 2) ** 2;

    return 6371 * 2 * Math.asin(
        Math.sqrt(Math.min(1, a))
    );
}


// Daten einer Ladestation vereinheitlichen

function normalizeStation(station) {

    const address =
        station.Address ||
        station.address ||
        {};

    const geo =
        station.GeoCoordinates?.Google ||
        station.GeoCoordinates?.DecimalDegree ||
        station.coordinates ||
        {};

    const parts = typeof geo === 'string'
        ? geo.trim().split(/[ ,]+/)
        : [];

    let lat = Number(
        geo.Latitude ??
        geo.latitude ??
        geo.lat ??
        parts[0]
    );

    let lon = Number(
        geo.Longitude ??
        geo.longitude ??
        geo.lon ??
        parts[1]
    );

    // Falls die Koordinaten vertauscht sind
    if (lat > 5 && lat < 11 && lon > 45 && lon < 48) {

        [lat, lon] = [lon, lat];

    }

    return {

        lat: lat,

        lon: lon,

        name:
            station.ChargingStationName ||
            station.OperatorName ||
            station.name ||
            'Ladestation',

        street: [
            address.Street,
            address.HouseNum ?? address.HouseNumber
        ].filter(Boolean).join(' '),

        city: [
            address.PostalCode,
            address.City
        ].filter(Boolean).join(' ')

    };
}


// Ladestationen aus JSON-Datei abrufen

async function getStations() {

    // Bereits geladene Daten wiederverwenden
    if (stationCache) {
        return stationCache;
    }

    const data = await getJSON(CHARGE_URL);

    const records = Array.isArray(data)
        ? data
        : data.EVSEData ??
          data.EVSEDataRecords ??
          data.EVSEDataRecord;

    const raw = Array.isArray(records)
        ? records.flatMap(
            record => record.EVSEDataRecord ?? [record]
        )
        : records?.EVSEDataRecord;

    if (!Array.isArray(raw)) {

        throw new Error('Unbekanntes Datenformat');

    }

    stationCache = raw
        .map(normalizeStation)
        .filter(station =>

            Number.isFinite(station.lat) &&
            Number.isFinite(station.lon) &&

            station.lat > 45 &&
            station.lat < 48 &&

            station.lon > 5 &&
            station.lon < 11

        );

    if (!stationCache.length) {

        stationCache = null;

        throw new Error(
            'Keine gültigen Koordinaten gefunden'
        );
    }

    return stationCache;
}


// Fünf nächstgelegene Ladestationen anzeigen

async function loadCharging(lat, lon, location) {

    const allStations = await getStations();

    const seen = new Set();

    const nearest = allStations

        // Entfernung berechnen
        .map(station => ({

            ...station,

            km: distance(
                lat,
                lon,
                station.lat,
                station.lon
            )

        }))

        // Nach Entfernung sortieren
        .sort((a, b) => a.km - b.km)

        // Doppelte Standorte entfernen
        .filter(station => {

            const key =
                `${station.lat.toFixed(4)},${station.lon.toFixed(4)}`;

            if (seen.has(key)) {
                return false;
            }

            seen.add(key);

            return true;

        })

        // Nur die ersten fünf Ergebnisse
        .slice(0, 5);


    const box = $('#chargeResult').empty();

    box.append(

        $('<strong>')
            .text('In der Nähe von ' + location),

        $('<div>')
            .addClass('small text-body-secondary')
            .text('Entfernung per Luftlinie')

    );


    // Ergebnisse im HTML anzeigen
    nearest.forEach((station, index) => {

        box.append(

            $('<div>')
                .addClass('station')
                .append(

                    $('<strong>').text(
                        (index + 1) + '. ' + station.name
                    ),

                    $('<div>').text(
                        station.street + ' ' + station.city
                    ),

                    $('<span>')
                        .addClass('text-body-secondary small')
                        .text(station.km.toFixed(2) + ' km')

                )

        );
    });
}


// ==========================================
// ZUSATZAUFGABE: PLZ- UND ORTSSUCHE
// ==========================================

async function findPlace(
    query,
    origins = 'zipcode,gg25'
) {

    const params = new URLSearchParams({

        searchText: query,
        type: 'locations',
        origins: origins,
        sr: '4326',
        limit: '1'

    });

    const url =
        'https://api3.geo.admin.ch/rest/services/api/SearchServer?' +
        params;

    const data = await getJSON(url);

    const result = data.results?.[0]?.attrs;

    if (
        !result ||
        !Number.isFinite(Number(result.lat)) ||
        !Number.isFinite(Number(result.lon))
    ) {

        throw new Error('Ort nicht gefunden');

    }

    return {

        lat: Number(result.lat),

        lon: Number(result.lon)

    };
}


// ==========================================
// E) KARTENAUSSCHNITT MIT LEAFLET
// ==========================================

function showMap(lat, lon, name) {

    // Kartenbereich sichtbar machen
    $('#map').prop('hidden', false);

    // Karte beim ersten Aufruf erstellen
    if (!map) {

        map = L.map('map');

        L.tileLayer(

            'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/{z}/{x}/{y}.jpeg',

            {
                attribution: '© swisstopo',
                maxZoom: 18
            }

        ).addTo(map);

    }

    // Karte auf gewünschte Koordinaten zentrieren
    map.setView([lat, lon], 13);

    map.invalidateSize();

    // Alten Marker entfernen
    if (marker) {
        marker.remove();
    }

    // Neuen Marker hinzufügen
    marker = L.marker([lat, lon])
        .addTo(map)
        .bindPopup(
            $('<span>').text(name)[0]
        )
        .openPopup();

    $('#mapStatus').text(
        'Kartenausschnitt: ' + name
    );
}


// ==========================================
// EVENT-HANDLING MIT JQUERY
// ==========================================

$(function () {

    // Katzenbild laden
    $('#catBtn').on('click', function () {

        run(
            '#catBtn',
            '#catResult',
            loadCat
        );

    });


    // Bitcoin-Preis laden
    $('#btcBtn').on('click', function () {

        run(
            '#btcBtn',
            '#btcResult',
            loadBitcoin
        );

    });


    // Wetter laden
    $('#weatherBtn').on('click', function () {

        run(
            '#weatherBtn',
            '#weatherResult',
            loadWeather
        );

    });


    // Ladestationen in Winterthur
    $('#chargeBtn').on('click', function () {

        run(
            '#chargeBtn',
            '#chargeResult',
            () => loadCharging(
                WINT_LAT,
                WINT_LON,
                'Winterthur'
            )
        );

    });


    // Ladestationen anhand PLZ suchen
    $('#zipForm').on('submit', function (event) {

        event.preventDefault();

        const zip = $('#zip').val().trim();

        run(
            '#zipForm button',
            '#chargeResult',

            async function () {

                const place = await findPlace(
                    zip,
                    'zipcode'
                );

                await loadCharging(
                    place.lat,
                    place.lon,
                    zip
                );
            }
        );

    });


    // Karte von Zürich anzeigen
    $('#mapBtn').on('click', function () {

        run(
            '#mapBtn',
            '#mapStatus',

            () => showMap(
                LAT,
                LON,
                'Zürich'
            )
        );

    });


    // Karte anhand eines Ortes zentrieren
    $('#placeForm').on('submit', function (event) {

        event.preventDefault();

        const place = $('#place').val().trim();

        run(
            '#placeForm button',
            '#mapStatus',

            async function () {

                const result = await findPlace(place);

                showMap(
                    result.lat,
                    result.lon,
                    place
                );
            }
        );

    });


    // ======================================
    // GET-REQUEST: GOOGLE-BILDERSUCHE
    // ======================================

    $('#animalForm').on('submit', function (event) {

        event.preventDefault();

        const animal = $('#animal').val().trim();

        const params = new URLSearchParams({

            q: animal,
            tbm: 'isch'

        });

        const url =
            'https://www.google.com/search?' + params;

        window.open(
            url,
            '_blank',
            'noopener,noreferrer'
        );

    });


    // ======================================
    // ZUSATZFEATURE: DARK MODE
    // ======================================

    $('#theme').on('click', function () {

        const root = $('html');

        const currentTheme = root.attr('data-bs-theme');

        if (currentTheme === 'dark') {

            root.attr('data-bs-theme', 'light');

            $('#theme').html(
                '<i class="bi bi-moon-stars"></i> Dark Mode'
            );

        } else {

            root.attr('data-bs-theme', 'dark');

            $('#theme').html(
                '<i class="bi bi-sun"></i> Light Mode'
            );

        }

    });


    // ======================================
    // ZUSATZFEATURE: LIVE-UHR
    // ======================================

    function clock() {

        const date = new Date();

        $('#clock').text(

            date.toLocaleString('de-CH', {

                timeZone: 'Europe/Zurich',
                dateStyle: 'full',
                timeStyle: 'medium'

            })

        );
    }

    // Uhr beim Öffnen der Webseite anzeigen
    clock();

    // Uhr jede Sekunde aktualisieren
    setInterval(clock, 1000);

});
