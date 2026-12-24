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
- Legal: KG-/Dokument-Records; lokal nur als generierter Auszug im KG-Mirror
- Zustand: spaeter SSF, nicht lokale Datenbank

## KG-Mirror (KG.KON-000016)

Der Knowledge Graph ist privat. Die Seite liest deshalb nicht direkt aus dem KG, sondern aus `data/kg-mirror/`, einem öffentlichen Auszug mit gleicher Pfadstruktur. `MANIFEST.json` nennt Quell-Commit, Datum, gespiegelte und zurückgehaltene Dateien.

- **Maßgeblich bleibt der KG.** Der Mirror wird generiert und nicht von Hand geändert.
- **Sync-Pflicht:** Nach Änderungen an KON-Domänen, KON-Begriffen oder Rechtstexten im KG führt ein Mensch das Skript lokal aus, prüft den Diff und committet ihn:

  ```bash
  KG_TOKEN=<eigenes Token mit Leserecht> node scripts/sync-kg-mirror.mjs
  # oder aus einem aktuellen lokalen Checkout (Stand HEAD):
  node scripts/sync-kg-mirror.mjs --source ../kueper-knowledge-graph
  ```

- **Auswahl:** Nur die im Skript genannten Dateien, Datensätze und Felder werden öffentlich. Neue Quellen dort ausdrücklich ergänzen.
- **Rechtstexte:** Datenschutz und Nutzungsbedingungen werden nur gespiegelt, wenn der Status im Text `canonical` oder `released` lautet und keine Entwurfs- oder Prüfvermerke mehr enthalten sind. Sonst zeigt die Seite einen Hinweis. Die Regel gilt vorläufig, bis KG.KON-000015 den Freigabestatus festlegt.
- **Fehlende Dateien** führen zu einem Fehler mit Dateipfad, nicht zu einem stillen Leerzustand.

## Archivauflösung (Consumer-Vertrag, KG.KON-000011)

Contracomology führt keine eigene Liste von Archiven. Die vorhandenen KG-Felder reichen aus; ein neuer Export ist nicht nötig.

| Frage | KG-Quelle | Feld |
| --- | --- | --- |
| Welche Archive liefern Volltexte? | `exports/system-registry-0.1.json`, Record `SYS:KUEPER:contracomology` | `resolves_fulltext_from` |
| Wie heißt das Archiv? | `exports/system-registry-0.1.json`, Record des Archivs | `name` |
| Welchem System gehört das Dokument? | Dokument-Record (`docs/DOCUMENT-ARCHITECTURE.md` im KG) | `system` |
| Wo liegt der Volltext? | Dokument-Record | `sourceRepository`, `sourcePath` |

Umsetzung: `getArchiveSystems()` und `resolveArchive()` in `lib/kg.ts`. ID-Präfixe wie `DOC:OTA:` werden nicht ausgewertet. Fehlt `system` oder ist das Archiv nicht freigegeben, bleibt das Ergebnis `null`; es gibt keinen lokalen Ersatzwert. `exports/system-registry-0.1.json` wird derzeit nicht gespiegelt, weil keine Seite die Archivauflösung aufruft; bis dahin meldet `getArchiveSystems()` die fehlende Datei.

Ein neues Archiv wird im KG eingetragen, nicht hier.

## Dokumentauswahl (Consumer-Vertrag, KG.KON-000012)

Ein Dokument gehört zu Contracomology, wenn sein DocumentReference in `exports/document-references-0.1.json` unter `relatedKnowledgeDomains` eine Domäne `KD:KON:*` nennt. Das Feld gehört bereits zum Dokumentvertrag des KG (`docs/DOCUMENT-ARCHITECTURE.md`, `docs/KXF-SPEC.md`); eine Sonderregel für Contracomology ist nicht nötig. IDs, Titel und `system` entscheiden nicht über die Zugehörigkeit.

Umsetzung: `getContracomologyDocuments()` in `lib/kg.ts`. Der Mirror nimmt nur Dokumente mit `status: canonical` auf. Solange der KG keinem Dokument eine KON-Domäne zuordnet, ist die Liste leer; Zuordnungen werden im KG gepflegt, nicht hier.

## Mehrsprachigkeit

Routen werden von Beginn an sprachfaehig gehalten:

- `/de`
- `/en`
- `/ko`

Die UI darf uebersetzt werden. Fachliche Definitionen werden erst angezeigt, wenn sie in der jeweiligen autoritativen Quelle vorliegen.

Welche Texte lokal in UI-Dateien stehen duerfen, regelt der Consumer-Vertrag `docs/UI-COPY-BOUNDARY.md`.

## Offene Systemanforderungen

Anforderungen an KG, SSF, Noxia oder andere Repositories liegen unter `external-tasks/open/` und werden nicht durch lokale Wissensduplikate ersetzt.
