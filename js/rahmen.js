// Baut auf jeder Seite den gemeinsamen Rahmen: Seitenleiste, Kopfzeile, Überschrift und Fußzeile.
// Steuert außerdem Sprache, Klang und Bewegung. Die Inhalte kommen aus js/texte.js und js/bereiche.js.
(() => {
  "use strict";

  const texte = window.NETZ_TEXTE || {};
  const bereiche = window.NETZ_BEREICHE || [];
  const Klang = window.Klang;
  const sprachen = ["de", "en", "tr"];
  const $ = id => document.getElementById(id);
  // Die Seite gehört zu einem der neun Bereiche oder ist eine Nebenseite ohne Platz in der Leiste.
  const nebenseiten = window.NETZ_NEBENSEITEN || [];
  const bereich = [...bereiche, ...nebenseiten].find(eintrag => eintrag.id === document.body.dataset.bereich) || bereiche[0];
  // Die Farbe des Bereichs hängt in css/mosaik.css an dieser Kennung; am html-Element kann Rahmen.farbe("f") sie lesen.
  document.documentElement.dataset.bereich = bereich.id;
  const leistengruppen = window.NETZ_LEISTENGRUPPEN || [];
  // Eine Nebenseite kann zu einem Bereich gehören (eltern); die Leiste kennzeichnet dann diesen.
  const leistenBereich = bereiche.find(eintrag => eintrag.id === bereich.eltern) || bereich;
  // Gebaute Seiten (werkzeuge/bauen.mjs) liegen in einem Ordner je Sprache und nennen die Sprache
  // am html-Element. Gemeinsame Dateien liegen dann eine Ebene höher.
  const gebaut = sprachen.includes(document.documentElement.dataset.sprache);
  const wurzel = gebaut ? "../" : "";
  // Einzelne Kabel, Knoten und Störfälle haben in der gebauten Fassung eine eigene Datei mit diesem Anfang.
  const EINZELSEITEN = { ixp: "ixp-", faelle: "stoerfall-", land: "land-" };
  const versionsangabe = document.querySelector('meta[name="site-version"]');
  const seitenversion = versionsangabe ? versionsangabe.content : "";

  // Einstellungen liegen im Browserspeicher. Ist er gesperrt, bleibt die Seite trotzdem bedienbar.
  function lesen(schluessel) {
    try {
      return localStorage.getItem(schluessel);
    } catch (_) {
      return null;
    }
  }

  function merken(schluessel, wert) {
    try {
      localStorage.setItem(schluessel, wert);
    } catch (_) {
      return;
    }
  }

  // Die Sprache kommt bei gebauten Seiten aus dem Ordner, sonst aus der Adresse (?lang=tr), sonst
  // aus dem Speicher, sonst ist sie Deutsch.
  const adressSprache = new URLSearchParams(window.location.search).get("lang");
  const gespeicherteSprache = lesen("netzatlas-lang");
  const gespeicherteBewegung = lesen("netzatlas-bewegung");
  let sprache = gebaut ? document.documentElement.dataset.sprache : sprachen.includes(adressSprache) ? adressSprache : sprachen.includes(gespeicherteSprache) ? gespeicherteSprache : "de";
  if (gebaut || sprachen.includes(adressSprache)) merken("netzatlas-lang", sprache);
  // Eine gebaute Seite trägt den fertigen Inhalt schon im HTML, damit Suchmaschinen ihn lesen
  // können. Die Skripte bauen ihn neu auf; vorher werden die vorbereiteten Plätze geleert.
  if (gebaut) {
    for (const platz of document.querySelectorAll("#leiste, #kopf, #fuss, #inhalt > .stapel[id]")) platz.replaceChildren();
    for (const alt of document.querySelectorAll("body > .sprung, .titel > .kennzahlen")) alt.remove();
  }
  let bewegung = gespeicherteBewegung === "an" || (gespeicherteBewegung !== "aus" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // T liest einen Text der Oberfläche nach seinem Schlüssel, L liest ein Feld mit den drei Sprachen.
  const T = schluessel => {
    const eintrag = texte[schluessel];
    return eintrag ? eintrag[sprache] || eintrag.de : schluessel;
  };
  const L = wert => {
    if (typeof wert === "string") return wert;
    return wert ? wert[sprache] || wert.de || "" : "";
  };

  // Baut ein Element mit Klasse und Text. Text wird nie als HTML gelesen.
  function el(marke, klasse, text) {
    const knoten = document.createElement(marke);
    if (klasse) knoten.className = klasse;
    if (text !== undefined) knoten.textContent = text;
    return knoten;
  }

  // Baut eine Tafel: Kasten mit Titel und optionalem Zusatz rechts.
  function tafel(titel, zusatz) {
    const kasten = el("section", "tafel");
    const kopf = el("h2", "", titel);
    if (zusatz) kopf.append(el("small", "", zusatz));
    kasten.append(kopf);
    return kasten;
  }

  // Übersetzt eine Adresse der Quellseiten (kabel.html#marea) in die Datei der gebauten Fassung (kabel-marea.html).
  function gebauteAdresse(adresse) {
    const [datei, stelle] = adresse.split("#");
    const eintrag = bereiche.find(kandidat => kandidat.datei === datei);
    if (!stelle || !eintrag) return adresse;
    const [kennung, wahl] = decodeURIComponent(stelle).split("=");
    if (eintrag.bausteine.some(baustein => baustein.anker === kennung)) return adresse;
    if (eintrag.id === "kabel") return "kabel-" + kennung + ".html";
    if (wahl && EINZELSEITEN[kennung]) return EINZELSEITEN[kennung] + wahl.toLowerCase() + ".html";
    const nummer = eintrag.bausteine.filter(baustein => baustein.id).findIndex(baustein => baustein.id === kennung);
    if (nummer < 0) return adresse;
    return (nummer === 0 ? datei : datei.replace(".html", "-" + kennung + ".html")) + (wahl ? "#" + stelle : "");
  }
  const adresseVon = adresse => gebaut ? gebauteAdresse(adresse) : adresse;

  // Was gerade gewählt ist: die Stelle nach dem # in der Adresse, auf einer gebauten Einzelseite sonst
  // die Angabe am html-Element.
  const auswahl = () => decodeURIComponent(window.location.hash.slice(1)) || (gebaut ? document.documentElement.dataset.auswahl || "" : "");

  // Schreibt die Auswahl in die Adresse, ohne die Seite neu zu laden.
  function auswahlSetzen(stelle) {
    try {
      window.history.replaceState(null, "", gebaut ? gebauteAdresse(bereich.datei + "#" + stelle) : "#" + stelle);
    } catch (_) {
      return;
    }
    if (gebaut) document.documentElement.dataset.auswahl = stelle;
  }

  // Adresse eines Unterpunkts: Sprungziel (anker) oder Baustein mit Reiter auf der Seite des Bereichs.
  function bausteinAdresse(eintrag, baustein) {
    return adresseVon(eintrag.datei + "#" + (baustein.anker || baustein.id));
  }

  // Seitenleiste: Bereiche in Gruppen, jeder mit Punkt, und wo es einen Bestand gibt (Kabel, Knoten, Störfälle), mit dessen Zahl.
  // Der Bereich der Seite zeigt darunter seine Bausteine.
  function leisteBauen() {
    const leiste = $("leiste");
    leiste.setAttribute("aria-label", T("nav.seitennavigation"));
    const marke = el("a", "marke");
    marke.href = "index.html";
    const zeichen = el("i");
    zeichen.setAttribute("aria-hidden", "true");
    zeichen.append(el("b"), el("b"), el("b"), el("b"));
    marke.append(zeichen, el("span", "", "Netz-Atlas"));
    const gruppen = leistengruppen.map(gruppe => {
      const nav = el("nav", "gruppe");
      nav.setAttribute("aria-label", T("nav." + gruppe));
      nav.append(el("p", "gruppe-titel", T("nav." + gruppe)));
      for (const eintrag of bereiche.filter(kandidat => kandidat.gruppe === gruppe)) {
        const link = el("a");
        link.href = eintrag.datei;
        link.dataset.bereich = eintrag.id;
        if (eintrag === leistenBereich) link.setAttribute("aria-current", eintrag === bereich ? "page" : "true");
        link.append(el("i", "punkt"), el("span", "", L(eintrag.name)));
        if (eintrag.umfang) link.append(el("em", "", String(eintrag.umfang)));
        link.addEventListener("mouseenter", () => Klang.ton(660, 0.2, 0.04));
        nav.append(link);
        const unterpunkte = eintrag === leistenBereich ? eintrag.bausteine.filter(baustein => baustein.id || baustein.anker) : [];
        if (!unterpunkte.length) continue;
        const unter = el("div", "unter");
        for (const baustein of unterpunkte) {
          const zeile = el("a", "", L(baustein.name));
          zeile.href = bausteinAdresse(eintrag, baustein);
          zeile.dataset.baustein = baustein.id || baustein.anker;
          unter.append(zeile);
        }
        nav.append(unter);
      }
      return nav;
    });
    leiste.replaceChildren(marke, ...gruppen, el("div", "leiste-fuss", T("marke.projekt")));
    unterpunkt(gewaehlterBaustein);
  }

  // Kennzeichnet in der Leiste den Baustein, der gerade gezeigt wird (js/reiter.js meldet ihn).
  let gewaehlterBaustein = "";
  function unterpunkt(kennung) {
    gewaehlterBaustein = kennung;
    for (const zeile of document.querySelectorAll("#leiste .unter a")) {
      if (zeile.dataset.baustein === kennung) zeile.setAttribute("aria-current", "true");
      else zeile.removeAttribute("aria-current");
    }
  }

  function klangKnopfBeschriften(knopf) {
    knopf.textContent = Klang.istAn() ? T("kopf.klangAn") : T("kopf.klangAus");
    knopf.setAttribute("aria-pressed", String(Klang.istAn()));
  }

  function bewegungKnopfBeschriften(knopf) {
    knopf.textContent = bewegung ? T("kopf.bewegungAn") : T("kopf.bewegungAus");
    knopf.setAttribute("aria-pressed", String(bewegung));
  }

  function kopfBauen() {
    const pfad = el("div", "pfad");
    pfad.append(document.createTextNode("Netz-Atlas · "));
    if (leistenBereich !== bereich) {
      const eltern = el("a", "", L(leistenBereich.name));
      eltern.href = leistenBereich.datei;
      pfad.append(eltern, document.createTextNode(" · "));
    }
    pfad.append(el("b", "", L(bereich.name)));

    const sprachwahl = el("div", "sprachwahl");
    sprachwahl.setAttribute("role", "group");
    sprachwahl.setAttribute("aria-label", T("kopf.sprache"));
    for (const kennung of sprachen) {
      const knopf = el("button", "", kennung.toUpperCase());
      knopf.type = "button";
      knopf.lang = kennung;
      knopf.setAttribute("aria-pressed", String(kennung === sprache));
      knopf.addEventListener("click", () => spracheSetzen(kennung));
      sprachwahl.append(knopf);
    }

    const klangKnopf = el("button");
    klangKnopf.type = "button";
    klangKnopfBeschriften(klangKnopf);
    klangKnopf.addEventListener("click", () => {
      Klang.schalten();
      klangKnopfBeschriften(klangKnopf);
      Klang.doppelton();
    });

    const bewegungKnopf = el("button");
    bewegungKnopf.type = "button";
    bewegungKnopfBeschriften(bewegungKnopf);
    bewegungKnopf.addEventListener("click", () => {
      bewegungSetzen(!bewegung);
      bewegungKnopfBeschriften(bewegungKnopf);
      Klang.ton(bewegung ? 990 : 660, 0.4);
    });

    const schalter = el("div", "schalter");
    schalter.append(sprachwahl, klangKnopf, bewegungKnopf);
    $("kopf").replaceChildren(pfad, schalter);
  }

  function titelBauen() {
    document.documentElement.lang = sprache;
    document.title = bereich.id === "start" ? "Netz-Atlas · " + L(bereich.titel) + " " + L(bereich.akzent) : L(bereich.name) + " · Netz-Atlas";
    const beschreibung = document.querySelector('meta[name="description"]');
    if (beschreibung) beschreibung.content = L(bereich.text);
    $("seitentitel").replaceChildren(document.createTextNode(L(bereich.titel) + " "), el("span", "", L(bereich.akzent)));
    $("seitentext").textContent = L(bereich.text);
  }

  // Seite eines einzelnen Kabels, Knotens oder Störfalls: Überschrift, Vorspann, Titel und Beschreibung nennen ihn.
  function eintragNennen(titel, vorspann, text) {
    document.title = titel + " · Netz-Atlas";
    const beschreibung = document.querySelector('meta[name="description"]');
    if (beschreibung) beschreibung.content = text.length > 300 ? text.slice(0, text.lastIndexOf(" ", 297)) + " …" : text;
    $("seitentitel").textContent = titel;
    $("seitentext").textContent = vorspann;
  }

  function fussBauen() {
    const angabe = el("span", "", "Netz-Atlas · " + T("fuss.version") + " " + seitenversion);
    const nav = el("nav");
    nav.setAttribute("aria-label", T("fuss.verweise"));
    const verweise = [
      ["fuss.datenschutz", "datenschutz.html"],
      ["fuss.impressum", "https://mika-tec.com/impressum.html"],
      ["fuss.kontakt", "https://mika-tec.com/kontakt.html"],
      ["fuss.feedback", "mailto:info@mika-tec.com?subject=Feedback%20zu%20Netz-Atlas"],
      ["fuss.spenden", "https://paypal.me/mikatec"],
      ["", "https://www.mika-tec.com"]
    ];
    for (const [schluessel, adresse] of verweise) {
      const link = el("a", "", schluessel ? T(schluessel) : "MikaTec");
      link.href = adresse;
      // Der Firmenname bleibt auch in türkischer Großschreibung unverändert.
      if (!schluessel) link.lang = "de";
      // Nur Verweise auf fremde Websites öffnen ein neues Fenster.
      if (adresse.startsWith("https://")) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      nav.append(link);
    }
    $("fuss").replaceChildren(angabe, nav);
  }

  const sprung = el("a", "sprung");
  sprung.href = "#inhalt";
  document.body.prepend(sprung);

  function allesBauen() {
    sprung.textContent = T("nav.sprung");
    leisteBauen();
    kopfBauen();
    titelBauen();
    fussBauen();
  }

  function spracheSetzen(kennung) {
    if (!sprachen.includes(kennung) || kennung === sprache) return;
    // Gebaute Seiten wechseln die Sprache über die Adresse: dieselbe Seite im Nachbarordner.
    if (gebaut) {
      window.location.href = "../" + kennung + "/" + (window.location.pathname.split("/").pop() || "index.html") + window.location.hash;
      return;
    }
    sprache = kennung;
    merken("netzatlas-lang", sprache);
    allesBauen();
    const knopf = document.querySelector('.sprachwahl button[lang="' + sprache + '"]');
    if (knopf) knopf.focus();
    Klang.ton(880, 0.4);
    document.dispatchEvent(new CustomEvent("sprachwechsel", { detail: { sprache } }));
  }

  function bewegungSetzen(wert) {
    bewegung = wert;
    merken("netzatlas-bewegung", bewegung ? "an" : "aus");
    document.documentElement.classList.toggle("ruhig", !bewegung);
    document.dispatchEvent(new CustomEvent("bewegungswechsel", { detail: { bewegung } }));
  }

  // Schnittstelle für die Skripte der einzelnen Seiten.
  window.Rahmen = {
    T,
    L,
    el,
    tafel,
    unterpunkt,
    bereich,
    wurzel,
    gebaut,
    gebauteAdresse,
    adresseVon,
    auswahl,
    auswahlSetzen,
    eintragNennen,
    // Liest eine Farbe aus den Grundwerten der Gestaltung, damit Schaubilder dem hellen und dem
    // dunklen Thema folgen.
    farbe: name => window.getComputedStyle(document.documentElement).getPropertyValue("--" + name).trim(),
    sprache: () => sprache,
    bewegung: () => bewegung
  };

  window.addEventListener("error", ereignis => {
    document.documentElement.setAttribute("data-fehler", ereignis.message || "Fehler");
  });

  document.documentElement.classList.toggle("ruhig", !bewegung);
  allesBauen();

  // Besucherzähler GoatCounter: ohne Cookies, nur auf der öffentlichen Website, nie in lokalen Vorschauen.
  const zaehlerName = "netz";
  const lokal = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
  if (["http:", "https:"].includes(window.location.protocol) && !lokal) {
    const zaehler = document.createElement("script");
    zaehler.async = true;
    zaehler.src = "https://gc.zgo.at/count.js";
    zaehler.setAttribute("data-goatcounter", "https://" + zaehlerName + ".goatcounter.com/count");
    document.body.appendChild(zaehler);
  }
})();
