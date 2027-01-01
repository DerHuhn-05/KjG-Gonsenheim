# Bilder-Ordner

Diese Liste wird beim Bauen automatisch aus den Seiten erzeugt (`sh tools/build/bauen.sh`) und ist deshalb immer aktuell. **Nicht von Hand ändern.**

## So geht's

1. Bild genau so benennen wie in der Spalte „Datei“, z. B. `bubble-ball-2.jpg`.
2. Erlaubte Endungen: `.jpg`, `.jpeg`, `.png`, `.webp` (auch groß geschrieben, z. B. `.JPG`). Am besten immer klein und als `.jpg`. Zeichnungen gehen auch als `.svg`: Sie werden nicht zugeschnitten, sondern ganz gezeigt und stehen unten auf (Hintergrund Petrol).
3. Datei in diesen Ordner `bilder/` hochladen (auf GitHub: *Add file → Upload files*). Die Seite lädt sie automatisch.
4. Solange ein Bild fehlt (⬜), zeigt die Seite eine graue Fläche mit dem Dateinamen.

**Stand beim Bauen: 16 von 80 Bildern vorhanden** (dazu die Videos der Startseite: ✅).

## Allgemeine Regeln

- **Zuschnitt:** Bilder werden auf die Fläche zugeschnitten (nicht gestaucht). Wichtiges immer in die Mitte, nichts Wichtiges am Rand.
- **Größe:** lieber etwas größer als die Zielgröße liefern (siehe Typen), aber unter **500 KB** pro Bild (JPG, Qualität ca. 80 %).
- **Fotos von Kindern und Jugendlichen:** nur mit schriftlicher Einwilligung (bei Kindern der Eltern). Keine Namen oder Schilder mit Namen im Bild.
- **Kopfbild zählt doppelt:** Das Kopfbild einer Seite (`…-1.jpg`) erscheint auch in den Kacheln, Karten und Vorschauen, die auf diese Seite verlinken. Es muss also im Quadrat, im Breitbild *und* als kleines Querformat funktionieren: Motiv mittig, ruhiger Hintergrund.
- **Header-Video:** zwei Dateien: `startseite-hero.mp4` für den Desktop (MP4/H.264, ohne Ton, hohe Auflösung) und `startseite-video.mp4` für das Handy (kleinere Datei, z. B. 1920 × 1080, möglichst unter 3 MB). Es startet sofort, läuft dauerhaft und lässt sich nicht anhalten. Auf dem Handy wird die Mitte gezeigt.

## Bildtypen

| Typ | Seitenverhältnis (Anzeige) | Empfohlene Größe | Hinweis |
|---|---|---|---|
| **Breitbild** | Desktop 16:9 (1440 × 785), Handy hochkant 4:5 (390 × 480) | 2400 × 1350 px | Kopfbild über die ganze Breite. Auf dem Handy wird der **mittlere Streifen** gezeigt: Motiv in die Mitte. |
| **Quadrat** | Desktop 1:1 (705 × 705), Handy ca. 5:4 (390 × 320) | 1600 × 1600 px | Kopfbild neben dem Titel. Auf dem Handy wird oben und unten etwas abgeschnitten: Motiv in die Mitte. |
| **Hochformat** | Desktop 4:5 hoch (483 × 604), Handy 16:10 quer (358 × 224) | 1400 × 1750 px | Bild neben einem Abschnitt der Geschichte. Es wechselt auf dem Handy ins Querformat: Motiv in die Mitte, nichts Wichtiges am oberen oder unteren Rand. |
| **Seitenbild** | 3:4 hoch (Desktop 400 × 533, Handy 358 × 420) | 1200 × 1600 px | Bild neben einem Text-Modul. |
| **Zeitleiste** | 4:3 quer (400 × 300) | 1200 × 900 px | Foto an einer Station der Zela-Zeitleiste. |
| **Rund** | 1:1, wird rund ausgeschnitten (295 × 295) | 800 × 800 px | Gesicht oder Motiv genau in die Mitte, die Ecken fallen weg. |
| **Porträt** | 4:5 hoch, klein (60–195 px breit) | 600 × 750 px | Person im Kreis ums Lagerfeuer. Nur Kopf und Schultern, Gesicht mittig. Die mittlere (größte) Person darf 800 × 1000 px haben. |

Kacheln, Karten und kleine Vorschauen zeigen das **Kopfbild der Seite, auf die sie verlinken** (zugeschnitten auf ca. 7:5 bzw. 3:2, Motiv mittig). Dafür gibt es keine eigenen Dateien.

## Startseite (startseite.html)

| Datei | Da? | Typ | Motiv |
|---|---|---|---|
| `startseite-hero.mp4` | ✅ | Video | Header-Video Desktop, 16:9, läuft immer in Schleife |
| `startseite-video.mp4` | ✅ | Video | Header-Video Handy (kleinere Datei), 16:9 |

Weitere Bilder gibt es auf der Startseite nicht: Kacheln und Karten nutzen die Kopfbilder der Unterseiten.

## Zela 2027 (zela-2027.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `zela-1.jpg` | ✅ | Quadrat | Kopfbild „Zeltlager“ | Startseite, Unsere Angebote, Über uns |
| `zela-2.jpg` | ✅ | Seitenbild | Bild zum Abschnitt „Programm“ | – |
| `zela-3.jpg` | ✅ | Rund | Foto der Person im Zitat (Felix) | – |
| `zela-4.jpg` | ✅ | Seitenbild | Bild zum Abschnitt „Zusammen lohnt’s sich!“ | – |
| `zela-5.jpg` | ⬜ | Seitenbild | Bild zum Abschnitt „Vortreffen“ | – |
| `zela-6.jpg` | ✅ | Rund | Foto der Person im Zitat (November) | – |
| `zela-7.jpg` | ✅ | Seitenbild | Bild zum Abschnitt „Du bist schon 14 Jahre?“ | – |
| `zela-zeit-1.jpg` | ✅ | Zeitleiste | Bild zum Abschnitt „Zeitraum“ | – |
| `zela-zeit-2.jpg` | ✅ | Zeitleiste | Bild zum Abschnitt „Zeltplatz“ | – |
| `zela-zeit-3.jpg` | ✅ | Zeitleiste | Bild zum Abschnitt „Alter“ | – |
| `zela-zeit-4.jpg` | ✅ | Zeitleiste | Bild zum Abschnitt „Geschwister“ | – |
| `zela-zeit-5.jpg` | ✅ | Zeitleiste | Bild zum Abschnitt „Anmeldung“ | – |

## Unsere Angebote (events.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `events-1.jpg` | ⬜ | Breitbild | Kopfbild „Unsere Angebote“ | – |

## Gruppenstunde (gruppenstunde.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `gruppenstunde-1.jpg` | ✅ | Quadrat | Kopfbild „Gruppenstunde“ | Startseite, Unsere Angebote |
| `gruppenstunde-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Was wird gemacht“ | – |
| `gruppenstunde-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Gut zu wissen“ | – |

## MoWo – Monsterwochenende (mowo.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `mowo-1.svg` | ✅ | Quadrat | Kopfbild „MoWo – Monsterwochenende“ | Startseite, Unsere Angebote |
| `mowo-2.svg` | ✅ | Hochformat | Bild zum Abschnitt „Worum geht’s?“ | – |
| `mowo-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Gut zu wissen“ | – |

## Trainee-Wochenende (trainee-wochenende.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `trainee-wochenende-1.jpg` | ⬜ | Quadrat | Kopfbild „Trainee-Wochenende“ | Startseite, Unsere Angebote |
| `trainee-wochenende-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Das Wochenende“ | – |
| `trainee-wochenende-3.jpg` | ✅ | Hochformat | Bild zum Abschnitt „Gut zu wissen“ | – |

## Soziale Aktionen (soziale-aktionen.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `soziale-aktionen-1.jpg` | ⬜ | Breitbild | Kopfbild „Soziale Aktionen“ | – |

## 72h-Aktion (72h-aktion.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `72h-aktion-1.jpg` | ⬜ | Quadrat | Kopfbild „72h-Aktion“ | Soziale Aktionen, Startseite |
| `72h-aktion-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Eine Aktion für ganz Deutschland“ | – |
| `72h-aktion-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Drei Tage, ein Projekt“ | – |
| `72h-aktion-4.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Mit anpacken“ | – |
| `72h-aktion-5.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „In vertrauten Gruppen“ | – |
| `72h-aktion-6.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Anmeldung und Ablauf“ | – |
| `72h-aktion-7.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Fragen?“ | – |

## Hilfe im Stadtteil (aktion.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `aktion-1.jpg` | ⬜ | Quadrat | Kopfbild „Hilfe im Stadtteil“ | Soziale Aktionen, Startseite |
| `aktion-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Helfen, wo es gebraucht wird“ | – |
| `aktion-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Gemeinsam ausgesucht“ | – |
| `aktion-4.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Etwas bewirken“ | – |
| `aktion-5.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Sicher begleitet“ | – |
| `aktion-6.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Termine“ | – |

## Klamottenspende (klamottenspende.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `klamottenspende-1.jpg` | ⬜ | Quadrat | Kopfbild „Klamottenspende“ | Soziale Aktionen, Startseite |
| `klamottenspende-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Sammeln und weitergeben“ | – |
| `klamottenspende-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Sortieren und packen“ | – |
| `klamottenspende-4.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Teilen lernen“ | – |
| `klamottenspende-5.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Was wir sammeln“ | – |
| `klamottenspende-6.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Mithelfen“ | – |

## Hilfe für Tansania (tansania.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `tansania-1.jpg` | ⬜ | Quadrat | Kopfbild „Hilfe für Tansania“ | Soziale Aktionen |
| `tansania-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Unser Stand“ | – |
| `tansania-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Die Spenden“ | – |
| `tansania-4.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Danke!“ | – |
| `tansania-5.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Für die Heilig-Geist-Schwestern“ | – |
| `tansania-6.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Nachzulesen“ | – |

## Material ausleihen (ausleihen.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `ausleihen-1.jpg` | ⬜ | Breitbild | Kopfbild „Material ausleihen“ | – |

## Bubble Ball (bubble-ball.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `bubble-ball-1.jpg` | ⬜ | Quadrat | Kopfbild „Bubble Ball“ | Material ausleihen, Startseite |
| `bubble-ball-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Spielspaß in der Kugel“ | – |
| `bubble-ball-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Für jede Gelegenheit“ | – |
| `bubble-ball-4.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Von der KjG für euch“ | – |
| `bubble-ball-5.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Anfragen“ | – |
| `bubble-ball-6.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Absprechen“ | – |
| `bubble-ball-7.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Spielen und zurückgeben“ | – |

## Zelte ausleihen (zeltverleih.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `zeltverleih-1.jpg` | ⬜ | Quadrat | Kopfbild „Zelte ausleihen“ | Material ausleihen, Startseite |
| `zeltverleih-2.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Zelte für jede Gruppe“ | – |
| `zeltverleih-3.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Zeltlager, Freizeit, Fest“ | – |
| `zeltverleih-4.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Erst bei uns, dann bei euch“ | – |
| `zeltverleih-5.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Anfragen“ | – |
| `zeltverleih-6.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Absprechen“ | – |
| `zeltverleih-7.jpg` | ⬜ | Hochformat | Bild zum Abschnitt „Zurückgeben“ | – |

## Über uns (ueber-uns.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `ueber-uns-1.jpg` | ⬜ | Breitbild | Kopfbild „Über uns“ | – |
| `ueber-uns-2.jpg` | ⬜ | Seitenbild | Bild zum Abschnitt „Die KjG Gonsenheim“ | – |
| `ueber-uns-4.jpg` | ⬜ | Seitenbild | Bild zum Abschnitt „KjG-Dachverband“ | – |

## Unser Team (team.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `team-1.jpg` | ⬜ | Breitbild | Kopfbild „Unser Team“ | Startseite, Über uns |
| `team-2.jpg` | ⬜ | Porträt | Porträt von Lena | – |
| `team-3.jpg` | ⬜ | Porträt | Porträt von Jonas | – |
| `team-4.jpg` | ⬜ | Porträt | Porträt von Sophie | – |
| `team-5.jpg` | ⬜ | Porträt | Porträt von Max | – |
| `team-6.jpg` | ⬜ | Porträt | Porträt von Hanna | – |
| `team-7.jpg` | ⬜ | Porträt | Porträt von Felix | – |
| `team-8.jpg` | ⬜ | Porträt | Porträt von Anna | – |
| `team-9.jpg` | ⬜ | Porträt | Porträt von Thomas | – |

## FAQ (faq.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `faq-1.jpg` | ⬜ | Quadrat | Kopfbild „FAQ“ | – |

## Kontakt (kontakt.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `kontakt-1.jpg` | ⬜ | Breitbild | Kopfbild „Kontakt“ | – |

## Impressum (impressum.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `impressum-1.jpg` | ⬜ | Breitbild | Kopfbild „Impressum“ | – |

## Datenschutz (datenschutz.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `datenschutz-1.jpg` | ⬜ | Breitbild | Kopfbild „Datenschutz“ | – |

## Datenschutzerklärung Zela 2027 (datenschutz-zela-2027.html)

| Datei | Da? | Typ | Motiv | Zusätzlich zu sehen auf |
|---|---|---|---|---|
| `datenschutz-zela-2027-1.jpg` | ✅ | Breitbild | Kopfbild „Datenschutzerklärung Zela 2027“ | – |

## Dateien im Ordner, die keine Seite verwendet

Falsch geschrieben (Endung klein?) oder nicht mehr gebraucht:

- `mowo-ersatz.jpg`
