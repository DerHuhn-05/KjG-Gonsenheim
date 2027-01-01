/* Kopfzeile: transparent über dem Bild, Petrol sobald gescrollt wird; Hamburger-Menü auf kleinen Bildschirmen */
KJG.beiBereit(() => {
  "use strict";
  const SCHWELLE = 10;   // ab so vielen Pixeln Scrollweg wird die Kopfzeile Petrol
  const header = document.querySelector(".site-header");
  if (!header) return;
  // 404-Seite: Kopfzeile nur zeigen, nicht bedienbar (kein Klick, kein Tastaturfokus)
  if (document.body.classList.contains("fehlerseite")) {
    header.setAttribute("inert", "");
    // 404-Seite: jeder Link (Kopf, Fuß, Schaltflächen) führt auf die Startseite (index.html, bei EN en/index.html)
    const ziel = document.querySelector(".fehler-btn")?.getAttribute("href") || "index.html";
    document.querySelectorAll("a[href]").forEach((a) => { a.setAttribute("href", ziel); a.removeAttribute("hreflang"); a.removeAttribute("target"); });
  }
  // Datenschutzseiten: jeder interne Link (Kopf, Fuß, Verweise) führt auf index.html (bei EN en/index.html);
  // Sprungmarken auf derselben Seite (Inhaltsverzeichnis), externe Links, E-Mail- und Telefonlinks bleiben unverändert
  if (document.body.classList.contains("nur-startseite")) {
    document.querySelectorAll("a[href]").forEach((a) => {
      if (/^(#|https?:|mailto:|tel:)/i.test(a.getAttribute("href"))) return;
      a.setAttribute("href", "index.html"); a.removeAttribute("hreflang"); a.removeAttribute("target");
    });
  }

  // Text der Menüpunkte merken – das CSS reserviert damit die Breite der fetten Schrift (aktiver Punkt springt nicht)
  document.querySelectorAll(".main-nav a").forEach((a) => { a.dataset.t = a.textContent; });

  const pruefen = () => header.classList.toggle("scrolled", window.scrollY > SCHWELLE || header.classList.contains("open") || document.body.classList.contains("fehlerseite"));   // 404-Seite: Leiste immer petrolfarben (kein Bild darunter)
  KJG.beimScrollen(pruefen);

  // Lesefortschritt: dünner Korallen-Balken direkt unter der Kopfzeile, wächst mit dem Scrollweg von 0 bis 100 %
  const fortschritt = document.createElement("div");
  fortschritt.className = "scroll-fortschritt";
  fortschritt.setAttribute("aria-hidden", "true");
  header.appendChild(fortschritt);
  const fortschrittSetzen = () => {
    const weg = document.documentElement.scrollHeight - window.innerHeight;
    fortschritt.style.transform = `scaleX(${weg > 0 ? Math.min(1, Math.max(0, window.scrollY / weg)) : 0})`;
  };
  KJG.beimScrollen(fortschrittSetzen);
  window.addEventListener("resize", fortschrittSetzen, { passive: true });
  window.addEventListener("load", fortschrittSetzen);

  const knopf = document.querySelector(".menu-toggle");
  if (!knopf) return;
  const abdunkeln = document.createElement("div");   // Klick daneben schließt das Menü
  abdunkeln.className = "menu-backdrop";
  document.body.appendChild(abdunkeln);
  const menue = (offen) => {
    header.classList.toggle("open", offen);
    abdunkeln.classList.toggle("sichtbar", offen);
    document.documentElement.classList.toggle("menu-offen", offen);
    knopf.setAttribute("aria-expanded", String(offen));
    knopf.setAttribute("aria-label", offen ? KJG.T("Menü schließen", "Close menu") : KJG.T("Menü öffnen", "Open menu"));
    pruefen();
  };
  const gruppen = [...document.querySelectorAll(".mobile-nav details")];   // Akkordeon: es ist immer nur eine Gruppe offen
  gruppen.forEach((g) => g.addEventListener("toggle", () => { if (g.open) gruppen.forEach((x) => { if (x !== g) x.open = false; }); }));
  // kurzes Aufleuchten in Koralle beim Antippen/Klicken – zeigt, dass der Eintrag klickbar ist
  document.querySelectorAll(".mobile-nav a, .mobile-nav summary").forEach((el) => el.addEventListener("click", () => {
    el.classList.add("leuchtet");
    setTimeout(() => el.classList.remove("leuchtet"), 350);
  }));
  knopf.addEventListener("click", () => menue(!header.classList.contains("open")));
  abdunkeln.addEventListener("click", () => menue(false));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !header.classList.contains("open")) return;
    menue(false);
    knopf.focus();
  });
});
