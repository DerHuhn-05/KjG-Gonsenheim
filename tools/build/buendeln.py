# Fasst die CSS-/JS-Dateien jeder Seite zu je einer minimierten Datei in assets/dist/ zusammen (weniger Anfragen, kleinere Dateien).
# Läuft nach dem Seitenbau: ersetzt in den fertigen HTML-Dateien die Reihen aus <link rel=stylesheet> bzw. <script src=…> durch Bündel.
# Zum Bearbeiten bleiben assets/css und assets/js die Quellen; assets/dist wird bei jedem Build neu erzeugt (braucht „npm ci“ für esbuild).
import hashlib, json, pathlib, re, subprocess, sys
root = pathlib.Path(sys.argv[1]).resolve()
bundles = {}   # Ausgabedatei -> (Art, Quelldateien)

def reihe(zeile, art, spaet=False):
    """Regex für eine zusammenhängende Reihe gleichartiger Tags."""
    return re.compile(f"(?:{zeile})+")

def ersetzen(text, rx, art, tag):
    def f(m):
        pre = re.search(r'(?:href|src)="((?:\.\./)?)assets', m.group(0))[1]
        namen = re.findall(rf'assets/{art}/([\w-]+)\.{art}', m.group(0))
        quellen = [f"assets/{art}/{n}.{art}" for n in namen]
        out = f"assets/dist/{art}-{hashlib.md5('|'.join(quellen).encode()).hexdigest()[:6]}.{art}"
        bundles[out] = (art, quellen)
        return tag(pre + out)
    return rx.sub(f, text)

V = r'(?:\?v=\w+)?'
rx_css = reihe(rf'  <link rel="stylesheet" href="(?:\.\./)?assets/css/[\w-]+\.css{V}">\n?', "css")
rx_kopf = reihe(rf'  <script src="(?:\.\./)?assets/js/(?:bilder|module)\.js{V}"></script>\n', "js")
rx_spaet = reihe(rf'  <script src="(?:\.\./)?assets/js/[\w-]+\.js{V}" defer></script>\n?', "js")
for f in list(root.glob("*.html")) + list(root.glob("en/*.html")):
    t = f.read_text()
    t = ersetzen(t, rx_css, "css", lambda u: f'  <link rel="stylesheet" href="{u}">\n')
    t = ersetzen(t, rx_kopf, "js", lambda u: f'  <script src="{u}"></script>\n')
    t = ersetzen(t, rx_spaet, "js", lambda u: f'  <script src="{u}" defer></script>\n')
    f.write_text(t)

dist = root / "assets/dist"
dist.mkdir(exist_ok=True)
for alt in dist.iterdir(): alt.unlink()
spec = [{"out": o, "art": a, "quellen": q} for o, (a, q) in sorted(bundles.items())]
subprocess.run(["node", str(root / "tools/build/buendeln.mjs"), str(root), json.dumps(spec)], check=True)
