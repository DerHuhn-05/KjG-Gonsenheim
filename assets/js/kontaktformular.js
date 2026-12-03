/* Kontaktseite: Das Formular zeigt je nach Thema nur die passenden Zusatzfelder, prüft die Eingaben und schickt sie an den
   Cloudflare-Worker (data-endpoint). Ist keiner eingetragen oder nicht erreichbar, öffnet sich stattdessen das E-Mail-Programm
   mit demselben, fertig aufgebauten Text. */
KJG.beiBereit(() => {
  "use strict";
  const form = document.getElementById("kontaktformular");
  if (!form) return;

  const THEMEN = { allgemein: "Allgemeine Frage", zela: "Zela 2027", angebote: "Angebote", ausleihen: "Material ausleihen", soziales: "Soziale Aktionen" };
  const ZUSATZ_LABEL = {   // Beschriftung im Mail-Text (immer Deutsch, das lesen wir)
    zela_alter: "Alter des Kindes", zela_anliegen: "Anliegen", angebot: "Angebot", angebot_alter: "Alter des Kindes",
    leih_was: "Material", leih_von: "Gewünscht ab", leih_bis: "Gewünscht bis", leih_anzahl: "Anzahl", leih_gruppe: "Verein / Gruppe", soz_thema: "Aktion",
  };
  const status = document.getElementById("f-status");
  const thema = form.elements.thema;
  const gruppen = [...form.querySelectorAll("[data-thema]")];
  const knopf = form.querySelector(".f-senden");

  const zeigeGruppe = () => gruppen.forEach((g) => {
    const an = g.dataset.thema === thema.value;
    g.hidden = !an;
    g.querySelectorAll("input, select, textarea").forEach((f) => { f.disabled = !an; });   // ausgeblendete Felder werden nicht mitgeschickt
  });
  thema.addEventListener("change", zeigeGruppe);

  // Vorauswahl über die Adresse, z. B. kontakt.html?thema=ausleihen
  const vorgabe = new URLSearchParams(location.search).get("thema");
  if (vorgabe && [...thema.options].some((o) => o.value === vorgabe)) thema.value = vorgabe;
  zeigeGruppe();

  const meldung = (text, fehler) => { status.textContent = text; status.classList.toggle("f-fehler", !!fehler); };
  const sammeln = () => {
    const d = { sprache: KJG.en ? "en" : "de" };
    [...form.elements].forEach((f) => {
      if (!f.name || f.disabled || f.name === "website") return;
      d[f.name] = f.type === "checkbox" ? f.checked : f.value.trim();
    });
    d.website = form.elements.website.value;   // Honeypot: Menschen sehen das Feld nicht
    return d;
  };
  const alsText = (d) => {
    const zeilen = [`Thema: ${THEMEN[d.thema]}`, "", `Name: ${d.name}`, `E-Mail: ${d.email}`, `Telefon: ${d.telefon || "–"}`, ""];
    Object.keys(ZUSATZ_LABEL).filter((k) => d[k]).forEach((k) => {
      const feld = form.elements[k];
      const klartext = feld && feld.tagName === "SELECT" ? feld.options[feld.selectedIndex].text : d[k];
      zeilen.push(`${ZUSATZ_LABEL[k]}: ${klartext}`);
    });
    return zeilen.concat(["", d.nachricht]).join("\n");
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
      meldung(KJG.T("Bitte füllt die markierten Felder aus.", "Please fill in the marked fields."), true);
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
      else if (r.status === 422) meldung(KJG.T("Bitte prüft eure Angaben (Name, E-Mail-Adresse und Nachricht).", "Please check your details (name, email address and message)."), true);
      else ausweichen(d, KJG.T("Das Senden hat leider nicht geklappt. Wir öffnen stattdessen euer E-Mail-Programm.", "Sending did not work. We will open your email program instead."));
    } catch {
      ausweichen(d, KJG.T("Das Senden hat leider nicht geklappt. Wir öffnen stattdessen euer E-Mail-Programm.", "Sending did not work. We will open your email program instead."));
    } finally {
      knopf.disabled = false;
    }
  });
});
