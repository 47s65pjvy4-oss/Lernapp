# Hinweise für das Fach Physik

Bei jedem Physik-Thema beachten. Jeder Baustein hat seine eigene PDF (nicht im Repository,
siehe `CLAUDE.md`):

| Baustein (Feld `bereich`) | IDs | PDF |
|---|---|---|
| Felder, Induktion und Wechselspannung | `ph…` | `Physik_Abitur_Zusammenfassung.pdf` |
| Schwingungen und Wellen | `sw…` | `Physik_Abitur_Schwingungen_und_Wellen.pdf` |
| Quantenphysik | `qk…` | `Physik_Abitur_Quantenphysik.pdf` |
| Kernphysik | `kp…` | `Physik_Abitur_Kernphysik.pdf` |

Die Abschnitte „Themen“, „Pflicht und Wahlpflicht“ und „Korrekturen und Lesehilfen“ gelten für
`Physik_Abitur_Zusammenfassung.pdf`, alle Seiten- und Kapitelangaben dort meinen diese PDF. Die
Angaben zu den anderen PDFs stehen am Ende unter „Baustein Schwingungen und Wellen“, „Baustein
Quantenphysik“ und „Baustein Kernphysik“. Die Regeln zu
Karten, Skizzen, Versuchen und Aufgaben gelten für alle Bausteine. Steht dort `ph8-abituraufgaben`
oder der Name der ersten PDF, gilt in einem anderen Baustein dessen Aufgabenthema und dessen PDF.

## Themen (`Physik_Abitur_Zusammenfassung.pdf`)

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

## Pflicht und Wahlpflicht (`Physik_Abitur_Zusammenfassung.pdf`)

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

## Korrekturen und Lesehilfen zu `Physik_Abitur_Zusammenfassung.pdf`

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
- Höchstzahl Karten (Baustein Felder, Induktion und Wechselspannung): Kapitel 1: 25, 2: 25, 3: 25, 4: 20, 5: 10, 6: 20, 7: 5.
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

## Baustein Schwingungen und Wellen

Grundlage ist `Physik_Abitur_Schwingungen_und_Wellen.pdf`. Alle Seitenangaben in diesem Abschnitt
meinen diese PDF, außer in der Spalte „Lehrplan“ (`Physik_SekII.pdf`, Leistungsfach).

### Themen und Höchstzahlen

| ID | Titel | PDF | LF | Lehrplan | Karten höchstens |
|---|---|---|---|---|---|
| `sw1-schwingungen` | Harmonische Schwingungen | S. 2–4 | Pflicht | S. 59 | 15 |
| `sw2-schwingungen-wellen` | Schwingungen und Wellen | S. 5–6 | Pflicht | S. 60 | 12 |
| `sw3-superposition` | Harmonische Wellen und ihre Superposition | S. 7–12 | Pflicht | S. 61 | 25 |
| `sw4-licht` | Licht als Wellenphänomen | S. 13–14 | Wahlpflicht | S. 67, 70 | 10 |
| `sw-abituraufgaben` | Aufgaben im Abiturstil: Schwingungen und Wellen | – | Pflicht | – | 0 |

Drei Inhalte gehören laut Lehrplan zu einem anderen Baustein:

- Lineare Polarisation als Merkmal der Transversalwelle (S. 13) ist Pflicht in „Schwingungen und
  Wellen“. Dazu gibt es zwei Karten in `sw2-schwingungen-wellen`.
- Luftsäulen, Druck und Schnelle (S. 6) gehören zum Wahlpflichtbaustein „Akustik“ (Lehrplan S. 66).
- Röntgenstrahlung (S. 14) bleibt in `sw4-licht`. Bragg-Reflexion gehört zum Wahlpflichtbaustein
  „Wechselwirkung von Quantenobjekten“ (Lehrplan S. 70), das Röntgenspektrum zum Pflichtbaustein
  „Quantenmechanische Atomvorstellung I“ (Lehrplan S. 63).

### Korrekturen und Lesehilfen zu `Physik_Abitur_Schwingungen_und_Wellen.pdf`

- S. 2: s = ŝ · sin(φ₀ + ωt), das Pluszeichen fehlt. ω = 2π/T = √(D/m) ist die Kreisfrequenz.
- S. 2: Konstant ist nur die Summe der Energien, nicht jede einzeln. Beim senkrechten Federpendel
  zählt s ab der Ruhelage. D = D₁ + D₂ gilt, solange beide Federn gespannt bleiben.
- S. 3: F = −D · s, das Minuszeichen fehlt. T = 2π · √(l/g) gilt nur für kleine Winkel.
- S. 4: I = Q̇, nicht Q/C. Es heißt überall L · Q̈ = −Q/C. T = 2π · √(LC), nicht 2π/√(LC).
  Die Formel gilt ohne Dämpfung. Bei anfangs geladenem Kondensator passt der Kosinus.
- S. 5: Quer- und Längswellen sind beide fortschreitende Wellen. Maxima bei Δφ = k · 2π.
  Völlige Auslöschung nur bei gleichen Amplituden.
- S. 6: Am offenen Rohrende sind Druckknoten und Schnellebauch, am geschlossenen Druckbauch und
  Schnelleknoten. Knoten und benachbarter Bauch derselben Größe liegen λ/4 auseinander.
- S. 6: f = k · c/(2l) gilt für zwei gleichartige Enden. Bei Resonanz wächst die Amplitude nur, bis
  die Verluste so groß sind wie die Energiezufuhr.
- S. 7: Phasengleich sind die Teilchen zwischen zwei benachbarten Knoten, Nachbarabschnitte
  schwingen gegenphasig.
- S. 8: Kohärent heißt feste Phasendifferenz. l ist der halbe Senderabstand. λ = 2 · Δs gilt am
  ersten Minimum gleichphasiger Sender.
- S. 9–10: Voraussetzung ist a ≫ g. sin α ≈ tan α ist eine Näherung und beim Gitter oft unzulässig.
  d = λ · a/g ist der Abstand benachbarter Maxima, nicht beliebiger.
- S. 11: Ein Spalt kann schmaler sein als die Wellenlänge, dann gibt es kein Minimum. Die
  Brechzahl hängt von beiden Stoffen und von der Wellenlänge ab.
- S. 12: D1 hell und D2 dunkel gilt bei gleich langen Wegen. Der rote Strahl wird auf dem Weg zu D2
  im Glas reflektiert und erhält dabei keinen Phasensprung.
- S. 13: I = I₀ · cos² α, nicht cos α. I₀ ist die Intensität des schon polarisierten Lichts.
  s = 2d gilt bei senkrechtem Einfall. Beim Brewster-Winkel stehen die Strahlen senkrecht aufeinander.
- S. 14: Röntgenstrahlung durchdringt Stoffe umso besser, je kleiner die Elektronendichte ist (nicht
  „ionisiert“). In jeder Ordnung ist die K-beta-Linie (kleinerer Winkel) schwächer als K-alpha.
  Die Achse 2φ ist der Zählrohrwinkel, in die Bragg-Gleichung gehört φ.

### Lücken

Diese Pflichtinhalte des Lehrplans stehen nicht in der PDF. Sie sind nicht aus eigenem Wissen ergänzt:

- Lehrplan S. 60: gedämpfte Schwingung mathematisch, erzwungene Schwingung und Resonanzkurve,
  gekoppelte Schwingungen, Wellengleichung s(x, t), Unterschied zwischen linear polarisiertem und
  unpolarisiertem Licht.
- Lehrplan S. 61: Spektrum von weißem Licht am Doppelspalt, Wellenlängenbereiche
  elektromagnetischer Wellen, Wellenlängenbestimmung mit einer durch Reflexion erzeugten stehenden
  Welle als Messverfahren.

## Baustein Quantenphysik

Grundlage ist `Physik_Abitur_Quantenphysik.pdf`. Alle Seitenangaben in diesem Abschnitt meinen diese
PDF, außer in der Spalte „Lehrplan“ (`Physik_SekII.pdf`, Leistungsfach). Die Kernphysik kommt später
als eigener Baustein mit eigenem `bereich` und eigenem Kürzel, sie gehört nicht hierher.

### Themen und Höchstzahlen

| ID | Titel | PDF | LF | Lehrplan | Karten höchstens |
|---|---|---|---|---|---|
| `qk1-quantenobjekte` | Quantenobjekte | S. 2–5 (ohne Röntgen) | Pflicht | S. 62 | 18 |
| `qk2-atomvorstellung` | Quantenmechanische Atomvorstellung | S. 6–9, Röntgenstrahlung S. 2 | Pflicht | S. 63 | 18 |
| `qk3-wechselwirkungen` | Wechselwirkungen von Quantenobjekten | S. 10 | Wahlpflicht | S. 70 | 6 |
| `qk4-atomvorstellung-2` | Quantenmechanische Atomvorstellung 2 | S. 11, Leuchterscheinungen S. 6 | Wahlpflicht | S. 70 | 8 |
| `qk-abituraufgaben` | Aufgaben im Abiturstil: Quantenphysik | – | Pflicht | – | 0 |

- Das ganze Röntgenspektrum ist Pflicht (Lehrplan S. 63) und steht deshalb in `qk2-atomvorstellung`.
  Lumineszenz ist Wahlpflicht (Lehrplan S. 70) und steht in `qk4-atomvorstellung-2`.
- Den Hallwachs-Effekt nennt der Lehrplan nur bei Wahlpflicht (S. 69, 70). Der Fotoeffekt bleibt in
  `qk1-quantenobjekte`, weil W = h · f und die Bestimmung von h Pflicht sind.
- Fragen aus `sw4-licht` (Röntgen: k06, k07, k10) und `sw3-superposition` (Mach-Zehnder: k24) nicht
  wiederholen.
- Zwei Inhalte fehlen in der PDF, folgen aber direkt aus ihr: die Franck-Hertz-Kurve (S. 11) und die
  Bestimmung von h aus Messwerten zu W_max = h · f − W_A (S. 2). `quelle` endet dort mit
  „(Folgerung ergänzt)“.
- Weitere Zusätze in `quelle`: „(klassische Erwartung ergänzt)“ bei `qk1-…-k02` und `qk3-…-k02`,
  „(Deutung ergänzt)“ beim Knallertest, weil die PDF dort nur einen Satz ohne Aufbau hat.

### Korrekturen und Lesehilfen zu `Physik_Abitur_Quantenphysik.pdf`

- S. 2: Ein Photon ist unteilbar, aber nicht unveränderlich: Es kann absorbiert werden, und beim
  Compton-Effekt hat das gestreute Photon weniger Energie.
- S. 2: W_max = h · f − W_A gilt nur für h · f ≥ W_A und ein Photon pro Elektron. Die Intensität
  bestimmt die Zahl der Photonen, nicht ihre Einzelenergie. Hallwachs hat den Effekt entdeckt, nicht
  erklärt. Nur die negativ geladene Zinkplatte entlädt sich.
- S. 2: Nur im Grenzfall λ_min geht die ganze Elektronenenergie e · U in ein Röntgenquant über. Meist
  entstehen Photonen kleinerer Energie und vor allem Wärme. Es heißt f_max = c/λ_min. W_A ist dort
  vernachlässigbar. W_max meint beim Fotoeffekt das Elektron, bei Röntgen das Photon.
- S. 3: |ψ|² ist eine Wahrscheinlichkeitsdichte und gehört zum Quadrat der Zeigerlänge. Determiniert
  ist die Verteilung, nicht der einzelne Treffer. Am Rand steht „nicht klar ist“, gemeint ist: Der Weg
  ist nicht festgelegt. p = m · v gilt nur nichtrelativistisch. „Kleinste Portion“ gilt nur bei
  fester Frequenz.
- S. 4: Δx · Δp ≈ h und Δt · ΔW ≈ h sind Größenordnungen für die Untergrenze, keine Gleichungen. Die
  Unbestimmtheit ist weder Unkenntnis noch Messfehler. Zähler: (6,63 · 10⁻³⁴ kg · m²/s)².
- S. 4: Einige MeV im Kern gelten für Protonen und Neutronen (etwa 2 MeV bei L = 10⁻¹⁴ m). Für
  Elektronen wären es relativistisch etwa 60 MeV, deshalb sind sie dort nicht gebunden.
- S. 5: Strahlteiler 2 wird eingesetzt, nachdem das Photon ST1 (nicht ST2) passiert hat. Entscheidend
  ist der Wegunterschied samt Phasensprüngen. 50 % gilt für 50:50-Strahlteiler. Der Versuch zeigt
  keine Wirkung in die Vergangenheit.
- S. 6: Höchstens zwei Elektronen gilt pro Orbital und pro Niveau im linearen Topf, eine Schale fasst
  2n². „0,01 eV“ beim metastabilen Niveau passt nicht zu stundenlangem Leuchten (kT ≈ 0,025 eV bei
  Raumtemperatur), die Zahl nicht verwenden.
- S. 6: Kaltes Gas absorbiert nur aus dem Grundzustand. Absorptionslinien sind dunkler als die
  Umgebung, nicht völlig schwarz.
- S. 7: Die Formel gilt für unendlich hohe Wände, W_pot = 0 innen und nichtrelativistische Elektronen.
  Das Niveauschema ist nicht maßstäblich: Die Abstände sind 3 W₁ und 5 W₁.
- S. 8: Die Ionisierungsenergie ist +13,6 eV. Negativ ist die potenzielle Energie des Elektrons, nicht
  das Potenzial des Kerns. Mit n² wächst ungefähr der typische Abstand vom Kern.
- S. 8: Die Wahrscheinlichkeit für den Abstand r gehört zu 4πr² · |ψ|². Kugelform und n − 1
  Knotenkugeln gelten nur für s-Orbitale. In der Serienformel ist m < n. Nur vier Balmer-Linien sind
  gut sichtbar, die Seriengrenze (365 nm) liegt im UV.
- S. 9: Im Nenner steht h, nicht h². Die Formel ist eine Näherung, am besten passt sie für K-alpha.
- S. 10: m = h · f/c² ist keine Ruhemasse, die ist null. Die Compton-Formel gilt für quasifreie, anfangs
  ruhende Elektronen, m₀ ist die Elektronenmasse. Δλ hängt nicht von λ ab.
- S. 11: Es heißt Quantensprung, nicht Quantenzustand W₁ ↑ W₂. Diskrete Energien haben gebundene
  Elektronen im Atom. Nach dem unelastischen Stoß bleibt der Rest W − 4,9 eV. Elastische Stöße ändern
  die Richtung, kosten aber kaum Energie. Ionisieren kann jedes Photon ab der Ionisierungsenergie.

### Lücken

Diese Pflichtinhalte des Lehrplans stehen nicht in der PDF. Sie sind nicht aus eigenem Wissen ergänzt:

- Lehrplan S. 62: Doppelspalt mit einzelnen Elektronen und Photonen, Koinzidenzmethode, Messverfahren
  für h, quantenphysikalisches Weltbild (Realität, Kausalität; Lokalität und Determinismus nur als
  Stichwort).
- Lehrplan S. 63: Beispiele Fraunhofer-Linien und Natrium, Energieformel für wasserstoffähnliche Atome
  mit Z², Grenzen des Topfmodells.
- Außerdem ohne Erklärung in der PDF: warum in der Formel auf S. 9 (Z − 1) steht (Abschirmung, nur in der
  Lösung von `qk-abituraufgaben-a04` erwähnt), Aufbau von Knallertest und Elektronenbeugung (S. 3).

## Baustein Kernphysik

Grundlage ist `Physik_Abitur_Kernphysik.pdf`. Alle Seitenangaben in diesem Abschnitt meinen diese PDF,
außer in der Spalte „Lehrplan“ (`Physik_SekII.pdf`, Leistungsfach). Im Feld `bereich` steht genau
„Kernphysik“.

### Themen und Höchstzahlen

| ID | Titel | PDF | LF | Lehrplan | Karten höchstens |
|---|---|---|---|---|---|
| `kp1-atomkern` | Atomkern und Kernreaktionen | S. 2 | Pflicht | S. 64 | 8 |
| `kp2-strahlung` | Radioaktive Strahlung | S. 3–5 | Pflicht | S. 64 | 18 |
| `kp3-zerfallsgesetz` | Zerfallsgesetz | S. 6 | Pflicht | S. 64 | 7 |
| `kp4-kernenergie` | Kernenergie | S. 7 | Pflicht | S. 64 | 8 |
| `kp5-biologische-wirkung` | Biologische Wirkung | S. 8 | Wahlpflicht | S. 71 | 8 |
| `kp-abituraufgaben` | Aufgaben im Abiturstil: Kernphysik | – | Pflicht | – | 0 |

- Nicht wiederholen: `qk1-quantenobjekte-k15` (keine Elektronen im Kern), `qk2-atomvorstellung-k04` bis
  `k07` (Potenzialtopf), `qk3-wechselwirkungen-k06` (Fotoeffekt und Compton-Effekt), `sw4-licht-k07`
  (Durchdringung), `ph2-energie-e-feld-k24` (nach zwei Halbwertszeiten ist nicht alles weg),
  `ph1-feldkonzept-k31`, `ph3-wechselwirkungen-k20` bis `k23` und `ph7-anwendungen-k01` bis `k04`
  (Ablenkung, Bahnradius, Wien-Filter).
- Der Lehrplan hält den Begriff „Bindungsenergie“ für problematisch: Die Energie steckt nicht in der
  Bindung, sie ist zum Zerlegen nötig. Beim ersten Auftreten „Bindungsenergie (Trennenergie)“ schreiben.
- Zeichen: Massenzahl A, Kernladungszahl Z, Neutronenzahl N; Aktivität immer A(t) oder „Aktivität“,
  damit sie nicht mit der Massenzahl verwechselt wird; Energie W.

### Ergänzungen aus Fachwissen

Für diesen Baustein ausdrücklich erlaubt, weil die PDF sehr knapp ist. `quelle` ist dann
`"Physik_Abitur_Kernphysik.pdf, S. x (Fachwissen ergänzt)"` mit der Seite, zu der es passt.
Bei reinen Voraussetzungen bleibt es bei „(Bedingung ergänzt)“, bei direkten Folgerungen bei
„(Folgerung ergänzt)“.

- `kp1`: Tröpfchenmodell und Potenzialtopf als Kernmodelle, Stabilität und Neutronenüberschuss, Kernmasse
  statt Atommasse.
- `kp2`: Reaktionsgleichungen, Ionisation und Abschirmung im Vergleich, Ablenkung in Feldern,
  Geiger-Müller-Zählrohr.
- `kp3`: mittlere Lebensdauer, Nulleffekt, Unterschied zwischen Zählrate und Aktivität.
- `kp4`: Bindungsenergie pro Nukleon mit Kurve, Moderator und Steuerstäbe, Bedingungen der Fusion.
- `kp5`: Wichtungsfaktor für Alphastrahlung, Abstandsgesetz, Strahlenschutz, Bestrahlung und Kontamination.

### Korrekturen und Lesehilfen zu `Physik_Abitur_Kernphysik.pdf`

- S. 2: Im Kern sitzt die positive Ladung, das Atom ist neutral. Kerndurchmesser wohl „1/100.000“ des
  Atomdurchmessers, mit der Formel der PDF eher 1/20.000 bis 1/40.000: „einige Zehntausend Mal kleiner“.
- S. 2: Die Reichweite der Kernkraft „definiert“ den Radius nicht. Weil sie nur auf Nachbarn wirkt, ist die
  Dichte aller Kerne etwa gleich, daraus folgt R = r₀ · A^(1/3).
- S. 2: Der Massendefekt „steckt“ nicht im Kern. Die Energie |Δm| · c² wurde beim Zusammenbau frei. Ein
  einzelnes Proton hat keinen Massendefekt.
- S. 2: Auch die Nukleonenzahl bleibt erhalten. Auch langsame Neutronen lösen Kernreaktionen aus.
  Nachgewiesen werden Neutronen über die geladenen Teilchen, die bei der Reaktion entstehen.
- S. 3: Der Kern verliert zwei Protonen und zwei Neutronen. Mit 24 MeV käme das Alphateilchen über den Wall,
  es hat aber nur 5,4 MeV. Der Wall liegt für diese Energie zwischen B und A. Außerhalb ist |ψ|² sehr klein,
  aber nicht null.
- S. 4: Das Positron hat dieselbe Masse und denselben Betrag der Ladung wie das Elektron, aber das
  andere Vorzeichen. Im Gewebe reicht übliche Betastrahlung einige Millimeter bis etwa 1 cm weit.
- S. 4: Relativistisch rechnen muss man ab etwa 0,1 c, beim Elektron ab rund 3 keV. Ein freies Proton
  zerfällt nicht, Beta-plus-Zerfall gibt es nur im Kern und bei genug Energie. Die Schritte „links, hoch“ und
  „rechts, runter“ gelten für die Nuklidkarte mit N nach rechts und Z nach oben.
- S. 4: Das Betaspektrum ist nur schematisch gezeichnet. Bei Beta-minus-Strahlern beginnt die Kurve nahe W = 0
  oft schon hoch, zum Beispiel bei Iod-131 (`kp-abituraufgaben-a04`).
- S. 5: k(d) = k₀ · e^(−μ · d), nicht −μ · d₁/₂. Es gilt μ · d₁/₂ = ln 2, nicht μ · d = d₁/₂.
- S. 5: Das Absorptionsgesetz gilt für ein schmales Bündel mit einheitlicher Energie. Paarbildung braucht
  mindestens 1,02 MeV und einen Kern in der Nähe.
- S. 6: Aktivität = Zahl der Zerfälle durch Zeitspanne, A = −ΔN/Δt. Einheit getrennt angeben: [A] = 1 Bq.
  N(t) und T₁/₂ gelten im Mittel für viele Kerne.
- S. 7: Die Bruchstücke sind meist verschieden schwer (etwa 2 : 3). Fusion setzt nur bis etwa Eisen/Nickel
  Energie frei.
- S. 8: Indizes: H_T = w_R · D_T und E = Σ w_T · H_T. Gray und Sievert sind beide J/kg, messen aber
  Verschiedenes. Bei stochastischen Schäden hängt die Wahrscheinlichkeit von der Dosis ab, nicht die Schwere,
  und man nimmt keine Schwelle an.
- S. 8: „5 % und 1 % je Sievert“ sind ältere Werte (neuer etwa 5,5 % und 0,2 %). Nicht in Karten abfragen.

### Lücken

Diese Inhalte stehen nicht in der PDF und sind auch nicht ergänzt:

- Lehrplan S. 64: Bethe-Weizsäcker-Formel, Aufbau von Kraftwerken und Fusionsanlagen, Fusionsreaktionen der
  Sonne im Einzelnen.
- Lehrplan S. 71: gesetzliche Grenzwerte, Transferfaktoren, Dosis-Effekt-Kurven und linearquadratisches
  Modell, Energieabgabe von Protonen und Ionen im Gewebe.
- Altersbestimmung mit Radionukliden, Zerfallsreihen, weitere Nachweisgeräte (Nebelkammer, Szintillator).
