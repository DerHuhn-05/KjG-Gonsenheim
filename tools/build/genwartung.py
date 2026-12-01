"""Wartungsseite (index.html): solange die neue Website im Umbau ist, sehen Besucher*innen nur diese Seite.
Die eigentliche Startseite liegt unter startseite.html.
Wieder freischalten: in bauen.sh die Zeile mit genwartung.py entfernen und in genstart.py "startseite.html" zurück auf "index.html" setzen."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inhalt import t, reg
root = sys.argv[1]

TITEL = t("Wir bauen gerade um", "We are rebuilding")
TEXT = t("Unsere Website befindet sich gerade in Wartungsarbeiten. Wir bauen für euch um – schon bald ist die neue Seite der KjG Mainz-Gonsenheim online.",
         "Our website is currently undergoing maintenance. We are rebuilding it for you – the new KjG Mainz-Gonsenheim website will be online soon.")
KONTAKT = t("Bis dahin erreicht ihr uns per E-Mail oder auf Instagram.", "Until then you can reach us by email or on Instagram.")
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
  <meta name="robots" content="noindex">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/inter-variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body class="wartung">
<main class="wartung-in">
  <div class="lang"></div>
  <img class="wartung-logo" src="assets/img/logo-icon.svg" width="192" height="190" alt="">
  <img class="wartung-schrift" src="assets/img/logo-header.svg" width="250" height="49" alt="KjG – Katholische junge Gemeinde">
  <h1>{TITEL}</h1>
  <p>{TEXT}</p>
  <p class="wartung-kontakt">{KONTAKT}</p>
  <div class="wartung-links">
    <a class="btn" href="mailto:kjg.mainzgonsenheim@gmail.com">E-Mail</a>
    <a class="btn" href="https://www.instagram.com/kjg_gonsenheim" target="_blank" rel="noopener">Instagram</a>
  </div>
</main>
</body>
</html>
'''
open(os.path.join(root, "index.html"), "w").write(html)
print("ok Wartungsseite")
