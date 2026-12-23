// Karte: zeichnet die flache, rechteckige Weltkarte (Projektion Miller) auf eine Leinwand,
// mit Landflächen, schematischen Kabelverläufen, Anlandeorten, Knoten und frei setzbaren Marken.
// Die Kabelverläufe folgen dem Netz aus daten/seewege.js; sie zeigen nicht die echte Lage der Kabel.
// Braucht js/rahmen.js, daten/land.js und daten/seewege.js.
window.Karte = (() => {
  "use strict";

  const { T, el } = window.Rahmen;
  const land = window.NETZ_LAND || { ringe: [], laender: {} };
  const see = window.NETZ_SEEWEGE || { punkte: {}, wege: [] };
  const BOGEN = Math.PI / 180;
  const ERDRADIUS = 6371;

  // ---------- Projektion Miller ----------
  // Eine flache, rechteckige Weltkarte, wie man sie aus Atlanten kennt. Gezeigt wird die Welt von 58° Süd bis
  // 80° Nord: Weiter im Süden und Norden liegen keine Anlandeorte. Die Größe der Länder ist zu den Polen hin
  // übertrieben; Entfernungen rechnet die Seite immer auf der Kugel.
  const SUED = -58;
  const NORD = 80;
  const miller = lat => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * BOGEN));
  const MITTE = (miller(NORD) + miller(SUED)) / 2;
  function projizieren(lon, lat) {
    return [lon * BOGEN, miller(Math.max(SUED - 4, Math.min(NORD + 4, lat))) - MITTE];
  }
  const WELTBREITE = 2 * Math.PI;
  const WELTHOEHE = miller(NORD) - miller(SUED);

  // ---------- Rechnen auf der Kugel ----------
  // Entfernung zweier Punkte [Breite, Länge] in Kilometern.
  function entfernung(a, b) {
    const dLat = (b[0] - a[0]) * BOGEN;
    const dLon = (b[1] - a[1]) * BOGEN;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * BOGEN) * Math.cos(b[0] * BOGEN) * Math.sin(dLon / 2) ** 2;
    return 2 * ERDRADIUS * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  // Punkte auf dem Großkreis zwischen zwei Punkten [Breite, Länge], einschließlich der Enden.
  function grosskreis(a, b) {
    const lat1 = a[0] * BOGEN;
    const lon1 = a[1] * BOGEN;
    const lat2 = b[0] * BOGEN;
    const lon2 = b[1] * BOGEN;
    const winkel = entfernung(a, b) / ERDRADIUS;
    if (winkel < 1e-6) return [a];
    const schritte = Math.max(1, Math.ceil(winkel / (2 * BOGEN)));
    const punkte = [];
    for (let i = 0; i <= schritte; i++) {
      const f = i / schritte;
      const p = Math.sin((1 - f) * winkel) / Math.sin(winkel);
      const q = Math.sin(f * winkel) / Math.sin(winkel);
      const x = p * Math.cos(lat1) * Math.cos(lon1) + q * Math.cos(lat2) * Math.cos(lon2);
      const y = p * Math.cos(lat1) * Math.sin(lon1) + q * Math.cos(lat2) * Math.sin(lon2);
      const z = p * Math.sin(lat1) + q * Math.sin(lat2);
      punkte.push([Math.atan2(z, Math.sqrt(x * x + y * y)) / BOGEN, Math.atan2(y, x) / BOGEN]);
    }
    return punkte;
  }

  // ---------- Seewege ----------
  const nachbarn = new Map(Object.keys(see.punkte).map(id => [id, []]));
  for (const [a, b] of see.wege) {
    const km = entfernung(see.punkte[a], see.punkte[b]);
    nachbarn.get(a).push({ id: b, km });
    nachbarn.get(b).push({ id: a, km });
  }

  // Kürzester Weg über das Netz der Seewege (Verfahren von Dijkstra). Liefert Kennungen und Länge.
  function seeweg(von, nach) {
    const strecke = new Map([[von, 0]]);
    const vorher = new Map();
    const offen = new Set([von]);
    while (offen.size) {
      let jetzt = null;
      for (const id of offen) if (jetzt === null || strecke.get(id) < strecke.get(jetzt)) jetzt = id;
      if (jetzt === nach) break;
      offen.delete(jetzt);
      for (const kante of nachbarn.get(jetzt)) {
        const neu = strecke.get(jetzt) + kante.km;
        if (!strecke.has(kante.id) || neu < strecke.get(kante.id)) {
          strecke.set(kante.id, neu);
          vorher.set(kante.id, jetzt);
          offen.add(kante.id);
        }
      }
    }
    if (!strecke.has(nach)) return null;
    const weg = [nach];
    while (weg[0] !== von) weg.unshift(vorher.get(weg[0]));
    return { weg, km: strecke.get(nach) };
  }

  // Bis zu drei nahe Punkte des Seewegenetzes zu einem Ort. Punkte, die viel weiter weg liegen als
  // der nächste, zählen nicht: Sie lägen oft auf der anderen Seite einer Landmasse.
  // Ein Ort kann mit dem Feld „see“ seinen Seepunkt fest vorgeben.
  function naheSeepunkte(ort) {
    if (ort.see && see.punkte[ort.see]) return [{ id: ort.see, km: entfernung([ort.lat, ort.lon], see.punkte[ort.see]) }];
    const alle = Object.entries(see.punkte)
      .map(([id, punkt]) => ({ id, km: entfernung([ort.lat, ort.lon], punkt) }))
      .sort((a, b) => a.km - b.km);
    const grenze = Math.max(600, alle[0].km * 1.6);
    return alle.filter(punkt => punkt.km <= grenze).slice(0, 3);
  }

  // Schematischer Weg zwischen zwei Anlandeorten: direkt, wenn sie nah beieinander liegen,
  // sonst über die Seewege; gewählt wird die kürzeste Verbindung über je einen nahen Seepunkt.
  function abschnitt(a, b) {
    const start = [a.lat, a.lon];
    const ende = [b.lat, b.lon];
    const direkt = entfernung(start, ende);
    let beste = null;
    for (const p of naheSeepunkte(a)) {
      for (const q of naheSeepunkte(b)) {
        const mitte = p.id === q.id ? { weg: [p.id], km: 0 } : seeweg(p.id, q.id);
        if (!mitte) continue;
        const km = p.km + mitte.km + q.km;
        if (!beste || km < beste.km) beste = { km, weg: mitte.weg };
      }
    }
    if (!beste || direkt < 700) return grosskreis(start, ende);
    const stationen = [start, ...beste.weg.map(id => see.punkte[id]), ende];
    const punkte = [];
    for (let i = 1; i < stationen.length; i++) {
      const teil = grosskreis(stationen[i - 1], stationen[i]);
      punkte.push(...(i === 1 ? teil : teil.slice(1)));
    }
    return punkte;
  }

  // Die Abschnitte eines Kabels: je zwei aufeinanderfolgende Anlandeorte ein schematischer Verlauf.
  const teilSpeicher = new Map();
  function kabelteile(kabel) {
    if (!teilSpeicher.has(kabel.id)) teilSpeicher.set(kabel.id, kabel.orte.slice(1).map((ort, i) => abschnitt(kabel.orte[i], ort)));
    return teilSpeicher.get(kabel.id);
  }

  const wegSpeicher = new Map();
  // Der ganze schematische Verlauf eines Kabels als Liste aus [Breite, Länge].
  function kabelweg(kabel) {
    if (wegSpeicher.has(kabel.id)) return wegSpeicher.get(kabel.id);
    const punkte = [];
    kabelteile(kabel).forEach((teil, i) => punkte.push(...(i ? teil.slice(1) : teil)));
    wegSpeicher.set(kabel.id, punkte);
    return punkte;
  }

  // Alle Anlandeorte einer Kabelliste, jeder Ort einmal, mit den Kabeln, die dort ankommen.
  function orteAus(kabelListe) {
    const orte = new Map();
    for (const kabel of kabelListe) {
      for (const ort of kabel.orte) {
        const id = (ort.name + "-" + ort.land).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        if (!orte.has(id)) orte.set(id, { id, name: ort.name, land: ort.land, lat: ort.lat, lon: ort.lon, kabel: [] });
        if (!orte.get(id).kabel.includes(kabel.id)) orte.get(id).kabel.push(kabel.id);
      }
    }
    return [...orte.values()];
  }

  // ---------- Zeichnen ----------
  function farbe(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  // Baut eine Karte in den Knoten „ziel“. einstellungen:
  //   kabel, knoten, marken: Listen der Einträge; orteZeigen: Anlandeorte einzeichnen;
  //   auswahl: { art, id } oder null; beiWahl(art, id): Rückruf bei Klick; hoch: Verhältnis Höhe zu Breite;
  //   legende: eigene Zeichenerklärung als Liste aus { form, farbe, text } für die Marken;
  //   wege: true zeichnet die tatsächliche Lage der Kabel in Europa (daten/kabelwege.js) unter die schematischen Verläufe.
  // Eine Marke ist { id, lat, lon, farbe, name, form: "kreis" | "raute" | "ring", groesse }.
  function bauen(ziel, einstellungen) {
    const stand = Object.assign({ kabel: [], knoten: [], marken: [], orteZeigen: true, auswahl: null, beiWahl: null, hoch: WELTHOEHE / WELTBREITE, legende: [], wege: false }, einstellungen);
    const huelle = el("div", "karte");
    const leinwand = el("canvas");
    leinwand.tabIndex = 0;
    leinwand.setAttribute("role", "img");
    leinwand.setAttribute("aria-label", T("karte.beschreibung"));
    const stift = leinwand.getContext("2d");
    const tipp = el("div", "karte-tipp");
    tipp.hidden = true;
    const knoepfe = el("div", "karte-knoepfe");
    const sicht = { zoom: 1, mx: 0, my: 0 };
    let breite = 0;
    let hoehe = 0;
    let orte = [];
    let treffer = [];

    // Rand rund um die Weltform, damit Marken am Kartenrand nicht abgeschnitten werden.
    const RAND = 10;
    const masse = () => ((breite - 2 * RAND) / WELTBREITE) * sicht.zoom;
    const zuBild = (lon, lat) => {
      const [x, y] = projizieren(lon, lat);
      return [(x - sicht.mx) * masse() + breite / 2, (sicht.my - y) * masse() + hoehe / 2];
    };

    function sichtBegrenzen() {
      sicht.zoom = Math.max(1, Math.min(14, sicht.zoom));
      const halbX = Math.max(0, WELTBREITE / 2 - breite / masse() / 2);
      const halbY = Math.max(0, WELTHOEHE / 2 - hoehe / masse() / 2);
      sicht.mx = Math.max(-halbX, Math.min(halbX, sicht.mx));
      sicht.my = Math.max(-halbY, Math.min(halbY, sicht.my));
    }

    // Zieht eine Linie durch Punkte [Breite, Länge]; an der Datumsgrenze wird sie getrennt.
    function linie(punkte) {
      stift.beginPath();
      let vorherLon = null;
      for (const [lat, lon] of punkte) {
        const [x, y] = zuBild(lon, lat);
        if (vorherLon === null || Math.abs(lon - vorherLon) > 180) stift.moveTo(x, y);
        else stift.lineTo(x, y);
        vorherLon = lon;
      }
      stift.stroke();
    }

    // Farben der Meeresgebiete: dieselben acht geprüften Farben wie im Lichtnetz der Startseite.
    const GEBIETSFARBE = { atlantik: "--blau", pazifik: "--violett", mittelmeer: "--orange", "europa-asien": "--gelb", afrika: "--tuerkis", indik: "--pink", asien: "--rot", "nord-ostsee": "--gruen", arktis: "--tinte" };

    function zeichnen() {
      if (!breite) return;
      const f = { see: farbe("--grund"), aussen: farbe("--meer-2"), meer1: farbe("--meer-1"), meer2: farbe("--meer-2"), land: farbe("--land"), linie: farbe("--rand"), raster: farbe("--flaeche-2"), text: farbe("--tinte"), matt: farbe("--tinte-2"), akzent: farbe("--f"), bernstein: farbe("--gelb") };
      const hell = window.matchMedia("(prefers-color-scheme: light)").matches;
      stift.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
      stift.fillStyle = f.aussen;
      stift.fillRect(0, 0, breite, hoehe);
      stift.lineJoin = "round";
      stift.lineCap = "round";

      // Meer: das ganze Rechteck der Welt, zur Mitte heller.
      const [lx, oy] = zuBild(-180, NORD);
      const [rx, uy] = zuBild(180, SUED);
      const umriss = () => {
        stift.beginPath();
        stift.rect(lx, oy, rx - lx, uy - oy);
      };
      const [mx, my] = zuBild(0, 15);
      const meer = stift.createRadialGradient(mx, my, 0, mx, my, (rx - lx) * 0.65);
      meer.addColorStop(0, f.meer1);
      meer.addColorStop(1, f.meer2);
      umriss();
      stift.fillStyle = meer;
      stift.fill();
      stift.save();
      umriss();
      stift.clip();

      // Meerestiefen (Natural Earth): Flächen tiefer als 200, 2000 und 4000 m, je Stufe etwas dunkler.
      const tiefen = window.NETZ_TIEFEN;
      if (tiefen) {
        stift.fillStyle = hell ? "rgba(10,50,90,0.08)" : "rgba(0,0,0,0.26)";
        for (const stufe of ["200", "2000", "4000"]) for (const ring of tiefen[stufe] || []) {
          stift.beginPath();
          for (let i = 0; i < ring.length; i += 2) {
            const [x, y] = zuBild(ring[i] / 10, ring[i + 1] / 10);
            if (i) stift.lineTo(x, y);
            else stift.moveTo(x, y);
          }
          stift.closePath();
          stift.fill();
        }
      }

      // Gradnetz alle 30 Grad, nur innerhalb der Weltform und sehr leise.
      stift.strokeStyle = f.raster;
      stift.globalAlpha = 0.5;
      stift.lineWidth = 1;
      for (let lon = -150; lon <= 150; lon += 30) linie([[SUED, lon], [NORD, lon]]);
      for (let lat = -30; lat <= 60; lat += 30) linie([[lat, -180], [lat, 0], [lat, 180]]);
      stift.globalAlpha = 1;

      // Landflächen mit heller Küstenlinie.
      stift.fillStyle = f.land;
      stift.strokeStyle = hell ? "rgba(20,40,60,0.25)" : "rgba(160,210,235,0.2)";
      stift.lineWidth = 0.7;
      for (const ring of land.ringe) {
        stift.beginPath();
        for (let i = 0; i < ring.length; i += 2) {
          const [x, y] = zuBild(ring[i] / 10, ring[i + 1] / 10);
          if (i) stift.lineTo(x, y);
          else stift.moveTo(x, y);
        }
        stift.closePath();
        stift.fill();
        stift.stroke();
      }
      stift.restore();

      // Tatsächliche Lage in europäischen Gewässern (EMODnet), dünn und hell unter den schematischen Verläufen.
      const echte = window.NETZ_KABELWEGE;
      if (stand.wege && echte) {
        stift.strokeStyle = hell ? "rgba(20,40,60,0.55)" : "rgba(235,245,255,0.6)";
        stift.lineWidth = 1;
        for (const l of echte.linien) {
          stift.beginPath();
          for (let i = 1; i < l.length; i += 2) {
            const [x, y] = zuBild(l[i] / 100, l[i + 1] / 100);
            if (i > 1) stift.lineTo(x, y);
            else stift.moveTo(x, y);
          }
          stift.stroke();
        }
      }

      treffer = [];
      const gewaehlt = stand.auswahl;
      const istGewaehlt = (art, id) => gewaehlt && gewaehlt.art === art && gewaehlt.id === id;

      // Kabel in der Farbe ihres Meeres; im dunklen Thema leuchten sie und werden, wo viele liegen, heller.
      // Ist ein Kabel gewählt, treten die übrigen zurück.
      const strich = { betrieb: [], geplant: [6, 5], stillgelegt: [1.5, 4] };
      const kabelFarbe = kabel => kabel.status === "stillgelegt" ? f.matt : farbe(GEBIETSFARBE[kabel.gebiet] || "--tinte");
      const andereLeise = gewaehlt && gewaehlt.art === "kabel";
      stift.globalCompositeOperation = hell ? "source-over" : "lighter";
      for (const kabel of stand.kabel) {
        if (istGewaehlt("kabel", kabel.id)) continue;
        stift.strokeStyle = kabelFarbe(kabel);
        stift.setLineDash(strich[kabel.status] || []);
        for (const [breiteLinie, alpha] of hell ? [[1.6, 0.85]] : [[5, 0.07], [1.4, 0.8]]) {
          stift.lineWidth = breiteLinie;
          stift.globalAlpha = alpha * (andereLeise ? 0.25 : 1);
          linie(kabelweg(kabel));
        }
      }
      stift.globalCompositeOperation = "source-over";
      stift.globalAlpha = 1;
      for (const kabel of stand.kabel) {
        treffer.push({ art: "kabel", id: kabel.id, name: kabel.name, weg: kabelweg(kabel).map(([lat, lon]) => zuBild(lon, lat).concat(lon)) });
        if (!istGewaehlt("kabel", kabel.id)) continue;
        stift.setLineDash(strich[kabel.status] || []);
        stift.strokeStyle = kabelFarbe(kabel);
        stift.globalAlpha = 0.25;
        stift.lineWidth = 9;
        linie(kabelweg(kabel));
        stift.globalAlpha = 1;
        stift.lineWidth = 3;
        linie(kabelweg(kabel));
      }
      stift.setLineDash([]);

      // Anlandeorte: kleine Punkte; die Orte des gewählten Kabels größer und beschriftet.
      const gewaehltesKabel = gewaehlt && gewaehlt.art === "kabel" ? stand.kabel.find(k => k.id === gewaehlt.id) : null;
      const beschriften = [];
      if (stand.orteZeigen) {
        for (const ort of orte) {
          const [x, y] = zuBild(ort.lon, ort.lat);
          const betont = istGewaehlt("ort", ort.id) || (gewaehltesKabel && ort.kabel.includes(gewaehltesKabel.id));
          if (!betont && sicht.zoom < 1.8 && orte.length > 60) continue;
          stift.fillStyle = f.text;
          stift.globalAlpha = betont ? 1 : 0.75;
          stift.beginPath();
          stift.arc(x, y, betont ? 4 : 1.8, 0, 7);
          stift.fill();
          stift.globalAlpha = 1;
          treffer.push({ art: "ort", id: ort.id, name: ort.name, x, y, r: 7 });
          if (betont) beschriften.push({ x, y, text: ort.name });
        }
      }

      // Knoten: Ringe mit hellem Kern, die Größe folgt dem Spitzenverkehr.
      for (const knoten of stand.knoten) {
        const [x, y] = zuBild(knoten.lon, knoten.lat);
        const betont = istGewaehlt("knoten", knoten.id);
        const g = (betont ? 3 : 0) + 4 + Math.min(5, Math.sqrt((knoten.spitzeGbit || 300) / 1000) * 1.1);
        stift.fillStyle = f.bernstein;
        stift.globalAlpha = 0.18;
        stift.beginPath();
        stift.arc(x, y, g + 3, 0, 7);
        stift.fill();
        stift.globalAlpha = 1;
        stift.strokeStyle = betont ? f.text : f.bernstein;
        stift.lineWidth = betont ? 2.5 : 1.6;
        stift.beginPath();
        stift.arc(x, y, g, 0, 7);
        stift.stroke();
        stift.fillStyle = f.bernstein;
        stift.beginPath();
        stift.arc(x, y, 2, 0, 7);
        stift.fill();
        treffer.push({ art: "knoten", id: knoten.id, name: knoten.name, x, y, r: 8 });
        if (betont) beschriften.push({ x, y, text: knoten.name });
      }

      // Marken: frei gesetzte Zeichen, etwa Störfälle oder Live-Ereignisse.
      for (const marke of stand.marken) {
        const [x, y] = zuBild(marke.lon, marke.lat);
        const g = (marke.groesse || 4.5) + 2;
        const betont = istGewaehlt("marke", marke.id);
        stift.fillStyle = marke.farbe || f.bernstein;
        stift.strokeStyle = marke.farbe || f.bernstein;
        stift.lineWidth = 2.4;
        stift.beginPath();
        if (marke.form === "raute") {
          stift.moveTo(x, y - g - 1);
          stift.lineTo(x + g + 1, y);
          stift.lineTo(x, y + g + 1);
          stift.lineTo(x - g - 1, y);
          stift.closePath();
          stift.fill();
        } else if (marke.form === "ring") {
          stift.arc(x, y, g, 0, 7);
          stift.stroke();
        } else {
          stift.arc(x, y, g, 0, 7);
          stift.fill();
        }
        if (betont) {
          stift.strokeStyle = f.text;
          stift.lineWidth = 2.5;
          stift.beginPath();
          stift.arc(x, y, g + 6, 0, 7);
          stift.stroke();
          beschriften.push({ x, y, text: marke.name });
        }
        treffer.push({ art: "marke", id: marke.id, name: marke.name, x, y, r: g + 5 });
      }

      // Beschriftungen mit dunklem Grund, damit sie auf Linien lesbar bleiben. Liegen Orte dicht beieinander,
      // rückt ein Schild nach oben oder unten aus und bekommt eine kurze Linie zu seinem Punkt.
      stift.font = "600 13px " + farbe("--schrift");
      stift.textBaseline = "middle";
      const belegt = [];
      const frei = (k) => k.l >= RAND && k.r <= breite - RAND && k.o >= 0 && k.u <= hoehe
        && belegt.every(a => k.r < a.l || k.l > a.r || k.u < a.o || k.o > a.u);
      for (const b of beschriften) {
        const w = stift.measureText(b.text).width;
        const rechtsZuerst = b.x + 14 + w <= breite - RAND;
        const seiten = rechtsZuerst ? [1, -1] : [-1, 1];
        let platz = null;
        for (const dy of [0, -28, 28, -56, 56]) {
          for (const seite of seiten) {
            const links = seite > 0 ? b.x + 14 : b.x - 14 - w;
            const k = { l: links - 7, r: links + w + 7, o: b.y + dy - 12, u: b.y + dy + 12, links, y: b.y + dy };
            if (frei(k)) { platz = k; break; }
          }
          if (platz) break;
        }
        if (!platz) {
          const links = rechtsZuerst ? b.x + 14 : b.x - 14 - w;
          platz = { l: links - 7, r: links + w + 7, o: b.y - 12, u: b.y + 12, links, y: b.y };
        }
        belegt.push(platz);
        if (platz.y !== b.y) {
          stift.strokeStyle = f.text;
          stift.globalAlpha = 0.6;
          stift.lineWidth = 1;
          stift.beginPath();
          stift.moveTo(b.x, b.y);
          stift.lineTo(platz.links > b.x ? platz.l : platz.r, platz.y);
          stift.stroke();
        }
        stift.fillStyle = f.aussen;
        stift.globalAlpha = 0.9;
        stift.beginPath();
        stift.roundRect(platz.l, platz.o, w + 14, 24, 8);
        stift.fill();
        stift.globalAlpha = 1;
        stift.fillStyle = f.text;
        stift.fillText(b.text, platz.links, platz.y);
      }
    }

    // Sucht, was unter einem Punkt des Bildes liegt: zuerst Marken, Knoten und Orte, dann Kabel.
    function finden(px, py) {
      let bester = null;
      for (const t of treffer) {
        if (t.art === "kabel") continue;
        const d = Math.hypot(t.x - px, t.y - py);
        if (d <= t.r && (!bester || d < bester.d)) bester = { d, t };
      }
      if (bester) return bester.t;
      for (const t of treffer) {
        if (t.art !== "kabel") continue;
        for (let i = 1; i < t.weg.length; i++) {
          const [x1, y1, lon1] = t.weg[i - 1];
          const [x2, y2, lon2] = t.weg[i];
          if (Math.abs(lon2 - lon1) > 180) continue;
          const dx = x2 - x1;
          const dy = y2 - y1;
          const laenge = dx * dx + dy * dy || 1;
          const s = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / laenge));
          const d = Math.hypot(x1 + s * dx - px, y1 + s * dy - py);
          if (d <= 5 && (!bester || d < bester.d)) bester = { d, t };
        }
      }
      return bester ? bester.t : null;
    }

    function groesseSetzen() {
      if (!leinwand.isConnected) {
        beobachter.disconnect();
        return;
      }
      breite = Math.max(200, Math.round(huelle.clientWidth));
      hoehe = Math.max(240, Math.round((breite - 2 * RAND) * stand.hoch + 2 * RAND));
      const dichte = window.devicePixelRatio || 1;
      leinwand.width = breite * dichte;
      leinwand.height = hoehe * dichte;
      leinwand.style.height = hoehe + "px";
      sichtBegrenzen();
      zeichnen();
    }

    function vergroessern(faktor, px, py) {
      const vorher = masse();
      const wx = sicht.mx + ((px === undefined ? breite / 2 : px) - breite / 2) / vorher;
      const wy = sicht.my - ((py === undefined ? hoehe / 2 : py) - hoehe / 2) / vorher;
      sicht.zoom *= faktor;
      sichtBegrenzen();
      sicht.mx = wx - ((px === undefined ? breite / 2 : px) - breite / 2) / masse();
      sicht.my = wy + ((py === undefined ? hoehe / 2 : py) - hoehe / 2) / masse();
      sichtBegrenzen();
      zeichnen();
    }

    for (const [text, name, tun] of [["+", "karte.vergroessern", () => vergroessern(1.6)], ["−", "karte.verkleinern", () => vergroessern(1 / 1.6)], ["◻", "karte.ganz", () => { sicht.zoom = 1; sicht.mx = 0; sicht.my = 0; zeichnen(); }]]) {
      const knopf = el("button", "", text);
      knopf.type = "button";
      knopf.title = T(name);
      knopf.setAttribute("aria-label", T(name));
      knopf.addEventListener("click", tun);
      knoepfe.append(knopf);
    }

    // Ziehen verschiebt die Karte; ein Klick ohne Ziehen wählt aus.
    let zug = null;
    leinwand.addEventListener("pointerdown", e => {
      zug = { x: e.clientX, y: e.clientY, mx: sicht.mx, my: sicht.my, bewegt: false };
      leinwand.setPointerCapture(e.pointerId);
    });
    leinwand.addEventListener("pointermove", e => {
      const rand = leinwand.getBoundingClientRect();
      if (zug) {
        const dx = e.clientX - zug.x;
        const dy = e.clientY - zug.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) zug.bewegt = true;
        if (zug.bewegt && sicht.zoom > 1) {
          sicht.mx = zug.mx - dx / masse();
          sicht.my = zug.my + dy / masse();
          sichtBegrenzen();
          zeichnen();
        }
        return;
      }
      const t = finden(e.clientX - rand.left, e.clientY - rand.top);
      leinwand.style.cursor = t && stand.beiWahl ? "pointer" : sicht.zoom > 1 ? "grab" : "default";
      if (!t) {
        tipp.hidden = true;
        return;
      }
      const art = el("span", "", (t.art === "ort" ? T("karte.ort") : t.art === "knoten" ? T("karte.knoten") : T("karte.kabel")) + " · ");
      const name = el("b", "", t.name);
      name.lang = "en";
      tipp.replaceChildren(...(t.art === "marke" ? [name] : [art, name]));
      tipp.hidden = false;
      tipp.style.left = Math.min(e.clientX - rand.left + 12, breite - 190) + "px";
      tipp.style.top = e.clientY - rand.top + 14 + "px";
    });
    leinwand.addEventListener("pointerup", e => {
      const rand = leinwand.getBoundingClientRect();
      const warZug = zug && zug.bewegt;
      zug = null;
      if (warZug || !stand.beiWahl) return;
      const t = finden(e.clientX - rand.left, e.clientY - rand.top);
      if (t) stand.beiWahl(t.art, t.id);
    });
    leinwand.addEventListener("pointerleave", () => {
      tipp.hidden = true;
    });
    leinwand.addEventListener("dblclick", e => {
      const rand = leinwand.getBoundingClientRect();
      vergroessern(1.8, e.clientX - rand.left, e.clientY - rand.top);
    });
    leinwand.addEventListener("keydown", e => {
      const schritt = 60 / masse();
      const tasten = { ArrowLeft: [-schritt, 0], ArrowRight: [schritt, 0], ArrowUp: [0, schritt], ArrowDown: [0, -schritt] };
      if (tasten[e.key]) {
        sicht.mx += tasten[e.key][0];
        sicht.my += tasten[e.key][1];
        sichtBegrenzen();
        zeichnen();
        e.preventDefault();
      } else if (e.key === "+" || e.key === "=") {
        vergroessern(1.6);
      } else if (e.key === "-") {
        vergroessern(1 / 1.6);
      }
    });

    const zeichenerklaerung = el("div", "karte-legende");
    const erklaeren = (klasse, text, farbwert) => {
      const eintrag = el("span", klasse);
      const zeichen = el("i");
      if (farbwert) zeichen.style.setProperty("--f", farbwert);
      eintrag.append(zeichen, document.createTextNode(text));
      zeichenerklaerung.append(eintrag);
    };
    if (stand.kabel.length) {
      erklaeren("betrieb", T("karte.betrieb"));
      if (stand.kabel.some(k => k.status === "geplant")) erklaeren("geplant", T("karte.geplant"));
      if (stand.kabel.some(k => k.status === "stillgelegt")) erklaeren("stillgelegt", T("karte.stillgelegt"));
      if (stand.orteZeigen) erklaeren("ort", T("karte.ort"));
    }
    if (stand.knoten.length) erklaeren("knoten", T("karte.knoten"));
    for (const eintrag of stand.legende) erklaeren("marke " + eintrag.form, eintrag.text, eintrag.farbe);
    if (stand.kabel.length) zeichenerklaerung.append(el("em", "", T("allg.schematisch")));
    const bedienung = el("p", "karte-bedienung", T("karte.bedienung"));
    const flaeche = el("div", "karte-flaeche");
    flaeche.append(leinwand, tipp, knoepfe);
    huelle.append(flaeche, zeichenerklaerung, bedienung);
    ziel.append(huelle);

    orte = orteAus(stand.kabel);
    const beobachter = new ResizeObserver(groesseSetzen);
    beobachter.observe(huelle);
    groesseSetzen();

    return {
      // Ändert Einstellungen und zeichnet neu.
      setzen(neu) {
        Object.assign(stand, neu);
        if (neu.kabel) orte = orteAus(stand.kabel);
        zeichnen();
      },
      // Rückt einen Punkt in die Mitte der Karte.
      zielen(lon, lat, zoom) {
        const [x, y] = projizieren(lon, lat);
        sicht.zoom = zoom || sicht.zoom;
        sicht.mx = x;
        sicht.my = y;
        sichtBegrenzen();
        zeichnen();
      },
      // Zeigt den Ausschnitt, der eine Liste von Punkten [Breite, Länge] umfasst.
      einpassen(punkte) {
        if (!punkte.length || !breite) return;
        const bild = punkte.map(([lat, lon]) => projizieren(lon, lat));
        const xs = bild.map(p => p[0]);
        const ys = bild.map(p => p[1]);
        const spanneX = Math.max(...xs) - Math.min(...xs);
        const spanneY = Math.max(...ys) - Math.min(...ys);
        // Verläuft etwas über die Datumsgrenze, bleibt die ganze Welt im Bild.
        if (spanneX > WELTBREITE * 0.6) {
          sicht.zoom = 1;
          sicht.mx = 0;
          sicht.my = 0;
        } else {
          sicht.zoom = Math.min(8, 0.8 / Math.max(spanneX / WELTBREITE, spanneY / (WELTBREITE * hoehe / breite), 0.06));
          sicht.mx = (Math.max(...xs) + Math.min(...xs)) / 2;
          sicht.my = (Math.max(...ys) + Math.min(...ys)) / 2;
        }
        sichtBegrenzen();
        zeichnen();
      }
    };
  }

  return { bauen, kabelweg, kabelteile, orteAus, entfernung, projizieren };
})();
