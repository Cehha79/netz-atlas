// Kabelseite, unterer Teil: Wem die Kabel gehören (ausgewertet aus der eigenen Auswahl) und die neuen Großkabel
// der Technikkonzerne (daten/grosskabel.js). Braucht js/rahmen.js, js/hilfen.js, daten/kabel.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const kabel = window.NETZ_KABEL || [];
  const gross = window.NETZ_GROSSKABEL || [];
  const grossStand = window.NETZ_GROSSKABEL_STAND || {};
  const ziel = document.getElementById("eigentum");
  if (!ziel || !kabel.length) return;
  // Technikkonzerne, die selbst Kabel bauen oder daran beteiligt sind; alle übrigen Eigner gelten hier als Netzbetreiber.
  const KONZERNE = ["Google", "Meta", "Microsoft", "Amazon", "Amazon Web Services"];
  const istKonzern = name => KONZERNE.includes(name);
  const jahr = k => Number(String(k.inBetrieb || "").slice(0, 4)) || null;

  function eigentumBauen() {
    const abschnitt = el("section", "abschnitt");
    abschnitt.append(el("h2", "", T("eig.titel")), el("p", "land-text", T("eig.text")));
    const mitKonzern = kabel.filter(k => k.eigner.some(istKonzern));
    const nurKonzern = kabel.filter(k => k.eigner.length && k.eigner.every(istKonzern));
    abschnitt.append(H.zahlen([
      { wert: String(kabel.length), name: T("eig.zAuswahl") },
      { wert: String(kabel.filter(k => k.konsortium).length), name: T("eig.zKonsortium") },
      { wert: String(mitKonzern.length), name: T("eig.zKonzern"), klasse: "betont" },
      { wert: String(nurKonzern.length), name: T("eig.zNurKonzern"), klasse: "betont" }
    ]));

    const zwei = el("div", "zwei");
    // Links: die häufigsten Eigner in der Auswahl
    const je = new Map();
    for (const k of kabel) for (const e of k.eigner) je.set(e, (je.get(e) || 0) + 1);
    const oben = [...je.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 12);
    const links = el("div", "spalte");
    links.append(el("h3", "", T("eig.haeufigste")));
    for (const [name, zahl] of oben) {
      const zeile = H.balken(name, String(zahl), zahl / oben[0][1], istKonzern(name) ? "var(--pink)" : "var(--blau)");
      zeile.querySelector(".name").lang = "en";
      links.append(zeile);
    }
    const legende = el("div", "land-legende");
    for (const [farbe, text] of [["--pink", T("eig.konzern")], ["--blau", T("eig.netzbetreiber")]]) {
      const s = el("span");
      s.style.setProperty("--f", "var(" + farbe + ")");
      s.append(el("i"), document.createTextNode(text));
      legende.append(s);
    }
    links.append(legende);

    // Rechts: Anteil der Kabel mit Beteiligung eines Konzerns je Jahrzehnt der Inbetriebnahme
    const rechts = el("div", "spalte");
    rechts.append(el("h3", "", T("eig.wandel")));
    const zeiten = [["–1999", 0, 1999], ["2000–2009", 2000, 2009], ["2010–2019", 2010, 2019], ["2020–", 2020, 2100]];
    for (const [name, von, bis] of zeiten) {
      const gruppe = kabel.filter(k => jahr(k) && jahr(k) >= von && jahr(k) <= bis);
      if (!gruppe.length) continue;
      const anteil = gruppe.filter(k => k.eigner.some(istKonzern)).length / gruppe.length;
      rechts.append(H.balken(name, Math.round(anteil * 100) + " % · " + gruppe.length + " " + T("eig.kabel"), anteil, "var(--pink)"));
    }
    rechts.append(el("p", "notiz", T("eig.wandelNotiz")));
    if (grossStand.anteilText) {
      const zitat = el("figure", "zitat");
      zitat.append(el("blockquote", "", L(grossStand.anteilText)));
      const unter = el("figcaption");
      unter.append(H.verweis(grossStand.anteilQuelle.url, grossStand.anteilQuelle.name));
      zitat.append(unter);
      rechts.append(zitat);
    }
    zwei.append(links, rechts);
    abschnitt.append(zwei);
    return abschnitt;
  }

  function grossBauen() {
    const abschnitt = el("section", "abschnitt");
    abschnitt.id = "grosskabel";
    abschnitt.append(el("h2", "", T("eig.grossTitel")), el("p", "land-text", T("eig.grossText")));
    const raster = el("div", "drohungen");
    for (const g of [...gross].sort((a, b) => b.angekuendigt.localeCompare(a.angekuendigt))) {
      const karte = el("article", "drohung grosskabel");
      const kopf = el("div", "drohung-kopf");
      kopf.append(el("time", "", H.datumText(g.angekuendigt)), el("span", "schild " + (g.stand === "betrieb" ? "rechtskraeftig" : "leise"), T("eig.stand." + g.stand)));
      const name = H.eigenname("h3", g.name);
      const angaben = el("dl", "profil-angaben");
      const zeile = (titel, wert) => {
        if (!wert) return;
        angaben.append(el("dt", "", titel), el("dd", "", wert));
      };
      zeile(T("eig.eigner"), g.eigner.join(", "));
      zeile(T("eig.weg"), L(g.weg));
      zeile(T("eig.laenge"), g.laengeKm ? H.zahlText(g.laengeKm) + " km" : "");
      zeile(T("eig.betrieb"), g.inBetrieb ? H.datumText(g.inBetrieb) : "");
      karte.append(kopf, name, el("p", "drohung-inhalt", L(g.text)), angaben, H.quellenliste(g.quellen));
      raster.append(karte);
    }
    abschnitt.append(raster, H.grenze(T("eig.grenze")));
    return abschnitt;
  }

  function bauen() {
    const teile = [eigentumBauen()];
    if (gross.length) teile.push(grossBauen());
    ziel.replaceChildren(...teile);
  }

  document.addEventListener("sprachwechsel", bauen);
  bauen();
})();
