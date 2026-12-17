$(document).ready(function () {

  // KATZENBILD
  $("#katzenButton").click(async function () {

    $("#katzenErgebnis").text("Bild wird geladen...");

    try {
      const response = await fetch(
        "https://api.thecatapi.com/v1/images/search"
      );

      if (!response.ok) {
        throw new Error("API konnte nicht geladen werden");
      }

      const daten = await response.json();
      const bildUrl = daten[0].url;

      const bild = $("<img>")
        .attr("src", bildUrl)
        .attr("alt", "Zufälliges Katzenbild")
        .addClass("img-fluid rounded");

      $("#katzenErgebnis").empty().append(bild);

    } catch (error) {
      $("#katzenErgebnis").text(
        "Fehler beim Laden des Katzenbildes."
      );
    }

  });


  // BITCOIN-PREIS
  $("#bitcoinButton").click(async function () {

    $("#bitcoinErgebnis").text("Bitcoin-Preis wird geladen...");

    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,chf"
      );

      if (!response.ok) {
        throw new Error("HTTP-Fehler: " + response.status);
      }

      const daten = await response.json();

      const usd = daten.bitcoin.usd;
      const chf = daten.bitcoin.chf;

      $("#bitcoinErgebnis").html(
        "<p><strong>Bitcoin in USD:</strong> $ " +
        usd.toLocaleString("en-US") +
        "</p>" +
        "<p><strong>Bitcoin in CHF:</strong> CHF " +
        chf.toLocaleString("de-CH") +
        "</p>"
      );

    } catch (error) {
      console.error("Bitcoin-Fehler:", error);

      $("#bitcoinErgebnis").text(
        "Fehler: " + error.message
      );
    }

  });


  // WETTER ZÜRICH
  $("#wetterButton").click(async function () {

    const LAT = 47.3769;
    const LON = 8.5417;

    $("#wetterErgebnis").text("Wetter wird geladen...");

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=1&timezone=Europe/Zurich`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("HTTP-Fehler: " + response.status);
      }

      const daten = await response.json();

      const tmax = daten.daily.temperature_2m_max[0];
      const tmin = daten.daily.temperature_2m_min[0];
      const niederschlag = daten.daily.precipitation_sum[0];

      $("#wetterErgebnis").html(
        "<p><strong>Ort:</strong> Zürich, CH</p>" +
        "<p><strong>Heute:</strong></p>" +
        "<p>Höchsttemperatur: " + tmax + " °C</p>" +
        "<p>Tiefsttemperatur: " + tmin + " °C</p>" +
        "<p>Niederschlag: " + niederschlag + " mm</p>"
      );

    } catch (error) {
      console.error("Wetter-Fehler:", error);

      $("#wetterErgebnis").text(
        "Fehler beim Laden des Wetters: " + error.message
      );
    }

  });

  // GOOGLE BILDERSUCHE HUND
  $("#tierButton").click(function () {

    const suchbegriff = "Hund";

    const url =
      "https://www.google.com/search?tbm=isch&q=" +
      encodeURIComponent(suchbegriff);

    window.open(url, "_blank");

  });

});