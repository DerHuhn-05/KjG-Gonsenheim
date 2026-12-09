"""Wartungsseite (index.html): solange die neue Website im Umbau ist, sehen Besucher*innen nur diese Seite.
Die eigentliche Startseite liegt unter startseite.html.
Wieder freischalten: in bauen.sh die Zeile mit genwartung.py entfernen und in genstart.py "startseite.html" zurück auf "index.html" setzen."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inhalt import t, reg
from bausteine import zaehler_tag, jsonld_tag
root = sys.argv[1]

TITEL = t("Wir bauen die Zelte auf", "We are pitching the tents")
TEXT = t("Wir machen gerade eine Wartungspause und bauen unsere Website komplett neu auf. Schon bald ist die neue Seite der KjG Mainz-Gonsenheim online.",
         "We are taking a maintenance break and rebuilding our website from scratch. The new KjG Mainz-Gonsenheim website will be online soon.")
ZELT_ALT = t("Ein Zelt wird aufgebaut", "A tent being pitched")
ZELA_TEXT = t("Hier geht es zu unserem Kontakt. Wenn ihr euch für das Zela 2027 anmelden möchtet, geht das dort.", "This way to our contact details. If you would like to register for Zela 2027, you can do so here.")
ZELA_BTN = t("Anmeldung Zela 2027", "Register for Zela 2027")
ZELA_FORMULAR = "https://docs.google.com/forms/d/e/1FAIpQLSejTLefFFM-BG9ZFrGpo5q8XqPuarYLBDbKB7oETzbo2v_AqQ/viewform"   # Google-Formular, gleicher Link wie auf der Zela-Seite
SEITENTITEL = t("Wartungsarbeiten – KjG Mainz-Gonsenheim", "Maintenance – KjG Mainz-Gonsenheim")
reg("KjG – Katholische junge Gemeinde", "KjG – Catholic Young Community")
reg("KjG Mainz-Gonsenheim – Website im Umbau", "KjG Mainz-Gonsenheim – website under construction")
reg("E-Mail", "Email")
reg("noindex", "noindex")

html = f'''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{SEITENTITEL}</title>
  <meta name="description" content="KjG Mainz-Gonsenheim – Website im Umbau">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/inter-variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">{zaehler_tag()}{jsonld_tag()}
</head>
<body class="wartung">
<main class="wartung-in">
  <div class="lang"></div>
  <img class="wartung-schrift" src="assets/img/logo-header.svg" width="250" height="49" alt="KjG – Katholische junge Gemeinde">
  <!-- Zelt-Animation: Boden → Stange → Plane klappt auf → Eingang → Spannseile → Fähnchen weht (nur CSS, siehe style.css „Wartungsseite“) -->
  <svg class="zelt" viewBox="0 0 320 200" role="img" aria-label="{ZELT_ALT}">
    <line class="zelt-boden" x1="20" y1="180" x2="300" y2="180"/>
    <line class="zelt-stange" x1="160" y1="180" x2="160" y2="28"/>
    <g class="zelt-plane">
      <polygon class="zelt-links" points="160,50 70,180 160,180"/>
      <polygon class="zelt-rechts" points="160,50 250,180 160,180"/>
    </g>
    <polygon class="zelt-tuer" points="160,96 136,180 184,180"/>
    <line class="zelt-seil zelt-seil-l" x1="160" y1="52" x2="36" y2="180"/>
    <line class="zelt-seil zelt-seil-r" x1="160" y1="52" x2="284" y2="180"/>
    <path class="zelt-fahne" d="M160 28 L190 35 L160 42 Z"/>
  </svg>
  <h1>{TITEL}</h1>
  <p>{TEXT}</p>
  <!-- TEXT bearbeiten: Kontakt und Zela-Anmeldung (Google-Formular, öffnet in neuem Tab) -->
  <p class="wartung-kontakt">{ZELA_TEXT}</p>
  <div class="wartung-links">
    <a class="btn" href="mailto:kjg.mainzgonsenheim@gmail.com">E-Mail</a>
    <a class="btn btn-anmeldung" href="{ZELA_FORMULAR}" target="_blank" rel="noopener">{ZELA_BTN}</a>
  </div>
</main>
</body>
</html>
'''
open(os.path.join(root, "index.html"), "w").write(html)
print("ok Wartungsseite")
