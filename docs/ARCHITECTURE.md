# Architektur - Contracomology

Contracomology ist ein `publication_frontend_consumer` im KUEPER-Oekosystem.

## Invariante

Frontend ist nie Source of Truth. Jedes Fachportal ist Fassade ueber Knowledge Graph, Archive, SSF oder ein anderes zustaendiges Fachsystem.

## Besitz

Contracomology besitzt ausschliesslich:

- `contracomology_ui`
- Routen, Layout, Navigation, Darstellung
- Kurs-Oberflaeche und Uebungsinteraktion
- technische Adapter zum Lesen von KG-/Archiv-Exporten

Contracomology besitzt nicht:

- Begriffsdefinitionen
- kanonische Fachtexte
- rechtliche Informationen
- Relationen und Domaenen
- Lernfortschritt oder Mitgliedschaft

## Datenquellen

- KG-Exporte: `exports/kxf-0.6.json`, `exports/entity-registry-0.1.json`, `exports/relation-registry-0.1.json`, `exports/knowledge-domains-0.1.json`, `exports/system-registry-0.1.json`
- Volltext: `SYS:KUEPER:ota`, `SYS:KUEPER:kueper-com`
- Legal: KG-/Dokument-Records, nicht lokale Markdown-Dateien
- Zustand: spaeter SSF, nicht lokale Datenbank

## Archivauflösung (Consumer-Vertrag, KG.KON-000011)

Contracomology führt keine eigene Liste von Archiven. Die vorhandenen KG-Felder reichen aus; ein neuer Export ist nicht nötig.

| Frage | KG-Quelle | Feld |
| --- | --- | --- |
| Welche Archive liefern Volltexte? | `exports/system-registry-0.1.json`, Record `SYS:KUEPER:contracomology` | `resolves_fulltext_from` |
| Wie heißt das Archiv? | `exports/system-registry-0.1.json`, Record des Archivs | `name` |
| Welchem System gehört das Dokument? | Dokument-Record (`docs/DOCUMENT-ARCHITECTURE.md` im KG) | `system` |
| Wo liegt der Volltext? | Dokument-Record | `sourceRepository`, `sourcePath` |

Umsetzung: `getArchiveSystems()` und `resolveArchive()` in `lib/kg.ts`. ID-Präfixe wie `DOC:OTA:` werden nicht ausgewertet. Fehlt `system`, ist das Archiv nicht freigegeben oder die Registry nicht erreichbar, bleibt das Ergebnis `null`; es gibt keinen lokalen Ersatzwert.

Ein neues Archiv wird im KG eingetragen, nicht hier. Welche Dokumente zu Contracomology gehören, regelt weiterhin KG.KON-000012.

## Mehrsprachigkeit

Routen werden von Beginn an sprachfaehig gehalten:

- `/de`
- `/en`
- `/ko`

Die UI darf uebersetzt werden. Fachliche Definitionen werden erst angezeigt, wenn sie in der jeweiligen autoritativen Quelle vorliegen.

Welche Texte lokal in UI-Dateien stehen duerfen, regelt der Consumer-Vertrag `docs/UI-COPY-BOUNDARY.md`.

## Offene Systemanforderungen

Anforderungen an KG, SSF, Noxia oder andere Repositories liegen unter `external-tasks/open/` und werden nicht durch lokale Wissensduplikate ersetzt.
