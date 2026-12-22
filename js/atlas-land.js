// Atlas, Baustein „Dein Land im Netz“: alles, was diese Website zu einem Land belegt hat: Kabel der Auswahl,
// Anlandeorte, Internet-Knoten und betroffene Störfälle, dazu belegte Einzelwerte zu Inseln aus einer Studie.
// Keine Gesamtzahl je Land: Eine freie, vollständige Quelle dafür gibt es nicht (Recherche vom 30.11.2026).
// Die Auswahl steht in der Adresse (#land=DE). Braucht js/atlas.js, js/stoerfaelle.js und daten/inseln.js.
(() => {
  "use strict";
  const { T, L, el } = window.Rahmen;
  const H = window.Hilfen;
  const Klang = window.Klang;
  const A = window.Atlas;
  const S = window.Stoerfaelle;
  const inseln = window.NETZ_INSELN || [];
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
    return { kabel, orte, knoten, faelle };
  }

  function bauen(ziel) {
    const kopfPlatz = el("div", "land-kopf");
    const kartenPlatz = el("div", "land-karte");
    const listenPlatz = el("div", "land-listen");
    let karte = null;

    const wahl = H.auswahl(T("lnd.land"), laender.map(k => ({ wert: k, text: H.landName(k) })).sort((a, b) => a.text.localeCompare(b.text)), land, wert => {
      land = wert;
      zeigen(true);
      Klang.doppelton();
      H.adresseSetzen("land", wert);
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
      const titel = el("h2", "", H.landName(land));
      const zusatz = stillgelegt ? el("p", "notiz", stillgelegt + " " + T("lnd.stillgelegt")) : "";
      kopfPlatz.replaceChildren(titel, zahlen, zusatz);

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
        li.append(H.eigenname("span", o.name), el("small", "", o.kabel.length + " " + T("lnd.kabel")));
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

      karte.setzen({ kabel: d.kabel, knoten: d.knoten });
      const punkte = [...d.orte.map(o => [o.lat, o.lon]), ...d.knoten.map(k => [k.lat, k.lon])];
      if (punkte.length) karte.einpassen(punkte.length > 1 ? punkte : [punkte[0], [punkte[0][0] + 6, punkte[0][1] + 8]]);
      if (vonHand) kopfPlatz.scrollIntoView({ block: "nearest" });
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
    mitte.append(kartenPlatz, listenPlatz);
    ziel.replaceChildren(oben, kopfPlatz, mitte, inselnBauen(), H.grenze(T("lnd.grenze")));
    karte = window.Karte.bauen(kartenPlatz, { kabel: [], knoten: [], hoch: 0.8, beiWahl: (art, id) => {
      if (art === "kabel") window.location.href = window.Rahmen.adresseVon("kabel.html#" + id);
      if (art === "knoten") window.location.href = window.Rahmen.adresseVon("knoten.html#ixp=" + id);
    } });
    zeigen(false);
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.land = { bauen };
})();
