// Schutz und Recht: Meereszonen nach dem Seerechtsübereinkommen (UNCLOS), Wortlaute der entscheidenden Artikel,
// Einordnung bekannter Fälle und Maßnahmen von EU, NATO, ITU, USA, Taiwan und weiteren 2024 bis 2026. Von Hand gepflegt.
// Wortlaute aus dem amtlichen englischen Text; Auslegung ist gekennzeichnet. Keine Rechtsberatung.
// Quelle: DOKU/Claude Ausgabe/Recherche Schutz und Recht 2026-11-30.md
window.NETZ_RECHT_STAND = { geprueftAm: "2026-11-30", unclos: "https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf", konvention1884: "https://legal.un.org/legislativeseries/pdfs/chapters/book1/book1_part3_chp2.pdf" };

window.NETZ_ZONEN = [
  {
    id: "kuestenmeer",
    bis: 12,
    name: {
      de: "Küstenmeer",
      en: "Territorial sea",
      tr: "Karasuları"
    },
    lage: {
      de: "Bis 12 Seemeilen (rund 22 km) ab der Basislinie gehört das Meer zum Staatsgebiet. Der Küstenstaat darf Gesetze zum Schutz von Kabeln erlassen, und fremde Schiffe müssen sie befolgen.",
      en: "Up to 12 nautical miles (about 22 km) from the baseline the sea is part of the state's territory. The coastal state may adopt laws to protect cables, and foreign ships must comply with them.",
      tr: "Esas hattan 12 deniz miline (yaklaşık 22 km) kadar deniz devlet topraklarının parçasıdır. Kıyı devleti kabloları korumak için yasa çıkarabilir ve yabancı gemiler bunlara uymak zorundadır."
    },
    handeln: {
      de: "Der Küstenstaat, voll. Eingeschränkt sind nur Festnahmen an Bord durchfahrender Schiffe, und auch das nicht, wenn die Folgen den Küstenstaat treffen.",
      en: "The coastal state, fully. Only arrests on board ships in passage are restricted, and not even those if the consequences affect the coastal state.",
      tr: "Kıyı devleti, tam olarak. Yalnızca geçiş hâlindeki gemilerde gözaltı kısıtlıdır; sonuçlar kıyı devletini etkiliyorsa o da kısıtlı değildir."
    },
    artikel: [
      "21-1-c",
      "2-1",
      "27"
    ]
  },
  {
    id: "anschlusszone",
    bis: 24,
    name: {
      de: "Anschlusszone",
      en: "Contiguous zone",
      tr: "Bitişik bölge"
    },
    lage: {
      de: "Bis 24 Seemeilen darf der Küstenstaat nur Zoll, Steuern, Einreise und Gesundheit kontrollieren. Für Kabel gibt ihm diese Zone keine zusätzlichen Rechte.",
      en: "Up to 24 nautical miles the coastal state may only enforce customs, fiscal, immigration and sanitary laws. This zone gives it no additional rights over cables.",
      tr: "24 deniz miline kadar kıyı devleti yalnızca gümrük, vergi, göç ve sağlık denetimi yapabilir. Bu bölge ona kablolar üzerinde ek hak vermez."
    },
    handeln: {
      de: "Für Kabel wie in der Wirtschaftszone: Flaggenstaat und Staat der Täter.",
      en: "For cables as in the economic zone: the flag state and the state of the perpetrators.",
      tr: "Kablolar için ekonomik bölgedeki gibi: bayrak devleti ve faillerin devleti."
    },
    artikel: [
      "33-1"
    ]
  },
  {
    id: "awz",
    bis: 200,
    name: {
      de: "Ausschließliche Wirtschaftszone",
      en: "Exclusive economic zone",
      tr: "Münhasır ekonomik bölge"
    },
    lage: {
      de: "Bis 200 Seemeilen gehören Fische, Öl, Gas und Windkraft dem Küstenstaat, nicht aber die Kabel. Alle Staaten dürfen hier Kabel legen; für Schiffe gelten die Regeln der Hohen See. Die meisten Schäden der letzten Jahre lagen in dieser Zone.",
      en: "Up to 200 nautical miles fish, oil, gas and wind belong to the coastal state, but not the cables. All states may lay cables here; ships are governed by the rules of the high seas. Most damage of recent years occurred in this zone.",
      tr: "200 deniz miline kadar balık, petrol, gaz ve rüzgâr kıyı devletinindir, ancak kablolar değil. Burada tüm devletler kablo döşeyebilir; gemiler için açık deniz kuralları geçerlidir. Son yılların hasarlarının çoğu bu bölgede oldu."
    },
    handeln: {
      de: "Sicher: der Flaggenstaat und der Staat der Täter. Umstritten: ob der Küstenstaat verfolgen darf, weil die Folgen auf seinem Gebiet eintreten. Die beiden Gerichte in Helsinki haben das im Fall Eagle S gegensätzlich entschieden.",
      en: "Certain: the flag state and the state of the perpetrators. Disputed: whether the coastal state may prosecute because the consequences occur on its territory. The two courts in Helsinki decided this in opposite ways in the Eagle S case.",
      tr: "Kesin: bayrak devleti ve faillerin devleti. Tartışmalı: sonuçlar kendi topraklarında ortaya çıktığı için kıyı devletinin kovuşturma yapıp yapamayacağı. Helsinki'deki iki mahkeme Eagle S davasında bunu birbirine zıt biçimde karara bağladı."
    },
    artikel: [
      "58-1",
      "58-2",
      "97-1",
      "113"
    ]
  },
  {
    id: "hohesee",
    bis: null,
    name: {
      de: "Hohe See",
      en: "High seas",
      tr: "Açık deniz"
    },
    lage: {
      de: "Jenseits der 200 Seemeilen gehört das Meer niemandem. Kabel zu legen ist frei, und ein Schiff untersteht allein seinem Flaggenstaat. Ein Recht, ein Schiff wegen eines Kabelschadens zu betreten, gibt es nicht.",
      en: "Beyond 200 nautical miles the sea belongs to no one. Laying cables is free, and a ship is subject only to its flag state. There is no right to board a ship because of cable damage.",
      tr: "200 deniz milinin ötesinde deniz kimseye ait değildir. Kablo döşemek serbesttir ve bir gemi yalnızca bayrak devletine tabidir. Kablo hasarı nedeniyle bir gemiye çıkma hakkı yoktur."
    },
    handeln: {
      de: "Der Flaggenstaat und der Staat der Täter. Jeder Staat muss Kabelschäden durch eigene Schiffe und Bürger unter Strafe stellen.",
      en: "The flag state and the state of the perpetrators. Every state must make cable damage by its own ships and nationals a punishable offence.",
      tr: "Bayrak devleti ve faillerin devleti. Her devlet kendi gemileri ve vatandaşlarının verdiği kablo hasarını suç saymak zorundadır."
    },
    artikel: [
      "87-1-c",
      "92-1",
      "110",
      "113"
    ]
  }
];

window.NETZ_ARTIKEL = [
  {
    id: "2-1",
    nummer: "UNCLOS Art. 2(1)",
    wortlaut: "The sovereignty of a coastal State extends, beyond its land territory and internal waters … to an adjacent belt of sea, described as the territorial sea.",
    kern: {
      de: "Das Küstenmeer gehört zum Staatsgebiet.",
      en: "The territorial sea is part of the state's territory.",
      tr: "Karasuları devlet topraklarının parçasıdır."
    }
  },
  {
    id: "21-1-c",
    nummer: "UNCLOS Art. 21(1)(c)",
    wortlaut: "The coastal State may adopt laws and regulations … relating to innocent passage through the territorial sea, in respect of … (c) the protection of cables and pipelines",
    kern: {
      de: "Im Küstenmeer darf der Küstenstaat Gesetze zum Schutz von Kabeln erlassen.",
      en: "In the territorial sea the coastal state may adopt laws to protect cables.",
      tr: "Kıyı devleti karasularında kabloları korumak için yasa çıkarabilir."
    }
  },
  {
    id: "27",
    nummer: "UNCLOS Art. 27(1)(a)",
    wortlaut: "The criminal jurisdiction of the coastal State should not be exercised on board a foreign ship passing through the territorial sea … save only in the following cases: (a) if the consequences of the crime extend to the coastal State",
    kern: {
      de: "Festnahmen an Bord durchfahrender Schiffe nur in Ausnahmen, etwa wenn die Folgen den Küstenstaat treffen.",
      en: "Arrests on board ships in passage only in exceptional cases, for example if the consequences affect the coastal state.",
      tr: "Geçiş hâlindeki gemilerde gözaltı yalnızca istisnai durumlarda, örneğin sonuçlar kıyı devletini etkiliyorsa."
    }
  },
  {
    id: "33-1",
    nummer: "UNCLOS Art. 33(1)",
    wortlaut: "In a zone contiguous to its territorial sea … the coastal State may exercise the control necessary to prevent infringement of its customs, fiscal, immigration or sanitary laws",
    kern: {
      de: "In der Anschlusszone nur Kontrolle von Zoll, Steuern, Einreise und Gesundheit.",
      en: "In the contiguous zone only customs, fiscal, immigration and sanitary control.",
      tr: "Bitişik bölgede yalnızca gümrük, vergi, göç ve sağlık denetimi."
    }
  },
  {
    id: "58-1",
    nummer: "UNCLOS Art. 58(1)",
    wortlaut: "In the exclusive economic zone, all States … enjoy … the freedoms referred to in article 87 of navigation and overflight and of the laying of submarine cables and pipelines",
    kern: {
      de: "In der Wirtschaftszone dürfen alle Staaten Kabel legen und betreiben.",
      en: "In the economic zone all states may lay and operate cables.",
      tr: "Ekonomik bölgede tüm devletler kablo döşeyebilir ve işletebilir."
    }
  },
  {
    id: "58-2",
    nummer: "UNCLOS Art. 58(2)",
    wortlaut: "Articles 88 to 115 and other pertinent rules of international law apply to the exclusive economic zone in so far as they are not incompatible with this Part.",
    kern: {
      de: "Die Regeln der Hohen See, darunter Art. 97 und 113, gelten auch in der Wirtschaftszone.",
      en: "The rules of the high seas, including Articles 97 and 113, also apply in the economic zone.",
      tr: "Açık deniz kuralları, 97. ve 113. maddeler dahil, ekonomik bölgede de geçerlidir."
    }
  },
  {
    id: "87-1-c",
    nummer: "UNCLOS Art. 87(1)(c)",
    wortlaut: "Freedom of the high seas … comprises … (c) freedom to lay submarine cables and pipelines",
    kern: {
      de: "Auf der Hohen See ist es frei, Kabel zu legen.",
      en: "On the high seas laying cables is free.",
      tr: "Açık denizde kablo döşemek serbesttir."
    }
  },
  {
    id: "92-1",
    nummer: "UNCLOS Art. 92(1)",
    wortlaut: "Ships shall sail under the flag of one State only and … shall be subject to its exclusive jurisdiction on the high seas.",
    kern: {
      de: "Auf der Hohen See untersteht ein Schiff allein seinem Flaggenstaat.",
      en: "On the high seas a ship is subject only to its flag state.",
      tr: "Açık denizde bir gemi yalnızca bayrak devletine tabidir."
    }
  },
  {
    id: "97-1",
    nummer: "UNCLOS Art. 97(1)",
    wortlaut: "In the event of a collision or any other incident of navigation concerning a ship on the high seas, involving the penal or disciplinary responsibility of the master or of any other person in the service of the ship, no penal or disciplinary proceedings may be instituted against such person except before the judicial or administrative authorities either of the flag State or of the State of which such person is a national.",
    kern: {
      de: "Bei einem Zusammenstoß oder anderen „Navigationsvorfall“ darf nur der Flaggenstaat oder der Heimatstaat der Seeleute ein Strafverfahren führen. Was ein Navigationsvorfall ist, bestimmt das Übereinkommen nicht.",
      en: "In a collision or other “incident of navigation” only the flag state or the seafarers' home state may conduct criminal proceedings. The convention does not define what an incident of navigation is.",
      tr: "Bir çatışma veya başka bir “seyir olayı” durumunda yalnızca bayrak devleti ya da denizcilerin vatandaşı olduğu devlet ceza davası yürütebilir. Sözleşme seyir olayının ne olduğunu tanımlamaz."
    }
  },
  {
    id: "110",
    nummer: "UNCLOS Art. 110",
    wortlaut: "… a warship which encounters on the high seas a foreign ship … is not justified in boarding it unless there is reasonable ground for suspecting that: (a) the ship is engaged in piracy; (b) … slave trade; (c) … unauthorized broadcasting; (d) the ship is without nationality; or (e) … the ship is, in reality, of the same nationality as the warship.",
    kern: {
      de: "Ein Kriegsschiff darf ein fremdes Schiff auf der Hohen See nur in fünf Fällen betreten; Kabelschäden gehören nicht dazu.",
      en: "A warship may board a foreign ship on the high seas only in five cases; cable damage is not one of them.",
      tr: "Bir savaş gemisi açık denizde yabancı bir gemiye yalnızca beş durumda çıkabilir; kablo hasarı bunlardan biri değildir."
    }
  },
  {
    id: "113",
    nummer: "UNCLOS Art. 113",
    wortlaut: "Every State shall adopt the laws and regulations necessary to provide that the breaking or injury by a ship flying its flag or by a person subject to its jurisdiction of a submarine cable beneath the high seas done wilfully or through culpable negligence … shall be a punishable offence.",
    kern: {
      de: "Jeder Staat muss vorsätzliche oder grob fahrlässige Kabelschäden durch eigene Schiffe und Personen unter Strafe stellen.",
      en: "Every state must make wilful or culpably negligent cable damage by its own ships and persons a punishable offence.",
      tr: "Her devlet kendi gemileri ve kişilerinin kasten veya kusurlu ihmalle verdiği kablo hasarını suç saymak zorundadır."
    }
  },
  {
    id: "1884-2",
    nummer: "Konvention von 1884, Art. II",
    wortlaut: "The breaking or injury of a submarine cable, done wilfully or through culpable negligence, and resulting in the total or partial interruption or embarrassment of telegraphic communication, shall be a punishable offence …",
    kern: {
      de: "Schon 1884 vereinbarten Staaten in Paris, Kabelschäden unter Strafe zu stellen; die Konvention gilt außerhalb der Küstengewässer.",
      en: "As early as 1884 states agreed in Paris to make cable damage punishable; the convention applies outside coastal waters.",
      tr: "Devletler daha 1884'te Paris'te kablo hasarını suç saymayı kararlaştırdı; sözleşme kıyı sularının dışında geçerlidir."
    }
  }
];

window.NETZ_RECHTSFAELLE = [
  {
    id: "tp3-penghu-2025",
    zone: "kuestenmeer",
    name: "Hong Tai 58 (TP3)",
    notiz: {
      de: "rund 5 Seemeilen vor Tainan; Taiwan verurteilte nach eigenem Recht",
      en: "about 5 nautical miles off Tainan; Taiwan convicted under its own law",
      tr: "Tainan açıklarında yaklaşık 5 deniz mili; Tayvan kendi hukukuna göre mahkûm etti"
    }
  },
  {
    id: "ostsee-estlink2-2024",
    zone: "awz",
    name: "Eagle S",
    notiz: {
      de: "finnische Wirtschaftszone; Zuständigkeit erst verneint, dann bejaht",
      en: "Finnish economic zone; jurisdiction first denied, then affirmed",
      tr: "Finlandiya ekonomik bölgesi; yetki önce reddedildi, sonra kabul edildi"
    }
  },
  {
    id: "fitburg-2025",
    zone: "awz",
    name: "Fitburg",
    notiz: {
      de: "außerhalb der finnischen Hoheitsgewässer; Vorsatz, Folgen in Finnland",
      en: "outside Finnish territorial waters; intent, consequences in Finland",
      tr: "Fin karasularının dışında; kast, sonuçlar Finlandiya'da"
    }
  },
  {
    id: "ostsee-lettland-gotland-2025",
    zone: "awz",
    name: "Vezhen",
    notiz: {
      de: "schwedische Wirtschaftszone; Schweden stellte die Ermittlungen als Unfall ein",
      en: "Swedish economic zone; Sweden closed the investigation as an accident",
      tr: "İsveç ekonomik bölgesi; İsveç soruşturmayı kaza olarak kapattı"
    }
  }
];

// gruppe: eu, nato, itu, usa, taiwan oder weitere. verbindlich: true nur bei Gesetz, Verordnung oder Sanktion.
window.NETZ_MASSNAHMEN = [
  {
    id: "eu-empfehlung-2024",
    datum: "2024-02-26",
    akteur: {
      de: "EU-Kommission",
      en: "European Commission",
      tr: "AB Komisyonu"
    },
    gruppe: "eu",
    titel: {
      de: "Empfehlung zu sicheren Seekabeln",
      en: "Recommendation on secure submarine cables",
      tr: "Güvenli denizaltı kabloları tavsiyesi"
    },
    text: {
      de: "Empfehlung (EU) 2024/779: Kartierung der Kabel, Risikobewertung, eine gemeinsame Werkzeugkiste und Vorrangprojekte.",
      en: "Recommendation (EU) 2024/779: mapping of cables, risk assessment, a common toolbox and priority projects.",
      tr: "Tavsiye (AB) 2024/779: kabloların haritalanması, risk değerlendirmesi, ortak bir araç seti ve öncelikli projeler."
    },
    verbindlich: false,
    quelle: {
      name: "EU-Kommission: Recommendation on the security and resilience of submarine cable infrastructures",
      url: "https://digital-strategy.ec.europa.eu/en/library/recommendation-security-and-resilience-submarine-cable-infrastructures"
    }
  },
  {
    id: "nato-zentrum-2024",
    datum: "2024-05",
    akteur: {
      de: "NATO",
      en: "NATO",
      tr: "NATO"
    },
    gruppe: "nato",
    titel: {
      de: "Zentrum für Unterwasser-Infrastruktur",
      en: "Centre for undersea infrastructure",
      tr: "Denizaltı altyapı merkezi"
    },
    text: {
      de: "Beim Seekommando MARCOM in Northwood entsteht ein Zentrum für die Sicherheit kritischer Unterwasser-Infrastruktur, dazu ein Netz aus Verbündeten und Industrie.",
      en: "At the maritime command MARCOM in Northwood a centre for the security of critical undersea infrastructure is set up, together with a network of allies and industry.",
      tr: "Northwood'daki deniz komutanlığı MARCOM'da kritik denizaltı altyapısının güvenliği için bir merkez ve müttefikler ile sanayiden oluşan bir ağ kuruldu."
    },
    verbindlich: false,
    quelle: {
      name: "NATO: NATO's maritime activities",
      url: "https://www.nato.int/en/what-we-do/operations-and-missions/natos-maritime-activities"
    }
  },
  {
    id: "itu-gremium-2024",
    datum: "2024-11-29",
    akteur: {
      de: "ITU und ICPC",
      en: "ITU and ICPC",
      tr: "ITU ve ICPC"
    },
    gruppe: "itu",
    titel: {
      de: "Beratungsgremium für widerstandsfähige Seekabel",
      en: "Advisory body for submarine cable resilience",
      tr: "Denizaltı kablosu dayanıklılığı danışma kurulu"
    },
    text: {
      de: "Die Fernmeldeunion und der Branchenverband ICPC gründen ein Gremium mit 40 Mitgliedern aus Staaten und Industrie, geleitet von Nigeria und Portugal.",
      en: "The telecommunication union and the industry body ICPC set up a body of 40 members from states and industry, chaired by Nigeria and Portugal.",
      tr: "Telekomünikasyon birliği ve sektör kuruluşu ICPC, devletlerden ve sanayiden 40 üyeli, Nijerya ve Portekiz başkanlığında bir kurul oluşturdu."
    },
    verbindlich: false,
    quelle: {
      name: "ITU: Advisory body for submarine cable resilience (29.11.2024)",
      url: "https://www.itu.int/en/mediacentre/Pages/PR-2024-11-29-advisory-body-submarine-cable-resilience.aspx"
    }
  },
  {
    id: "jef-nordic-warden-2025",
    datum: "2025-01-06",
    akteur: {
      de: "Joint Expeditionary Force (10 Staaten)",
      en: "Joint Expeditionary Force (10 states)",
      tr: "Ortak Seferî Kuvvet (10 devlet)"
    },
    gruppe: "weitere",
    titel: {
      de: "Nordic Warden",
      en: "Nordic Warden",
      tr: "Nordic Warden"
    },
    text: {
      de: "Nach dem Schaden an EstLink 2 wertet ein System unter britischer Führung Schiffsdaten mit KI aus und überwacht 22 Gebiete, auch Schiffe der Schattenflotte.",
      en: "After the damage to EstLink 2 a UK-led system analyses ship data with AI and monitors 22 areas, including shadow fleet vessels.",
      tr: "EstLink 2 hasarından sonra İngiltere liderliğindeki bir sistem gemi verilerini yapay zekâyla analiz ediyor ve gölge filo gemileri dahil 22 bölgeyi izliyor."
    },
    verbindlich: false,
    quelle: {
      name: "UK Government: JEF activates reaction system to track threats to undersea infrastructure (06.01.2025)",
      url: "https://www.gov.uk/government/news/joint-expeditionary-force-activates-uk-led-reaction-system-to-track-threats-to-undersea-infrastructure-and-monitor-russian-shadow-fleet"
    }
  },
  {
    id: "nato-baltic-sentry-2025",
    datum: "2025-01-14",
    akteur: {
      de: "NATO",
      en: "NATO",
      tr: "NATO"
    },
    gruppe: "nato",
    titel: {
      de: "Baltic Sentry",
      en: "Baltic Sentry",
      tr: "Baltic Sentry"
    },
    text: {
      de: "Fregatten, Seefernaufklärer und Marinedrohnen überwachen die Ostsee zum Schutz von Kabeln und Leitungen. Die Aktivität läuft ohne Enddatum weiter.",
      en: "Frigates, maritime patrol aircraft and naval drones watch over the Baltic Sea to protect cables and pipelines. The activity continues with no end date.",
      tr: "Fırkateynler, deniz karakol uçakları ve deniz insansız araçları kabloları ve boru hatlarını korumak için Baltık Denizi'ni gözetliyor. Faaliyet bitiş tarihi olmadan sürüyor."
    },
    verbindlich: false,
    quelle: {
      name: "NATO: NATO launches Baltic Sentry (14.01.2025)",
      url: "https://nato.int/en/news-and-events/articles/news/2025/01/14/nato-launches-baltic-sentry-to-increase-critical-infrastructure-security"
    }
  },
  {
    id: "eu-aktionsplan-2025",
    datum: "2025-02-21",
    akteur: {
      de: "EU-Kommission und Hohe Vertreterin",
      en: "European Commission and High Representative",
      tr: "AB Komisyonu ve Yüksek Temsilci"
    },
    gruppe: "eu",
    titel: {
      de: "Aktionsplan Kabelsicherheit",
      en: "Action plan on cable security",
      tr: "Kablo güvenliği eylem planı"
    },
    text: {
      de: "Vier Säulen: Vorbeugung, Erkennung, Reaktion und Reparatur, Abschreckung. Geplant sind Überwachung je Meeresbecken, Reparaturausrüstung und eine Reserve an Kabelschiffen.",
      en: "Four pillars: prevention, detection, response and repair, deterrence. Planned are surveillance per sea basin, repair equipment and a reserve of cable vessels.",
      tr: "Dört ayak: önleme, tespit, müdahale ve onarım, caydırıcılık. Deniz havzası başına gözetim, onarım ekipmanı ve kablo gemisi yedeği planlanıyor."
    },
    verbindlich: false,
    quelle: {
      name: "EU-Kommission: EU Action Plan on Cable Security, JOIN(2025) 9 (21.02.2025)",
      url: "https://digital-strategy.ec.europa.eu/en/library/eu-action-plan-cable-security-joint-communication"
    }
  },
  {
    id: "itu-abuja-2025",
    datum: "2025-02-27",
    akteur: {
      de: "Nigeria, ITU und ICPC",
      en: "Nigeria, ITU and ICPC",
      tr: "Nijerya, ITU ve ICPC"
    },
    gruppe: "itu",
    titel: {
      de: "Gipfel in Abuja",
      en: "Summit in Abuja",
      tr: "Abuja zirvesi"
    },
    text: {
      de: "Erster Gipfel des Gremiums mit einer gemeinsamen Erklärung und drei Arbeitsgruppen.",
      en: "First summit of the body with a joint declaration and three working groups.",
      tr: "Kurulun ortak bir bildiri ve üç çalışma grubuyla ilk zirvesi."
    },
    verbindlich: false,
    quelle: {
      name: "ITU: Submarine cables summit in Nigeria (27.02.2025)",
      url: "https://www.itu.int/en/mediacentre/Pages/PR-2025-02-27-submarine-cables-summit-nigeria.aspx"
    }
  },
  {
    id: "eu-sanktionen-2025-05",
    datum: "2025-05-20",
    akteur: {
      de: "Rat der EU",
      en: "Council of the EU",
      tr: "AB Konseyi"
    },
    gruppe: "eu",
    titel: {
      de: "Sanktionen gegen die Schattenflotte",
      en: "Sanctions against the shadow fleet",
      tr: "Gölge filoya yaptırımlar"
    },
    text: {
      de: "Das 17. Sanktionspaket erfasst 189 weitere Schiffe, zusammen 342. Im Dezember 2025 kamen 41 hinzu, dann waren es fast 600.",
      en: "The 17th sanctions package covers 189 more ships, 342 in total. In December 2025 41 more were added, bringing the total to almost 600.",
      tr: "17. yaptırım paketi 189 gemi daha kapsıyor, toplam 342. Aralık 2025'te 41 gemi daha eklendi ve sayı 600'e yaklaştı."
    },
    verbindlich: true,
    quelle: {
      name: "Rat der EU: 17th package of sanctions (20.05.2025)",
      url: "https://www.consilium.europa.eu/en/press/press-releases/2025/05/20/russia-s-war-of-aggression-against-ukraine-eu-agrees-17th-package-of-sanctions/"
    }
  },
  {
    id: "fcc-25-49-2025",
    datum: "2025-08-07",
    akteur: {
      de: "FCC (USA)",
      en: "FCC (USA)",
      tr: "FCC (ABD)"
    },
    gruppe: "usa",
    titel: {
      de: "Neue Regeln für Kabellizenzen",
      en: "New rules for cable licences",
      tr: "Kablo lisansları için yeni kurallar"
    },
    text: {
      de: "Anträge von Firmen unter dem Einfluss gegnerischer Staaten werden in der Regel abgelehnt, Betreiber brauchen Sicherheitspläne und berichten jährlich. In Kraft seit 26.11.2025.",
      en: "Applications from companies under the influence of adversary states are presumptively denied; operators need security plans and report annually. In force since 26.11.2025.",
      tr: "Rakip devletlerin etkisindeki şirketlerin başvuruları kural olarak reddediliyor; işletmeciler güvenlik planı hazırlamak ve yıllık rapor vermek zorunda. 26.11.2025'ten beri yürürlükte."
    },
    verbindlich: true,
    quelle: {
      name: "Federal Register: FCC 25-49, Submarine cable landing licenses (27.10.2025)",
      url: "https://www.govinfo.gov/content/pkg/FR-2025-10-27/html/2025-19658.htm"
    }
  },
  {
    id: "taiwan-gesetze-2026",
    datum: "2026-01-05",
    akteur: {
      de: "Taiwan",
      en: "Taiwan",
      tr: "Tayvan"
    },
    gruppe: "taiwan",
    titel: {
      de: "Sieben Gesetze zum Kabelschutz",
      en: "Seven cable protection laws",
      tr: "Yedi kablo koruma yasası"
    },
    text: {
      de: "Höhere Strafen für Kabelschäden bis zu lebenslang bei Todesfolge, Einziehung der Schiffe und Pflicht, das Ortungssignal AIS in den Hoheitsgewässern richtig zu senden.",
      en: "Higher penalties for cable damage up to life imprisonment if death results, confiscation of ships and a duty to transmit the AIS position signal correctly in territorial waters.",
      tr: "Kablo hasarına, ölümle sonuçlanırsa ömür boyu hapse kadar varan daha ağır cezalar, gemilere el konulması ve karasularında AIS konum sinyalini doğru gönderme zorunluluğu."
    },
    verbindlich: true,
    quelle: {
      name: "Präsidialamt Taiwan: Amtsblatt Nr. 7835 (05.01.2026)",
      url: "https://www.president.gov.tw/File/Doc/c98264a2-253b-4b11-bb0e-4328209445a5"
    }
  },
  {
    id: "itu-porto-2026",
    datum: "2026-02-03",
    akteur: {
      de: "ITU, ICPC und Portugal",
      en: "ITU, ICPC and Portugal",
      tr: "ITU, ICPC ve Portekiz"
    },
    gruppe: "itu",
    titel: {
      de: "Erklärung von Porto",
      en: "Porto Declaration",
      tr: "Porto Bildirisi"
    },
    text: {
      de: "Über 70 Staaten empfehlen schnellere Genehmigungen für Reparaturen, stärkere Gesetze, mehr Wege für Inselstaaten und eine abgestimmte Meeresplanung.",
      en: "More than 70 states recommend faster permits for repairs, stronger laws, more routes for island states and coordinated marine planning.",
      tr: "70'ten fazla devlet onarımlar için daha hızlı izin, daha güçlü yasalar, ada devletleri için daha fazla güzergâh ve eşgüdümlü deniz planlaması öneriyor."
    },
    verbindlich: false,
    quelle: {
      name: "ITU: Porto Submarine Cable Resilience Summit (03.02.2026)",
      url: "https://www.itu.int/en/mediacentre/Pages/PR-2026-02-03-Porto-Submarine-Cable-Resilience-Summit.aspx"
    }
  },
  {
    id: "eu-toolbox-2026",
    datum: "2026-02-05",
    akteur: {
      de: "EU-Kommission",
      en: "European Commission",
      tr: "AB Komisyonu"
    },
    gruppe: "eu",
    titel: {
      de: "Werkzeugkiste und Vorrangprojekte",
      en: "Toolbox and priority projects",
      tr: "Araç seti ve öncelikli projeler"
    },
    text: {
      de: "Eine Werkzeugkiste für Kabelsicherheit, eine Liste von Vorrangprojekten und 347 Mio. € aus dem Programm Connecting Europe.",
      en: "A cable security toolbox, a list of priority projects and €347 million from the Connecting Europe programme.",
      tr: "Bir kablo güvenliği araç seti, öncelikli projeler listesi ve Connecting Europe programından 347 milyon €."
    },
    verbindlich: false,
    quelle: {
      name: "EU-Kommission: €347 million investment and new toolbox (05.02.2026)",
      url: "https://digital-strategy.ec.europa.eu/en/news/commission-increases-submarine-cable-security-eu347-million-investment-and-new-toolbox"
    }
  },
  {
    id: "eu-hubs-2026",
    datum: "2026-06-23",
    akteur: {
      de: "EU-Kommission",
      en: "European Commission",
      tr: "AB Komisyonu"
    },
    gruppe: "eu",
    titel: {
      de: "Erste regionale Kabelzentren",
      en: "First regional cable hubs",
      tr: "İlk bölgesel kablo merkezleri"
    },
    text: {
      de: "Geld für die ersten Zentren in Ostsee und Mittelmeer und eine Ausschreibung über 40 Mio. € für Reparaturkapazität.",
      en: "Funding for the first hubs in the Baltic and the Mediterranean and a €40 million call for repair capacity.",
      tr: "Baltık ve Akdeniz'deki ilk merkezler için finansman ve onarım kapasitesi için 40 milyon €'luk çağrı."
    },
    verbindlich: false,
    quelle: {
      name: "EU-Kommission: first regional cable hubs and €40 million call (23.06.2026)",
      url: "https://digital-strategy.ec.europa.eu/en/news/commission-funds-first-regional-cable-hubs-and-launches-eu40-million-call-cable-repair-capacity"
    }
  },
  {
    id: "fcc-26-42-2026",
    datum: "2026-06-25",
    akteur: {
      de: "FCC (USA)",
      en: "FCC (USA)",
      tr: "FCC (ABD)"
    },
    gruppe: "usa",
    titel: {
      de: "Zweite Kabelverordnung",
      en: "Second cable order",
      tr: "İkinci kablo düzenlemesi"
    },
    text: {
      de: "Lizenz für die Endgeräte an den Landestationen; wer zehn Sicherheitsstandards erfüllt, wird nicht mehr von den Bundesbehörden geprüft.",
      en: "Licence for the terminal equipment at landing stations; whoever meets ten security standards is no longer reviewed by the federal agencies.",
      tr: "Karaya çıkış istasyonlarındaki uç ekipman için lisans; on güvenlik standardını karşılayanlar artık federal kurumlarca incelenmiyor."
    },
    verbindlich: true,
    quelle: {
      name: "Federal Register: FCC 26-42, Second Report and Order (27.07.2026)",
      url: "https://public-inspection.federalregister.gov/2026-15123.pdf"
    }
  },
  {
    id: "itu-bericht-2026",
    datum: "2026-07-10",
    akteur: {
      de: "ITU-Beratungsgremium",
      en: "ITU advisory body",
      tr: "ITU danışma kurulu"
    },
    gruppe: "itu",
    titel: {
      de: "Bericht mit Empfehlungen",
      en: "Report with recommendations",
      tr: "Önerileri içeren rapor"
    },
    text: {
      de: "Nicht bindende Empfehlungen, unter anderem je Staat eine Kontaktstelle für Kabelfragen, Regeln zum Verstauen von Ankern, bessere Seekarten und Stresstests.",
      en: "Non-binding recommendations, including one contact point per state for cable matters, rules on stowing anchors, better nautical charts and stress tests.",
      tr: "Bağlayıcı olmayan öneriler; aralarında her devlet için kablo konularında bir irtibat noktası, çapaların istiflenmesine ilişkin kurallar, daha iyi deniz haritaları ve stres testleri var."
    },
    verbindlich: false,
    quelle: {
      name: "ITU: Submarine cable resilience report (10.07.2026)",
      url: "https://www.itu.int/en/mediacentre/Pages/PR-2026-07-10-Submarine-cable-resilience-report.aspx"
    }
  },
  {
    id: "uk-atlantic-bastion-2026",
    datum: "2026-11-10",
    akteur: {
      de: "Vereinigtes Königreich",
      en: "United Kingdom",
      tr: "Birleşik Krallık"
    },
    gruppe: "weitere",
    titel: {
      de: "Atlantic Bastion",
      en: "Atlantic Bastion",
      tr: "Atlantic Bastion"
    },
    text: {
      de: "90 Mio. £ für Drohnen, Sensoren und KI, die Kabel überwachen und U-Boote aufspüren sollen; die Royal Navy führt den Schutz der Unterwasser-Infrastruktur.",
      en: "£90 million for drones, sensors and AI to watch over cables and track submarines; the Royal Navy leads the protection of undersea infrastructure.",
      tr: "Kabloları gözetlemek ve denizaltıları izlemek için insansız araçlara, sensörlere ve yapay zekâya 90 milyon £; denizaltı altyapısının korunmasına Kraliyet Donanması önderlik ediyor."
    },
    verbindlich: false,
    quelle: {
      name: "UK Ministry of Defence: £90 million for drones and sensors to protect undersea cables (10.11.2026)",
      url: "https://gov.uk/government/news/90-million-investment-for-new-drones-and-sensors-to-protect-undersea-cables-and-hunt-russian-submarines"
    }
  }
];
