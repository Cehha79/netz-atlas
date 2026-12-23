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
  },
  US: {
    text: {
      de: "Die USA hängen an zwei Ozeanen: An der Ostküste kommen die Kabel aus Europa und Südamerika an, an der Westküste die aus Asien und Australien. In dieser Auswahl hat kein Land mehr Kabel.",
      en: "The United States is connected across two oceans: cables from Europe and South America arrive on the east coast, those from Asia and Australia on the west coast. No country has more cables in this selection.",
      tr: "ABD iki okyanusa bağlıdır: Avrupa ve Güney Amerika'dan gelen kablolar doğu kıyısına, Asya ve Avustralya'dan gelenler batı kıyısına ulaşır. Bu seçkide hiçbir ülkenin daha fazla kablosu yoktur."
    },
    punkte: [
      {
        titel: { de: "Nach dem Sturm weiter nach Süden", en: "Further south after the storm", tr: "Fırtınadan sonra daha güneye" },
        text: {
          de: "Im Oktober 2012 traf der Sturm Sandy genau die Küste von New Jersey und New York, an der damals die meisten Transatlantikkabel ankamen. Die Seekabel selbst blieben weitgehend heil, doch an Land fielen Netze stundenlang aus. Microsoft suchte danach eine getrennte Strecke und baute mit Facebook und Telxius das Kabel MAREA, das weiter südlich in Virginia Beach ankommt.",
          en: "In October 2012 storm Sandy hit precisely the coast of New Jersey and New York where most transatlantic cables landed at the time. The submarine cables themselves were largely unscathed, but networks on land failed for hours. Microsoft then looked for a separate route and, with Facebook and Telxius, built the MAREA cable, which lands further south in Virginia Beach.",
          tr: "Ekim 2012'de Sandy fırtınası, o dönemde Atlantik ötesi kabloların çoğunun karaya çıktığı New Jersey ve New York kıyısını vurdu. Denizaltı kablolarının kendisi büyük ölçüde zarar görmedi, ancak karadaki ağlar saatlerce kesildi. Microsoft bunun üzerine ayrı bir güzergâh aradı ve Facebook ile Telxius'la birlikte daha güneyde, Virginia Beach'te karaya çıkan MAREA kablosunu inşa etti."
        },
        quellen: [{ name: "RIPE Labs: Superstorm Sandy and the Global Internet (2012)", url: "https://labs.ripe.net/author/gih/superstorm-sandy-and-the-global-internet" }, { name: "Ocean News & Technology: Microsoft, Facebook and Telxius Complete Marea (2017)", url: "https://oceannews.com/news/subsea-cable/microsoft-facebook-and-telxius-complete-marea-transatlantic-cable/" }]
      },
      {
        titel: { de: "Kein Kabel ohne Lizenz, seit 1921", en: "No cable without a licence, since 1921", tr: "1921'den beri lisanssız kablo yok" },
        text: {
          de: "Ein Gesetz vom 27. Mai 1921 verbietet, ohne schriftliche Lizenz ein Seekabel zwischen den USA und dem Ausland anzulanden oder zu betreiben. Es gilt bis heute. Im August 2025 beschloss die Behörde FCC strengere Regeln: Betreiber müssen Pläne für die Sicherheit ihrer Kabel führen, neue Kabel dürfen keine Technik von der Sperrliste der FCC enthalten.",
          en: "A law of 27 May 1921 forbids landing or operating a submarine cable between the United States and a foreign country without a written licence. It still applies today. In August 2025 the regulator FCC adopted stricter rules: operators must maintain security plans for their cables, and new cables must not contain equipment on the FCC's Covered List.",
          tr: "27 Mayıs 1921 tarihli bir yasa, ABD ile yabancı bir ülke arasında yazılı lisans olmadan denizaltı kablosu karaya çıkarmayı veya işletmeyi yasaklar. Yasa bugün de geçerlidir. Ağustos 2025'te düzenleyici kurum FCC daha sıkı kurallar kabul etti: İşletmeciler kabloları için güvenlik planları bulundurmak zorunda, yeni kablolarda FCC'nin yasaklı listesindeki donanım kullanılamaz."
        },
        quellen: [{ name: "47 U.S. Code § 34", url: "https://www.law.cornell.edu/uscode/text/47/34" }, { name: "Federal Register: Review of Submarine Cable Landing License Rules (27.10.2025)", url: "https://www.govinfo.gov/content/pkg/FR-2025-10-27/html/2025-19658.htm" }]
      },
      {
        titel: { de: "Zwei Kabelschiffe in Bereitschaft", en: "Two cable ships on standby", tr: "Hazırda bekleyen iki kablo gemisi" },
        text: {
          de: "Damit Seekabel auch in einer Krise repariert werden können, schreibt ein Gesetz eine eigene kleine Flotte vor: die Cable Security Fleet mit zwei privaten Kabelschiffen unter US-Flagge. Dafür sind von 2021 bis 2035 bis zu 10 Millionen Dollar im Jahr bewilligt.",
          en: "So that submarine cables can be repaired even in a crisis, a law requires a small dedicated fleet: the Cable Security Fleet with two privately owned cable ships under the US flag. Up to 10 million dollars a year are authorised for this from 2021 to 2035.",
          tr: "Denizaltı kablolarının kriz anında da onarılabilmesi için bir yasa küçük bir özel filo öngörür: ABD bayraklı, özel mülkiyetteki iki kablo gemisinden oluşan Cable Security Fleet. Bunun için 2021'den 2035'e kadar yılda 10 milyon dolara kadar ödenek öngörülmüştür."
        },
        quellen: [{ name: "46 U.S. Code § 53202", url: "https://www.law.cornell.edu/uscode/text/46/53202" }, { name: "46 U.S. Code § 53209", url: "https://www.law.cornell.edu/uscode/text/46/53209" }]
      }
    ]
  },
  GB: {
    text: {
      de: "Großbritannien ist die Brücke zwischen Amerika und Europa. Die meisten Kabel dieser Auswahl kommen im Südwesten an Land, viele davon in Bude in Cornwall. Der große Umschlagplatz ist London.",
      en: "The United Kingdom is the bridge between America and Europe. Most cables in this selection come ashore in the south-west, many of them at Bude in Cornwall. The big hub is London.",
      tr: "Birleşik Krallık, Amerika ile Avrupa arasındaki köprüdür. Bu seçkideki kabloların çoğu güneybatıda, birçoğu Cornwall'daki Bude'de karaya çıkar. Büyük aktarma noktası Londra'dır."
    },
    punkte: [
      {
        titel: { de: "Zwei Kabel, drei Viertel der Kapazität", en: "Two cables, three quarters of the capacity", tr: "İki kablo, kapasitenin dörtte üçü" },
        text: {
          de: "Ein Ausschuss des britischen Parlaments zählte 2025 rund 64 Seekabel, von denen etwa 50 in Betrieb sein sollen. Die Zahl täuscht aber: Nur zwei Kabel stellen 75 Prozent der britischen Kapazität über den Atlantik, und beide kommen in Bude an.",
          en: "In 2025 a committee of the UK Parliament counted around 64 submarine cables, about 50 of which are thought to be active. But the number is misleading: just two cables account for 75 percent of the UK's transatlantic capacity, and both land at Bude.",
          tr: "Birleşik Krallık Parlamentosu'nun bir komisyonu 2025'te yaklaşık 64 denizaltı kablosu saydı; bunların 50 kadarının hizmette olduğu düşünülüyor. Ancak sayı yanıltıcı: Ülkenin Atlantik ötesi kapasitesinin yüzde 75'ini yalnızca iki kablo sağlıyor ve ikisi de Bude'de karaya çıkıyor."
        },
        quellen: [{ name: "UK Parliament, JCNSS: Subsea telecommunications cables: resilience and crisis preparedness (19.09.2025)", url: "https://publications.parliament.uk/pa/jt5901/jtselect/jtnatsec/723/report.html" }]
      },
      {
        titel: { de: "Shetland ohne Netz", en: "Shetland cut off", tr: "Shetland bağlantısız kaldı" },
        text: {
          de: "Am 20. Oktober 2022 riss das Kabel zwischen Shetland und Orkney. Telefon, Mobilfunk und Internet fielen auf den Shetlandinseln aus, viele Kartenzahlungen gingen nicht mehr. Der Betreiber geht von einem Versehen mit Fischereigerät aus. Kurz zuvor war schon das zweite Kabel der Inseln beschädigt worden, das zu den Färöern führt.",
          en: "On 20 October 2022 the cable between Shetland and Orkney broke. Phones, mobile networks and internet failed on the Shetland Islands, and many card payments stopped working. The operator believes it was an accident with fishing gear. Shortly before, the islands' second cable, which leads to the Faroe Islands, had already been damaged.",
          tr: "20 Ekim 2022'de Shetland ile Orkney arasındaki kablo koptu. Shetland Adaları'nda telefon, mobil şebeke ve internet kesildi, birçok kartlı ödeme yapılamadı. İşletmeci bunun balıkçılık donanımından kaynaklanan bir kaza olduğunu düşünüyor. Kısa süre önce adaların Faroe Adaları'na giden ikinci kablosu da hasar görmüştü."
        },
        quellen: [{ name: "Shetland News: Subsea cable fault took place a few kilometres off Shetland (25.10.2022)", url: "https://www.shetnews.co.uk/2022/10/25/subsea-cable-fault-took-place-a-few-kilometres-off-shetland-telecoms-chief-says" }, { name: "The National: Shetland cut off after undersea cable broken (20.10.2022)", url: "https://www.thenationalnews.com/world/uk-news/2022/10/21/scotland-shetland-islands-power-outage" }, { name: "UK Parliament, JCNSS: Subsea telecommunications cables: resilience and crisis preparedness (19.09.2025)", url: "https://publications.parliament.uk/pa/jt5901/jtselect/jtnatsec/723/report.html" }]
      },
      {
        titel: { de: "Porthcurno: Weltnetz seit 1870", en: "Porthcurno: a world network since 1870", tr: "Porthcurno: 1870'ten beri dünya ağı" },
        text: {
          de: "Im Juni 1870 kam in der Bucht von Porthcurno in Cornwall ein Telegrafenkabel an Land, das Großbritannien mit Indien verband. Eine Nachricht brauchte statt sechs Wochen nur noch neun Minuten. Heute ist die alte Station ein Museum.",
          en: "In June 1870 a telegraph cable that connected Britain with India came ashore in the cove of Porthcurno in Cornwall. A message took nine minutes instead of six weeks. Today the old station is a museum.",
          tr: "Haziran 1870'te Cornwall'daki Porthcurno koyunda, Britanya'yı Hindistan'a bağlayan bir telgraf kablosu karaya çıktı. Bir mesaj altı hafta yerine dokuz dakikada ulaşıyordu. Eski istasyon bugün müzedir."
        },
        quellen: [{ name: "PK Porthcurno: Our History", url: "https://pkporthcurno.com/?p=654" }]
      }
    ]
  },
  EG: {
    text: {
      de: "Ägypten ist die Landbrücke zwischen Mittelmeer und Rotem Meer. Alle Kabel dieser Auswahl zwischen Europa und Asien gehen hier an Land, queren das Land und tauchen auf der anderen Seite wieder ins Meer.",
      en: "Egypt is the land bridge between the Mediterranean and the Red Sea. All cables in this selection between Europe and Asia come ashore here, cross the country and return to the sea on the other side.",
      tr: "Mısır, Akdeniz ile Kızıldeniz arasındaki kara köprüsüdür. Bu seçkide Avrupa ile Asya arasındaki kabloların tümü burada karaya çıkar, ülkeyi geçer ve diğer tarafta yeniden denize girer."
    },
    punkte: [
      {
        titel: { de: "15 Kabel, 12 Wege durch das Land", en: "15 cables, 12 routes across the country", tr: "15 kablo, ülke içinden 12 güzergâh" },
        text: {
          de: "Nach Angaben des ägyptischen Kommunikationsministeriums gehören zum Netz von Telecom Egypt 15 Seekabel in Betrieb und 12 Strecken über Land. Das Kabel 2Africa etwa kommt in Ras Ghareb und in Port Said an; dazwischen verbinden es zwei getrennte Landwege neben dem Suezkanal.",
          en: "According to Egypt's communications ministry, Telecom Egypt's network includes 15 submarine cables in service and 12 routes over land. The 2Africa cable, for example, lands at Ras Ghareb and Port Said; in between, two separate land routes next to the Suez Canal connect it.",
          tr: "Mısır İletişim Bakanlığı'na göre Telecom Egypt'in ağında hizmette olan 15 denizaltı kablosu ve 12 kara güzergâhı var. Örneğin 2Africa kablosu Ras Ghareb ve Port Said'de karaya çıkar; ikisini Süveyş Kanalı'nın yanındaki iki ayrı kara güzergâhı bağlar."
        },
        quellen: [{ name: "SubTel Forum: Telecom Egypt Lands New Red Sea Cable at Sharm El Sheikh (07.12.2026)", url: "https://subtelforum.com/telecom-egypt-lands-red-sea-cable-sharm-el-sheikh/" }, { name: "Telecom Egypt: The Completion of 2Africa", url: "https://ir.te.eg/en/CorporateNews/PressRelease/232/The-Completion-of-2Africa-A-Consortium-Milestone-for-Global-Connectivity" }]
      },
      {
        titel: { de: "Neuer Weg über den Sinai", en: "A new route across Sinai", tr: "Sina üzerinden yeni yol" },
        text: {
          de: "Im Dezember 2026 meldete Telecom Egypt beide Landungen eines neuen, rund 200 km langen Kabels: in Scharm El-Scheich und in Ras Ghareb auf der anderen Seite des Golfs von Suez. Bis Ende 2027 soll es nach Taba weitergehen. Einen Termin für den Betrieb des ersten Abschnitts nannte das Unternehmen nicht.",
          en: "In December 2026 Telecom Egypt reported both landings of a new cable about 200 km long: at Sharm El Sheikh and at Ras Ghareb on the other side of the Gulf of Suez. It is to be extended to Taba by the end of 2027. The company gave no date for the first section to enter service.",
          tr: "Telecom Egypt, Aralık 2026'da yaklaşık 200 km uzunluğundaki yeni bir kablonun iki karaya çıkışını duyurdu: Şarm El-Şeyh ve Süveyş Körfezi'nin karşı yakasındaki Ras Ghareb. Hattın 2027 sonuna kadar Taba'ya uzatılması planlanıyor. Şirket ilk bölümün hizmete gireceği tarihi açıklamadı."
        },
        quellen: [{ name: "SubTel Forum: Telecom Egypt Lands New Red Sea Cable at Sharm El Sheikh (07.12.2026)", url: "https://subtelforum.com/telecom-egypt-lands-red-sea-cable-sharm-el-sheikh/" }, { name: "Telecom Egypt: Sharm El Sheikh–Taba Subsea Cable", url: "https://ir.te.eg/en/CorporateNews/PressRelease/10246/Telecom-Egypt-to-Advance-Egypt-s-Eastern-Digital-Corridor-with-a-Multiple-Petabit-Sharm-El-Sheikh-Taba-Subsea-Cable-in-Accordance-with-its-New-Strategy" }]
      },
      {
        titel: { de: "2013: Taucher am Kabel", en: "2013: divers at the cable", tr: "2013: Kablodaki dalgıçlar" },
        text: {
          de: "Im März 2013 nahm die ägyptische Marine vor Alexandria drei Taucher in einem Fischerboot fest. Laut Militär wollten sie ein Kabel von Telecom Egypt durchtrennen; ein Motiv wurde nicht genannt. Dass das Internet schon seit Tagen langsam war, lag nach Angaben des Unternehmens an einem anderen Kabel, das ein Schiff beschädigt hatte.",
          en: "In March 2013 the Egyptian navy arrested three divers in a fishing boat off Alexandria. According to the military they were trying to cut a Telecom Egypt cable; no motive was given. The company said that the internet had already been slow for days because of another cable, which a ship had damaged.",
          tr: "Mart 2013'te Mısır donanması İskenderiye açıklarında bir balıkçı teknesindeki üç dalgıcı gözaltına aldı. Orduya göre Telecom Egypt'e ait bir kabloyu kesmeye çalışıyorlardı; bir neden açıklanmadı. Şirkete göre internetin günlerdir yavaş olmasının nedeni, bir geminin hasar verdiği başka bir kabloydu."
        },
        quellen: [{ name: "CBS News / AP: Egypt: Divers caught cutting Internet cable (28.03.2013)", url: "https://www.cbsnews.com/news/egypt-divers-caught-cutting-internet-cable" }]
      }
    ]
  }
};
