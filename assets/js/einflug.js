/* Einflug-Animationen: Inhalte schieben sich beim Scrollen herein (nicht im Hero). Bei „Bewegung reduzieren“ aus. */
KJG.beiBereit(() => {
  "use strict";
  if (KJG.ruhig || !("IntersectionObserver" in window)) return;

  const EINFLIEGEN = [
    ".tile > .text", ".tile > .media",
    ".cards-section h2", ".card",
    ".about h2", ".about p", ".about .more-link",
    ".faq h2", ".faq-item", ".faq-more",
    ".z-feature > .text", ".z-feature > .media",
    ".z-quote blockquote", ".z-quote .circle",
    ".event-tile > .text", ".event-tile > .media",
    ".feature > .text", ".feature > .media",
    ".prose > *",
  ];
  const VERSATZ_MS = 90, MAX_VERSATZ = 5;     // Geschwister starten leicht nacheinander (höchstens 5 Stufen)
  const SICHTBAR_RAND = "0px 0px 18% 0px";   // startet schon, wenn das Element noch 18 % der Fensterhöhe unterhalb des Bildes ist – es fliegt ein, bevor man es erwartet
  const SPRUNG_START_MS = 150, SPRUNG_VERSATZ_MS = 80;

  // Handy: dort ist .text „display: contents“ – dann fliegen Überschrift und Absätze einzeln ein
  const elemente = [...new Set(document.querySelectorAll(EINFLIEGEN.join(",")))].flatMap((el) => (getComputedStyle(el).display === "contents" ? [...el.children] : [el]));
  const vw = window.innerWidth;
  // Nur die großen Kacheln (section.tile: Text + Bild nebeneinander) fliegen von der Seite herein; alles andere kommt von unten
  const SCHMALES_FENSTER = 700;      // px – darunter kommt auch in den Kacheln alles von unten
  const LINKS_BIS = 0.45, RECHTS_AB = 0.55;   // Lage der Elementmitte im Fenster → Einflugrichtung
  const richtung = (el, rahmen) => {
    if (!el.parentElement.classList.contains("tile") || window.innerWidth < SCHMALES_FENSTER) return "up";
    const mitte = rahmen.left + rahmen.width / 2;
    return mitte < window.innerWidth * LINKS_BIS ? "left" : mitte > window.innerWidth * RECHTS_AB ? "right" : "up";
  };
  const geschwister = new Map();
  for (const el of elemente) {
    el.dataset.reveal = richtung(el, el.getBoundingClientRect());
    const n = geschwister.get(el.parentElement) || 0;
    geschwister.set(el.parentElement, n + 1);
    el.style.setProperty("--reveal-delay", Math.min(n, MAX_VERSATZ) * VERSATZ_MS + "ms");
  }
  document.documentElement.classList.add("reveal-ready");
  const beobachter = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-visible");
      beobachter.unobserve(e.target);
    }
  }, { rootMargin: SICHTBAR_RAND, threshold: 0 });
  elemente.forEach((el) => beobachter.observe(el));

  // Sprungmarken fliegen direkt beim Laden herein
  const sprungmarken = [...document.querySelectorAll(".jump li, .jumplinks li, .z-jump li")];
  sprungmarken.forEach((el, i) => { el.dataset.reveal = "up"; el.style.setProperty("--reveal-delay", SPRUNG_START_MS + i * SPRUNG_VERSATZ_MS + "ms"); });
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => sprungmarken.forEach((el) => el.classList.add("is-visible"))));
});
