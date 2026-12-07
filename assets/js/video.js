/* Startseite: Header-Video läuft sofort, stumm und dauerhaft in Schleife; es gibt keinen Knopf zum Anhalten. */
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
  // Blockiert der Browser den Autostart (z. B. Stromsparmodus), startet es bei der ersten Berührung, Mausbewegung, Taste oder beim ersten Scrollen
  const GESTEN = ["pointerdown", "pointermove", "touchstart", "keydown", "wheel", "scroll", "click"];
  const nachholen = () => { starten(); if (!video.paused) GESTEN.forEach((e) => window.removeEventListener(e, nachholen)); };
  GESTEN.forEach((e) => window.addEventListener(e, nachholen, { passive: true }));
  starten();
});
