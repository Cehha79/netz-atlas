// Die acht Bereiche der Website mit ihren Bausteinen, in Deutsch, Englisch und Türkisch.
// Aus dieser einen Liste entstehen die Navigation, die Seitentitel und die Reiter.
// gruppe: Abschnitt der Seitenleiste (Reihenfolge in NETZ_LEISTENGRUPPEN). umfang: Zahl in der Leiste, nur wo es
// einen Bestand gibt (Kabel, Knoten, Störfälle); werkzeuge/pruefen.js gleicht sie mit den Daten ab.
// stand: "geplant" oder "fertig". Bausteine mit einer id stehen auf ihrer Seite als Reiter.
window.NETZ_LEISTENGRUPPEN = ["ueberblick", "nachschlagen", "verstehen"];

window.NETZ_BEREICHE = [
  {
    id: "start",
    datei: "index.html",
    gruppe: "ueberblick",
    umfang: 63,
    name: { de: "Lichtnetz", en: "Network of light", tr: "Işık ağı" },
    titel: { de: "Das Internet liegt", en: "The internet lies", tr: "İnternet" },
    akzent: { de: "am Meeresgrund", en: "on the seabed", tr: "deniz dibinde" },
    text: {
      de: "Fast der ganze Verkehr zwischen den Kontinenten läuft durch Glasfaserkabel auf dem Meeresboden. Jedes Licht ist ein Kabel, jede Farbe ein Meer.",
      en: "Almost all traffic between continents runs through fibre-optic cables on the seabed. Every light is a cable, every colour a sea.",
      tr: "Kıtalar arasındaki trafiğin neredeyse tamamı deniz dibindeki fiber optik kablolardan geçer. Her ışık bir kablo, her renk bir deniz."
    },
    bausteine: [
      {
        anker: "kappen",
        name: { de: "Kapp das Kabel", en: "Cut the cable", tr: "Kabloyu kes" },
        text: { de: "Ein Kabel reißt: welche Länder es trifft und welche Umwege bleiben", en: "A cable snaps: which countries are hit and which detours remain", tr: "Bir kablo kopar: hangi ülkeler etkilenir, hangi yollar kalır" },
        stand: "fertig"
      },
      {
        anker: "lichtnetz",
        name: { de: "Zeitreise 1858 bis heute", en: "Time travel 1858 to today", tr: "1858'den bugüne zaman yolculuğu" },
        text: { de: "Das Netz wächst Jahr für Jahr, jedes Kabel in der Farbe seines Meeres", en: "The network grows year by year, each cable in the colour of its sea", tr: "Ağ yıl yıl büyür, her kablo kendi denizinin renginde" },
        stand: "fertig"
      },
      {
        anker: "stoerfaelle",
        name: { de: "Jüngste Störfälle", en: "Latest incidents", tr: "Son arızalar" },
        text: { de: "Die drei jüngsten belegten Fälle", en: "The three latest documented cases", tr: "Belgelenmiş son üç olay" },
        stand: "fertig"
      },
      {
        anker: "zahlen",
        name: { de: "Das Netz in Zahlen", en: "The network in numbers", tr: "Sayılarla ağ" },
        text: { de: "Kennzahlen mit Quelle und Stand", en: "Key figures with source and date", tr: "Kaynağı ve tarihiyle temel sayılar" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "atlas",
    datei: "atlas.html",
    gruppe: "nachschlagen",
    name: { de: "Atlas", en: "Atlas", tr: "Atlas" },
    titel: { de: "Atlas", en: "Atlas", tr: "Atlas" },
    akzent: { de: "der Leitungen", en: "of the lines", tr: "hatların" },
    text: {
      de: "Die große Karte und der Globus: alle ausgewählten Kabel, Anlandeorte und Knoten. Die Verläufe sind schematisch.",
      en: "The large map and the globe: all selected cables, landing places and exchanges. The routes are schematic.",
      tr: "Büyük harita ve küre: seçilmiş tüm kablolar, karaya çıkış yerleri ve değişim noktaları. Güzergâhlar şematiktir."
    },
    bausteine: [
      {
        id: "karte",
        name: { de: "Flache Karte", en: "Flat map", tr: "Düz harita" },
        text: { de: "Weltkarte mit Kabeln in den Farben ihrer Meere und Knoten", en: "World map with cables in the colours of their seas and exchanges", tr: "Kablolar denizlerinin renkleriyle ve değişim noktalarıyla dünya haritası" },
        stand: "fertig"
      },
      {
        id: "globus",
        name: { de: "Globus", en: "Globe", tr: "Küre" },
        text: { de: "Dieselben Daten auf der Kugel", en: "The same data on the sphere", tr: "Aynı veriler küre üzerinde" },
        stand: "fertig"
      },
      {
        id: "land",
        name: { de: "Dein Land im Netz", en: "Your country in the network", tr: "Ağda senin ülken" },
        text: { de: "Kabel, Anlandeorte, Knoten und Störfälle eines Landes, soweit belegt", en: "Cables, landing places, exchanges and incidents of a country, as far as documented", tr: "Bir ülkenin kabloları, karaya çıkış yerleri, düğümleri ve arızaları, belgelendiği kadarıyla" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "kabel",
    datei: "kabel.html",
    gruppe: "nachschlagen",
    umfang: 63,
    name: { de: "Kabel", en: "Cables", tr: "Kablolar" },
    titel: { de: "Seekabel", en: "Submarine cables", tr: "Denizaltı kabloları" },
    akzent: { de: "im Einzelnen", en: "one by one", tr: "tek tek" },
    text: {
      de: "Eine Auswahl wichtiger Seekabel mit Länge, Baujahr, Eigentümern und Anlandeorten. Was nicht belegt ist, steht als offen da.",
      en: "A selection of important submarine cables with length, year, owners and landing places. What is not documented is marked as open.",
      tr: "Önemli denizaltı kablolarından bir seçki: uzunluk, yıl, sahipler ve karaya çıkış yerleri. Belgelenemeyenler açık olarak işaretlidir."
    },
    bausteine: [
      {
        name: { de: "Verzeichnis", en: "Directory", tr: "Dizin" },
        text: { de: "Alle Kabel der Auswahl nach Gebiet, mit Suche", en: "All selected cables by region, with search", tr: "Seçkideki tüm kablolar bölgeye göre, aramayla" },
        stand: "fertig"
      },
      {
        name: { de: "Profil", en: "Profile", tr: "Profil" },
        text: { de: "Stammdaten, Anlandeorte und Quellen eines Kabels", en: "Key data, landing places and sources of a cable", tr: "Bir kablonun temel verileri, karaya çıkış yerleri ve kaynakları" },
        stand: "fertig"
      },
      {
        name: { de: "Verlauf", en: "Route", tr: "Güzergâh" },
        text: { de: "Der schematische Verlauf des gewählten Kabels", en: "The schematic route of the selected cable", tr: "Seçilen kablonun şematik güzergâhı" },
        stand: "fertig"
      },
      {
        anker: "eigentum",
        name: { de: "Wem die Kabel gehören", en: "Who owns the cables", tr: "Kablolar kime ait" },
        text: { de: "Eigner der Auswahl und der Wandel zu den Technikkonzernen", en: "Owners in the selection and the shift to tech companies", tr: "Seçkideki sahipler ve teknoloji şirketlerine kayış" },
        stand: "fertig"
      },
      {
        anker: "grosskabel",
        name: { de: "Neue Großkabel", en: "New large cables", tr: "Yeni büyük kablolar" },
        text: { de: "Kabel der Technikkonzerne seit 2024", en: "Cables of the tech companies since 2024", tr: "2024'ten beri teknoloji şirketlerinin kabloları" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "knoten",
    datei: "knoten.html",
    gruppe: "nachschlagen",
    umfang: 21,
    name: { de: "Knoten", en: "Exchanges", tr: "Düğümler" },
    titel: { de: "Knoten", en: "Exchanges", tr: "Düğümler" },
    akzent: { de: "und Anlandeorte", en: "and landing places", tr: "ve karaya çıkış yerleri" },
    text: {
      de: "Wo Netze sich treffen und wo Kabel an Land gehen: Internet-Knoten, Anlandeorte und die Root-Server der Namensauflösung.",
      en: "Where networks meet and where cables come ashore: internet exchanges, landing places and the root servers of name resolution.",
      tr: "Ağların buluştuğu ve kabloların karaya çıktığı yerler: internet değişim noktaları, karaya çıkış yerleri ve ad çözümlemenin kök sunucuları."
    },
    bausteine: [
      {
        id: "ixp",
        name: { de: "Internet-Knoten", en: "Internet exchanges", tr: "İnternet değişim noktaları" },
        text: { de: "Große Austauschpunkte mit Betreiber, Größe und Quelle", en: "Large exchange points with operator, size and source", tr: "Büyük değişim noktaları: işletmeci, büyüklük ve kaynak" },
        stand: "fertig"
      },
      {
        id: "anlandeorte",
        name: { de: "Anlandeorte", en: "Landing places", tr: "Karaya çıkış yerleri" },
        text: { de: "Orte, an denen die Kabel der Auswahl an Land gehen", en: "Places where the selected cables come ashore", tr: "Seçkideki kabloların karaya çıktığı yerler" },
        stand: "fertig"
      },
      {
        id: "root",
        name: { de: "Root-Server", en: "Root servers", tr: "Kök sunucular" },
        text: { de: "Die 13 Namen der obersten DNS-Ebene und ihre Instanzen", en: "The 13 names of the top DNS level and their instances", tr: "En üst DNS düzeyinin 13 adı ve örnekleri" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "technik",
    datei: "technik.html",
    gruppe: "verstehen",
    name: { de: "Technik", en: "Technology", tr: "Teknik" },
    titel: { de: "Technik", en: "Technology", tr: "Teknik" },
    akzent: { de: "zum Anfassen", en: "hands-on", tr: "elle tutulur" },
    text: {
      de: "Wie Daten um die Welt kommen, gezeigt an Schaubildern, die du selbst bedienst.",
      en: "How data travels around the world, shown in diagrams you operate yourself.",
      tr: "Verinin dünyayı nasıl dolaştığı, kendi kullandığın şemalarla."
    },
    bausteine: [
      {
        id: "laufzeit",
        name: { de: "Laufzeit", en: "Latency", tr: "Gecikme" },
        text: { de: "Wie lange Licht in Glasfaser über eine Strecke braucht", en: "How long light in fibre takes over a distance", tr: "Işığın fiber içinde bir mesafeyi ne kadar sürede aştığı" },
        stand: "fertig"
      },
      {
        id: "seekabel",
        name: { de: "Seekabel", en: "Submarine cable", tr: "Denizaltı kablosu" },
        text: { de: "Aufbau, Verstärker und Kapazität eines Kabels", en: "Structure, repeaters and capacity of a cable", tr: "Bir kablonun yapısı, yineleyicileri ve kapasitesi" },
        stand: "fertig"
      },
      {
        id: "paketweg",
        name: { de: "Paketweg", en: "Packet path", tr: "Paket yolu" },
        text: { de: "Die Stationen eines Datenpakets vom Heimnetz bis zum Ziel", en: "The stations of a data packet from home network to destination", tr: "Bir veri paketinin ev ağından hedefe uğradığı duraklar" },
        stand: "fertig"
      },
      {
        id: "dns",
        name: { de: "Namensauflösung", en: "Name resolution", tr: "Ad çözümleme" },
        text: { de: "Wie aus einem Namen eine Adresse wird", en: "How a name becomes an address", tr: "Bir adın nasıl adrese dönüştüğü" },
        stand: "fertig"
      },
      {
        id: "bgp",
        name: { de: "Routing", en: "Routing", tr: "Yönlendirme" },
        text: { de: "Wie Netze einander ihre Wege melden und was ein Fehler anrichtet", en: "How networks announce routes to each other and what a mistake causes", tr: "Ağların yollarını birbirine nasıl bildirdiği ve bir hatanın neye yol açtığı" },
        stand: "fertig"
      },
      {
        id: "austausch",
        name: { de: "Austauschpunkt", en: "Exchange point", tr: "Değişim noktası" },
        text: { de: "Was ein Internet-Knoten spart", en: "What an internet exchange saves", tr: "Bir internet değişim noktasının sağladığı tasarruf" },
        stand: "fertig"
      },
      {
        id: "satellit",
        name: { de: "Satellit", en: "Satellite", tr: "Uydu" },
        text: { de: "Laufzeit und Kapazität im Vergleich zum Seekabel", en: "Latency and capacity compared with the submarine cable", tr: "Denizaltı kablosuyla karşılaştırmalı gecikme ve kapasite" },
        stand: "fertig"
      },
      {
        id: "umwege",
        name: { de: "Umwege", en: "Detours", tr: "Dolambaçlı yollar" },
        text: { de: "Wege zwischen Europa und Asien ohne Rotes Meer und Russland", en: "Routes between Europe and Asia avoiding the Red Sea and Russia", tr: "Kızıldeniz ve Rusya'yı atlayan Avrupa–Asya yolları" },
        stand: "fertig"
      },
      {
        id: "reparatur",
        name: { de: "Reparatur und Lebenslauf", en: "Repair and life cycle", tr: "Onarım ve yaşam döngüsü" },
        text: { de: "Wie Kabel repariert werden, woran sie brechen und wie lange sie leben", en: "How cables are repaired, what breaks them and how long they live", tr: "Kablolar nasıl onarılır, neden kopar ve ne kadar yaşar" },
        stand: "fertig"
      },
      {
        id: "inhalte",
        name: { de: "Inhalte in der Nähe", en: "Content nearby", tr: "Yakındaki içerik" },
        text: { de: "Warum Inhalte nah am Nutzer gespeichert werden", en: "Why content is stored close to the user", tr: "İçeriğin neden kullanıcıya yakın saklandığı" },
        stand: "fertig"
      },
      {
        id: "glossar",
        name: { de: "Glossar", en: "Glossary", tr: "Sözlük" },
        text: { de: "Die Fachbegriffe der Website kurz erklärt", en: "The technical terms of this site explained briefly", tr: "Sitedeki teknik terimlerin kısa açıklaması" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "live",
    datei: "live.html",
    gruppe: "ueberblick",
    name: { de: "Live", en: "Live", tr: "Canlı" },
    titel: { de: "Live", en: "Live", tr: "Canlı" },
    akzent: { de: "auf Knopfdruck", en: "on demand", tr: "tek tuşla" },
    text: {
      de: "Erdbeben, Ausfälle und Routing-Meldungen aus öffentlichen Quellen, dazu deine eigene Verbindung. Abgerufen wird erst nach deinem Klick.",
      en: "Earthquakes, outages and routing messages from public sources, plus your own connection. Nothing is fetched before you click.",
      tr: "Açık kaynaklardan depremler, kesintiler ve yönlendirme iletileri, ayrıca kendi bağlantın. Sen tıklamadan hiçbir şey alınmaz."
    },
    bausteine: [
      {
        id: "ebenen",
        name: { de: "Live-Ebenen", en: "Live layers", tr: "Canlı katmanlar" },
        text: { de: "Erdbeben, Ausfälle und zurückgezogene Routen auf der Karte", en: "Earthquakes, outages and withdrawn routes on the map", tr: "Haritada depremler, kesintiler ve geri çekilen rotalar" },
        stand: "fertig"
      },
      {
        id: "verbindung",
        name: { de: "Deine Verbindung", en: "Your connection", tr: "Bağlantın" },
        text: { de: "Standort, Anbieter und eine Messung, jeweils nach Klick", en: "Location, provider and a measurement, each after a click", tr: "Konum, sağlayıcı ve bir ölçüm, her biri tıklayınca" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "stoerfaelle",
    datei: "stoerfaelle.html",
    gruppe: "ueberblick",
    umfang: 35,
    name: { de: "Störfälle", en: "Incidents", tr: "Arızalar" },
    titel: { de: "Störfälle", en: "Incidents", tr: "Arızalar" },
    akzent: { de: "mit Beleg", en: "with evidence", tr: "belgeli" },
    text: {
      de: "Kabelschäden, Routing-Vorfälle, getroffene Rechenzentren und Abschaltungen, die belegt sind, mit Datum, Ort, Quelle und Gerichtsverfahren. Drohungen stehen getrennt.",
      en: "Cable damage, routing incidents, struck data centres and shutdowns that are documented, with date, place, source and court proceedings. Threats are kept separate.",
      tr: "Belgelenmiş kablo hasarları, yönlendirme olayları, vurulan veri merkezleri ve kapatmalar: tarih, yer, kaynak ve yargı süreciyle. Tehditler ayrı durur."
    },
    bausteine: [
      {
        id: "zeitachse",
        name: { de: "Zeitachse", en: "Timeline", tr: "Zaman çizelgesi" },
        text: { de: "Alle Fälle nach Jahr und Art", en: "All cases by year and kind", tr: "Tüm olaylar yıla ve türe göre" },
        stand: "fertig"
      },
      {
        id: "faelle",
        name: { de: "Fälle", en: "Cases", tr: "Olaylar" },
        text: { de: "Liste und Karte der Fälle mit Quellen", en: "List and map of the cases with sources", tr: "Olayların listesi ve haritası, kaynaklarıyla" },
        stand: "fertig"
      },
      {
        id: "engstellen",
        name: { de: "Engstellen", en: "Chokepoints", tr: "Dar geçitler" },
        text: { de: "Meerengen, durch die besonders viele Kabel führen", en: "Straits through which especially many cables pass", tr: "İçinden özellikle çok kablo geçen boğazlar" },
        stand: "fertig"
      },
      {
        id: "angedroht",
        name: { de: "Angedroht", en: "Threatened", tr: "Tehdit edilen" },
        text: { de: "Drohungen und unbestätigte Bekennungen, getrennt von den belegten Fällen", en: "Threats and unconfirmed claims, kept apart from the documented cases", tr: "Belgelenmiş olaylardan ayrı tutulan tehditler ve doğrulanmamış üstlenmeler" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "recht",
    datei: "recht.html",
    gruppe: "verstehen",
    name: { de: "Schutz und Recht", en: "Protection and law", tr: "Koruma ve hukuk" },
    titel: { de: "Schutz", en: "Protection", tr: "Koruma" },
    akzent: { de: "und Recht", en: "and law", tr: "ve hukuk" },
    text: {
      de: "Wer darf handeln, wenn ein Kabel am Meeresgrund zerstört wird? Seerecht nach Zonen, die Gerichtsverfahren der letzten Jahre und die Maßnahmen von EU, NATO, ITU, USA und Taiwan.",
      en: "Who may act when a cable on the seabed is destroyed? The law of the sea by zone, the court cases of recent years and the measures of the EU, NATO, ITU, USA and Taiwan.",
      tr: "Deniz dibindeki bir kablo tahrip edildiğinde kim harekete geçebilir? Bölgelere göre deniz hukuku, son yılların davaları ve AB, NATO, ITU, ABD ile Tayvan'ın önlemleri."
    },
    bausteine: [
      {
        id: "zonen",
        name: { de: "Wer darf handeln", en: "Who may act", tr: "Kim harekete geçebilir" },
        text: { de: "Meereszonen, Wortlaute des Seerechts und die Fälle darin", en: "Sea zones, wording of the law of the sea and the cases in them", tr: "Deniz bölgeleri, deniz hukuku metinleri ve içlerindeki olaylar" },
        stand: "fertig"
      },
      {
        id: "gerichte",
        name: { de: "Gerichte", en: "Courts", tr: "Mahkemeler" },
        text: { de: "Der Streit um die Zuständigkeit und alle Verfahren", en: "The dispute over jurisdiction and all proceedings", tr: "Yetki tartışması ve tüm yargı süreçleri" },
        stand: "fertig"
      },
      {
        id: "massnahmen",
        name: { de: "Maßnahmen", en: "Measures", tr: "Önlemler" },
        text: { de: "Was Staaten und Bündnisse seit 2024 beschlossen haben", en: "What states and alliances have decided since 2024", tr: "Devletlerin ve ittifakların 2024'ten beri aldığı kararlar" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "methodik",
    datei: "methodik.html",
    gruppe: "verstehen",
    name: { de: "Methodik", en: "Method", tr: "Yöntem" },
    titel: { de: "Methodik", en: "Method", tr: "Yöntem" },
    akzent: { de: "und Datenherkunft", en: "and data sources", tr: "ve veri kaynakları" },
    text: {
      de: "Woher die Angaben stammen, wie alt sie sind und wie sie gepflegt werden.",
      en: "Where the figures come from, how old they are and how they are maintained.",
      tr: "Bilgilerin nereden geldiği, ne kadar eski olduğu ve nasıl güncel tutulduğu."
    },
    bausteine: [
      {
        id: "herkunft",
        name: { de: "Datenherkunft", en: "Data sources", tr: "Veri kaynakları" },
        text: { de: "Jede Datenart mit Quelle und Art der Pflege", en: "Each kind of data with source and upkeep", tr: "Her veri türü, kaynağı ve bakım biçimiyle" },
        stand: "fertig"
      },
      {
        id: "stand",
        name: { de: "Datenstand", en: "Data status", tr: "Veri durumu" },
        text: { de: "Prüfdatum und offene Angaben je Datenart", en: "Check date and open items per kind of data", tr: "Her veri türü için denetim tarihi ve açık bilgiler" },
        stand: "fertig"
      },
      {
        id: "pflege",
        name: { de: "Pflege", en: "Upkeep", tr: "Bakım" },
        text: { de: "Was wann geprüft wird", en: "What is checked when", tr: "Neyin ne zaman denetlendiği" },
        stand: "fertig"
      },
      {
        id: "grenzen",
        name: { de: "Grenzen", en: "Limits", tr: "Sınırlar" },
        text: { de: "Was die Website nicht zeigt und nicht kann", en: "What this site does not show and cannot do", tr: "Sitenin göstermediği ve yapamadığı şeyler" },
        stand: "fertig"
      }
    ]
  }
];

// Nebenseiten: gleicher Rahmen, aber ohne Bausteine und ohne Platz in der Leiste.
window.NETZ_NEBENSEITEN = [
  {
    id: "datenschutz",
    datei: "datenschutz.html",
    name: { de: "Datenschutz", en: "Privacy", tr: "Gizlilik" },
    titel: { de: "Datenschutz", en: "Privacy", tr: "Gizlilik" },
    akzent: { de: "auf dieser Website", en: "on this website", tr: "bu sitede" },
    text: {
      de: "Welche Daten beim Besuch dieser Website anfallen, wer sie erhält und was nur nach deinem Klick geschieht.",
      en: "Which data arises when you visit this website, who receives it and what happens only after your click.",
      tr: "Bu siteyi ziyaret ettiğinde hangi verilerin oluştuğu, kimin aldığı ve yalnızca tıklamandan sonra neler olduğu."
    },
    bausteine: []
  }
];
