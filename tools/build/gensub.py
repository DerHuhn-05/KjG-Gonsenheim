import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inhalt import *
from bausteine import *
from schalter import SOZIALES, AUSGEBLENDET
root = sys.argv[1]
REG = {}   # seite -> [(datei, wo)]

def bildname(page, n, where):
    name = f"{page}-{n}"
    REG.setdefault(page, []).append((name + ".jpg", where))
    return name

def img(page, n, where, cls="media", eager=False):
    return tag_bild(bildname(page, n, where), where, cls, eager)

DOWN = '<img class="down" src="icons/pfeil-unten.svg" width="14" height="16" alt="">'
SMALL_W = '<img class="pfeil" src="icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">'
CHEV = '<img class="chev" src="icons/chevron-unten.svg" width="22" height="13" alt="">'
MENU = '<span class="bar1"></span><span class="bar2"></span>'   # wird per CSS zum X animiert

NAV = [("zela-2027.html", "Zela 2027"), ("events.html", "Angebote"), ("soziale-aktionen.html", "Soziales"), ("team.html", "Team"), ("faq.html", "FAQ")]

def ZW(titel):
    """Überschrift, die zweizeilig umbricht (schmale Höchstbreite per CSS, Wortteilung über &shy;)"""
    breite = {"72h Aktion": "4.6em", "Trainee-Wochenende": "7.2em"}.get(titel, "6em")
    return f'<span class="zw" style="--zb:{breite}">{titel}</span>'

def br(*lines):
    return " ".join(lines)

FOOTER = TAG_FOOTER

def page(fname, title, active, main, desc="KjG Mainz-Gonsenheim – Katholische junge Gemeinde", extra_css="", extra_js=(), body_cls="", head_vor=""):
    html = f'''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
{head_vor}  <title>{title} – KjG Mainz-Gonsenheim</title>
  <meta name="description" content="{desc}">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/inter-variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="assets/css/unterseiten.css">
{extra_css}  <script src="assets/js/bilder.js"></script>
  <script src="assets/js/module.js"></script>
{skripte(*extra_js)}{zaehler_tag()}{jsonld_tag()}
</head>
<body class="sub nav-alt{body_cls}">
{tag_header(fname, active)}

<main>
{main}
</main>

{FOOTER}
</body>
</html>
'''
    if fname in AUSGEBLENDET:   # Bereich abgeschaltet (schalter.py): Seite nicht erzeugen, vorhandene Fassungen entfernen
        for p in (os.path.join(root, fname), os.path.join(root, "en", fname)):
            if os.path.exists(p): os.remove(p)
        return
    open(os.path.join(root, fname), "w").write(html)

def simple_hero(pg, title, inter=False, tight=False, short=False):
    cls = ' class="inter"' if inter else (' class="tight"' if tight else "")
    alt = f"Header-Bild {title}"
    return tag_hero(f"<h1{cls}>{title}</h1>", "hero-simple" + (" short" if short else ""), bildname(pg, 1, alt), alt)

def jump(items, extra):
    return tag_sprung([(f"#{i}", t) for i, t in items], "unter", extra)

JUMP_TVF = [("teaser", "Teaser"), ("vorbereitungen", "Vorbereitungen"), ("finanzen", "Finanzen")]

FREUNDE = [["Freunde mitbringen das lohnt sich! Dieses Jahr gibt es", "eine besondere Aktion. Wer einen Freund oder eine",
            "Freundin mitbringt, der oder die bisher noch nie bei", "einem unserr Zeltlager dabei war, der kann sich sparrt",
            "sich 20 € auf den Teilnahmebeitrag!"],
           ["In der digitalen Anmeldung gibt es dafür ein", "entsprechendes Feld, in dem der Name des",
            "mitgebrachten Freundes bzw. der Freundin angegeben", "werden kann."]]
PROGRAMM = [["Außerdem wird es im Vorfeld des Zeltlagers ein", "Vortreffen geben. Hier haben die Kinder die Möglichkeit,",
             "ihre Gruppenleiter kennenzulernen und erste Kontakte", "zu knüpfen. Eine separate Einladung mit allen weiteren",
             "Informationen zum Vortreffen wird rechtzeitig folgen."],
            ["Wir freuen uns auf viele bekannte und neue Gesichter", "und auf ein unvergessliches Zeltlager 2027 mit jeder",
             "Menge guter Laune, tollen Aktionen und schönen", "gemeinsamen Erinnerungen!"]]

def ext_zeile(url, label):
    """Externer Link unter einem Text: Pfeil + Text (nur diese beiden sind klickbar), öffnet in neuem Tab"""
    return f'<p class="ext-link"><a class="more-link" href="{url}" target="_blank" rel="noopener"><img class="right" src="icons/pfeil-rechts.svg" width="22" height="12" alt=""><span>{label}</span><span class="sr-only"> (öffnet in neuem Tab)</span></a></p>'

def text_abschnitt(title, paras, id_=None):
    """reiner Textabschnitt ohne Bild"""
    inhalt = f"<h2>{title}</h2>\n" + "\n".join(p if isinstance(p, str) else f"<p>{br(*p)}</p>" for p in paras)
    return tag_abschnitt(inhalt, "feature text-only", id=id_)

def feature(pg, n, title, paras, reverse=False, id_=None, cls="", anchors=()):
    assert not anchors
    alt = f"Bild {re.sub('<[^>]+>', '', title)}"
    inhalt = f"<h2>{title}</h2>\n" + "\n".join(p if isinstance(p, str) else f"<p>{br(*p)}</p>" for p in paras)
    klasse = "feature" + (" reverse" if reverse else "") + (f" {cls}" if cls else "")
    return tag_abschnitt(inhalt, klasse, bildname(pg, n, alt), alt, id=id_)

# ===================== Detailseiten (MoWo, 72h, Aktion, Gruppenstunde, Trainee) =====================
KONTAKT = "<kjg-kontakt></kjg-kontakt>"
KONTAKT_VERLEIH_TAG = f"<kjg-kontakt formular=\"kontakt.html\" nur-formular>\n<h2>{KONTAKT_VERLEIH[0]}</h2>\n<p>{KONTAKT_VERLEIH[2]}</p>\n</kjg-kontakt>"
def story(pg, anker, titel, absaetze_, bildnr, bild_links=False):
    """Abschnitt als Scrollytelling: das Bild bleibt beim Scrollen stehen, die Absätze sind einzelne Schritte –
    der aktive ist voll sichtbar, die übrigen blass (Steuerung: assets/js/ablauf.js)"""
    alt = f"Bild {re.sub('<[^>]+>', '', titel)}"
    schritte = []
    for j, (de, en) in enumerate(absaetze_):
        kopf = f"\n  <h2>{titel}</h2>" if j == 0 else ""
        schritte.append(f'''<div class="story-schritt">{kopf}
  <p>{t(de, en)}</p>
</div>''')
    nl = "\n"
    return f'''<section class="story{" links" if bild_links else ""}" id="{anker}">
 <div class="story-in">
  <div class="story-bild"><div class="story-rahmen">
{tag_bild(bildname(pg, bildnr, alt), alt, "media")}
  </div></div>
  <div class="story-schritte">
{nl.join(schritte)}
  </div>
 </div>
</section>'''

def mehr_links(links):
    """Block „Mehr dazu“ mit externen Links (öffnen in neuem Tab)"""
    punkte = "\n".join(f'  <li><a class="more-link" href="{u}" target="_blank" rel="noopener"><img class="right" src="icons/pfeil-rechts.svg" width="22" height="12" alt=""><span>{n}</span><span class="sr-only"> (öffnet in neuem Tab)</span></a></li>' for u, n in links)
    return f'''<section class="mehr-links">
 <div class="container">
  <h2>{MEHR_DAZU}</h2>
  <ul>
{punkte}
  </ul>
 </div>
</section>'''

def story_schritte(pg, anker, titel, schritte, bild_start, bild_links=False):
    """Abschnitt als Scrollytelling mit eigenem Bild je Schritt (soziale Aktionen): links die Schritte (Überschrift + Text),
    rechts das stehende Bild, das mit dem aktiven Schritt wechselt (Steuerung: assets/js/ablauf.js)"""
    bilder, html = [], []
    for k, ((tde, _ten), (de, _en)) in enumerate(schritte):
        alt = f"Bild {tde}"
        bilder.append(tag_bild(bildname(pg, bild_start + k, alt), alt, "media story-b"))
        text = vl(de, _en) if "{{" in de else de
        pfeile = "".join("\n  " + ext_zeile(u, l) for u, l in EXT_LINKS.get((pg, anker, k), []))
        html.append(f'''<div class="story-schritt" data-bild="{k}">
  <h3>{tde}</h3>
  <p>{text}</p>{pfeile}
</div>''')
    nl = "\n"
    return f'''<section class="story mit-bildern{" links" if bild_links else ""}" id="{anker}">
 <div class="story-in">
  <div class="story-bild"><div class="story-rahmen">
{nl.join(bilder)}
  </div></div>
  <div class="story-schritte">
  <h2>{titel}</h2>
{nl.join(html)}
  </div>
 </div>
</section>'''

def punkte(anker, titel, schritte, nummern=False):
    """Abschnitt ohne Bilder (Material ausleihen): Überschrift und drei Spalten nebeneinander, auf dem Handy untereinander.
    nummern=True: Ablauf mit Nummern 1–3, die eine Linie verbindet"""
    tag = "ol" if nummern else "ul"
    nl = "\n"
    html = nl.join(f"    <li><h3>{tde}</h3><p>{de}</p></li>" for (tde, _ten), (de, _en) in schritte)
    return f'''<section class="punkte{" nummern" if nummern else ""}" id="{anker}">
 <div class="container">
  <h2>{titel}</h2>
  <{tag}>
{html}
  </{tag}>
 </div>
</section>'''

def grafik_hero(pg, titel, text):
    """Geteiltes Kopfbild mit animierter Grafik (bilder/<seite>-1.svg): Material ausleihen, Kontakt, Impressum, Datenschutz"""
    alt = f"Header-Bild {titel}"
    return tag_hero_split(f"<h1>{titel}</h1>\n<p>{text}</p>", "hero-split small", bildname(pg, 1, alt), alt)

def _pflicht(p):
    return ' <span class="f-pflicht" aria-hidden="true">*</span>' if p else ""

def _feld(name, typ="text", pflicht=False, was=None, **attr):
    extra = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in attr.items())
    umgebung = f' data-was="{was}"' if was else ""
    return f'<div class="f-feld"{umgebung}><label for="f-{name}">{KF_TEXTE[name]}{_pflicht(pflicht)}</label><input id="f-{name}" name="{name}" type="{typ}"{" required" if pflicht else ""}{extra}></div>'

def _auswahl(name, pflicht=False, vorauswahl=None):
    opts = "".join(f'<option value="{v}"{" selected" if v == vorauswahl else ""}>{l}</option>' for v, l in KF_AUSWAHL[name])
    leer = "" if vorauswahl else f'<option value="">{KF_TEXTE["bitte"]}</option>'
    return (f'<div class="f-feld"><label for="f-{name}">{KF_TEXTE[name]}{_pflicht(pflicht)}</label>'
            f'<select id="f-{name}" name="{name}"{" required" if pflicht else ""}>{leer}{opts}</select></div>')

def _schalter(name, vorauswahl=None, was=None):
    """Zwei bis drei Optionen als Schalter (Radio-Knöpfe, die wie ein Slider aussehen): bricht auf dem Handy nicht um, Pflicht"""
    opts = "".join(f'<label><input type="radio" name="{name}" value="{v}" required{" checked" if v == vorauswahl else ""}><span>{l}</span></label>' for v, l in KF_AUSWAHL[name])
    umgebung = f' data-was="{was}"' if was else ""
    return (f'<div class="f-feld f-wahl"{umgebung} role="radiogroup" aria-labelledby="l-{name}"><span class="f-etikett" id="l-{name}">{KF_TEXTE[name]}{_pflicht(True)}</span>'
            f'<div class="f-schalter n{len(KF_AUSWAHL[name])}">{opts}</div></div>')

def _gruppe(thema, titel, *felder, offen=False):
    return f'<fieldset class="f-gruppe" data-thema="{thema}"{"" if offen else " hidden"}><legend>{titel}</legend>\n{chr(10).join(felder)}\n</fieldset>'

def _leihfelder():
    """Zelte und Bubble Balls: Hinweis „getrennte Anfragen“, bei Zelten die Zeltart (Haus-/Schlafzelte, Hauszelte vorausgewählt), Anzahl, Zeitraum – alles Pflicht außer Verein/Gruppe"""
    return [f'<p class="f-hinweis f-getrennt">{KF_TEXTE["leih_getrennt"]}</p>',
            _schalter("leih_zelt", vorauswahl="hauszelte", was="zelte"),
            _feld("leih_anzahl", "number", True, min=1, max=max(HOECHSTMENGE.values()), inputmode="numeric", **{f"data_max_{k}": v for k, v in HOECHSTMENGE.items()}),
            '<div class="f-zeile">' + _feld("leih_von", "date", True) + _feld("leih_bis", "date", True) + '</div>',
            f'<p class="f-hinweis">{KF_TEXTE["datum_hinweis"]}</p>',
            _feld("leih_gruppe", maxlength=120)]

def kontaktformular(vorauswahl=None):
    """vorauswahl="zelte"/"bubbleball": Formular für die Verleih-Seiten (nur diese zwei Themen, eines vorausgewählt, änderbar, ohne Einleitung);
    ohne Vorauswahl: allgemeines Kontaktformular mit allen Themen"""
    leihen = bool(vorauswahl)
    themen = [(v, l) for v, l in KF_THEMEN if (not leihen or v in ("zelte", "bubbleball")) and (SOZIALES or v != "soziales")]
    opts = "".join(f'<option value="{v}"{" selected" if v == vorauswahl else ""}>{l}</option>' for v, l in themen)
    leer = "" if leihen else f'<option value="">{KF_TEXTE["bitte"]}</option>'
    wahl = (f'<div class="f-feld"><label for="f-thema">{KF_TEXTE["thema_leihen" if leihen else "thema"]}{_pflicht(True)}</label>\n'
            f'    <select id="f-thema" name="thema" required>{leer}{opts}</select></div>')
    kopf = wahl if leihen else f'<p class="f-einleitung">{KF_EINLEITUNG}</p>\n  {wahl}'
    gruppen = "\n".join([
        _gruppe("zelte bubbleball", KF_TEXTE["ausleihen_titel"], *_leihfelder(), offen=leihen),
    ] + ([_gruppe("soziales", KF_TEXTE["soziales"], _auswahl("soz_thema"))] if SOZIALES else []))
    turnstile = (f'\n  <div class="cf-turnstile" data-sitekey="{TURNSTILE_SITEKEY}"></div>\n  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>' if TURNSTILE_SITEKEY else "")
    kontakt = f'''<div class="f-zeile">
    {_feld("name", pflicht=True, maxlength=100, autocomplete="name")}
    {_feld("email", "email", pflicht=True, maxlength=200, autocomplete="email")}
  </div>
  {_feld("telefon", "tel", maxlength=40, autocomplete="tel")}'''
    nachricht = f'''<div class="f-feld"><label for="f-nachricht"><span class="f-l-std"{" hidden" if leihen else ""}>{KF_TEXTE["nachricht"]}{_pflicht(True)}</span><span class="f-l-leihen"{"" if leihen else " hidden"}>{KF_TEXTE["nachricht_leihen"]}</span></label>
    <textarea id="f-nachricht" name="nachricht" rows="{5 if leihen else 7}"{"" if leihen else " required"} minlength="5" maxlength="2000"></textarea>
    <p class="f-hinweis">{KF_TEXTE["hinweis"]}</p>{"".join(f'<span class="f-tipp" data-tipp="{k}" hidden>{x}</span>' for k, v in KF_TIPPS.items() for x in v)}</div>'''
    ein = f'''<div class="f-ein"><input id="f-einwilligung" name="einwilligung" type="checkbox" required>
    <label for="f-einwilligung">{KF_TEXTE["ein1"]} <a href="datenschutz.html">{KF_TEXTE["ein2"]}</a> {KF_TEXTE["ein3"]}{_pflicht(True)}</label></div>'''
    mail = f'''<p class="f-hinweis f-mail">{KF_TEXTE["mail1"]} <a href="mailto:kjg.mainzgonsenheim@gmail.com">kjg.mainzgonsenheim@gmail.com</a>.</p>''' if leihen else ""
    reihenfolge = [kopf, gruppen, kontakt, nachricht] if leihen else [kopf, gruppen, kontakt, nachricht]
    return f'''<form class="formular{"" if leihen else " container"}" id="kontaktformular" novalidate data-endpoint="{FORMULAR_URL}" data-mail="kjg.mainzgonsenheim@gmail.com">
  {chr(10).join(reihenfolge)}
  {ein}
  <div class="f-falle" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>{turnstile}
  <p class="f-status" id="f-status" role="status" aria-live="polite" tabindex="-1"></p>
  <button class="f-senden" type="submit">{KF_TEXTE["senden"]}</button>
  {mail}
</form>'''

def anfrage_abschnitt(vorauswahl):
    """Abschnitt „Jetzt anfragen“ am Ende einer Verleih-Seite: Formular mit vorausgewähltem Material"""
    return f'''<section class="anfrage" id="anfrage">
  <div class="container"><h2>{KF_TEXTE["anfrage_titel"]}</h2><p class="anfrage-text">{KF_TEXTE["anfrage_text"]}</p></div>
{kontaktformular(vorauswahl)}
</section>'''

def detail(fname, h1, plain, wide=False, small=False, anmeldung=False, kontakt=False, links=None, anfrage=None):
    pg = fname[:-5]
    D = DETAIL[pg]
    cls = ' class="wide"' if wide else ""
    ta, pa = D["a"]; tb, pb = D["b"]
    sub = w(D["hero"][0], D["hero"][1], 40)
    alt = f"Header-Bild {plain}"
    kommentar = f'<!-- ANMELDE-LINK {plain}: #ANMELDE-LINK-HIER-EINTRAGEN durch die Adresse der Anmeldung ersetzen -->\n<a class="btn" href="#ANMELDE-LINK-HIER-EINTRAGEN">Anmeldung</a>' if anmeldung else ""
    hero_inhalt = f"<h1{cls}>{h1}</h1>\n<p>{sub}</p>" + ("\n" + kommentar if kommentar else "")
    S = STORY_SOZIAL.get(pg)
    if pg in CHIPS_ANGEBOTE:   # Angebote: Stichpunkte im Kopfbild (Alter, Termin, Ort)
        hero_inhalt += "\n" + chips_html(pg)
    if anfrage:   # Material ausleihen: ohne Bilder
        teil_a, teil_b = punkte("teaser", ta, S["a"]), punkte("vorbereitungen", tb, S["b"], nummern=True)
    elif S:   # soziale Aktionen: Schritte mit eigenem Bild
        teil_a = story_schritte(pg, "teaser", ta, S["a"], 2)
        teil_b = story_schritte(pg, "vorbereitungen", tb, S["b"], 2 + len(S["a"]), bild_links=True)
    else:
        teil_a = story(pg, "teaser", ta, pa, 2)
        teil_b = story(pg, "vorbereitungen", tb, pb, 3, bild_links=True)
    zitat = f'<div class="ablauf-zitat">\n{zitat_tag(pg)}\n</div>\n\n' if pg in QUOTE_SEITE else ""   # Zitat nur, wo es eins gibt
    mehr = "\n\n" + mehr_links(links) if links else ""
    main = f'''{tag_hero_split(hero_inhalt, "hero-split" + (" small" if small else ""), bildname(pg, 1, alt), alt)}

{jump([("teaser", ta), ("vorbereitungen", tb)] + ([("anfrage", KF_TEXTE["anfrage_sprung"])] if anfrage else []), "jump-detail")}

{zahlen_tag(pg)}

{teil_a}

{zitat}{teil_b}{chr(10) * 2 + angebot_faq(pg) if pg in ANGEBOT_FAQ else ""}''' + (f"\n\n{anfrage_abschnitt(anfrage)}" if anfrage else (f"\n\n{KONTAKT if kontakt is True else kontakt}" if kontakt else "")) + mehr   # Kontaktformular vor „Mehr dazu“
    page(fname, plain, "", main, desc=D["hero"][0], extra_js=("kontaktformular",) if anfrage else ("ablauf",), body_cls=" anim-unten" if pg in ANGEBOT_FAQ else "")   # nur Seiten, die selbst im Header stehen, werden fett

detail("mowo.html", "MoWo", "MoWo – Monsterwochenende", wide=True, anmeldung=False)   # Anmeldung: derzeit keine – Knopf ausgeblendet
detail("72h-aktion.html", ZW("72h Aktion"), "72h-Aktion", kontakt=True, links=LINKS_72H)
detail("aktion.html", ZW("Hilfe im Stadtteil"), "Hilfe im Stadtteil", small=True, kontakt=True)
detail("klamottenspende.html", ZW("Klamotten&shy;spende"), "Klamottenspende", small=True, kontakt=True)
detail("bubble-ball.html", "Bubble Ball", "Bubble Ball", small=True, anfrage="bubbleball")
detail("zeltverleih.html", "Zelte ausleihen", "Zelte ausleihen", small=True, anfrage="zelte")
detail("tansania.html", ZW("Hilfe für Tansania"), "Hilfe für Tansania", small=True, kontakt=True, links=ERDBEER_LINKS)
detail("gruppenstunde.html", ZW("Gruppen&shy;stunde"), "Gruppenstunde", anmeldung=False)
detail("trainee-wochenende.html", ZW("Trainee-Wochenende"), "Trainee-Wochenende", small=True, anmeldung=False)   # Anmeldung: derzeit keine – Knopf ausgeblendet

# ===================== Kachel-Übersichten =====================
def tiles(pg, items, ids, start=0):   # start=1, wenn davor schon eine Kachel mit Bild rechts steht
    out = []
    for k, (href, plain, h, cls, txt, extra) in enumerate(items):
        rev = " reverse" if (k + start) % 2 else ""   # Desktop: Bild abwechselnd rechts / links
        alt = f"Kachel-Bild {plain}"
        out.append(tag_eventkachel(f"<h2{extra}>{h}</h2>\n<p>{txt}</p>", f"event-tile {cls}{rev}", href, HERO_BILD[href], alt, id=ids[k]))
    return "\n".join(out)

EV = [("trainee-wochenende.html", "Trainee-Wochenende", ZW("Trainee-Wochenende"), "t3", ev("trainee"), ""),   # Reihenfolge überall: Trainee, MoWo (Mitte), Gruppenstunde zuletzt
      ("mowo.html", "MoWo", "MoWo", "t2", ev("mowo"), ""),
      ("gruppenstunde.html", "Gruppenstunde", ZW("Gruppen&shy;stunde"), "t1", ev("gruppenstunde"), "")]
page("events.html", "Unsere Angebote", "events.html", desc=BESCHREIBUNG["events"], main=f'''{simple_hero("events", "Unsere Angebote")}

{jump(JUMP_EVENTS, "jump-events")}

{zahlen_tag("events")}

<div class="events-list">
{tag_kachel(KACHEL_TEXT.format(h='Zela 2027', t='Auch in diesem Jahr veranstalten wir ein Zeltlager bei dem jeder mitfahren kann!'), "tile", "zela-2027.html", HERO_BILD["zela-2027.html"], "Kachel-Bild Zela 2027", id="zela")}
{tiles("events", EV, ["teaser", "vorbereitungen", "finanzen"], start=1)}
</div>''')

SA = [("72h-aktion.html", "72h Aktion", "72h Aktion", "t2", ev("72h"), ' class="narrow h72"'),
      ("tansania.html", T_ERDBEER, ZW("Hilfe für Tansania"), "t3", ev("erdbeer"), ""),
      ("aktion.html", T_HILFE, ZW("Hilfe im Stadtteil"), "t3", ev("hilfe"), ""),
      ("klamottenspende.html", T_KLAMOTTEN, ZW("Klamotten&shy;spende"), "t3", ev("klamotten"), "")]
page("soziale-aktionen.html", "Soziale Aktionen", "soziale-aktionen.html", desc=BESCHREIBUNG["soziale-aktionen"], main=f'''{simple_hero("soziale-aktionen", "Soziale Aktionen", tight=True)}

{jump(JUMP_SOZ, "jump-events")}

{zahlen_tag("soziale-aktionen")}

<div class="events-list">
{tiles("soziale-aktionen", SA, ["aktion-72h", "aktion-2", "aktion-3", "aktion-4"])}
</div>''')

KOPF_TEXT = {   # Satz unter dem Titel im Kopfbild
    "ausleihen": w("Zelte und Bubble Balls für eure Gruppe, euren Verein oder euer Fest.", "Tents and bubble balls for your group, your club or your party.", 34),
    "kontakt": w("Ihr habt eine Frage oder möchtet etwas ausleihen? Schreibt uns!", "Do you have a question or would you like to borrow something? Write to us!", 34),
    "impressum": w("Wer hinter dieser Website steht und wie man uns erreicht.", "Who is behind this website and how to reach us.", 34),
    "datenschutz": w("Welche Daten wir verarbeiten, wofür wir sie brauchen und welche Rechte du hast.", "Which data we process, what we need it for and which rights you have.", 34)}

# ===================== Material ausleihen (Übersicht) =====================
VERLEIH = [("bubble-ball.html", "Bubble Ball", "Bubble Ball", "t2", ev("bubble"), ""),
           ("zeltverleih.html", "Zelte ausleihen", "Zelte ausleihen", "t3", ev("zelte"), "")]
page("ausleihen.html", "Material ausleihen", "", desc=BESCHREIBUNG["ausleihen"], main=f'''{grafik_hero("ausleihen", "Material ausleihen", KOPF_TEXT["ausleihen"])}

{jump(JUMP_AUSLEIHEN, "jump-events")}

{zahlen_tag("ausleihen")}

<div class="events-list">
{tiles("ausleihen", VERLEIH, ["bubble-ball", "zelte"])}
</div>

<div class="container">
{text_abschnitt(AUSLEIHEN_ABLAUF[0], absaetze(AUSLEIHEN_ABLAUF[1]), id_="ablauf")}
</div>

{KONTAKT_VERLEIH_TAG}''')

# ===================== Kontakt (Formular) =====================
page("kontakt.html", "Kontakt", "", desc=BESCHREIBUNG["kontakt"], main=f'''{grafik_hero("kontakt", "Kontakt", KOPF_TEXT["kontakt"])}

{kontaktformular()}''', extra_js=("kontaktformular",))

# ===================== FAQ =====================
qs = faq_html(9)
page("faq.html", "FAQ", "faq.html", desc=BESCHREIBUNG["faq"], main=f'''{tag_hero_split("<h1>FAQ</h1>\n<p>" + w("Hier findet ihr Antworten auf die Fragen, die uns am häufigsten gestellt werden.", "Here you will find answers to the questions we are asked most often.", 34) + "</p>", "hero-split reverse", bildname("faq", 1, "Header-Bild FAQ"), "Header-Bild FAQ")}

<section class="faq">
  <div class="container">
    <h2>Häufig gestellte Fragen</h2>
    <div class="faq-list">
{qs}
    </div>
  </div>
</section>''')


# ===================== Über uns =====================
KARTE = f'''<section class="karte-sektion" id="karte" aria-labelledby="karte-h">
  <div class="karte-buehne">
    <svg class="karte" viewBox="0 0 2400 2607" role="img" aria-labelledby="karte-t" focusable="false">
      <title id="karte-t">{KARTE_ALT}</title>
{open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "karte", "karte_body.svgpart")).read()}
    </svg>
    <svg class="karte-linie" aria-hidden="true" focusable="false"><path class="karte-linie-halo" d=""/><path class="karte-linie-pfad" d=""/><circle class="karte-linie-halo-punkt" r="9" cx="0" cy="0"/><circle class="karte-linie-punkt" r="5.5" cx="0" cy="0"/></svg>
    <div class="karte-label">
      <h2 id="karte-h">{KARTE_LABEL}</h2>
      <p><span>{KARTE_ADRESSE[0]}</span> <span>{KARTE_ADRESSE[1]}</span></p>
      <a class="karte-btn" href="{MAPS_URL}" target="_blank" rel="noopener">{MAPS_BTN}<span class="sr-only"> {MAPS_NEU}</span></a>
    </div>
    <p class="karte-quelle"><a href="{URL_OSM}" target="_blank" rel="noopener">{KARTE_QUELLE}</a></p>
    <kjg-scrollhinweis></kjg-scrollhinweis>
  </div>
</section>'''

page("ueber-uns.html", "Über uns", "", desc=BESCHREIBUNG["ueber-uns"], main=f'''{simple_hero("ueber-uns", "Über uns", inter=True)}

{jump(JUMP_WER, "jump-detail")}

{zahlen_tag("ueber-uns")}

<div class="wer-flow">
<div class="container">
{feature("ueber-uns", 2, WER_A[0], absaetze(WER_A[1]), reverse=True, id_="teaser")}
</div>

<div class="container">
{text_abschnitt(WER_C[0], absaetze(WER_C[1]), id_="werte")}
</div>

<section class="karte-titel"><div class="container"><h2>{KARTE_TITEL}</h2></div></section>

{KARTE}

<div class="container">
{feature("ueber-uns", 4, WER_B[0], [[vl(d, e, 48)] for d, e in WER_B_LINKS] + [ext_zeile(u, l) for u, l in WER_B_PFEILE], reverse=True, id_="finanzen", cls="h143 tight")}
</div>


{tag_kachel(KACHEL_TEXT.format(h='Zela 2027', t='Auch in diesem Jahr veranstalten wir ein Zeltlager bei dem jeder mitfahren kann!'), "tile", "zela-2027.html", HERO_BILD["zela-2027.html"], "Bild Zeltlager 2027", id="vorbereitungen")}

{tag_kachel(KACHEL_TEXT.format(h='Unser Team', t='Wer genau wir sind und welche Aufgaben jeder hat kannst du hier erfahren'), "tile reverse", "team.html", HERO_BILD["team.html"], "Bild Unser Team")}
</div>''', extra_js=("karte",))

# ===================== Unser Team =====================
# Zahlenband nach Entwurf „Frame 463“: (Icon, x, y des Icons, Zahl, Beschriftung, Spaltenmitte) – x/Mitte relativ zum Rasterrand (100 px)
STATS = [("gruppenleiter", 110, 37, str(ANZAHL_GRUPPENLEITER), "Gruppenleiter", 134.5),
         ("zelte", 437, 39, str(ANZAHL_ZELTE), "Schlafzelte", 457.5),
         ("dioezesanverbaende", 760, 32, "24", "Diözesanverbänden", 781.5),
         ("kjg-seit", 1083, 32, str(KJG_SEIT), "KjG seit", 1105.5)]
ICON_W = {"gruppenleiter": (48, 36), "zelte": (42, 33), "dioezesanverbaende": (44, 44), "kjg-seit": (45, 44)}
stats = "\n".join(
    f'''    <li style="left:{c - 150:.1f}px"><img class="icon" src="icons/team-{k}.svg" width="{ICON_W[k][0]}" height="{ICON_W[k][1]}" alt="" style="left:{x - (c - 150):.2f}px;top:{y:.2f}px"><span class="num">{n}</span><span class="label">{l}</span></li>'''
    for k, x, y, n, l, c in STATS)

GRUPPEN = ["lagerleitung"] * 3 + ["planungsleitung"] * 3 + ["pfarrleitung"] * 2
GRUPPEN_NAME = dict(JUMP_TEAM)

def feuer_html():
    leute, infos = [], []
    k = 0
    for gruppe in ("lagerleitung", "planungsleitung", "pfarrleitung"):
        for (name, rolle, _re, d1, _e1, d2, _e2) in TEAM[gruppe]:
            chips_de, _chips_en, lied = FEUER_PERSON[k]
            alt = "Foto " + name
            reg(alt, "Photo of " + name)
            bild = img("team", k + 2, alt, "media")
            leute.append(f'<li class="feuer-p" data-gruppe="{gruppe}"><div class="feuer-foto">{bild}</div><span class="feuer-name">{name}</span></li>')
            chips = "".join(f"<li>{c}</li>" for c in chips_de)
            infos.append(f'''<article class="feuer-it" data-gruppe="{gruppe}">
  <p class="feuer-lab">{GRUPPEN_NAME[gruppe]}</p>
  <h3>{name}</h3>
  <p class="feuer-rolle">{rolle}</p>
  <p class="feuer-text">{d1}</p>
  <blockquote><span class="feuer-vor">{FEUER_ERZAEHLT}</span>{d2}</blockquote>
  <ul class="feuer-chips">{chips}</ul>
  <p class="feuer-lied"><span>{FEUER_LIED}</span> {lied}</p>
</article>''')
            k += 1
    nl = "\n"
    return f'''<section class="feuer" id="lagerfeuer" aria-label="{t("Lagerfeuer", "Campfire")}">
  <span id="lagerleitung" class="feuer-anker"></span><span id="planungsleitung" class="feuer-anker"></span><span id="pfarrleitung" class="feuer-anker"></span>
  <div class="feuer-buehne">
    <div class="feuer-ring">
      <div class="feuer-bahn" aria-hidden="true"></div>
      <div class="feuer-stelle" aria-hidden="true">
        <svg viewBox="0 0 200 260">
                    <path class="flamme f1" d="M100 18 C146 78 176 124 154 196 C142 232 58 232 46 196 C26 124 62 86 100 18Z" fill="#F05B83"/>
          <path class="flamme f2" d="M100 64 C132 106 150 140 136 196 C128 222 72 222 64 196 C52 142 76 112 100 64Z" fill="#FF9C8F"/>
          <path class="flamme f3" d="M100 118 C118 140 126 164 118 196 C112 210 88 210 82 196 C74 164 86 140 100 118Z" fill="#FFE6E0"/>
          <g transform="translate(0 6)"><rect x="34" y="214" width="132" height="22" rx="11" fill="#fff" fill-opacity=".55" transform="rotate(-8 100 225)"/><rect x="34" y="214" width="132" height="22" rx="11" fill="#fff" fill-opacity=".85" transform="rotate(10 100 225)"/>
          <circle cx="40" cy="244" r="12" fill="#fff" fill-opacity=".35"/><circle cx="66" cy="250" r="11" fill="#fff" fill-opacity=".5"/><circle cx="134" cy="250" r="11" fill="#fff" fill-opacity=".35"/><circle cx="160" cy="244" r="12" fill="#fff" fill-opacity=".5"/></g>
        </svg>
      </div>
      <ul class="feuer-leute">
{nl.join(leute)}
      </ul>
    </div>
    <div class="feuer-info">
{nl.join(infos)}
    </div>
    <div class="feuer-dots" role="group" aria-label="{t("Person wählen", "Choose a person")}"></div>
    <kjg-scrollhinweis></kjg-scrollhinweis>
  </div>
</section>'''

page("team.html", "Unser Team", "team.html", desc=BESCHREIBUNG["team"], main=f'''{simple_hero("team", "Unser Team", short=True)}

<section class="stats" aria-label="Zahlen">
  <ul>
{stats}
  </ul>
</section>

{jump(JUMP_TEAM, "jump-team")}

<section class="feuer-intro">
  <div class="container">
    <h2>{FEUER_INTRO[0]}</h2>
    <p>{FEUER_INTRO[1]}</p>
  </div>
</section>

{feuer_html()}
''', extra_css='  <link rel="stylesheet" href="assets/css/lagerfeuer.css">\n', extra_js=("lagerfeuer",))

# ===================== Impressum & Datenschutz =====================
for f, t in [("impressum.html", "Impressum"), ("datenschutz.html", "Datenschutz"), ("datenschutz-zela-2027.html", "Datenschutzerklärung Zela 2027")]:
    body = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f[:-5] + ".main")).read().strip()
    body = body.removeprefix("<main>").removesuffix("</main>").strip()
    body = body.replace(f'<section class="hero-simple"><h1>{t}</h1></section>', grafik_hero(f[:-5], t, KOPF_TEXT[f[:-5]]) if f[:-5] in KOPF_TEXT else simple_hero(f[:-5], t))
    if f == "datenschutz-zela-2027.html":   # Titel im Kopfbild zweizeilig: „Datenschutzerklärung“ / „Zela 2027“
        body = body.replace(f">{t}</h1>", '><span class="z">Datenschutzerklärung</span><span class="z">Zela 2027</span></h1>', 1)
    if not SOZIALES: body = body.replace("MoWo, 72h-Aktion, Trainee", "MoWo, Trainee")
    if f == "datenschutz.html" and FORMULAR_URL:
        assert DS_FORMULAR_ALT in body
        body = body.replace(DS_FORMULAR_ALT, DS_FORMULAR_NEU)
    if f == "datenschutz.html" and ZAEHLER_NAME:   # Datenschutztext an den Besucherzähler anpassen
        for alt, neu in DS_ZAEHLER:
            assert alt in body, alt
            body = body.replace(alt, neu)
    page(f, t, "", body, extra_js=("telefon",) if f == "impressum.html" else (),
         body_cls=(" nur-startseite" if f.startswith("datenschutz") else "") + (" ds-zela" if f == "datenschutz-zela-2027.html" else ""))   # Datenschutzseiten: interne Links führen auf index.html (kopfzeile.js)


import inhalt as _inhalt
_t = _inhalt.t   # (t wird oben als Schleifenvariable überschrieben)
_inhalt.reg("Seite nicht gefunden – KjG Mainz-Gonsenheim", "Page not found – KjG Mainz-Gonsenheim")
_inhalt.reg("Diese Seite gibt es nicht.", "This page does not exist.")
# ===================== 404-Seite (GitHub Pages zeigt sie bei jeder unbekannten Adresse) =====================
# Die Seite kann unter beliebig tiefen Pfaden erscheinen, deshalb setzt ein kleines Skript als Erstes <base> auf die Hauptadresse der Website
# (Projektseite auf github.io: /Projektname/, eigene Domain: /; englische Version: zusätzlich en/). Danach stimmen alle relativen Links.
BASE_404 = """  <meta name="robots" content="noindex">
  <script>(function(){var h=location.hostname,r=/\\.github\\.io$/.test(h)?"/"+(location.pathname.split("/")[1]||"")+"/":"/";if(document.documentElement.lang==="en")r+="en/";var b=document.createElement("base");b.setAttribute("href",r.replace("//","/"));document.head.appendChild(b)})()</script>
"""
page("404.html", "Seite nicht gefunden", "", f'''<main class="fehler">
  <div class="wrap">
    <div class="fehler-text">
      <!-- ÜBERSCHRIFT bearbeiten -->
      <h1>{_t("Hoppla, falsch abgebogen!", "Oops, wrong turn!")}</h1>
      <!-- TEXT bearbeiten (Zeilenumbrüche passieren automatisch) -->
      <p>{_t("Diese Seite gibt es nicht (mehr) oder die Adresse stimmt nicht ganz. Kein Problem – von hier findest du zurück ins Lager.", "This page does not exist (any more) or the address is not quite right. No problem – from here you can find your way back to camp.")}</p>
      <a class="fehler-btn" href="index.html">{_t("Zur Startseite", "Back to the home page")}</a>
    </div>
    <img class="fehler-bild" src="assets/img/seite-verirrt.svg" width="560" height="330" alt="{_t("Illustration: ein Zelt und ein Wegweiser, der in die falsche Richtung zeigt", "Illustration: a tent and a signpost pointing the wrong way")}">
  </div>
</main>''', desc="Diese Seite gibt es nicht.", body_cls=" fehlerseite", head_vor=BASE_404)

print("ok", sum(len(v) for v in REG.values()), "Bildflächen")
