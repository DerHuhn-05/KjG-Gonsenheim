"""Sitemap und robots.txt für Suchmaschinen.
sitemap.xml listet jede Seite (deutsch und englisch, mit Verweis auf die jeweils andere Sprache), damit Google auch die
Unterseiten findet – auch wenn die Startseite gerade nur die Wartungsseite ist. Adresse: SEITE_URL in inhalt.py."""
import sys, os, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inhalt import SEITE_URL
root = sys.argv[1]
basis = SEITE_URL if SEITE_URL.endswith("/") else SEITE_URL + "/"
seiten = sorted(os.path.basename(p) for p in glob.glob(os.path.join(root, "*.html")) if os.path.basename(p) != "404.html")
# index.html ist die Hauptadresse der Website ohne Dateinamen
def adresse(sprache, f):
    pfad = ("en/" if sprache == "en" else "") + ("" if f == "index.html" and sprache == "de" else f)
    if f == "index.html" and sprache == "en": pfad = "en/"
    return basis + pfad

zeilen = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for f in seiten:
    for sprache in ("de", "en"):
        if sprache == "en" and not os.path.exists(os.path.join(root, "en", f)): continue
        zeilen += ["  <url>", f"    <loc>{adresse(sprache, f)}</loc>",
                   f'    <xhtml:link rel="alternate" hreflang="de" href="{adresse("de", f)}"/>',
                   f'    <xhtml:link rel="alternate" hreflang="en" href="{adresse("en", f)}"/>', "  </url>"]
zeilen.append("</urlset>")
open(os.path.join(root, "sitemap.xml"), "w").write("\n".join(zeilen) + "\n")
open(os.path.join(root, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {basis}sitemap.xml\n")
print("ok Sitemap:", len(seiten) * 2, "Adressen")
