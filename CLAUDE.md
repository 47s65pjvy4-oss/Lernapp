# Regeln für dieses Repository

Ziel: Lernkarten und Übungsaufgaben für mein Abitur in Rheinland-Pfalz.

## Format

- Maßgeblich sind `src/types.ts` und `scripts/check-content.mjs`.
- Das in der README genannte Beispielfach gibt es nicht.
- Ein Fach ist `content/subjects/<fach>/meta.json`, ein Thema ist `themen/<id>.json`.
- Bestehende IDs nie ändern, daran hängt mein Lernstand.
- Zu Beginn `npm install`, nach jeder Änderung `npm run build`. Fehler beheben.

## Inhalt

- Nur Inhalte aus den Dateien verwenden, die ich anhänge. Fehlt etwas, nenne mir die Lücke, statt sie aus eigenem Wissen zu füllen.
- Angehängte Dateien nie ins Repository übernehmen, es ist öffentlich.
- `quelle` ist immer Dateiname und Seite, z. B. `"landwirtschaft-heft.pdf, S. 3"`.
- Unleserliche oder widersprüchliche Stellen melden, nicht raten.
- Eigene Formulierungen, keine Passagen aus Schulbüchern abschreiben. Keine Namen von Personen aus meiner Schule.

## Karten

- Eine Karte fragt genau eine Sache ab. Antwort höchstens drei Sätze.
- Neben Definitionen auch Ursachen, Folgen, Vergleiche und typische Fehler abfragen.

## Aufgaben

- Mit Operatoren wie im Abitur formulieren (z. B. erläutern, vergleichen, beurteilen).
- `schwierigkeit` 1, 2, 3 entspricht Anforderungsbereich I, II, III.
- Der Lösungsweg steht in einzelnen Schritten, die ich nachvollziehen kann.

## Arbeitsweise

- Immer nur ein Thema auf einmal.
- Vor der Arbeit an einem Fach nur dessen Hinweise-Datei lesen (z. B. `ERDKUNDE-HINWEISE.md`).
- App-Code unter `src/` nur ändern, wenn ich es ausdrücklich verlange.
