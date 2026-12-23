# Netz-Atlas — die physische Architektur des Internets

![Live](https://img.shields.io/badge/Live-cehha79.github.io%2Fnetz--atlas-2f6df6)
![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?logo=javascript&logoColor=black)
![Sprachen](https://img.shields.io/badge/Sprachen-DE%20%C2%B7%20EN%20%C2%B7%20TR-2f6df6)
![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-222)
![Build](https://img.shields.io/badge/Build-Node%20%C2%B7%20kein%20npm-3fb950)

**In English:** Netz-Atlas shows how the internet is physically built: 73 selected submarine cables, their landing
points, internet exchanges and documented outages, each with its source. Cut a cable and see which countries are
affected and which detours remain. No cookies and no ads; a cookieless visitor counter, and live data only after you click.
**[Open the English version](https://cehha79.github.io/netz-atlas/en/)**

Ein Nachschlagewerk dazu, wie das weltweite Netz wirklich gebaut ist: Seekabel, Anlandeorte,
Internet-Knoten, Laufzeiten und belegte Störfälle, **in Deutsch, Englisch und Türkisch**. Jede
Angabe trägt Quelle und Prüfdatum. Ein Projekt von **MikaTec**.

> Statische Website in Vanilla HTML, CSS und JavaScript: kein Framework, kein npm, kein eigener Server.
> Die Quellseiten laufen offline per Doppelklick; für die Veröffentlichung baut ein eigenes Skript daraus fertiges HTML in `docs/`. Beim Öffnen läuft nur ein Besucherzähler ohne Cookies; Live-Daten kommen erst nach einem Klick.

## Ansichten

![Startseite: das Lichtnetz, jedes Kabel in der Farbe seines Meeres, mit Zeitreise von 1858 bis heute](assets/ansichten/01-start.jpg)

<table>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/02-atlas-karte.jpg" alt="Atlas: flache Karte mit einem gewählten Kabel"><br><sub>Atlas: flache Weltkarte mit einem gewählten Kabel und seinen Anlandeorten</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/03-atlas-globus.jpg" alt="Atlas: dieselben Kabel auf dem Globus"><br><sub>Atlas: dieselben Kabel und Knoten auf dem Globus</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/04-atlas-land.jpg" alt="Atlas: Dein Land im Netz"><br><sub>Atlas: „Dein Land im Netz“, was die Website zu einem Land belegt</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/05-kabel.jpg" alt="Kabel: Verzeichnis, Profil und schematischer Verlauf"><br><sub>Kabel: Verzeichnis links, Profil mit Stammdaten, Verlauf und Quellen rechts</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/06-kabel-eigentum.jpg" alt="Kabel: wem die Kabel gehören"><br><sub>Kabel: wem die Kabel gehören und wie stark Technikkonzerne beteiligt sind</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/07-knoten.jpg" alt="Knoten: Internet-Knoten mit Profil und Karte"><br><sub>Knoten: Internet-Knoten mit Betreiber, Größe, Stand und Quelle</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/08-technik-seekabel.jpg" alt="Technik: Aufbau eines Seekabels"><br><sub>Technik: Aufbau, Verstärker und Kapazität eines Seekabels</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/09-technik-umwege.jpg" alt="Technik: Umwege um Suez und Russland"><br><sub>Technik: Umwege um das Rote Meer und Russland</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/10-technik-reparatur.jpg" alt="Technik: Reparatur und Lebenslauf eines Kabels"><br><sub>Technik: die Schritte einer Reparatur mit typischer Dauer</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/11-live.jpg" alt="Live: Abrufe nur nach Klick"><br><sub>Live: Erdbeben, Ausfälle und Routing, abgerufen erst nach einem Klick</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/12-stoerfaelle-zeitachse.jpg" alt="Störfälle: Zeitachse"><br><sub>Störfälle: belegte Fälle je Art auf der Zeitachse</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/13-stoerfaelle-faelle.jpg" alt="Störfälle: Karte und Liste"><br><sub>Störfälle: Karte, Liste und Quellen je Fall</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/14-recht-zonen.jpg" alt="Schutz und Recht: wer darf handeln"><br><sub>Schutz und Recht: wer in welcher Meereszone handeln darf</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/15-methodik.jpg" alt="Methodik: Datenstand je Datenart"><br><sub>Methodik: Umfang und Prüfdatum je Datenart</sub></td>
  </tr>
</table>

Die Bilder zeigen den Stand vom 23.12.2026.

## Die neun Bereiche

| Nr. | Bereich | Inhalt |
|---|---|---|
| 01 | Lichtnetz | „Kapp das Kabel“: ein Klick lässt ein Kabel oder eine ganze Engstelle reißen, die Seite zeigt betroffene Länder und Umwege; dazu alle Kabel als Lichter in der Farbe ihres Meeres, Zeitreise von 1858 bis heute, Suche, Engstellen, jüngste Störfälle, Kennzahlen mit Quelle |
| 02 | Atlas | flache Weltkarte und Globus mit allen ausgewählten Kabeln, Anlandeorten und Knoten; „Dein Land im Netz“ zeigt auf einer eigenen Seite je Land, was die Website belegt, dazu belegte Werte zu Inseln aus einer Studie |
| 03 | Kabel | Verzeichnis mit Profil: Länge, Inbetriebnahme, Eigentümer, Anlandeorte, Quellen, offene Angaben; wem die Kabel gehören und die neuen Großkabel der Technikkonzerne |
| 04 | Knoten | Internet-Knoten, Anlandeorte und die Root-Server der Namensauflösung |
| 05 | Technik | zehn bedienbare Schaubilder (Laufzeit, Seekabel, Paketweg, Namensauflösung, Routing, Austauschpunkt, Satellit, Umwege um Suez und Russland, Reparatur und Lebenslauf, Inhalte in der Nähe) und ein Glossar |
| 06 | Live | Erdbeben, Ausfälle, Routing-Meldungen und die eigene Verbindung, jeweils erst nach Klick |
| 07 | Störfälle | belegte Kabelschäden, Routing-Vorfälle, getroffene Rechenzentren und Abschaltungen auf Zeitachse und Karte, mit Gerichtsverfahren; Engstellen; Drohungen strikt getrennt im Reiter „Angedroht“ |
| 08 | Methodik | Datenherkunft, Datenstand, Pflege, Grenzen |
| 09 | Schutz und Recht | wer nach dem Seerecht handeln darf (je Meereszone, mit Wortlaut), der Streit der Gerichte, alle Verfahren, Maßnahmen von EU, NATO, ITU, USA und Taiwan |

Dazu kommt die Datenschutzseite `datenschutz.html`.

## Grundsätze

- **Quelle und Datum.** Jede Angabe nennt ihre Quelle und ihr Prüfdatum. Was sich nicht bestätigen
  ließ, steht als „nicht bestätigt“ da und wird nicht geschätzt.
- **Eine Auswahl, kein Vollständigkeitsanspruch.** Die Website zeigt eine von Hand gepflegte Auswahl
  wichtiger Seekabel und Knoten, nicht alle.
- **Schematisch bleibt schematisch.** Die Kabelverläufe verbinden die belegten Anlandeorte über ein
  eigenes Netz von Seewegen. Sie zeigen nicht, wo ein Kabel wirklich liegt; das steht an jeder Karte.
- **Näherung bleibt Näherung.** Was in den Schaubildern gerechnet oder vereinfacht ist, steht als
  Näherung oder Veranschaulichung da; jedes Schaubild nennt die Grenze seiner Darstellung.
- **Nichts ungefragt abrufen.** Beim Öffnen erhalten nur der Webserver und der Besucherzähler (GoatCounter, ohne Cookies) die IP-Adresse.
  Erdbeben, Ausfälle, Routing, Standort und Messung der Verbindung werden erst nach einem Klick
  abgerufen; am Knopf steht, an wen der Abruf geht. Keine Cookies, keine Werbung.
- **Ungeklärtes bleibt ungeklärt.** Bei Störfällen steht die Ursache nur dann als festgestellt da,
  wenn eine zuständige Stelle sie festgestellt hat.

## Daten

Die Daten liegen getrennt von der Darstellung in `daten/`:

| Datei | Inhalt | Herkunft |
|---|---|---|
| `kabel.js` | ausgewählte Seekabel mit Stammdaten, Anlandeorten und Quellen | von Hand, Seiten der Betreiber und Eigentümer, Behörden, Fachseiten |
| `knoten.js` | ausgewählte Internet-Knoten | von Hand, Seiten und Statistiken der Betreiber |
| `rootserver.js` | die 13 Root-Server mit Betreiber und Zahl der Instanzen | von Hand gezählt aus root-servers.org und der Liste der IANA |
| `vorfaelle.js` | belegte Kabelschäden und Routing-Vorfälle | von Hand, Betreiber, Behörden, Fachverbände, Fachanalysen, ergänzend Presse |
| `engstellen.js` | Meerengen mit besonders vielen Kabeln | von Hand, Berichte von ITU/ICPC und APNIC |
| `kennzahlen.js` | Kennzahlen der Startseite | von Hand, je Zahl eine genannte Quelle |
| `seewege.js` | Netz aus Punkten auf See für die schematischen Verläufe | eigene Arbeit |
| `laender.js` | Einleitung und Besonderheiten einzelner Länder | von Hand, je Punkt mit Quelle |
| `land.js` | Landflächen der Karten | per Skript aus [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei) |
| `glossar.js`, `methodik.js`, `datenschutz.js` | Fachbegriffe, Beschreibung der Datenarten, Datenschutzhinweise | eigene Texte |

Übersetzbare Felder liegen als `{ de, en, tr }` vor; der deutsche Text ist die Vorlage. Umfang und
Prüfdatum jeder Datenart zeigt die Seite Methodik, berechnet aus den Datendateien. Die Datenbank von
TeleGeography wird nicht verwendet, weil sie nicht frei ist.

## Aufbau

```text
netz-atlas/
├── index.html, atlas.html, kabel.html, knoten.html, technik.html,
│   live.html, stoerfaelle.html, methodik.html, recht.html ← die neun Bereiche
├── datenschutz.html     ← Datenschutzhinweise
├── globus.html, flachkarte.html   ← Weiterleitungen der früheren Adressen auf den Atlas
├── css/mosaik.css       ← das Erscheinungsbild „Mosaik“
├── js/                  ← Rahmen, Texte, Karte und je Seite eigene Skripte
├── daten/               ← die Datendateien
├── data/countries-110m.geojson   ← Geodaten von Natural Earth, Quelle für daten/land.js
├── vendor/              ← globe.gl für den Globus, lokal, mit Lizenztexten
├── docs/                ← gebaute Fassung, die GitHub Pages ausliefert, je Sprache ein Ordner
├── werkzeuge/           ← Bau-, Prüf- und Pflegeskripte
├── assets/ansichten/    ← Bildschirmfotos für dieses README
└── .nojekyll            ← GitHub Pages liefert die Dateien unverändert aus
```

- `js/bereiche.js` beschreibt die neun Bereiche mit ihren Bausteinen; `js/texte.js` und die Dateien
  `js/texte-….js` enthalten die Texte der Oberfläche in drei Sprachen.
- `js/rahmen.js` baut auf jeder Seite Leiste, Kopfzeile und Fußzeile und steuert Sprache, Klang und
  Bewegung. Navigation steht links, der Inhalt rechts; gescrollt wird nur im Inhalt.
- `js/karte.js` zeichnet die Weltkarte als flaches Rechteck in der Miller-Projektion (58° Süd bis 80° Nord)
  auf eine Leinwand und führt die Kabelverläufe über das Netz der Seewege. Entfernungen werden weiter
  auf der Kugel gerechnet. Die Startseite nutzt dieselbe Projektion für das Lichtnetz (`js/start.js`).
- `js/kappen.js` rechnet „Kapp das Kabel“: ein Netz aus den Abschnitten der Kabel in Betrieb, ohne Leitungen über Landesgrenzen
  und ohne Kabel außerhalb der Auswahl. Der Fall steht in der Adresse und lässt sich teilen.
- Jedes Meeresgebiet hat überall dieselbe Farbe: Atlantik blau, Pazifik violett, Mittelmeer orange,
  Europa–Asien gelb, Afrika türkis, Indischer Ozean pink, Asien rot, Nord- und Ostsee grün, Arktis weiß.
- Der Globus nutzt die Bibliothek `globe.gl`, die lokal in `vendor/` liegt und erst geladen wird,
  wenn der Globus gezeigt wird. Sonst kommt die Website ohne fremde Bibliothek aus.
- Die Seiten binden klassische Skripte ein, keine Module, damit sie auch per `file://` laufen.
  Texte werden nie als HTML eingesetzt.
- Im Browser gespeichert werden nur drei Einstellungen: Sprache, Klang und Bewegung. Der Klang ist aus,
  bis er eingeschaltet wird.

## Lokal ansehen

```bash
git clone https://github.com/Cehha79/netz-atlas.git
# index.html im Browser öffnen. Mehr ist nicht nötig.
```

## Prüfen und pflegen

Die Skripte helfen bei der Pflege. Sie brauchen [Node](https://nodejs.org) beziehungsweise Python 3,
die Website selbst braucht beides nicht.

| Befehl | Was er tut |
|---|---|
| `node werkzeuge/pruefen.js` | prüft Gerüst und Daten: drei Sprachen vollständig, Quellen und Datumsangaben vorhanden, Versionszähler auf allen Seiten gleich, benutzte Textschlüssel vorhanden |
| `node werkzeuge/bauen.mjs` | baut `docs/`: jede Seite, jedes Kabel, jeder Knoten und jeder Störfall als fertiges HTML in drei Sprachen, dazu Sitemap (braucht Google Chrome) |
| `node werkzeuge/seiten-pruefen.mjs` | prüft Ansichten der gebauten Fassung am Rechner und in Handy-Breite |
| `node werkzeuge/links.js` | ruft jede Webadresse aus den Datendateien einmal ab und meldet tote Verweise |
| `python3 werkzeuge/land-bauen.py` | erzeugt `daten/land.js` aus den Geodaten von Natural Earth |
| `python3 -I werkzeuge/tiefen-bauen.py <Ordner>` | erzeugt `daten/tiefen.js` (Meerestiefen, Natural Earth, gemeinfrei); Adressen der Quelldateien im Skript |
| `python3 -I werkzeuge/kabelwege-bauen.py <Ordner>` | erzeugt `daten/kabelwege.js` (tatsächliche Lage in Europa, EMODnet Human Activities, Nennung der Quellen Pflicht) |
| `node werkzeuge/wikidata-abgleich.js` | vergleicht Länge und Jahre der Kabel mit Wikidata (CC0) und meldet Abweichungen, ändert nichts |

Nach jeder Änderung an einer Datei in `css/`, `js/` oder `daten/` wird deren `?v=` auf allen Seiten
hochgezählt, die sie einbinden, und `docs/` neu gebaut; sonst zeigt der Browser den alten Stand. Der Prüfrhythmus steht auf
der Seite Methodik unter „Pflege“.

## Veröffentlichung

Auslieferung über **GitHub Pages** aus dem Ordner `docs/` des Hauptzweigs. Die Website ist unter
[cehha79.github.io/netz-atlas](https://cehha79.github.io/netz-atlas/) erreichbar.

## Lizenzen und Rechte

Die Bibliothek `globe.gl` und ihre Bestandteile stehen unter den Lizenzen in
`vendor/LIZENZEN-globe.gl.txt`. Die Geodaten von Natural Earth sind gemeinfrei. Namen von Kabeln,
Betreibern und Knoten gehören den jeweiligen Inhabern.

---

Konzept und Umsetzung: © **MikaTec** · [www.mika-tec.com](https://www.mika-tec.com)
