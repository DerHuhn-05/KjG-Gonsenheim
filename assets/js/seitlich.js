/* Zela 2027, ab „Programm“: Scrollytelling
   - Text und Bild jedes Abschnitts fliegen beim Scrollen von unten herein (ohne Transparenz zu ändern; Text etwas später als das Bild),
     direkt an die Scrollposition gekoppelt – auch rückwärts
   - in den Zitaten füllen sich die Wörter beim Scrollen Stück für Stück (von blass zu voller Deckkraft)
   Bei „Bewegung reduzieren“ bleibt alles ruhig und voll sichtbar. */
KJG.beiBereit(() => {
  "use strict";
  const bereich = document.querySelector(".z-content");
  if (!bereich || KJG.ruhig) return;

  const VERSATZ_DESKTOP = 110, VERSATZ_HANDY = 64;   // px – so weit unten starten Bild und Text
  const HANDY_BIS = 960;
  const START = 1.0;        // Bewegung beginnt, wenn die Oberkante am unteren Fensterrand ist …
  const ENDE = 0.5;         // … und ist fertig, wenn sie die Fenstermitte erreicht
  const HANDY_ENDE = 0.78;  // Handy: schon fertig, wenn die Oberkante bei 78 % ist
  const TEXT_ANTEIL = 0.6;  // der Text gleitet etwas kürzer als das Bild
  const WORT_BLASS = 0.18;  // Deckkraft eines noch nicht gelesenen Wortes
  const ZITAT_START = 0.85, ZITAT_ENDE = 0.35;   // Wörter füllen sich, während das Zitat von 85 % bis 35 % der Fensterhöhe wandert
  const HANDY_ZITAT_START = 0.95, HANDY_ZITAT_ENDE = 0.55;

  const auslaufen = (t) => 1 - Math.pow(1 - t, 3);   // schnell los, weich ankommen

  // Abschnitte: Bild kommt von seiner Seite (reverse = Bild links), Text von der anderen
  // (mobil ist .text „display: contents“ – dann bewegen sich Überschrift und Absätze einzeln)
  const abschnitte = [...bereich.querySelectorAll(".z-feature")].map((el) => ({
    el, erreicht: 0,   // erreicht: größter Fortschritt – die Animation läuft nur einmal (beim Runterscrollen), beim Hochscrollen bleibt alles stehen
    bild: el.querySelector(":scope > .media"),
    textHuelle: el.querySelector(":scope > .text"),
    text: [],
    richtung: el.classList.contains("reverse") ? -1 : 1,
  }));
  const textZuordnen = () => abschnitte.forEach((a) => {
    a.text.forEach((t) => { t.style.transform = ""; });
    a.text = getComputedStyle(a.textHuelle).display === "contents" ? [...a.textHuelle.children] : [a.textHuelle];
  });
  textZuordnen();
  KJG.beiBreitenAenderung(textZuordnen);

  // Zitate: Wörter einzeln in <span> packen (Zeilenumbrüche <br> bleiben erhalten)
  const zitate = [...bereich.querySelectorAll(".z-quote")].map((el) => {
    const absatz = el.querySelector("blockquote p");
    const woerter = [];
    [...absatz.childNodes].forEach((knoten) => {
      if (knoten.nodeType !== Node.TEXT_NODE) return;
      const teile = knoten.textContent.split(/(\s+)/);
      const ersatz = document.createDocumentFragment();
      teile.forEach((teil) => {
        if (!teil) return;
        if (/^\s+$/.test(teil)) { ersatz.append(teil); return; }
        const wort = document.createElement("span");
        wort.className = "wort";
        wort.textContent = teil;
        woerter.push(wort);
        ersatz.append(wort);
      });
      knoten.replaceWith(ersatz);
    });
    return { el, erreicht: 0, gelesen: 0, bild: el.querySelector(".circle"), woerter, richtung: el.classList.contains("circle-right") ? 1 : -1 };
  });
  bereich.classList.add("seitlich");

  const fortschritt = (rahmen, vh, start, ende) => KJG.klemmen((vh * start - rahmen.top) / (vh * (start - ende)));
  const schieben = (el, y) => {   // y: Abstand nach unten in px (0 = an seinem Platz); die Deckkraft bleibt unverändert
    if (!el) return;
    el.style.transform = y > 0.5 ? `translate3d(0,${y.toFixed(1)}px,0)` : "";
  };

  KJG.beimScrollen(() => {
    const vh = window.innerHeight;
    const versatz = window.innerWidth <= HANDY_BIS ? VERSATZ_HANDY : VERSATZ_DESKTOP;
    const handy = KJG.handy(), ende = handy ? HANDY_ENDE : ENDE;
    const zStart = handy ? HANDY_ZITAT_START : ZITAT_START, zEnde = handy ? HANDY_ZITAT_ENDE : ZITAT_ENDE;
    abschnitte.forEach((a) => {
      const { el, bild, text, richtung } = a;
      const rahmen = el.getBoundingClientRect();
      if (rahmen.top > vh * 1.2 || rahmen.bottom < -vh * 0.2) return;   // weit weg: nichts tun
      const e = a.erreicht = Math.max(a.erreicht, auslaufen(fortschritt(rahmen, vh, START, ende)));
      schieben(bild, versatz * (1 - e));
      text.forEach((t) => schieben(t, versatz * (1 + (1 - TEXT_ANTEIL)) * (1 - e) * 0.8));   // der Text startet etwas tiefer, kommt also etwas später an
    });
    zitate.forEach((z) => {
      const { el, bild, woerter, richtung } = z;
      const rahmen = el.getBoundingClientRect();
      if (rahmen.top > vh * 1.2 || rahmen.bottom < -vh * 0.2) return;
      const e = z.erreicht = Math.max(z.erreicht, auslaufen(fortschritt(rahmen, vh, START, ende)));
      schieben(bild, versatz * (1 - e));
      const lesen = z.gelesen = Math.max(z.gelesen, fortschritt(rahmen, vh, zStart, zEnde) * woerter.length);   // so viele Wörter sind „gelesen“ (nur vorwärts)
      woerter.forEach((wort, i) => {
        const d = WORT_BLASS + (1 - WORT_BLASS) * KJG.klemmen(lesen - i);
        wort.style.opacity = d >= 1 ? "" : d.toFixed(3);
      });
    });
  });
});
