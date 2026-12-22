// Störfälle, Baustein „Zeitachse“: alle Fälle nach Datum, je Art eine Bahn (Kabel, Routing, Rechenzentren, Abschaltungen).
// Braucht js/stoerfaelle.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const Klang = window.Klang;
  const S = window.Stoerfaelle;
  if (!S.liste.length) return;
  const svg = (name, werte) => {
    const knoten = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [schluessel, wert] of Object.entries(werte || {})) knoten.setAttribute(schluessel, wert);
    return knoten;
  };
  let zeitraum = "2000";
  let aktiv = S.nachKennung.has(H.adressWahl("zeitachse")) ? H.adressWahl("zeitachse") : S.liste[0].id;
  // Nur Arten mit mindestens einem Fall bekommen eine Bahn.
  const bahnen = S.arten.filter(art => S.liste.some(f => f.art === art));

  function bauen(ziel) {
    const achsenPlatz = el("div", "zeitkarte-huelle");
    const auskunftPlatz = el("div");

    // Säulendiagramm aus Kreisen: je Zeitabschnitt und Art eine Säule, jeder Fall ein Kreis. Seit 2000 ist ein
    // Abschnitt ein Jahr, seit 1929 ein Jahrzehnt; so bleiben die Kreise in beiden Ansichten gleich groß.
    // Jede Bahn hat ihre eigene Skala und senkrechte Hilfslinien.
    function zeichnen() {
      const jahrzehnte = zeitraum !== "2000";
      const ende = new Date().getFullYear();
      const start = jahrzehnte ? 1920 : 2000;
      const abschnittVon = jahr => jahrzehnte ? Math.floor(jahr / 10) * 10 : jahr;
      const abschnitte = [];
      for (let a = start; a <= abschnittVon(ende); a += jahrzehnte ? 10 : 1) abschnitte.push(a);
      const breite = 1000;
      const links = 128;
      const rechts = 12;
      const spalte = (breite - links - rechts) / abschnitte.length;
      const r = Math.min(7, spalte * 0.38);
      const abstand = r * 2 + 4;
      const faelle = S.liste.filter(f => Number(f.datum.slice(0, 4)) >= (jahrzehnte ? 1925 : 2000));
      const hoechste = art => {
        const je = new Map();
        for (const f of faelle.filter(x => x.art === art)) {
          const a = abschnittVon(Number(f.datum.slice(0, 4)));
          je.set(a, (je.get(a) || 0) + 1);
        }
        return Math.max(1, ...je.values());
      };
      const skalaHoehe = 30;
      const lage = {};
      let y = 6;
      for (const art of bahnen) {
        const h = Math.max(2, hoechste(art)) * abstand + 24;
        lage[art] = { oben: y, unten: y + h };
        y += h + skalaHoehe + 14;
      }
      const hoehe = y - 8;
      const x = abschnitt => links + (abschnitte.indexOf(abschnitt) + 0.5) * spalte;
      const beschriftet = a => jahrzehnte || a % 5 === 0;
      const bild = svg("svg", { viewBox: "0 0 " + breite + " " + hoehe, class: "zeitkarte", role: "group", "aria-label": T("stf.achse") });
      for (const art of bahnen) {
        const b = lage[art];
        bild.append(svg("rect", { x: links - 6, y: b.oben, width: breite - links - rechts + 12, height: b.unten - b.oben, rx: 10, class: "zeit-bahn " + art }));
        const text = svg("text", { x: 0, y: (b.oben + b.unten) / 2 + 5, class: "zeit-zeile" });
        text.textContent = S.artText(art);
        bild.append(text);
        // Senkrechte Hilfslinien in der Bahn und die Skala darunter
        for (const a of abschnitte) {
          const gross = beschriftet(a);
          if (gross) bild.append(svg("line", { x1: x(a), x2: x(a), y1: b.oben + 6, y2: b.unten - 6, class: "zeit-hilfslinie" }));
          bild.append(svg("line", { x1: x(a), x2: x(a), y1: b.unten + 4, y2: b.unten + (gross ? 11 : 8), class: "zeit-strich" + (gross ? " gross" : "") }));
          if (gross) {
            const jahr = svg("text", { x: x(a), y: b.unten + 26, class: "zeit-jahr" });
            jahr.textContent = jahrzehnte ? a + "er" : a;
            bild.append(jahr);
          }
        }
      }
      // Kreise: gefüllt heißt Ursache festgestellt, Ring heißt Ursache nicht gesichert
      const stand = new Map();
      for (const fall of [...faelle].sort((a, b) => a.datum.localeCompare(b.datum))) {
        const abschnitt = abschnittVon(Number(fall.datum.slice(0, 4)));
        const schluessel = fall.art + abschnitt;
        const nummer = stand.get(schluessel) || 0;
        stand.set(schluessel, nummer + 1);
        const cy = lage[fall.art].unten - 12 - r - nummer * abstand;
        const gewaehlt = fall.id === aktiv;
        const marke = svg("circle", { cx: x(abschnitt), cy, r: gewaehlt ? r + 1.5 : r, class: "zeit-marke " + fall.art + (fall.gesichert ? "" : " offen") + (gewaehlt ? " gewaehlt" : ""), tabindex: 0, role: "button", "aria-label": H.datumText(fall.datum) + " · " + L(fall.titel) });
        const titel = svg("title");
        titel.textContent = H.datumText(fall.datum) + " · " + L(fall.titel);
        marke.append(titel);
        marke.addEventListener("click", () => waehlen(fall.id));
        marke.addEventListener("keydown", ereignis => {
          if (ereignis.key === "Enter" || ereignis.key === " ") {
            ereignis.preventDefault();
            waehlen(fall.id);
          }
        });
        bild.append(marke);
      }
      // Zeichenerklärung über der Achse
      const legende = el("div", "reihe legende");
      for (const [klasse, text] of [...bahnen.map(art => [art, S.artText(art)]), ["voll", T("stf.zahlGesichert")], ["ring", T("stf.zahlOffen")]]) {
        const schild = el("span", "schild leise zeit-legende " + klasse);
        schild.append(el("i"), document.createTextNode(text));
        legende.append(schild);
      }
      achsenPlatz.replaceChildren(legende, bild);
    }

    function waehlen(id) {
      aktiv = id;
      zeichnen();
      auskunftPlatz.replaceChildren(S.auskunft(S.nachKennung.get(aktiv)));
      H.adresseSetzen("zeitachse", id);
      Klang.doppelton();
      const neu = achsenPlatz.querySelector(".gewaehlt");
      if (neu) neu.focus();
    }

    const wahl = H.umschalter(T("stf.zeitraum"), [{ wert: "2000", text: T("stf.seit2000") }, { wert: "alle", text: T("stf.alleJahre") }], zeitraum, wert => {
      zeitraum = wert;
      zeichnen();
    });
    const kennzahlen = H.zahlen([
      ...bahnen.map(art => ({ wert: String(S.liste.filter(f => f.art === art).length), name: T("stf.zahl." + art), klasse: "art-" + art })),
      { wert: String(S.liste.filter(f => f.gesichert).length), name: T("stf.zahlGesichert") },
      { wert: String(S.liste.filter(f => !f.gesichert).length), name: T("stf.zahlOffen") }
    ]);
    ziel.replaceChildren(wahl, achsenPlatz, H.zwei([auskunftPlatz], [kennzahlen, H.erklaerung(T("stf.lesen"), T("stf.lesenText"))]), H.grenze(T("stf.grenze")));
    zeichnen();
    auskunftPlatz.replaceChildren(S.auskunft(S.nachKennung.get(aktiv)));
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.zeitachse = { bauen };
})();
