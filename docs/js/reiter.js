// Seiten mit Reitern: Reiter für die Bausteine und die Tafel, in der der gewählte Baustein steht.
// Jeder Baustein liegt in einer eigenen Datei (js/<seite>-<name>.js) und trägt sich in NETZ_SCHAUBILDER ein.
// Der Platz auf der Seite trägt als id die Kennung des Bereichs.
// In der gebauten Fassung hat jeder Baustein eine eigene Datei (technik-dns.html), damit Suchmaschinen ihn finden.
// Braucht js/rahmen.js; diese Datei wird nach den Bausteinen geladen.
(() => {
  "use strict";

  const { T, L, el, tafel, bereich } = window.Rahmen;
  const Klang = window.Klang;
  const schaubilder = window.NETZ_SCHAUBILDER || {};
  const ziel = document.getElementById(bereich.id);
  const vorhanden = bereich.bausteine.filter(baustein => schaubilder[baustein.id]);
  if (!ziel || !vorhanden.length) return;

  // In der Adresse steht der Baustein, wahlweise gefolgt von einer Auswahl darin (#karte=dunant).
  const ausAdresse = () => window.Rahmen.auswahl().split("=")[0];
  let aktiv = schaubilder[ausAdresse()] ? ausAdresse() : vorhanden[0].id;

  function waehlen(id, vonHand) {
    if (!schaubilder[id]) return;
    if (window.Rahmen.gebaut && vonHand) {
      window.location.href = window.Rahmen.adresseVon(bereich.datei + "#" + id);
      return;
    }
    aktiv = id;
    bauen();
    if (!vonHand) return;
    Klang.doppelton();
    window.Rahmen.auswahlSetzen(id);
  }

  function bauen() {
    const reiter = el("div", "reiter");
    reiter.setAttribute("role", "group");
    reiter.setAttribute("aria-label", T("nav.reiter"));
    bereich.bausteine.forEach(baustein => {
      const knopf = el("button");
      knopf.type = "button";
      knopf.textContent = L(baustein.name);
      if (schaubilder[baustein.id]) {
        knopf.setAttribute("aria-pressed", String(baustein.id === aktiv));
        knopf.addEventListener("click", () => waehlen(baustein.id, true));
      } else {
        knopf.disabled = true;
        knopf.title = T("stand.geplant");
      }
      reiter.append(knopf);
    });
    const baustein = bereich.bausteine.find(eintrag => eintrag.id === aktiv);
    const kasten = tafel(L(baustein.name), L(baustein.text));
    const rumpf = el("div", "schaubild-rumpf");
    kasten.append(rumpf);
    ziel.replaceChildren(reiter, kasten);
    // Titel und Beschreibung nennen den Baustein; ein einzelner Eintrag darin überschreibt sie beim Bauen.
    document.title = L(baustein.name) + " · " + L(bereich.name) + " · Netz-Atlas";
    const beschreibung = document.querySelector('meta[name="description"]');
    if (beschreibung) beschreibung.content = L(baustein.name) + ": " + L(baustein.text) + ". " + L(bereich.text);
    schaubilder[aktiv].bauen(rumpf);
    window.Rahmen.unterpunkt(aktiv);
  }

  document.addEventListener("sprachwechsel", bauen);
  window.addEventListener("hashchange", () => {
    if (schaubilder[ausAdresse()] && ausAdresse() !== aktiv) waehlen(ausAdresse(), false);
  });
  bauen();
})();
