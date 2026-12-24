# KG.KON-000012 - KG: Contracomology-Dokumentauswahl relationsgetrieben machen

Ziel: `SYS:KUEPER:knowledge-graph`
Status: done
Erstellt: 2026-09-09
Prioritaet: mittel

## Befund

`getContracomologyDocuments()` selektiert Dokumente derzeit heuristisch ueber ID/Titel (`:KON`, `contracomolog`, `kontrakomolog`). Das ist fuer eine Publikationsfassade nicht ausreichend robust.

## Anforderung

Einen autoritativen KG-Weg fuer die Zugehoerigkeit eines Dokuments zur Contracomology-Domaene bereitstellen bzw. den bestehenden Relation-/Domain-Vertrag benennen.

Bevorzugt werden bereits vorhandene strukturierte Felder wie `relatedKnowledgeDomains`, `system`, explizite Relations oder ein entsprechender Export. Keine neue Sonderlogik nur fuer Contracomology, falls der bestehende Dokumentvertrag ausreicht.

## Zielzustand

Der Consumer filtert Dokumente ausschliesslich anhand strukturierter KG-Metadaten und nicht mehr anhand von Namen oder ID-Regexen.

## Erledigt

**Erledigt:** 2026-12-24 (Claude, Ökosystem-Kreislauf, Branch `claude/KG.KON-000012`)
**Umgesetzt:** Der bestehende Dokumentvertrag des KG reicht aus: `relatedKnowledgeDomains` am DocumentReference (`docs/DOCUMENT-ARCHITECTURE.md`, `docs/KXF-SPEC.md`). `getContracomologyDocuments()` liest `exports/document-references-0.1.json` und wählt nur noch Records mit einer Domäne `KD:KON:*`; das Muster über ID und Titel ist entfernt. `scripts/sync-kg-mirror.mjs` spiegelt solche Dokumente mit, sofern sie `canonical` sind. Vertrag in `docs/ARCHITECTURE.md`, Abschnitt „Dokumentauswahl“.
**Geprüft:** Typprüfung und Build grün. Skript gegen KG `fdb685d` ausgeführt: Mirror inhaltlich unverändert. Mit Testdaten wurde nur der kanonische Record mit `KD:KON:N1` gewählt, nicht der Entwurf und nicht der Record, der nur dem Namen nach passt.
**Stand der Daten:** Im KG nennt derzeit kein DocumentReference eine KON-Domäne; die Auswahl ist deshalb leer. Keine Seite ruft die Funktion bisher auf, die Publikationsseite führt ihre Texte lokal (siehe `docs/UI-COPY-BOUNDARY.md` §5).
