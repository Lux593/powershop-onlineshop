# Plan: Neufahrzeug-Preise als Gesamtpreis (inkl. Transport und Aufbau)

Stand 03.12.2026, nach kritischer Durchsicht überarbeitet (Änderungen unten unter „Korrekturen“). Anlass: Hinweis aus der
Rechtstexte-Prüfung (docs/plan-rechtstexte.md, Folgepunkte). Luca hat bestätigt: Die Transport- und Aufbaupauschale zahlt
**jeder** Käufer eines Neufahrzeugs („ja immer“). Dann muss der angezeigte Preis sie enthalten (§ 3 PAngV). Ein „zzgl. 650 €“
daneben reicht nicht. Die UVP darf zusätzlich genannt werden, solange der Gesamtpreis der hervorgehobene Preis ist.
Das ist eine sorgfältige Einschätzung, keine Rechtsberatung.

## Empfehlung in einem Satz

Die Variantenpreise in Shopify auf **UVP + Pauschale** setzen. Dann stimmen Hero, Showroom, Bike-Karten, Produktseite,
mobile Kaufleiste, Suchvorschläge, Sortierung, Preisfilter und die Daten für Google beim Betrag von selbst. Dazu Texte in
Shopify und die Beschriftungen im Theme anpassen.

Bewusst nicht gewählt: nur die Anzeige im Theme hochrechnen. Dann würden Sortierung, Preisfilter, strukturierte Daten
(Google), der Shop-Kanal und ein Warenkorb weiter den Preis ohne Pauschale nutzen.

## Ausgangslage (geprüft am 03.12.)

- **Betroffen: 24 Katalog-Neufahrzeuge mit 146 Varianten** (bike.zustand neu, bike.ab_preis true). Keines hat einen Streichpreis.
  - 21 Bikes + 650 €: Sprint 440 2027, Nightster, Nightster Special, Sportster S, Street Bob, Pan America 1250 ST / Special / Limited,
    Low Rider S, Low Rider ST, Breakout, Fat Boy, Heritage Classic, Road Glide, Street Glide, Street Glide Limited, Road Glide Limited,
    CVO Road Glide ST, CVO Street Glide ST, CVO Street Glide Limited, CVO Street Glide (alle 2026, außer Sprint)
  - 3 Trikes + 1.260 €: Road Glide 3, Street Glide 3 Limited, CVO Street Glide 3 Limited (2026)
  - Günstigste Variante je Bike, Beispiele: Sprint 440 5.700 → 6.350 €, Sportster S 16.300 → 16.950 €,
    Road Glide 32.900 → 33.550 €, Street Glide 3 Limited 47.700 → 48.960 €
- **Die Pauschale steht heute an vier Stellen**, überall als „zzgl.“:
  1. Metafeld bike.preis_hinweis: „Unverbindliche Preisempfehlung (UVP) inkl. 19 % MwSt., zzgl. Transport- und Aufbaupauschale
     von 650 €. Inklusive 4 Jahre Garantie (…). Den verbindlichen Endpreis inklusive aller Nebenkosten erhältst Du bei uns im Power Shop.“
  2. Beschreibung: derselbe Text im Block „Preis-Hinweis“ (`<div class="preis-hinweis">`)
  3. SEO-Beschreibung: z. B. „Ab 32.900 € UVP zzgl. 650 € Transport & Aufbau.“
  4. Theme-Beschriftungen, siehe nächster Punkt
- **Preis-Beschriftungen im Theme** (alle mit „ab“ bzw. ohne Hinweis auf die Pauschale):
  - Produktseite (`sections/product.liquid`): „ab {Preis der gewählten Variante}“ + „Ab-Preis laut Harley-Davidson · inkl. 19 % MwSt.“.
    Ohne Auswahl ist das die erste Variante, nicht die günstigste (Road Glide: „ab 35.240 €“, obwohl es ab 32.900 € gibt).
  - Mobile Kaufleiste (`snippets/pdp-sticky-buy.liquid`, Notiz aus product.liquid): „ab …“ + „inkl. 19 % MwSt.“
  - Karten und Showroom (`snippets/bike-card.liquid`): „ab {günstigster Preis}“ + „Ab-Preis · inkl. 19 % MwSt.“
  - Hero (`sections/hero.liquid`): „ab {günstigster Preis}“, kein fester Preistext in templates/index.json
  - Suchvorschläge (`sections/predictive-search.liquid`): „ab {Preis}“ bei **jedem** Motorrad, auch bei Gebrauchten mit Festpreis
- **Nicht betroffen:** 26 Modelle 2027 mit „Preis auf Anfrage“, 6 Gebrauchte, 6 Demo-Bikes (Annahme, siehe offene Fragen).
  Seiten und Blogartikel nennen keine Bike-Preise. Kein n8n-Workflow schreibt Bike-Preise. Strukturierte Daten (ld+json)
  und og:price nehmen den Produktpreis und laufen mit.
- **Kaufsperre:** Seit 03.12. lehnen Warenkorb und Kasse jedes Motorrad ab (siehe Frage 6). Vorher nahm der Warenkorb
  38 Bikes an (alle ohne Bestandsführung), Test mit Street Bob 2026.

## Offene Fragen an Luca/Franziska

1. **Lager-Neufahrzeuge** „Low Rider S 2026 Neufahrzeug“ (24.000 €) und „Fat Bob 114 2024 Neufahrzeug“: Ist die Pauschale im
   Preis schon drin? Das Theme schreibt dort bereits „Gesamtpreis inkl. Überführung und Nebenkosten“. Wenn nicht, müssen
   auch diese beiden angepasst werden.
2. **Demo-Bikes** (6): Fällt dort keine Pauschale an (weil schon zugelassen)? Annahme: nein.
3. **Weitere Pflichtkosten?** Gibt es außer der Pauschale Kosten, die jeder Neufahrzeug-Käufer zahlt? Zulassung zählt nicht,
   solange der Kunde selbst zulassen kann.
4. **Satz „Den verbindlichen Endpreis inklusive aller Nebenkosten erhältst Du bei uns im Power Shop.“** Er widerspricht einem
   Gesamtpreis. Empfehlung: bei den 24 Neufahrzeugen streichen. Ob er bei Gebrauchten und Demo-Bikes bleiben darf, gehört zur
   Rechtstexte-Prüfung.
5. **UVP zusätzlich zeigen?** Empfehlung: ja, klein unter dem Preis auf der Produktseite („UVP 32.900 € + 650 € Transport und Aufbau“).
   Kunden vergleichen mit der H-D-Seite und sehen so, woher der Unterschied kommt.
6. ~~Kasse für Katalog-Bikes sperren?~~ **Erledigt am 03.12.** (Luca: Bikes dürfen nie über die Kasse kaufbar sein, nur Anfrage).
   Alle 64 Motorräder haben „requiresSellingPlan“ ohne Verkaufsplan: Warenkorb-Schnittstelle und Kassen-Links lehnen sie ab (422),
   die Bikes bleiben „verfügbar“. Eine Sperre über Bestand 0 hätte sie in der Suche ans Ende geschoben. Sicherung:
   `sicherungen/bikes-vor-kaufsperre-2026-12-03.json`.

## Wie es danach aussieht (Beispiel Road Glide 2026)

| Stelle | heute | danach |
|---|---|---|
| Produktseite, Variante „Dark Billiard Gray / Chrome“ (32.900 € UVP) | ab 32.900 € · Ab-Preis laut Harley-Davidson · inkl. 19 % MwSt. | **33.550 €** · Gesamtpreis inkl. 19 % MwSt., Transport und Aufbau · UVP 32.900 € + 650 € |
| Produktseite ohne Auswahl | ab 35.240 € (erste Variante „Purple Abyss / Black“, live geprüft) | 35.890 € (dieselbe Variante, sie ist vorausgewählt) |
| Karte, Showroom, Hero | ab 32.900 € · Ab-Preis · inkl. 19 % MwSt. | ab 33.550 € · Gesamtpreis inkl. Transport und Aufbau („ab“ nur, wenn die Varianten verschieden kosten) |
| Mobile Kaufleiste | ab … · inkl. 19 % MwSt. | Preis der Variante · inkl. MwSt., Transport und Aufbau |
| Suchvorschläge | ab 32.900 € | ab 33.550 € („ab“ künftig nur, wenn die Varianten verschieden kosten, also auch nicht mehr bei Gebrauchten) |
| Preis-Hinweis (Metafeld + Beschreibung) | UVP …, zzgl. Pauschale 650 € … | Gesamtpreis inkl. 19 % MwSt. und Transport- und Aufbaupauschale von 650 €. Er besteht aus der unverbindlichen Preisempfehlung (UVP) von Harley-Davidson und der Pauschale. Inklusive 4 Jahre Garantie (2 Jahre Herstellergarantie + 2 Jahre Anschlussgarantie). |
| SEO-Beschreibung | Ab 32.900 € UVP zzgl. 650 € Transport & Aufbau. | Ab 33.550 € inkl. Transport & Aufbau. |
| Sortierung, Preisfilter, Google | 32.900 € | 33.550 € (automatisch) |

Einheitlicher Begriff überall: „Transport und Aufbau“ (so heißt die Pauschale). „Überführung“ verschwindet aus den Beschriftungen.

## Schritte

1. **Sicherung:** alle 24 Bikes mit Varianten-IDs, Preisen, Bestandseinstellungen, Preis-Hinweis, Beschreibung und SEO nach
   `sicherungen/preise-vor-gesamtpreis-<Datum>.json` (außerhalb des Repos).
2. **Neues Metafeld** `bike.transportpauschale` (Ganzzahl, Euro) anlegen, noch ohne Werte. `bike.ab_preis` bleibt als
   Kennzeichen „Katalog-Bike“ (steuert z. B. „Modell SP440“ statt „Fzg.-Nr.“).
3. **Theme zuerst** (ein Commit auf main), rückwärts verträglich: Die neue Beschriftung greift nur bei Bikes, die
   `bike.transportpauschale` haben. Alle anderen sehen aus wie heute. Dateien: `sections/product.liquid` (Preis, Zeile mit UVP,
   Notiz der Kaufleiste), `snippets/pdp-sticky-buy.liquid`, `snippets/bike-card.liquid`, `sections/hero.liquid`,
   `sections/predictive-search.liquid`. „ab“ nur noch, wenn die Varianten verschieden kosten und keine gewählt ist.
   Beim Variantenwechsel lädt die Seite den Preisblock neu vom Server, die UVP-Zeile wechselt also mit.
4. **Shop-Daten je Bike in einem Rutsch** (Skript, erst trocken mit Liste alt → neu): Pauschale ins Metafeld, alle
   Varianten auf alter Preis + Pauschale (`productVariantsBulkUpdate`), Preis-Hinweis, Beschreibungsblock und
   SEO-Beschreibung ersetzen. So passen Preis und Beschriftung je Bike nach
   Sekunden zusammen, nicht erst nach allen 24.
   Der Trockenlauf listet zusätzlich jeden Euro-Betrag in den Beschreibungen. Aufpreise wie „Black +1.500 €“ bleiben richtig,
   andere Preisnennungen fallen so auf.
5. **Reihenfolge:** `reorder.py` für Motorräder (64) und Neufahrzeuge (52) nachziehen. Innerhalb einer Familie steigen alle
   Neufahrzeuge gleich, gegenüber Gebrauchten und Demo-Bikes kann sich die Reihenfolge leicht verschieben. Kollektionen bis 50
   Bikes sortiert das Theme selbst.
6. **2027 vorbereiten:** In `docs/plan-modelle-2027.md` („Später: Preise nachtragen“) und in den Import-Skripten gilt dann:
   Preis = UVP + Pauschale (650 €, die 3 Trikes 2027 1.260 €), `bike.transportpauschale` setzen, neuer Preis-Hinweis.
7. **Live prüfen:** Hero, Showroom (alle Chips), Karten, Produktseite mit Variantenwechsel, Kaufleiste mobil, Suchvorschläge,
   Kollektion „Preis aufsteigend“ und Preisfilter, ld+json. Stichprobe: Sprint 440, Road Glide, Street Glide 3 Limited (Trike),
   ein Gebrauchter und ein Bike „Preis auf Anfrage“ (beide unverändert). Warenkorb lehnt weiter jedes Bike ab (422).

## Zusammenarbeit mit der Rechtstexte-Sitzung

Die Sitzung „Rechtliche Seiten und Shop-Integration“ arbeitet im selben Ordner. Deshalb nur die eigenen Dateien committen,
vor dem Push `git pull`, und deren Dateien (z. B. docs/plan-rechtstexte.md) nicht anfassen. Den fertigen Stand melde ich ihr.

## Rückweg

- Preise und Texte: Skript schreibt alles aus der Sicherung zurück (Varianten-IDs bleiben gleich).
- Theme: Commit auf main zurücknehmen, ~25 s später live.
- Das Metafeld `bike.transportpauschale` stört ohne Theme-Nutzung nicht.

## Aufwand und Risiko

- Etwa 2 Stunden inklusive Prüfung.
- Risiko gering: Der Shop ist noch nicht in Betrieb, alles ist per Sicherung umkehrbar, das Theme bleibt für Bikes ohne
  Pauschale unverändert.

## Korrekturen nach der Durchsicht (03.12.)

- Falsch war: „Bikes sind nicht über die Kasse kaufbar.“ Der Warenkorb nahm 38 Bikes an. Seit 03.12. für alle gesperrt (Frage 6).
- Vergessen waren: Suchvorschläge (festes „ab“ bei jedem Motorrad) und die Notiz der mobilen Kaufleiste.
- Ungenau war: „Produktseite heute ab 32.900 €“. Sie zeigt ohne Auswahl die erste Variante (Road Glide 35.240 €).
- Reihenfolge geändert: Theme zuerst und rückwärts verträglich, dann je Bike alles auf einmal. Vorher hätte die Produktseite
  einige Minuten den neuen Preis mit der alten Beschriftung „Ab-Preis laut Harley-Davidson“ gezeigt.
- Ergänzt: Frage 3 (weitere Pflichtkosten), einheitlicher Begriff „Transport und Aufbau“, Trockenlauf mit allen Euro-Beträgen,
  Abstimmung mit der Rechtstexte-Sitzung.
