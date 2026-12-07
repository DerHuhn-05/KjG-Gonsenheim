# Arbeitsregeln für Claude in diesem Projekt

- **Immer zuerst den aktuellen Stand von `main` holen**, bevor irgendetwas geändert wird: `git pull --rebase origin main`. Der Nutzer pusht selbst auf `main` (Texte, Bilder, direkte Änderungen im Web-Editor) – diese Version ist die Grundlage, nicht der Stand der letzten Claude-Sitzung.
- Vor jedem Commit/Push noch einmal `git pull --rebase origin main`; Änderungen des Nutzers nie überschreiben. Gab es Änderungen an generierten Dateien (`*.html`), die Texte in die Quellen unter `tools/build/` übernehmen, dann neu bauen.
- Danach: `sh tools/build/bauen.sh`, `node tools/test/pruefen.js`, `node tools/test/worker-test.mjs`, committen, pushen.
- Generierte HTML-Dateien nie von Hand bearbeiten – Quellen sind `tools/build/…`, `assets/css`, `assets/js`.
- Antworten an den Nutzer auf Deutsch (informell, „ihr").
