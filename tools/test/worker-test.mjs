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
const gut = { thema: "ausleihen", name: "Max Muster", email: "max@example.org", telefon: "0170 123", nachricht: "Wir möchten zwei Bubble Balls leihen.",
  einwilligung: true, leih_was: "bubbleball", leih_von: "2027-05-12", leih_bis: "2027-05-14", leih_anzahl: "8", leih_gruppe: "Pfadis", zela_alter: "11", sprache: "de" };

// 1. gültige Anfrage → eine Mail mit festem Aufbau
let r = await worker.fetch(anfrage(gut), env);
pruefe(r.status === 200 && (await r.json()).ok === true, "gültige Anfrage wird nicht angenommen");
pruefe(gesendet.length === 1, "es wurde nicht genau eine Mail verschickt");
const mail = JSON.parse(gesendet[0]?.optionen.body || "{}");
pruefe(mail.subject === "[Website] Material ausleihen – Max Muster", "Betreff stimmt nicht: " + mail.subject);
pruefe(mail.reply_to === "max@example.org" && mail.to[0] === "kjg@example.org", "Antwortadresse oder Empfänger stimmen nicht");
for (const teil of ["THEMA: Material ausleihen", "Name:     Max Muster", "Material:         Bubble Ball", "Gewünscht ab:     12.05.2027", "Gewünscht bis:    14.05.2027", "Anzahl:           8", "Verein / Gruppe:  Pfadis", "NACHRICHT"])
  pruefe(mail.text.includes(teil), "Mail enthält nicht: " + teil);
pruefe(!mail.text.includes("Alter des Kindes"), "Zela-Feld bei anderem Thema aufgenommen (Felder müssen zum Thema passen)");

// 2. ungültige Eingaben
for (const [text, daten] of [
  ["ohne Einwilligung", { ...gut, einwilligung: false }], ["falsche E-Mail", { ...gut, email: "kein-mail" }], ["zu kurze Nachricht", { ...gut, nachricht: "hi" }],
  ["unbekanntes Thema", { ...gut, thema: "geheim" }], ["unbekannte Auswahl", { ...gut, leih_was: "auto" }], ["falsches Datum", { ...gut, leih_von: "morgen" }], ["Anzahl 0", { ...gut, leih_anzahl: "0" }],
]) { gesendet = []; r = await worker.fetch(anfrage(daten), env); pruefe(r.status === 422 && gesendet.length === 0, `„${text}“ wurde nicht abgewiesen`); }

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
  if (["allgemein", "zela", "angebote", "ausleihen", "soziales"].includes(wert)) continue;
  pruefe(new RegExp(`\\b${wert}\\b|"${wert}"`).test(quelle), `Auswahlwert „${wert}“ aus dem Formular fehlt im Worker`);
}
for (const [, name] of seite.matchAll(/name="(zela_[a-z]+|angebot[a-z_]*|leih_[a-z]+|soz_[a-z]+)"/g))
  pruefe(quelle.includes(`"${name}"`), `Feld „${name}“ aus dem Formular fehlt im Worker`);

if (probleme.length) { console.error("✗ Worker-Test:\n  " + probleme.join("\n  ")); process.exit(1); }
console.log("✓ Worker-Test: Eingaben, Spam-Schutz, Mail-Aufbau und Abgleich mit dem Formular in Ordnung");
