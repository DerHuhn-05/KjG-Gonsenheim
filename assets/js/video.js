/* Startseite: Header-Video läuft sofort, stumm und dauerhaft in Schleife; es gibt keinen Knopf zum Anhalten.
   Blockiert ein Gerät das Autoplay (z. B. Stromsparmodus), wird nach kurzer Zeit die animierte WebP-Datei als Ersatz gezeigt. */
KJG.beiBereit(() => {
  "use strict";
  const video = document.querySelector(".hero video");
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.setAttribute("playsinline", "");
  const starten = () => { if (video.paused) { const v = video.play(); if (v && v.catch) v.catch(() => {}); } };
  ["loadedmetadata", "loadeddata", "canplay"].forEach((e) => video.addEventListener(e, starten));
  window.addEventListener("pageshow", starten);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) starten(); });
  video.addEventListener("pause", () => setTimeout(starten, 100));   // niemand soll es anhalten können
  starten();

  let ersatzGezeigt = false;
  const ersatz = () => {
    if (ersatzGezeigt) return;
    ersatzGezeigt = true;
    const bild = document.querySelector(".hero-ersatz");
    if (!bild) return;
    bild.querySelectorAll("[data-srcset]").forEach((q) => q.setAttribute("srcset", q.dataset.srcset));
    bild.querySelectorAll("[data-src]").forEach((i) => i.setAttribute("src", i.dataset.src));
    bild.hidden = false;
    video.hidden = true;
  };
  setTimeout(() => { if (video.paused) ersatz(); }, 2500);   // läuft nach 2,5 s nichts, blockiert das Gerät das Video
  video.addEventListener("error", ersatz);
});
