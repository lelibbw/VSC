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

});