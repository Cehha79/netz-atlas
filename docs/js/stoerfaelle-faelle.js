// Störfälle, Baustein „Fälle“: Karte und Liste aller Fälle, mit Auskunft und Quellen zum gewählten Fall.
// Braucht js/stoerfaelle.js und js/karte.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const Klang = window.Klang;
  const S = window.Stoerfaelle;
  if (!S.liste.length) return;
  let filter = "alle";
  let aktiv = S.nachKennung.has(H.adressWahl("faelle")) ? H.adressWahl("faelle") : S.liste[0].id;

  function bauen(ziel) {
    const kartenPlatz = el("div");
    const auskunftPlatz = el("div");
    const listenPlatz = el("div");
    let karte = null;
    const gezeigt = () => S.liste.filter(f => filter === "alle" || f.art === filter);

    function listeBauen() {
      const zeilen = gezeigt().map(fall => {
        const knopf = H.eintragsverweis("tabellenknopf", "stoerfaelle.html#faelle=" + fall.id, fall.id === aktiv, () => waehlen(fall.id, true));
        knopf.textContent = L(fall.titel);
        return { zellen: [H.datumText(fall.datum), knopf, S.artText(fall.art), S.ursacheText(fall)], klasse: fall.id === aktiv ? "gewaehlt" : "" };
      });
      listenPlatz.replaceChildren(H.tabelle("faelle", [T("stf.datum"), T("stf.fall"), T("stf.art"), T("stf.ursache")], zeilen));
    }

    function waehlen(id, vonHand) {
      aktiv = id;
      const fall = S.nachKennung.get(id);
      if (vonHand) H.adresseSetzen("faelle", id);
      if (H.adressWahl("faelle") === id) window.Rahmen.eintragNennen(L(fall.titel), H.datumText(fall.datum) + " · " + S.artText(fall.art) + " · " + S.ursacheText(fall), L(fall.text));
      auskunftPlatz.replaceChildren(S.auskunft(fall));
      karte.setzen({ marken: S.marken(gezeigt()), auswahl: { art: "marke", id } });
      listeBauen();
      if (!vonHand) return;
      if (fall.ort) karte.zielen(fall.ort.lon, fall.ort.lat, 2.6);
      Klang.doppelton();
    }

    const wahl = H.umschalter(T("stf.filter"), [{ wert: "alle", text: T("allg.alle") }, ...S.arten.filter(art => S.liste.some(x => x.art === art)).map(art => ({ wert: art, text: S.artText(art) }))], filter, wert => {
      filter = wert;
      if (!gezeigt().some(f => f.id === aktiv)) aktiv = gezeigt()[0].id;
      waehlen(aktiv, false);
    });
    // Reihenfolge Karte, Auskunft, Liste: In schmalen Fenstern steht die Auskunft so direkt unter der Karte.
    const seite = el("div", "atlas-seite geteilt");
    seite.append(kartenPlatz, auskunftPlatz, listenPlatz);
    ziel.replaceChildren(wahl, seite, H.grenze(T("stf.grenze")));
    karte = window.Karte.bauen(kartenPlatz, { orteZeigen: false, legende: S.legende(), marken: S.marken(gezeigt()), auswahl: { art: "marke", id: aktiv }, beiWahl: (art, id) => {
      if (art === "marke") waehlen(id, true);
    } });
    waehlen(aktiv, false);
    // Kommt die Seite über einen Verweis auf einen Fall (#faelle=<kennung>), zeigt die Karte gleich seinen Ausschnitt.
    const verwiesen = S.nachKennung.get(H.adressWahl("faelle"));
    if (verwiesen && verwiesen.ort) karte.zielen(verwiesen.ort.lon, verwiesen.ort.lat, 2.6);
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.faelle = { bauen };
})();
