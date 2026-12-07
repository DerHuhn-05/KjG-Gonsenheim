/* Startseite: Video spielt automatisch und stumm und läuft weiter; nur der Knopf unten rechts pausiert/startet es */
KJG.beiBereit(() => {
  "use strict";
  const video = document.querySelector(".hero video");
  if (!video) return;
  video.muted = true;                       // stumm ist Voraussetzung für Autoplay auf dem Handy
  video.setAttribute("playsinline", "");
  // Das Video startet immer von allein (auch bei „Bewegung reduzieren“ – pausieren kann man es mit dem Knopf).
  // Wir versuchen es mehrfach (sofort, bei jedem Ladeschritt, bei Sichtbarkeit und alle 400 ms für 15 s). Blockiert der Browser den Autostart
  // trotzdem (z. B. Stromsparmodus am Handy), startet es bei der ersten Mausbewegung, Berührung, Taste oder beim ersten Scrollen.
  video.defaultMuted = true;
  video.autoplay = true;
  let vonHandPausiert = false;
  const starten = () => {
    if (vonHandPausiert || !video.paused) return;
    const versuch = video.play();
    if (versuch && versuch.catch) versuch.catch(() => {});
  };
  ["loadedmetadata", "loadeddata", "canplay", "canplaythrough"].forEach((e) => video.addEventListener(e, starten));
  window.addEventListener("load", starten);
  window.addEventListener("pageshow", starten);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) starten(); });
  starten();
  let versuche = 0;
  const wiederholen = setInterval(() => { if (!video.paused || vonHandPausiert || ++versuche > 37) clearInterval(wiederholen); else starten(); }, 400);
  const GESTEN = ["pointerdown", "pointermove", "mousemove", "touchstart", "touchend", "keydown", "wheel", "scroll", "click"];
  const nachholen = () => { if (vonHandPausiert) return; starten(); if (!video.paused) GESTEN.forEach((e) => window.removeEventListener(e, nachholen)); };
  GESTEN.forEach((e) => window.addEventListener(e, nachholen, { passive: true }));

  // Das Video läuft immer weiter und wird nur durch den Knopf unten rechts pausiert (nicht automatisch, auch nicht außerhalb des Bildschirms).
  // Hält der Browser es von selbst an (z. B. Stromsparmodus), starten wir es wieder, solange niemand pausiert hat.
  video.addEventListener("pause", () => { if (!vonHandPausiert && !document.hidden) setTimeout(() => { if (!vonHandPausiert && video.paused) starten(); }, 150); });

  const knopf = document.querySelector(".video-toggle");
  if (!knopf) return;
  const bild = knopf.querySelector("img");
  const anzeigen = () => {
    const pausiert = video.paused;
    bild.src = bild.src.replace(/video-(play|pause)\.svg/, pausiert ? "video-play.svg" : "video-pause.svg");
    knopf.setAttribute("aria-label", pausiert ? KJG.T("Video abspielen", "Play video") : KJG.T("Video pausieren", "Pause video"));
  };
  knopf.addEventListener("click", () => {
    vonHandPausiert = !video.paused;
    if (video.paused) starten(); else video.pause();   // (starten() greift hier, weil vonHandPausiert eben wieder false wurde)
  });
  video.addEventListener("play", anzeigen);
  video.addEventListener("pause", anzeigen);
  anzeigen();
});
