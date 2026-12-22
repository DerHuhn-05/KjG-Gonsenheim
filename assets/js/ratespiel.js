/* Schätzfrage (kjg-ratespiel): Regler einstellen, „Auflösen“ zeigt die richtige Zahl mit Rückmeldung. */
KJG.beiBereit(() => {
  "use strict";
  const zahl = new Intl.NumberFormat(KJG.en ? "en-US" : "de-DE");
  document.querySelectorAll(".ratespiel").forEach((box) => {
    const ergebnis = box.querySelector(".rs-ergebnis");
    const sagen = (html) => { ergebnis.innerHTML = html; ergebnis.hidden = false; };
    const regler = box.querySelector(".rs-range"), wert = box.querySelector(".rs-wert"), los = box.querySelector(".rs-los");
    const mitte = Math.round((Number(regler.min) + Number(regler.max)) / 2 / Number(regler.step)) * Number(regler.step);
    regler.value = box.dataset.start || mitte;
    const zeigen = () => { wert.textContent = zahl.format(Number(regler.value)); regler.style.setProperty("--p", ((regler.value - regler.min) / (regler.max - regler.min) * 100) + "%"); };
    regler.addEventListener("input", zeigen); zeigen();
    los.addEventListener("click", () => {
      const tipp = Number(regler.value), soll = Number(box.dataset.loesung), abw = Math.abs(tipp - soll) / soll;
      const urteil = tipp === soll ? KJG.T("Volltreffer! 🎯", "Bullseye! 🎯") : abw <= 0.1 ? KJG.T("Fast genau!", "Almost exact!") : abw <= 0.3 ? KJG.T("Nicht schlecht!", "Not bad!") : KJG.T("Knapp daneben.", "Not quite.");
      regler.disabled = true; los.hidden = true;
      sagen(urteil + " " + KJG.T("Es sind ", "It is ") + "<strong>" + zahl.format(soll) + " " + box.dataset.einheit + "</strong>" + KJG.T(" (ihr habt " + zahl.format(tipp) + " getippt).", " (you guessed " + zahl.format(tipp) + ")."));
    });
  });
});
