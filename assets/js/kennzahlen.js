/* Zahlenbänder (kjg-zahlen und Team-Seite): Zahlen zählen hoch, sobald das Band sichtbar ist.
   Team-Seite: Höhe des Bands merken, damit das Titelbild es genau an den unteren Bildschirmrand schiebt. */
KJG.beiBereit(() => {
  "use strict";
  const DAUER_MS = 1600;          // Gesamtdauer des Hochzählens
  const SICHTBAR_ANTEIL = 0.3;    // startet, wenn 30 % des Bands sichtbar sind

  const teamBand = document.querySelector(".hero-simple.short + .stats");
  if (teamBand) {
    const messen = () => document.documentElement.style.setProperty("--stats-h", teamBand.offsetHeight + "px");
    messen();
    window.addEventListener("resize", messen);
  }

  const zahlen = [...document.querySelectorAll(".stats .num")];
  const band = document.querySelector(".stats");
  if (!zahlen.length || !band || KJG.ruhig || !("IntersectionObserver" in window)) return;

  const sprache = KJG.en ? "en-US" : "de-DE";
  const hochzaehlen = (el) => {
    const text = el.textContent.trim();
    const ziel = parseInt(text.replace(/[.,\s]/g, ""), 10);
    if (!Number.isFinite(ziel) || /[^\d.,\s]/.test(text)) return;   // Spannen wie „8–12“ zählen nicht hoch
    const format = new Intl.NumberFormat(sprache, { useGrouping: /[.,]/.test(text) });
    // Verlauf: schnell am Anfang, dann immer langsamer. Gerundet statt abgeschnitten: der Endwert steht schon deutlich vor dem Ende da
    // und die Zahl bleibt nie auf „Ziel − 1“ hängen (sonst liest man z. B. 20 statt 21 Zelte)
    const start = performance.now();
    const schritt = (jetzt) => {
      const t = Math.min(1, (jetzt - start) / DAUER_MS);
      if (t >= 1) { el.textContent = text; return; }
      el.textContent = format.format(Math.round(ziel * (1 - Math.pow(1 - t, 3))));
      window.requestAnimationFrame(schritt);
    };
    el.textContent = format.format(0);
    window.requestAnimationFrame(schritt);
  };
  const beobachter = new IntersectionObserver((eintraege) => {
    if (!eintraege.some((e) => e.isIntersecting)) return;
    zahlen.forEach(hochzaehlen);
    beobachter.disconnect();
  }, { threshold: SICHTBAR_ANTEIL });
  beobachter.observe(band);
});
