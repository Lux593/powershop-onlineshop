# Plan: Bike-Preise als Gesamtpreis (inkl. Transport und Aufbau)

Stand 03.12.2026, nach kritischer Durchsicht und Lucas Antworten überarbeitet (Änderungen unten unter „Korrekturen“).
Anlass: Hinweis aus der Rechtstexte-Prüfung (docs/plan-rechtstexte.md, Folgepunkte). Luca hat bestätigt: Die Transport- und
Aufbaupauschale zahlt **jeder** Käufer eines Neufahrzeugs („ja immer“). Ergänzt am 03.12.: „Die Pauschale fällt bei jedem
Bike-Kauf an“, auch bei Lager-Neufahrzeugen und Demo-Bikes, und dort ist sie im Preis **nicht** enthalten. Weitere
Pflichtkosten gibt es aktuell nicht. Dann muss der angezeigte Preis die Pauschale enthalten (§ 3 PAngV). Ein „zzgl. 650 €“
daneben reicht nicht. Die UVP darf zusätzlich genannt werden, solange der Gesamtpreis der hervorgehobene Preis ist.
Das ist eine sorgfältige Einschätzung, keine Rechtsberatung.

## Entscheidung 03.12.2026 (abends): UVP groß, Pauschale „zzgl.“ darunter

Nach dem Gesamtpreis-Umbau hat Luca entschieden, es umgekehrt zu zeigen: groß die UVP bzw. der Fahrzeugpreis, darunter
„zzgl. 650 € Transport- und Aufbaupauschale“. Seine Gründe: Kunden sollen nicht denken, der Power Shop sei grundsätzlich
teurer als die UVP von Harley-Davidson. Bikes können nur angefragt werden, der Kauf läuft persönlich vor Ort, und die
Pauschale wird dort oft erlassen; sie ist eher ein Hinweis, dass sie allgemein anfällt.

Das rechtliche Risiko (§ 3 PAngV, Gesamtpreis bei Pflichtkosten; EuGH C-476/14 zu Überführungskosten) ist benannt. Luca
trägt die Entscheidung, der Punkt soll an den Anwalt der Rechtstexte-Prüfung. Keine Rechtsberatung.

Umgesetzt (Theme a671218, Daten am 03.12.):
- Alle Preise wieder wie vor dem Umbau (Sicherung, geprüft: 64 von 64 gleich). Sortierung, Filter und Google-Daten nutzen die UVP.
- `bike.transportpauschale` bleibt bei den 32 Neu- und Demo-Bikes gesetzt und steuert den Zusatz:
  Produktseite „35.240 € · UVP laut Harley-Davidson · inkl. 19 % MwSt. · zzgl. 650 € Transport- und Aufbaupauschale“
  (Demo-Bikes „… und Zulassung“), Kaufleiste, Karten, Showroom und Hero „inkl. MwSt., zzgl. 650 € Transport und Aufbau“.
  „ab“ nur bei verschiedenen Variantenpreisen, auf der Produktseite nie (eine Variante ist immer gewählt).
- Texte: Katalog-Bikes wieder mit dem alten Preis-Hinweis und SEO („zzgl. 650 €“), Lager- und Demo-Bikes neu mit
  „Preis inkl. 19 % MwSt., zzgl. Transport- und Aufbaupauschale von 650 €.“ und SEO „Preis: X € zzgl. 650 € Transport & Aufbau.“
- Skript `gesamtpreis.py uvp` (Rückbau), `pauschale_check.py` prüft das Metafeld. Neue Bikes: Preis = UVP, Metafeld setzen,
  Preis-Hinweis `hdmodel.PREIS_HINWEIS_UVP`.

Der Abschnitt darunter beschreibt den Gesamtpreis-Stand, der von etwa 18 bis 20 Uhr live war.

## Stand: umgesetzt am 03.12.2026 (überholt, siehe oben)

- Theme (Commit 0f872c6): Produktseite, mobile Kaufleiste, Karten, Hero und Suchvorschläge zeigen bei Bikes mit
  `bike.transportpauschale` den Gesamtpreis; auf der Produktseite darunter „UVP 32.900 € + 650 € Transport und Aufbau“ bzw.
  „Fahrzeug … + 650 €“. Bei diesen Bikes heißt es unter „Standort & Übergabe“ nur noch „Die Zulassung übernehmen wir auf Wunsch.“
- Shop-Daten: 32 Bikes (24 Katalog, 2 Lager-Neufahrzeuge, 6 Demo-Bikes, 154 Varianten) auf Preis + Pauschale, Metafeld,
  Preis-Hinweis, Beschreibungsblock und SEO neu. Sprint 440: „Basisfarbe (6.350 € inkl. Transport und Aufbau)“. Gebrauchte und
  2027er unverändert. Gegen die Sicherung geprüft: alle Preise = alt + Pauschale, die übrigen 32 Bikes unverändert.
- Sicherung `sicherungen/preise-vor-gesamtpreis-2026-12-03.json`, Skripte `sicherungen/skripte-modelle-2027/gesamtpreis.py`
  (backup/dry/apply/restore) und `pauschale_check.py` (prüft die Regel).
- Reihenfolge motorraeder und motorraeder-neu: stimmte schon.
- Hinweis: Den Preis-Hinweis (Metafeld und Beschreibungsblock) zeigt die Bike-Produktseite nicht an, er steht nur in den Daten.
- Die Demo-Street-Glide nennt in der Beschreibung „Neupreis: 35.830 €“ (alter UVP ohne Pauschale), bewusst unverändert.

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
- **Ebenfalls betroffen (Lucas Antwort 03.12.): 8 Bikes mit Festpreis**, je eine Variante, alle mit 19 % MwSt.:

  | Art | Bike | Preis heute | + Pauschale (650 €, Trike 1.260 €) |
  |---|---|---|---|
  | Lager-Neufahrzeug | Fat Bob 114 2024 | 20.900 € | 21.550 € |
  | Lager-Neufahrzeug | Low Rider S 2026 | 24.000 € | 24.650 € |
  | Demo-Bike | Nightster Special 2024 | 11.500 € | 12.150 € |
  | Demo-Bike | Pan America 1250 ST 2026 | 18.500 € | 19.150 € |
  | Demo-Bike | Low Rider ST 2026 | 26.400 € | 27.050 € |
  | Demo-Bike | Street Glide 2026 | 33.000 € | 33.650 € |
  | Demo-Bike | Road Glide 2026 | 35.999 € | 36.649 € |
  | Demo-Bike | Road Glide 3 2026 (Trike) | 39.800 € | 41.060 € |

  Ihr Preis-Hinweis heute: „Preis inkl. 19 % MwSt. (…) Den verbindlichen Endpreis inklusive aller Nebenkosten erhältst Du bei
  uns im Power Shop.“ SEO: „… Preis: 26.400 €. Jetzt Probefahrt anfragen.“ Die Demo-Bike-Beschreibung der Street Glide
  nennt „Neupreis: 35.830 €“ (bleibt, ist kein Verkaufspreis).
- **Nicht betroffen: 6 Gebrauchte** (Frage 7, Luca 03.12.: nur Neu- und Demo-Bikes): Breakout 114 2020 (19.999 €), Breakout 117 2025 (29.000 €), Dyna Fat Bob 2012
  (14.000 €), Dyna Low Rider 2007 (10.900 €), Sport Glide 2025 (19.000 €), Ultra Limited 2019 (18.499 €, „Verkauf im
  Kundenauftrag“, Beschreibung nennt „12.000 €“ für Zubehör). Preise und Texte bleiben, wie sie sind.
- **Heute falsch beschriftet:** Die 2 Lager-Neufahrzeuge zeigen auf der Produktseite „Gesamtpreis inkl. Überführung und
  Nebenkosten“ und auf Karten „Gesamtpreis inkl. Überführung“, obwohl die Pauschale nicht drin ist. Schritt 3 behebt das.
  Demo-Bikes und Gebrauchte zeigen „inkl. 19 % MwSt. · zzgl. Zulassung“ ohne Pauschale.
- **Nicht betroffen:** 26 Modelle 2027 mit „Preis auf Anfrage“ (bis Preise kommen, dann Schritt 6).
  Seiten und Blogartikel nennen keine Bike-Preise. Kein n8n-Workflow schreibt Bike-Preise. Strukturierte Daten (ld+json)
  und og:price nehmen den Produktpreis und laufen mit.
- **Kaufsperre:** Seit 03.12. lehnen Warenkorb und Kasse jedes Motorrad ab (siehe Frage 6). Vorher nahm der Warenkorb
  38 Bikes an (alle ohne Bestandsführung), Test mit Street Bob 2026.

## Offene Fragen an Luca/Franziska

1. ~~Lager-Neufahrzeuge: Pauschale schon im Preis?~~ **Beantwortet 03.12.:** nein, sie kommt dazu. Beide werden angepasst.
2. ~~Demo-Bikes ohne Pauschale?~~ **Beantwortet 03.12.:** auch dort fällt sie an. Alle 6 werden angepasst.
3. ~~Weitere Pflichtkosten?~~ **Beantwortet 03.12.:** aktuell keine. „zzgl. Zulassung“ bei Demo-Bikes und Gebrauchten bleibt,
   weil die Zulassung ein Angebot ist, das der Kunde nicht nehmen muss.
4. **Satz „Den verbindlichen Endpreis inklusive aller Nebenkosten erhältst Du bei uns im Power Shop.“** Er widerspricht einem
   Gesamtpreis. Empfehlung: bei **allen** angepassten Bikes streichen, weil der gezeigte Preis dann der Endpreis ist.
5. **UVP zusätzlich zeigen?** Empfehlung: ja, klein unter dem Preis auf der Produktseite („UVP 32.900 € + 650 € Transport und Aufbau“).
   Kunden vergleichen mit der H-D-Seite und sehen so, woher der Unterschied kommt.
6. ~~Kasse für Katalog-Bikes sperren?~~ **Erledigt am 03.12.** (Luca: Bikes dürfen nie über die Kasse kaufbar sein, nur Anfrage).
   Alle 64 Motorräder haben „requiresSellingPlan“ ohne Verkaufsplan: Warenkorb-Schnittstelle und Kassen-Links lehnen sie ab (422),
   die Bikes bleiben „verfügbar“. Eine Sperre über Bestand 0 hätte sie in der Suche ans Ende geschoben. Sicherung:
   `sicherungen/bikes-vor-kaufsperre-2026-12-03.json`.
7. ~~Gebrauchte auch?~~ **Beantwortet 03.12.:** nein, nur Neu- und Demo-Bikes. Die 6 Gebrauchten bleiben unverändert.
8. **Betrag und Name bei Lager- und Demo-Bikes:** Umgesetzt nach Lucas Satz „die Pauschale fällt bei jedem Bike-Kauf an“:
   dieselbe Transport- und Aufbaupauschale, 650 €, Trike Road Glide 3 Demo 1.260 €. Falls Betrag oder Name dort anders sind,
   ist das je Bike ein Wert im Skript und schnell geändert.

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

**Festpreis-Bikes (Beispiel Demo-Bike Low Rider ST 2026):**

| Stelle | heute | danach |
|---|---|---|
| Produktseite | 26.400 € · inkl. 19 % MwSt. · zzgl. Zulassung | **27.050 €** · Gesamtpreis inkl. 19 % MwSt., Transport und Aufbau · zzgl. Zulassung · Fahrzeug 26.400 € + 650 € |
| Karte, Showroom, Suche | 26.400 € · inkl. 19 % MwSt. | 27.050 € · Gesamtpreis inkl. Transport und Aufbau |
| Preis-Hinweis | Preis inkl. 19 % MwSt. Den verbindlichen Endpreis … | Gesamtpreis inkl. 19 % MwSt. und Transport- und Aufbaupauschale von 650 €. |
| SEO-Beschreibung | … Preis: 26.400 €. Jetzt Probefahrt anfragen. | … Preis: 27.050 € inkl. Transport & Aufbau. Jetzt Probefahrt anfragen. |

Lager-Neufahrzeuge genauso, ihr Preis-Hinweis behält „Inklusive 4 Jahre Garantie. Finanzierung und Inzahlungnahme Deines
Motorrads auf Anfrage möglich.“ und verliert das falsche „Gesamtpreis inkl. Überführung und Nebenkosten“.

## Schritte

1. **Sicherung:** alle betroffenen Bikes (24 Katalog + 8 Festpreis = 32) mit
   Varianten-IDs, Preisen, Bestandseinstellungen, Preis-Hinweis, Beschreibung und SEO nach
   `sicherungen/preise-vor-gesamtpreis-<Datum>.json` (außerhalb des Repos).
2. **Neues Metafeld** `bike.transportpauschale` (Ganzzahl, Euro) anlegen, noch ohne Werte. `bike.ab_preis` bleibt als
   Kennzeichen „Katalog-Bike“ (steuert z. B. „Modell SP440“ statt „Fzg.-Nr.“).
3. **Theme zuerst** (ein Commit auf main), rückwärts verträglich: Die neue Beschriftung greift nur bei Bikes, die
   `bike.transportpauschale` haben. Alle anderen sehen aus wie heute. Dateien: `sections/product.liquid` (Preis, Zeile mit UVP,
   Notiz der Kaufleiste), `snippets/pdp-sticky-buy.liquid`, `snippets/bike-card.liquid`, `sections/hero.liquid`,
   `sections/predictive-search.liquid`. „ab“ nur noch, wenn die Varianten verschieden kosten und keine gewählt ist.
   Beim Variantenwechsel lädt die Seite den Preisblock neu vom Server, die UVP-Zeile wechselt also mit.
   Festpreis-Bikes bekommen statt der UVP-Zeile „Fahrzeug 26.400 € + 650 €“, „zzgl. Zulassung“ bleibt bei Demo-Bikes und
   Gebrauchten. Das falsche „Gesamtpreis inkl. Überführung (und Nebenkosten)“ für Neufahrzeuge ohne Pauschale fällt weg.
4. **Shop-Daten je Bike in einem Rutsch** (Skript, erst trocken mit Liste alt → neu): Pauschale ins Metafeld, alle
   Varianten auf alter Preis + Pauschale (`productVariantsBulkUpdate`), Preis-Hinweis, Beschreibungsblock und
   SEO-Beschreibung ersetzen. So passen Preis und Beschriftung je Bike nach
   Sekunden zusammen, nicht erst nach allen.
   Festpreis-Bikes: SEO „Preis: X €.“ → „Preis: X+650 € inkl. Transport & Aufbau.“, Preis-Hinweis wie in der Tabelle oben.
   Der Trockenlauf listet zusätzlich jeden Euro-Betrag in den Beschreibungen. Aufpreise wie „Black +1.500 €“ bleiben richtig,
   andere Preisnennungen fallen so auf.
5. **Reihenfolge:** `reorder.py` für Motorräder (64) und Neufahrzeuge (52) nachziehen. Fast alle Bikes steigen um denselben Betrag
   (Trikes um mehr), die Gebrauchten bleiben. Gegenüber Gebrauchten verschiebt sich die Reihenfolge leicht. Kollektionen bis 50
   Bikes sortiert das Theme selbst.
6. **2027 vorbereiten:** In `docs/plan-modelle-2027.md` („Später: Preise nachtragen“) und in den Import-Skripten gilt dann:
   Preis = UVP + Pauschale (650 €, die 3 Trikes 2027 1.260 €), `bike.transportpauschale` setzen, neuer Preis-Hinweis.
7. **Live prüfen:** Hero, Showroom (alle Chips), Karten, Produktseite mit Variantenwechsel, Kaufleiste mobil, Suchvorschläge,
   Kollektion „Preis aufsteigend“ und Preisfilter, ld+json. Stichprobe: Sprint 440, Road Glide, Street Glide 3 Limited (Trike),
   Low Rider S Lager-Neufahrzeug, Road Glide 3 Demo (Trike), ein Gebrauchter und ein Bike „Preis auf Anfrage“ (unverändert).
   Warenkorb lehnt weiter jedes Bike ab (422).
8. **Neue Bikes ab jetzt:** Wer ein Neu- oder Demo-Bike anlegt (Lager, Demo, Import; Gebrauchte nicht), trägt den Preis **mit** Pauschale ein und
   setzt `bike.transportpauschale`. Damit das nicht vergessen wird: ein kleines Prüfskript listet Bikes mit Preis, aber ohne
   Pauschale, und im Admin steht an der Metafeld-Beschreibung ein Hinweis. Die Import-Skripte (import2027.py, check2027.py)
   bekommen die Pauschale fest eingebaut.

## Zusammenarbeit mit der Rechtstexte-Sitzung

Die Sitzung „Rechtliche Seiten und Shop-Integration“ arbeitet im selben Ordner. Deshalb nur die eigenen Dateien committen,
vor dem Push `git pull`, und deren Dateien (z. B. docs/plan-rechtstexte.md) nicht anfassen. Den fertigen Stand melde ich ihr.

## Rückweg

- Preise und Texte: Skript schreibt alles aus der Sicherung zurück (Varianten-IDs bleiben gleich).
- Theme: Commit auf main zurücknehmen, ~25 s später live.
- Das Metafeld `bike.transportpauschale` stört ohne Theme-Nutzung nicht.

## Aufwand und Risiko

- Etwa 2,5–3 Stunden inklusive Prüfung (mit den Festpreis-Bikes).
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
- Nach Lucas Antworten (03.12.): Umfang von 24 auf 32 Bikes (+ 2 Lager-Neufahrzeuge, + 6 Demo-Bikes), Gebrauchte bleiben (Frage 7).
  Gefunden dabei: Die Lager-Neufahrzeuge behaupten heute „Gesamtpreis inkl. Überführung und Nebenkosten“, das stimmt nicht.
  Neu: Schritt 8 (neue Bikes), Fragen 7 und 8.
