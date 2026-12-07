"""Erzeugt die kurzen Modul-Tags (siehe assets/js/module.js) für die Seiten."""
from html import escape as _e
from inhalt import ZAEHLER_NAME

def esc(s):
    return _e(str(s), quote=True)

def tag_header(seite, aktiv=""):
    return f'<kjg-header seite="{seite}"' + (f' aktiv="{aktiv}"' if aktiv else "") + "></kjg-header>"

TAG_FOOTER = "<kjg-footer></kjg-footer>"

def tag_bild(name, alt, klasse=None, eager=False):
    k = f' klasse="{klasse}"' if klasse and klasse != "media" else ""
    return f'<kjg-bild name="{name}" alt="{esc(alt)}"{k}{" eager" if eager else ""}></kjg-bild>'

def tag_sprung(punkte, variante="unter", klasse=""):
    """punkte: (href, text) oder (href, text, x, zeile)"""
    inner = []
    for p in punkte:
        extra = f' x="{p[2]}" r="{p[3]}"' if len(p) > 2 else ""
        inner.append(f'  <a href="{p[0]}"{extra}>{p[1]}</a>')
    kl = f' klasse="{klasse}"' if klasse else ""
    return f'<kjg-sprung variante="{variante}"{kl}>\n' + "\n".join(inner) + "\n</kjg-sprung>"

def _opt(**kw):
    return "".join(f' {k.replace("_", "-")}="{esc(v)}"' for k, v in kw.items() if v not in (None, ""))

# Text einer Kachel: nur Überschrift (h) und Text (t) bearbeiten – Zeilenumbrüche setzt der Browser selbst (kein <br> nötig).
# Die Kommentare stehen auch im fertigen HTML, damit man die Stellen dort wiederfindet.
KACHEL_TEXT = "<!-- ÜBERSCHRIFT bearbeiten -->\n<h2>{h}</h2>\n<!-- TEXT bearbeiten (Zeilenumbrüche passieren automatisch) -->\n<p>{t}</p>"

def tag_kachel(inhalt, klasse, href, bild, bild_alt, link="genauere infos", id=None):
    return f'<kjg-kachel{_opt(klasse=klasse, id=id, href=href, link=link, bild=bild, bild_alt=bild_alt)}>\n{inhalt}\n</kjg-kachel>'

def tag_eventkachel(inhalt, klasse, href, bild, bild_alt, link="genauere Infos", id=None):
    return f'<kjg-eventkachel{_opt(klasse=klasse, id=id, href=href, link=link, bild=bild, bild_alt=bild_alt)}>\n{inhalt}\n</kjg-eventkachel>'

def tag_karte(inhalt, href, bild, bild_alt, link="Weitere Informationen"):
    return f'<kjg-karte{_opt(href=href, link=link, bild=bild, bild_alt=bild_alt)}>\n{inhalt}\n</kjg-karte>'

def tag_abschnitt(inhalt, klasse, bild=None, bild_alt=None, id=None):
    return f'<kjg-abschnitt{_opt(klasse=klasse, id=id, bild=bild, bild_alt=bild_alt)}>\n{inhalt}\n</kjg-abschnitt>'

def tag_zitat(inhalt, klasse, bild, bild_alt):
    return f'<kjg-zitat{_opt(klasse=klasse, bild=bild, bild_alt=bild_alt)}>\n{inhalt}\n</kjg-zitat>'

def tag_frage(frage, antwort):
    return f"<kjg-frage><span>{frage}</span><p>{antwort}</p></kjg-frage>"

def tag_hero(titel_html, klasse, bild, bild_alt):
    return f'<kjg-hero{_opt(klasse=klasse, bild=bild, bild_alt=bild_alt)}>\n{titel_html}\n</kjg-hero>'

def tag_hero_split(inhalt, klasse, bild, bild_alt):
    return f'<kjg-hero-split{_opt(klasse=klasse, bild=bild, bild_alt=bild_alt)}>\n{inhalt}\n</kjg-hero-split>'

# Kacheln und Karten zeigen das Header-Bild der Seite, auf die sie verlinken (ein Bild, an einer Stelle hochladen)
HERO_BILD = {
    "zela-2027.html": "zela-1", "team.html": "team-1", "ueber-uns.html": "ueber-uns-1", "events.html": "events-1",
    "soziale-aktionen.html": "soziale-aktionen-1", "gruppenstunde.html": "gruppenstunde-1", "mowo.html": "mowo-1",
    "trainee-wochenende.html": "trainee-wochenende-1", "72h-aktion.html": "72h-aktion-1", "aktion.html": "aktion-1",
    "klamottenspende.html": "klamottenspende-1",
    "tansania.html": "tansania-1",
    "ausleihen.html": "ausleihen-1", "kontakt.html": "kontakt-1", "bubble-ball.html": "bubble-ball-1", "zeltverleih.html": "zeltverleih-1",
}

def jsonld_tag(zela=False):
    """Strukturierte Angaben (schema.org) für Suchmaschinen und KI: wer wir sind, wo, zu wem wir gehören; auf der Zela-Seite zusätzlich das Zeltlager"""
    import json
    from inhalt import SEITE_URL, URL_KJG_DE, URL_INSTAGRAM
    org = {"@type": "Organization", "name": "KjG Mainz-Gonsenheim", "alternateName": "Katholische junge Gemeinde Mainz-Gonsenheim",
           "url": SEITE_URL, "email": "kjg.mainzgonsenheim@gmail.com",
           "address": {"@type": "PostalAddress", "streetAddress": "Pfarrer-Grimm-Strasse 1", "postalCode": "55124", "addressLocality": "Mainz", "addressCountry": "DE"},
           "parentOrganization": {"@type": "Organization", "name": "KjG Deutschland", "url": URL_KJG_DE},
           "sameAs": [URL_INSTAGRAM]}
    graph = [org]
    if zela:
        graph.append({"@type": "Event", "name": "Zela 2027 – Zeltlager der KjG Mainz-Gonsenheim", "startDate": "2027-06-24", "endDate": "2027-08-04",
                      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", "typicalAgeRange": "9-14",
                      "location": {"@type": "Place", "name": "Faulbach-Breitenbrunn", "address": "Faulbach-Breitenbrunn"},
                      "organizer": {"@type": "Organization", "name": "KjG Mainz-Gonsenheim", "url": SEITE_URL}})
    return '\n  <script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"

def zaehler_tag():
    """Besucherzähler (GoatCounter): nur, wenn ZAEHLER_NAME in inhalt.py gesetzt ist; ohne Cookies"""
    if not ZAEHLER_NAME:
        return ""
    return f'\n  <script data-goatcounter="https://{ZAEHLER_NAME}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>'

# Skripte im <head>: gemeinsame Helfer zuerst, dann die Teile, die jede Seite braucht, dann seitenspezifische
SKRIPTE_IMMER = ["gemeinsam", "kopfzeile", "einflug", "kennzahlen"]
def skripte(*extra):
    return "\n".join(f'  <script src="assets/js/{n}.js" defer></script>' for n in SKRIPTE_IMMER + list(extra))
