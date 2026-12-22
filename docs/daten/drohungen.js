// Angedroht und behauptet: Drohungen gegen Kabel und Rechenzentren sowie Bekennungen ohne unabhängige Bestätigung.
// Strikt getrennt von den belegten Störfällen in daten/vorfaelle.js (Entscheidung vom 30.11.2026).
// art: drohung oder bekennung. folge: kein (kein Schaden belegt), moeglich (Ereignis danach, Zusammenhang nicht
// festgestellt), teils (teilweise bestätigt), bestritten (von zuständiger Stelle zurückgewiesen), unbestaetigt.
// Personen werden nur mit ihrem Amt genannt. Quelle: DOKU/Claude Ausgabe/Recherche Störfälle 2025-2026.md
window.NETZ_DROHUNGEN = [
  {
    id: "irgc-technik-2026",
    datum: "2026-03-31",
    art: "drohung",
    folge: "moeglich",
    wer: {
      de: "Revolutionsgarden (IRGC), über Telegram",
      en: "Revolutionary Guards (IRGC), via Telegram",
      tr: "Devrim Muhafızları (IRGC), Telegram üzerinden"
    },
    inhalt: {
      de: "US-Technikfirmen seien ab dem 1. April „legitime Ziele“; die Liste nennt 17 oder 18 Firmen, je nach Fassung.",
      en: "US technology companies are “legitimate targets” from 1 April; the list names 17 or 18 companies, depending on the version.",
      tr: "ABD teknoloji şirketleri 1 Nisan'dan itibaren “meşru hedef”; listede sürüme göre 17 veya 18 şirket var."
    },
    danach: {
      de: "Am 1. April bestätigte Bahrain einen Brand in der Anlage eines nicht genannten Unternehmens nach einem Angriff; laut Financial Times traf es AWS. Ein Zusammenhang ist wahrscheinlich, aber nicht festgestellt.",
      en: "On 1 April Bahrain confirmed a fire at an unnamed company's facility after an attack; according to the Financial Times AWS was hit. A link is likely but not established.",
      tr: "Bahreyn 1 Nisan'da bir saldırının ardından adı verilmeyen bir şirketin tesisinde yangın çıktığını doğruladı; Financial Times'a göre hedef AWS'ydi. Bağlantı olası, ancak saptanmadı."
    },
    quellen: [
      {
        name: "Euronews: Iran threatens Amazon, Google and Microsoft assets (01.04.2026)",
        url: "https://www.euronews.com/next/2026/04/01/enemy-technology-infrastructure-iran-threatens-amazon-google-and-microsoft-assets-in-middl",
        art: "presse"
      },
      {
        name: "The Next Web: IRGC names 18 US tech companies as targets (31.03.2026)",
        url: "https://thenextweb.com/news/iran-irgc-18-us-tech-companies-military-targets",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "tasnim-hormus-2026",
    datum: "2026-04-22",
    art: "drohung",
    folge: "kein",
    wer: {
      de: "Nachrichtenagentur Tasnim, den Revolutionsgarden nahe",
      en: "Tasnim news agency, close to the Revolutionary Guards",
      tr: "Devrim Muhafızları'na yakın Tasnim haber ajansı"
    },
    inhalt: {
      de: "Sieben Kabel durch die Straße von Hormus, darunter FALCON, AAE-1 und TGN-Gulf, seien verwundbar; es drohe eine „digitale Katastrophe“.",
      en: "Seven cables through the Strait of Hormuz, among them FALCON, AAE-1 and TGN-Gulf, are vulnerable; a “digital catastrophe” looms.",
      tr: "Hürmüz Boğazı'ndan geçen, aralarında FALCON, AAE-1 ve TGN-Gulf'un da bulunduğu yedi kablo savunmasız; bir “dijital felaket” kapıda."
    },
    danach: {
      de: "Kein Schaden belegt; Reuters schrieb am 28. April, die Kabel seien bisher verschont geblieben.",
      en: "No damage documented; on 28 April Reuters wrote that the cables had been spared so far.",
      tr: "Belgelenmiş bir hasar yok; Reuters 28 Nisan'da kabloların şimdiye kadar zarar görmediğini yazdı."
    },
    quellen: [
      {
        name: "Business Today: Iranian media flags new risk at Hormuz (23.04.2026)",
        url: "https://www.businesstoday.in/world/story/internet-the-next-collateral-iranian-media-flags-new-risk-at-hormuz-527000-2026-04-23",
        art: "presse"
      },
      {
        name: "Al-Monitor/Reuters: Hormuz digital chokepoint (28.04.2026)",
        url: "https://www.al-monitor.com/originals/2026/04/explainer-hormuz-digital-chokepoint-how-does-iran-war-threaten-subsea-cables",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "irgc-gebuehren-2026",
    datum: "2026-05-18",
    art: "drohung",
    folge: "kein",
    wer: {
      de: "Revolutionsgarden (IRGC) und ein Militärsprecher",
      en: "Revolutionary Guards (IRGC) and a military spokesman",
      tr: "Devrim Muhafızları (IRGC) ve bir askerî sözcü"
    },
    inhalt: {
      de: "Iran könne alle Glasfaserkabel durch die Meerenge genehmigungspflichtig machen; Google, Meta, Microsoft und Amazon sollten Gebühren zahlen.",
      en: "Iran could make all fibre-optic cables through the strait subject to permits; Google, Meta, Microsoft and Amazon should pay fees.",
      tr: "İran boğazdan geçen tüm fiber optik kabloları izne tabi kılabilir; Google, Meta, Microsoft ve Amazon ücret ödemeli."
    },
    danach: {
      de: "Keine Gebührenregel in Kraft gefunden, kein Schaden belegt. Der Kabelverleger ASN hatte die Arbeiten im Golf schon im März wegen höherer Gewalt ruhen lassen.",
      en: "No fee rule found in force, no damage documented. The cable layer ASN had already suspended work in the Gulf in March citing force majeure.",
      tr: "Yürürlükte bir ücret kuralı bulunamadı, belgelenmiş hasar yok. Kablo döşeyen ASN, Körfez'deki çalışmaları mart ayında mücbir sebep gerekçesiyle durdurmuştu."
    },
    quellen: [
      {
        name: "Dawn: Iran on Hormuz cables",
        url: "https://www.dawn.com/news/2001824",
        art: "presse"
      },
      {
        name: "Windward: Alcatel pauses Gulf subsea cable repairs as Iran demands protection fees (18.05.2026)",
        url: "https://windward.ai/blog/alcatel-pauses-gulf-subsea-cable-repairs-as-iran-demands-protection-fees/",
        art: "analyse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "sicherheitsrat-2026",
    datum: "2026-10-13",
    art: "drohung",
    folge: "kein",
    wer: {
      de: "Sekretär des Obersten Nationalen Sicherheitsrats Irans, im Sender Press TV",
      en: "Secretary of Iran's Supreme National Security Council, on Press TV",
      tr: "İran Yüksek Ulusal Güvenlik Konseyi Sekreteri, Press TV'de"
    },
    inhalt: {
      de: "Kabel, Rechenzentren und KI-Anlagen in der Region könnten angegriffen werden, wenn der Krieg wieder beginnt.",
      en: "Cables, data centres and AI facilities in the region could be attacked if the war resumes.",
      tr: "Savaş yeniden başlarsa bölgedeki kablolar, veri merkezleri ve yapay zekâ tesisleri saldırıya uğrayabilir."
    },
    danach: {
      de: "Kein Schaden belegt.",
      en: "No damage documented.",
      tr: "Belgelenmiş bir hasar yok."
    },
    quellen: [
      {
        name: "Al Jazeera: Iran threatens Gulf data centres (13.10.2026)",
        url: "https://aljazeera.com/news/2026/10/13/iran-threatens-gulf-data-centres-how-exposed-is-the-regions-internet",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "irgc-kabelziel-2026",
    datum: "2026-10-21",
    art: "drohung",
    folge: "kein",
    wer: {
      de: "Politischer Stellvertreter der Revolutionsgarden, laut Tasnim",
      en: "Political deputy of the Revolutionary Guards, according to Tasnim",
      tr: "Tasnim'e göre Devrim Muhafızları'nın siyasi yardımcısı"
    },
    inhalt: {
      de: "Bei Angriffen auf iranische Infrastruktur könnten die Kabel durch die Straße von Hormus zum Ziel werden; nur sinngemäß überliefert.",
      en: "If Iranian infrastructure is attacked, the cables through the Strait of Hormuz could become targets; reported only in paraphrase.",
      tr: "İran altyapısına saldırılırsa Hürmüz Boğazı'ndan geçen kablolar hedef olabilir; yalnızca özet olarak aktarıldı."
    },
    danach: {
      de: "Kein Schaden belegt.",
      en: "No damage documented.",
      tr: "Belgelenmiş bir hasar yok."
    },
    quellen: [
      {
        name: "Iran International: IRGC official on Hormuz cables (21.10.2026)",
        url: "https://www.iranintl.com/en/202610216166",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "reuters-plaene-2026",
    datum: "2026-10-23",
    art: "drohung",
    folge: "kein",
    wer: {
      de: "Zwei ungenannte Sicherheitsbeamte, laut Reuters",
      en: "Two unnamed security officials, according to Reuters",
      tr: "Reuters'a göre adı açıklanmayan iki güvenlik yetkilisi"
    },
    inhalt: {
      de: "Iran habe „detaillierte Pläne“, Kabel im Golf anzugreifen und Reparaturen zu verhindern, falls die USA und Israel erneut angreifen.",
      en: "Iran has “detailed plans” to attack cables in the Gulf and prevent repairs if the US and Israel attack again.",
      tr: "ABD ve İsrail yeniden saldırırsa İran'ın Körfez'deki kablolara saldırmak ve onarımları engellemek için “ayrıntılı planları” var."
    },
    danach: {
      de: "Kein Schaden belegt.",
      en: "No damage documented.",
      tr: "Belgelenmiş bir hasar yok."
    },
    quellen: [
      {
        name: "Al-Monitor/Reuters: Iran has detailed plans to hit Gulf undersea cables if war resumes (23.10.2026)",
        url: "https://www.al-monitor.com/originals/2026/10/iran-has-detailed-plans-hit-gulf-undersea-cables-if-war-resumes-officials-say",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "fars-bekennung-2026",
    datum: "2026-03-05",
    art: "bekennung",
    folge: "teils",
    wer: {
      de: "Nachrichtenagentur Fars, über Telegram",
      en: "Fars news agency, via Telegram",
      tr: "Fars haber ajansı, Telegram üzerinden"
    },
    inhalt: {
      de: "Zwei Zentren in den Emiraten seien direkt getroffen worden, eines in Bahrain schwer beschädigt; die Ziele seien bewusst gewählt. Behauptet wird auch ein Treffer bei Microsoft.",
      en: "Two centres in the UAE were directly hit and one in Bahrain seriously damaged; the targets were chosen deliberately. A hit on Microsoft is also claimed.",
      tr: "BAE'deki iki merkez doğrudan vuruldu, Bahreyn'deki biri ağır hasar gördü; hedefler bilerek seçildi. Microsoft'a da isabet olduğu iddia ediliyor."
    },
    danach: {
      de: "Die Treffer bei AWS bestätigt AWS selbst, ohne einen Urheber zu nennen. Für Microsoft gibt es keine Störungsmeldung.",
      en: "AWS itself confirms the hits on AWS without naming a perpetrator. There is no outage report for Microsoft.",
      tr: "AWS'deki isabetleri AWS kendisi doğruluyor, ancak fail belirtmiyor. Microsoft için bir arıza bildirimi yok."
    },
    quellen: [
      {
        name: "TechRadar: Iran state media says strikes on AWS data centers were deliberate (06.03.2026)",
        url: "https://www.techradar.com/pro/iran-state-media-says-strikes-on-aws-data-centers-were-deliberate-due-to-its-support-for-us",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "irgc-oracle-2026",
    datum: "2026-04-02",
    art: "bekennung",
    folge: "bestritten",
    wer: {
      de: "Revolutionsgarden (IRGC), über Sepah News",
      en: "Revolutionary Guards (IRGC), via Sepah News",
      tr: "Devrim Muhafızları (IRGC), Sepah News üzerinden"
    },
    inhalt: {
      de: "Das Amazon-Rechenzentrum in Bahrain und ein Rechenzentrum von Oracle in Dubai seien zerstört worden.",
      en: "The Amazon data centre in Bahrain and an Oracle data centre in Dubai were destroyed.",
      tr: "Bahreyn'deki Amazon veri merkezi ve Dubai'deki bir Oracle veri merkezi yok edildi."
    },
    danach: {
      de: "Das Medienbüro von Dubai nannte die Meldung zu Oracle am 3. April falsch. Für Bahrain siehe den Fall vom 2. März.",
      en: "Dubai's media office called the Oracle report false on 3 April. For Bahrain see the case of 2 March.",
      tr: "Dubai Medya Ofisi 3 Nisan'da Oracle haberini yanlış olarak nitelendirdi. Bahreyn için 2 Mart olayına bakınız."
    },
    quellen: [
      {
        name: "China Daily HK/Xinhua: Bericht zur Behauptung und zur Antwort aus Dubai (03.04.2026)",
        url: "https://www.chinadailyhk.com/article/631512",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  },
  {
    id: "irgc-bahrain-2026",
    datum: "2026-07-21",
    art: "bekennung",
    folge: "unbestaetigt",
    wer: {
      de: "Revolutionsgarden (IRGC), laut Tasnim",
      en: "Revolutionary Guards (IRGC), according to Tasnim",
      tr: "Tasnim'e göre Devrim Muhafızları (IRGC)"
    },
    inhalt: {
      de: "Die zentrale Dateninfrastruktur von Amazon in Bahrain sei mit Marschflugkörpern zerstört worden.",
      en: "Amazon's central data infrastructure in Bahrain was destroyed with cruise missiles.",
      tr: "Amazon'un Bahreyn'deki merkezi veri altyapısı seyir füzeleriyle yok edildi."
    },
    danach: {
      de: "Weder Amazon noch Bahrain haben das bestätigt; die Region war laut AWS schon seit April nicht verfügbar.",
      en: "Neither Amazon nor Bahrain confirmed this; according to AWS the region had been unavailable since April.",
      tr: "Ne Amazon ne de Bahreyn bunu doğruladı; AWS'ye göre bölge nisandan beri kullanılamıyordu."
    },
    quellen: [
      {
        name: "Euronews: Iran's IRGC claims attack on Amazon's main data hub in Bahrain (21.07.2026)",
        url: "https://www.euronews.com/2026/07/21/irans-irgc-claims-attack-on-amazons-main-data-hub-in-bahrain",
        art: "presse"
      }
    ],
    geprueftAm: "2026-11-30"
  }
];
