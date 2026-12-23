// Prüft die gebaute Website in docs/ mit Chrome ohne Fenster (DevTools-Protokoll):
// ruft Ansichten in zwei Breiten auf (Rechner 1600, Handy 390), macht Bildschirmfotos und meldet
// Überlauf nach rechts sowie Fehler und Warnungen der Seite.
// Aufruf im Projektordner:
//   node werkzeuge/seiten-pruefen.mjs [ausgabeordner]   prüft und legt die Fotos im Ausgabeordner ab
//   node werkzeuge/seiten-pruefen.mjs --ansichten       erneuert die Bilder in assets/ansichten/ (1600 × 1000)
// Ohne Angabe liegt der Ausgabeordner im Zwischenspeicher des Systems. Vorher node werkzeuge/bauen.mjs.
// Braucht Node ab Version 22 und Google Chrome. Kein npm, keine fremden Pakete.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// Eigene Anschlüsse, damit dunkles Thema, helles Thema und die Bilderaufnahme gleichzeitig laufen können.
const PORT = process.argv.includes("--ansichten") ? 9346 : process.argv.includes("--hell") ? 9345 : 9344;
const nurAnsichten = process.argv.includes("--ansichten");
const ausgabe = nurAnsichten ? path.join(wurzel, "assets", "ansichten") : process.argv.slice(2).find(wert => !wert.startsWith("--")) || fs.mkdtempSync(path.join(os.tmpdir(), "netz-atlas-pruefung-"));
fs.mkdirSync(ausgabe, { recursive: true });

// Ansichten für die Prüfung: Name, Seite in docs/ und Zusatz zur Adresse.
const PRUEFEN = [
  ["start", "en/index.html", ""],
  ["start-de", "de/index.html", ""],
  ["start-tr", "tr/index.html", ""],
  ["start-kappen", "de/index.html", "#kappen"],
  ["start-gekappt", "tr/index.html", "#kappen=suez,bab-al-mandab,marea.0.45"],
  ["atlas", "de/atlas.html", ""],
  ["atlas-auswahl", "en/atlas.html", "#karte=marea"],
  ["atlas-land", "tr/atlas-land.html", ""],
  ["land-de", "de/land-de.html", ""],
  ["land-tr", "tr/land-tr.html", ""],
  ["land-to", "en/land-to.html", ""],
  ["kabel", "de/kabel.html", ""],
  ["kabel-marea", "en/kabel-marea.html", ""],
  ["kabel-dunant", "tr/kabel-dunant.html", ""],
  ["knoten", "en/knoten.html", ""],
  ["ixp", "de/@ixp", ""],
  ["knoten-anlandeorte", "de/knoten-anlandeorte.html", ""],
  ["technik", "de/technik.html", ""],
  ["technik-seekabel", "en/technik-seekabel.html", ""],
  ["technik-dns", "tr/technik-dns.html", ""],
  ["live", "de/live.html", ""],
  ["stoerfaelle", "tr/stoerfaelle.html", ""],
  ["stoerfall", "de/@stoerfall", ""],
  ["stoerfaelle-engstellen", "en/stoerfaelle-engstellen.html", ""],
  ["recht", "de/recht.html", ""],
  ["methodik", "en/methodik.html", ""],
  ["datenschutz", "de/datenschutz.html", ""]
];
// Bilder für README, MikaTec und GitHub-Profil: deutsche Fassung, 1600 × 1000.
const ANSICHTEN = [
  ["01-start", "de/index.html", ""],
  ["02-atlas-karte", "de/atlas.html", "#karte=marea"],
  ["03-atlas-globus", "de/atlas-globus.html", ""],
  ["04-atlas-land", "de/atlas-land.html", ""],
  ["05-kabel", "de/kabel-marea.html", ""],
  ["06-kabel-eigentum", "de/kabel.html", "#eigentum"],
  ["07-knoten", "de/knoten.html", ""],
  ["08-technik-seekabel", "de/technik-seekabel.html", ""],
  ["09-technik-umwege", "de/technik-umwege.html", ""],
  ["10-technik-reparatur", "de/technik-reparatur.html", ""],
  ["11-live", "de/live.html", ""],
  ["12-stoerfaelle-zeitachse", "de/stoerfaelle.html", ""],
  ["13-stoerfaelle-faelle", "de/stoerfaelle-faelle.html", ""],
  ["14-recht-zonen", "de/recht.html", ""],
  ["15-methodik", "de/methodik-stand.html", ""]
];

// „@ixp“ und „@stoerfall“ stehen für die erste Einzelseite dieser Art, damit keine Kennung hier fest steht.
function dateiFinden(datei) {
  if (!datei.includes("@")) return datei;
  const [ordner, anfang] = datei.split("/@");
  return ordner + "/" + fs.readdirSync(path.join(wurzel, "docs", ordner)).filter(name => name.startsWith(anfang + "-")).sort()[0];
}

const warte = ms => new Promise(fertig => setTimeout(fertig, ms));
const profil = fs.mkdtempSync(path.join(os.tmpdir(), "netz-atlas-profil-"));
const chrome = spawn(CHROME, ["--headless=new", ...(nurAnsichten ? ["--use-angle=metal", "--enable-gpu"] : ["--disable-gpu"]), "--hide-scrollbars", "--no-first-run", "--host-resolver-rules=MAP * 127.0.0.1:9", "--remote-debugging-port=" + PORT, "--user-data-dir=" + profil, "--window-size=1600,1000", "about:blank"], { stdio: "ignore" });
let seite;
for (let versuch = 0; versuch < 60 && !seite; versuch += 1) {
  try {
    seite = (await (await fetch("http://127.0.0.1:" + PORT + "/json")).json()).find(t => t.type === "page");
  } catch (_) {
    await warte(200);
  }
}
if (!seite) {
  console.error("Abbruch: Chrome antwortet nicht.");
  process.exit(1);
}
const ws = new WebSocket(seite.webSocketDebuggerUrl);
await new Promise(fertig => ws.addEventListener("open", fertig));
let laufend = 0;
const offen = new Map();
let meldungen = [];
let geladen = null;
ws.addEventListener("message", nachricht => {
  const m = JSON.parse(nachricht.data);
  if (m.id && offen.has(m.id)) {
    offen.get(m.id)(m);
    offen.delete(m.id);
  }
  if (m.method === "Page.loadEventFired" && geladen) geladen();
  if (m.method === "Runtime.exceptionThrown") meldungen.push("Fehler: " + (m.params.exceptionDetails.exception ? m.params.exceptionDetails.exception.description : m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) meldungen.push(m.params.type + ": " + m.params.args.map(a => a.value || a.description).join(" "));
  if (m.method === "Log.entryAdded" && m.params.entry.level === "error") meldungen.push("Protokoll: " + m.params.entry.text + " " + (m.params.entry.url || ""));
});
const cdp = (methode, werte = {}) => new Promise(fertig => {
  const nummer = ++laufend;
  offen.set(nummer, fertig);
  ws.send(JSON.stringify({ id: nummer, method: methode, params: werte }));
});
await cdp("Page.enable");
await cdp("Runtime.enable");
await cdp("Log.enable");
// Geprüft wird im dunklen Thema; mit --hell im hellen.
// Ohne Bewegung: Fotos zeigen den Endstand, nicht hochzählende Zahlen oder einsetzende Steine.
await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: process.argv.includes("--hell") ? "light" : "dark" }, { name: "prefers-reduced-motion", value: "reduce" }] });

async function aufnehmen(name, datei, zusatz, breite, hoehe, handy) {
  meldungen = [];
  if (!fs.existsSync(path.join(wurzel, "docs", dateiFinden(datei)))) return ["Seite fehlt in docs/"];
  await cdp("Emulation.setDeviceMetricsOverride", { width: breite, height: hoehe, deviceScaleFactor: handy ? 2 : 1, mobile: handy });
  // Erst auf eine leere Seite: Sonst lädt Chrome bei gleicher Datei und neuem Zusatz nicht neu.
  await cdp("Page.navigate", { url: "about:blank" });
  const fertig = new Promise(f => { geladen = f; });
  await cdp("Page.navigate", { url: pathToFileURL(path.join(wurzel, "docs", dateiFinden(datei))).href + zusatz });
  await Promise.race([fertig, warte(15000)]);
  await warte(700);
  const lage = (await cdp("Runtime.evaluate", { returnByValue: true, expression: "JSON.stringify({ breit: document.documentElement.scrollWidth, fenster: window.innerWidth, fehler: document.documentElement.dataset.fehler || '', inhalt: (function () { var i = document.getElementById('inhalt'); return i ? i.scrollWidth - i.clientWidth : 0; })() })" })).result.result.value;
  const werte = JSON.parse(lage);
  const bild = await cdp("Page.captureScreenshot", { format: "jpeg", quality: nurAnsichten ? 82 : 70 });
  fs.writeFileSync(path.join(ausgabe, name + ".jpg"), Buffer.from(bild.result.data, "base64"));
  const befunde = [];
  if (werte.fehler) befunde.push("Fehler der Seite: " + werte.fehler);
  if (werte.breit > werte.fenster + 1) befunde.push("Seite läuft " + (werte.breit - werte.fenster) + " px nach rechts über");
  if (werte.inhalt > 1) befunde.push("Inhalt läuft " + werte.inhalt + " px nach rechts über");
  for (const meldung of meldungen) if (!/favicon|goatcounter|gc\.zgo\.at/i.test(meldung)) befunde.push(meldung);
  return befunde;
}

let zahl = 0;
let mitBefund = 0;
if (nurAnsichten) {
  for (const [name, datei, zusatz] of ANSICHTEN) {
    const befunde = await aufnehmen(name, datei, zusatz, 1600, 1000, false);
    zahl += 1;
    if (befunde.length) {
      mitBefund += 1;
      console.log(name + ": " + befunde.join(" | "));
    }
  }
  console.log(zahl + " Bilder in assets/ansichten/ erneuert, " + mitBefund + " mit Befund.");
} else {
  for (const [name, datei, zusatz] of PRUEFEN) {
    for (const [kurz, breite, hoehe, handy] of [["rechner", 1600, 1000, false], ["handy", 390, 844, true]]) {
      const befunde = await aufnehmen(name + "-" + kurz, datei, zusatz, breite, hoehe, handy);
      zahl += 1;
      if (befunde.length) {
        mitBefund += 1;
        console.log(name + " (" + kurz + ", " + datei + "): " + befunde.join(" | "));
      }
    }
  }
  console.log(zahl + " Ansichten geprüft, " + mitBefund + " mit Befund. Bildschirmfotos: " + ausgabe);
}
await Promise.race([cdp("Browser.close"), warte(1500)]);
chrome.kill();
process.exit(mitBefund ? 1 : 0);
