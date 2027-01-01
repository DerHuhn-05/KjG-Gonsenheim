/* Kontaktseite: Das Formular zeigt je nach Thema nur die passenden Zusatzfelder, prüft die Eingaben und schickt sie an den
   Cloudflare-Worker (data-endpoint). Ist keiner eingetragen oder nicht erreichbar, öffnet sich stattdessen das E-Mail-Programm
   mit demselben, fertig aufgebauten Text. */
KJG.beiBereit(() => {
  "use strict";
  const form = document.getElementById("kontaktformular");
  if (!form) return;

  const THEMEN = { allgemein: "Allgemeines", zelte: "Zelte", bubbleball: "Bubble Balls", soziales: "Soziale Aktionen" };
  const ZUSATZ_LABEL = {   // Beschriftung im Mail-Text (immer Deutsch, das lesen wir)
    leih_von: "Gewünscht ab", leih_bis: "Gewünscht bis", leih_zelt: "Zeltart", leih_anzahl: "Anzahl", leih_gruppe: "Verein / Gruppe", soz_thema: "Aktion",
  };
  const status = document.getElementById("f-status");
  const thema = form.elements.thema;
  const gruppen = [...form.querySelectorAll("[data-thema]")];
  const knopf = form.querySelector(".f-senden");

  const nachricht = form.elements.nachricht;
  const labelStd = form.querySelector(".f-l-std"), labelLeihen = form.querySelector(".f-l-leihen");
  const von = form.elements.leih_von, bis = form.elements.leih_bis;

  // Zeltart (Schlaf-/Hauszelte) nur bei „Zelte“ – dann Pflicht
  // Wechselnde Beispiele als Platzhalter im Nachrichtenfeld beim Ausleihen (Texte stehen versteckt im Formular, je Thema)
  let tippTakt = 0;
  const tippsZeigen = (art) => {
    clearInterval(tippTakt);
    const tipps = [...form.querySelectorAll(`.f-tipp[data-tipp="${art}"]`)].map((s) => s.textContent);
    nachricht.placeholder = tipps[0] || "";
    if (tipps.length < 2) return;
    let i = 0;
    tippTakt = setInterval(() => { if (!nachricht.value) nachricht.placeholder = tipps[i = (i + 1) % tipps.length]; }, 3500);
  };
  const zeigeMaterial = () => form.querySelectorAll("[data-was]").forEach((feld) => {
    const an = feld.dataset.was === thema.value;
    feld.hidden = !an;
    feld.querySelectorAll("input").forEach((x) => { x.disabled = !an; x.required = an; });
  });
  // Höchstmenge je Material (data-max-… am Feld „Anzahl“, Zahlen: inhalt.py → HOECHSTMENGE); steht auch hinter der Beschriftung
  const anzahl = form.elements.leih_anzahl;
  const hoechstText = document.createElement("span");
  hoechstText.className = "f-max";
  if (anzahl) form.querySelector('label[for="f-leih_anzahl"]').append(" ", hoechstText);
  const zeigeHoechstmenge = () => {
    if (!anzahl) return;
    const art = thema.value === "zelte" ? form.elements.leih_zelt.value : thema.value;
    const max = anzahl.getAttribute(`data-max-${art}`);
    if (!max) return;
    anzahl.max = max;
    hoechstText.textContent = KJG.T(`(höchstens ${max})`, `(${max} at most)`);
  };
  form.querySelectorAll('[name="leih_zelt"]').forEach((x) => x.addEventListener("change", zeigeHoechstmenge));
  // Nachricht ist beim Ausleihen freiwillig (die Angaben oben reichen), sonst Pflicht
  const zeigeNachricht = () => {
    const leihen = thema.value === "zelte" || thema.value === "bubbleball";
    nachricht.required = !leihen;
    if (labelStd) labelStd.hidden = leihen;
    if (labelLeihen) labelLeihen.hidden = !leihen;
    tippsZeigen(leihen ? thema.value : "");
  };
  const zeigeGruppe = () => {
    gruppen.forEach((g) => {
      const an = g.dataset.thema.split(" ").includes(thema.value);
      g.hidden = !an;
      g.querySelectorAll("input, select, textarea").forEach((f) => { f.disabled = !an; });   // ausgeblendete Felder werden nicht mitgeschickt
    });
    zeigeMaterial(); zeigeHoechstmenge(); zeigeNachricht();
  };
  thema.addEventListener("change", zeigeGruppe);

  // Zeitraum: frühestens heute, Ende nicht vor dem Start
  const heute = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  if (von && bis) {
    von.min = heute; bis.min = heute;
    von.addEventListener("change", () => { bis.min = von.value || heute; if (bis.value && bis.value < bis.min) bis.value = ""; });
  }

  // Vorauswahl über die Adresse, z. B. kontakt.html?thema=zelte
  const vorgabe = new URLSearchParams(location.search).get("thema");
  if (vorgabe && thema.options && [...thema.options].some((o) => o.value === vorgabe)) thema.value = vorgabe;
  zeigeGruppe();

  const meldung = (text, fehler) => { status.textContent = text; status.classList.toggle("f-fehler", !!fehler); };
  const sammeln = () => {
    const d = { sprache: KJG.en ? "en" : "de" };
    [...form.elements].forEach((f) => {
      if (!f.name || f.disabled || f.name === "website") return;
      if (f.type === "radio" && !f.checked) return;
      d[f.name] = f.type === "checkbox" ? f.checked : f.value.trim();
    });
    d.website = form.elements.website.value;   // Honeypot: Menschen sehen das Feld nicht
    return d;
  };
  const alsText = (d) => {
    const zeilen = [`Thema: ${THEMEN[d.thema]}`, "", `Name: ${d.name}`, `E-Mail: ${d.email}`, `Telefon: ${d.telefon || "–"}`, ""];
    Object.keys(ZUSATZ_LABEL).filter((k) => d[k]).forEach((k) => {
      const feld = form.elements[k];
      const gewaehlt = feld && feld.type === "radio" ? form.querySelector(`[name="${k}"]:checked + span`) : null;
      const klartext = gewaehlt ? gewaehlt.textContent : feld && feld.tagName === "SELECT" ? feld.options[feld.selectedIndex].text : (feld && feld.type === "date" ? d[k].split("-").reverse().join(".") : d[k]);
      zeilen.push(`${ZUSATZ_LABEL[k]}: ${klartext}`);
    });
    return zeilen.concat(d.nachricht ? ["", d.nachricht] : []).join("\n");
  };

  const dank = () => {
    form.reset(); zeigeGruppe();
    meldung(KJG.T("Danke! Eure Nachricht ist bei uns angekommen. Wir melden uns so bald wie möglich.", "Thank you! We have received your message and will get back to you as soon as possible."));
    status.focus?.();
  };
  const ausweichen = (d, grund) => {   // E-Mail-Programm öffnen
    const link = `mailto:${form.dataset.mail}?subject=${encodeURIComponent("[Website] " + THEMEN[d.thema])}&body=${encodeURIComponent(alsText(d))}`;
    meldung(grund || KJG.T("Euer E-Mail-Programm öffnet sich mit der fertigen Nachricht. Bitte dort noch auf „Senden“ klicken.", "Your email program opens with the finished message. Please click “Send” there."));
    location.href = link;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    meldung("");
    if (!form.checkValidity()) {
      form.reportValidity();
      const zuViele = anzahl && !anzahl.disabled && anzahl.validity.rangeOverflow;
      meldung(zuViele ? KJG.T(`Ihr könnt höchstens ${anzahl.max} auf einmal anfragen. Bitte ändert die Anzahl.`, `You can request ${anzahl.max} at most. Please change the number.`)
                      : KJG.T("Bitte füllt die markierten Felder aus.", "Please fill in the marked fields."), true);
      return;
    }
    const d = sammeln();
    if (d.website) return dank();   // Bot: so tun, als wäre alles gut
    if (!form.dataset.endpoint) return ausweichen(d);
    knopf.disabled = true;
    meldung(KJG.T("Wird gesendet …", "Sending …"));
    try {
      const token = form.querySelector('[name="cf-turnstile-response"]');
      const r = await fetch(form.dataset.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, turnstile: token ? token.value : undefined }) });
      const antwort = await r.json().catch(() => ({}));
      if (r.ok && antwort.ok) dank();
      else if (r.status === 422) meldung(KJG.T("Bitte prüft eure Angaben (zum Beispiel Zeitraum, Anzahl, E-Mail-Adresse).", "Please check your details (for example period, number, email address)."), true);
      else ausweichen(d, KJG.T("Das Senden hat leider nicht geklappt. Wir öffnen stattdessen euer E-Mail-Programm.", "Sending did not work. We will open your email program instead."));
    } catch {
      ausweichen(d, KJG.T("Das Senden hat leider nicht geklappt. Wir öffnen stattdessen euer E-Mail-Programm.", "Sending did not work. We will open your email program instead."));
    } finally {
      knopf.disabled = false;
    }
  });
});
