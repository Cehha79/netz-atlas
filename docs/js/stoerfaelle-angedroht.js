// Störfälle, Baustein „Angedroht“: Drohungen gegen Kabel und Rechenzentren und Bekennungen ohne unabhängige
// Bestätigung, strikt getrennt von den belegten Fällen. Jeder Eintrag sagt, was danach belegt geschah.
// Braucht js/rahmen.js, js/hilfen.js und daten/drohungen.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const eintraege = [...(window.NETZ_DROHUNGEN || [])].sort((a, b) => b.datum.localeCompare(a.datum));
  if (!eintraege.length) return;
  // Folge in Worten und Farbe: grau, wenn nichts geschah; gelb bei möglichem Zusammenhang; grün, wenn zurückgewiesen.
  const FOLGE = { kein: "--tinte-3", moeglich: "--gelb", teils: "--orange", bestritten: "--gruen", unbestaetigt: "--tinte-3" };
  let filter = "alle";

  function bauen(ziel) {
    const listenPlatz = el("div", "drohungen");

    function zeigen() {
      const gezeigt = eintraege.filter(e => filter === "alle" || e.art === filter);
      listenPlatz.replaceChildren(...gezeigt.map(e => {
        const karte = el("article", "drohung " + e.art);
        const kopf = el("div", "drohung-kopf");
        kopf.append(el("time", "", H.datumText(e.datum)), el("span", "schild leise", T("drh." + e.art)));
        const folge = el("p", "drohung-folge");
        folge.style.setProperty("--f", "var(" + (FOLGE[e.folge] || "--tinte-3") + ")");
        folge.append(el("b", "", T("drh.danach") + " "), document.createTextNode(L(e.danach)));
        karte.append(kopf, el("h3", "", L(e.wer)), el("p", "drohung-inhalt", L(e.inhalt)), folge, H.quellenliste(e.quellen));
        return karte;
      }));
    }

    const warnung = el("p", "hinweis drohung-warnung");
    warnung.append(el("b", "", T("drh.warnTitel") + " "), document.createTextNode(T("drh.warnText")));
    const wahl = H.umschalter(T("drh.filter"), [{ wert: "alle", text: T("allg.alle") }, { wert: "drohung", text: T("drh.drohungen") }, { wert: "bekennung", text: T("drh.bekennungen") }], filter, wert => {
      filter = wert;
      zeigen();
    });
    const zahlen = H.zahlen([
      { wert: String(eintraege.filter(e => e.art === "drohung").length), name: T("drh.drohungen") },
      { wert: String(eintraege.filter(e => e.art === "bekennung").length), name: T("drh.bekennungen") },
      { wert: String(eintraege.filter(e => e.folge === "kein").length), name: T("drh.ohneFolge") }
    ]);
    ziel.replaceChildren(warnung, zahlen, wahl, listenPlatz, H.grenze(T("drh.grenze")));
    zeigen();
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.angedroht = { bauen };
})();
