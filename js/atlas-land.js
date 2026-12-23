// Atlas, Baustein „Dein Land im Netz“: alles, was diese Website zu einem Land belegt hat: Kabel der Auswahl,
// Anlandeorte, Internet-Knoten und betroffene Störfälle, dazu belegte Einzelwerte zu Inseln aus einer Studie.
// Keine Gesamtzahl je Land: Eine freie, vollständige Quelle dafür gibt es nicht (Recherche vom 30.11.2026).
// Dazu Länder an denselben Kabeln, ein Fall für „Kapp das Kabel“ und, wo gepflegt, belegte Besonderheiten.
// Die Auswahl steht in der Adresse (#land=DE); gebaut hat jedes Land eine eigene Seite (land-de.html).
// Braucht js/atlas.js, js/stoerfaelle.js, daten/inseln.js und daten/laender.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const Klang = window.Klang;
  const A = window.Atlas;
  const S = window.Stoerfaelle;
  const inseln = window.NETZ_INSELN || [];
  const besonderes = window.NETZ_LAENDER || {};
  const inselStand = window.NETZ_INSELN_STAND || {};
  if (!A.kabel.length) return;

  const GEBIETSFARBE = { atlantik: "--blau", pazifik: "--violett", mittelmeer: "--orange", "europa-asien": "--gelb", afrika: "--tuerkis", indik: "--pink", asien: "--rot", "nord-ostsee": "--gruen", arktis: "--tinte" };
  const farbeVon = gebiet => "var(" + (GEBIETSFARBE[gebiet] || "--tinte") + ")";
  const klein = text => String(text || "").toLowerCase().replace(/[^a-z0-9]/g, "");

  // Alle Länder, zu denen die Website etwas belegt hat: Anlandeorte der Kabel und Standorte der Knoten.
  const laender = [...new Set([...A.kabel.flatMap(k => k.orte.map(o => o.land)), ...A.knoten.map(k => k.land)])];
  const vorschlag = () => ({ de: "DE", tr: "TR", en: "GB" })[window.Rahmen.sprache()] || "DE";
  const ausAdresse = H.adressWahl("land");
  let land = laender.includes(ausAdresse) ? ausAdresse : vorschlag();

  // Was zu einem Land gehört.
  function sammeln(kennung) {
    const kabel = A.kabel.filter(k => k.orte.some(o => o.land === kennung));
    const orte = A.orte.filter(o => o.land === kennung).sort((a, b) => b.kabel.length - a.kabel.length || a.name.localeCompare(b.name));
    const knoten = A.knoten.filter(k => k.land === kennung);
    const namen = new Set(kabel.map(k => klein(k.name)));
    const faelle = S.liste.filter(f => (f.kabel || []).some(name => namen.has(klein(name))));
    // Andere Länder an denselben Kabeln in Betrieb, mit der Zahl gemeinsamer Kabel.
    const partner = new Map();
    for (const k of kabel) if (k.status === "betrieb") for (const l of new Set(k.orte.map(o => o.land))) if (l !== kennung) partner.set(l, (partner.get(l) || 0) + 1);
    // Schnitte für „Kapp das Kabel“: jeder Abschnitt in Betrieb, der dieses Land mit einem anderen verbindet.
    const schnitte = kabel.filter(k => k.status === "betrieb").flatMap(k => k.orte.slice(1).map((o, i) => (o.land === kennung) !== (k.orte[i].land === kennung) ? k.id + "." + i + ".50" : "").filter(Boolean));
    return { kabel, orte, knoten, faelle, schnitte, partner: [...partner].sort((a, b) => b[1] - a[1] || H.landName(a[0]).localeCompare(H.landName(b[0]))) };
  }

  function landLink(kennung, zusatz) {
    const a = el("a", "land-link", H.landName(kennung));
    a.href = window.Rahmen.adresseVon("atlas.html#land=" + kennung);
    if (zusatz) a.append(el("small", "", String(zusatz)));
    return a;
  }

  // Die Seite nennt das Land in Überschrift, Titel und Beschreibung, sobald es in der Adresse steht.
  function nennen(d) {
    const name = H.landName(land);
    const eigenes = besonderes[land];
    const vorspann = T("lnd.vorspann").replace("{kabel}", d.kabel.filter(k => k.status === "betrieb").length).replace("{orte}", d.orte.length).replace("{knoten}", d.knoten.length);
    const namen = [...d.kabel, ...d.knoten].map(k => k.name).join(", ");
    window.Rahmen.eintragNennen(T("lnd.titel").replace("{land}", name), vorspann, eigenes ? L(eigenes.text) : name + ": " + vorspann + " " + namen);
  }

  function bauen(ziel) {
    const kopfPlatz = el("div", "land-kopf");
    const spalte = el("div", "land-spalte");
    const kartenPlatz = el("div", "land-karte");
    const punktePlatz = el("div", "land-punkte");
    const listenPlatz = el("div", "land-listen");
    const mehrPlatz = el("div", "land-mehr");
    let karte = null;

    const wahl = H.auswahl(T("lnd.land"), laender.map(k => ({ wert: k, text: H.landName(k) })).sort((a, b) => a.text.localeCompare(b.text)), land, wert => {
      land = wert;
      H.adresseSetzen("land", wert);
      zeigen(true);
      Klang.doppelton();
    });
    wahl.classList.add("land-wahl");

    function liste(titel, anzahl, eintraege, leer) {
      const block = el("section", "land-block");
      const kopf = el("h3", "", titel);
      kopf.append(el("small", "", String(anzahl)));
      block.append(kopf);
      if (!eintraege.length) {
        block.append(el("p", "notiz", leer));
        return block;
      }
      const ul = el("ul", "land-liste");
      for (const e of eintraege) ul.append(e);
      block.append(ul);
      return block;
    }

    function zeigen(vonHand) {
      const d = sammeln(land);
      const inBetrieb = d.kabel.filter(k => k.status === "betrieb").length;
      const geplant = d.kabel.filter(k => k.status === "geplant").length;
      const stillgelegt = d.kabel.filter(k => k.status === "stillgelegt").length;

      const zahlen = el("div", "kennzahlen");
      for (const [wert, text, farbe] of [[inBetrieb, T("lnd.zBetrieb"), "--blau"], [geplant, T("lnd.zGeplant"), "--violett"], [d.orte.length, T("lnd.zOrte"), "--tuerkis"], [d.knoten.length, T("lnd.zKnoten"), "--gelb"], [d.faelle.length, T("lnd.zFaelle"), "--rot"]]) {
        const feld = el("div", "kennzahl");
        feld.style.setProperty("--f", "var(" + farbe + ")");
        feld.append(el("b", "", String(wert)), el("span", "", text));
        zahlen.append(feld);
      }
      const genannt = H.adressWahl("land") === land;
      if (genannt) nennen(d);
      const titel = genannt ? "" : el("h2", "", H.landName(land));
      const einleitung = besonderes[land] ? el("p", "land-text", L(besonderes[land].text)) : "";
      const zusatz = stillgelegt ? el("p", "notiz", stillgelegt === 1 ? T("lnd.stillgelegtEins") : stillgelegt + " " + T("lnd.stillgelegt")) : "";
      kopfPlatz.replaceChildren(titel, einleitung, zahlen, zusatz);

      const kabelZeilen = [...d.kabel].sort((a, b) => (a.status === "betrieb" ? 0 : 1) - (b.status === "betrieb" ? 0 : 1) || a.name.localeCompare(b.name)).map(k => {
        const li = el("li");
        const a = el("a", "land-kabel");
        a.href = window.Rahmen.adresseVon("kabel.html#" + k.id);
        a.style.setProperty("--f", farbeVon(k.gebiet));
        a.append(el("i"), H.eigenname("b", k.name), el("small", "", (k.inBetrieb ? String(k.inBetrieb).slice(0, 4) : "–") + (k.status !== "betrieb" ? " · " + (k.status === "geplant" ? T("karte.geplant") : T("karte.stillgelegt")) : "")));
        li.append(a);
        return li;
      });
      const ortZeilen = d.orte.map(o => {
        const li = el("li", "land-zeile");
        li.append(H.eigenname("span", o.name), el("small", "", o.kabel.length + " " + T(o.kabel.length === 1 ? "lnd.kabelEins" : "lnd.kabel")));
        return li;
      });
      const knotenZeilen = d.knoten.map(k => {
        const li = el("li", "land-zeile");
        const a = el("a");
        a.href = window.Rahmen.adresseVon("knoten.html#ixp=" + k.id);
        a.append(H.eigenname("span", k.name));
        li.append(a, el("small", "", L(k.stadt)));
        return li;
      });
      const fallZeilen = d.faelle.map(f => {
        const li = el("li", "land-zeile");
        const a = el("a", "", L(f.titel));
        a.href = window.Rahmen.adresseVon("stoerfaelle.html#faelle=" + f.id);
        li.append(a, el("small", "", H.datumText(f.datum)));
        return li;
      });
      listenPlatz.replaceChildren(
        liste(T("lnd.kabelTitel"), d.kabel.length, kabelZeilen, T("lnd.keineKabel")),
        liste(T("lnd.orteTitel"), d.orte.length, ortZeilen, T("lnd.keineOrte")),
        liste(T("lnd.knotenTitel"), d.knoten.length, knotenZeilen, T("lnd.keineKnoten")),
        liste(T("lnd.faelleTitel"), d.faelle.length, fallZeilen, T("lnd.keineFaelle"))
      );

      punktePlatz.replaceChildren(...punkteBauen());
      spalte.classList.toggle("fest", !besonderes[land]);
      mehrPlatz.replaceChildren(...mehrBauen(d));
      karte.setzen({ kabel: d.kabel, knoten: d.knoten });
      const punkte = [...d.orte.map(o => [o.lat, o.lon]), ...d.knoten.map(k => [k.lat, k.lon])];
      if (punkte.length) karte.einpassen(punkte.length > 1 ? punkte : [punkte[0], [punkte[0][0] + 6, punkte[0][1] + 8]]);
      if (vonHand) kopfPlatz.scrollIntoView({ block: "nearest" });
    }

    // Direkt unter der Karte: die Besonderheiten des Landes, soweit gepflegt.
    function punkteBauen() {
      if (!besonderes[land]) return [];
      const kacheln = besonderes[land].punkte.map(punkt => {
        const kachel = el("section", "tafel");
        kachel.append(el("h3", "", L(punkt.titel)), el("p", "", L(punkt.text)), H.quellenliste(punkt.quellen));
        return kachel;
      });
      return [...kacheln, H.vermerk(T("allg.geprueft") + ": " + H.datumText((window.NETZ_LAENDER_STAND || {}).geprueftAm))];
    }

    // Unter Karte und Listen: „Kapp das Kabel“ für dieses Land und die Länder an denselben Kabeln.
    function mehrBauen(d) {
      const teile = [];
      if (d.schnitte.length) {
        const band = el("section", "kapp-band");
        const text = el("div");
        text.append(el("h2", "", T("lnd.kappTitel")), el("p", "", T("lnd.kappText")));
        const knopf = el("a", "knopf", T("lnd.kappKnopf"));
        knopf.href = "index.html#kappen=" + d.schnitte.join(",");
        band.append(text, knopf);
        teile.push(band);
      }
      if (d.partner.length) {
        const block = el("section", "land-block");
        block.append(el("h3", "", T("lnd.partner")), el("p", "notiz", T("lnd.partnerText")));
        const reihe = el("div", "land-links");
        for (const [kennung, zahl] of d.partner) reihe.append(landLink(kennung, zahl));
        block.append(reihe);
        teile.push(block);
      }
      return teile;
    }

    function alleLaender() {
      const block = el("section", "land-block");
      block.append(el("h3", "", T("lnd.alle")));
      const reihe = el("div", "land-links");
      for (const kennung of [...laender].sort((a, b) => H.landName(a).localeCompare(H.landName(b)))) reihe.append(landLink(kennung));
      block.append(reihe);
      return block;
    }

    // Kasten „Inseln hängen an wenigen Kabeln“: belegte Einzelwerte, Balken auf einer gemeinsamen Skala.
    function inselnBauen() {
      const block = el("section", "land-inseln");
      block.append(el("h3", "", T("lnd.inselTitel")));
      const zwei = el("div", "zwei");
      const links = el("div", "spalte");
      const mittel = el("div", "zahlen");
      for (const [wert, text, betont] of [[H.zahlText(inselStand.mittelKlein, 1), T("lnd.mittelKlein"), true], [H.zahlText(inselStand.mittelAndere, 1), T("lnd.mittelAndere"), false]]) {
        const feld = el("div", betont ? "betont" : "");
        feld.append(el("b", "", wert), el("span", "", text));
        mittel.append(feld);
      }
      links.append(el("p", "land-text", T("lnd.inselText")), mittel);
      const rechts = el("div", "spalte");
      const groesste = Math.max(...inseln.map(i => i.inBetrieb));
      const reihe = el("div", "land-balken");
      for (const i of [...inseln].sort((a, b) => a.inBetrieb - b.inBetrieb)) {
        reihe.append(H.balken(L(i.name), String(i.inBetrieb), i.inBetrieb / groesste, i.klein ? "var(--pink)" : "var(--blau)"));
      }
      const legende = el("div", "land-legende");
      for (const [farbe, text] of [["--pink", T("lnd.legKlein")], ["--blau", T("lnd.legAndere")]]) {
        const s = el("span");
        s.style.setProperty("--f", "var(" + farbe + ")");
        s.append(el("i"), document.createTextNode(text));
        legende.append(s);
      }
      rechts.append(legende, reihe);
      zwei.append(links, rechts);
      block.append(zwei, H.vermerk(T("lnd.inselVermerk")), H.quellenliste([inselStand.quelle]));
      return block;
    }

    const warnung = el("p", "hinweis land-warnung");
    warnung.append(el("b", "", T("lnd.warnTitel") + " "), document.createTextNode(T("lnd.warnText")));
    const oben = el("div", "land-oben");
    oben.append(wahl, warnung);
    const mitte = el("div", "land-mitte");
    spalte.append(kartenPlatz, punktePlatz);
    mitte.append(spalte, listenPlatz);
    ziel.replaceChildren(oben, kopfPlatz, mitte, mehrPlatz, ...(H.adressWahl("land") ? [] : [inselnBauen()]), alleLaender(), H.grenze(T("lnd.grenze")));
    karte = window.Karte.bauen(kartenPlatz, { kabel: [], knoten: [], hoch: 0.8, beiWahl: (art, id) => {
      if (art === "kabel") window.location.href = window.Rahmen.adresseVon("kabel.html#" + id);
      if (art === "knoten") window.location.href = window.Rahmen.adresseVon("knoten.html#ixp=" + id);
    } });
    zeigen(false);
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.land = { bauen };
})();
