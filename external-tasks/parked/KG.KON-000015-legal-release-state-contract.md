# KG.KON-000015 - Legal: Release-State-Vertrag klaeren

Ziel: `SYS:KUEPER:knowledge-graph`
Status: parked
Erstellt: 2026-09-09
Prioritaet: mittel

## Befund

Die Legal-Markdowntexte enthalten eigene Statushinweise wie `draft_productive`, waehrend die DocumentReference-Registry fuer mindestens einen Legal-Record einen abweichenden Statuswert liefert. Ein Consumer darf daraus keinen Freigabestatus erraten.

## Anforderung

Festlegen, welcher Status fuer die oeffentliche Freigabe von Legal-Dokumenten autoritativ ist und wie Consumer ihn auslesen sollen. Abweichungen zwischen DocumentReference-Metadaten und Volltext-Headern beseitigen.

## Zielzustand

Contracomology zeigt einen eindeutigen, maschinenlesbaren Release-State aus genau einer kanonischen Quelle an.

## Rückfrage

Claude-Status: wartet auf Thomas (geparkt 2026-12-24, Claude, Ökosystem-Kreislauf)

Nicht selbst umgesetzt: Der Freigabestatus von Rechtstexten gehört dem Knowledge Graph und hängt an der juristischen Prüfung (KG-Issue #337).

Befund am 24.12.2026 (KG `fdb685d`):

- Datenschutz und Nutzungsbedingungen stehen in `exports/document-references-0.1.json` auf `canonical`, in den Texten selbst auf `draft_productive`, „nicht juristisch freigegeben“.
- Der offene KG-PR #338 entfernt die Statuszeile aus beiden Texten. Danach gibt es ohne neues Feld keinen lesbaren Freigabestatus mehr; der Registry-Wert `canonical` wäre irreführend.
- Contracomology veröffentlicht dadurch nichts versehentlich: Das Sync-Skript hält Texte ohne eindeutige Freigabe zurück, auch wenn die Statuszeile fehlt.

**Frage:** Soll die Freigabe als eigenes Feld am DocumentReference stehen (z. B. `releaseStatus: draft | released`), getrennt von `status`? Empfehlung: ja, weil `canonical` nur die maßgebliche Quelle bezeichnet und nicht die juristische Freigabe.

Der Bedarf liegt als Umschlag für den KG in `.kueper/outbox/KG.KON-000015-legal-release-status.json`. Der Autonomous Loop, der Umschläge zustellt, ist am 24.12.2026 abgeschaltet; bis dahin liegt der Umschlag nur hier. Sobald das Feld im KG festgelegt ist, stellt ein Lauf `scripts/sync-kg-mirror.mjs` und `lib/kg.ts` darauf um.
