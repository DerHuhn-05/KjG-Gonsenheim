window.KJG_BILDER = {"ausleihen-1":["svg","",[]],"bubble-ball-1":["jpg","dfa98615",[640,1280,2000]],"datenschutz-1":["svg","",[]],"datenschutz-zela-2027-1":["jpg","e1751dde",[640,1280,1848]],"faq-1":["svg","",[]],"gruppenstunde-1":["jpg","75169b23",[640,1280,2048]],"impressum-1":["svg","",[]],"kontakt-1":["svg","",[]],"mowo-1":["svg","",[]],"mowo-2":["svg","",[]],"mowo-3":["jpg","d8a97d7a",[640,1280,1600]],"mowo-ersatz":["jpg","73370376",[640,1280,2048]],"trainee-wochenende-1":["jpg","c97a9a70",[640,1280,1440]],"trainee-wochenende-3":["jpg","7992ab37",[640,1280,2048]],"ueber-uns-1":["svg","",[]],"ueber-uns-2":["jpg","c97a9a70",[640,1280,1440]],"ueber-uns-4":["svg","",[]],"zela-1":["jpg","d15af792",[640,1280,1600]],"zela-2":["jpg","eb60475d",[640,1280,2048]],"zela-3":["JPG","14f4e449",[640,1280,2048]],"zela-4":["JPG","8c489cc8",[640,1280,2048]],"zela-6":["jpeg","1055fc27",[640,1280,1600]],"zela-7":["JPG","e66e8caf",[640,1280,2048]],"zela-zeit-1":["jpeg","c8566a2d",[640,1280,2048]],"zela-zeit-2":["jpeg","b0f387c7",[640,1200]],"zela-zeit-3":["JPG","e679bbdd",[640,1280,2048]],"zela-zeit-4":["JPG","061c7fbd",[640,1280,2048]],"zela-zeit-5":["JPG","c047e2e1",[640,1280,1800]],"zeltverleih-1":["jpg","d44e41f2",[640,1280,1600]]}; window.KJG_SOZIALES = false;   // AUTOMATISCH von tools/build/genbilder.py – nicht von Hand ändern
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
