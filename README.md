# JIT electronic – Karriereseite

Recruiting-Landingpage der **JIT electronic GmbH**, Bergkirchen-Feldgeding.
Ausgeschriebene Stellen – und ausschließlich diese zwei:

- **Fertigungsmitarbeiter/in Kabelkonfektion (m/w/d)**
- **Fertigungsmitarbeiter/in Vergusstechnik (m/w/d)**

Aufbau nach der ALWA-Karriereseite (Topbar · Hero · Trust-Band ·
Offene Stellen · Benefits · Ablauf · Mid-CTA · Bewerbung · FAQ · Footer),
ergänzt um Fotos in den Stellenkarten und die Galerie „Einblicke“.

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt nötig)
- `bilder/` – Logo und Fotos (siehe `bilder/HIER-BILDER-ABLEGEN.txt`)
- `creatives/` – Meta-Ads-Creatives im Namen von Fachkräfte Kompass + Werbetexte (siehe unten)
- `.nojekyll` – sorgt dafür, dass GitHub Pages die Dateien 1:1 ausliefert

## Live

`https://saviold.github.io/JIT-electronic-GmbH/`
(GitHub Pages, Branch `main` / Root)

## CI

Farben und Schriften stecken **ausschließlich** im `:root`-Block ganz oben in
`index.html`.

| Token | Wert | Herkunft |
|-------|------|----------|
| `--brand` | `#0084cd` | Blau der Kreis-Bildmarke, aus dem Original-Logo ausgelesen |
| `--ink-mute` | `#6e7478` | Grau des Schriftzugs, aus dem Original-Logo ausgelesen |
| `--brand-900` | `#1c2a35` | Blau-Grau für Überschriften und dunkle Flächen |
| `--brand-btn` | `#0076b8` | Button-Blau (Logo-Blau minimal abgedunkelt, damit weiße Schrift ≥ 4,5:1 Kontrast hat) |
| `--f-display` / `--f-body` | Open Sans | Schrift von jit-electronic.de |

Logo: `bilder/jit-logo.png` ist das Original von jit-electronic.de und wird
unverändert eingesetzt (nicht nachgebaut, nicht eingefärbt, nicht verzerrt).
Weil es nur auf weißem Grund vorliegt, ist die Topbar weiß und das Logo sitzt
im dunklen Hero/Footer auf einer weißen Plakette. Liegt `bilder/logo.png`
(höher aufgelöst) im Repo, hat sie automatisch Vorrang.

## Stellen pflegen

Beide Stellen stehen in **einer** Config (`var JOBS` im `<script>` am
Seitenende). Sie speist gleichzeitig:

- die Stellenkarten in „Offene Stellen“ (inkl. „Das setzen wir voraus“ und
  „Von Vorteil“)
- die Stellenauswahl und die Screening-Fragen im Formular
- den Hero-Text bei `?stelle=…`
- die FAQ „Welche Voraussetzungen …“
- die JobPosting-Structured-Data

„Das setzen wir voraus“ wird direkt aus den Pflichtfragen erzeugt, „Von
Vorteil“ aus der optionalen Frage – die Anzeige verlangt dadurch exakt das,
was das Screening prüft.

## Stellen-Deeplinks für die Anzeige

- `…/?stelle=kabelkonfektion` (auch `kabel`, `konfektion`)
- `…/?stelle=vergusstechnik` (auch `verguss`, `vergußtechnik`)

Mit Deeplink wird der Hero auf die Stelle getextet und der Auswahl-Schritt
entfällt. Ohne Parameter beginnt das Formular mit der Stellenauswahl.

## Vorfilterung (Screening)

Eine Frage pro Schritt. Ablauf: [Stellenauswahl] → Fragen der Stelle →
Kontaktdaten.

**Kabelkonfektion – 5 Fragen**

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Deutschkenntnisse | Pflicht | Muttersprache/fließend oder „gut – sichere Verständigung“ |
| 2 | Erfahrung industrielle Kabelkonfektion | Pflicht | Mehrjährige **oder** erste Praxiserfahrung |
| 3 | Elektronik-Gießharze & Silikone | Pflicht | Regelmäßig oder gelegentlich verarbeitet |
| 4 | Technische Zeichnungen lesen | Pflicht | Sicher oder in den Grundlagen |
| 5 | Zusatzqualifikationen (Mehrfachauswahl) | optional | je Kriterium: Basiswissen Elektronik · Einstellen von Zuschnitt-/Crimpautomaten · Qualitätsprüfungen (E-Test, Schliffbild, Auszugstest, Dichtigkeit) |

**Vergusstechnik – 4 Fragen**

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Deutschkenntnisse | Pflicht | Muttersprache/fließend oder „gut – sichere Verständigung“ |
| 2 | 2K-Vergussmaterialien & 2K-Silikone | Pflicht | Mit beidem **oder** mit einem von beiden |
| 3 | Qualitätsbeurteilung vergossener Teile | Pflicht | Regelmäßig oder in Grundzügen |
| 4 | Technische Zeichnungen lesen | Pflicht | Sicher oder in den Grundlagen |

**Logik**

- **Pflichtfrage nicht erfüllt** → Bewerbung endet sofort, freundlicher
  Abschlusshinweis, **kein Lead an die Lead Table**. Es werden keine anderen
  Stellen angeboten.
- **Optionale Frage** → Bewerber kommt immer weiter. Jedes optionale
  Kriterium geht als eigenes Feld mit `Erfüllt` bzw. `Nicht erfüllt` an die
  Lead Table.

Welche Antwort als „erfüllt“ gilt, steht in der Config direkt an der Option
(`ok:true`). Eine Frage auf optional stellen: `pflicht:false`.

**Bewusst nicht als Frage umgesetzt:** Teamgeist, Lern- und
Einsatzbereitschaft, zielorientierte/selbstständige Arbeitsweise. Diese
Soft Skills stehen auf der Stellenkarte unter „Das bringst du mit“; per
Klick abgefragt würde sie jeder bejahen – sie filtern nicht, kosten aber
Abschlussquote (und mit ihnen wären es mehr als 5 Fragen).

**Kein Lebenslauf-Upload, keine Dateianhänge.** Keine Fragen zu Alter,
Herkunft, Gesundheit, Religion oder Familienstand (AGG).

## Mobile Laufruhe

Beim Schrittwechsel passiert ausschließlich ein Klassenwechsel – **kein**
`window.scrollTo`, **kein** `scrollIntoView`, **kein** `focus()`, kein Reload,
kein Hash-Sprung. Der Formularcontainer hat eine feste Mindesthöhe
(`--form-min` 510 px / `--form-min-mobile` 495 px), die über dem höchsten
Schritt liegt – dadurch sind alle Schritte gleich hoch und der Weiter-Button
steht immer an derselben Stelle.

Nachgemessen im Browser (Chromium, Touch-Emulation, Tap per Koordinate),
je Viewport sechs Wege (beide Stellen mit/ohne Deeplink, zwei K.-o.-Abbrüche):

| Viewport | scrollY über alle Schritte | Containerhöhe | Weiter-Button | Schritt komplett sichtbar |
|----------|----------------------------|---------------|---------------|---------------------------|
| 360 × 640 | konstant | 495 px | fix | ja |
| 375 × 667 | konstant | 495 px | fix | ja |
| 390 × 844 | konstant | 495 px | fix | ja |
| 414 × 896 | konstant | 495 px | fix | ja |
| 1280 × 800 | konstant | 510 px | fix | ja |

## Lead Table

Jede Stelle hat ihre **eigene Kachel**; die URL steht beim jeweiligen
`JOBS`-Eintrag unter `webhook`.

| Stelle | `tableID` der Kachel |
|--------|----------------------|
| Fertigungsmitarbeiter/in Kabelkonfektion (m/w/d) | `6b0d8ce37f323e465def423e` |
| Fertigungsmitarbeiter/in Vergusstechnik (m/w/d) | `6b0d8d08bcd7b16e808ce93a` |

Beide gehören zu `customerID 6b0d8ccc862a574a91a1c621`.

Gesendet wird **nur** bei vollständiger, qualifizierter Bewerbung.
K.-o.-Abbrüche verlassen die Seite nie.

Payload – **jedes Feld genau einmal**, Vor- und Nachname getrennt, **kein**
kombiniertes `name`/`fullname`/`vollstaendiger_name`. Es gehen nur die
Fragen der gewählten Stelle mit:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max@beispiel.de",
  "stelle": "Fertigungsmitarbeiter/in Kabelkonfektion (m/w/d)",
  "deutschkenntnisse": "Muttersprache oder fließend",
  "erfahrung_kabelkonfektion": "Erste Praxiserfahrung in der industriellen Kabelkonfektion",
  "erfahrung_giessharze_silikone": "Ja, gelegentlich Elektronik-Gießharze und Silikone verarbeitet",
  "technische_zeichnungen": "Ja, ich lese technische Zeichnungen sicher",
  "optional_basiswissen_elektronik": "Erfüllt",
  "optional_automaten_einstellen": "Nicht erfüllt",
  "optional_qualitaetspruefungen": "Erfüllt",
  "datum": "30.11.2026",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriere-Landingpage JIT electronic",
  "seite": "https://saviold.github.io/JIT-electronic-GmbH/?stelle=kabelkonfektion"
}
```

Vergusstechnik statt der Kabel-Fragen: `erfahrung_2k_verguss_silikon`,
`qualitaetsbeurteilung_verguss` (plus `deutschkenntnisse`,
`technische_zeichnungen`).

Die Feldnamen folgen der Konvention der bestehenden Lead-Table-Anbindungen
derselben Agentur (`vorname`, `nachname`, `telefon`, `email` als
Standardfelder, alles Weitere als Zusatzfelder).

## Bildmaterial

Die Fotos in `bilder/website/` stammen von jit-electronic.de (eigene
Fertigungsfotos, unverändert in Originalgröße; Stock-Bilder, Hersteller-Logos
und Produktfotos wurden bewusst nicht übernommen).

| Datei | Motiv | verwendet für |
|-------|-------|---------------|
| `C2A0193.jpg` | Fertigung, Zuführtopf, Team im Hintergrund | Hero allgemein |
| `DSC1813.jpg` | konfektionierte Leitungen mit Steckern | Hero `?stelle=kabelkonfektion` |
| `64A2461.jpg` | vergossene Steckverbinder | Hero `?stelle=vergusstechnik`, Galerie, Creatives Verguss „Stelle“ |
| `Kabelkonfektion_DSC1816.jpg` | Abisolieren/Crimpen mit dem Stripper-Crimper | Stellenkarte Kabelkonfektion, Creatives Kabel „Stelle“ |
| `VERGUSS_2.jpg` | vergossene Gehäuse mit Steckverbindern | Stellenkarte Vergusstechnik, Creatives Verguss „Check“ |
| `C2A0227.jpg` | Schneid-Klemm-Technik am Halbautomaten | Galerie (groß), Creatives Kabel „Benefits“ |
| `64A2586.jpg` | Präzisionsarbeit von Hand | Galerie, Creatives Kabel „Check“ |
| `C2A0198.jpg` | Halbautomat | Galerie |
| `DSC1827.jpg` | Prüfung am Mikroskop | Galerie |
| `Verguss_64A2465.jpg` | Kontakte im Verguss (Detail) | Creatives Verguss „Benefits“ |
| `C2A9828.jpg`, `DSC1787.jpg`, `DSC1670.jpg`, `C2A0211.jpg`, `C2A9860.jpg`, `VERGUSS_1.jpg`, `DSC1649.jpg`, `C2A0007.jpg`, `DSC1717.jpg` | weitere Fertigungsmotive | Reserve |

Zuordnung und Bildausschnitt stehen in `index.html` unter `HERO_IMG`
(`pos` = `background-position`). Mit Foto dunkelt der Hero links stärker ab,
damit der Text auf jedem Motiv lesbar bleibt.

Die Website-Fotos sind nur 1000 px breit (DSC1816: 1600 px). Für die Seite
reicht das; für große Creatives wären höher aufgelöste Originale besser.

Alle Bildflächen auf der Seite haben ein festes Seitenverhältnis
(`aspect-ratio` + `width`/`height`) – nachladende Bilder verschieben nichts,
das Formular bleibt beim Durchklicken ruhig.

## Creatives (Meta Ads) – im Namen von Fachkräfte Kompass

Gestaltet komplett im Auftritt von **Fachkräfte Kompass**
(der-fachkraefte-kompass.com), mit Fotos von JIT:

- **Logo:** `creatives/marke/fk-logo.svg` – Original-SVG der FK-Website,
  Pfade unverändert, einfarbig weiß über `currentColor` (wie im dunklen Kopf
  der FK-Seite)
- **Schrift:** Plus Jakarta Sans (`creatives/fonts/`, identische Datei wie auf
  der FK-Website)
- **Farben:** FK-Palette – Navy `#0F1B2D`, Blau `#2B59C3`, Hellblau `#7FA2F0`,
  Grün `#5BD69A` (Live-Punkt)
- **Stil:** Pill-Label, Headline weiß + hellblau, Kompass-Orbits, Foto mit
  versetztem Rahmen, schwebende Info-Karten, hellblauer CTA
- **Arbeitgeber** wird in den Creatives nicht genannt (Absender ist FK); der
  Name steht auf der Karriereseite

**18 Dateien** = 2 Stellen × 3 Motive × 3 Formate. Schema einer klassischen
Recruiting-Anzeige: großes JIT-Foto · Hook in Versalien · schräger
hellblauer Balken mit der Stelle · 3 Benefits als grüne Haken · grüner
Button „Jetzt in 60 Sek. bewerben“ · Sticker „Ohne Lebenslauf“.

| Motiv | Hook | Foto Kabelkonfektion / Vergusstechnik |
|-------|------|----------------------------------------|
| `1-wir-suchen-dich` | WIR SUCHEN DICH! | `Kabelkonfektion_DSC1816` / `64A2461` |
| `2-gleitzeit` | DEIN NEUER JOB MIT GLEITZEIT! | `C2A9828` / `Verguss_64A2465` |
| `3-crimpen-loeten` / `3-2k-verguss` | DU KANNST CRIMPEN & LÖTEN? / DU KANNST 2K-VERGUSS? | `64A2586` / `VERGUSS_2` |

**Ansehen & herunterladen:** `https://saviold.github.io/JIT-electronic-GmbH/creatives/`
(alle Bilder, Download je Datei, ZIP mit allen 18 Dateien:
`creatives/creatives-jit-electronic.zip`).

Die Website-Fotos werden für die Creatives hochwertig vergrößert (Lanczos +
leichtes Nachschärfen, Zwischenstand in `creatives/.cache/`, nicht im Repo);
die Originale in `bilder/website/` bleiben unverändert.

| Format | Größe | Hinweis |
|--------|-------|---------|
| `story` | 1080 × 1920 | Text/Logo/Sticker nur zwischen 270 px und 1536 px (Meta-Safe-Zones); Foto randlos oben, FK-Logo auf dunkler Plakette |
| `post` | 1080 × 1350 | 4:5 Feed |
| `quer` | 1200 × 628 | 1,91:1 Feed/Link-Anzeige |

Dateiname: `<stelle>-<nr>-<motiv>-<format>.png`

Neu rendern (z. B. nach Text- oder Fotowechsel):

```bash
node creatives/build.cjs
```

Das Skript passt Hook und Stellenwort automatisch in die Breite ein, prüft,
dass kein Text aus dem Format oder der Story-Safe-Zone ragt, und erzeugt
am Ende das ZIP neu.

Werbetexte: `creatives/werbetexte.md` – je Stelle 3 Varianten (Benefit /
Berufsbild / Problem-Lösung), mit jedem Creative kombinierbar.

## Noch zu prüfen

- **Bildrechte:** Laut Impressum stammen die Website-Fotos von Cyrus
  Mahmoudi (dazu einzelne Adobe-Stock-Motive, die hier nicht verwendet
  werden). Bitte kurz bestätigen lassen, dass die Fotos auch für Karriereseite
  und Anzeigen genutzt werden dürfen.

- **Gießharze & Silikone als Pflicht bei Kabelkonfektion** – so vorgegeben,
  filtert aber stark. Falls das ein Übertrag von der Verguss-Stelle war: in
  der Config bei `erfahrung_giessharze_silikone` die Frage entfernen oder auf
  `pflicht:false` setzen.
- **Deutsch bei Vergusstechnik** – „Firmensprache ist Deutsch“ wurde als
  firmenweit gültig übernommen und ist auch dort Pflicht.
- **2K bei Vergusstechnik** – Erfahrung mit *einem* der beiden Materialien
  reicht zum Weiterkommen; der Wert steht so in der Lead Table. Für „beides
  zwingend“ bei der zweiten Option `ok:true` entfernen.
- Vollzeit/Teilzeit, Befristung und Schichtmodell wurden nicht genannt und
  stehen deshalb nirgends auf der Seite.
- Analytics-Snippet am Seitenende (`analytics.laendle-digital.com`,
  `data-website-id="jit_electronic_gmbh"`) analog zur Referenzseite – ID ggf.
  anpassen.
