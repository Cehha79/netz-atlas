// Länderseiten: Einleitung und belegte Besonderheiten einzelner Länder (js/atlas-land.js). Von Hand gepflegt.
// Schlüssel ist die Landeskennung. Länder ohne Eintrag zeigen nur, was sich aus Kabeln, Knoten und Störfällen ergibt.
// punkte: titel und text in drei Sprachen, quellen je mit name und url.
window.NETZ_LAENDER_STAND = { geprueftAm: "2026-12-23" };
window.NETZ_LAENDER = {
  DE: {
    text: {
      de: "Deutschland hängt über Nordsee und Ostsee am weltweiten Kabelnetz: Sylt, Rostock und Sassnitz sind in dieser Auswahl die Orte, an denen heute Kabel an Land gehen. Der große Umschlagplatz liegt dagegen im Binnenland, in Frankfurt am Main.",
      en: "Germany is connected to the worldwide cable network via the North Sea and the Baltic Sea: in this selection Sylt, Rostock and Sassnitz are the places where cables come ashore today. The big hub, however, lies inland, in Frankfurt am Main.",
      tr: "Almanya dünya kablo ağına Kuzey Denizi ve Baltık Denizi üzerinden bağlıdır: Bu seçkide kabloların bugün karaya çıktığı yerler Sylt, Rostock ve Sassnitz'dir. Büyük aktarma noktası ise iç kesimde, Frankfurt am Main'dadır."
    },
    punkte: [
      {
        titel: { de: "27 Datenkabel in der amtlichen Liste", en: "27 data cables in the official list", tr: "Resmî listede 27 veri kablosu" },
        text: {
          de: "Das Bundesamt für Seeschifffahrt und Hydrographie führt für die deutschen Meeresgebiete 27 Datenkabel: 10 in Betrieb, 14 außer Betrieb, 3 ohne bekannten Status. Die Liste zählt Kabel im Meer, nicht Anlandungen: Manche queren deutsche Gewässer nur.",
          en: "The Federal Maritime and Hydrographic Agency lists 27 data cables for the German sea areas: 10 in service, 14 out of service, 3 with unknown status. The list counts cables at sea, not landings: some only cross German waters.",
          tr: "Almanya Federal Denizcilik ve Hidrografi Dairesi, Alman deniz alanları için 27 veri kablosu listeler: 10'u hizmette, 14'ü hizmet dışı, 3'ünün durumu bilinmiyor. Liste karaya çıkışları değil denizdeki kabloları sayar: Bazıları Alman sularından yalnızca geçer."
        },
        quellen: [{ name: "BSH: CONTIS Facilities, Data Cables (WFS)", url: "https://gdi.bsh.de/mapservice_gs/CONTIS_Facilities/ows?service=WFS&version=2.0.0&request=GetFeature&typeNames=CONTIS_Facilities:Data_Cables&outputFormat=application/json&srsName=EPSG:4326" }]
      },
      {
        titel: { de: "Norden: zwei Weltkabel sind Geschichte", en: "Norden: two world cables are history", tr: "Norden: iki dünya kablosu tarih oldu" },
        text: {
          de: "In Norden in Ostfriesland endeten TAT-14 aus den USA und SEA-ME-WE 3, das bis nach Asien und Australien reichte. TAT-14 wurde am 15. Dezember 2020 abgeschaltet, SEA-ME-WE 3 am 2. Dezember 2024.",
          en: "Norden in East Frisia was the end point of TAT-14 from the USA and of SEA-ME-WE 3, which reached as far as Asia and Australia. TAT-14 was switched off on 15 December 2020, SEA-ME-WE 3 on 2 December 2024.",
          tr: "Doğu Frizya'daki Norden, ABD'den gelen TAT-14'ün ve Asya ile Avustralya'ya kadar uzanan SEA-ME-WE 3'ün uç noktasıydı. TAT-14 15 Aralık 2020'de, SEA-ME-WE 3 ise 2 Aralık 2024'te kapatıldı."
        },
        quellen: [{ name: "Submarine Cable Networks: TAT-14", url: "https://www.submarinenetworks.com/en/systems/trans-atlantic/tat-14" }, { name: "Submarine Cable Networks: SEA-ME-WE 3", url: "https://www.submarinenetworks.com/en/systems/asia-europe-africa/smw3" }]
      },
      {
        titel: { de: "Sassnitz: erst Bomben räumen, dann Kabel legen", en: "Sassnitz: clear the bombs first, then lay the cable", tr: "Sassnitz: önce bombalar, sonra kablo" },
        text: {
          de: "Für das Kabel von Bornholm nach Rügen mussten vor der deutschen Küste mehr als 200 Bomben aus dem Zweiten Weltkrieg geräumt werden. Seit März 2024 ist die Strecke Teil einer 2.600 km langen Verbindung von Nordschweden nach Berlin.",
          en: "For the cable from Bornholm to Rügen more than 200 bombs from the Second World War had to be cleared off the German coast. Since March 2024 the route has been part of a 2,600 km link from northern Sweden to Berlin.",
          tr: "Bornholm'dan Rügen'e uzanan kablo için Alman kıyısı açıklarında İkinci Dünya Savaşı'ndan kalma 200'den fazla bomba temizlendi. Hat, Mart 2024'ten beri Kuzey İsveç'ten Berlin'e uzanan 2.600 km'lik bağlantının parçasıdır."
        },
        quellen: [{ name: "GlobalConnect completes largest Nordic digital infrastructure project in a decade", url: "https://www.mynewsdesk.com/globalconnect/pressreleases/globalconnect-completes-largest-nordic-digital-infrastructure-project-in-a-decade-3310786" }]
      }
    ]
  },
  TR: {
    text: {
      de: "Die Türkei liegt zwischen drei Kabelwelten: dem Mittelmeer mit Verbindungen bis Singapur, dem Schwarzen Meer und den eigenen Meerengen. Marmaris ist der Anlandeort für das Fernkabel nach Asien, Istanbul der Knoten für Mittelmeer und Schwarzes Meer.",
      en: "Turkey lies between three cable worlds: the Mediterranean with links as far as Singapore, the Black Sea and its own straits. Marmaris is the landing place for the long-distance cable to Asia, Istanbul the hub for the Mediterranean and the Black Sea.",
      tr: "Türkiye üç kablo dünyasının arasında yer alır: Singapur'a kadar uzanan bağlantılarıyla Akdeniz, Karadeniz ve kendi boğazları. Marmaris Asya'ya giden uzun mesafe kablosunun karaya çıkış yeri, İstanbul ise Akdeniz ile Karadeniz'in düğümüdür."
    },
    punkte: [
      {
        titel: { de: "Drei Kabel durch den Bosporus", en: "Three cables through the Bosphorus", tr: "Boğaz'ın altında üç kablo" },
        text: {
          de: "Der Bericht der Regulierungsbehörde BTK nennt sechs Seekabel, die nur innerhalb der Türkei verlaufen: drei durch den Bosporus mit 1.587 bis 2.039 m, eines durch das Goldene Horn mit 276 m, eines über den Golf von İzmit mit 9.100 m und eines bei Marmaris mit 6.115 m. Die Tabelle nennt keine Einheit; nach der Entfernung der Orte sind es Meter.",
          en: "The report of the regulator BTK names six submarine cables that run only within Turkey: three through the Bosphorus of 1,587 to 2,039 m, one through the Golden Horn of 276 m, one across the Gulf of İzmit of 9,100 m and one near Marmaris of 6,115 m. The table gives no unit; judging by the distance between the places they are metres.",
          tr: "BTK raporu yalnızca Türkiye içinde uzanan altı denizaltı kablosu sayar: Boğaz'da 1.587 ile 2.039 m arasında üç kablo, Haliç'te 276 m, İzmit Körfezi'nde 9.100 m ve Marmaris yakınında 6.115 m. Tabloda birim yazmıyor; yerler arasındaki mesafeye göre bunlar metredir."
        },
        quellen: [{ name: "BTK: Denizaltı Kablolarının Dünya Haberleşmesindeki Önemi, 2026", url: "https://www.btk.gov.tr/s3/web-btk-site/7708c26c-5161-4919-8b3d-daa31d4ac8fb/2026/05/6f101a20-010a-4295-bd1c-688a69e96da5.pdf" }]
      },
      {
        titel: { de: "Geplant: von Izmir über Kreta nach Mailand", en: "Planned: from Izmir via Crete to Milan", tr: "Planlanan: İzmir'den Girit üzerinden Milano'ya" },
        text: {
          de: "Turkcell und Sparkle haben im März 2025 eine Absichtserklärung für ein Kabel von Izmir nach Chania auf Kreta unterzeichnet. Dort soll es an das Kabel BlueMed nach Mailand anschließen, zusammen rund 4.000 km. Eine Absichtserklärung ist noch kein Baubeginn.",
          en: "In March 2025 Turkcell and Sparkle signed a memorandum of understanding for a cable from Izmir to Chania on Crete. There it is to connect to the BlueMed cable to Milan, about 4,000 km in total. A memorandum does not mean construction has started.",
          tr: "Turkcell ve Sparkle, Mart 2025'te İzmir'den Girit'teki Hanya'ya uzanacak bir kablo için mutabakat zaptı imzaladı. Kablo orada Milano'ya giden BlueMed kablosuna bağlanacak, toplam yaklaşık 4.000 km. Mutabakat zaptı inşaatın başladığı anlamına gelmez."
        },
        quellen: [{ name: "TelecomTV: Sparkle, Turkcell plan new subsea cable to link Izmir to Milan", url: "https://www.telecomtv.com/content/access-evolution/sparkle-turkcell-plan-new-subsea-cable-to-link-izmir-to-milan-52552" }]
      },
      {
        titel: { de: "Nicht Teil des Seerechtsübereinkommens", en: "Not a party to the law of the sea convention", tr: "Deniz hukuku sözleşmesine taraf değil" },
        text: {
          de: "Das Seerechtsübereinkommen der Vereinten Nationen von 1982 enthält die Regeln zum Schutz von Seekabeln. Die Türkei ist laut BTK keine Vertragspartei, vor allem wegen der Breite des Küstenmeers und der verpflichtenden Gerichtsbarkeit.",
          en: "The United Nations Convention on the Law of the Sea of 1982 contains the rules protecting submarine cables. According to BTK, Turkey is not a party, mainly because of the breadth of the territorial sea and compulsory jurisdiction.",
          tr: "1982 tarihli Birleşmiş Milletler Deniz Hukuku Sözleşmesi, denizaltı kablolarını koruyan kuralları içerir. BTK'ya göre Türkiye, başlıca karasularının genişliği ve zorunlu yargı yetkisi nedeniyle sözleşmeye taraf değildir."
        },
        quellen: [{ name: "BTK: Denizaltı Kablolarının Dünya Haberleşmesindeki Önemi, 2026", url: "https://www.btk.gov.tr/s3/web-btk-site/7708c26c-5161-4919-8b3d-daa31d4ac8fb/2026/05/6f101a20-010a-4295-bd1c-688a69e96da5.pdf" }]
      }
    ]
  }
};
