# KG.KON-000005 - KG: subjectCodes fuer KON

Ziel: `SYS:KUEPER:knowledge-graph`
Status: done
Erledigt: 2026-12-26
Umgesetzt: Nicht umgesetzt, bewusst geschlossen (Entscheidung Thomas, 26.12.2026: Option 1)
Erstellt: 2026-07-03

## Kontext

Falls Kontrakomologie spaeter echte Lernmodule emittiert, muss `KON` in den entsprechenden Lernmodul-Vertraegen des KG auftauchen.

## Anforderung

Erst nach separater Entscheidung pruefen:

1. `exports/kxf-learning-modules-0.1.json` um Subject-Code `KON` erweitern.
2. Passende Scope-Regeln fuer kueper.com / SSF abstimmen.

## Hinweis

Aktuell reicht die Kursoberflaeche in Contracomology. Keine KG-Schemaaenderung nur fuer diesen Startschritt.

## Abschluss

Entscheidung Thomas, 26.12.2026: Option 1. Der eigene KG-Export `exports/contracomology-0.1.json` genügt (Lernmodul `KON-L1-000001`, Subject-Code `KON` für die SSF freigegeben). `KON` kommt nicht in `kxf-learning-modules-0.1.json`, damit keine zweite Quelle für Lernmodule entsteht. Braucht kueper.com später eigene Regeln für `KON`, geht dafür ein neuer Request an den KG.
