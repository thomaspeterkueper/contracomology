# KG.KON-000011 - KG: Archivauflösung systemgetrieben machen

Ziel: `SYS:KUEPER:knowledge-graph`
Status: done
Erstellt: 2026-09-09
Prioritaet: mittel

## Befund

`contracomology/lib/kg.ts` ordnet Dokumente aktuell noch lokal bekannten Systemen (`SYS:KUEPER:ota`, `SYS:KUEPER:kueper-com`) und deren Anzeigenamen zu. Das ist technische Restschuld im Fassadenmodell.

## Anforderung

Pruefen, welche bestehenden System-/Relation-Records fuer die Aufloesung von Dokument-Owner, Volltext-Ziel und Anzeigename verwendet werden sollen. Falls die benoetigten Felder bereits existieren, Consumer-Vertrag dokumentieren. Falls nicht, minimalen additiven Export definieren.

## Zielzustand

Contracomology kennt keine hart codierte Liste kanonischer Archive. Dokumentquelle und Resolver werden aus KG-Systemmetadaten bzw. Relationen abgeleitet.

## Erledigt

**Erledigt:** 2026-12-23 (Claude, Ökosystem-Kreislauf)
**Umgesetzt:** Die benötigten KG-Felder existieren bereits, ein neuer Export ist nicht nötig. `lib/kg.ts`: `getArchiveSystems()` liest Archive und Anzeigenamen aus `exports/system-registry-0.1.json` (`resolves_fulltext_from`, `name`), `resolveArchive()` ordnet nur noch über `system` zu; die feste Archivliste und die ID-Präfix-Heuristik sind entfernt. Consumer-Vertrag: `docs/ARCHITECTURE.md`, Abschnitt „Archivauflösung“.
**Geprüft:** Typprüfung und Build grün; Auflösung gegen den aktuellen KG-Export getestet (OTA und kueper.com aufgelöst, unbekanntes oder fehlendes System ergibt `null`).
**Einschränkungen:** `resolveArchive()` wird derzeit von keiner Seite aufgerufen. Im Betrieb sind die KG-Exporte nicht lesbar, siehe KG.KON-000016. Die Dokumentauswahl bleibt bei KG.KON-000012.
