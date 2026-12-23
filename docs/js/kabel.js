// Kabelseite: Verzeichnis der ausgewählten Seekabel links, Profil und Verlauf des gewählten Kabels rechts.
// Die Auswahl steht in der Adresse (kabel.html#dunant), gebaut hat jedes Kabel eine eigene Datei (kabel-dunant.html).
// Braucht js/rahmen.js, js/hilfen.js, js/karte.js und daten/kabel.js.
(() => {
  "use strict";

  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const Klang = window.Klang;
  const kabel = window.NETZ_KABEL || [];
  const ziel = document.getElementById("kabel");
  if (!ziel || !kabel.length) return;

  const gebiete = ["atlantik", "nord-ostsee", "arktis", "mittelmeer", "europa-asien", "afrika", "indik", "asien", "pazifik"];
  const gebietText = { atlantik: () => T("gebiet.atlantik"), afrika: () => T("gebiet.afrika"), mittelmeer: () => T("gebiet.mittelmeer"), "nord-ostsee": () => T("gebiet.nord-ostsee"), arktis: () => T("gebiet.arktis"), "europa-asien": () => T("gebiet.europa-asien"), pazifik: () => T("gebiet.pazifik"), asien: () => T("gebiet.asien"), indik: () => T("gebiet.indik") };
  const statusText = { betrieb: () => T("karte.betrieb"), geplant: () => T("karte.geplant"), stillgelegt: () => T("karte.stillgelegt") };
  const feldText = { inBetrieb: () => T("feld.inBetrieb"), ausserBetrieb: () => T("feld.ausserBetrieb"), laengeKm: () => T("feld.laengeKm"), faserpaare: () => T("feld.faserpaare"), kapazitaetTbit: () => T("feld.kapazitaetTbit"), eigner: () => T("feld.eigner"), orte: () => T("feld.orte"), weitereOrte: () => T("feld.weitereOrte"), status: () => T("feld.status") };
  const nachKennung = new Map(kabel.map(k => [k.id, k]));
  // Jedes Meeresgebiet hat dieselbe Farbe wie im Lichtnetz der Startseite.
  const GEBIETSFARBE = { atlantik: "--blau", pazifik: "--violett", mittelmeer: "--orange", "europa-asien": "--gelb", afrika: "--tuerkis", indik: "--pink", asien: "--rot", "nord-ostsee": "--gruen", arktis: "--tinte" };
  const farbeVon = gebiet => "var(" + (GEBIETSFARBE[gebiet] || "--tinte") + ")";
  const ausAdresse = window.Rahmen.auswahl;
  let aktiv = nachKennung.has(ausAdresse()) ? ausAdresse() : kabel[0].id;
  let frage = "";
  let liste = null;
  let profilPlatz = null;
  let zaehler = null;

  const landName = H.landName;
  function landVerweis(kennung) {
    const a = window.Rahmen.el("a", "", landName(kennung));
    a.href = window.Rahmen.adresseVon("atlas.html#land=" + kennung);
    return a;
  }

  function passt(k) {
    if (!frage) return true;
    const heuhaufen = [k.name, ...k.eigner, ...k.orte.map(o => o.name), ...k.orte.map(o => landName(o.land))].map(H.klein).join(" ");
    return heuhaufen.includes(H.klein(frage));
  }

  function listeBauen() {
    const teile = [];
    let sichtbar = 0;
    for (const gebiet of gebiete) {
      const gruppe = kabel.filter(k => k.gebiet === gebiet && passt(k)).sort((a, b) => a.name.localeCompare(b.name));
      if (!gruppe.length) continue;
      sichtbar += gruppe.length;
      const kopf = el("h3", "verz-gruppe");
      kopf.style.setProperty("--f", farbeVon(gebiet));
      kopf.append(el("i"), document.createTextNode(gebietText[gebiet]()), el("em", "", String(gruppe.length)));
      teile.push(kopf);
      const reihe = el("ul", "verz-liste");
      for (const k of gruppe) {
        const punkt = el("li");
        const knopf = H.eintragsverweis("verz-eintrag" + (k.status !== "betrieb" ? " " + k.status : ""), "kabel.html#" + k.id, k.id === aktiv, () => waehlen(k.id, true));
        knopf.style.setProperty("--f", farbeVon(k.gebiet));
        knopf.append(H.eigenname("b", k.name), el("small", "", (k.inBetrieb ? String(k.inBetrieb).slice(0, 4) : "–") + (k.status !== "betrieb" ? " · " + statusText[k.status]() : "")));
        punkt.append(knopf);
        reihe.append(punkt);
      }
      teile.push(reihe);
    }
    if (!teile.length) teile.push(el("p", "verz-leer", T("allg.keinTreffer")));
    liste.replaceChildren(...teile);
    zaehler.textContent = sichtbar + " / " + kabel.length + " " + T("kab.anzahl");
  }

  function wertOderOffen(k, feld, text) {
    if (k[feld] === null || k[feld] === undefined) return T("allg.offen");
    return text;
  }

  // Profil: Kopf mit Name, Meer und Zustand, vier Kennzahlen, der Verlauf auf der Karte, dann Stammdaten,
  // Anlandeorte und Quellen als eigene Abschnitte.
  function profilBauen() {
    const k = nachKennung.get(aktiv);
    if (ausAdresse() === aktiv) {
      const laender = [...new Set(k.orte.map(o => landName(o.land)))];
      window.Rahmen.eintragNennen(T("kab.seekabel").replace("{name}", k.name), (laender.length > 1 ? T("kab.verbindet") : T("kab.land")) + ": " + laender.join(", "), L(k.text));
    }
    profilPlatz.style.setProperty("--f", farbeVon(k.gebiet));
    const abschnitt = (titel, zusatz, ...inhalt) => {
      const block = el("section", "profil-teil");
      const kopf = el("h3", "", titel);
      if (zusatz) kopf.append(el("small", "", zusatz));
      block.append(kopf, ...inhalt);
      return block;
    };

    const kopf = el("header", "profil-kopf");
    const schilder = el("div", "reihe");
    const meer = el("span", "schild");
    meer.append(el("i"), document.createTextNode(gebietText[k.gebiet] ? gebietText[k.gebiet]() : k.gebiet));
    schilder.append(meer, el("span", "schild leise", statusText[k.status]()));
    const imAtlas = el("a", "knopf klein", T("kab.zurKarte") + " →");
    imAtlas.href = window.Rahmen.adresseVon("atlas.html#karte=" + encodeURIComponent(k.id));
    kopf.append(H.eigenname("h2", k.name), schilder, el("p", "profil-text", L(k.text)), imAtlas);

    const zahlen = el("div", "kennzahlen");
    for (const [wert, name] of [
      [wertOderOffen(k, "inBetrieb", String(k.inBetrieb || "").slice(0, 4)), T("kab.inBetrieb")],
      [wertOderOffen(k, "laengeKm", H.zahlText(k.laengeKm)), T("kab.laenge") + " · " + T("kab.km")],
      [k.faserpaare === null ? "–" : H.zahlText(k.faserpaare), T("kab.faserpaare")],
      [k.kapazitaetTbit === null ? "–" : H.zahlText(k.kapazitaetTbit, 1), T("kab.kapazitaet") + " · " + T("kab.tbit")]
    ]) {
      const feld = el("div", "kennzahl");
      feld.append(el("b", "", wert), el("span", "", name));
      zahlen.append(feld);
    }

    const angaben = el("dl", "profil-angaben");
    const zeile = (name, knoten) => {
      const wert = el("dd");
      wert.append(knoten);
      angaben.append(el("dt", "", name), wert);
    };
    if (k.inBetrieb) zeile(T("kab.inBetrieb"), H.datumText(k.inBetrieb));
    if (k.ausserBetrieb) zeile(T("kab.ausserBetrieb"), H.datumText(k.ausserBetrieb));
    const eigner = el("span");
    eigner.lang = "en";
    eigner.textContent = k.eigner.length ? k.eigner.join(", ") : T("allg.offen");
    zeile(T("kab.eigner"), eigner);
    if (k.konsortium) zeile("", T("kab.konsortium"));
    zeile(T("allg.geprueft"), H.datumText(k.geprueftAm));
    const stammdaten = [angaben];
    if ((k.offen || []).length) {
      const namen = [...new Set(k.offen.map(feld => (feldText[feld] ? feldText[feld]() : T("feld.sonst"))))];
      stammdaten.push(el("p", "hinweis", T("kab.offen") + ": " + namen.join(", ")));
    }

    const orte = H.tabelle("orte", [T("kab.ort"), T("kab.land")], k.orte.map(o => ({ zellen: [H.eigenname("span", o.name), landVerweis(o.land)] })));
    const ortTeile = [orte];
    if (k.weitereOrte) ortTeile.push(el("p", "notiz", "+ " + k.weitereOrte + " " + T("kab.weitereOrte")));
    ortTeile.push(el("p", "notiz", T("kab.ortHinweis")));

    const kartenPlatz = el("div", "profil-karte");
    profilPlatz.replaceChildren(
      kopf,
      zahlen,
      abschnitt(T("kab.verlauf"), T("allg.schematisch"), kartenPlatz),
      abschnitt(T("kab.stammdaten"), "", ...stammdaten),
      abschnitt(T("kab.orte"), String(k.orte.length + (k.weitereOrte || 0)), ...ortTeile),
      abschnitt(T("allg.quellen"), String(k.quellen.length), H.quellenliste(k.quellen))
    );

    const karte = window.Karte.bauen(kartenPlatz, {
      kabel,
      auswahl: { art: "kabel", id: k.id },
      beiWahl: (art, id) => {
        if (art === "kabel") waehlen(id, true);
      }
    });
    karte.einpassen(window.Karte.kabelweg(k));
  }

  function waehlen(id, vonHand) {
    if (!nachKennung.has(id)) return;
    aktiv = id;
    if (vonHand) window.Rahmen.auswahlSetzen(id);
    listeBauen();
    profilBauen();
    if (vonHand) Klang.doppelton();
  }

  function bauen() {
    const verzeichnis = el("aside", "verzeichnis-tafel");
    verzeichnis.setAttribute("aria-label", T("kab.verzeichnis"));
    zaehler = el("small", "zahl");
    const kopf = el("div", "verz-kopf");
    kopf.append(el("p", "etikett", T("kab.verzeichnis")), zaehler);
    const feld = el("input", "feld");
    feld.type = "search";
    feld.autocomplete = "off";
    feld.placeholder = T("kab.suchfeld");
    feld.setAttribute("aria-label", T("kab.suchfeld"));
    feld.value = frage;
    feld.addEventListener("input", () => {
      frage = feld.value.trim();
      listeBauen();
    });
    liste = el("div", "verzeichnis");
    verzeichnis.append(kopf, feld, liste);

    profilPlatz = el("article", "profil");
    profilPlatz.setAttribute("aria-label", T("kab.profil"));

    const huelle = el("div", "zweispalter");
    huelle.append(verzeichnis, profilPlatz);
    ziel.replaceChildren(huelle);
    listeBauen();
    profilBauen();
  }

  document.addEventListener("sprachwechsel", bauen);
  window.addEventListener("hashchange", () => {
    if (nachKennung.has(ausAdresse()) && ausAdresse() !== aktiv) waehlen(ausAdresse(), false);
  });
  bauen();
})();
