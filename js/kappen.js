// „Kapp das Kabel“: rechnet aus, was geschieht, wenn Kabel dieser Auswahl reißen, und baut die Auskunft dazu.
// Modell: Jedes Kabel in Betrieb ist eine Kette aus Abschnitten zwischen zwei Anlandeorten in der Reihenfolge der Daten.
// Ein Riss trennt nur seinen Abschnitt. Umwege laufen über die übrigen Abschnitte und innerhalb eines Landes über Land;
// Leitungen über Landesgrenzen, Satelliten und Kabel außerhalb der Auswahl zählen nicht. Die Seite sagt das dazu.
// Schnitte stehen als Kennungen in einer Liste: „marea.0.42“ (Kabel, Abschnitt, Stelle in Prozent) oder „suez“ (Engstelle).
// Braucht js/rahmen.js, js/hilfen.js, js/karte.js, daten/kabel.js, daten/land.js und daten/engstellen.js.
window.Kappen = (() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const K = window.Karte;
  const kabel = (window.NETZ_KABEL || []).filter(k => k.status === "betrieb" && k.orte.length > 1);
  const nachKennung = new Map(kabel.map(k => [k.id, k]));
  const FASER_KM_S = 204000;

  // Wo an den Engstellen geschnitten wird: eine Linie quer zum Seeweg [Breite, Länge] oder ein Umkreis.
  const SCHNITTE = {
    "bab-al-mandab": { linie: [[12.9, 41.5], [12.9, 45]] },
    suez: { linie: [[30.5, 26], [30.5, 35]] },
    luzon: { linie: [[22.3, 120.8], [18.3, 120.9]] },
    singapur: { mitte: [1.25, 103.8], km: 60 }
  };
  const engstellen = (window.NETZ_ENGSTELLEN || []).filter(e => SCHNITTE[e.id]);

  // Bekannte Strecken, deren Umweg gezeigt wird, sobald er sich durch die Schnitte ändert.
  const STRECKEN = [["Marseille", "FR", "Mumbai", "IN"], ["Marseille", "FR", "Tuas", "SG"], ["Shirley", "US", "Bude", "GB"], ["Chikura", "JP", "Hermosa Beach", "US"], ["Sesimbra", "PT", "Lagos", "NG"], ["Sydney", "AU", "Hermosa Beach", "US"], ["Mombasa", "KE", "Marseille", "FR"]];

  // ---------- Netz: Orte und Kanten ----------

  const orte = new Map();
  const schluessel = o => o.name + "|" + o.land;
  const kanten = [];
  const laenge = punkte => {
    let km = 0;
    for (let i = 1; i < punkte.length; i++) km += K.entfernung(punkte[i - 1], punkte[i]);
    return km;
  };
  for (const k of kabel) {
    for (const o of k.orte) if (!orte.has(schluessel(o))) orte.set(schluessel(o), { id: schluessel(o), name: o.name, land: o.land, lat: o.lat, lon: o.lon, kanten: [] });
    K.kabelteile(k).forEach((punkte, i) => kanten.push({ id: k.id + "." + i, k, i, von: schluessel(k.orte[i]), nach: schluessel(k.orte[i + 1]), punkte, km: laenge(punkte) }));
  }

  // Landmasse eines Orts: der nächste Umriss der Karte, wenn er höchstens 120 km entfernt ist.
  const ringe = (window.NETZ_LAND || { ringe: [] }).ringe;
  function landmasse(o) {
    let beste = -1;
    let abstand = 120;
    ringe.forEach((ring, nummer) => {
      for (let i = 0; i < ring.length; i += 2) {
        if (Math.abs(ring[i + 1] / 10 - o.lat) > 6) continue;
        const km = K.entfernung([o.lat, o.lon], [ring[i + 1] / 10, ring[i] / 10]);
        if (km < abstand) {
          abstand = km;
          beste = nummer;
        }
      }
    });
    return beste;
  }
  // Zwei Umrisse desselben Landes gelten als verbunden, wenn höchstens 60 km dazwischen liegen (Bosporus, Messina).
  const nah = (a, b) => {
    for (let i = 0; i < ringe[a].length; i += 2) for (let j = 0; j < ringe[b].length; j += 2) if (K.entfernung([ringe[a][i + 1] / 10, ringe[a][i] / 10], [ringe[b][j + 1] / 10, ringe[b][j] / 10]) <= 60) return true;
    return false;
  };
  const jeLand = new Map();
  for (const o of orte.values()) {
    o.masse = landmasse(o);
    if (!jeLand.has(o.land)) jeLand.set(o.land, []);
    jeLand.get(o.land).push(o);
  }
  for (const liste of jeLand.values()) {
    for (let a = 0; a < liste.length; a++) for (let b = a + 1; b < liste.length; b++) {
      const [p, q] = [liste[a], liste[b]];
      const km = K.entfernung([p.lat, p.lon], [q.lat, q.lon]);
      if (km > 50 && (p.masse < 0 || q.masse < 0 || (p.masse !== q.masse && !nah(p.masse, q.masse)))) continue;
      kanten.push({ id: "land:" + p.id + ":" + q.id, k: null, von: p.id, nach: q.id, punkte: [[p.lat, p.lon], [q.lat, q.lon]], km });
    }
  }
  for (const kante of kanten) {
    orte.get(kante.von).kanten.push([kante.nach, kante]);
    orte.get(kante.nach).kanten.push([kante.von, kante]);
  }

  // ---------- Schnitte ----------

  // Punkt, an dem der Weg einer Kante eine Linie quert oder in einen Umkreis gerät; null, wenn er es nicht tut.
  function kreuzung(punkte, schnitt) {
    if (schnitt.mitte) {
      let bester = null;
      let abstand = schnitt.km;
      for (const p of punkte) {
        const km = K.entfernung(p, schnitt.mitte);
        if (km <= abstand) {
          abstand = km;
          bester = p;
        }
      }
      return bester;
    }
    const [[c1, c2], [d1, d2]] = schnitt.linie;
    for (let i = 1; i < punkte.length; i++) {
      const [a1, a2] = punkte[i - 1];
      const [b1, b2] = punkte[i];
      if (Math.abs(a2 - b2) > 180) continue;
      const nenner = (b1 - a1) * (d2 - c2) - (b2 - a2) * (d1 - c1);
      if (!nenner) continue;
      const t = ((c1 - a1) * (d2 - c2) - (c2 - a2) * (d1 - c1)) / nenner;
      const u = ((c1 - a1) * (b2 - a2) - (c2 - a2) * (b1 - a1)) / nenner;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return [a1 + t * (b1 - a1), a2 + t * (b2 - a2)];
    }
    return null;
  }

  // Liest eine Liste von Schnitten aus der Adresse; Unbekanntes fällt weg.
  function lesen(text) {
    const gesehen = new Set();
    return String(text || "").split(",").filter(eintrag => {
      const [id, teil, stelle] = eintrag.split(".");
      const gueltig = SCHNITTE[eintrag] || (nachKennung.has(id) && /^\d+$/.test(teil) && Number(teil) < nachKennung.get(id).orte.length - 1 && /^\d{1,2}$/.test(stelle));
      const doppelt = gesehen.has(SCHNITTE[eintrag] ? eintrag : id + "." + teil);
      gesehen.add(SCHNITTE[eintrag] ? eintrag : id + "." + teil);
      return gueltig && !doppelt;
    });
  }

  // Alle getrennten Kanten: Kennung der Kante → { kante, punkt } bei Engstellen oder { kante, stelle } bei einzelnen Rissen.
  function getrennt(schnitte) {
    const ergebnis = new Map();
    for (const eintrag of schnitte) {
      if (SCHNITTE[eintrag]) {
        for (const kante of kanten) {
          // Im Umkreis einer Stadt reißen nur Kabel, das Land selbst bleibt verbunden.
          if (!kante.k && SCHNITTE[eintrag].mitte) continue;
          const punkt = kreuzung(kante.punkte, SCHNITTE[eintrag]);
          if (punkt && !ergebnis.has(kante.id)) ergebnis.set(kante.id, { kante, punkt });
        }
      } else {
        const [id, teil, stelle] = eintrag.split(".");
        const kante = kanten.find(x => x.id === id + "." + teil);
        if (kante && !ergebnis.has(kante.id)) ergebnis.set(kante.id, { kante, stelle: Number(stelle) / 100 });
      }
    }
    return ergebnis;
  }

  // Größte zusammenhängende Gruppe von Orten ohne die getrennten Kanten.
  function hauptnetz(weg) {
    const offen = new Set(orte.keys());
    let groesste = new Set();
    while (offen.size) {
      const gruppe = new Set();
      const stapel = [offen.values().next().value];
      while (stapel.length) {
        const id = stapel.pop();
        if (gruppe.has(id)) continue;
        gruppe.add(id);
        offen.delete(id);
        for (const [nach, kante] of orte.get(id).kanten) if (!weg.has(kante.id)) stapel.push(nach);
      }
      if (gruppe.size > groesste.size) groesste = gruppe;
    }
    return groesste;
  }

  // Kürzester Weg zwischen zwei Orten (Verfahren von Dijkstra): Länge und durchquerte Länder.
  function strecke(von, nach, weg) {
    const km = new Map([[von, 0]]);
    const vorher = new Map();
    const offen = new Set([von]);
    while (offen.size) {
      let jetzt = null;
      for (const id of offen) if (jetzt === null || km.get(id) < km.get(jetzt)) jetzt = id;
      if (jetzt === nach) break;
      offen.delete(jetzt);
      for (const [ziel, kante] of orte.get(jetzt).kanten) {
        if (weg.has(kante.id)) continue;
        const neu = km.get(jetzt) + kante.km;
        if (!km.has(ziel) || neu < km.get(ziel)) {
          km.set(ziel, neu);
          vorher.set(ziel, jetzt);
          offen.add(ziel);
        }
      }
    }
    if (!km.has(nach)) return null;
    const laender = [];
    for (let id = nach; id; id = vorher.get(id)) if (laender[0] !== orte.get(id).land) laender.unshift(orte.get(id).land);
    return { km: km.get(nach), laender };
  }

  const kabelJeLand = new Map([...jeLand.keys()].map(land => [land, kabel.filter(k => k.orte.some(o => o.land === land))]));
  const laenderIn = gruppe => new Set([...gruppe].map(id => orte.get(id).land));
  const vorherDrin = laenderIn(hauptnetz(new Map()));
  const vergleich = new Map();

  function rechnen(schnitte) {
    const weg = getrennt(schnitte);
    const risse = [...weg.values()].filter(r => r.kante.k);
    const kaputt = new Set(risse.map(r => r.kante.k));
    const drin = laenderIn(hauptnetz(weg));
    const ab = [...vorherDrin].filter(land => !drin.has(land));
    const laender = [...kabelJeLand].map(([land, liste]) => ({ land, alle: liste.length, kaputt: liste.filter(k => kaputt.has(k)).length, ab: ab.includes(land) }))
      .filter(x => x.kaputt || x.ab)
      .sort((a, b) => b.ab - a.ab || b.kaputt / b.alle - a.kaputt / a.alle || b.kaputt - a.kaputt || H.landName(a.land).localeCompare(H.landName(b.land)));
    // Zuerst die Enden der zuletzt einzeln gekappten Kabel, dann die bekannten Strecken.
    const paare = [
      ...risse.filter(r => "stelle" in r).slice(-3).reverse().map(r => [r.kante.von, r.kante.nach]),
      ...STRECKEN.map(([a, landA, b, landB]) => [a + "|" + landA, b + "|" + landB]).filter(([a, b]) => orte.has(a) && orte.has(b))
    ];
    const wege = [];
    const gezeigt = new Set();
    for (const [a, b] of paare) {
      const name = [a, b].sort().join("~");
      if (gezeigt.has(name)) continue;
      gezeigt.add(name);
      if (!vergleich.has(name)) vergleich.set(name, strecke(a, b, new Map()));
      const alt = vergleich.get(name);
      const neu = strecke(a, b, weg);
      if (alt && (!neu || neu.km > alt.km + 1)) wege.push({ von: orte.get(a), nach: orte.get(b), alt, neu });
    }
    return { risse, kabel: kaputt, laender, ab, wege };
  }

  // ---------- Auskunft ----------

  const rund = km => H.zahlText(Math.round(km / 100) * 100);
  const zeitText = km => H.zahlText(Math.round(2 * km / FASER_KM_S * 1000)) + " ms";
  const satz = (kennung, werte) => T(kennung).replace(/\{(\w+)\}/g, (_, name) => werte[name]);

  function ergebnis(schnitte) {
    const e = rechnen(schnitte);
    const teile = [];
    const zahlen = el("div", "kennzahlen");
    for (const [wert, name, farbe] of [[e.kabel.size, T("kap.zKabel"), "--rot"], [e.laender.length, T("kap.zLaender"), "--orange"], [e.ab.length, T("kap.zAb"), "--gelb"]]) {
      const feld = el("div", "kennzahl");
      feld.style.setProperty("--f", "var(" + farbe + ")");
      feld.append(el("b", "", String(wert)), el("span", "", name));
      zahlen.append(feld);
    }
    teile.push(zahlen);
    if (e.ab.length) {
      const ab = el("p", "kap-ab");
      ab.append(el("b", "", T("kap.ab") + " "), document.createTextNode(e.ab.map(H.landName).join(", ")));
      teile.push(ab);
    }
    const spalten = el("div", "kap-spalten");
    const umwege = el("section", "tafel");
    umwege.append(el("h3", "", T("kap.umwege")));
    if (!e.wege.length) umwege.append(el("p", "notiz", T("kap.keineUmwege")));
    for (const w of e.wege) {
      const zeile = el("div", "kap-weg" + (w.neu ? "" : " kein"));
      const kopf = el("b");
      kopf.append(H.eigenname("span", w.von.name), document.createTextNode(" – "), H.eigenname("span", w.nach.name));
      zeile.append(kopf);
      if (w.neu) {
        zeile.append(
          el("span", "kap-km", satz("kap.statt", { neu: rund(w.neu.km), alt: rund(w.alt.km) })),
          el("small", "", satz("kap.zeit", { neu: zeitText(w.neu.km), alt: zeitText(w.alt.km) })),
          el("small", "", T("kap.ueber") + " " + w.neu.laender.map(H.landName).join(" → "))
        );
      } else zeile.append(el("span", "kap-km", T("kap.keinWeg")));
      umwege.append(zeile);
    }
    const betroffen = el("section", "tafel");
    betroffen.append(el("h3", "", T("kap.laender")));
    const liste = el("div", "kap-laender");
    for (const x of e.laender) {
      const zeile = el("div", "kap-land" + (x.ab ? " ab" : ""));
      const strich = el("i");
      strich.style.setProperty("--anteil", Math.round(x.kaputt / x.alle * 100) + "%");
      zeile.append(el("b", "", H.landName(x.land)), el("span", "", satz("kap.von", { kaputt: x.kaputt, alle: x.alle })), strich);
      liste.append(zeile);
    }
    betroffen.append(liste);
    const gekappt = el("details", "kap-liste");
    gekappt.append(el("summary", "", T("kap.gerissen") + " (" + e.kabel.size + ")"));
    const namen = el("p");
    [...e.kabel].sort((a, b) => a.name.localeCompare(b.name)).forEach((k, i) => {
      const link = H.eigenname("a", k.name);
      link.href = window.Rahmen.adresseVon("kabel.html#" + k.id);
      namen.append(document.createTextNode(i ? ", " : ""), link);
    });
    gekappt.append(namen);
    spalten.append(umwege, betroffen);
    teile.push(spalten, gekappt);
    return { e, teile };
  }

  return { kabel, engstellen, lesen, rechnen, ergebnis, orte };
})();
