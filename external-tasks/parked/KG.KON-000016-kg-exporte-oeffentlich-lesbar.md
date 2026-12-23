# KG.KON-000016 - KG-Exporte und Legal-Texte fuer die Website lesbar machen

Ziel: `SYS:KUEPER:contracomology` / `SYS:KUEPER:knowledge-graph`
Status: parked
Erstellt: 2026-12-23 (Claude, Ökosystem-Kreislauf; gefunden bei KG.KON-000011)
Prioritaet: hoch

## Befund

`lib/kg.ts` liest alle KG-Daten ohne Anmeldung über `raw.githubusercontent.com`. Das Repository `kueper-knowledge-graph` ist privat; der Abruf liefert HTTP 404. Geprüft am 23.12.2026:

- `https://contracomology.vercel.app/de/legal/imprint`, `/privacy` und `/terms` antworten mit HTTP 500. `getLegalInfo()` und `getLegalDocument()` brechen ohne KG-Daten ab; das passt zum Befund, die Vercel-Logs wurden nicht gelesen.
- `/de/kg` zeigt nur Leerzustände.
- `https://contracomology.org` liefert auf den geprüften Unterseiten HTTP 404, also nicht diese Anwendung.

Impressum und Datenschutz sind damit auf der erreichbaren Adresse nicht abrufbar.

## Rückfrage

Claude-Status: wartet auf Thomas (geparkt 2026-12-23)

Nicht selbst umgesetzt, weil jeder Weg ein Secret, eine Sichtbarkeitsänderung oder eine Architekturentscheidung braucht. Welcher Weg soll gelten?

- **(1)** Contracomology liest über die Document API des KG, sofern diese öffentlich erreichbar ist und die Legal-Texte ausliefern darf (heute liefert sie keine Volltexte).
- **(2)** Ein Lese-Token für das KG-Repository als Umgebungsvariable in Vercel; du legst es an, der nächste Lauf stellt `lib/kg.ts` darauf um.
- **(3)** Die öffentlichen Exporte und Legal-Texte werden in ein öffentliches Repository gespiegelt, das KG bleibt privat.

Empfehlung: (3), weil kein Secret nötig ist und nur ausdrücklich freigegebene Dateien öffentlich werden.

Als Sofortmaßnahme könnte das Impressum auf eine erreichbare Seite verlinken; dafür genügt die Zieladresse.
