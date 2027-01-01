"""Schalter für ganze Bereiche der Website. Nach einer Änderung neu bauen:  sh tools/build/bauen.sh

SOZIALES = False  →  Soziale Aktionen sind nicht verfügbar: kein Menüpunkt, kein Abschnitt auf der Startseite, kein Thema im
                     Kontaktformular, keine Einträge in der Sitemap; die Seiten selbst werden nicht erzeugt (Aufruf → „Seite nicht gefunden“).
SOZIALES = True   →  alles ist wieder da. Texte und Bilder bleiben in beiden Fällen in tools/build/ und bilder/ erhalten."""
SOZIALES = False

SOZIALE_SEITEN = ["soziale-aktionen.html", "72h-aktion.html", "tansania.html", "aktion.html", "klamottenspende.html"]
AUSGEBLENDET = [] if SOZIALES else SOZIALE_SEITEN
