// Neue Großkabel der Technikkonzerne seit 2024, nur mit Angaben aus den Mitteilungen der Eigentümer. Von Hand gepflegt.
// stand: angekuendigt, bau oder betrieb. Fehlende Angaben (Länge, Termin) bleiben null und werden nicht geschätzt.
// anteilText: eine einzelne veröffentlichte Aussage von TeleGeography als Zitat; ihre Datenbank wird nicht verwendet.
window.NETZ_GROSSKABEL_STAND = {
  geprueftAm: "2026-11-30",
  anteilText: {
    de: "„In 2024, content and cloud networks accounted for almost three quarters of all bandwidth demand.“ Auf den Routen über Atlantik und Pazifik und innerhalb Asiens sind es mindestens 80 Prozent.",
    en: "“In 2024, content and cloud networks accounted for almost three quarters of all bandwidth demand.” On the transatlantic, transpacific and intra-Asian routes it is at least 80 per cent.",
    tr: "“In 2024, content and cloud networks accounted for almost three quarters of all bandwidth demand.” Atlantik ötesi, Pasifik ötesi ve Asya içi güzergâhlarda bu oran en az yüzde 80."
  },
  anteilQuelle: {
    name: "TeleGeography: International Bandwidth Demand Surpasses 6.4 Pbps (12.05.2025)",
    url: "https://resources.telegeography.com/used-international-bandwidth-reaches-new-heights"
  }
};

window.NETZ_GROSSKABEL = [
  {
    id: "waterworth",
    name: "Project Waterworth",
    eigner: [
      "Meta"
    ],
    angekuendigt: "2025-02-14",
    stand: "angekuendigt",
    laengeKm: 50000,
    inBetrieb: null,
    weg: {
      de: "USA, Indien, Brasilien, Südafrika und weitere Länder auf fünf Kontinenten",
      en: "USA, India, Brazil, South Africa and other countries on five continents",
      tr: "ABD, Hindistan, Brezilya, Güney Afrika ve beş kıtadaki diğer ülkeler"
    },
    text: {
      de: "Das bisher längste angekündigte Kabel: über 50.000 km mit 24 Faserpaaren. Meta nennt es ein mehrjähriges Vorhaben ohne festen Termin.",
      en: "The longest cable announced so far: more than 50,000 km with 24 fibre pairs. Meta calls it a multi-year project with no fixed date.",
      tr: "Şimdiye kadar duyurulan en uzun kablo: 24 fiber çiftiyle 50.000 km'den fazla. Meta bunu sabit tarihi olmayan çok yıllık bir proje olarak tanımlıyor."
    },
    quellen: [
      {
        name: "Meta Engineering: Project Waterworth (14.02.2025)",
        url: "https://engineering.fb.com/2025/02/14/connectivity/project-waterworth-ai-subsea-infrastructure/"
      }
    ]
  },
  {
    id: "2africa",
    name: "2Africa",
    eigner: [
      "Meta",
      "Bayobab",
      "center3",
      "China Mobile International",
      "Orange",
      "Telecom Egypt",
      "Vodafone",
      "WIOCC"
    ],
    angekuendigt: "2020-05-14",
    stand: "betrieb",
    laengeKm: 45000,
    inBetrieb: "2025-11-17",
    weg: {
      de: "rund um Afrika, Europa und den Nahen Osten, Landungen in 33 Ländern",
      en: "around Africa, Europe and the Middle East, landing in 33 countries",
      tr: "Afrika, Avrupa ve Orta Doğu çevresinde, 33 ülkede karaya çıkış"
    },
    text: {
      de: "Meta meldete am 17. November 2025 den Kern des 45.000 km langen Systems als fertig. Der Ast in den Golf, nach Indien und Pakistan war für 2026 erwartet; sein Stand ist nicht bestätigt.",
      en: "On 17 November 2025 Meta reported the core of the 45,000 km system as complete. The branch to the Gulf, India and Pakistan was expected for 2026; its status is not confirmed.",
      tr: "Meta 17 Kasım 2025'te 45.000 km'lik sistemin çekirdeğinin tamamlandığını bildirdi. Körfez, Hindistan ve Pakistan kolu 2026 için bekleniyordu; durumu doğrulanmadı."
    },
    quellen: [
      {
        name: "Meta Engineering: Core 2Africa system completion (17.11.2025)",
        url: "https://engineering.fb.com/2025/11/17/connectivity/core-2africa-system-completion-future-connectivity/"
      },
      {
        name: "2Africa: Updates",
        url: "https://www.2africacable.net/updates"
      }
    ]
  },
  {
    id: "candle",
    name: "Candle",
    eigner: [
      "Meta"
    ],
    angekuendigt: "2025-10-05",
    stand: "bau",
    laengeKm: 8000,
    inBetrieb: null,
    weg: {
      de: "Japan, Taiwan, Philippinen, Indonesien, Malaysia, Singapur",
      en: "Japan, Taiwan, Philippines, Indonesia, Malaysia, Singapore",
      tr: "Japonya, Tayvan, Filipinler, Endonezya, Malezya, Singapur"
    },
    text: {
      de: "8.000 km, 24 Faserpaare, 570 Tbit/s; Meta baut es mit nicht genannten Netzbetreibern der Region. Betrieb ab 2028 geplant.",
      en: "8,000 km, 24 fibre pairs, 570 Tbit/s; Meta builds it with unnamed operators of the region. Service planned from 2028.",
      tr: "8.000 km, 24 fiber çifti, 570 Tbit/s; Meta bunu bölgedeki adı verilmeyen işletmecilerle inşa ediyor. 2028'den itibaren hizmet planlanıyor."
    },
    quellen: [
      {
        name: "Meta Engineering: Introducing the Candle subsea cable (05.10.2025)",
        url: "https://engineering.fb.com/2025/10/05/connectivity/introducing-the-candle-subsea-cable-updates-to-our-asia-pacific-connectivity-projects/"
      }
    ]
  },
  {
    id: "petal",
    name: "Petal",
    eigner: [
      "Meta"
    ],
    angekuendigt: "2026-09-21",
    stand: "angekuendigt",
    laengeKm: 7000,
    inBetrieb: null,
    weg: {
      de: "USA – Frankreich (Atlantikküste)",
      en: "USA – France (Atlantic coast)",
      tr: "ABD – Fransa (Atlantik kıyısı)"
    },
    text: {
      de: "Das erste Kabel mit 1 Petabit pro Sekunde über einen Ozean: 24 Faserpaare mit Fasern aus zwei Kernen. Gebaut von NEC, Betrieb ab 2029 geplant.",
      en: "The first cable with 1 petabit per second across an ocean: 24 fibre pairs with two-core fibres. Built by NEC, service planned from 2029.",
      tr: "Bir okyanusu saniyede 1 petabit ile aşan ilk kablo: iki çekirdekli liflerden oluşan 24 fiber çifti. NEC tarafından inşa ediliyor, 2029'dan itibaren hizmet planlanıyor."
    },
    quellen: [
      {
        name: "Meta: Announcing Petal (21.09.2026)",
        url: "https://about.fb.com/news/2026/09/announcing-petal-meta-petabit-transoceanic-cable/"
      }
    ]
  },
  {
    id: "fastnet",
    name: "Fastnet",
    eigner: [
      "Amazon"
    ],
    angekuendigt: "2025-11-04",
    stand: "angekuendigt",
    laengeKm: null,
    inBetrieb: null,
    weg: {
      de: "Maryland (USA) – County Cork (Irland)",
      en: "Maryland (USA) – County Cork (Ireland)",
      tr: "Maryland (ABD) – Cork kontluğu (İrlanda)"
    },
    text: {
      de: "Ein Kabel für das Netz von AWS über den Atlantik mit über 320 Tbit/s. Betrieb ab 2028 geplant; die Länge nennt Amazon nicht.",
      en: "A transatlantic cable for the AWS network with more than 320 Tbit/s. Service planned from 2028; Amazon does not state the length.",
      tr: "AWS ağı için Atlantik'i aşan, 320 Tbit/s'nin üzerinde bir kablo. 2028'den itibaren hizmet planlanıyor; Amazon uzunluğu belirtmiyor."
    },
    quellen: [
      {
        name: "Amazon: Fastnet transatlantic subsea cable (04.11.2025)",
        url: "https://www.aboutamazon.com/news/aws/transatlantic-subsea-cable-us-ireland-fastnet-aws"
      }
    ]
  },
  {
    id: "sol",
    name: "Sol",
    eigner: [
      "Google"
    ],
    angekuendigt: "2025-07-09",
    stand: "bau",
    laengeKm: null,
    inBetrieb: null,
    weg: {
      de: "Palm Coast (Florida) – Bermuda – Azoren – Santander (Spanien)",
      en: "Palm Coast (Florida) – Bermuda – Azores – Santander (Spain)",
      tr: "Palm Coast (Florida) – Bermuda – Azorlar – Santander (İspanya)"
    },
    text: {
      de: "Google verbindet mit Sol die USA und Spanien über Bermuda und die Azoren; Partner an Land sind DC BLOX und Telxius.",
      en: "With Sol, Google links the USA and Spain via Bermuda and the Azores; partners on land are DC BLOX and Telxius.",
      tr: "Google, Sol ile ABD ve İspanya'yı Bermuda ve Azorlar üzerinden bağlıyor; karadaki ortaklar DC BLOX ve Telxius."
    },
    quellen: [
      {
        name: "Google Cloud: Announcing Sol transatlantic cable (09.07.2025)",
        url: "https://cloud.google.com/blog/products/infrastructure/announcing-sol-transatlantic-cable/"
      }
    ]
  },
  {
    id: "humboldt",
    name: "Humboldt",
    eigner: [
      "Google",
      "Desarrollo País",
      "OPT"
    ],
    angekuendigt: "2024-01-11",
    stand: "bau",
    laengeKm: 14800,
    inBetrieb: null,
    weg: {
      de: "Chile – Französisch-Polynesien – Australien",
      en: "Chile – French Polynesia – Australia",
      tr: "Şili – Fransız Polinezyası – Avustralya"
    },
    text: {
      de: "Die erste Kabelverbindung zwischen Südamerika und dem asiatisch-pazifischen Raum, gebaut von Google mit der chilenischen Staatsfirma Desarrollo País und OPT aus Französisch-Polynesien.",
      en: "The first cable link between South America and the Asia-Pacific region, built by Google with the Chilean state company Desarrollo País and OPT of French Polynesia.",
      tr: "Güney Amerika ile Asya-Pasifik bölgesi arasındaki ilk kablo bağlantısı; Google tarafından Şili devlet şirketi Desarrollo País ve Fransız Polinezyası'ndan OPT ile inşa ediliyor."
    },
    quellen: [
      {
        name: "Diario Financiero: Cable Humboldt llega a Chile (Dezember 2026)",
        url: "https://www.df.cl/empresas/industria/cable-humboldt-llega-a-chile-google-y-el-estado-completan-tramo-submarino"
      },
      {
        name: "Subsea Cables: Humboldt Cable Secures Approval for Asia-Pacific Link (29.06.2026)",
        url: "https://www.subseacables.net/industry-news/humboldt-cable-secures-approval-for-asia-pacific-link/"
      },
      {
        name: "Google: Humboldt, la primera ruta de cable submarino entre Sudamérica y Asia-Pacífico (11.01.2024)",
        url: "https://blog.google/intl/es-419/noticias-de-la-empresa/de-google/humboldt-la-primera-ruta-de-cable-submarino-entre-sudamerica-y-asia-pacifico/"
      }
    ]
  },
  {
    id: "umoja",
    name: "Umoja",
    eigner: [
      "Google"
    ],
    angekuendigt: "2024-05-23",
    stand: "bau",
    laengeKm: null,
    inBetrieb: null,
    weg: {
      de: "Kenia, Uganda, Ruanda, DR Kongo, Sambia, Simbabwe, Südafrika, weiter über den Indischen Ozean nach Australien",
      en: "Kenya, Uganda, Rwanda, DR Congo, Zambia, Zimbabwe, South Africa, then across the Indian Ocean to Australia",
      tr: "Kenya, Uganda, Ruanda, KD Kongo, Zambiya, Zimbabve, Güney Afrika, ardından Hint Okyanusu üzerinden Avustralya"
    },
    text: {
      de: "Die erste Verbindung von Afrika direkt nach Australien; der Landabschnitt quer durch Afrika entstand mit Liquid Intelligent Technologies. Der Stand des Seeabschnitts ist nicht veröffentlicht.",
      en: "The first link from Africa directly to Australia; the land section across Africa was built with Liquid Intelligent Technologies. The status of the sea section has not been published.",
      tr: "Afrika'dan doğrudan Avustralya'ya ilk bağlantı; Afrika'yı boydan boya geçen kara bölümü Liquid Intelligent Technologies ile kuruldu. Deniz bölümünün durumu yayımlanmadı."
    },
    quellen: [
      {
        name: "Google Cloud: Investing in connectivity and growth for Africa (23.05.2024)",
        url: "https://cloud.google.com/blog/products/infrastructure/investing-in-connectivity-and-growth-for-africa/"
      }
    ]
  },
  {
    id: "dhivaru",
    name: "Dhivaru",
    eigner: [
      "Google"
    ],
    angekuendigt: "2025-11-18",
    stand: "angekuendigt",
    laengeKm: null,
    inBetrieb: null,
    weg: {
      de: "Malediven – Weihnachtsinsel – Oman",
      en: "Maldives – Christmas Island – Oman",
      tr: "Maldivler – Christmas Adası – Umman"
    },
    text: {
      de: "Ein Kabel quer durch den Indischen Ozean mit einem Knotenpunkt auf den Malediven, an dem Ooredoo Maldives und Dhiraagu beteiligt sind.",
      en: "A cable across the Indian Ocean with a hub in the Maldives in which Ooredoo Maldives and Dhiraagu take part.",
      tr: "Maldivler'de Ooredoo Maldives ve Dhiraagu'nun katıldığı bir merkezle Hint Okyanusu'nu boydan boya geçen bir kablo."
    },
    quellen: [
      {
        name: "Google Cloud: Introducing Dhivaru (18.11.2025)",
        url: "https://cloud.google.com/blog/products/networking/introducing-dhivaru-new-subsea-cable/"
      }
    ]
  },
  {
    id: "talaylink",
    name: "TalayLink",
    eigner: [
      "Google"
    ],
    angekuendigt: "2025-11-24",
    stand: "angekuendigt",
    laengeKm: null,
    inBetrieb: null,
    weg: {
      de: "Australien (Mandurah) – Thailand",
      en: "Australia (Mandurah) – Thailand",
      tr: "Avustralya (Mandurah) – Tayland"
    },
    text: {
      de: "Google verbindet Westaustralien mit Thailand; Partner sind AIS und ALT Telecom. Einen Termin nennt Google nicht.",
      en: "Google links Western Australia with Thailand; partners are AIS and ALT Telecom. Google gives no date.",
      tr: "Google Batı Avustralya'yı Tayland'a bağlıyor; ortaklar AIS ve ALT Telecom. Google bir tarih vermiyor."
    },
    quellen: [
      {
        name: "Google Cloud: TalayLink subsea cable (24.11.2025)",
        url: "https://cloud.google.com/blog/products/infrastructure/talaylink-subsea-cable-to-connect-australia-and-thailand"
      }
    ]
  },
  {
    id: "americas-connect",
    name: "Americas Connect (Alisios, Canoa, OlaLuz)",
    eigner: [
      "Google"
    ],
    angekuendigt: "2026-08-11",
    stand: "angekuendigt",
    laengeKm: null,
    inBetrieb: null,
    weg: {
      de: "Dominikanische Republik als Knoten: nach Panama und Chile, Bermuda und Florida",
      en: "Dominican Republic as a hub: to Panama and Chile, Bermuda and Florida",
      tr: "Merkez olarak Dominik Cumhuriyeti: Panama ve Şili, Bermuda ve Florida'ya"
    },
    text: {
      de: "Drei neue Kabel und ein Abzweig des Kabels Firmina machen die Dominikanische Republik zu einem Knoten zwischen Nord- und Südamerika.",
      en: "Three new cables and a branch of the Firmina cable turn the Dominican Republic into a hub between North and South America.",
      tr: "Üç yeni kablo ve Firmina kablosunun bir kolu, Dominik Cumhuriyeti'ni Kuzey ve Güney Amerika arasında bir merkeze dönüştürüyor."
    },
    quellen: [
      {
        name: "Google Cloud: Introducing Americas Connect (11.08.2026)",
        url: "https://cloud.google.com/blog/products/infrastructure/introducing-americas-connect"
      }
    ]
  },
  {
    id: "i2sea",
    name: "I-2SEA",
    eigner: [
      "Lightstorm",
      "Microsoft",
      "Singtel",
      "Tata Communications"
    ],
    angekuendigt: "2026-07",
    stand: "angekuendigt",
    laengeKm: 3600,
    inBetrieb: null,
    weg: {
      de: "Indien (Machilipatnam, Chennai) – Malaysia – Singapur",
      en: "India (Machilipatnam, Chennai) – Malaysia – Singapore",
      tr: "Hindistan (Machilipatnam, Chennai) – Malezya – Singapur"
    },
    text: {
      de: "Ein Konsortium unter Führung von Lightstorm, an dem Microsoft beteiligt ist; 3.600 km, Betrieb ab 2029 geplant. Microsoft hat 2024 bis 2026 kein eigenes Kabel angekündigt.",
      en: "A consortium led by Lightstorm in which Microsoft takes part; 3,600 km, service planned from 2029. Microsoft announced no cable of its own in 2024 to 2026.",
      tr: "Microsoft'un da katıldığı, Lightstorm liderliğindeki bir konsorsiyum; 3.600 km, 2029'dan itibaren hizmet planlanıyor. Microsoft 2024–2026 arasında kendi kablosunu duyurmadı."
    },
    quellen: [
      {
        name: "Microsoft: India South Central region as a strategic hub (21.09.2026)",
        url: "https://news.microsoft.com/source/asia/2026/09/21/ai-ambition-into-action-microsoft-brings-ai-ready-capabilities-across-its-india-cloud-infrastructure-establishes-india-south-central-region-as-a-strategic-hub-for-asia-and-global-south/"
      }
    ]
  }
];
