$(document).ready(function () {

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

});