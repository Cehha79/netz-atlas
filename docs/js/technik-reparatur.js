// Technik, Baustein „Reparatur und Lebenslauf“: wie ein Kabelschaden behoben wird (Phasen mit Dauer), warum es länger
// dauert als früher, woran Kabel brechen und wie lange ein Kabel von der Planung bis zur Bergung lebt.
// Braucht js/rahmen.js und js/hilfen.js. Quelle: DOKU/Claude Ausgabe/Recherche Eigentum Umwege Reparatur 2026-11-30.md
(() => {
  "use strict";
  const { T, el } = window.Rahmen;
  const H = window.Hilfen;
  const IAB = { name: "ITU / ICPC: International Advisory Body on Submarine Cable Resilience, Report of the Working Groups (10.07.2026)", url: "https://www.itu.int/digital-resilience/submarine-cables/wp-content/uploads/sites/2/2026/07/IAB-Publication-2026.pdf", datum: "2026-07-10" };
  const ICPC = { name: "ICPC: Media enquiries, Fakten zu Seekabeln (20.05.2026)", url: "https://www.iscpc.org/news/media-enquiries/", datum: "2026-05-20" };
  const YEO = { name: "Yeo u. a.: Hazards and resilience of subsea telecommunications connections for small islands, IJDRR 142 (2026), CC BY 4.0", url: "https://doi.org/10.1016/j.ijdrr.2026.106213", datum: "2026-05-19" };
  const UNEP = { name: "ICPC / UNEP-WCMC: Submarine Cables and the Oceans (2009)", url: "https://digitallibrary.un.org/record/681380/files/ICPC_UNEP_Cables.pdf", datum: "2009" };
  const SUBCOM = { name: "SubCom: IRIS marine installation (23.05.2022)", url: "https://www.subcom.com/documents/2022/Farice_IRIS_Marine_Installation_SubCom_23MAY2022.pdf", datum: "2022-05-23" };
  const CIENA = { name: "Ciena: SEA-ME-WE 4 enhanced connectivity (11.03.2024)", url: "https://www.ciena.com/about/newsroom/press-releases/sea-me-we-4-enables-global-digitalization-with-enhanced-connectivity-powered-by-ciena", datum: "2024-03-11" };
  const CLARE = { name: "Clare u. a.: Journal of Environmental Management 396 (2025) 127962", url: "https://doi.org/10.1016/j.jenvman.2025.127962", datum: "2025" };
  // Phasen einer Reparatur in Tagen (von, bis) laut IAB-Bericht 2026
  const PHASEN = [["orten", 1, 3], ["mobilisieren", 3, 5], ["anfahrt", 2, 5], ["bergen", 0.5, 3], ["spleissen", 1, 3], ["ablegen", 1, 2], ["testen", 0.2, 1]];
  // Ursachen laut Yeo u. a. 2026, Prozent
  const URSACHEN = [["fischerei", 43.6, "--rot"], ["unbekannt", 19, "--tinte-3"], ["anker", 16.8, "--orange"], ["dritte", 10.2, "--gelb"], ["natur", 5.2, "--tuerkis"], ["scheuern", 4.4, "--blau"], ["baggern", 0.8, "--violett"]];
  // Lebenslauf eines Kabels über einen Ozean in Monaten (von, bis)
  const LEBEN = [["planung", 3, 6], ["genehmigung", 6, 12], ["fertigung", 6, 9], ["transport", 1, 2], ["verlegung", 3, 6]];

  function bauen(ziel) {
    const zahlen = H.zahlen([
      { wert: "≈ 70", name: T("rep.zSchiffe") },
      { wert: "20–25", name: T("rep.zFest") },
      { wert: "150–200", name: T("rep.zFehler") },
      { wert: "> 50", name: T("rep.zTage"), klasse: "betont" }
    ]);

    const ablauf = el("ol", "phasen");
    const langste = Math.max(...PHASEN.map(p => p[2]));
    for (const [id, von, bis] of PHASEN) {
      const li = el("li");
      const kopf = el("div", "phase-kopf");
      kopf.append(el("b", "", T("rep.p." + id)), el("span", "zahl", (von < 1 ? T("rep.stunden") : H.zahlText(von)) + "–" + H.zahlText(bis) + " " + T("rep.tage")));
      const spur = el("span", "phase-spur");
      const balken = el("i");
      balken.style.left = (von / langste * 100) + "%";
      balken.style.width = Math.max(2, (bis - von) / langste * 100) + "%";
      spur.append(balken);
      li.append(kopf, el("p", "", T("rep.pt." + id)), spur);
      ablauf.append(li);
    }

    const ursachen = el("div", "spalte");
    for (const [id, anteil, farbe] of URSACHEN) ursachen.append(H.balken(T("rep.u." + id), H.zahlText(anteil, 1) + " %", anteil / 43.6, "var(" + farbe + ")"));
    ursachen.append(el("p", "notiz", T("rep.ursachenNotiz")));

    const leben = el("div", "spalte");
    const gesamt = LEBEN.reduce((s, p) => s + p[2], 0);
    let start = 0;
    for (const [id, von, bis] of LEBEN) {
      const zeile = el("div", "leben-zeile");
      const spur = el("span", "phase-spur");
      const balken = el("i");
      balken.style.left = (start / gesamt * 100) + "%";
      balken.style.width = (bis / gesamt * 100) + "%";
      spur.append(balken);
      zeile.append(el("b", "", T("rep.l." + id)), spur, el("span", "zahl", H.zahlText(von) + "–" + H.zahlText(bis) + " " + T("rep.monate")));
      leben.append(zeile);
      start += bis;
    }
    leben.append(el("p", "notiz", T("rep.lebenNotiz")));

    const fakten = el("dl", "profil-angaben");
    for (const id of ["durchmesser", "eingraben", "tempo", "auslegung", "aufruesten", "bergung", "kosten", "schiff"]) fakten.append(el("dt", "", T("rep.f." + id)), el("dd", "", T("rep.fw." + id)));

    ziel.replaceChildren(
      zahlen,
      H.erklaerung(T("rep.ablaufTitel"), T("rep.ablaufText")), ablauf,
      H.erklaerung(T("rep.ursachenTitel"), T("rep.ursachenText")), ursachen,
      H.erklaerung(T("rep.lebenTitel"), T("rep.lebenText")), leben,
      H.erklaerung(T("rep.faktenTitel"), T("rep.faktenText")), fakten,
      H.quellenliste([IAB, ICPC, YEO, UNEP, SUBCOM, CIENA, CLARE]),
      H.grenze(T("rep.grenze")));
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.reparatur = { bauen };
})();
