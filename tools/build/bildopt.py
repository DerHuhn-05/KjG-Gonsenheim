"""Bilder für das Web aufbereiten (läuft beim Bauen aus genbilder.py):
1. Ortsdaten entfernen: Kamera-Fotos (JPG) enthalten oft GPS-Koordinaten. Der EXIF-Block wird verlustfrei aus der
   Originaldatei in bilder/ gelöscht (Bildpunkte bleiben unverändert), sofern das Foto nicht über EXIF gedreht wird.
2. WebP-Fassungen in mehreren Breiten nach assets/bilder/ (NAME-BREITE-PRÜFSUMME.webp, ohne Metadaten).
   Der Browser lädt davon nur die Breite, die er braucht (srcset) – statt bis zu 8 MB nur noch ca. 100–300 KB.
   Neue oder geänderte Fotos bekommen eine neue Prüfsumme; veraltete Fassungen werden gelöscht.
3. Zu große Originale (über 2400 px oder über 600 KB) in bilder/ selbst verkleinern: längste Seite höchstens 2400 px, JPEG-Qualität 82.
   Dateiname und Endung bleiben gleich, die Seite merkt davon nichts."""
import hashlib, os, struct
from PIL import Image, ImageOps

BREITEN = (640, 1280, 2048)
QUALITAET = 72
ORIGINAL_MAX, ORIGINAL_KB = 2400, 600

def original_verkleinern(pfad):
    """Verkleinert ein zu großes Original in bilder/ (Bild bleibt, nur weniger Pixel/Bytes). True, wenn geändert."""
    if not pfad.lower().endswith((".jpg", ".jpeg", ".png", ".webp")): return False
    with Image.open(pfad) as im:
        if im.info.get("comment") == b"kjg-web": return False   # schon einmal verkleinert: nie erneut komprimieren
        if max(im.size) <= ORIGINAL_MAX and os.path.getsize(pfad) <= ORIGINAL_KB * 1024: return False
        im = ImageOps.exif_transpose(im)
        f = min(1, ORIGINAL_MAX / max(im.size))
        if f < 1: im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
        art = {"jpg": "JPEG", "jpeg": "JPEG", "png": "PNG", "webp": "WEBP"}[pfad.rpartition(".")[2].lower()]
        if art == "JPEG": im = im.convert("RGB")
        vorher = os.path.getsize(pfad)
        im.save(pfad + ".tmp", art, **({"quality": 82, "optimize": True, "progressive": True, "comment": b"kjg-web"} if art == "JPEG" else {"optimize": True} if art == "PNG" else {"quality": 82}))
    if os.path.getsize(pfad + ".tmp") >= vorher: os.remove(pfad + ".tmp"); return False
    os.replace(pfad + ".tmp", pfad)
    print(f"  verkleinert: {os.path.basename(pfad)} {vorher // 1024} KB -> {os.path.getsize(pfad) // 1024} KB")
    return True

def _exif_segmente(b):
    """(start, ende) aller APP1-Exif-Segmente einer JPEG-Datei."""
    if b[:2] != b"\xff\xd8": return []
    i, seg = 2, []
    while i + 4 <= len(b) and b[i] == 0xFF:
        typ = b[i + 1]
        if typ in (0xD9, 0xDA): break                       # Bildende / Bilddaten beginnen
        laenge = struct.unpack(">H", b[i + 2:i + 4])[0]
        if typ == 0xE1 and b[i + 4:i + 10] == b"Exif\0\0": seg.append((i, i + 2 + laenge))
        i += 2 + laenge
    return seg

def ortsdaten_entfernen(pfad):
    """Löscht EXIF (mit GPS) verlustfrei. Gibt True zurück, wenn die Datei geändert wurde."""
    if not pfad.lower().endswith((".jpg", ".jpeg")): return False
    with Image.open(pfad) as im:
        ex = im.getexif()
        if not ex.get_ifd(0x8825): return False              # keine GPS-Daten
        if ex.get(274) not in (None, 1):                     # Drehung steckt im EXIF: nicht anfassen, nur warnen
            print("  Achtung: GPS-Daten in", os.path.basename(pfad), "(gedrehtes Foto, bitte ohne Standort neu hochladen)")
            return False
    b = open(pfad, "rb").read()
    for a, e in reversed(_exif_segmente(b)): b = b[:a] + b[e:]
    open(pfad, "wb").write(b)
    print("  GPS/EXIF entfernt:", os.path.basename(pfad))
    return True

def aufbereiten(root, dateien):
    """dateien: {stamm: dateiname in bilder/}. Liefert {stamm: [endung, prüfsumme, [breiten]]}."""
    ziel = os.path.join(root, "assets", "bilder"); os.makedirs(ziel, exist_ok=True)
    ergebnis, behalten = {}, set()
    for stamm, datei in sorted(dateien.items()):
        pfad = os.path.join(root, "bilder", datei)
        if datei.endswith(".svg"): ergebnis[stamm] = ["svg", "", []]; continue   # Vektorgrafik: bleibt, wie sie ist
        ortsdaten_entfernen(pfad)
        original_verkleinern(pfad)
        h = hashlib.sha1(open(pfad, "rb").read()).hexdigest()[:8]
        with Image.open(pfad) as im:
            im = ImageOps.exif_transpose(im)
            breiten = sorted({min(w, im.width) for w in BREITEN})
            for w in breiten:
                name = f"{stamm}-{w}-{h}.webp"; behalten.add(name)
                aus = os.path.join(ziel, name)
                if os.path.exists(aus): continue
                kl = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
                kl.convert("RGBA" if kl.mode in ("RGBA", "LA", "P") else "RGB").save(aus, "WEBP", quality=QUALITAET, method=6)
        ergebnis[stamm] = [datei.rpartition(".")[2], h, breiten]
    for f in os.listdir(ziel):
        if f not in behalten: os.remove(os.path.join(ziel, f))
    return ergebnis
