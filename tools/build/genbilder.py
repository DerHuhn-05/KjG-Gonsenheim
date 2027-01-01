"""Erzeugt bilder/README.md: welche Bilder es geben muss, wie sie heißen, in welchem Format und wo sie erscheinen.
Quelle sind die fertigen deutschen Seiten (Aufruf nach den anderen Generatoren), damit die Liste nie von den Seiten abweicht."""
import os, re, sys, glob, html as H

root = sys.argv[1]
ORDER = ["startseite", "zela-2027", "events", "gruppenstunde", "mowo", "trainee-wochenende", "soziale-aktionen", "72h-aktion", "aktion",
         "klamottenspende", "tansania", "ausleihen", "bubble-ball", "zeltverleih", "ueber-uns", "team", "faq", "kontakt", "impressum", "datenschutz", "datenschutz-zela-2027"]

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from schalter import SOZIALES, AUSGEBLENDET
ORDER = [s for s in ORDER if s + ".html" not in AUSGEBLENDET]   # abgeschaltete Seiten gibt es gerade nicht

# Bildtypen: Name → (Seitenverhältnis, empfohlene Größe, Hinweis)
TYPEN = {
    "Breitbild":   ("Desktop 16:9 (1440 × 785), Handy hochkant 4:5 (390 × 480)", "2400 × 1350 px", "Kopfbild über die ganze Breite. Auf dem Handy wird der **mittlere Streifen** gezeigt: Motiv in die Mitte."),
    "Quadrat":     ("Desktop 1:1 (705 × 705), Handy ca. 5:4 (390 × 320)", "1600 × 1600 px", "Kopfbild neben dem Titel. Auf dem Handy wird oben und unten etwas abgeschnitten: Motiv in die Mitte."),
    "Hochformat":  ("Desktop 4:5 hoch (483 × 604), Handy 16:10 quer (358 × 224)", "1400 × 1750 px", "Bild neben einem Abschnitt der Geschichte. Es wechselt auf dem Handy ins Querformat: Motiv in die Mitte, nichts Wichtiges am oberen oder unteren Rand."),
    "Seitenbild":  ("3:4 hoch (Desktop 400 × 533, Handy 358 × 420)", "1200 × 1600 px", "Bild neben einem Text-Modul."),
    "Zeitleiste":  ("4:3 quer (400 × 300)", "1200 × 900 px", "Foto an einer Station der Zela-Zeitleiste."),
    "Rund":        ("1:1, wird rund ausgeschnitten (295 × 295)", "800 × 800 px", "Gesicht oder Motiv genau in die Mitte, die Ecken fallen weg."),
    "Porträt":     ("4:5 hoch, klein (60–195 px breit)", "600 × 750 px", "Person im Kreis ums Lagerfeuer. Nur Kopf und Schultern, Gesicht mittig. Die mittlere (größte) Person darf 800 × 1000 px haben."),
}
KACHEL = "Kacheln, Karten und kleine Vorschauen zeigen das **Kopfbild der Seite, auf die sie verlinken** (zugeschnitten auf ca. 7:5 bzw. 3:2, Motiv mittig). Dafür gibt es keine eigenen Dateien."

def lies(f):
    return open(os.path.join(root, f), encoding="utf-8").read()

slots = {}     # datei → {"seite", "typ", "alt", "auch": set}
def eintrag(name, seite, typ, alt):
    slots.setdefault(name, {"seite": seite, "typ": typ, "alt": alt, "auch": set()})

titel = {}
for seite in ORDER:
    h = lies(seite + ".html")
    titel[seite] = "Startseite" if seite == "startseite" else re.search(r"<title>([^<]*?)(?: – KjG[^<]*)?</title>", h).group(1).strip()
    for m in re.finditer(r"<kjg-bild ([^>]*)>", h):
        a = dict(re.findall(r'([a-z-]+)="([^"]*)"', m.group(1)))
        n, alt, kl = a["name"], H.unescape(a.get("alt", "")), a.get("klasse", "")
        if n == "zela-1": typ = "Quadrat"
        elif n.startswith("team-"): typ = "Porträt"
        elif n.startswith("zela-zeit"): typ = "Zeitleiste"
        elif "round" in kl: typ = "Rund"
        elif seite in ("ueber-uns", "zela-2027"): typ = "Seitenbild"
        else: typ = "Hochformat"
        eintrag(n, seite, typ, alt)
    for m in re.finditer(r"<kjg-(hero-split|hero|abschnitt|zitat) ([^>]*)>", h):
        a = dict(re.findall(r'([a-z-]+)="([^"]*)"', m.group(2)))
        if "bild" not in a: continue
        typ = {"hero-split": "Quadrat", "hero": "Breitbild", "abschnitt": "Seitenbild", "zitat": "Rund"}[m.group(1)]
        eintrag(a["bild"], seite, typ, H.unescape(a.get("bild-alt", "")))
for seite in ORDER:   # Kacheln und Karten: kein eigener Platz, nur „auch zu sehen auf“
    h = lies(seite + ".html")
    for m in re.finditer(r"<kjg-(?:kachel|eventkachel|karte) ([^>]*)>", h):
        a = dict(re.findall(r'([a-z-]+)="([^"]*)"', m.group(1)))
        n = a.get("bild")
        if n and n in slots and slots[n]["seite"] != seite: slots[n]["auch"].add(seite)
        elif n and n not in slots: raise SystemExit(f"Kachelbild ohne eigene Seite: {n}")

vorhanden = set(os.listdir(os.path.join(root, "bilder"))) if os.path.isdir(os.path.join(root, "bilder")) else set()
def da(n):
    return any(f"{n}.{e}" in vorhanden for e in ("svg", "jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"))

kurz = lambda s: re.sub(r"^(Header-Bild|Kachel-Bild|Bild|Foto) ", "", s)
def motiv(n, typ, alt):
    if typ == "Porträt": return f"Porträt von {kurz(alt)}"
    if typ == "Rund": return f"Foto der Person im Zitat ({kurz(alt)})"
    if typ in ("Quadrat", "Breitbild"): return f"Kopfbild „{kurz(alt)}“"
    return f"Bild zum Abschnitt „{kurz(alt)}“"

def tabelle(seite):
    zeilen = sorted((n, s) for n, s in slots.items() if s["seite"] == seite)
    def schluessel(x): m = re.search(r"-(\d+)$", x[0]); return (re.sub(r"-\d+$", "", x[0]), int(m.group(1)) if m else 0)
    zeilen.sort(key=schluessel)
    out = ["| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |", "|---|---|---|---|---|"]
    for n, s in zeilen:
        auch = ", ".join(sorted(titel[x] for x in s["auch"])) or "–"
        out.append(f"| `{n}.{'svg' if f'{n}.svg' in vorhanden else 'jpg'}` | {'✅' if da(n) else '⬜'} | {s['typ']} | {motiv(n, s['typ'], s['alt'])} | {auch} |")
    return out

L = ["# Bilder-Ordner", "",
     "Diese Liste wird beim Bauen automatisch aus den Seiten erzeugt (`sh tools/build/bauen.sh`) und ist deshalb immer aktuell. **Nicht von Hand ändern.**", "",
     "## So geht's", "",
     "1. Bild genau so benennen wie in der Spalte „Datei“, z. B. `bubble-ball-2.jpg`.",
     "2. Erlaubte Endungen: `.jpg`, `.jpeg`, `.png`, `.webp` (auch groß geschrieben, z. B. `.JPG`). Am besten immer klein und als `.jpg`. Zeichnungen gehen auch als `.svg`: Sie werden nicht zugeschnitten, sondern ganz gezeigt und stehen unten auf (Hintergrund Petrol).",
     "3. Datei in diesen Ordner `bilder/` hochladen (auf GitHub: *Add file → Upload files*). Die Seite lädt sie automatisch.",
     "4. Solange ein Bild fehlt (⬜), zeigt die Seite eine graue Fläche mit dem Dateinamen.", ""]
gesamt = len(slots); fertig = sum(da(n) for n in slots)
L += [f"**Stand beim Bauen: {fertig} von {gesamt} Bildern vorhanden** (dazu die Videos der Startseite: {'✅' if 'startseite-hero.mp4' in vorhanden and 'startseite-video.mp4' in vorhanden else '⬜'}).", "",
      "## Allgemeine Regeln", "",
      "- **Zuschnitt:** Bilder werden auf die Fläche zugeschnitten (nicht gestaucht). Wichtiges immer in die Mitte, nichts Wichtiges am Rand.",
      "- **Größe:** lieber etwas größer als die Zielgröße liefern (siehe Typen), aber unter **500 KB** pro Bild (JPG, Qualität ca. 80 %).",
      "- **Fotos von Kindern und Jugendlichen:** nur mit schriftlicher Einwilligung (bei Kindern der Eltern). Keine Namen oder Schilder mit Namen im Bild.",
      "- **Kopfbild zählt doppelt:** Das Kopfbild einer Seite (`…-1.jpg`) erscheint auch in den Kacheln, Karten und Vorschauen, die auf diese Seite verlinken. Es muss also im Quadrat, im Breitbild *und* als kleines Querformat funktionieren: Motiv mittig, ruhiger Hintergrund.",
      "- **Header-Video:** zwei Dateien: `startseite-hero.mp4` für den Desktop (MP4/H.264, ohne Ton, hohe Auflösung) und `startseite-video.mp4` für das Handy (kleinere Datei, z. B. 1920 × 1080, möglichst unter 3 MB). Es startet sofort, läuft dauerhaft und lässt sich nicht anhalten. Auf dem Handy wird die Mitte gezeigt.", "",
      "## Bildtypen", "", "| Typ | Seitenverhältnis (Anzeige) | Empfohlene Größe | Hinweis |", "|---|---|---|---|"]
for k, (v, g, hn) in TYPEN.items(): L.append(f"| **{k}** | {v} | {g} | {hn} |")
L += ["", KACHEL, "", "## Startseite (startseite.html)", "", "| Datei | Da? | Typ | Motiv |", "|---|---|---|---|",
      f"| `startseite-hero.mp4` | {'✅' if 'startseite-hero.mp4' in vorhanden else '⬜'} | Video | Header-Video Desktop, 16:9, läuft immer in Schleife |",
      f"| `startseite-video.mp4` | {'✅' if 'startseite-video.mp4' in vorhanden else '⬜'} | Video | Header-Video Handy (kleinere Datei), 16:9 |", "",
      "Weitere Bilder gibt es auf der Startseite nicht: Kacheln und Karten nutzen die Kopfbilder der Unterseiten.", ""]
for seite in ORDER[1:]:
    own = [n for n, s in slots.items() if s["seite"] == seite]
    if not own: continue
    L += [f"## {titel[seite]} ({seite}.html)", ""] + tabelle(seite) + [""]
bekannt = set(f"{n}.{e}" for n in slots for e in ("svg", "jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP")) | {"startseite-video.mp4", "startseite-hero.mp4", "README.md"}
unbekannt = sorted(f for f in vorhanden if f not in bekannt)
if unbekannt:
    L += ["## Dateien im Ordner, die keine Seite verwendet", "", "Falsch geschrieben (Endung klein?) oder nicht mehr gebraucht:", ""] + [f"- `{f}`" for f in unbekannt] + [""]
open(os.path.join(root, "bilder", "README.md"), "w", encoding="utf-8").write("\n".join(L).rstrip("\n") + "\n")
# Liste der vorhandenen Bilder in bilder.js eintragen: so fragt der Browser nur Dateien an, die es wirklich gibt (statt acht Endungen zu raten)
import json
dateien = {}
for f in sorted(vorhanden):
    stamm, _, endung = f.rpartition(".")
    if (endung == "svg" or endung.lower() in ("jpg", "jpeg", "png", "webp")) and stamm: dateien[stamm] = f
# GPS-Daten entfernen und WebP-Fassungen in mehreren Breiten erzeugen (assets/bilder/): je Bild [Endung, Prüfsumme, Breiten]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bildopt import aufbereiten
liste = aufbereiten(root, dateien)
bj = os.path.join(root, "assets/js/bilder.js")
t = open(bj, encoding="utf-8").read()
zeile = "window.KJG_BILDER = " + json.dumps(liste, ensure_ascii=False, separators=(",", ":")) + f"; window.KJG_SOZIALES = {'true' if SOZIALES else 'false'};   // AUTOMATISCH von tools/build/genbilder.py – nicht von Hand ändern\n"
t = zeile + t.split("\n", 1)[1] if t.startswith("window.KJG_BILDER") else zeile + t
open(bj, "w", encoding="utf-8").write(t)
print("ok Bilderliste:", gesamt, "Bilder,", fertig, "vorhanden")
