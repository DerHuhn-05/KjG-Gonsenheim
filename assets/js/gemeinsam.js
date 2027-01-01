/* =====================================================================
   Gemeinsame Helfer für alle Skripte der Website (wird vor allen anderen Skripten geladen)
   Jede Funktion der Seite liegt in einer eigenen kleinen Datei (kopfzeile.js, slider.js, karte.js …)
   und nutzt von hier nur, was sie braucht.
   ===================================================================== */
window.KJG = (function () {
  "use strict";

  const KOPF_BREAKPOINT = 1273;   // ab dieser Fensterbreite ist die Kopfzeile groß …
  const KOPF_GROSS = 100;         // … und so hoch (px)
  const KOPF_KLEIN = 72;          // darunter (Tablet, Handy)
  const HANDY_BIS = 760;          // px – bis zu dieser Breite gilt ein Bildschirm als Handy

  const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;   // „Bewegung reduzieren“ im Betriebssystem
  const en = document.documentElement.lang === "en";
  const basis = en ? "../" : "";                // englische Seiten liegen in en/ – Bilder und Icons eine Ebene höher

  const T = (deutsch, englisch) => (en ? englisch : deutsch);
  const klemmen = (wert, min = 0, max = 1) => Math.min(max, Math.max(min, wert));
  const handy = () => window.innerWidth <= HANDY_BIS;
  const kopfHoehe = () => (window.innerWidth >= KOPF_BREAKPOINT ? KOPF_GROSS : KOPF_KLEIN);

  // Alle scrollgesteuerten Teile teilen sich eine Schleife und laufen höchstens einmal pro Bildschirm-Frame
  const aufgaben = [];
  let geplant = false;
  const ausfuehren = () => { geplant = false; aufgaben.forEach((aufgabe) => aufgabe()); };
  const anstossen = () => { if (!geplant) { geplant = true; window.requestAnimationFrame(ausfuehren); } };
  window.addEventListener("scroll", anstossen, { passive: true });
  window.addEventListener("resize", anstossen);
  window.addEventListener("load", anstossen);
  const beimScrollen = (aufgabe) => { aufgaben.push(aufgabe); aufgabe(); };

  // Safari löst beim Ein-/Ausfahren der Adressleiste „resize“ aus (nur die Höhe ändert sich). Das darf die Seite nicht
  // neu vermessen, sonst springt sie beim Scrollen – deshalb nur bei geänderter Breite.
  const beiBreitenAenderung = (aufgabe) => {
    let breite = window.innerWidth;
    window.addEventListener("resize", () => {
      if (window.innerWidth === breite) return;
      breite = window.innerWidth;
      aufgabe();
    });
  };

  // erst starten, wenn module.js die Modul-Tags ersetzt hat: dessen DOMContentLoaded-Listener ist früher registriert.
  // (Verzögerte Skripte laufen schon im Zustand „interactive“, also noch vor DOMContentLoaded.)
  const beiBereit = (start) => {
    if (document.readyState === "complete") start();
    else document.addEventListener("DOMContentLoaded", start);
  };

  // „Überspringen“ (Scrollytellings): klickt man darauf, scrollt die Seite langsam los und wird immer schneller bis zum Ende des Abschnitts.
  // Berührung, Mausrad oder Taste brechen das Scrollen ab. Bei „Bewegung reduzieren“ springt die Seite direkt ans Ende.
  let laeuft = false;
  const beschleunigtBis = (ziel) => {
    const start = window.scrollY, weg = ziel - start;
    if (weg <= 0 || laeuft) return;
    if (ruhig) { window.scrollTo(0, ziel); return; }
    const dauer = 1000;   // ms: das ganze Scrollen dauert insgesamt 1 Sekunde (langsamer Start, dann immer schneller)
    const t0 = performance.now();
    laeuft = true;
    const stopp = () => { laeuft = false; };
    ["wheel", "touchstart", "keydown", "mousedown"].forEach((e) => window.addEventListener(e, stopp, { passive: true, once: true }));
    const schritt = (jetzt) => {
      if (!laeuft) return;
      const t = klemmen((jetzt - t0) / dauer);
      window.scrollTo({ top: start + weg * Math.pow(t, 2.6), behavior: "instant" });   // Ease-in: langsam los, dann immer schneller
      if (t < 1) window.requestAnimationFrame(schritt); else laeuft = false;
    };
    window.requestAnimationFrame(schritt);
  };
  document.addEventListener("click", (e) => {
    const knopf = e.target.closest && e.target.closest(".scroll-hinweis");
    if (!knopf || parseFloat(getComputedStyle(knopf).opacity) < 0.5) return;
    const szene = knopf.closest(".karte-sektion, .feuer");
    if (!szene) return;
    // Ziel: etwas hinter dem Ende des Scrollytellings (40 % der Fensterhöhe), damit man sieht, dass es danach weitergeht
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    beschleunigtBis(Math.min(maxY, Math.floor(szene.getBoundingClientRect().bottom + window.scrollY - window.innerHeight + window.innerHeight * 0.4)));
  });

  // Breite Tabellen (Datenschutz) werden auf dem Handy gestapelt: jede Zelle bekommt ihre Spaltenüberschrift für das CSS mit
  beiBereit(() => document.querySelectorAll(".prose .tabelle").forEach((kasten) => {
    const spalten = [...kasten.querySelectorAll("thead th")].map((th) => th.textContent);
    kasten.querySelectorAll("tbody tr").forEach((zeile) => [...zeile.cells].forEach((zelle, i) => { zelle.dataset.spalte = spalten[i] || ""; }));
    kasten.classList.add("gestapelt");
  }));

  return { ruhig, en, basis, T, klemmen, handy, kopfHoehe, beimScrollen, beiBreitenAenderung, beiBereit, beschleunigtBis };
})();
