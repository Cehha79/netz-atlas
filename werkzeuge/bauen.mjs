// Baut die veröffentlichte Fassung der Website in den Ordner docs/.
// Aufruf im Projektordner:
//   node werkzeuge/bauen.mjs            alle Seiten in drei Sprachen
//   node werkzeuge/bauen.mjs --bilder   zusätzlich das Vorschaubild je Sprache
// Das Werkzeug steuert Chrome ohne Fenster über das DevTools-Protokoll, lädt jede Quellseite je
// Sprache, wartet, bis die Skripte den Inhalt aufgebaut haben, und speichert das fertige HTML.
// So steht der Inhalt im HTML und ist auch ohne JavaScript lesbar (Suchmaschinen, Vorschau beim
// Teilen). Im Browser bauen die Skripte die Seite wie gewohnt neu auf.
// Je Sprache teilen sich mehrere Chrome die Seiten; alle laufen gleichzeitig.
// Braucht Node ab Version 22 und Google Chrome. Kein npm, keine fremden Pakete.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ziel = path.join(wurzel, "docs");
// Adresse der veröffentlichten Website. Bei einem Umzug auf eine eigene Domain nur hier ändern.
const BASIS = "https://cehha79.github.io/netz-atlas/";
const SPRACHEN = ["en", "de", "tr"];
const LOCALE = { en: "en_GB", de: "de_DE", tr: "tr_TR" };
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = { en: 9341, de: 9361, tr: 9381 };
const TEILE = 2;
const mitBildern = process.argv.includes("--bilder");
const heute = new Date().toISOString().slice(0, 10);

function laden(datei, name) {
  const window = {};
  new Function("window", fs.readFileSync(path.join(wurzel, datei), "utf8"))(window);
  return window[name];
}

const bereiche = laden("js/bereiche.js", "NETZ_BEREICHE");
const nebenseiten = laden("js/bereiche.js", "NETZ_NEBENSEITEN") || [];
const kabel = laden("daten/kabel.js", "NETZ_KABEL");
const knoten = laden("daten/knoten.js", "NETZ_KNOTEN");
const vorfaelle = laden("daten/vorfaelle.js", "NETZ_VORFAELLE");
// Jedes Land mit einem Anlandeort oder Knoten bekommt eine Seite, wie in js/atlas-land.js.
const laender = [...new Set([...kabel.flatMap(k => k.orte.map(o => o.land)), ...knoten.map(k => k.land)])].sort();

// Jede Seite: Quelle, Auswahl (die Stelle nach dem # in der Quelladresse) und Name der gebauten Datei.
// Die Namen bildet js/rahmen.js in gebauteAdresse() ebenso; pruefen.js gleicht beides über die Verweise ab.
const seiten = [
  ...[...bereiche, ...nebenseiten].map(b => ({ quelle: b.datei, auswahl: "", datei: b.datei })),
  // Jeder Baustein einer Seite mit Reitern bekommt eine eigene Datei; der erste steht auf der Seite selbst.
  ...bereiche.flatMap(b => b.bausteine.filter(x => x.id).slice(1).map(x => ({ quelle: b.datei, auswahl: x.id, datei: b.datei.replace(".html", "-" + x.id + ".html") }))),
  ...kabel.map(k => ({ quelle: "kabel.html", auswahl: k.id, datei: "kabel-" + k.id + ".html" })),
  ...knoten.map(k => ({ quelle: "knoten.html", auswahl: "ixp=" + k.id, datei: "ixp-" + k.id + ".html" })),
  ...laender.map(l => ({ quelle: "atlas.html", auswahl: "land=" + l, datei: "land-" + l.toLowerCase() + ".html" })),
  ...vorfaelle.map(f => ({ quelle: "stoerfaelle.html", auswahl: "faelle=" + f.id, datei: "stoerfall-" + f.id + ".html" }))
];
// Frühere Seiten, deren Inhalt heute im Atlas steht.
const alteSeiten = [["globus.html", "atlas-globus.html"], ["flachkarte.html", "atlas.html"]];
const adresse = (sprache, datei) => BASIS + sprache + "/" + (datei === "index.html" ? "" : datei);
const geschrieben = new Set();

function schreiben(datei, inhalt) {
  const ort = path.join(ziel, datei);
  fs.mkdirSync(path.dirname(ort), { recursive: true });
  fs.writeFileSync(ort, inhalt);
  geschrieben.add(path.relative(ziel, ort));
}

function ordnerKopieren(name, auslassen) {
  const kopieren = (von, nach) => {
    fs.mkdirSync(nach, { recursive: true });
    for (const eintrag of fs.readdirSync(von, { withFileTypes: true })) {
      if (eintrag.name === ".DS_Store" || (auslassen || []).includes(eintrag.name)) continue;
      const quelle = path.join(von, eintrag.name);
      const ablage = path.join(nach, eintrag.name);
      if (eintrag.isDirectory()) kopieren(quelle, ablage);
      else {
        fs.copyFileSync(quelle, ablage);
        geschrieben.add(path.relative(ziel, ablage));
      }
    }
  };
  kopieren(path.join(wurzel, name), path.join(ziel, name));
}

// ---------- Chrome fernsteuern ----------

const warte = ms => new Promise(fertig => setTimeout(fertig, ms));
const browser = [];

async function chromeStarten(port) {
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), "netz-atlas-bau-"));
  // Kein Zugriff aufs Netz: Die Seiten bauen sich allein aus den eigenen Dateien auf.
  const prozess = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--host-resolver-rules=MAP * 127.0.0.1:9", "--remote-debugging-port=" + port, "--user-data-dir=" + profil, "--window-size=1600,1000", "about:blank"], { stdio: "ignore" });
  browser.push(prozess);
  let seite;
  for (let versuch = 0; versuch < 60 && !seite; versuch += 1) {
    try {
      seite = (await (await fetch("http://127.0.0.1:" + port + "/json")).json()).find(t => t.type === "page");
    } catch (_) {
      await warte(200);
    }
  }
  if (!seite) throw new Error("Chrome antwortet nicht. Ist Google Chrome installiert?");
  const ws = new WebSocket(seite.webSocketDebuggerUrl);
  await new Promise(fertig => ws.addEventListener("open", fertig));
  let laufend = 0;
  const offen = new Map();
  const ereignisse = new Map();
  ws.addEventListener("message", nachricht => {
    const m = JSON.parse(nachricht.data);
    if (m.id && offen.has(m.id)) {
      offen.get(m.id)(m);
      offen.delete(m.id);
    } else if (m.method && ereignisse.has(m.method)) ereignisse.get(m.method)(m.params);
  });

  const cdp = (methode, werte = {}) => new Promise((fertig, abbruch) => {
    const nummer = ++laufend;
    offen.set(nummer, antwort => antwort.error ? abbruch(new Error(methode + ": " + antwort.error.message)) : fertig(antwort.result));
    ws.send(JSON.stringify({ id: nummer, method: methode, params: werte }));
  });

  const einmal = (methode, frist) => new Promise((fertig, abbruch) => {
    const zeit = setTimeout(() => abbruch(new Error("Zeit abgelaufen beim Warten auf " + methode)), frist);
    ereignisse.set(methode, werte => {
      clearTimeout(zeit);
      ereignisse.delete(methode);
      fertig(werte);
    });
  });

  async function aufrufen(datei, auswahl, sprache) {
    // Erst auf eine leere Seite: Ändert sich an der Adresse nur der Teil nach #, lädt Chrome sonst nicht neu.
    const leer = einmal("Page.loadEventFired", 20000);
    await cdp("Page.navigate", { url: "about:blank" });
    await leer;
    const geladen = einmal("Page.loadEventFired", 20000);
    await cdp("Page.navigate", { url: pathToFileURL(path.join(wurzel, datei)).href + "?lang=" + sprache + (auswahl ? "#" + auswahl : "") });
    await geladen;
    // Zwei Bilder abwarten: Danach haben alle Skripte ihren Inhalt eingesetzt.
    await cdp("Runtime.evaluate", { expression: "new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f)))", awaitPromise: true });
  }

  async function auswerten(funktion, werte) {
    const antwort = await cdp("Runtime.evaluate", { expression: "(" + funktion.toString() + ")(" + JSON.stringify(werte) + ")", returnByValue: true, awaitPromise: true });
    if (antwort.exceptionDetails) throw new Error(antwort.exceptionDetails.exception ? antwort.exceptionDetails.exception.description : antwort.exceptionDetails.text);
    return antwort.result.value;
  }

  await cdp("Page.enable");
  await cdp("Runtime.enable");
  // Gebaut und fotografiert wird im dunklen Thema, dem Erscheinungsbild der Website.
  // Ohne Bewegung bauen: Die Zeitreise steht so auf dem heutigen Stand.
  await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }, { name: "prefers-reduced-motion", value: "reduce" }] });
  return { cdp, aufrufen, auswerten };
}

// ---------- Läuft in der Seite: macht aus dem aufgebauten Dokument die gebaute Fassung ----------

function abzug(w) {
  const d = document;
  const h = d.documentElement;
  if (h.dataset.fehler) return { fehler: h.dataset.fehler };
  h.lang = w.sprache;
  h.dataset.sprache = w.sprache;
  // Die Skripte lesen die Auswahl hier, weil die gebaute Adresse kein # mehr trägt.
  if (w.auswahl) h.dataset.auswahl = w.auswahl;
  // Was nur zur Laufzeit gehört, kommt nicht in die gebaute Datei.
  for (const nachgeladen of d.head.querySelectorAll("script[src]")) nachgeladen.remove();
  // Gemeinsame Dateien liegen eine Ebene über dem Sprachordner.
  const hoch = wert => /^(https?:|data:|mailto:|#|\.\.\/)/.test(wert) ? wert : "../" + wert;
  for (const e of d.querySelectorAll("script[src]")) e.setAttribute("src", hoch(e.getAttribute("src")));
  for (const e of d.querySelectorAll('link[rel="stylesheet"][href]')) e.setAttribute("href", hoch(e.getAttribute("href")));
  for (const e of d.querySelectorAll("img[src]")) e.setAttribute("src", hoch(e.getAttribute("src")));
  for (const e of d.querySelectorAll("image[href]")) e.setAttribute("href", hoch(e.getAttribute("href")));
  for (const e of d.querySelectorAll('a[href^="daten/"], a[href^="assets/"]')) e.setAttribute("href", hoch(e.getAttribute("href")));
  // Angaben für Suchmaschinen und für die Vorschau beim Teilen.
  const kopf = d.head;
  const beschreibung = d.querySelector('meta[name="description"]').content;
  const neu = (marke, werte) => {
    const knoten = d.createElement(marke);
    for (const [name, wert] of Object.entries(werte)) knoten.setAttribute(name, wert);
    kopf.append(d.createTextNode("  "), knoten, d.createTextNode("\n"));
  };
  neu("link", { rel: "canonical", href: w.adressen[w.sprache] });
  for (const [sprache, ort] of Object.entries(w.adressen)) neu("link", { rel: "alternate", hreflang: sprache, href: ort });
  neu("link", { rel: "alternate", hreflang: "x-default", href: w.ohneSprache });
  neu("meta", { property: "og:type", content: "website" });
  neu("meta", { property: "og:site_name", content: "Netz-Atlas" });
  neu("meta", { property: "og:title", content: d.title });
  neu("meta", { property: "og:description", content: beschreibung });
  neu("meta", { property: "og:url", content: w.adressen[w.sprache] });
  neu("meta", { property: "og:locale", content: w.locale });
  neu("meta", { property: "og:image", content: w.bild });
  neu("meta", { property: "og:image:width", content: "1200" });
  neu("meta", { property: "og:image:height", content: "630" });
  neu("meta", { name: "twitter:card", content: "summary_large_image" });
  neu("meta", { name: "theme-color", content: "#050b12" });
  if (w.daten) {
    const angaben = d.createElement("script");
    angaben.type = "application/ld+json";
    angaben.textContent = JSON.stringify(w.daten);
    kopf.append(d.createTextNode("  "), angaben, d.createTextNode("\n"));
  }
  return { html: "<!doctype html>\n" + h.outerHTML + "\n", titel: d.title };
}

// Läuft nur für das Vorschaubild: zeigt allein die Überschrift und darunter die Karte in voller Breite.
function bildAnsicht() {
  const stil = document.createElement("style");
  stil.textContent = ".leiste, .kopf, .fuss, .vorspann, .kennzahlen, .start-werkzeuge, .meere, .zeitleiste, #start > :not(#lichtnetz) { display: none !important; }"
    + " .seite, .titel { display: block !important; } .inhalt { padding: 0 !important; }"
    + " h1 { margin: 0 !important; padding: 16px 28px 14px !important; font-size: 44px !important; }"
    + " .lichtbuehne { border: 0 !important; border-radius: 0 !important; }";
  document.head.append(stil);
  window.dispatchEvent(new Event("resize"));
}

// ---------- Dateien außerhalb der Sprachordner ----------

const maskieren = text => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Seite ohne Sprache: leitet zur gespeicherten oder zur Sprache des Browsers weiter und nennt
// alle drei Fassungen als gewöhnliche Verweise. Alte Adressen (kabel.html#marea, ?lang=tr) bleiben so gültig.
function weiche(datei, titel, nach) {
  const ziel = nach || datei;
  const pfad = sprache => sprache + "/" + (ziel === "index.html" ? "" : ziel);
  const namen = { en: "English", de: "Deutsch", tr: "Türkçe" };
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    "  <title>" + maskieren(titel) + "</title>",
    '  <link rel="canonical" href="' + adresse("en", ziel) + '">',
    ...SPRACHEN.map(s => '  <link rel="alternate" hreflang="' + s + '" href="' + adresse(s, ziel) + '">'),
    '  <link rel="alternate" hreflang="x-default" href="' + BASIS + (datei === "index.html" ? "" : datei) + '">',
    "  <style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#050b12;color:#d8dbc9;font:16px/1.6 system-ui,sans-serif}main{padding:24px;text-align:center}a{color:#338ced;margin:0 10px}h1{font-size:20px;letter-spacing:1px}</style>",
    "  <script>",
    "    // Sprache: aus der Adresse (?lang=), sonst die zuletzt gewählte, sonst die des Browsers, sonst Englisch.",
    "    (function () {",
    '      var sprachen = ["en", "de", "tr"];',
    '      var wahl = new URLSearchParams(location.search).get("lang");',
    '      try { if (sprachen.indexOf(wahl) < 0) wahl = localStorage.getItem("netzatlas-lang"); } catch (fehler) { wahl = null; }',
    '      if (sprachen.indexOf(wahl) < 0) wahl = (navigator.language || "en").slice(0, 2).toLowerCase();',
    '      if (sprachen.indexOf(wahl) < 0) wahl = "en";',
    '      location.replace(wahl + "/' + (ziel === "index.html" ? "" : ziel) + '" + location.hash);',
    "    })();",
    "  </script>",
    "</head>",
    "<body>",
    "  <main>",
    "    <h1>Netz-Atlas</h1>",
    "    <p>" + SPRACHEN.map(s => '<a href="' + pfad(s) + '" hreflang="' + s + '" lang="' + s + '">' + namen[s] + "</a>").join("") + "</p>",
    "  </main>",
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

function sitemap() {
  const zeilen = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
  for (const seite of seiten) {
    for (const sprache of SPRACHEN) {
      zeilen.push("  <url>", "    <loc>" + adresse(sprache, seite.datei) + "</loc>", "    <lastmod>" + heute + "</lastmod>");
      for (const andere of SPRACHEN) zeilen.push('    <xhtml:link rel="alternate" hreflang="' + andere + '" href="' + adresse(andere, seite.datei) + '"/>');
      zeilen.push("  </url>");
    }
  }
  zeilen.push("</urlset>", "");
  return zeilen.join("\n");
}

// ---------- Ablauf ----------

async function teilBauen(sprache, teil) {
  const { cdp, aufrufen, auswerten } = await chromeStarten(PORT[sprache] + teil);
  for (const seite of seiten.filter((_, nummer) => nummer % TEILE === teil)) {
    await aufrufen(seite.quelle, seite.auswahl, sprache);
    const ergebnis = await auswerten(abzug, {
      sprache,
      auswahl: seite.auswahl,
      locale: LOCALE[sprache],
      adressen: Object.fromEntries(SPRACHEN.map(s => [s, adresse(s, seite.datei)])),
      // Nur die Hauptseiten haben eine Weiche ohne Sprache; sonst gilt die englische Fassung als Vorgabe.
      ohneSprache: seite.auswahl ? adresse("en", seite.datei) : BASIS + (seite.datei === "index.html" ? "" : seite.datei),
      bild: BASIS + "assets/vorschau-" + sprache + ".jpg",
      daten: seite.datei === "index.html" ? [{ "@context": "https://schema.org", "@type": "WebSite", name: "Netz-Atlas", url: adresse(sprache, "index.html"), inLanguage: sprache }] : null
    });
    if (ergebnis.fehler) throw new Error(seite.datei + " (" + sprache + ") meldet einen Fehler: " + ergebnis.fehler);
    schreiben(path.join(sprache, seite.datei), ergebnis.html);
  }
  if (mitBildern && teil === 0) {
    await cdp("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    await aufrufen("index.html", "", sprache);
    await auswerten(bildAnsicht, null);
    await warte(1500);
    const bild = await cdp("Page.captureScreenshot", { format: "jpeg", quality: 86 });
    schreiben(path.join("assets", "vorschau-" + sprache + ".jpg"), Buffer.from(bild.data, "base64"));
  }
}

async function lauf() {
  fs.mkdirSync(ziel, { recursive: true });
  for (const ordner of ["css", "js", "daten", "vendor"]) ordnerKopieren(ordner);
  // Die Bildschirmfotos für das README gehören nicht zur Website.
  ordnerKopieren("assets", ["ansichten"]);
  // Ohne --bilder bleiben die vorhandenen Vorschaubilder stehen und gelten als Teil dieses Laufs.
  if (!mitBildern) for (const sprache of SPRACHEN) if (fs.existsSync(path.join(ziel, "assets", "vorschau-" + sprache + ".jpg"))) geschrieben.add(path.join("assets", "vorschau-" + sprache + ".jpg"));
  schreiben(".nojekyll", "");

  await Promise.all(SPRACHEN.flatMap(sprache => Array.from({ length: TEILE }, (_, teil) => teilBauen(sprache, teil))));

  const alle = [...bereiche, ...nebenseiten];
  for (const b of alle) schreiben(b.datei, weiche(b.datei, b.id === "start" ? "Netz-Atlas" : b.name.en + " · Netz-Atlas"));
  for (const [alt, nach] of alteSeiten) schreiben(alt, weiche(alt, "Netz-Atlas", nach));
  schreiben("404.html", weiche("index.html", "Netz-Atlas · 404").replace("<h1>Netz-Atlas</h1>", "<h1>Netz-Atlas · 404</h1>").replace(/\n {2}<script>[\s\S]*?<\/script>/, '\n  <meta name="robots" content="noindex">').replace(/href="(en|de|tr)\//g, 'href="' + new URL(BASIS).pathname + "$1/"));
  schreiben("sitemap.xml", sitemap());
  schreiben("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + BASIS + "sitemap.xml\n");

  // Dateien in docs/, die dieser Lauf nicht geschrieben hat, werden nur gemeldet, nie gelöscht.
  const reste = [];
  const suchen = ordner => {
    for (const eintrag of fs.readdirSync(ordner, { withFileTypes: true })) {
      const ort = path.join(ordner, eintrag.name);
      if (eintrag.isDirectory()) suchen(ort);
      else if (eintrag.name !== ".DS_Store" && !geschrieben.has(path.relative(ziel, ort))) reste.push(path.relative(ziel, ort));
    }
  };
  suchen(ziel);
  console.log("Gebaut: " + seiten.length + " Seiten in " + SPRACHEN.length + " Sprachen nach docs/, dazu " + (alle.length + alteSeiten.length) + " Weichen und sitemap.xml mit " + (seiten.length * SPRACHEN.length) + " Adressen.");
  if (reste.length) console.log("Nicht von diesem Lauf (von Hand prüfen, nichts gelöscht): " + reste.join(", "));
}

lauf().then(() => 0, fehler => {
  console.error("Abbruch: " + fehler.message);
  return 1;
}).then(code => {
  for (const prozess of browser) prozess.kill();
  process.exit(code);
});
