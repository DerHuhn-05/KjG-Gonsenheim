/* Automatische Prüfung aller Seiten (läuft lokal und in GitHub Actions)
   Aufruf aus dem Projektordner:  node tools/test/pruefen.js
   Prüft je Seite (deutsch + englisch) bei Desktop- und Handy-Breite:
     1. keine JavaScript-Fehler
     2. nichts ragt seitlich über den Bildschirm hinaus
     3. alle Sprungmarken (#…) und internen Links zeigen auf etwas, das es gibt
     4. die interaktiven Teile funktionieren (Kopfzeile, Menü, Slider, Karte, Zeitleiste, Zitate, Lagerfeuer)
   Beendet sich mit Fehlercode 1, sobald etwas nicht stimmt. */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const WURZEL = path.resolve(__dirname, "../..");
const BREITEN = [
  { name: "Desktop", width: 1440, height: 900 },
  { name: "Handy", width: 390, height: 844 },
];
const seiten = [
  ...fs.readdirSync(WURZEL).filter((f) => f.endsWith(".html")),
  ...fs.readdirSync(path.join(WURZEL, "en")).filter((f) => f.endsWith(".html")).map((f) => "en/" + f),
];
const url = (seite) => "file://" + path.join(WURZEL, seite);
const probleme = [];
const melden = (ort, text) => probleme.push(`${ort}: ${text}`);
const warten = (seite, ms) => seite.waitForTimeout(ms);

// innerhalb eines Scrollytellings an eine Stelle scrollen (0 = Anfang, 1 = Ende) und kurz warten
const scrolleZu = async (seite, auswahl, anteil) => {
  await seite.evaluate(([a, t]) => {
    const el = document.querySelector(a);
    const oben = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: oben + t * (el.offsetHeight - window.innerHeight), behavior: "instant" });   // die Seite scrollt sonst weich
  }, [auswahl, anteil]);
  await warten(seite, 400);
};

// Funktionsprüfungen für einzelne Seiten
const detailseite = async (seite, ort) => {
  await scrolleZu(seite, ".story", 0.5);
  const lage = await seite.$eval(".story-bild", (b) => getComputedStyle(b).position + (b.querySelector(".story-b") ? " wechselnd" : ""));
  if (!lage.includes("wechselnd") && lage !== (await seite.evaluate(() => innerWidth <= 960) ? "static" : "sticky")) melden(ort, `Abschnitt: Bild ist ${lage} (Handy: fest über dem Text, Computer: geht mit)`);
  const aktiveSchritte = await seite.$$eval("#teaser .story-schritt.an", (s) => s.length);
  if (aktiveSchritte !== 1) melden(ort, "Abschnitt: nicht genau ein Schritt aktiv");
  if (!(await seite.$(".ablauf-zitat .zitat-b"))) melden(ort, "Zitat: Buchstaben werden nicht einzeln gefüllt");
};

const kontaktseite = async (seite, ort) => {
  const sichtbar = async () => seite.$$eval("[data-thema]", (g) => g.filter((x) => !x.hidden).map((x) => x.dataset.thema));
  if ((await sichtbar()).length) melden(ort, "Formular: ohne Thema dürfen keine Zusatzfelder sichtbar sein");
  await seite.selectOption("#f-thema", "zelte");
  if ((await sichtbar()).join() !== "zelte bubbleball") melden(ort, "Formular: Thema „Zelte“ zeigt nicht genau seine Zusatzfelder");
  if (!(await seite.$eval('[data-was="zelte"]', (f) => !f.hidden))) melden(ort, "Formular: bei Zelten fehlt die Auswahl Schlaf-/Hauszelte");
  await seite.selectOption("#f-thema", "bubbleball");
  if (await seite.$eval('[data-was="zelte"]', (f) => !f.hidden)) melden(ort, "Formular: bei Bubble Balls darf die Zeltart nicht erscheinen");
  const soziales = await seite.$('#f-thema option[value="soziales"]');   // fehlt, wenn der Bereich abgeschaltet ist (tools/build/schalter.py)
  if (soziales) await seite.selectOption("#f-thema", "soziales");
  if (soziales && (await sichtbar()).join() !== "soziales") melden(ort, "Formular: Thema „Soziale Aktionen“ zeigt nicht genau seine Zusatzfelder");
  const offeneFelder = await seite.$$eval("[data-thema][hidden] input, [data-thema][hidden] select", (f) => f.filter((x) => !x.disabled).length);
  if (offeneFelder) melden(ort, "Formular: ausgeblendete Felder dürfen nicht mitgeschickt werden");
  await seite.click(".f-senden");   // leer abschicken → Hinweis, es passiert nichts
  await warten(seite, 200);
  if (!(await seite.$eval("#f-status", (s) => s.textContent.trim()))) melden(ort, "Formular: leeres Absenden zeigt keinen Hinweis");
};

const verleihseite = (material) => async (seite, ort) => {
  const wert = await seite.$eval("#f-thema", (x) => x.value);
  if (wert !== material) melden(ort, `Verleih-Formular: Thema sollte „${material}“ vorausgewählt sein, ist „${wert}“`);
  const themen = await seite.$$eval("#f-thema option", (o) => o.map((x) => x.value).sort().join());
  if (themen !== "bubbleball,zelte") melden(ort, `Verleih-Formular: im Thema sollen nur Zelte und Bubble Balls stehen (gefunden: ${themen})`);
  const zeltSichtbar = () => seite.$eval('[data-was="zelte"]', (f) => !f.hidden);
  if ((await zeltSichtbar()) !== (material === "zelte")) melden(ort, "Verleih-Formular: Zeltart nur bei Zelten sichtbar");
  const andere = material === "zelte" ? "bubbleball" : "zelte";
  await seite.selectOption("#f-thema", andere);   // Auswahl lässt sich wechseln
  if ((await zeltSichtbar()) !== (andere === "zelte")) melden(ort, "Verleih-Formular: Zeltart blendet sich beim Wechsel nicht richtig ein/aus");
  await seite.selectOption("#f-thema", material);
  await seite.click(".f-senden");   // leer abschicken → Hinweis, es wird nichts verschickt
  await warten(seite, 200);
  const fehlende = await seite.$$eval("#kontaktformular input:invalid, #kontaktformular select:invalid, #kontaktformular textarea:invalid", (f) => [...new Set(f.map((x) => x.name))].sort().join());
  const soll = ["einwilligung", "email", "leih_anzahl", "leih_bis", "leih_von", "name"].join();   // Zeltart ist Pflicht, aber mit „Hauszelte“ vorausgewählt
  if (material === "zelte") {
    const zelt = await seite.$eval('input[name="leih_zelt"]:checked', (x) => x.value + (x.required ? "" : " (nicht Pflicht)")).catch(() => "nichts");
    if (zelt !== "hauszelte") melden(ort, `Verleih-Formular: Zeltart sollte „hauszelte“ (Pflicht) vorausgewählt sein, ist ${zelt}`);
  }
  for (const [art, max] of material === "zelte" ? [["schlafzelte", 20], ["hauszelte", 5]] : [["bubbleball", 10]]) {   // Höchstmenge je Material
    if (material === "zelte") await seite.$eval(`input[name="leih_zelt"][value="${art}"]`, (x) => x.click());
    const zuViel = (n) => seite.$eval("#f-leih_anzahl", (x, w) => { x.value = w; const f = x.validity.rangeOverflow; x.value = ""; return f; }, String(n));
    if (await zuViel(max) || !(await zuViel(max + 1))) melden(ort, `Verleih-Formular: Höchstmenge ${art} ist nicht ${max}`);
  }
  const groessen = await seite.$$eval("#kontaktformular .f-gruppe:not([hidden]) .f-feld:not([hidden]) > input", (f) => [...new Set(f.map((x) => Math.round(x.offsetHeight)))].join());
  if (groessen.includes(",")) melden(ort, `Verleih-Formular: Eingabefelder verschieden hoch (${groessen})`);
  if (fehlende !== soll) melden(ort, `Verleih-Formular: Pflichtfelder stimmen nicht (gefunden: ${fehlende}; erwartet: ${soll})`);
  if (await seite.$eval("#f-nachricht", (n) => n.required)) melden(ort, "Verleih-Formular: Nachricht muss freiwillig sein");
};

const FUNKTIONEN = {
  "bubble-ball.html": verleihseite("bubbleball"), "zeltverleih.html": verleihseite("zelte"),
  "ueber-uns.html": async (seite, ort) => {   // animierte Grafiken stehen direkt in der Seite (Safari zerschneidet sie als <img>)
    for (const nr of [0, 1]) await seite.evaluate((n) => document.querySelectorAll(".grafik")[n]?.scrollIntoView({ behavior: "instant" }), nr).then(() => warten(seite, 400));
    const zahl = await seite.$$eval(".grafik .grafik-live", (g) => g.filter((x) => x.shadowRoot?.querySelector("svg")).length);
    if (zahl !== 2) melden(ort, `Grafiken: ${zahl} statt 2 direkt eingesetzt`);
  },
  "kontakt.html": kontaktseite,
  "datenschutz.html": async (seite, ort) => {   // Inhaltsverzeichnis: jeder Punkt springt auf derselben Seite zu seiner Überschrift, unter die Kopfzeile
    const ziele = await seite.$$eval("main li > a[href^='#']", (l) => l.map((a) => a.getAttribute("href")));
    if (ziele.length < 11) melden(ort, `Inhaltsverzeichnis: nur ${ziele.length} Sprungmarken`);
    await seite.addStyleTag({ content: "html { scroll-behavior: auto !important; } * { transition: none !important; }" });
    for (const ziel of ziele) {
      await seite.click(`main li > a[href='${ziel}']`);
      await warten(seite, 60);
      const lage = await seite.evaluate((z) => {
        const h = document.querySelector(z), unten = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        return h && { oben: h.getBoundingClientRect().top, kopf: document.querySelector(".site-header").getBoundingClientRect().bottom, unten };
      }, ziel);
      if (!lage || lage.oben < lage.kopf - 1 || (lage.oben > lage.kopf + 80 && !lage.unten)) melden(ort, `Sprungmarke ${ziel} landet nicht an ihrer Überschrift (${JSON.stringify(lage)})`);
    }
  },
  "gruppenstunde.html": detailseite, "mowo.html": detailseite, "trainee-wochenende.html": detailseite,
  "72h-aktion.html": detailseite, "aktion.html": detailseite, "klamottenspende.html": detailseite,
  "startseite.html": async (seite, ort, breite) => {
    await seite.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
    await warten(seite, 200);
    if (!(await seite.$(".site-header.scrolled"))) melden(ort, "Kopfzeile wird beim Scrollen nicht Petrol");
    if (breite.name !== "Handy") return;
    if (!(await seite.$(".slider-nav"))) melden(ort, "Slider-Bedienung fehlt");
    await seite.click(".menu-toggle");
    await warten(seite, 200);
    if (!(await seite.$(".site-header.open"))) melden(ort, "Menü öffnet nicht");
  },
  "ueber-uns.html": async (seite, ort) => {
    await scrolleZu(seite, ".karte-sektion", 1);
    if (!(await seite.$(".karte-sektion.zoom"))) melden(ort, "Karte zoomt nicht heran");
    const sichtbar = await seite.$eval(".karte-label", (k) => getComputedStyle(k).visibility);
    if (sichtbar !== "visible") melden(ort, "Adress-Kasten fährt nicht aus");
  },
  "zela-2027.html": async (seite, ort) => {
    await scrolleZu(seite, ".zeitleiste", 0.5);
    if (!(await seite.$(".zl-eintrag.an"))) melden(ort, "Zeitleiste: keine Station aktiv");
    if (!(await seite.$(".zl-gross.zeigen"))) melden(ort, "Zeitleiste: Stichwort erscheint nicht");
    if (!(await seite.$(".z-quote .wort"))) melden(ort, "Zitate: Wörter werden nicht einzeln gefüllt");
  },
  "team.html": async (seite, ort) => {
    const knoepfe = await seite.$$eval(".feuer-dots button", (b) => b.length);
    if (knoepfe !== 10) melden(ort, `Lagerfeuer: ${knoepfe} statt 10 Knöpfe (2 Pfeile + 8 Personen)`);
    await scrolleZu(seite, ".feuer", 0.5);
    const sichtbar = await seite.$$eval(".feuer-it.an", (k) => k.length);
    if (sichtbar !== 1) melden(ort, `Lagerfeuer: ${sichtbar} statt 1 sichtbarer Kachel`);
  },
};

const seitePruefen = async (tab, seite, breite, jsFehler) => {
  const ort = `${seite} (${breite.name})`;
  await tab.goto(url(seite));
  await warten(tab, 300);

  const ueberstand = await tab.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (ueberstand > 0) melden(ort, `ragt ${ueberstand} px seitlich hinaus`);

  const ohneZiel = await tab.evaluate(() => [...document.querySelectorAll('a[href^="#"]')]
    .map((a) => a.getAttribute("href"))
    .filter((h) => h.length > 1 && !document.getElementById(h.slice(1))));
  if (ohneZiel.length) melden(ort, "Sprungmarken ohne Ziel: " + [...new Set(ohneZiel)].join(", "));

  const interneLinks = await tab.evaluate(() => [...document.querySelectorAll("a[href]")]
    .map((a) => a.getAttribute("href"))
    .filter((h) => /\.html(#.*)?$/.test(h) && !/^https?:/.test(h)));
  for (const link of new Set(interneLinks)) {
    const datei = path.join(WURZEL, path.dirname(seite), link.split("#")[0]);
    if (!fs.existsSync(datei)) melden(ort, "Link ins Leere: " + link);
  }

  const funktion = FUNKTIONEN[path.basename(seite)];
  if (funktion) await funktion(tab, ort, breite);
  if (jsFehler.length) melden(ort, "JavaScript-Fehler: " + jsFehler.join(" | "));
};

(async () => {
  const browser = await chromium.launch();
  for (const breite of BREITEN) {
    const tab = await browser.newPage({ viewport: { width: breite.width, height: breite.height } });
    let jsFehler = [];
    tab.on("pageerror", (e) => jsFehler.push(e.message));
    for (const seite of seiten) {
      jsFehler = [];
      await seitePruefen(tab, seite, breite, jsFehler);
    }
    await tab.close();
  }
  await browser.close();
  if (probleme.length) {
    console.error(`✗ ${probleme.length} Problem(e):\n  ` + probleme.join("\n  "));
    process.exit(1);
  }
  console.log(`✓ ${seiten.length} Seiten × ${BREITEN.length} Breiten geprüft – alles in Ordnung`);
})();
