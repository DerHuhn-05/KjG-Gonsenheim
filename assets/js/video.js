/* Startseite: Video spielt automatisch und stumm, hält außerhalb des Bildschirms an; Knopf zum Pausieren/Abspielen */
KJG.beiBereit(() => {
  "use strict";
  const video = document.querySelector(".hero video");
  if (!video) return;
  video.muted = true;                       // stumm ist Voraussetzung für Autoplay auf dem Handy
  video.setAttribute("playsinline", "");
  // Das Video startet immer von allein (auch bei „Bewegung reduzieren“ – pausieren kann man es mit dem Knopf).
  // Blockiert der Browser den Autostart (z. B. Stromsparmodus am Handy), starten wir bei der ersten Berührung, Taste oder beim ersten Scrollen.
  let wartetAufGeste = false;
  const starten = () => {
    const versuch = video.play();
    if (versuch && versuch.catch) versuch.catch(() => {
      if (wartetAufGeste) return;
      wartetAufGeste = true;
      const nachholen = () => {
        ["pointerdown", "touchstart", "keydown", "scroll"].forEach((e) => window.removeEventListener(e, nachholen));
        wartetAufGeste = false;
        if (!vonHandPausiert) starten();
      };
      ["pointerdown", "touchstart", "keydown", "scroll"].forEach((e) => window.addEventListener(e, nachholen, { passive: true, once: true }));
    });
  };
  let vonHandPausiert = false;
  video.addEventListener("loadeddata", () => { if (!vonHandPausiert && video.paused) starten(); });
  starten();

  // außerhalb des Bildschirms anhalten spart Akku – aber nicht wieder starten, wenn jemand pausiert hat
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((eintraege) => {
      if (!eintraege[0].isIntersecting) video.pause();
      else if (!vonHandPausiert) starten();
    }, { threshold: 0 }).observe(video);
  }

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
    if (video.paused) starten(); else video.pause();
  });
  video.addEventListener("play", anzeigen);
  video.addEventListener("pause", anzeigen);
  anzeigen();
});
