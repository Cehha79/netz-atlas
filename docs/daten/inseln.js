// Inseln und ihre internationalen Verbindungen: einzelne veröffentlichte Werte, zitiert aus Yeo u. a. 2026
// (Open Access, CC BY 4.0). Die Autoren haben die Kabel auf der Karte von TeleGeography gezählt (Stand 2025).
// Übernommen werden nur diese Werte mit Fundstelle, keine Länderliste. Kabel zum eigenen Festland zählen mit.
// klein: true heißt, die Insel zählt im Paper zu den kleinen Inselstaaten und -gebieten (SIDS/LOS); null bei Taiwan,
// das nur im Text steht.
// mitGeplant: dieselbe Zahl einschließlich geplanter Kabel; null, wenn das Paper sie nicht nennt.
window.NETZ_INSELN_STAND = {
  geprueftAm: "2026-11-30",
  mittelKlein: 3.93,
  mittelAndere: 6.92,
  quelle: {
    name: "Yeo u. a.: Hazards and resilience of subsea telecommunications connections for small islands. International Journal of Disaster Risk Reduction 142 (2026) 106213",
    url: "https://doi.org/10.1016/j.ijdrr.2026.106213",
    datum: "2026-05-19"
  }
};

window.NETZ_INSELN = [
  { id: "tonga", name: { de: "Tonga", en: "Tonga", tr: "Tonga" }, inBetrieb: 1, mitGeplant: 2, klein: true, fundstelle: "Table 2" },
  { id: "vanuatu", name: { de: "Vanuatu", en: "Vanuatu", tr: "Vanuatu" }, inBetrieb: 1, mitGeplant: 2, klein: true, fundstelle: "Table 2" },
  { id: "palau", name: { de: "Palau", en: "Palau", tr: "Palau" }, inBetrieb: 1, mitGeplant: 2, klein: true, fundstelle: "Table 2" },
  { id: "salomonen", name: { de: "Salomonen", en: "Solomon Islands", tr: "Solomon Adaları" }, inBetrieb: 1, mitGeplant: 2, klein: true, fundstelle: "Table 2" },
  { id: "montserrat", name: { de: "Montserrat", en: "Montserrat", tr: "Montserrat" }, inBetrieb: 1, mitGeplant: 1, klein: true, fundstelle: "Table 2" },
  { id: "papua-neuguinea", name: { de: "Papua-Neuguinea", en: "Papua New Guinea", tr: "Papua Yeni Gine" }, inBetrieb: 2, mitGeplant: 3, klein: true, fundstelle: "Table 2" },
  { id: "kap-verde", name: { de: "Kap Verde", en: "Cabo Verde", tr: "Yeşil Burun Adaları" }, inBetrieb: 3, mitGeplant: 3, klein: true, fundstelle: "Table 2" },
  { id: "faeroeer", name: { de: "Färöer", en: "Faroe Islands", tr: "Faroe Adaları" }, inBetrieb: 2, mitGeplant: 2, klein: false, fundstelle: "Table 2" },
  { id: "kanaren", name: { de: "Kanarische Inseln", en: "Canary Islands", tr: "Kanarya Adaları" }, inBetrieb: 7, mitGeplant: 7, klein: false, fundstelle: "Table 2" },
  { id: "fidschi", name: { de: "Fidschi", en: "Fiji", tr: "Fiji" }, inBetrieb: 8, mitGeplant: 12, klein: true, fundstelle: "Table 2" },
  { id: "hawaii", name: { de: "Hawaii", en: "Hawaii", tr: "Hawaii" }, inBetrieb: 13, mitGeplant: 18, klein: false, fundstelle: "Table 2" },
  { id: "guam", name: { de: "Guam", en: "Guam", tr: "Guam" }, inBetrieb: 15, mitGeplant: 21, klein: true, fundstelle: "Table 2" },
  { id: "taiwan", name: { de: "Taiwan", en: "Taiwan", tr: "Tayvan" }, inBetrieb: 26, mitGeplant: null, klein: null, fundstelle: "Abschnitt 4" }
];
