window.KJG_BILDER = {"startseite-video-mobil":"webp","startseite-video":"webp","zela-1":"jpg","zela-3":"JPG","zela-4":"JPG","zela-6":"jpeg","zela-7":"JPG","zela-zeit-1":"jpeg","zela-zeit-2":"jpeg","zela-zeit-3":"JPG","zela-zeit-4":"JPG","zela-zeit-5":"JPG"};   // AUTOMATISCH von tools/build/genbilder.py – nicht von Hand ändern
// Lädt Bilder aus dem Ordner bilder/. Fehlt die .jpg-Datei, werden
// .jpeg, .png und .webp probiert, danach dieselben Endungen in Großbuchstaben (z. B. .JPG von der Kamera). Gibt es keine, bleibt der graue
// Platzhalter mit dem erwarteten Dateinamen sichtbar.
window.kjgBild = function (img) {
  var endungen = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"];
  var i = Number(img.getAttribute("data-try") || 0) + 1;
  if (i < endungen.length) {
    img.setAttribute("data-try", i);
    img.src = img.getAttribute("data-base") + "." + endungen[i];
  } else {
    var rahmen = img.parentNode;   // kein Bild vorhanden: Lade-Skeleton aus, grauer Platzhalter bleibt
    if (rahmen) rahmen.classList.add("fehlt");
    img.remove();
  }
};
