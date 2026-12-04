# Kontaktformular mit Cloudflare einrichten

Das Formular auf `kontakt.html` schickt seine Angaben an einen kleinen **Cloudflare Worker** (`kontakt-worker.js`). Der prüft sie und
sendet sie als immer gleich aufgebaute E-Mail an `MAIL_TO`. Antwortet ihr auf die Mail, geht die Antwort direkt an die Absenderin bzw. den Absender.

So sieht jede Mail aus: Betreff `[Website] <Thema> – <Name>`, dann die Blöcke **THEMA**, **KONTAKT**, **ANGABEN ZUM THEMA** (je nach Thema andere Felder), **NACHRICHT**.
Ohne Cloudflare-Einrichtung funktioniert das Formular trotzdem: Es öffnet dann das E-Mail-Programm mit demselben Text.

> Die Menünamen bei Cloudflare ändern sich gelegentlich. Sucht im Zweifel nach den fett gedruckten Begriffen.

## 1. Worker anlegen (ca. 10 Minuten)
1. Konto auf dash.cloudflare.com anlegen (kostenlos).
2. **Workers & Pages → Create → Create Worker.** Name `kjg-kontakt` → **Deploy**.
3. **Edit code:** den ganzen Inhalt von `tools/cloudflare/kontakt-worker.js` einfügen (alles ersetzen) → **Deploy**.
4. Die Adresse des Workers notieren, sie sieht so aus: `https://kjg-kontakt.EUER-NAME.workers.dev`.

## 2. Einstellungen (Worker → **Settings → Variables and Secrets**)
| Name | Art | Wert |
|---|---|---|
| `MAIL_TO` | Text | `kjg.mainzgonsenheim@gmail.com` |
| `ALLOWED_ORIGIN` | Text | Adresse der Website **ohne Pfad**, z. B. `https://derhuhn-05.github.io` (bei eigener Domain diese) |

## 3. Versand: einen von zwei Wegen wählen
**Weg B – ohne eigene Domain (einfacher Einstieg)**
1. Konto bei resend.com anlegen, **mit der Gmail-Adresse der KjG** (`MAIL_TO`).
2. **API Keys → Create API Key**, den Schlüssel kopieren.
3. Im Worker ein **Secret** `RESEND_API_KEY` mit diesem Schlüssel anlegen.
4. Solange keine eigene Domain bei Resend bestätigt ist, kann Resend nur über seine Testadresse (`onboarding@resend.dev`) an die eigene Konto-Adresse senden – das reicht hier. `MAIL_FROM` bleibt leer.

**Weg A – Domain liegt bei Cloudflare**
1. Bei der Domain **Email → Email Routing** einschalten und `kjg.mainzgonsenheim@gmail.com` als Zieladresse eintragen und per Mail bestätigen.
2. Im Worker **Settings → Bindings → Add → Send Email**: Name `EMAIL`, Zieladresse die bestätigte Adresse.
3. Variable `MAIL_FROM` = eine Adresse auf eurer Domain, z. B. `formular@eure-domain.de`.

## 4. Auf der Website eintragen
In `tools/build/inhalt.py` bei `FORMULAR_URL` die Worker-Adresse eintragen, dann `sh tools/build/bauen.sh`, committen, pushen.
Danach enthält die Datenschutzerklärung automatisch einen Absatz zum Kontaktformular (die gelben Platzhalter bitte prüfen).

## 5. Testen
`kontakt.html` öffnen, Thema „Zelte“ oder „Bubble Balls“ wählen, alles ausfüllen, senden. Die Mail kommt nach wenigen Sekunden (Spam-Ordner prüfen).
Kommt eine Fehlermeldung, öffnet sich das E-Mail-Programm – dann sind `ALLOWED_ORIGIN`, `MAIL_TO` oder der Schlüssel noch falsch.
Im Worker unter **Logs** steht der Grund.

## 6. Spam-Schutz (empfohlen)
Der Worker hat schon einen unsichtbaren Honeypot und prüft alle Eingaben. Zusätzlich:
1. **Turnstile** (kostenloses Captcha von Cloudflare): im Dashboard **Turnstile → Add widget**, die Website-Adresse eintragen, Modus „Managed“.
2. Den **Site Key** in `tools/build/inhalt.py` bei `TURNSTILE_SITEKEY` eintragen, den **Secret Key** als Secret `TURNSTILE_SECRET` im Worker anlegen.
3. Bauen und pushen.

## Prüfung
`node tools/test/worker-test.mjs` prüft den Worker ohne Cloudflare (Eingaben, Spam-Schutz, Aufbau der Mail, Abgleich mit dem Formular). Läuft auch bei jedem Push auf GitHub.
