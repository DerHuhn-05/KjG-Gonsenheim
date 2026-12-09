/* Impressum: Telefonnummer erst nach Klick auf „Ich bin kein Bot“ anzeigen (steht nicht im Klartext im Quelltext) */
(function () {
  "use strict";
  var teile = ["94+", "261", "242", "0684"];   // Zahlenteile rückwärts gespeichert
  var geladen = Date.now();
  var box = document.getElementById("tel-mensch");
  var falle = document.getElementById("tel-falle");
  var nummer = document.getElementById("tel-nummer");
  var pruefung = document.getElementById("tel-pruefung");
  if (!box || !falle || !nummer || !pruefung) return;
  box.addEventListener("change", function () {
    if (!box.checked) return;
    // einfache Bot-Prüfung: Honigtopf leer und mindestens 1,5 Sekunden seit dem Laden
    if (falle.value !== "" || Date.now() - geladen < 1500) { box.checked = false; return; }
    var n = teile.map(function (t) { return t.split("").reverse().join(""); });
    var a = document.createElement("a");
    a.href = "tel:" + n.join("");
    a.textContent = n[0] + " " + n[1] + " " + n[2] + n[3];
    nummer.replaceWith(a);
    pruefung.remove();
  });
})();
