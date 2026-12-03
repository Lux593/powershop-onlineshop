# Plan: Neue Modelle 2027

Stand 03.12.2026, dritte Fassung (nach gründlicher Prüfung von Shop-Daten, Theme und allen 27 H-D-Modellseiten).
Quelle: https://www.harley-davidson.com/de/de/motorcycles/index.html (Modelljahr 2027).

## Entschieden

1. Preise 2027 vorerst „Preis auf Anfrage“. Nachgetragen wird, sobald eine UVP-Liste da ist.
2. Die 2026er Katalogmodelle bleiben unter „Neufahrzeuge“.
3. Die Passform der Teile wird einmal komplett aufgefrischt und läuft danach monatlich am 2. um 05:17.
4. Der Showroom auf der Startseite bekommt einen Chip „2027“.
5. Der Sprint ist eine eigene Modellfamilie „H-D Sprint“ (wie bei H-D): Kollektion motorraeder-sprint, Menüpunkt und Showroom-Chip
   vor Sport, in der Familien-Reihenfolge an erster Stelle, Filterwert in bike.modellfamilien.

## Ausgangslage (geprüft am 03.12.)

- **H-D, 27 Modellseiten geladen und ausgewertet:**
  - Alle Seiten haben vollständige technische Daten (46 bis 69 Einträge) und je Ausführung mindestens 22 ladbare Bilder.
  - Neu anzulegen sind 26 Modelle mit 121 Varianten und 484 Bildern. Die Sprint 440 2027 ist seit 07.11. im Shop.
  - Preis gibt es nur bei der Sprint 440. Auch Aufpreise für Farben, Räder und Finish stehen auf 0.
  - **16 Farbnamen gibt es im Shop noch nicht:** Oxblood Metallic, Raceway Blue, Sunlit Steel, Sunlit Steel/Vivid Black,
    Blood Orange/Vivid Black, Acid Wash Blue, Volcanic Glass, Baja Orange, Hole Shot, Phantom Eclipse, Roasted Amber Fade,
    Sapphire Storm, Lunar Divide, Iron & Ink, Hellfire, Emerald Storm.
- **Shop:** Alle 24 Katalog-Bikes (23 × 2026 + Sprint 2027) sind einheitlich aufgebaut, siehe Pflichtliste. Die Vorlage für die
  2027er sind die bestehenden Bikes, nicht meine Erinnerung.
- **Theme:**
  - Liest 17 `bike.*`-Felder. Die Tags liest es nicht, die neue automatische Kollektion schon.
  - Die Filter der Motorrad-Kollektionen (live geprüft): Baujahr, Erstzulassung, Modellfamilien, Zustand, Typ, Preis, Farbe.

## Pflichtliste je 2027er-Motorrad (abgeleitet aus den 24 bestehenden Katalog-Bikes)

### Produkt

| Feld | Wert | Quelle |
|---|---|---|
| Titel | „<Name> 2027“ ohne ™/® (z. B. „Street Bob 2027“) | H-D `name` |
| Handle | `<h-d-slug>-2027` (z. B. `street-bob-2027`) | H-D URL |
| Typ / Hersteller | Motorrad / Harley-Davidson | fest |
| Kategorie | Nicht elektrische Motorräder & -roller | fest |
| Vorlage | Standard (leer, wie alle Bikes) | fest |
| Verkaufskanal | nur Onlineshop | fest |
| Status | Entwurf, aktiv erst in Stufe 2 | fest |
| Tags (genau 4) | `baureihe:<cruiser/touring/sport/trike/adventure-touring>`, `modell:<modellcode klein>`, `modelljahr:2027`, `motorrad:neu` | H-D |
| Beschreibung | Einleitung · „Farben & Räder“ bzw. „Farben“ (ohne Preise) · Preis-Hinweis-Box · „Technische Daten“ mit Gruppen (Motor, Performance, Abmessungen, Fahrwerk, Antriebsstrang, Elektrik …) | H-D Specs, Text von mir |
| SEO-Titel | „Harley-Davidson <Name> 2027 \| Power Shop Weil am Rhein“, bei Überlänge „H-D …“ (wie Pan America) | Muster der 2026er |
| SEO-Beschreibung | „<Name> 2027: <Motor>, <Nm> Nm, <n> Farben. Preis auf Anfrage. Jetzt Probefahrt anfragen.“ | Muster der 2026er |

### Metafelder

| Feld | Wert |
|---|---|
| `bike.zustand` | neu |
| `bike.baujahr` | 2027 |
| `bike.ab_preis` | true (wie alle Katalog-Bikes, gilt dann, wenn Preise kommen) |
| `bike.besteuerung` | 19 |
| `bike.modellfamilie` | Cruiser / Sport / Grand American Touring / Adventure Touring / Trike |
| `bike.modellfamilien` (Filter) | Familie, bei CVO zusätzlich „CVO“ |
| `bike.fahrzeugnummer` | Modellcode (z. B. FXBB) |
| `bike.leistung_ps`, `leistung_kw`, `hubraum_ccm`, `drehmoment_nm`, `sitzhoehe_mm`, `gewicht_kg`, `tankinhalt_l`, `motor` | aus den H-D-Specs |
| `bike.preis_hinweis` | Text für „auf Anfrage“ (Vorschlag siehe unten), gleich wie in der Box der Beschreibung |
| `versand.klasse` | Nur Abholung |
| `shopify.body-color` (Farbfilter) | Farbeinträge aller Farben des Modells |
| **nicht setzen** | km, Erstzulassung, HU, Vorbesitzer, Status, Reserviert bis, Farbe, Ausstattung (nur für konkrete Fahrzeuge vom Händler) |

Vorschlag Preis-Hinweis, gilt bis die Preise da sind: „Die Preise für das Modelljahr 2027 nennen wir dir gern auf Anfrage.
Inklusive 4 Jahre Garantie (2 Jahre Herstellergarantie + 2 Jahre Anschlussgarantie). Den verbindlichen Endpreis inklusive
aller Nebenkosten erhältst Du bei uns im Power Shop.“
Ob die Garantie für 2027 so gilt, bitte bestätigen. Sonst lasse ich den Satz weg.

### Varianten

| Feld | Wert |
|---|---|
| Optionen | „Farbe“, dazu „Räder“ (Gussräder/Speichenräder) bei Street Bob und Pan America Special, „Ausführung“ (Chrome/Black) bei Modellen mit zwei Finishes. Nur Kombinationen, die H-D anbietet. |
| Reihenfolge | H-D-Standardfarbe zuerst |
| Farbpunkt | bekannte Farben mit dem Wert aus dem Shop (Vivid Black = #111111), neue mit dem H-D-Hex-Wert |
| SKU | H-D-Produktcode in Großbuchstaben (z. B. 2027-STREET-BOB-M04LC) |
| Preis | 0 (= „Preis auf Anfrage“) |
| Bestand | Seit 03.12. ohne Bestandsführung. Die Kaufsperre läuft über „requiresSellingPlan“ (siehe unten, gilt für alle Motorräder) |
| Steuer / Versand / Gewicht | steuerpflichtig, Versand nötig, 0 kg (wie alle Bikes) |
| Variantenbild | Frame 01 der Variante |

### Bilder

- 4 je Variante (Frames 01/08/15/22), Dateiname `<produktcode>-motorcycle-NN.jpg`. Hauptbild ist die Standardfarbe.
- Alt-Text wie bei den 2026ern: „Harley-Davidson <Name> 2027 in <Farbe>“, dazu „ mit Gussrädern“ bzw. „, Ausführung Black“.

### Kollektionen

- Manuell hinzufügen: Motorräder, Neufahrzeuge, die Baureihe und bei CVO-Modellen zusätzlich CVO.
- Automatisch dabei: Neue Modelle 2027 und „Versand: Nur Abholung“.
- „Versand: auf Lager“ nicht: Laut Beschreibung gilt sie nur für Varianten mit Bestand, sie dient den Versandtarifen.

Einordnung nach den H-D-Gruppen, beim Import gegen die Index-Seite geprüft:

| Baureihe | 2027er Modelle | danach im Shop |
|---|---|---|
| Cruiser | Breakout, Deadwood, Fat Boy, Heritage Classic, Low Rider S, Low Rider ST, Street Bob, Super Glide | 22 |
| H-D Sprint | Sprint 440 (schon da; seit 03.12. eigene Familie wie bei H-D, vorher Sport) | 1 |
| Sport | Sportster S | 5 |
| Grand American Touring | Road Glide, Road Glide Limited, Road Glide ST, Road King ST, Street Glide, Street Glide Limited, Street Glide ST, CVO Road Glide, CVO Road Glide ST, CVO Street Glide Limited, CVO Street Glide ST | 22 |
| Adventure Touring | Pan America 1250 Special, ST, Limited | 6 |
| Trike | Road Glide 3, Street Glide 3 Limited, CVO Street Glide 3 Limited | 7 |
| CVO (zusätzlich) | die 5 CVO-Modelle | 10 |

Danach: Motorräder 64, Neufahrzeuge 52, Neue Modelle 2027: 27.

## Wo die 2027er im Shop auftauchen und was dafür nötig ist

| Stelle | Heute | Für 2027 nötig |
|---|---|---|
| Menü Desktop und Handy | Fahrzeuge: Neufahrzeuge, Gebrauchtfahrzeuge (Reihenfolge aus dem Admin) | „Neue Modelle 2027“ an erste Stelle |
| Kollektion „Neue Modelle 2027“ | gibt es nicht | automatisch (Typ Motorrad + `modelljahr:2027` + `motorrad:neu`), Sortierung „Manuell“, Vorlage `collection.motorrad`, Banner wie Neufahrzeuge |
| Motorräder, Neufahrzeuge, Baureihen | höchstens 50 Bikes für die Sortierung | bis 50 Bikes sortiert das Theme (Familie, Preis, Preis 0 ans Ende). Über 50 (Motorräder 64, Neufahrzeuge 52): Reihenfolge per Admin („Manuell“, gleiche Regel), weil die Kollektionsseite schon `paginate` für die Seiten nutzt. Bekannte Grenze dort: „Preis aufsteigend“ ohne Filter zeigt die Bikes „auf Anfrage“ zuerst. |
| **Showroom Startseite** | höchstens 50 Bikes aus „Motorräder“; Umschalter Neu / Gebraucht; Chips Sport bis CVO | `paginate` (64 Bikes), **neuer Chip „2027“ an erster Stelle** (Block mit Kollektion `motorraeder-2027`). Die 2027er stehen unter „Neu“. Der Chip verschwindet unter „Gebraucht & Demo-Bikes“ von selbst. |
| Sortierung „Modellfamilie“ | Familie → Preis aufsteigend → A–Z | Bikes ohne Preis ans Ende ihrer Familie, auch bei „Preis aufsteigend/absteigend“ |
| Filter | Baujahr, Modellfamilien, Zustand, Typ, Preis, Farbe | Baujahr 2027 und Familien kommen von selbst. Für den Farbfilter 16 neue Farbeinträge anlegen. Beim Preisfilter fallen Bikes ohne Preis heraus, sobald jemand einen Bereich setzt (unvermeidbar, bis Preise da sind). |
| Bike-Karte | Modelljahr, 0 km bei Neu, Leistung, Familie, Farbpunkte, „ab … €“ | „Preis auf Anfrage“ |
| Produktseite | Datenblock, Datenblatt, Kontaktbox (Kauf, Probefahrt, Finanzierung, Inzahlungnahme), Brotkrumen | „Preis auf Anfrage“ (Seite und mobile Leiste). `motorraeder-2027` als Sammel-Kollektion, damit die Brotkrumen die Baureihe zeigen. |
| Schnellsuche | „ab … €“ | „Preis auf Anfrage“ |
| Suchergebnisseite | ohne Preis | nichts |
| Google-Daten / og:price | Preis | bei Preis 0 weglassen |
| Warenkorb | Theme sperrt die Kasse mit Bike im Warenkorb | zusätzlich „requiresSellingPlan“ ohne Verkaufsplan: Warenkorb-Schnittstelle und Kassen-Links lehnen jedes Motorrad ab (422) |
| Passt-Check, Auswahl | 2027 schon da (01.12.) | nichts |
| Passt-Check, Teile | 694 Teile enden bei 2026 | Auffrischen (Schritt 6) |
| n8n „Verfügbarkeit abgleichen“ | Motorräder ausgenommen (Code geprüft) | nichts |
| Hero Startseite | 3 feste Modelle mit Preis | bleibt. Ein Tausch auf 2027er wäre eine eigene Entscheidung. |

## Risiken und Absicherung

| Risiko | Absicherung |
|---|---|
| 0-€-Bestellung über die Warenkorb-Schnittstelle | Seit 03.12. „requiresSellingPlan“ bei allen 64 Motorrädern, live geprüft (422, Kassen-Link mit Fehler). Die frühere Sperre über Bestand 0 schob die Bikes in der Suche ans Ende und ist zurückgenommen. |
| „0 €“ irgendwo sichtbar | 6 Stellen im Theme, dazu prüft das Prüfskript den SEO-Text auf „0 €“ |
| Fehlende oder falsche Felder und Tags | **Prüfskript** nach dem Import (siehe Schritt 4), Bericht je Bike |
| Graue Farbpunkte, Farbe fehlt im Filter | 16 Farbeinträge vor dem Import anlegen, das Prüfskript gleicht jede Farbe ab |
| Bild-Import ohne Dateiendung | erst ein Modell, dann prüfen, ob alle Bilder angekommen sind |
| Entwürfe sind im Shop unsichtbar | Shop ist noch nicht in Betrieb: Theme direkt auf main, Street Bob zuerst aktivieren und live prüfen (Vorschau-Link zeigte das Live-Theme) |
| Showroom mit 64 Karten | am Handy in der Vorschau prüfen. Die Karten laden weiter erst beim Hereinwischen. |
| Chip zeigt auf eine Kollektion, die es noch nicht gibt | die Kollektion vor dem Theme-Push anlegen. Ohne Bikes bleibt der Chip unsichtbar. |
| Passform-Auffrischung verliert Daten | Sicherung vorher, nur ergänzen, Wegfälle in den Bericht, Abbruch bei Massenfehlern, Testlauf mit 10 Teilen |
| `menuUpdate` ersetzt das ganze Menü | Sicherung, alle Punkte mit IDs schicken, danach vorher/nachher vergleichen |

## Schritte

1. **Theme** (lokal, Dev-Vorschau):
   - `paginate` bis 250 im Showroom; Kollektionen bis 50 vom Theme sortiert, darüber Admin-Reihenfolge
   - „Preis auf Anfrage“ an 6 Stellen
   - Sortierung ohne Preis ans Ende
   - Sammel-Kollektion eintragen
   - Showroom-Chip „2027“ als erster Block in `templates/index.json`
   - Theme Check. Bei den heutigen Bikes darf sich sichtbar nichts ändern.
2. **Farben:** die 16 neuen Farbeinträge anlegen (Name, Hex von H-D, Grundfarbe für den Filter). Die Liste bekommst du vorher.
3. **Import Street Bob 2027 als Test:**
   - Entwurf anlegen
   - Prüfskript laufen lassen
   - Seite über den Vorschau-Link neben der Street Bob 2026 vergleichen
   - Du schaust einmal drauf
   - Danach die übrigen 25
4. **Prüfskript**, Bericht je Bike. Es prüft:
   - alle Pflichtfelder vorhanden und plausibel (kW ≈ PS × 0,7355, Hubraum passt zum Motor, Werte im Bereich der 2026er
     mit gleichem Motor)
   - genau 4 Tags im richtigen Muster
   - Kollektionen vollständig
   - Varianten- und Farbzahl wie bei H-D
   - jede Variante mit SKU, Bild und Farbpunkt, 4 Bilder je Variante
   - jede Farbe im Farbfilter
   - kein „0 €“ in Texten
5. **Kollektion** „Neue Modelle 2027“ anlegen und freigeben (vor dem Theme-Push).
6. **Passform der Teile:** Sicherung, Modus „auffrischen“, Testlauf mit 10 Teilen, alle Teile, Bericht, danach monatlicher Zeitplan.
7. **Live in Stufen:**
   1. Theme auf main pushen, Startseite und Assets prüfen.
   2. Bikes aktivieren. Sie stehen dann nur in der 2027-Kollektion, die im Menü noch fehlt.
      - Live prüfen: Seiten, Farbpunkte, „Preis auf Anfrage“, Warenkorb-Sperre per Testanfrage, Suche, Filter.
   3. Zu Motorräder, Neufahrzeuge, Baureihen und CVO hinzufügen.
      - Prüfen: Showroom (Chip 2027, Neu/Gebraucht), Sortierung, Kollektionen.
   4. Menüpunkt einfügen, Desktop und Handy prüfen.
   5. Passt-Check live mit einem 2027er an 3 Teilen.
   6. Zum Schluss ein Live-Skript: alle 27 Produktseiten und alle Motorrad-Kollektionen laden mit 200 und zeigen die
      erwartete Anzahl Bikes.

## Rückweg

- Theme: Commit zurücknehmen.
- Bikes: zurück auf Entwurf.
- Kollektionen: Bikes wieder entfernen.
- Menü: aus der Sicherung wiederherstellen.
- Passform: aus der Sicherung zurückschreiben.
- Farbeinträge: löschen (nur die 16 neuen).

## Später: Preise nachtragen

Seit 03.12.2026 (Lucas Entscheidung, docs/plan-gesamtpreise.md): UVP groß, Pauschale „zzgl.“ darunter.

1. Preis je Variante = UVP von Harley-Davidson (ohne Pauschale).
2. Metafeld `bike.transportpauschale` setzen (650, die 3 Trikes 1260; `hdmodel.TRANSPORTPAUSCHALE`). Damit zeigt das Theme
   „zzgl. 650 € Transport- und Aufbaupauschale“.
3. Preis-Hinweis = `hdmodel.PREIS_HINWEIS_UVP`, SEO „Ab X € UVP zzgl. 650 € Transport & Aufbau.“ (X = günstigste Variante).
4. Bestandsführung bleibt aus, die Kaufsperre (requiresSellingPlan) bleibt.
5. Danach `pauschale_check.py` und `reorder.py` für motorraeder und motorraeder-neu.

Das Theme zeigt den Preis dann von selbst.

## Grenzen

- Ändert H-D den Seitenaufbau, bricht das Skript mit Meldung ab und schreibt nichts Halbes.
- Bestand 0 hat die Bikes in der Suche ans Ende geschoben (03.12. geprüft: Street Bob 2027 auf Platz 54 von 61). Deshalb läuft die
  Sperre seit 03.12. über „requiresSellingPlan“, die Bikes bleiben „verfügbar“.
- Die Texte schreibe ich aus den H-D-Daten. Bei 26 Modellen lohnt ein kurzer Blick von dir in Stufe 2.
