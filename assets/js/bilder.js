window.KJG_BILDER = {"datenschutz-zela-2027-1":["jpg","d44e41f2",[640,1280,1600]],"zela-1":["jpg","d15af792",[640,1280,1600]],"zela-3":["JPG","f9c2b182",[640,1280,2048]],"zela-4":["JPG","839bb1ab",[640,1280,2048]],"zela-6":["jpeg","1055fc27",[640,1280,1600]],"zela-7":["JPG","25d100b2",[640,1280,2048]],"zela-zeit-1":["jpeg","e5333476",[640,1280,2048]],"zela-zeit-2":["jpeg","b0f387c7",[640,1200]],"zela-zeit-3":["JPG","6b9b91eb",[640,1280,2048]],"zela-zeit-4":["JPG","42aeb832",[640,1280,2048]],"zela-zeit-5":["JPG","47054d81",[640,1280,2048]]};   // AUTOMATISCH von tools/build/genbilder.py – nicht von Hand ändern
// Lädt Bilder aus dem Ordner bilder/. Fehlt die .jpg-Datei, werden
// .jpeg, .png und .webp probiert, danach dieselben Endungen in Großbuchstaben (z. B. .JPG von der Kamera). Gibt es keine, bleibt der graue
// Platzhalter mit dem erwarteten Dateinamen sichtbar.
window.kjgBild = function (img) {
  if (img.hasAttribute("srcset")) {   // WebP-Fassung fehlt (noch nicht gebaut): Originaldatei aus bilder/ laden
    img.removeAttribute("srcset"); img.removeAttribute("sizes"); img.setAttribute("data-try", "-1");
    img.src = img.getAttribute("data-base") + "." + img.getAttribute("data-e");
    return;
  }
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
