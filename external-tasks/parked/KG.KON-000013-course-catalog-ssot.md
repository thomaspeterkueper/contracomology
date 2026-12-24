# KG.KON-000013 - Kurskatalog: kanonischen Owner festlegen

Ziel: `SYS:KUEPER:knowledge-graph` / `SYS:KUEPER:ssf`
Status: parked
Erstellt: 2026-09-09
Prioritaet: mittel

## Befund

Der fruehere Contracomology-Consumer hielt Kursreihen und Modulbeschreibungen lokal im Frontend. Diese Duplikate wurden entfernt. Die Kursseite zeigt vorerst freigegebene KON-Domaenen und Concepts aus dem KG.

## Entscheidung erforderlich

Festlegen, welches System den eigentlichen Kurskatalog besitzt:

- KG fuer fachliche Lernobjekt-Metadaten,
- SSF fuer Akademie-/Kurskatalog und Lernkontext,
- Contracomology ausschliesslich fuer Darstellung und Interaktion.

## Zielzustand

Contracomology rendert Kursreihen und Module aus einem autoritativen Export/API-Vertrag. Keine lokalen fachlichen Titel, Zusammenfassungen, Fortschrittswerte oder `LEGACY:*`-Referenzen.

## Rückfrage

Claude-Status: wartet auf Thomas (geparkt 2026-12-24, Claude, Ökosystem-Kreislauf)

**Zuständigkeit ist geklärt:** Lernmodule, Lernpfade und Übungen gehören der SSF, IDs und Relationen dem Knowledge Graph, die Darstellung Contracomology (`docs/source-of-truth.md` §3 in `kueper-ecosystem`). `docs/UI-COPY-BOUNDARY.md` §2 nennt das jetzt eindeutig.

**Offen ist der Kurs selbst.** Der Zielzustand lässt sich nicht ohne inhaltliche Entscheidung herstellen:

- `app/[locale]/course/page.tsx` enthält wieder einen lokalen Kurs mit sieben Lektionen und Übungen. Du hast ihn am 06.10.2026 ergänzt, also nach dem Cleanup, aus dem dieser Task stammt.
- Die SSF hat einen anderen Kurs: `PATH:SSF:KON-EINFUEHRUNG-0001` mit vier Einheiten (Zeitform, AVI-Punkt, OEM, drei Perspektiven), Status `prototype`. Er ersetzt den Hör- und Lesekurs inhaltlich nicht.
- `GET /api/learning-paths` der SSF liefert den Pfad nicht aus (geprüft 24.12.2026); ein Exportvertrag fehlt also noch.

**Frage:** Was soll mit dem Kurs aus sieben Lektionen geschehen?

- **(1)** In die SSF übernehmen, als eigener Lernpfad neben `PATH:SSF:KON-EINFUEHRUNG-0001`; Contracomology zeigt ihn dann aus einem SSF-Export an.
- **(2)** Als redaktionelle Ausnahme in Contracomology behalten und in `docs/UI-COPY-BOUNDARY.md` eintragen; der SSF-Kurs wird nur verlinkt.
- **(3)** Durch den SSF-Kurs ersetzen.

Empfehlung: (1), weil der Kurs erhalten bleibt und die Zuständigkeit stimmt. Bei (1) geht ein Umschlag an die SSF. Am besten zusammen mit der offenen A/B-Entscheidung in `docs/UI-COPY-BOUNDARY.md` §5 beantworten.
