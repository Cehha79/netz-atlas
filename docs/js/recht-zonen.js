// Schutz und Recht, Baustein „Wer darf handeln“: ein Schnitt von der Küste aufs offene Meer mit den Zonen des
// Seerechtsübereinkommens. Ein Klick auf eine Zone zeigt Rechtslage, wer verfolgen darf, die Wortlaute und Fälle.
// Braucht js/rahmen.js, js/hilfen.js, daten/recht.js und daten/vorfaelle.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const Klang = window.Klang;
  const zonen = window.NETZ_ZONEN || [];
  const artikel = new Map((window.NETZ_ARTIKEL || []).map(a => [a.id, a]));
  const faelle = window.NETZ_RECHTSFAELLE || [];
  const vorfaelle = new Map((window.NETZ_VORFAELLE || []).map(f => [f.id, f]));
  const stand = window.NETZ_RECHT_STAND || {};
  if (!zonen.length) return;
  // Breiten im Bild: nicht maßstäblich, damit das schmale Küstenmeer lesbar bleibt.
  const BREITE = { kuestenmeer: 22, anschlusszone: 14, awz: 40, hohesee: 24 };
  const FARBE = { kuestenmeer: "--gruen", anschlusszone: "--tuerkis", awz: "--blau", hohesee: "--violett" };
  let aktiv = zonen.some(z => z.id === H.adressWahl("zonen")) ? H.adressWahl("zonen") : "awz";

  function bauen(ziel) {
    const bildPlatz = el("div", "zonen-bild");
    const tafelPlatz = el("div", "zonen-tafel");

    function bild() {
      const reihe = el("div", "zonen-reihe");
      reihe.setAttribute("role", "group");
      reihe.setAttribute("aria-label", T("rcht.zonen"));
      const land = el("div", "zonen-land");
      land.append(el("b", "", T("rcht.land")));
      reihe.append(land);
      for (const z of zonen) {
        const knopf = el("button", "zone");
        knopf.type = "button";
        knopf.style.setProperty("--f", "var(" + FARBE[z.id] + ")");
        knopf.style.flexGrow = String(BREITE[z.id]);
        knopf.setAttribute("aria-pressed", String(z.id === aktiv));
        knopf.append(el("b", "", L(z.name)), el("small", "", z.bis ? T("rcht.bis") + " " + z.bis + " sm" : T("rcht.jenseits")));
        const hier = faelle.filter(f => f.zone === z.id);
        if (hier.length) {
          const marken = el("span", "zone-faelle");
          for (const f of hier) marken.append(el("i", "", f.name));
          knopf.append(marken);
        }
        knopf.addEventListener("click", () => {
          aktiv = z.id;
          zeigen();
          Klang.doppelton();
          H.adresseSetzen("zonen", z.id);
        });
        reihe.append(knopf);
      }
      const skala = el("div", "zonen-skala");
      skala.append(el("span", "", T("rcht.basislinie")), el("span", "", "12 sm ≈ 22 km"), el("span", "", "24 sm ≈ 44 km"), el("span", "", "200 sm ≈ 370 km"));
      bildPlatz.replaceChildren(reihe, skala, el("p", "notiz", T("rcht.massstab")));
    }

    function tafel() {
      const z = zonen.find(x => x.id === aktiv);
      tafelPlatz.style.setProperty("--f", "var(" + FARBE[z.id] + ")");
      const kopf = el("header", "zonen-kopf");
      kopf.append(el("h3", "", L(z.name)), el("span", "schild leise", z.bis ? T("rcht.bis") + " " + z.bis + " " + T("rcht.seemeilen") : T("rcht.jenseits")));
      const handeln = el("div", "zonen-handeln");
      handeln.append(el("p", "etikett", T("rcht.werHandelt")), el("p", "", L(z.handeln)));
      const zitate = el("div", "zitate");
      for (const id of z.artikel) {
        const a = artikel.get(id);
        if (!a) continue;
        const block = el("figure", "zitat");
        const text = el("blockquote", "", a.wortlaut);
        text.lang = "en";
        const unter = el("figcaption");
        unter.append(el("b", "", a.nummer), document.createTextNode(" · " + L(a.kern)));
        block.append(text, unter);
        zitate.append(block);
      }
      const teile = [kopf, el("p", "land-text", L(z.lage)), handeln, el("p", "etikett", T("rcht.wortlaute")), zitate];
      const hier = faelle.filter(f => f.zone === z.id);
      if (hier.length) {
        const liste = el("ul", "land-liste");
        for (const f of hier) {
          const li = el("li", "land-zeile");
          const a = el("a", "", f.name);
          a.href = window.Rahmen.adresseVon("stoerfaelle.html#faelle=" + f.id);
          const fall = vorfaelle.get(f.id);
          li.append(a, el("small", "", (fall ? H.datumText(fall.datum) + " · " : "") + L(f.notiz)));
          liste.append(li);
        }
        teile.push(el("p", "etikett", T("rcht.faelleHier")), liste);
      }
      tafelPlatz.replaceChildren(...teile);
    }

    function zeigen() {
      bild();
      tafel();
    }

    const quellen = H.quellenliste([
      { name: T("rcht.quelleUnclos"), url: stand.unclos },
      { name: T("rcht.quelle1884"), url: stand.konvention1884 }
    ]);
    ziel.replaceChildren(bildPlatz, tafelPlatz, H.erklaerung(T("rcht.vorfallTitel"), T("rcht.vorfallText")), quellen, H.grenze(T("rcht.grenze")));
    zeigen();
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.zonen = { bauen };
})();
