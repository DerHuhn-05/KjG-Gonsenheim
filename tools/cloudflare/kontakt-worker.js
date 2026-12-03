/* Kontaktformular der KjG Mainz-Gonsenheim – Cloudflare Worker
   ---------------------------------------------------------------------------------------------------------------
   Nimmt die Eingaben des Formulars (kontakt.html) entgegen, prüft sie und schickt sie als immer gleich aufgebaute
   E-Mail an das KjG-Postfach. Einrichtung: tools/cloudflare/README.md

   Einstellungen (Variablen im Cloudflare-Dashboard bzw. in wrangler.toml):
     MAIL_TO          Empfänger, z. B. kjg.mainzgonsenheim@gmail.com
     MAIL_FROM        Absenderadresse auf eurer Cloudflare-Domain (nur mit E-Mail-Weiterleitung, Weg A)
     ALLOWED_ORIGIN   Adresse der Website, von der Anfragen kommen dürfen, z. B. https://derhuhn-05.github.io
   Versand – eines von beidem:
     Weg A: Bindung "EMAIL" (Cloudflare E-Mail-Weiterleitung, Domain bei Cloudflare nötig)
     Weg B: Geheimnis RESEND_API_KEY (Dienst resend.com, auch ohne eigene Domain möglich)
   Optional: Geheimnis TURNSTILE_SECRET (Spam-Schutz Cloudflare Turnstile)
   --------------------------------------------------------------------------------------------------------------- */

// Themen und die Zusatzfelder, die dazu abgefragt werden (Namen wie im Formular)
const THEMEN = {
  allgemein: "Allgemeine Frage",
  zela: "Zela 2027",
  angebote: "Angebote (Gruppenstunde, MoWo, Trainee-Wochenende)",
  ausleihen: "Material ausleihen",
  soziales: "Soziale Aktionen",
};
const ZUSATZ = {
  allgemein: [],
  zela: ["zela_alter", "zela_anliegen"],
  angebote: ["angebot", "angebot_alter"],
  ausleihen: ["leih_was", "leih_anzahl_bubble", "leih_anzahl_zelte", "leih_von", "leih_bis", "leih_gruppe"],
  soziales: ["soz_thema"],
};
const LABEL = {
  zela_alter: "Alter des Kindes", zela_anliegen: "Anliegen",
  angebot: "Angebot", angebot_alter: "Alter des Kindes",
  leih_was: "Material", leih_anzahl_bubble: "Anzahl Bubble Balls", leih_anzahl_zelte: "Anzahl Zelte", leih_von: "Gewünscht ab", leih_bis: "Gewünscht bis", leih_gruppe: "Verein / Gruppe",
  soz_thema: "Aktion",
};
// Auswahlfelder: erlaubte Werte → Klartext in der Mail
const AUSWAHL = {
  zela_anliegen: { anmeldung: "Frage zur Anmeldung", kosten: "Kosten und Zuschüsse", ablauf: "Ablauf und Packliste", sonstiges: "Sonstiges" },
  angebot: { gruppenstunde: "Gruppenstunde", mowo: "MoWo (Monsterwochenende)", trainee: "Trainee-Wochenende" },
  leih_was: { bubbleball: "Bubble Ball", zelte: "Zelte", beides: "Bubble Ball und Zelte" },
  soz_thema: { "72h": "72-Stunden-Aktion", tansania: "Hilfe für Tansania / Spenden", stadtteil: "Hilfe im Stadtteil", klamotten: "Klamottenspende", sonstiges: "Sonstiges" },
};
const DATUM = ["leih_von", "leih_bis"];
const ZAHL = { zela_alter: [3, 99], angebot_alter: [3, 99], leih_anzahl_bubble: [1, 99], leih_anzahl_zelte: [1, 99] };
const MAX_LAENGE = { name: 100, email: 200, telefon: 40, nachricht: 2000, leih_gruppe: 120 };

const antwort = (daten, status, ursprung) => new Response(JSON.stringify(daten), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": ursprung || "*", "Vary": "Origin" },
});

const sauber = (text, max) => String(text ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const einzeilig = (text, max) => sauber(text, max).replace(/[\r\n]+/g, " ");   // für Kopfzeilen der Mail: keine Zeilenumbrüche

// Eingaben prüfen und in eine feste Form bringen; Rückgabe { fehler } oder { daten }
function pruefen(roh) {
  const thema = String(roh.thema ?? "");
  if (!(thema in THEMEN)) return { fehler: "thema" };
  const name = einzeilig(roh.name, MAX_LAENGE.name);
  const email = einzeilig(roh.email, MAX_LAENGE.email);
  const nachricht = sauber(roh.nachricht, MAX_LAENGE.nachricht);
  if (name.length < 2) return { fehler: "name" };
  if (!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(email)) return { fehler: "email" };
  if (thema !== "ausleihen" && nachricht.length < 5) return { fehler: "nachricht" };   // beim Ausleihen ist die Nachricht freiwillig
  if (roh.einwilligung !== true) return { fehler: "einwilligung" };

  const zusatz = {};
  for (const feld of ZUSATZ[thema]) {
    const wert = sauber(roh[feld], 200);
    if (!wert) continue;
    if (AUSWAHL[feld]) { if (!(wert in AUSWAHL[feld])) return { fehler: feld }; zusatz[feld] = AUSWAHL[feld][wert]; }
    else if (DATUM.includes(feld)) { if (!/^\d{4}-\d{2}-\d{2}$/.test(wert)) return { fehler: feld }; zusatz[feld] = wert.split("-").reverse().join("."); }
    else if (ZAHL[feld]) {
      const n = Number(wert);
      if (!Number.isInteger(n) || n < ZAHL[feld][0] || n > ZAHL[feld][1]) return { fehler: feld };
      zusatz[feld] = String(n);
    } else zusatz[feld] = einzeilig(wert, MAX_LAENGE[feld] || 200);
  }
  if (thema === "ausleihen") {   // Pflichtangaben beim Ausleihen: Material, Zeitraum und die Anzahl zum gewählten Material
    for (const f of ["leih_was", "leih_von", "leih_bis"]) if (!zusatz[f]) return { fehler: f };
    const heute = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });   // JJJJ-MM-TT
    const von = String(roh.leih_von).trim(), bis = String(roh.leih_bis).trim();
    if (von < heute) return { fehler: "leih_von" };
    if (bis < von) return { fehler: "leih_bis" };
    const wahl = String(roh.leih_was).trim();
    const brauchtBubble = wahl === "bubbleball" || wahl === "beides", brauchtZelte = wahl === "zelte" || wahl === "beides";
    if (brauchtBubble && !zusatz.leih_anzahl_bubble) return { fehler: "leih_anzahl_bubble" };
    if (brauchtZelte && !zusatz.leih_anzahl_zelte) return { fehler: "leih_anzahl_zelte" };
    if (!brauchtBubble) delete zusatz.leih_anzahl_bubble;   // Angaben zu nicht gewähltem Material werden verworfen
    if (!brauchtZelte) delete zusatz.leih_anzahl_zelte;
  }
  return { daten: { thema, name, email, telefon: einzeilig(roh.telefon, MAX_LAENGE.telefon), nachricht, zusatz, sprache: roh.sprache === "en" ? "Englisch" : "Deutsch" } };
}

// Inhalt der Mail – immer derselbe Aufbau, damit Anfragen schnell zu bearbeiten sind
function mailBauen(d, jetzt = new Date()) {
  const betreff = einzeilig(`[Website] ${THEMEN[d.thema]} – ${d.name}`, 150);
  const zeit = jetzt.toLocaleString("de-DE", { timeZone: "Europe/Berlin", dateStyle: "medium", timeStyle: "short" });
  const zeilen = [`THEMA: ${THEMEN[d.thema]}`, "", "KONTAKT", `Name:     ${d.name}`, `E-Mail:   ${d.email}`, `Telefon:  ${d.telefon || "–"}`, ""];
  const felder = ZUSATZ[d.thema].filter((f) => d.zusatz[f]);
  if (felder.length) {
    zeilen.push("ANGABEN ZUM THEMA");
    for (const f of felder) zeilen.push(`${(LABEL[f] + ":").padEnd(18)}${d.zusatz[f]}`);
    zeilen.push("");
  }
  zeilen.push("NACHRICHT", d.nachricht || "–", "", "---", `Gesendet am ${zeit} über das Kontaktformular der Website (Sprache: ${d.sprache}).`, "Auf diese Mail antworten schickt die Antwort direkt an die Absenderin bzw. den Absender.");
  return { betreff, text: zeilen.join("\n") };
}

// ---------- Versand ----------
const base64 = (text) => {
  const bytes = new TextEncoder().encode(text);
  let s = ""; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
};

async function sendenMitBindung(env, d, mail) {   // Weg A: Cloudflare E-Mail-Weiterleitung
  const { EmailMessage } = await import("cloudflare:email");
  const koerper = base64(mail.text).replace(/(.{76})/g, "$1\r\n");
  const roh = [
    `From: KjG Website <${env.MAIL_FROM}>`, `To: ${env.MAIL_TO}`, `Reply-To: ${d.email}`,
    `Subject: =?UTF-8?B?${base64(mail.betreff)}?=`, `Message-ID: <${crypto.randomUUID()}@${String(env.MAIL_FROM).split("@")[1]}>`,
    `Date: ${new Date().toUTCString()}`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", koerper,
  ].join("\r\n");
  await env.EMAIL.send(new EmailMessage(env.MAIL_FROM, env.MAIL_TO, roh));
}

async function sendenMitResend(env, d, mail) {   // Weg B: Resend (resend.com)
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: `KjG Website <${env.MAIL_FROM || "onboarding@resend.dev"}>`, to: [env.MAIL_TO], reply_to: d.email, subject: mail.betreff, text: mail.text }),
  });
  if (!r.ok) throw new Error("Resend " + r.status);
}

async function turnstileOk(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return true;   // Spam-Schutz nicht eingerichtet
  if (!token) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET); form.append("response", token); if (ip) form.append("remoteip", ip);
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  return (await r.json()).success === true;
}

export default {
  async fetch(request, env) {
    const erlaubt = env.ALLOWED_ORIGIN || "";
    const ursprung = request.headers.get("Origin") || "";
    const herkunftOk = !erlaubt || ursprung === erlaubt;
    const cors = herkunftOk ? (erlaubt || "*") : "";

    if (request.method === "OPTIONS") {   // Vorabfrage des Browsers
      return new Response(null, { status: 204, headers: { "Access-Control-Allow-Origin": cors, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } });
    }
    if (request.method !== "POST") return antwort({ ok: false, fehler: "methode" }, 405, cors);
    if (!herkunftOk) return antwort({ ok: false, fehler: "herkunft" }, 403, cors);

    let roh;
    try { roh = await request.json(); } catch { return antwort({ ok: false, fehler: "format" }, 400, cors); }
    if (typeof roh !== "object" || roh === null) return antwort({ ok: false, fehler: "format" }, 400, cors);
    if (roh.website) return antwort({ ok: true }, 200, cors);   // Honeypot: Bots füllen das versteckte Feld aus – wir tun so, als wäre alles gut

    const ergebnis = pruefen(roh);
    if (ergebnis.fehler) return antwort({ ok: false, fehler: ergebnis.fehler }, 422, cors);
    if (!(await turnstileOk(env, roh.turnstile, request.headers.get("CF-Connecting-IP")))) return antwort({ ok: false, fehler: "spamschutz" }, 403, cors);

    try {
      const mail = mailBauen(ergebnis.daten);
      if (env.EMAIL) await sendenMitBindung(env, ergebnis.daten, mail);
      else if (env.RESEND_API_KEY) await sendenMitResend(env, ergebnis.daten, mail);
      else throw new Error("kein Versandweg eingerichtet");
    } catch (e) {
      console.error("Versand fehlgeschlagen:", e && e.message);
      return antwort({ ok: false, fehler: "versand" }, 502, cors);
    }
    return antwort({ ok: true }, 200, cors);
  },
};
