// Schutz und Recht, Baustein „Gerichte“: der Streit um die Zuständigkeit (Eagle S und Fitburg) und alle
// Verfahren aus den belegten Störfällen auf einer Zeitleiste. Braucht daten/vorfaelle.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const vorfaelle = window.NETZ_VORFAELLE || [];

  function bauen(ziel) {
    // Drei Entscheidungen zur Zuständigkeit nebeneinander
    const streit = el("div", "streit");
    for (const [datum, gericht, ergebnis, farbe] of [
      ["2025-10-03", T("rcht.s1Gericht"), T("rcht.s1Text"), "--rot"],
      ["2026-08-27", T("rcht.s2Gericht"), T("rcht.s2Text"), "--gruen"],
      ["2026-11-05", T("rcht.s3Gericht"), T("rcht.s3Text"), "--gruen"]
    ]) {
      const karte = el("article", "streit-karte");
      karte.style.setProperty("--f", "var(" + farbe + ")");
      karte.append(el("time", "", H.datumText(datum)), el("h3", "", gericht), el("p", "", ergebnis));
      streit.append(karte);
    }

    // Alle Verfahren aus den Störfällen, jüngste zuerst; Schritte ohne Datum am Ende ihres Falls
    const schritte = [];
    for (const f of vorfaelle) for (const s of f.verfahren || []) schritte.push({ fall: f, s });
    schritte.sort((a, b) => (b.s.datum || "0").localeCompare(a.s.datum || "0"));
    const liste = el("ol", "verfahren gross");
    for (const { fall, s } of schritte) {
      const punkt = el("li");
      const kopf = el("div", "verfahren-kopf");
      kopf.append(el("time", "", s.datum ? H.datumText(s.datum) : T("stf.ohneDatum")), el("b", "", L(s.stelle)));
      if (s.rechtskraeftig === true) kopf.append(el("span", "schild rechtskraeftig", T("stf.rechtskraeftig")));
      if (s.rechtskraeftig === false) kopf.append(el("span", "schild offen", T("stf.nichtRechtskraeftig")));
      const fallLink = el("a", "", L(fall.titel));
      fallLink.href = window.Rahmen.adresseVon("stoerfaelle.html#faelle=" + fall.id);
      punkt.append(kopf, el("p", "", L(s.entscheidung)), fallLink);
      liste.append(punkt);
    }
    const zahl = vorfaelle.filter(f => (f.verfahren || []).length).length;
    ziel.replaceChildren(
      H.erklaerung(T("rcht.streitTitel"), T("rcht.streitText")), streit,
      H.erklaerung(T("rcht.alleTitel"), zahl + " " + T("rcht.alleText")), liste,
      H.grenze(T("rcht.gerichteGrenze")));
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.gerichte = { bauen };
})();
