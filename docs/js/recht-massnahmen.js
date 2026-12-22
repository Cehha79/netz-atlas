// Schutz und Recht, Baustein „Maßnahmen“: was EU, NATO, ITU, USA, Taiwan und andere seit 2024 beschlossen haben,
// als Zeitleiste nach Jahren, mit Filter nach Akteur und dem Vermerk, ob die Maßnahme verbindlich ist.
// Braucht daten/recht.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const massnahmen = [...(window.NETZ_MASSNAHMEN || [])].sort((a, b) => a.datum.localeCompare(b.datum));
  if (!massnahmen.length) return;
  const GRUPPEN = [["eu", "--blau"], ["nato", "--tuerkis"], ["itu", "--gelb"], ["usa", "--rot"], ["taiwan", "--pink"], ["weitere", "--violett"]];
  const farbe = gruppe => "var(" + (GRUPPEN.find(g => g[0] === gruppe) || [0, "--tinte"])[1] + ")";
  let gruppe = "alle";
  let nurVerbindlich = false;

  function bauen(ziel) {
    const listenPlatz = el("div", "massnahmen");

    function zeigen() {
      const gezeigt = massnahmen.filter(m => (gruppe === "alle" || m.gruppe === gruppe) && (!nurVerbindlich || m.verbindlich));
      const teile = [];
      let jahr = "";
      for (const m of gezeigt) {
        if (m.datum.slice(0, 4) !== jahr) {
          jahr = m.datum.slice(0, 4);
          teile.push(el("h3", "massnahmen-jahr", jahr));
        }
        const karte = el("article", "massnahme");
        karte.style.setProperty("--f", farbe(m.gruppe));
        const kopf = el("div", "massnahme-kopf");
        kopf.append(el("time", "", H.datumText(m.datum)), el("span", "massnahme-akteur", L(m.akteur)), el("span", "schild " + (m.verbindlich ? "rechtskraeftig" : "leise"), m.verbindlich ? T("rcht.verbindlich") : T("rcht.nichtVerbindlich")));
        karte.append(kopf, el("h4", "", L(m.titel)), el("p", "", L(m.text)), H.quellenliste([m.quelle]));
        teile.push(karte);
      }
      if (!teile.length) teile.push(el("p", "notiz", T("allg.keinTreffer")));
      listenPlatz.replaceChildren(...teile);
    }

    const wahl = H.umschalter(T("rcht.akteur"), [{ wert: "alle", text: T("allg.alle") }, ...GRUPPEN.map(([g]) => ({ wert: g, text: T("rcht.g." + g) }))], gruppe, wert => {
      gruppe = wert;
      zeigen();
    });
    const schalter = el("button", "knopf leise", T("rcht.nurVerbindlich"));
    schalter.type = "button";
    schalter.setAttribute("aria-pressed", "false");
    schalter.addEventListener("click", () => {
      nurVerbindlich = !nurVerbindlich;
      schalter.setAttribute("aria-pressed", String(nurVerbindlich));
      zeigen();
    });
    const zeile = el("div", "filterzeile");
    zeile.append(wahl, schalter);
    const zahlen = H.zahlen([
      { wert: String(massnahmen.length), name: T("rcht.zMassnahmen") },
      { wert: String(massnahmen.filter(m => m.verbindlich).length), name: T("rcht.zVerbindlich") },
      { wert: String(new Set(massnahmen.map(m => m.gruppe)).size), name: T("rcht.zAkteure") }
    ]);
    ziel.replaceChildren(zahlen, zeile, listenPlatz, H.grenze(T("rcht.massnahmenGrenze")));
    zeigen();
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.massnahmen = { bauen };
})();
