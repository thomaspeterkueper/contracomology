# KG.KON-000001 - KG: Begriffsdefinitionen fuer KD:KON

Ziel: `SYS:KUEPER:knowledge-graph`
Status: done
Erstellt: 2026-07-03

## Begriffe

Vorbereitete Concept-IDs:

- `CON:L1:zeitform`
- `CON:L1:avi-punkt`
- `CON:L1:oem`
- `CON:L1:ma-u`
- `CON:L1:ma-ta-u`
- `CON:L1:paradigma-1`
- `CON:L1:paradigma-2`
- `CON:L1:paradigma-3`

## Regel

Keine lokale Definition im Frontend. Die Definitionen kommen aus dem Knowledge Graph, nachdem der Kurator sie freigegeben hat.

## Modellierung

Entscheidung B2: Domaene plus Concepts plus Dokumente. Kein `Model`-Typ und kein `MOD:`-Praefix.

## Erledigt

Status: done – 21.12.2026, Ökosystem-Kreislauf (Claude), Branch `claude/KG.KON-000001`. Prüfung: Gegenstück im Ziel-Repository abgeglichen; keine Code-Änderung in diesem Repository.

## Umgesetzt

- Im Ziel-Repository erledigt: `kueper-knowledge-graph/docs/KG-0017-CONTRACOMOLOGY-CANON.md` (Status canonical, Governance-Korrektur 07.10.2026) nennt diesen Request als Anforderung. Normativ sind die Entity-Records unter `entities/concepts/` (`zeitform`, `avi-punkt`, `oem`, `ma-u`, `ma-ta-u`), alle mit Definition, Status `[R]` und Kurator T.P.K.; die Kuratorfreigabe erfolgte am 19.07.2026 (`KG-REQ-20260715`, Anhebung [W] → [R]).
- Abweichung vom Request: Die Paradigmen führt der KG als `MOD:L2:paradigma-bach`, `-chopin`, `-wagner`. `CON:L1:paradigma-1/2/3` sind laut KG-0017 keine kanonischen IDs, sondern didaktische Perspektivbegriffe. Die Entscheidung liegt beim KG als Source of Truth; die Modellierungsnotiz „B2 – kein `MOD:`-Präfix“ oben ist damit überholt.
- Rest beim KG: `exports/contracomology-0.1.json` (Stand 31.08.2026) führt noch `CON:L1:paradigma-1/2/3` als kanonisch und `ma-u`/`ma-ta-u` als `pending_definition` – im Widerspruch zu KG-0017. Umschlag dazu: `.kueper/outbox/KG.KON-000001-contracomology-export-kg-0017.json`.
- Auslieferung der Definitionen an die Oberfläche: `KG.KON-000016` und Draft-PR #2 (`feat/kg-consumer-sync`), dort weiterverfolgt.
