# Hinweise für das Fach Physik

Bei jedem Physik-Thema beachten. Grundlage ist `Physik_Abitur_Zusammenfassung.pdf`
(nicht im Repository, siehe `CLAUDE.md`).

## Themen

Die Themen sind die 7 Kapitel im Inhaltsverzeichnis der PDF:

1. Feldkonzept für elektrische und magnetische Felder (S. 2–4)
2. Energie in elektrischen Feldern (Analogie Spule) (S. 5–10)
3. Wechselwirkungen geladener Körper mit statischen Feldern (S. 11–16)
4. Veränderliche elektromagnetische Felder (S. 17–21)
5. Energie in magnetischen Feldern (Analogie Kondensator) (S. 22–23)
6. Wechselstromkreise (S. 24–29)
7. Anwendungsbeispiele (S. 30)

Dazu kommt das Thema `ph8-abituraufgaben` („Aufgaben im Abiturstil“) ohne Karten, mit
themenübergreifenden Aufgaben.

## Pflicht und Wahlpflicht

Ich habe Physik als Leistungsfach. Für `baustein` und `lehrplan` gilt also die Spalte LF.

Nach dem Lehrplan Physik für Grund- und Leistungsfach in Rheinland-Pfalz
(`Physik_SekII.pdf`, GF = Grundfach, LF = Leistungsfach):

| Kapitel | GF | LF | Lehrplan |
|---|---|---|---|
| 1 | Pflicht | Pflicht | S. 27, 55 |
| 2 | Pflicht | Pflicht | S. 28, 56 |
| 3 | Pflicht, Hall-Effekt nur Wahlpflicht | Pflicht | S. 29, 35, 57 |
| 4 | Pflicht | Pflicht | S. 29, 58 |
| 5 | kein eigener Baustein | Pflicht | S. 56, 58 |
| 6 | Wahlpflicht | Wahlpflicht | S. 37, 68 |
| 7 | Wahlpflicht | Wahlpflicht, Wien-Filter Pflicht | S. 35, 57, 65 |

## Korrekturen und Lesehilfen zur PDF

- S. 2: Influenz = Ladungsverschiebung im Leiter durch ein äußeres Feld; die Feldlinien
  stehen senkrecht auf der Oberfläche.
- S. 3: Die Kugel behält ihre Ladung. Die Schalen werden nur durch Influenz getrennt geladen
  (innen −Q, außen +Q), die Ladung „verschiebt“ sich nicht von der Kugel auf die Schalen.
- S. 4: B = F/(I·s) gilt nur für die Beträge. B steht senkrecht auf F.
- S. 5: Die Spannung ist die Energie pro Ladung, nicht pro Ladungsträger.
- S. 8: Parallelschaltung C = C1 + C2 + C3 (Pluszeichen schlecht lesbar).
- S. 11: Uy gehört zur Vertikalablenkung.
- S. 12: Die Ladung des Elektrons ist −1,602·10⁻¹⁹ C, das Minuszeichen fehlt beim Zahlenwert.
- S. 14: E = U_H/h, nicht U_H/d. Der untere Rand des Plättchens ist positiv.
- S. 18 und 21: Induktionsgesetz mit Minuszeichen, ohne Minus nur als Betrag.
- S. 19: Elektronenüberschuss bei D, Mangel bei C.
- S. 20: Fall b ist der offene Schalter. Zwei Kräfte unterscheiden: Die Lorentzkraft von C nach D
  erzeugt die Spannung, die Kraft F = I·B·d quer zum Stab bremst ihn.
- S. 24: ω ist die Kreisfrequenz, keine „Phasengeschwindigkeit“.
- S. 25: Beim Maximalwert der Leistung fehlt das Dach, gemeint ist Û²/R.
- S. 28: U = Wurzel aus R²Î² + (Î/(ωC) − ÎωL)².
- S. 29: Beim Transformator sind die Änderungsraten gleich: Φ̇ (mit Punkt), nicht Φ.
- S. 30: r = m·v/(q·B). Im Massenspektrometer werden Ionen abgelenkt, nicht Elektronen.

Weitere Fehler in der PDF melden, statt sie zu übernehmen.

## Karten

Ziel: physikalische Vorgänge verstehen, nicht Formeln auswendig lernen. Die Formeln stehen in der
Formelsammlung. Schwerpunkte in dieser Reihenfolge:

1. Vorgänge: Was passiert, in welcher Reihenfolge und warum? (Ursache → Wirkung)
2. Kräfte: Welche wirken, wodurch, in welche Richtung, welche ist größer oder herrscht
   Gleichgewicht? Was folgt für die Bewegung?
3. Formelwahl: Wann gilt eine Formel, wann nicht? Welche Voraussetzungen hat sie?
4. Was-wäre-wenn: Größe vergrößern, umpolen, Vorzeichen der Ladung wechseln.
5. Typische Fehler und Verwechslungen.

Regeln:

- Keine Karten wie „Wie lautet die Formel für …?“ oder „Welche Einheit hat …?“.
  Die passende Formel darf im Feld `formel` auf der Antwortseite stehen.
- Bei Richtungsfragen beschreibt die Frage die Lage eindeutig: Ladungsvorzeichen,
  Bewegungsrichtung, Feldrichtung (z. B. „B zeigt in die Zeichenebene hinein“).
- Jede Richtung doppelt prüfen: mit der Drei-Finger-Regel und mit F = q · (v × B).
- Die Antwort nennt immer auch die Begründung, in höchstens drei Sätzen.
- Höchstzahl Karten: Kapitel 1: 25, 2: 25, 3: 25, 4: 20, 5: 10, 6: 20, 7: 5.
- Bleibt der Inhalt einer Karte gleich, behält sie ihre ID. Gelöschte IDs nie wieder verwenden.
- Fehlt in der PDF die Gültigkeitsbedingung einer Formel, darf sie aus Fachwissen ergänzt werden.
  `quelle` ist dann: `"Physik_Abitur_Zusammenfassung.pdf, S. x (Bedingung ergänzt)"`.

In Kapitel 1 gelöschte IDs (`ph1-feldkonzept-…`): k03, k05, k06, k08, k09, k10, k12, k16, k17, k18,
k19, k20, k22, k23, k24, k26, k28, k29, k30, k32, k33, k34, k37.

## Skizzen

- Einfache SVG-Skizzen, wo Kräfte oder Richtungen wichtig sind, unter `public/assets/physik/`,
  mit weißem Hintergrund und beschrifteten Pfeilen.
- Bei Karten erscheint das Bild erst bei der Antwort, bei Aufgaben sofort.
  Aufgabenbilder dürfen die Lösung deshalb nicht verraten.
- Jede Skizze als Bild ansehen und prüfen, ob Pfeile und Text übereinstimmen.

## Versuche

Die Versuche der PDF stehen als `versuche` im passenden Kapitel, mit dem Ablauf Schritt für Schritt.

## Aufgaben

Aufgaben dürfen mit eigenen Zahlen selbst entwickelt werden, aber nur zum Stoff der PDF.
`quelle` ist dann: `"Eigene Aufgabe zu Physik_Abitur_Zusammenfassung.pdf, S. x"`.
Neue Aufgaben kommen nicht in die Kapitel, sondern in das Thema `ph8-abituraufgaben`.

Aufbau einer Aufgabe im Abiturstil:

- Ein realistischer Anwendungskontext für die ganze Aufgabe. Keine echten Prüfungsaufgaben kopieren.
- 4 bis 5 Teilaufgaben mit Unterpunkten (1a, 1b, …), zusammen 40 Bewertungseinheiten (BE),
  die BE hinter jedem Unterpunkt. Jeder Unterpunkt steht in einer eigenen Zeile.
- Etwa 12 BE Anforderungsbereich I, 19 BE Bereich II, 9 BE Bereich III, vom Einfachen zum Schweren.
- Spätere Teile sind auch ohne die früheren lösbar, bei Bedarf mit Zwischenergebnis.
- Materialien M1, M2, … (Skizze, Diagramm, Messwerttabelle) in einer gemeinsamen SVG-Datei.
- Mindestens die Hälfte der BE für Erklären, Begründen, Kräfte und Richtungen, Auswerten, Beurteilen.
- Mindestens einmal begründen, warum eine Formel hier gilt oder nicht gilt.
- Operatoren: angeben, beschreiben, skizzieren, berechnen, herleiten, erklären, begründen,
  analysieren, beurteilen.

Lösung: Pro Unterpunkt mindestens ein eigener Schritt, im Titel Nummer und BE,
z. B. „2b) Bahnradius (4 BE)“. So schreiben, wie es in der Prüfung volle Punkte gäbe, und nennen,
wofür es die BE gibt. Alle Zahlen mit einem Skript nachrechnen und die Größenordnung prüfen.
