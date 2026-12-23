// Startseite: das Lichtnetz. Jedes Kabel leuchtet in der Farbe seines Meeres, Lichtpunkte wandern die Kabel
// entlang, die Zeitreise lässt das Netz von 1858 bis heute wachsen. Darunter die Auskunft zum gewählten Kabel,
// die Engstellen, die jüngsten Störfälle und die Kennzahlen mit Quelle.
// Oben steht „Kapp das Kabel“: Im Kappmodus (zustand.kappen) reißt ein Klick das Kabel, js/kappen.js rechnet die Folgen.
// Die Schnitte stehen in der Adresse (#kappen=suez,marea.0.42), damit sich ein Fall teilen lässt.
// Braucht js/kappen.js, js/karte.js (Projektion und Kabelwege), js/atlas.js, js/stoerfaelle.js und die Datendateien kabel,
// knoten, rootserver, vorfaelle, kennzahlen und engstellen.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const Klang = window.Klang;
  const A = window.Atlas;
  const S = window.Stoerfaelle;
  const Kappen = window.Kappen;
  const kennzahlen = window.NETZ_KENNZAHLEN || [];
  const engstellen = window.NETZ_ENGSTELLEN || [];
  const root = window.NETZ_ROOT;
  const ziel = document.getElementById("start");
  if (!ziel || !A.kabel.length) return;

  // Jedes Meeresgebiet hat eine der acht geprüften Farben aus css/mosaik.css; die Arktis steht in der Schriftfarbe.
  const GEBIETE = [["atlantik", "--blau"], ["pazifik", "--violett"], ["mittelmeer", "--orange"], ["europa-asien", "--gelb"], ["afrika", "--tuerkis"], ["indik", "--pink"], ["asien", "--rot"], ["nord-ostsee", "--gruen"], ["arktis", "--tinte"]];
  const JETZT = new Date().getFullYear();
  const zustand = { jahr: JETZT, gebiet: null, auswahl: null, spielt: false, kappen: false, schnitte: [] };
  let kappPlatz = null;
  let kappFolgen = null;
  let rissZeit = 0;
  let frage = "";
  let trefferPlatz = null;
  let auskunftPlatz = null;
  let teile = {};

  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const jahrVon = wert => wert ? Number(String(wert).slice(0, 4)) : null;
  // Ein Kabel ist im gewählten Jahr sichtbar, wenn es schon in Betrieb und noch nicht stillgelegt ist.
  // Geplante Kabel erscheinen nur im laufenden Jahr, gestrichelt.
  // Der Kappmodus zeigt genau die Kabel in Betrieb, mit denen js/kappen.js rechnet.
  const sichtbar = k => {
    if (zustand.kappen) return k.status === "betrieb";
    if (k.status === "geplant") return zustand.jahr >= JETZT;
    const beginn = jahrVon(k.inBetrieb);
    if (beginn === null || beginn > zustand.jahr) return false;
    const ende = jahrVon(k.ausserBetrieb);
    return ende === null || ende > zustand.jahr;
  };
  const leise = k => (zustand.gebiet && k.gebiet !== zustand.gebiet) || (zustand.auswahl && zustand.auswahl.art === "kabel" && zustand.auswahl.id !== k.id);

  function datenstand() {
    const tage = [...A.kabel, ...A.knoten, ...S.liste, ...kennzahlen].map(e => e.geprueftAm).filter(Boolean);
    if (root) tage.push(root.stand);
    return tage.sort().pop() || "";
  }

  function waehlen(art, id) {
    zustand.auswahl = zustand.auswahl && zustand.auswahl.art === art && zustand.auswahl.id === id ? null : { art, id };
    if (zustand.auswahl && art === "kabel") zustand.gebiet = null;
    neu();
    Klang.doppelton();
  }

  function suchen() {
    if (frage.length < 2) {
      trefferPlatz.replaceChildren();
      return;
    }
    const f = H.klein(frage);
    const funde = [];
    for (const land of new Set([...A.orte, ...A.knoten].map(o => o.land))) if (H.klein(H.landName(land)).includes(f)) funde.push({ name: H.landName(land), zusatz: T("lnd.land"), adresse: window.Rahmen.adresseVon("atlas.html#land=" + land) });
    for (const k of A.kabel) if (H.klein(k.name).includes(f)) funde.push({ name: k.name, zusatz: T("karte.kabel"), tun: () => waehlen("kabel", k.id) });
    for (const o of A.orte) if (H.klein(o.name + " " + H.landName(o.land)).includes(f)) funde.push({ name: o.name, zusatz: T("karte.ort") + " · " + o.land, tun: () => waehlen("ort", o.id) });
    for (const k of A.knoten) if (H.klein(k.name + " " + L(k.stadt)).includes(f)) funde.push({ name: k.name, zusatz: T("karte.knoten"), tun: () => waehlen("knoten", k.id) });
    for (const fall of S.liste) if (H.klein(L(fall.titel)).includes(f)) funde.push({ name: L(fall.titel), zusatz: H.datumText(fall.datum), adresse: window.Rahmen.adresseVon("stoerfaelle.html#faelle=" + fall.id) });
    if (!funde.length) {
      trefferPlatz.replaceChildren(el("p", "verz-leer", T("allg.keinTreffer")));
      return;
    }
    const reihe = el("div", "atlas-knoepfe start-treffer");
    for (const fund of funde.slice(0, 16)) {
      const knopf = el(fund.adresse ? "a" : "button");
      if (fund.adresse) knopf.href = fund.adresse;
      else {
        knopf.type = "button";
        knopf.addEventListener("click", fund.tun);
      }
      knopf.append(H.eigenname("b", fund.name), el("small", "", " " + fund.zusatz));
      reihe.append(knopf);
    }
    trefferPlatz.replaceChildren(reihe);
  }

  // ---------- Kopf: drei Kennzahlen neben der Überschrift ----------

  function kopfZahlen() {
    const titel = document.querySelector(".titel");
    for (const alt of titel.querySelectorAll(".kennzahlen")) alt.remove();
    const reihe = el("div", "kennzahlen");
    for (const [wert, text, farbe] of [[A.kabel.filter(k => k.status === "betrieb").length, T("start.kz1"), "--blau"], [A.orte.length, T("start.kz2"), "--tuerkis"], [A.knoten.length, T("start.kz3"), "--gelb"]]) {
      const feld = el("div", "kennzahl");
      feld.style.setProperty("--f", "var(" + farbe + ")");
      feld.append(el("b", "", String(wert)), el("span", "", text));
      reihe.append(feld);
    }
    titel.append(reihe);
  }

  // ---------- Kapp das Kabel ----------

  const ausAdresse = () => /^kappen(=|$)/.test(window.Rahmen.auswahl()) ? window.Rahmen.auswahl().slice(7) : null;

  function adresseSchreiben() {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search + (zustand.kappen ? "#kappen" + (zustand.schnitte.length ? "=" + zustand.schnitte.join(",") : "") : ""));
    } catch (_) {
      return;
    }
  }

  function kappen(schnitte) {
    if (schnitte.length > zustand.schnitte.length) {
      rissZeit = performance.now();
      Klang.ton(130, 0.8, 0.35);
    } else Klang.ton(880, 0.4);
    zustand.schnitte = schnitte;
    adresseSchreiben();
    neu();
  }

  function kappmodus(an) {
    Object.assign(zustand, { kappen: an, jahr: JETZT, spielt: false, gebiet: null, auswahl: null });
    adresseSchreiben();
    bauen();
    document.getElementById("kappen").scrollIntoView({ block: an ? "start" : "nearest" });
  }

  function bandBauen() {
    const band = el("section", "kapp-band");
    band.id = "kappen";
    const text = el("div");
    text.append(el("h2", "", T("kap.titel")), el("p", "", T("kap.text")));
    const knopf = el("button", "knopf", T(zustand.kappen ? "kap.ende" : "kap.start"));
    knopf.type = "button";
    knopf.addEventListener("click", () => {
      kappmodus(!zustand.kappen);
      Klang.doppelton();
      const neuer = document.querySelector(".kapp-band .knopf");
      if (neuer) neuer.focus({ preventScroll: true });
    });
    band.append(text, knopf);
    return band;
  }

  // Leiste über der Karte im Kappmodus: Engstellen, Kabel aus der Liste.
  function kappleisteBauen() {
    const leiste = el("div", "kapp-leiste");
    leiste.append(el("span", "etikett", T("kap.engstellen")));
    for (const e of Kappen.engstellen) {
      const knopf = el("button", "knopf leise klein", L(e.name));
      knopf.type = "button";
      knopf.dataset.id = e.id;
      knopf.addEventListener("click", () => kappen(zustand.schnitte.includes(e.id) ? zustand.schnitte.filter(x => x !== e.id) : [...zustand.schnitte, e.id]));
      leiste.append(knopf);
    }
    const wahl = el("select", "feld");
    wahl.setAttribute("aria-label", T("kap.wahl"));
    const leer = el("option", "", T("kap.waehlen"));
    leer.value = "";
    wahl.append(leer);
    for (const k of [...Kappen.kabel].sort((a, b) => a.name.localeCompare(b.name))) {
      const punkt = el("option", "", k.name);
      punkt.value = k.id;
      punkt.lang = "en";
      wahl.append(punkt);
    }
    wahl.addEventListener("change", () => {
      // Aus der Liste reißt der längste noch heile Abschnitt in der Mitte.
      const heil = teilwege.filter(w => w.k.id === wahl.value && !gerissen(w)).sort((a, b) => b.gesamt - a.gesamt)[0];
      wahl.value = "";
      if (heil) kappen([...zustand.schnitte, heil.id + ".50"]);
    });
    leiste.append(wahl);
    return leiste;
  }

  function folgenZeigen() {
    for (const knopf of document.querySelectorAll(".kapp-leiste button")) knopf.setAttribute("aria-pressed", String(zustand.schnitte.includes(knopf.dataset.id)));
    if (!zustand.schnitte.length) {
      kappFolgen = null;
      const leer = el("div", "auskunft start-leer");
      leer.append(el("h3", "", T("kap.leerTitel")), el("p", "profil-text", T("kap.leer")));
      kappPlatz.replaceChildren(leer);
      return;
    }
    const { e, teile: inhalt } = Kappen.ergebnis(zustand.schnitte);
    kappFolgen = e;
    const reihe = el("div", "reihe");
    for (const [text, tun] of [
      [T("kap.link"), async knopf => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          knopf.textContent = T("kap.kopiert");
        } catch (_) {
          knopf.textContent = T("kap.nichtKopiert");
        }
      }],
      [T("kap.zurueck"), () => kappen(zustand.schnitte.slice(0, -1))],
      [T("kap.reparieren"), () => kappen([])]
    ]) {
      const knopf = el("button", "knopf klein leise", text);
      knopf.type = "button";
      knopf.addEventListener("click", () => tun(knopf));
      reihe.append(knopf);
    }
    kappPlatz.replaceChildren(reihe, ...inhalt, H.grenze(T("kap.grenze").replace("{zahl}", Kappen.kabel.length)));
  }

  const gerissen = w => kappFolgen && kappFolgen.risse.find(r => r.kante.id === w.id);

  // Bildpunkt an einer Stelle (0 bis 1) eines Abschnitts.
  function stelleAuf(w, stelle) {
    let rest = stelle * w.gesamt;
    for (let n = 0; n < w.stuecke.length; n++) {
      const l = w.laengen[n];
      const s = w.stuecke[n];
      if (rest > l[l.length - 1] && n < w.stuecke.length - 1) {
        rest -= l[l.length - 1];
        continue;
      }
      let i = 1;
      while (i < l.length - 1 && l[i] < rest) i++;
      if (s.length < 2) return s[0];
      const f = Math.max(0, Math.min(1, (rest - l[i - 1]) / Math.max(0.001, l[i] - l[i - 1])));
      return [s[i - 1][0] + (s[i][0] - s[i - 1][0]) * f, s[i - 1][1] + (s[i][1] - s[i - 1][1]) * f];
    }
    return [0, 0];
  }

  // Risse und getroffene Orte über dem Netz; ein frischer Riss schlägt einen Ring.
  function risseZeichnen(g, jetzt) {
    if (!kappFolgen) return;
    const rot = css("--rot");
    const ab = new Set(kappFolgen.ab);
    const getroffen = new Set([...kappFolgen.kabel].flatMap(k => k.orte.map(o => o.name + "|" + o.land)));
    for (const o of Kappen.orte.values()) {
      if (!getroffen.has(o.id) && !ab.has(o.land)) continue;
      const [x, y] = xy(o.lon, o.lat);
      g.fillStyle = ab.has(o.land) ? rot : css("--orange");
      g.beginPath(); g.arc(x, y, ab.has(o.land) ? 4.5 : 3, 0, 7); g.fill();
    }
    const alter = (jetzt - rissZeit) / 900;
    for (const r of kappFolgen.risse) {
      const w = teilwege.find(x => x.id === r.kante.id);
      const [x, y] = r.punkt ? xy(r.punkt[1], r.punkt[0]) : stelleAuf(w, r.stelle);
      g.fillStyle = css("--grund");
      g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
      g.strokeStyle = rot;
      g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(x - 4, y - 4); g.lineTo(x + 4, y + 4); g.moveTo(x + 4, y - 4); g.lineTo(x - 4, y + 4); g.stroke();
      if (alter < 1 && window.Rahmen.bewegung()) {
        g.globalAlpha = 1 - alter;
        g.beginPath(); g.arc(x, y, 8 + 46 * alter, 0, 7); g.stroke();
        g.globalAlpha = 1;
      }
    }
  }

  // Nächster heiler Abschnitt zu einem Bildpunkt, mit der Stelle darauf in Prozent.
  function naechsterTeil(px, py) {
    let beste = null;
    let abstand = 14;
    for (const w of teilwege) {
      if (gerissen(w)) continue;
      let vorher = 0;
      w.stuecke.forEach((s, n) => {
        const l = w.laengen[n];
        for (let i = 1; i < s.length; i++) {
          const dx = s[i][0] - s[i - 1][0];
          const dy = s[i][1] - s[i - 1][1];
          const t = Math.max(0, Math.min(1, ((px - s[i - 1][0]) * dx + (py - s[i - 1][1]) * dy) / (dx * dx + dy * dy || 1)));
          const d = Math.hypot(px - s[i - 1][0] - t * dx, py - s[i - 1][1] - t * dy);
          if (d < abstand) {
            abstand = d;
            beste = { w, k: w.k, stelle: Math.max(1, Math.min(99, Math.round((vorher + l[i - 1] + t * (l[i] - l[i - 1])) / Math.max(0.001, w.gesamt) * 100))) };
          }
        }
        vorher += l[l.length - 1];
      });
    }
    return beste;
  }

  // ---------- Suche ----------

  function sucheBauen() {
    const zeile = el("div", "start-werkzeuge");
    const eingabe = el("input", "feld");
    eingabe.type = "search";
    eingabe.id = "suche";
    eingabe.autocomplete = "off";
    eingabe.placeholder = T("start.suchfeld");
    eingabe.setAttribute("aria-label", T("start.suchfeld"));
    eingabe.value = frage;
    eingabe.addEventListener("input", () => {
      frage = eingabe.value.trim();
      suchen();
    });
    eingabe.addEventListener("keydown", ereignis => {
      if (ereignis.key === "Escape") {
        eingabe.value = "";
        frage = "";
        suchen();
      }
    });
    const stand = el("p", "pfad", T("start.stand") + " " + H.datumText(datenstand()));
    zeile.append(eingabe, stand);
    return zeile;
  }

  // ---------- Lichtnetz ----------

  function lichtnetzBauen() {
    const abschnitt = el("section", "lichtnetz");
    abschnitt.id = "lichtnetz";
    const meere = el("div", "meere");
    meere.setAttribute("role", "group");
    meere.setAttribute("aria-label", T("start.meere"));
    for (const [id, farbe] of GEBIETE) {
      const knopf = el("button");
      knopf.type = "button";
      knopf.dataset.id = id;
      knopf.style.setProperty("--f", "var(" + farbe + ")");
      knopf.append(el("i"), document.createTextNode(T("gebiet." + id)), el("em", "", String(A.kabel.filter(k => k.gebiet === id).length)));
      knopf.addEventListener("click", () => {
        zustand.gebiet = zustand.gebiet === id ? null : id;
        if (zustand.auswahl && zustand.auswahl.art === "kabel") zustand.auswahl = null;
        neu();
        Klang.ton(660, 0.3);
      });
      meere.append(knopf);
    }
    const buehne = el("div", "lichtbuehne");
    const leinwand = el("canvas");
    leinwand.setAttribute("role", "img");
    leinwand.setAttribute("aria-label", T("start.lichtnetz"));
    const zaehler = el("div", "lichtzaehler");
    const jahrGross = el("div", "jahrgross");
    jahrGross.setAttribute("aria-hidden", "true");
    const tipp = el("div", "lichttipp");
    tipp.hidden = true;
    buehne.append(leinwand, zaehler, jahrGross, tipp);
    const zeitleiste = el("div", "zeitleiste");
    const spielen = el("button", "spielen", "▶");
    spielen.type = "button";
    spielen.setAttribute("aria-label", T("start.spielen"));
    const regler = el("input");
    regler.type = "range";
    regler.min = "1858";
    regler.max = String(JETZT);
    regler.setAttribute("aria-label", T("start.jahr"));
    const jahrText = el("b", "zahl");
    zeitleiste.append(spielen, regler, jahrText);
    if (zustand.kappen) {
      kappPlatz = el("div", "kapp-folgen");
      kappPlatz.setAttribute("aria-live", "polite");
      zaehler.hidden = true;
      jahrGross.hidden = true;
      abschnitt.append(kappleisteBauen(), buehne, kappPlatz);
    } else abschnitt.append(meere, buehne, zeitleiste, el("p", "notiz", T("start.lichtHinweis")));
    teile = { meere, buehne, leinwand, zaehler, jahrGross, tipp, spielen, regler, jahrText };

    regler.addEventListener("input", () => {
      zustand.jahr = Number(regler.value);
      zustand.spielt = false;
      neu();
    });
    spielen.addEventListener("click", () => {
      zustand.spielt = !zustand.spielt;
      if (zustand.spielt && zustand.jahr >= JETZT) zustand.jahr = 1858;
      neu();
    });
    leinwand.addEventListener("pointermove", ereignis => {
      const r = leinwand.getBoundingClientRect();
      const teil = zustand.kappen ? naechsterTeil(ereignis.clientX - r.left, ereignis.clientY - r.top) : null;
      const k = zustand.kappen ? teil && teil.k : naechstes(ereignis.clientX - r.left, ereignis.clientY - r.top);
      if (!k) {
        tipp.hidden = true;
        leinwand.style.cursor = "default";
        return;
      }
      leinwand.style.cursor = zustand.kappen ? "crosshair" : "pointer";
      tipp.replaceChildren(H.eigenname("b", k.name), el("span", "", T("gebiet." + k.gebiet) + " · " + (jahrVon(k.inBetrieb) || T("karte.geplant")) + (k.kapazitaetTbit ? " · " + H.zahlText(k.kapazitaetTbit, 2) + " Tbit/s" : "")));
      tipp.style.left = (ereignis.clientX - r.left) + "px";
      tipp.style.top = (ereignis.clientY - r.top) + "px";
      tipp.hidden = false;
    });
    leinwand.addEventListener("pointerleave", () => { tipp.hidden = true; });
    leinwand.addEventListener("click", ereignis => {
      const r = leinwand.getBoundingClientRect();
      if (zustand.kappen) {
        const teil = naechsterTeil(ereignis.clientX - r.left, ereignis.clientY - r.top);
        if (teil) kappen([...zustand.schnitte, teil.w.id + "." + teil.stelle]);
        return;
      }
      const k = naechstes(ereignis.clientX - r.left, ereignis.clientY - r.top);
      if (k) waehlen("kabel", k.id);
      else if (zustand.auswahl) {
        zustand.auswahl = null;
        neu();
      }
    });
    return abschnitt;
  }

  // Maße und Wege: einmal je Größe berechnet.
  const grund = document.createElement("canvas");
  let breite = 0;
  let hoehe = 0;
  let dichte = 1;
  let massstab = 1;
  let wege = [];
  // Dieselben Wege je Abschnitt zwischen zwei Anlandeorten, für den Kappmodus.
  let teilwege = [];
  const NORD = 78;
  const SUED = -56;
  function xy(lon, lat) {
    const [x, y] = window.Karte.projizieren(lon, lat);
    const [, oben] = window.Karte.projizieren(0, NORD);
    const [links] = window.Karte.projizieren(-180, 0);
    return [(x - links) * massstab, (oben - y) * massstab];
  }
  function anpassen() {
    const leinwand = teile.leinwand;
    dichte = window.devicePixelRatio || 1;
    breite = Math.max(300, leinwand.clientWidth || teile.buehne.clientWidth);
    const [links] = window.Karte.projizieren(-180, 0);
    const [rechts] = window.Karte.projizieren(180, 0);
    massstab = breite / (rechts - links);
    const [, oben] = window.Karte.projizieren(0, NORD);
    const [, unten] = window.Karte.projizieren(0, SUED);
    hoehe = Math.round((oben - unten) * massstab);
    for (const c of [leinwand, grund]) {
      c.width = breite * dichte;
      c.height = hoehe * dichte;
    }
    leinwand.style.height = hoehe + "px";
    const wegAus = (k, verlauf) => {
      const punkte = verlauf.map(([lat, lon]) => xy(lon, lat));
      const stuecke = [[]];
      for (let i = 0; i < punkte.length; i++) {
        if (i && Math.abs(punkte[i][0] - punkte[i - 1][0]) > breite / 2) stuecke.push([]);
        stuecke[stuecke.length - 1].push(punkte[i]);
      }
      const laengen = stuecke.map(s => {
        const l = [0];
        for (let i = 1; i < s.length; i++) l.push(l[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]));
        return l;
      });
      const farbe = (GEBIETE.find(g => g[0] === k.gebiet) || [0, "--tinte"])[1];
      return { k, stuecke, laengen, gesamt: laengen.reduce((summe, l) => summe + l[l.length - 1], 0), staerke: Math.min(1, Math.sqrt(k.kapazitaetTbit || 10) / 16), farbe: css(farbe) };
    };
    wege = A.kabel.map(k => wegAus(k, window.Karte.kabelweg(k)));
    teilwege = Kappen.kabel.flatMap(k => window.Karte.kabelteile(k).map((verlauf, i) => Object.assign(wegAus(k, verlauf), { id: k.id + "." + i })));
  }

  function grundZeichnen() {
    const g = grund.getContext("2d");
    const hell = window.matchMedia("(prefers-color-scheme: light)").matches;
    g.setTransform(dichte, 0, 0, dichte, 0, 0);
    const meer = g.createRadialGradient(breite / 2, hoehe * 0.45, 0, breite / 2, hoehe * 0.45, breite * 0.6);
    meer.addColorStop(0, css("--meer-1"));
    meer.addColorStop(1, css("--meer-2"));
    g.fillStyle = meer;
    g.fillRect(0, 0, breite, hoehe);
    // Meerestiefen (Natural Earth): je Stufe von 200, 2000 und 4000 m etwas dunkler.
    const tiefen = window.NETZ_TIEFEN;
    if (tiefen) {
      g.fillStyle = hell ? "rgba(10,50,90,0.08)" : "rgba(0,0,0,0.26)";
      for (const stufe of ["200", "2000", "4000"]) for (const ring of tiefen[stufe] || []) {
        g.beginPath();
        for (let i = 0; i < ring.length; i += 2) {
          const [x, y] = xy(ring[i] / 10, ring[i + 1] / 10);
          if (i) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.closePath(); g.fill();
      }
    }
    g.strokeStyle = hell ? "rgba(20,40,60,0.07)" : "rgba(120,170,200,0.06)";
    g.lineWidth = 1;
    for (let lon = -150; lon <= 150; lon += 30) {
      const [x] = xy(lon, 0);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, hoehe); g.stroke();
    }
    for (let lat = -30; lat <= 60; lat += 30) {
      const [, y] = xy(0, lat);
      g.beginPath(); g.moveTo(0, y); g.lineTo(breite, y); g.stroke();
    }
    g.fillStyle = css("--land");
    g.strokeStyle = hell ? "rgba(20,40,60,0.25)" : "rgba(160,210,235,0.18)";
    g.lineWidth = 0.6;
    for (const ring of (window.NETZ_LAND || { ringe: [] }).ringe) {
      g.beginPath();
      for (let i = 0; i < ring.length; i += 2) {
        const [x, y] = xy(ring[i] / 10, ring[i + 1] / 10);
        if (i) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.closePath(); g.fill(); g.stroke();
    }
    // Kabel: Leuchtmischung im dunklen Thema, damit Engstellen von selbst hell werden.
    g.globalCompositeOperation = hell ? "source-over" : "lighter";
    g.lineCap = "round";
    g.lineJoin = "round";
    for (const w of zustand.kappen ? teilwege : wege) {
      if (!sichtbar(w.k)) continue;
      if (zustand.kappen && gerissen(w)) {
        g.setLineDash([3, 5]);
        g.strokeStyle = css("--rot");
        g.globalAlpha = 0.55;
        g.lineWidth = 1;
        for (const s of w.stuecke) {
          g.beginPath();
          s.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
          g.stroke();
        }
        continue;
      }
      const gewaehlt = zustand.auswahl && zustand.auswahl.art === "kabel" && zustand.auswahl.id === w.k.id;
      g.setLineDash(w.k.status === "geplant" ? [6, 6] : []);
      g.strokeStyle = w.farbe;
      for (const [b, a] of hell ? [[1.8, 0.9]] : [[6, 0.06], [2.4, 0.22], [1.1, 0.85]]) {
        g.globalAlpha = (leise(w.k) ? 0.12 : 1) * a * (0.45 + 0.55 * w.staerke);
        g.lineWidth = b * (0.7 + w.staerke) * (gewaehlt ? 2 : 1);
        for (const s of w.stuecke) {
          g.beginPath();
          s.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
          g.stroke();
        }
      }
    }
    g.setLineDash([]);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    // Anlandeorte als kleine Punkte
    for (const w of wege) {
      if (!sichtbar(w.k)) continue;
      g.fillStyle = css("--tinte");
      g.globalAlpha = leise(w.k) ? 0.12 : 0.7;
      for (const o of w.k.orte) {
        const [x, y] = xy(o.lon, o.lat);
        g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill();
      }
    }
    g.globalAlpha = 1;
    // Internet-Knoten als Ringe, sobald es sie gibt; die Größe folgt dem Spitzenverkehr.
    for (const n of A.knoten) {
      if (jahrVon(n.gegruendet) && jahrVon(n.gegruendet) > zustand.jahr) continue;
      const [x, y] = xy(n.lon, n.lat);
      const r = 2.5 + Math.min(7, Math.sqrt((n.spitzeGbit || 300) / 1000) * 1.3);
      const gewaehlt = zustand.auswahl && zustand.auswahl.art === "knoten" && zustand.auswahl.id === n.id;
      g.fillStyle = css("--gelb"); g.globalAlpha = 0.16;
      g.beginPath(); g.arc(x, y, r + 3, 0, 7); g.fill();
      g.globalAlpha = 1;
      g.strokeStyle = gewaehlt ? css("--tinte") : css("--gelb"); g.lineWidth = gewaehlt ? 2.5 : 1.3;
      g.beginPath(); g.arc(x, y, r + (gewaehlt ? 3 : 0), 0, 7); g.stroke();
    }
    // Gewählter Ort: weißer Ring
    if (zustand.auswahl && zustand.auswahl.art === "ort") {
      const o = A.finden.ort.get(zustand.auswahl.id);
      if (o) {
        const [x, y] = xy(o.lon, o.lat);
        g.strokeStyle = css("--tinte"); g.lineWidth = 2.5;
        g.beginPath(); g.arc(x, y, 8, 0, 7); g.stroke();
      }
    }
  }

  let zeit = 0;
  let letzte = performance.now();
  let jahrUhr = 0;
  function bild(jetzt) {
    if (!teile.leinwand || !teile.leinwand.isConnected) return;
    zeit += Math.min(0.05, (jetzt - letzte) / 1000);
    letzte = jetzt;
    if (zustand.spielt && jetzt - jahrUhr > 110) {
      jahrUhr = jetzt;
      zustand.jahr = Math.min(JETZT, zustand.jahr + 1);
      if (zustand.jahr >= JETZT) zustand.spielt = false;
      neu();
    }
    const s = teile.leinwand.getContext("2d");
    s.setTransform(1, 0, 0, 1, 0, 0);
    s.clearRect(0, 0, teile.leinwand.width, teile.leinwand.height);
    s.drawImage(grund, 0, 0);
    // Lichtpunkte wandern die Kabel entlang; ihre Zahl und ihr Tempo folgen der Kapazität.
    if (window.Rahmen.bewegung()) {
      s.setTransform(dichte, 0, 0, dichte, 0, 0);
      s.globalCompositeOperation = window.matchMedia("(prefers-color-scheme: light)").matches ? "source-over" : "lighter";
      for (const w of zustand.kappen ? teilwege : wege) {
        if (!sichtbar(w.k) || w.k.status === "geplant" || leise(w.k) || (zustand.kappen && gerissen(w))) continue;
        const anzahl = zustand.kappen ? 1 + Math.round(w.staerke * w.gesamt / breite * 6) : 1 + Math.round(w.staerke * 4);
        w.stuecke.forEach((st, si) => {
          const l = w.laengen[si];
          const gesamt = l[l.length - 1];
          if (gesamt < 20) return;
          for (let n = 0; n < anzahl; n++) {
            const weg = (zeit * (40 + 60 * w.staerke) + n * gesamt / anzahl + w.k.id.length * 37) % gesamt;
            let i = 1;
            while (i < l.length && l[i] < weg) i++;
            if (i >= st.length) continue;
            const f = (weg - l[i - 1]) / Math.max(0.001, l[i] - l[i - 1]);
            const x = st[i - 1][0] + (st[i][0] - st[i - 1][0]) * f;
            const y = st[i - 1][1] + (st[i][1] - st[i - 1][1]) * f;
            const verlauf = s.createRadialGradient(x, y, 0, x, y, 6);
            verlauf.addColorStop(0, "rgba(255,255,255,0.95)");
            verlauf.addColorStop(0.3, w.farbe);
            verlauf.addColorStop(1, "rgba(0,0,0,0)");
            s.fillStyle = verlauf;
            s.beginPath(); s.arc(x, y, 6, 0, 7); s.fill();
          }
        });
      }
      s.globalCompositeOperation = "source-over";
    }
    if (zustand.kappen) {
      s.setTransform(dichte, 0, 0, dichte, 0, 0);
      risseZeichnen(s, jetzt);
    }
    requestAnimationFrame(bild);
  }

  function naechstes(px, py) {
    let beste = null;
    let abstand = 10;
    for (const w of wege) {
      if (!sichtbar(w.k)) continue;
      for (const s of w.stuecke) for (let i = 1; i < s.length; i++) {
        const [ax, ay] = s[i - 1];
        const [bx, by] = s[i];
        const dx = bx - ax;
        const dy = by - ay;
        const l = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l));
        const d = Math.hypot(px - ax - t * dx, py - ay - t * dy);
        if (d < abstand) {
          abstand = d;
          beste = w.k;
        }
      }
    }
    return beste;
  }

  function zaehlen() {
    const liste = A.kabel.filter(k => sichtbar(k) && k.status !== "geplant" && (!zustand.gebiet || k.gebiet === zustand.gebiet));
    const km = liste.reduce((summe, k) => summe + (k.laengeKm || 0), 0);
    const tbit = liste.reduce((summe, k) => summe + (k.kapazitaetTbit || 0), 0);
    teile.zaehler.replaceChildren();
    for (const [wert, text] of [[liste.length, T("start.zKabel")], [H.zahlText(km), T("start.zKm")], [H.zahlText(Math.round(tbit)), T("start.zTbit")]]) {
      const d = el("div");
      d.append(el("b", "", String(wert)), document.createTextNode(text));
      teile.zaehler.append(d);
    }
    teile.jahrGross.textContent = String(zustand.jahr);
    teile.jahrText.textContent = String(zustand.jahr);
    teile.regler.value = String(zustand.jahr);
    teile.spielen.textContent = zustand.spielt ? "❚❚" : "▶";
    for (const knopf of teile.meere.children) knopf.setAttribute("aria-pressed", String(knopf.dataset.id === zustand.gebiet));
  }

  // ---------- Unter dem Bild: Auskunft und Engstellen ----------

  function untenBauen() {
    const reihe = el("section", "start-unten");
    auskunftPlatz = el("div");
    const eng = el("div");
    eng.append(el("p", "etikett", T("start.engstellen")));
    const raster = el("div", "engsteine");
    const farben = ["--rot", "--orange", "--gelb", "--gruen"];
    engstellen.forEach((e, nummer) => {
      const stein = el("a", "stein");
      stein.href = window.Rahmen.adresseVon("stoerfaelle.html#engstellen=" + e.id);
      stein.style.setProperty("--f", "var(" + farben[nummer % farben.length] + ")");
      stein.append(el("span", "", L(e.name)), el("small", "", L(e.angabe)));
      raster.append(stein);
    });
    eng.append(raster, el("p", "notiz", T("start.engstellenText")));
    reihe.append(auskunftPlatz, eng);
    return reihe;
  }

  function auskunftZeigen() {
    if (!zustand.auswahl) {
      const leer = el("div", "auskunft start-leer");
      leer.append(el("p", "etikett", T("start.waehleEtikett")), el("h3", "", T("start.waehleTitel")), el("p", "profil-text", T("start.waehleText")));
      auskunftPlatz.replaceChildren(leer);
      return;
    }
    auskunftPlatz.replaceChildren(A.auskunft(zustand.auswahl));
  }

  // ---------- Jüngste Störfälle ----------

  function stoerfaelleBauen() {
    const abschnitt = el("section", "abschnitt");
    abschnitt.id = "stoerfaelle";
    const kopf = el("div", "abschnitt-kopf");
    const alle = el("a", "knopf klein leise", T("band.alle") + " →");
    alle.href = "stoerfaelle.html";
    kopf.append(el("h2", "", T("band.titel")), alle);
    const raster = el("div", "raster drei");
    for (const fall of S.liste.slice(0, 3)) {
      const kachel = el("a", "tafel");
      kachel.href = window.Rahmen.adresseVon("stoerfaelle.html#faelle=" + fall.id);
      kachel.style.setProperty("--f", "var(" + S.farbname(fall.art) + ")");
      kachel.append(el("time", "pfad", H.datumText(fall.datum) + " · " + S.artText(fall.art)), el("h3", "", L(fall.titel)), el("p", "", S.ursacheText ? S.ursacheText(fall) : ""));
      raster.append(kachel);
    }
    abschnitt.append(kopf, raster);
    return abschnitt;
  }

  function kennzahlenBauen() {
    const kasten = el("section", "abschnitt");
    kasten.id = "zahlen";
    kasten.append(el("h2", "", T("start.kennzahlen")));
    const eintraege = kennzahlen.map(k => ({ wert: L(k.wert), name: L(k.name) + (k.hinweis ? " · " + L(k.hinweis) : "") + " · " + H.datumText(k.stand) }));
    if (root) eintraege.push({ wert: H.zahlText(root.instanzenGesamt), name: T("start.rootInstanzen") + " · " + H.datumText(root.stand) });
    const quellen = new Map(kennzahlen.map(k => [k.quelle.url, { name: k.quelle.name, url: k.quelle.url }]));
    if (root) for (const q of root.quellen.slice(0, 1)) quellen.set(q.url, q);
    const abschnitt = el("div", "start-quellen");
    abschnitt.append(el("p", "etikett", T("start.quellenKennzahlen")), H.quellenliste([...quellen.values()]));
    kasten.append(H.zahlen(eintraege), abschnitt);
    return kasten;
  }

  // ---------- Ablauf ----------

  function neu() {
    if (zustand.kappen) folgenZeigen();
    else kappFolgen = null;
    grundZeichnen();
    zaehlen();
    if (!zustand.kappen) auskunftZeigen();
  }

  function bauen() {
    kopfZahlen();
    trefferPlatz = el("div", "atlas-treffer");
    ziel.replaceChildren(bandBauen(), ...(zustand.kappen ? [lichtnetzBauen()] : [sucheBauen(), trefferPlatz, lichtnetzBauen(), untenBauen()]), stoerfaelleBauen(), kennzahlenBauen());
    anpassen();
    neu();
    suchen();
    requestAnimationFrame(bild);
  }

  // Ein geteilter Fall (#kappen=…) öffnet den Kappmodus mit seinen Schnitten.
  function adresseLesen() {
    const text = ausAdresse();
    if (text === null) return false;
    // Der Sprung aus der Leiste (#kappen ohne Schnitte) behält, was schon gekappt ist.
    Object.assign(zustand, { kappen: true, schnitte: text ? Kappen.lesen(text) : zustand.schnitte, jahr: JETZT, spielt: false, gebiet: null, auswahl: null });
    rissZeit = performance.now();
    return true;
  }

  document.addEventListener("sprachwechsel", bauen);
  window.addEventListener("hashchange", () => {
    if (adresseLesen()) {
      adresseSchreiben();
      bauen();
      document.getElementById("kappen").scrollIntoView({ block: "start" });
    } else if (zustand.kappen) {
      zustand.kappen = false;
      bauen();
      const sprung = document.getElementById(window.location.hash.slice(1));
      if (sprung) sprung.scrollIntoView({ block: "start" });
    }
  });
  document.addEventListener("bewegungswechsel", neu);
  window.addEventListener("resize", () => {
    anpassen();
    neu();
  });
  document.addEventListener("keydown", ereignis => {
    const feld = document.getElementById("suche");
    if (ereignis.key === "/" && feld && document.activeElement !== feld && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      ereignis.preventDefault();
      feld.focus();
    }
  });
  adresseLesen();
  bauen();
})();
