"""Schreibt Kartenpfade kompakt: erster Punkt absolut (M), danach relative Schritte (l) mit 1 Nachkommastelle,
ohne überflüssige Nullen und Trennzeichen. Gleiche Form, rund 40 % weniger Bytes. Wird von karte.py benutzt;
einmalig auch direkt auf karte_body.svgpart angewendet:  python3 tools/build/karte/kompakt.py"""
import re, os

def zahl(z):   # z in Zehnteln (int) -> kürzeste Schreibweise: 12, 1.5, .5, -.5
    s = ("-" if z < 0 else "") + (f"{abs(z) // 10}" if abs(z) % 10 == 0 else f"{abs(z) / 10:.1f}".lstrip("0") if abs(z) < 10 else f"{abs(z) / 10:.1f}")
    return s

def folge(zahlen):
    out = ""
    for s in zahlen:
        out += s if (not out or s[0] == "-" or (s[0] == "." and "." in re.split(r"[ \-]", out)[-1])) else " " + s
    return out

def kompakt(d):
    teile = []
    for sub, z in re.findall(r"M([^MZ]*)(Z?)", d):
        pts = [tuple(round(float(v) * 10) for v in p.split(",")) for p in sub.split()]
        if not pts: continue
        x0, y0 = pts[0]
        t = "M" + folge([zahl(x0), zahl(y0)])
        if len(pts) > 1:
            rel, (px, py) = [], pts[0]
            for x, y in pts[1:]: rel += [zahl(x - px), zahl(y - py)]; px, py = x, y
            t += "l" + folge(rel)
        teile.append(t + z)
    return "".join(teile)

def svg_kompakt(s):   # nur reine Linienpfade (M, Koordinaten, Z) umschreiben; Pin (Kurven) bleibt
    return re.sub(r' d="([MZ\d.,\s\-]+)"', lambda m: ' d="' + kompakt(m[1]) + '"', s)

if __name__ == "__main__":
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "karte_body.svgpart")
    s = open(p).read(); n = svg_kompakt(s); open(p, "w").write(n)
    print(len(s), "->", len(n))
