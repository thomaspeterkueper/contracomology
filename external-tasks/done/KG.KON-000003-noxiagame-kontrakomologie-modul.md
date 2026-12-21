# KG.KON-000003 - noxiagame: Kontrakomologie-Modul

Ziel: `https://github.com/thomaspeterkueper/noxiagame`
Status: done
Erstellt: 2026-07-03

## Kontext

Kontrakomologie kann im noxiagame-Kontext als Kompetenz fuer Langzeitmissionen, Transferreisen, Kommunikationsstille und kulturelle Orientierung dienen.

## Anforderung

Pruefen, ob der Einfuehrungskurs von `contracomology.org` als SSF-Akademie-Modul im Spiel referenziert werden soll.

## Mechanik-Idee

- Kursabschluss als Crew-Kompetenz
- Bonus auf Stabilitaet bei langen Transfers
- bessere Konflikt- und Paradigma-Erkennung
- spaeter moegliche Anbindung an Kommunikations- und Kulturmechaniken

## Abhaengigkeit

Abhaengig vom SSF-Akademie-Eintrag und von freigegebenen KG-Begriffen.

## Erledigt

Status: done – 21.12.2026, Ökosystem-Kreislauf (Claude), Branch `claude/KG.KON-000003`. Prüfung: Gegenstück im Ziel-Repository abgeglichen; keine Code-Änderung in diesem Repository.

## Umgesetzt

- Abhängigkeiten erfüllt: SSF-Akademie-Eintrag `KG.KON-000004` erledigt (`PATH:SSF:KON-EINFUEHRUNG-0001`); KG-Freigabe für NOXIA in `kueper-knowledge-graph/docs/KG-0017-CONTRACOMOLOGY-CANON.md` (Abschnitt „Consumer-Freigabe – NOXIA“, nennt diesen Request).
- Im Ziel-Repository erledigt: `noxiagame/external-tasks/done/EXT-KG-NOX-20260831-contracomology-clearance.md` (Status done, 31.08.2026). NOXIA modelliert Kontrakomologie als situationsgebundene Crew-Kompetenz für Langzeitmissionen, Kommunikationsverzögerung und -stille, Isolation und kulturell heterogene Crews (`lib/game/crew/contracomology.ts`; Stressresistenz, Konflikterkennung, kulturelle Orientierung, Autonomie) – deckt die Mechanik-Idee dieses Requests ab.
- Der Einführungskurs ist im Spiel als Lernmodul `PATH:SSF:KON-EINFUEHRUNG-0001` referenziert (`noxiagame/lib/game/learning/npcLearning.test.ts`).
- Offen beim KG, nicht hier: NOXIA übernimmt `CON:L1:paradigma-1/2/3` aus dem KG-Export, die laut KG-0017 keine kanonischen IDs sind – siehe Umschlag `.kueper/outbox/KG.KON-000001-contracomology-export-kg-0017.json`.
