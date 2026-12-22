// Technik, Baustein „Umwege“: Wege zwischen Europa und Asien, die das Rote Meer und Russland meiden, vor allem der
// Mittlere Korridor über das Kaspische Meer und Landwege über die Türkei. Schematisch, nicht als Karte.
// Braucht js/rahmen.js und js/hilfen.js. Quelle: DOKU/Claude Ausgabe/Recherche Eigentum Umwege Reparatur 2026-11-30.md
(() => {
  "use strict";
  const { T, el } = window.Rahmen;
  const H = window.Hilfen;
  const STAND = "2026-11-30";
  // Korridore als Ketten aus Orten und Abschnitten; art: see oder land; stand: betrieb, eroeffnet, geplant.
  const KORRIDORE = [
    { id: "rotes", farbe: "--rot", kette: ["Marseille", ["see", "rotesMeer", "betrieb"], "Mumbai"] },
    { id: "mitte", farbe: "--gruen", kette: ["Aktau", ["see", "kaspi", "eroeffnet"], "Sumqayıt", ["land", "kaukasus", "betrieb"], "Poti", ["see", "schwarz", "betrieb"], "Balchik"] },
    { id: "tuerkei", farbe: "--gelb", kette: ["Georgien", ["land", "tanap", "betrieb"], "Griechenland"] },
    { id: "golf", farbe: "--orange", kette: ["Fujairah", ["see", "worldlinkSee", "geplant"], "Faw", ["land", "worldlinkLand", "geplant"], "Türkei"] }
  ];
  const PROJEKTE = [
    ["Trans-Caspian (CaspiLink)", "Sumqayıt – Aktau", "380 km", "eroeffnet", "Akorda: Launch of Trans-Caspian fiber-optic line (15.10.2026)", "https://akorda.kz/en/kassym-jomart-tokayev-and-ilham-aliyev-participate-in-launch-of-trans-caspian-fiber-optic-line-1594542"],
    ["Caucasus Cable System", "Poti – Balchik", "–", "betrieb", "EU Global Gateway: Black Sea digital connectivity", "https://international-partnerships.ec.europa.eu/policies/global-gateway/black-sea-digital-connectivity-submarine-digital-cable_en"],
    ["Black Sea Submarine Cable", "Anaklia – Constanța", "–", "geplant", "World Bank: Black Sea submarine cable project (21.05.2024)", "https://www.worldbank.org/en/news/press-release/2024/05/21/world-bank-approves-35-million-investment-for-black-sea-submarine-cable-project-preparatory-activities"],
    ["Kardesa (Vodafone)", "BG, TR, GE, UA", "–", "geplant", "Vodafone: new submarine cable system across the Black Sea (20.10.2025)", "https://www.vodafone.com/news/technology/vodafone-group-and-vodafone-ukraine-to-build-new-submarine-cable-system-across-the-black-sea"],
    ["SOCAR Fiber (TANAP)", "GE/TR – TR/GR", "1.850 km", "betrieb", "SOCAR Türkiye: agreement with EXA Infrastructure (09.01.2025)", "https://socar.com.tr/press-release/strategic-agreement-signed-between-socar-fiber-and-exa-infrastructure"],
    ["WorldLink", "VAE – Faw – Türkei", "–", "geplant", "Daily Sabah: Iraqi-Emirati consortium plans data cable (02/2026)", "https://www.dailysabah.com/business/economy/iraqi-emirati-consortium-plans-700m-data-cable-to-link-uae-to-turkiye"]
  ];
  const STANDFARBE = { betrieb: "--gruen", eroeffnet: "--tuerkis", geplant: "--tinte-3" };

  function bauen(ziel) {
    const korridore = el("div", "korridore");
    for (const k of KORRIDORE) {
      const karte = el("article", "korridor");
      karte.style.setProperty("--f", "var(" + k.farbe + ")");
      karte.append(el("h3", "", T("umw.k." + k.id)), el("p", "land-text", T("umw.t." + k.id)));
      const kette = el("div", "kette");
      for (const glied of k.kette) {
        if (typeof glied === "string") {
          kette.append(el("b", "kette-ort", glied));
          continue;
        }
        const [art, name, stand] = glied;
        const stueck = el("span", "kette-stueck " + art);
        stueck.style.setProperty("--s", "var(" + STANDFARBE[stand] + ")");
        stueck.append(el("i"), el("span", "", T("umw.s." + name)), el("small", "", T("umw.art." + art) + " · " + T("umw.stand." + stand)));
        kette.append(stueck);
      }
      karte.append(kette);
      korridore.append(karte);
    }
    const tabelle = H.tabelle("schmal", [T("umw.projekt"), T("umw.wo"), T("umw.laenge"), T("umw.standTitel")],
      PROJEKTE.map(([name, wo, laenge, stand]) => ({ zellen: [H.eigenname("span", name), wo, laenge, T("umw.stand." + stand)] })));
    ziel.replaceChildren(
      H.erklaerung(T("umw.warumTitel"), T("umw.warumText")), korridore,
      el("h3", "", T("umw.projekte")), tabelle,
      H.quellenliste(PROJEKTE.map(p => ({ name: p[4], url: p[5], datum: STAND }))),
      H.grenze(T("umw.grenze")));
  }

  window.NETZ_SCHAUBILDER = window.NETZ_SCHAUBILDER || {};
  window.NETZ_SCHAUBILDER.umwege = { bauen };
})();
