// Prüft den Cloudflare-Worker des Kontaktformulars ohne Cloudflare: Eingaben, Spam-Schutz, Aufbau der Mail.
// Aufruf:  node tools/test/worker-test.mjs
import worker from "../cloudflare/kontakt-worker.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const hier = path.dirname(fileURLToPath(import.meta.url));
const probleme = [];
const pruefe = (bedingung, text) => { if (!bedingung) probleme.push(text); };

let gesendet = [];
const echtesFetch = globalThis.fetch;
globalThis.fetch = async (url, optionen) => {   // Resend nur nachgestellt, es wird nichts versendet
  gesendet.push({ url: String(url), optionen });
  return new Response("{}", { status: 200 });
};
const env = { MAIL_TO: "kjg@example.org", ALLOWED_ORIGIN: "https://seite.example", RESEND_API_KEY: "test" };
const anfrage = (daten, ursprung = "https://seite.example", methode = "POST") => new Request("https://worker.example/", {
  method: methode, headers: { "Content-Type": "application/json", Origin: ursprung }, body: methode === "POST" ? JSON.stringify(daten) : undefined,
});
const tag = (plus) => { const d = new Date(Date.now() + plus * 864e5); return d.toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" }); };
const deutsch = (iso) => iso.split("-").reverse().join(".");
const gut = { thema: "bubbleball", name: "Max Muster", email: "max@example.org", telefon: "0170 123", nachricht: "Wir möchten zwei Bubble Balls leihen.",
  einwilligung: true, leih_von: tag(30), leih_bis: tag(32), leih_anzahl: "8", leih_gruppe: "Pfadis", sprache: "de" };

// 1. gültige Anfrage → eine Mail mit festem Aufbau
let r = await worker.fetch(anfrage(gut), env);
pruefe(r.status === 200 && (await r.json()).ok === true, "gültige Anfrage wird nicht angenommen");
pruefe(gesendet.length === 1, "es wurde nicht genau eine Mail verschickt");
const mail = JSON.parse(gesendet[0]?.optionen.body || "{}");
pruefe(mail.subject === "[Website] Bubble Balls – Max Muster", "Betreff stimmt nicht: " + mail.subject);
pruefe(mail.reply_to === "max@example.org" && mail.to[0] === "kjg@example.org", "Antwortadresse oder Empfänger stimmen nicht");
for (const teil of ["THEMA: Bubble Balls", "Name:     Max Muster", `Gewünscht ab:     ${deutsch(tag(30))}`, `Gewünscht bis:    ${deutsch(tag(32))}`, "Anzahl:", "Verein / Gruppe:  Pfadis", "NACHRICHT"])
  pruefe(mail.text.includes(teil), "Mail enthält nicht: " + teil);
pruefe(!mail.text.includes("Aktion:"), "Feld eines anderen Themas aufgenommen (Felder müssen zum Thema passen)");
pruefe(!mail.text.includes("Zeltart"), "Zeltart darf bei Bubble Ball nicht in der Mail stehen");

// 2. ungültige Eingaben
for (const [text, daten] of [
  ["ohne Einwilligung", { ...gut, einwilligung: false }], ["falsche E-Mail", { ...gut, email: "kein-mail" }], ["zu kurze Nachricht", { ...gut, thema: "allgemein", nachricht: "hi" }],
  ["unbekanntes Thema", { ...gut, thema: "geheim" }], ["falsches Datum", { ...gut, leih_von: "morgen" }], ["Anzahl 0", { ...gut, leih_anzahl: "0" }],
  ["ohne Anzahl", { ...gut, leih_anzahl: "" }], ["ohne Startdatum", { ...gut, leih_von: "" }], ["ohne Enddatum", { ...gut, leih_bis: "" }],
  ["Ende vor Start", { ...gut, leih_bis: tag(29) }], ["Start in der Vergangenheit", { ...gut, leih_von: tag(-5), leih_bis: tag(-3) }],
  ["altes Thema", { ...gut, thema: "ausleihen" }], ["Zelte ohne Zeltart", { ...gut, thema: "zelte" }], ["unbekannte Zeltart", { ...gut, thema: "zelte", leih_zelt: "palast" }],
]) { gesendet = []; r = await worker.fetch(anfrage(daten), env); pruefe(r.status === 422 && gesendet.length === 0, `„${text}“ wurde nicht abgewiesen`); }

// 2b. Ausleihen: Nachricht freiwillig; bei anderen Themen Pflicht; Zelte mit Anzahl Zelte
gesendet = []; r = await worker.fetch(anfrage({ ...gut, nachricht: "", thema: "zelte", leih_zelt: "hauszelte", leih_anzahl: "4" }), env);
pruefe(r.status === 200 && gesendet.length === 1, "Ausleihen ohne Nachricht muss möglich sein");
pruefe(/Zeltart:\s+Hauszelte/.test(JSON.parse(gesendet[0]?.optionen.body || "{}").text || "") && /Anzahl:\s+4/.test(JSON.parse(gesendet[0]?.optionen.body || "{}").text), "Mail für Zelte: Zeltart und Anzahl erwartet");
r = await worker.fetch(anfrage({ thema: "allgemein", name: "Max Muster", email: "max@example.org", nachricht: "", einwilligung: true }), env);
pruefe(r.status === 422, "Allgemeine Frage ohne Nachricht muss abgewiesen werden");

// 2c. Höchstmengen: genau die Grenze geht, eins mehr nicht; Formular und Worker haben dieselben Zahlen
const verleih = fs.readFileSync(path.join(hier, "../../kontakt.html"), "utf8");
for (const [art, max] of [["bubbleball", 10], ["schlafzelte", 20], ["hauszelte", 5]]) {
  const daten = art === "bubbleball" ? gut : { ...gut, thema: "zelte", leih_zelt: art };
  r = await worker.fetch(anfrage({ ...daten, leih_anzahl: String(max) }), env); pruefe(r.status === 200, `${max} ${art} müssen möglich sein`);
  r = await worker.fetch(anfrage({ ...daten, leih_anzahl: String(max + 1) }), env); pruefe(r.status === 422, `${max + 1} ${art} müssen abgewiesen werden`);
  pruefe(verleih.includes(`data-max-${art}="${max}"`), `Höchstmenge ${art} im Formular ist nicht ${max}`);
}

// 3. Spam-Schutz und Herkunft
gesendet = []; r = await worker.fetch(anfrage({ ...gut, website: "http://spam" }), env);
pruefe(r.status === 200 && gesendet.length === 0, "Honeypot: es darf keine Mail entstehen");
r = await worker.fetch(anfrage(gut, "https://fremd.example"), env); pruefe(r.status === 403, "fremde Herkunft wird nicht abgewiesen");
r = await worker.fetch(anfrage(null, "https://seite.example", "GET"), env); pruefe(r.status === 405, "GET wird nicht abgewiesen");
r = await worker.fetch(anfrage(null, "https://seite.example", "OPTIONS"), env); pruefe(r.status === 204, "Vorabfrage (OPTIONS) wird nicht beantwortet");

// 4. Kopfzeilen können nicht manipuliert werden
gesendet = []; await worker.fetch(anfrage({ ...gut, name: "Max\r\nBcc: spam@example.org" }), env);
const m2 = JSON.parse(gesendet[0]?.optionen.body || "{}");
pruefe(m2.subject && !/[\r\n]/.test(m2.subject), "Betreff darf keine Zeilenumbrüche enthalten");

// 5. ohne Versandweg: Fehler 502 statt falschem Erfolg
r = await worker.fetch(anfrage(gut), { ...env, RESEND_API_KEY: undefined }); pruefe(r.status === 502, "ohne Versandweg muss ein Fehler gemeldet werden");

// 6. Formular und Worker passen zusammen: jede Auswahl im Formular kennt der Worker
globalThis.fetch = echtesFetch;
const seite = fs.readFileSync(path.join(hier, "../../kontakt.html"), "utf8");
const quelle = fs.readFileSync(path.join(hier, "../cloudflare/kontakt-worker.js"), "utf8");
for (const [, wert] of seite.matchAll(/<option value="([^"]+)"/g)) {
  if (["allgemein", "zelte", "bubbleball", "soziales"].includes(wert)) continue;
  pruefe(new RegExp(`\\b${wert}\\b|"${wert}"`).test(quelle), `Auswahlwert „${wert}“ aus dem Formular fehlt im Worker`);
}
for (const [, wert] of seite.matchAll(/type="radio" name="[a-z_]+" value="([^"]+)"/g))
  pruefe(quelle.includes(`${wert}:`), `Schalter-Wert „${wert}“ aus dem Formular fehlt im Worker`);
for (const [, name] of seite.matchAll(/name="(zela_[a-z]+|angebot[a-z_]*|leih_[a-z_]+|soz_[a-z]+)"/g))
  pruefe(quelle.includes(`"${name}"`), `Feld „${name}“ aus dem Formular fehlt im Worker`);

if (probleme.length) { console.error("✗ Worker-Test:\n  " + probleme.join("\n  ")); process.exit(1); }
console.log("✓ Worker-Test: Eingaben, Spam-Schutz, Mail-Aufbau und Abgleich mit dem Formular in Ordnung");
