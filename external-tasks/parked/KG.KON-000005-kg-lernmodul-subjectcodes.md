# KG.KON-000005 - KG: subjectCodes fuer KON

Ziel: `SYS:KUEPER:knowledge-graph`
Status: parked
Erstellt: 2026-07-03

## Kontext

Falls Kontrakomologie spaeter echte Lernmodule emittiert, muss `KON` in den entsprechenden Lernmodul-Vertraegen des KG auftauchen.

## Anforderung

Erst nach separater Entscheidung pruefen:

1. `exports/kxf-learning-modules-0.1.json` um Subject-Code `KON` erweitern.
2. Passende Scope-Regeln fuer kueper.com / SSF abstimmen.

## Hinweis

Aktuell reicht die Kursoberflaeche in Contracomology. Keine KG-Schemaaenderung nur fuer diesen Startschritt.

## Rückfrage

Claude-Status: wartet auf Thomas (geparkt 2026-12-26, Claude, Ökosystem-Kreislauf)

Nicht umgesetzt: Der Task verlangt vorher eine eigene Entscheidung, und der Export gehört dem Knowledge Graph.

**Befund am 26.12.2026 (KG `4154915`): Der Bedarf ist inzwischen weitgehend anders gelöst.**

- Das erste Lernmodul zur Kontrakomologie gibt es: `KON-L1-000001`, im Pfad `PATH:SSF:KON-EINFUEHRUNG-0001`. Es steht mit Status `canonical` in `exports/contracomology-0.1.json` (`records.learning_contracts`), seit dem 31.08.2026.
- Dieselbe Datei gibt der SSF den Subject-Code `KON` frei (`CLR:KG:KON:SSF:20260831`). Die SSF führt ihn bereits als `SUB:KON`.
- `exports/kxf-learning-modules-0.1.json` kennt `KON` weiterhin nicht. Der KG hat den eigenen Export bewusst gewählt, damit keine zweite, konkurrierende Quelle für Lernmodule entsteht (`external-tasks/done/SSF-KG-REQ-20260831-contracomology-learning-contract.md` im KG).
- Für kueper.com enthält der Export keine Freigabe (`consumer_clearances` nennt nur SSF und NOXIA).

**Frage:** Genügt der eigene Export `contracomology-0.1.json`, sodass dieser Task geschlossen werden kann?

- **(1)** Ja, schließen. `KON` kommt nicht in den allgemeinen Lernmodul-Export.
- **(2)** Nein, `KON` zusätzlich in `kxf-learning-modules-0.1.json` aufnehmen. Dann geht ein Umschlag an den KG.

Empfehlung: (1), weil das Modul schon registriert ist und ein zweiter Eintrag doppelt gepflegt werden müsste. Braucht kueper.com später eigene Regeln für `KON`, genügt dafür ein neuer Request an den KG.
