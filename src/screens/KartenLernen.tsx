import { useCallback, useEffect, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { PenLine, Trash2 } from 'lucide-react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Formel, Text } from '../components/Mathe'
import { ModellBild } from '../components/ModellBild'
import { WebLinks } from '../components/Versuch'
import { MarkeKnopf, NotizFeld } from '../components/Notiz'
import { Bild, knopfPrimaer, knopfSekundaer, NichtGefunden, Punkt, Quelle, StufenKnoepfe } from '../components/ui'
import { Zeichnen } from '../components/Zeichnen'
import { ZurueckLink } from '../components/ZurueckLink'
import { aktuelleAuswahl } from '../lib/auswahl'
import { bausteinUrl } from '../lib/bausteine'
import { findeFach, findeModell, kartenItems } from '../lib/content'
import { datumVon, proTag, logStore } from '../lib/log'
import { loescheKarte, stelleKarteWiederHer } from '../lib/eigene'
import { zieleStore } from '../lib/einstellungen'
import { hatMarke, notizenStore } from '../lib/notizen'
import { istRueckwaerts, richtungStore } from '../lib/richtung'
import { istFaellig, jetzt } from '../lib/wiederholung'
import { aktuellerStand, bewerten, stufeVon } from '../lib/progress'
import { lernReihenfolge } from '../lib/queue'
import { useStoppuhr } from '../lib/stoppuhr'
import { STUFEN } from '../lib/stufen'
import { useZurueck } from '../lib/verlauf'
import { itemId, type Fach, type LernItem } from '../types'

/** Karten pro Runde. Kurze Runden halten die Konzentration hoch. */
const RUNDE = 20

/** So lange lässt sich das Löschen einer Karte rückgängig machen. */
const RUECKGAENGIG_MS = 6000

type Modus = 'alle' | 'schwach' | 'faellig' | 'marken'

function baueStapel(fach: Fach, themaId: string | null, bereich: string | null, modus: Modus): LernItem[] {
  const stand = aktuellerStand()
  // Ohne bestimmtes Thema: die angehakten Themen, bei "bereich" nur die dieses Bausteins.
  const themen = themaId
    ? fach.themen.filter((t) => t.id === themaId)
    : aktuelleAuswahl(fach).filter((t) => bereich === null || t.bereich === bereich)
  let items = kartenItems(themen)
  if (modus === 'schwach') items = items.filter((i) => [1, 2].includes(stufeVon(stand, itemId(i))))
  if (modus === 'faellig') items = items.filter((i) => istFaellig(stand[itemId(i)]))
  if (modus === 'marken') items = kartenItems(fach.themen).filter((i) => hatMarke(notizenStore.get(), itemId(i)))
  return lernReihenfolge(items, stand).slice(0, RUNDE)
}

/** Safari blendet die Rückseite einer gedrehten Karte nicht zuverlässig aus, wenn
 *  Kindelemente eine eigene Ebene haben. Darum wird die verdeckte Seite zur
 *  Halbzeit der Drehung zusätzlich unsichtbar geschaltet. */
const halbzeit = (sichtbar: boolean) => ({
  visibility: sichtbar ? ('visible' as const) : ('hidden' as const),
  transition: 'visibility 0s linear 0.275s',
})

export default function KartenLernen() {
  const fach = findeFach(useParams().fach)
  if (!fach) return <NichtGefunden />
  return <Lernrunde fach={fach} />
}

function Lernrunde({ fach }: { fach: Fach }) {
  const [sp] = useSearchParams()
  const geheZurueck = useZurueck()
  const themaId = sp.get('thema')
  const bereich = sp.get('bereich')
  const nur = sp.get('nur')
  const modus: Modus = nur === 'schwach' || nur === 'faellig' || nur === 'marken' ? nur : 'alle'
  const zurueck = themaId ? `/${fach.id}/${themaId}` : bereich !== null ? bausteinUrl(fach.id, bereich) : `/${fach.id}`

  // Reihenfolge wird nur zu Beginn einer Runde festgelegt, nicht nach jeder Bewertung.
  const [stapel, setStapel] = useState(() => baueStapel(fach, themaId, bereich, modus))
  const [pos, setPos] = useState(0)
  // Richtung bei Vokabelkarten gilt für die ganze Runde.
  const [richtung] = useState(() => richtungStore(fach.id).get())
  const [offen, setOffen] = useState(false)
  // Antwort schon gesehen? Dann ist bewerten auch möglich, wenn die Karte wieder umgedreht wurde.
  const [gesehen, setGesehen] = useState(false)
  // Bewertung je Karte, damit eine gelöschte Karte am Rundenende nicht mitzählt.
  const [bewertet, setBewertet] = useState<Record<string, 1 | 2 | 3>>({})
  // Zuletzt gelöschte Karte und ihre Stelle, solange die Meldung zu sehen ist.
  const [geloescht, setGeloescht] = useState<{ item: LernItem; pos: number } | null>(null)
  // Ein durch Löschen geleerter Stapel ist ein Rundenende, kein leeres Thema.
  const [hatGeloescht, setHatGeloescht] = useState(false)

  // Liegt die Zeichenfläche gerade über der Karte?
  const [zeichnet, setZeichnet] = useState(false)

  const item = stapel[pos]
  const karte = item?.art === 'karte' ? item.karte : undefined
  const fertig = pos >= stapel.length

  // Nur solange wirklich eine Karte zu sehen ist, nicht am Rundenende.
  useStoppuhr(fach.id, !!karte)

  const waehle = useCallback(
    (s: 1 | 2 | 3) => {
      if (!karte) return
      bewerten(fach.id, karte.id, s)
      setBewertet((b) => ({ ...b, [karte.id]: s }))
      setOffen(false)
      setGesehen(false)
      setPos((p) => p + 1)
    },
    [fach.id, karte],
  )

  /** Zur vorherigen oder nächsten Karte, ohne zu bewerten. */
  const gehe = useCallback((schritt: -1 | 1) => {
    setPos((p) => Math.max(0, p + schritt))
    setOffen(false)
    setGesehen(false)
  }, [])

  /** Löscht die aktuelle Karte. `pos` bleibt gleich und zeigt dann auf die nächste Karte. */
  const loesche = () => {
    if (!item || !karte) return
    loescheKarte(karte.id)
    setStapel((st) => st.filter((i) => i !== item))
    setGeloescht({ item, pos })
    setHatGeloescht(true)
    setOffen(false)
    setGesehen(false)
    // Der Knopf sitzt unten auf der Karte, die nächste Frage steht oben.
    window.scrollTo(0, 0)
  }

  /** Setzt die gelöschte Karte wieder an ihre Stelle und zeigt sie an. */
  const macheRueckgaengig = () => {
    if (!geloescht) return
    stelleKarteWiederHer(itemId(geloescht.item))
    setStapel((st) => [...st.slice(0, geloescht.pos), geloescht.item, ...st.slice(geloescht.pos)])
    setPos(geloescht.pos)
    setGeloescht(null)
    setOffen(false)
    setGesehen(false)
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    if (!geloescht) return
    const uhr = setTimeout(() => setGeloescht(null), RUECKGAENGIG_MS)
    return () => clearTimeout(uhr)
  }, [geloescht])

  const neueRunde = () => {
    setStapel(baueStapel(fach, themaId, bereich, modus))
    setPos(0)
    setOffen(false)
    setGesehen(false)
    setBewertet({})
    setGeloescht(null)
    setHatGeloescht(false)
  }

  useEffect(() => {
    function taste(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      // Ein bildschirmfüllendes Bild oder die Zeichenfläche liegt darüber und hat eigene Tasten.
      if (document.querySelector('dialog[open]')) return
      // Beim Tippen einer Notiz sollen Ziffern und Leertaste nichts bewerten.
      if ((e.target as HTMLElement | null)?.closest('textarea, input')) return
      if (e.key === 'Escape') return geheZurueck(zurueck)
      if (fertig) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        gehe(e.key === 'ArrowLeft' ? -1 : 1)
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setOffen((o) => !o)
        setGesehen(true)
      } else if (gesehen && ['1', '2', '3'].includes(e.key)) {
        e.preventDefault()
        waehle(Number(e.key) as 1 | 2 | 3)
      }
    }
    window.addEventListener('keydown', taste)
    return () => window.removeEventListener('keydown', taste)
  }, [gesehen, fertig, waehle, gehe, geheZurueck, zurueck])

  // ---- Leerer Stapel / Rundenende -----------------------------------------

  if (stapel.length === 0 && !hatGeloescht) {
    return (
      <Rahmen zurueck={zurueck}>
        <div className="lese my-auto flex flex-col items-center py-10 text-center">
          <p className="text-lg font-medium">{LEER[modus][0]}</p>
          <p className="mt-1 text-muted">{LEER[modus][1]}</p>
          <ZurueckLink to={zurueck} className={`${knopfSekundaer} mt-8`}>
            Zurück
          </ZurueckLink>
        </div>
      </Rahmen>
    )
  }

  const meldung = geloescht && <GeloeschtMeldung onRueckgaengig={macheRueckgaengig} />

  if (fertig || !item || !karte) {
    const stufen = stapel.map((i) => bewertet[itemId(i)]).filter((s) => s !== undefined)
    return (
      <Rahmen zurueck={zurueck}>
        <div className="lese my-auto flex flex-col items-center py-10 text-center">
          <p className="text-2xl font-semibold tracking-tight">{stapel.length === 0 ? 'Keine Karten mehr in dieser Runde' : 'Runde geschafft'}</p>
          <p className="mt-1 text-muted">{stufen.length} {stufen.length === 1 ? 'Karte' : 'Karten'} bewertet</p>
          <TagesStand />
          <div className="mt-8 flex gap-6">
            {([1, 2, 3] as const).map((s) => (
              <div key={s} className="flex flex-col items-center gap-1">
                <span className={`text-3xl font-semibold tabular-nums ${STUFEN[s].text}`}>{stufen.filter((x) => x === s).length}</span>
                <span className="text-xs text-muted">{STUFEN[s].kurz}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 flex gap-2">
            <button type="button" onClick={neueRunde} className={knopfPrimaer}>
              Neue Runde
            </button>
            <ZurueckLink to={zurueck} className={knopfSekundaer}>
              Fertig
            </ZurueckLink>
          </div>
        </div>
        {meldung && <div className="sticky bottom-0 pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">{meldung}</div>}
      </Rahmen>
    )
  }

  // ---- Karte ----------------------------------------------------------------

  const stufe = stufeVon(aktuellerStand(), karte.id)
  const zumZeichnen = karte.frage.startsWith('Zeichne das Modell') ? findeModell(karte.modell) : undefined
  const seite = karte.umgekehrt && istRueckwaerts(richtung, karte.id, pos) ? karte.umgekehrt : karte

  return (
    <Rahmen zurueck={zurueck} fortschritt={{ pos, gesamt: stapel.length }}>
      <MotionConfig reducedMotion="user">
        <div className="flex flex-1 flex-col pb-2" style={{ perspective: '1600px' }}>
          {/* key: neue Karte = neues Element, damit sie nie sichtbar zurückdreht und die nächste Antwort verrät.
              Mit Karten-ID, weil `pos` nach dem Löschen gleich bleibt. */}
          <motion.div
            key={`${pos}-${karte.id}`}
            initial={false}
            animate={{ rotateY: offen ? 180 : 0 }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            className="grid"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Vorderseite */}
            <div
              aria-hidden={offen}
              onClick={() => {
                if (!offen) {
                  setOffen(true)
                  setGesehen(true)
                }
              }}
              className={`flip-face flex min-h-[22rem] flex-col rounded-3xl border border-line bg-surface p-6 shadow-lg shadow-black/10 sm:p-8 ${
                offen ? 'pointer-events-none' : 'cursor-pointer'
              }`}
              style={{ gridArea: '1 / 1', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', ...halbzeit(!offen) }}
            >
              <div className="flex items-center gap-2 text-xs text-muted">
                {!themaId && <span>{item.thema.titel}</span>}
                {stufe !== 0 && (
                  <span className="ml-auto inline-flex items-center gap-1.5">
                    <Punkt stufe={stufe} /> zuletzt: {STUFEN[stufe].kurz}
                  </span>
                )}
              </div>
              <h1 className="mt-6 text-xl leading-snug font-medium whitespace-pre-line text-balance sm:text-2xl">
                <Text>{seite.frage}</Text>
              </h1>
              {zumZeichnen && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setZeichnet(true)
                  }}
                  onKeyDown={behalteTaste}
                  className={`${knopfSekundaer} mt-6 gap-2 self-start`}
                >
                  <PenLine className="size-4" aria-hidden="true" />
                  Zeichnen
                </button>
              )}
            </div>

            {/* Rückseite */}
            <div
              aria-hidden={!offen}
              onClick={(e) => {
                // Knöpfe, Notizfeld und Links behalten ihre eigene Funktion.
                if (!(e.target as HTMLElement).closest('button, a, textarea, label, input, dialog')) setOffen(false)
              }}
              className={`flip-face flex min-h-[22rem] flex-col rounded-3xl border border-line bg-surface p-6 shadow-lg shadow-black/10 sm:p-8 ${
                offen ? 'cursor-pointer' : 'pointer-events-none'
              }`}
              style={{
                gridArea: '1 / 1',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                ...halbzeit(offen),
              }}
            >
              <p className="text-xs leading-snug whitespace-pre-line text-muted">
                <Text>{seite.frage}</Text>
              </p>
              <div className="mt-4 border-t border-line pt-5 leading-relaxed whitespace-pre-line">
                <Text>{seite.antwort}</Text>
                {karte.formel && <Formel tex={karte.formel} className="mt-3" />}
                <Bild pfad={karte.bild} />
                <ModellBild id={karte.modell} />
                <WebLinks links={karte.links} />
                <Quelle>{karte.quelle}</Quelle>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <MarkeKnopf id={karte.id} className="-ml-2" />
                <span className="text-xs text-muted">Merken</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    loesche()
                  }}
                  onKeyDown={behalteTaste}
                  className="-mr-3 ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-xs text-muted transition hover:bg-s0/40 hover:text-ink"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Löschen
                </button>
              </div>
              <NotizFeld id={karte.id} />
            </div>
          </motion.div>
        </div>
      </MotionConfig>

      {/* Außerhalb der Karte, damit sie sich beim Zeichnen nicht umdreht. */}
      {zeichnet && zumZeichnen && (
        <Zeichnen
          modell={zumZeichnen}
          fertigText="Weiter zur Bewertung"
          onZu={(verglichen) => {
            setZeichnet(false)
            if (!verglichen) return
            setOffen(true)
            setGesehen(true)
          }}
        />
      )}

      <div className="sticky bottom-0 bg-linear-to-t from-bg/90 to-transparent pt-4 pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">
        {meldung && <div className="mb-2">{meldung}</div>}
        <div className="mb-3 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={() => gehe(-1)}
            disabled={pos === 0}
            aria-label="Vorherige Karte"
            className="rounded-lg px-3 py-2 text-muted transition hover:text-ink disabled:pointer-events-none disabled:opacity-30"
          >
            ← Zurück
          </button>
          <button
            type="button"
            onClick={() => gehe(1)}
            aria-label="Nächste Karte"
            className="rounded-lg px-3 py-2 text-muted transition hover:text-ink"
          >
            {pos + 1 >= stapel.length ? 'Runde beenden →' : 'Weiter →'}
          </button>
        </div>
        {gesehen ? (
          <StufenKnoepfe onWahl={waehle} />
        ) : (
          <button
            type="button"
            onClick={() => {
              setOffen(true)
              setGesehen(true)
            }}
            className={`${knopfPrimaer} h-14 w-full`}
          >
            Antwort zeigen
            <span className="ml-2 hidden font-normal opacity-60 sm:inline">Leertaste</span>
          </button>
        )}
      </div>
    </Rahmen>
  )
}

/** Leertaste und Enter lösen den fokussierten Knopf aus, statt die Karte umzudrehen. */
function behalteTaste(e: ReactKeyboardEvent) {
  if (e.key === ' ' || e.key === 'Enter') e.stopPropagation()
}

/** Steht im Seitenfluss über den Knöpfen, damit sie nichts verdeckt. */
function GeloeschtMeldung({ onRueckgaengig }: { onRueckgaengig: () => void }) {
  return (
    <div
      role="status"
      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface py-1 pr-1 pl-4 text-sm shadow-lg shadow-black/10"
    >
      Karte gelöscht
      <button
        type="button"
        onClick={onRueckgaengig}
        onKeyDown={behalteTaste}
        className="min-h-11 rounded-lg px-3 font-medium text-accent transition hover:bg-s0/40"
      >
        Rückgängig
      </button>
    </div>
  )
}

const LEER: Record<Modus, [string, string]> = {
  alle: ['Hier gibt es noch keine Karten.', ''],
  schwach: ['Keine schwachen Karten mehr.', 'Alles auf „sicher“ oder noch neu.'],
  faellig: ['Nichts fällig.', 'Alle Wiederholungen für heute sind erledigt.'],
  marken: ['Noch nichts gemerkt.', 'Setze bei einer Karte das Lesezeichen, dann taucht sie hier auf.'],
}

/** Auf dem Rundenende: wie weit das Tagesziel ist. */
function TagesStand() {
  const heute = proTag(logStore.get())[datumVon(jetzt())]?.n ?? 0
  const ziel = zieleStore.get().tagesziel
  return (
    <p className="mt-1 text-sm text-muted">
      Heute insgesamt {heute} von {ziel}
      {heute >= ziel ? ' – Tagesziel geschafft!' : ''}
    </p>
  )
}

function Rahmen({
  zurueck,
  fortschritt,
  children,
}: {
  zurueck: string
  fortschritt?: { pos: number; gesamt: number }
  children: ReactNode
}) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-5 pt-[env(safe-area-inset-top)]">
      <div className="flex items-center gap-4 py-4">
        <ZurueckLink to={zurueck} aria-label="Lernrunde beenden" className="-ml-2 p-2 text-muted hover:text-ink">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="m4 4 10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </ZurueckLink>
        {fortschritt && (
          <>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-s0">
              <div
                className="h-full bg-ink transition-[width] duration-300"
                style={{ width: `${(fortschritt.pos / fortschritt.gesamt) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted tabular-nums">
              {fortschritt.pos + 1} / {fortschritt.gesamt}
            </span>
          </>
        )}
      </div>
      {children}
    </div>
  )
}
