import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inhalt import *
from bausteine import *
from schalter import SOZIALES
root = sys.argv[1]
REG = []

def bildname(n, where):
    name = f"startseite-{n}"
    REG.append((name + ".jpg", where))
    return name

def img(n, where, cls="media"):
    return tag_bild(bildname(n, where), where, cls)

DOWN = '<img class="down" src="icons/pfeil-unten.svg" width="14" height="16" alt="">'
RIGHT = '<img class="right" src="icons/pfeil-rechts.svg" width="22" height="12" alt="">'
RIGHT_W = '<img class="right" src="icons/pfeil-rechts-weiss.svg" width="22" height="12" alt="">'
SMALL_W = '<img class="pfeil" src="icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">'
CHEV = '<img class="chev" src="icons/chevron-unten.svg" width="22" height="13" alt="">'
MENU = '<span class="bar1"></span><span class="bar2"></span>'   # wird per CSS zum X animiert

def cards(start, titles, links):
    out = []
    for k, t_ in enumerate(titles):
        alt = f"Bild {t_}"
        reg(alt, "Image: " + PAIRS[key(normalize(t_))])
        out.append(tag_karte(f"<h3>{t_}</h3>{card_text(t_)}", links[k], HERO_BILD[links[k]], alt, LINK_MEHR))
    return "\n".join(out)

JUMP = [  # (Text, Ziel, Position des Pfeils links in px im 1440er-Raster, Zeile) – Texte = tatsächliche Kapitelüberschriften
    ("Zela 2027", "#zela", 310, 1), ("Unser Angebot für euch", "#events", 503, 1), ("Unser Team", "#team", 846, 1), ("Über uns", "#ueber-uns", 1061, 1),
    ("Soziale Aktionen", "#soziale-aktionen", 419, 2), ("Material ausleihen", "#ausleihen", 696, 2), ("Häufig gestellte Fragen", "#faq", 948, 2),
]
if not SOZIALES:   # Bereich ausgeblendet (schalter.py): die zwei übrigen Links der zweiten Zeile rücken in die Mitte
    JUMP = [(t, h, x - 211 if z == 2 else x, z) for t, h, x, z in JUMP if h != "#soziale-aktionen"]
jump = tag_sprung([(h, t, x - 100, r) for t, h, x, r in JUMP], "start")

REG.insert(0, ("startseite-hero.mp4", "Video im Header, Desktop (MP4, ohne Ton) – Dateiname genau so, inkl. .mp4"))
REG.insert(1, ("startseite-video.mp4", "Video im Header, Handy (kleinere MP4, ohne Ton, möglichst < 3 MB) – Dateiname genau so, inkl. .mp4"))

soziales = f'''<section class="cards-section social" id="soziale-aktionen">
  <div class="wrap">
    <h2>Soziale Aktionen</h2>
    <div class="cards">
{cards(6, ["72 Stunden Aktion", "Hilfe im Stadtteil", "Klamottenspende"], ["72h-aktion.html", "aktion.html", "klamottenspende.html"])}
    </div>
  </div>
</section>

''' if SOZIALES else ""

faq = faq_html(3)

HEADER = tag_header("startseite.html")
html = f'''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>KjG Mainz-Gonsenheim – Katholische junge Gemeinde</title>
  <meta name="description" content="KjG Mainz-Gonsenheim – Zeltlager, Gruppenstunden{", Monsterwochenende und soziale Aktionen" if SOZIALES else " und Monsterwochenende"} für Kinder und Jugendliche in Mainz-Gonsenheim.">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/inter-variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">
  <script src="assets/js/bilder.js"></script>
  <script src="assets/js/module.js"></script>
{skripte("video", "slider")}{zaehler_tag()}{jsonld_tag()}
</head>
<body>
{HEADER}

<main>
<section class="hero">
  <span class="ph-label">Video: bilder/startseite-hero.mp4</span>
  <!-- Header-Video: läuft sofort, stumm und dauerhaft in Schleife, ohne Bedienelemente (nicht anhaltbar) -->
  <video class="hero-media" autoplay muted loop playsinline preload="auto" aria-hidden="true" disablepictureinpicture disableremoteplayback>
    <source src="bilder/startseite-video.mp4" type="video/mp4">
  </video>
  <!-- Desktop (ab 861 px): startseite-hero.mp4 (hohe Auflösung); Handy: die kleinere startseite-video.mp4 (steht oben als Quelle). Das Skript wählt, bevor das Video geladen wird. -->
  <script>(function(){{var v=document.currentScript.previousElementSibling;if(v&&window.matchMedia("(min-width: 861px)").matches){{v.src=v.querySelector("source").getAttribute("src").replace("startseite-video.mp4","startseite-hero.mp4");}}}})()</script>
  <div class="hero-content">
    <h1>KjG-Gonsenheim</h1>
    <a class="hero-btn" href="https://docs.google.com/forms/d/e/1FAIpQLSejTLefFFM-BG9ZFrGpo5q8XqPuarYLBDbKB7oETzbo2v_AqQ/viewform" target="_blank" rel="noopener">Anmeldung Zela 2027</a>
  </div>
</section>

{jump}

{tag_kachel(KACHEL_TEXT.format(h='Zela 2027', t='Auch in diesem Jahr veranstalten wir ein Zeltlager bei dem jeder mitfahren kann!'), "tile", "zela-2027.html", HERO_BILD["zela-2027.html"], "Bild Zeltlager 2027", id="zela")}

<section class="cards-section events" id="events">
  <div class="wrap">
    <h2>Unser Angebot für euch!</h2>
    <div class="cards">
{cards(2, ["Trainee Wochenende", "Monster Wochenende", "Gruppenstunde"], ["trainee-wochenende.html", "mowo.html", "gruppenstunde.html"])}
    </div>
  </div>
</section>

{tag_kachel(KACHEL_TEXT.format(h='Unser Team', t='Wer genau wir sind und welche Aufgaben jeder hat kannst du hier erfahren'), "tile reverse", "team.html", HERO_BILD["team.html"], "Bild Unser Team", id="team")}

<section class="about" id="ueber-uns">
  <div class="wrap">
    <h2>Über uns</h2>
    <p>Wer im Mainzer Stadtteil Gonsenheim lebt oder mit ihm verbunden ist, kennt die legendären Sommerzeltlager. Jedes Jahr brechen wir zu einem spannenden Abenteuer auf. Neben zahlreichen Gruppenkinderaktionen findet zudem jährlich unser "Monsterwochenende" statt. Doch das ist lange noch nicht alles! Neugierig?</p>
    <a class="more-link" href="ueber-uns.html">{RIGHT_W.replace("pfeil-rechts-weiss.svg", "pfeil-rechts.svg")}<span>{LINK_MEHR}</span></a>
  </div>
</section>

{soziales}<section class="cards-section social ausleihen" id="ausleihen">
  <div class="wrap">
    <h2>{T_AUSLEIHEN}</h2>
    <div class="cards">
{cards(0, [T_BUBBLE, T_ZELTE], ["bubble-ball.html", "zeltverleih.html"])}
    </div>
  </div>
</section>

<section class="faq" id="faq">
  <div class="faq-wrap">
    <h2>Häufig gestellte Fragen</h2>
    <div class="faq-list">
{faq}
    </div>
    <a class="faq-more" href="faq.html">{RIGHT}<span>Weiterer Fragen</span></a>
  </div>
</section>
</main>

{TAG_FOOTER}
</body>
</html>
'''
open(os.path.join(root, "startseite.html"), "w").write(html)

print("ok", len(REG))
