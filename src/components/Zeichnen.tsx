import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as Zeiger } from 'react'
import { Eraser, Pointer, Redo2, Trash2, Type, Undo2, X } from 'lucide-react'
import { flushSync } from 'react-dom'
import { leereFlaeche, male, textBreite, trifft, zeichnungen, type Beschriftung, type Element, type Strich, type Zeichnung } from '../lib/zeichnung'
import type { Modell } from '../types'
import { Text } from './Mathe'
import { BildMitVorrang } from './ModellBild'
import { knopfPrimaer, knopfSekundaer } from './ui'
import { ZeichnungBild } from './ZeichnungBild'

const FARBEN = [
  ['Schwarz', '#16181d'],
  ['Rot', '#d92d2d'],
  ['Blau', '#1a66e0'],
  ['Grün', '#1f8a4c'],
] as const
/** Strichdicken, Schriftgröße und Radius des Radierers in CSS-Pixeln. */
const STAERKEN = [
  ['Dünn', 2.5],
  ['Dick', 6],
] as const
const SCHRIFTGROESSE = 18
const RADIERER = 10

type Werkzeug = 'stift' | 'radierer' | 'text'
interface Blatt {
  elemente: readonly Element[]
  /** Höhe : Breite. Steht erst fest, wenn etwas auf dem Blatt ist. */
  format: number | null
}
interface Verlauf {
  blatt: Blatt
  zurueck: Blatt[]
  vor: Blatt[]
}
interface Eingabe {
  /** Stelle eines bestehenden Textes, der gerade geändert wird. */
  index: number | null
  text: Beschriftung
}

const LEER: Blatt = { elemente: [], format: null }
const runde = (n: number) => Math.round(n * 1e5) / 1e5

/** Wurde seit dem Start der App schon ein Stift benutzt? Dann zeichnen Finger und Handballen nicht mehr. */
let stiftBenutzt = false

const knopf =
  'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-black/75 transition hover:bg-black/5 disabled:cursor-default disabled:text-black/25'
const gewaehlt = 'bg-black/10 text-black ring-2 ring-black/70'

interface Props {
  modell: Modell
  /** Mit der letzten Zeichnung weitermachen, auch wenn sie schon verglichen wurde. */
  weiter?: boolean
  /** Beschriftung des Knopfs, der den Vergleich beendet. */
  fertigText: string
  /** `verglichen`: Das Original war schon zu sehen. */
  onZu: (verglichen: boolean) => void
}

/** Zeichnen aus dem Kopf und Vergleich mit dem Original, bildschirmfüllend. */
export function Zeichnen(props: Props) {
  const { modell: m, onZu } = props
  const dialog = useRef<HTMLDialogElement>(null)
  const gespeichert = zeichnungen.use(m.id)
  const verglichen = useRef(false)

  useEffect(() => {
    const d = dialog.current
    if (d && !d.open) d.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      onClose={(e) => {
        // React reicht auch das Schließen des vergrößerten Originals hierher weiter.
        if (e.target === e.currentTarget) onZu(verglichen.current)
      }}
      aria-label={`${m.titel} zeichnen`}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-white p-0"
    >
      {/* Erst wenn die gespeicherte Zeichnung gelesen ist, sonst würde sie überschrieben. */}
      {gespeichert !== undefined && (
        <Inhalt
          {...props}
          anfang={gespeichert && (props.weiter || !gespeichert.fertig) ? gespeichert : null}
          onVergleich={() => (verglichen.current = true)}
          schliesse={() => dialog.current?.close()}
        />
      )}
    </dialog>
  )
}

function Inhalt({ modell: m, fertigText, anfang, onVergleich, schliesse }: Props & { anfang: Zeichnung | null; onVergleich: () => void; schliesse: () => void }) {
  const [verlauf, setVerlauf] = useState<Verlauf>(() => ({ blatt: anfang ? { elemente: anfang.elemente, format: anfang.format } : LEER, zurueck: [], vor: [] }))
  const [vergleich, setVergleich] = useState<Zeichnung | null>(null)
  const [fehler, setFehler] = useState(false)

  function sichere(blatt: Blatt, fertig = false): Zeichnung | null {
    const z: Zeichnung | null =
      blatt.elemente.length > 0 && blatt.format ? { v: 1, format: blatt.format, elemente: [...blatt.elemente], t: Date.now(), fertig } : null
    void (z ? zeichnungen.setze({ [m.id]: z }) : zeichnungen.entferne(m.id)).then(
      () => setFehler(false),
      () => setFehler(true),
    )
    return z
  }

  return (
    <>
      {vergleich ? (
        <Vergleich
          modell={m}
          zeichnung={vergleich}
          fertigText={fertigText}
          onWeiter={() => setVergleich(null)}
          onNeu={() => {
            // Die alte Zeichnung bleibt gespeichert, bis der erste neue Strich da ist.
            setVerlauf({ blatt: LEER, zurueck: [], vor: [] })
            setVergleich(null)
          }}
          onFertig={schliesse}
        />
      ) : (
        <Zeichenflaeche
          titel={m.titel}
          verlauf={verlauf}
          onVerlauf={(v) => {
            setVerlauf(v)
            sichere(v.blatt)
          }}
          onVergleichen={(blatt) => {
            const z = sichere(blatt, true)
            if (!z) return
            onVergleich()
            setVergleich(z)
          }}
          onZu={schliesse}
        />
      )}
      {fehler && (
        <p role="alert" className="absolute inset-x-4 bottom-4 rounded-xl bg-white p-3 text-center text-sm text-red-700 shadow-lg">
          Die Zeichnung konnte nicht gespeichert werden.
        </p>
      )}
    </>
  )
}

// ---- Zeichnen ---------------------------------------------------------------

/** Was der Zeiger gerade tut. Liegt außerhalb von React, damit der Strich nicht hinterherhinkt. */
type Aktion =
  | { art: 'strich'; strich: Strich }
  | { art: 'radieren'; vorher: Blatt; jetzt: Blatt; x: number; y: number }
  | { art: 'text'; vorher: Blatt; jetzt: Blatt; index: number | null; x: number; y: number }

function Zeichenflaeche({
  titel,
  verlauf,
  onVerlauf,
  onVergleichen,
  onZu,
}: {
  titel: string
  verlauf: Verlauf
  onVerlauf: (v: Verlauf) => void
  onVergleichen: (b: Blatt) => void
  onZu: () => void
}) {
  const [werkzeug, setWerkzeug] = useState<Werkzeug>('stift')
  const [farbe, setFarbe] = useState<string>(FARBEN[0][1])
  const [staerke, setStaerke] = useState<number>(STAERKEN[0][1])
  const [nurStift, setNurStift] = useState(stiftBenutzt)
  const [eingabe, setEingabe] = useState<Eingabe | null>(null)
  const [raum, setRaum] = useState<{ b: number; h: number } | null>(null)
  /** Zwischenstand beim Radieren und Verschieben, der noch nicht im Verlauf steht. */
  const [vorschau, setVorschau] = useState<Blatt | null>(null)

  const wurzel = useRef<HTMLDivElement>(null)
  const bereich = useRef<HTMLDivElement>(null)
  const basis = useRef<HTMLCanvasElement>(null)
  const laufend = useRef<HTMLCanvasElement>(null)
  const feld = useRef<HTMLInputElement>(null)
  const zeiger = useRef<{ id: number; typ: string } | null>(null)
  const aktion = useRef<Aktion | null>(null)
  const naechstesBild = useRef(0)
  const beendet = useRef<Eingabe | null>(null)
  const gemalt = useRef<{ elemente: readonly Element[]; breite: number } | null>(null)

  const blatt = vorschau ?? verlauf.blatt
  // Das Blatt füllt den Platz. Ist schon etwas gezeichnet, behält es sein Format und wird eingepasst.
  const format = blatt.format ?? (raum ? raum.h / raum.b : 1)
  const breite = raum ? Math.min(raum.b, raum.h / format) : 0
  const hoehe = breite * format

  function uebernehme(elemente: readonly Element[], vorher: Blatt = verlauf.blatt) {
    onVerlauf({ blatt: { elemente, format: elemente.length > 0 ? format : null }, zurueck: [...verlauf.zurueck, vorher], vor: [] })
  }
  function geheZurueck() {
    const ziel = verlauf.zurueck.at(-1)
    if (ziel) onVerlauf({ blatt: ziel, zurueck: verlauf.zurueck.slice(0, -1), vor: [verlauf.blatt, ...verlauf.vor] })
  }
  function geheVor() {
    const [ziel, ...rest] = verlauf.vor
    if (ziel) onVerlauf({ blatt: ziel, zurueck: [...verlauf.zurueck, verlauf.blatt], vor: rest })
  }

  // ---- Darstellung ----

  useLayoutEffect(() => {
    const b = bereich.current
    if (!b) return
    const miss = () => setRaum({ b: b.clientWidth, h: b.clientHeight })
    miss()
    const beobachter = new ResizeObserver(miss)
    beobachter.observe(b)
    return () => beobachter.disconnect()
  }, [])

  useLayoutEffect(() => {
    const c = basis.current
    if (!c || !breite) return
    const alt = gemalt.current
    const neu = blatt.elemente
    // Kam nur ein Strich dazu, genügt es, diesen zu malen.
    const nurAngehaengt = alt && alt.breite === breite && neu.length === alt.elemente.length + 1 && alt.elemente.every((e, i) => e === neu[i])
    const ctx = nurAngehaengt ? c.getContext('2d') : leereFlaeche(c, breite, hoehe)
    if (ctx) male(ctx, nurAngehaengt ? neu.slice(-1) : neu.filter((_, i) => i !== eingabe?.index), c.width)
    gemalt.current = eingabe?.index == null ? { elemente: neu, breite } : null
    if (laufend.current && aktion.current?.art !== 'strich') leereFlaeche(laufend.current, breite, hoehe)
  }, [blatt, breite, hoehe, eingabe?.index])

  function maleLaufend() {
    naechstesBild.current = 0
    const c = laufend.current
    const a = aktion.current
    if (!c) return
    const ctx = leereFlaeche(c, breite, hoehe)
    if (ctx && a?.art === 'strich') male(ctx, [a.strich], c.width)
  }

  // ---- Zeiger ----

  function ort(e: { clientX: number; clientY: number }): [number, number] {
    const r = laufend.current!.getBoundingClientRect()
    return [runde((e.clientX - r.left) / r.width), runde((e.clientY - r.top) / r.width)]
  }

  function verwirf() {
    if (aktion.current && aktion.current.art !== 'strich') setVorschau(null)
    aktion.current = null
    zeiger.current = null
    maleLaufend()
  }

  function schliesseAb() {
    const a = aktion.current
    aktion.current = null
    zeiger.current = null
    if (!a) return
    if (a.art === 'strich') {
      uebernehme([...verlauf.blatt.elemente, a.strich])
    } else if (a.jetzt !== a.vorher) {
      uebernehme(a.jetzt.elemente, a.vorher)
      setVorschau(null)
    } else if (a.art === 'radieren') {
      setVorschau(null)
    } else if (a.art === 'text') {
      const da = a.index === null ? undefined : verlauf.blatt.elemente[a.index]
      const text: Beschriftung = da?.art === 'text' ? da : { art: 'text', farbe, groesse: runde(SCHRIFTGROESSE / breite), x: a.x, y: a.y, text: '' }
      // Sofort einbauen und fokussieren: iOS öffnet die Tastatur nur direkt aus der Berührung heraus.
      flushSync(() => setEingabe({ index: a.index, text }))
      feld.current?.focus()
    }
  }

  function radiere(a: Extract<Aktion, { art: 'radieren' }>, x: number, y: number) {
    const rand = RADIERER / breite
    const schritte = Math.max(1, Math.ceil(Math.hypot(x - a.x, y - a.y) / rand))
    for (let i = 1; i <= schritte; i++) {
      const [px, py] = [a.x + ((x - a.x) * i) / schritte, a.y + ((y - a.y) * i) / schritte]
      const bleibt = a.jetzt.elemente.filter((e) => !trifft(e, px, py, rand))
      if (bleibt.length < a.jetzt.elemente.length) a.jetzt = { elemente: bleibt, format: a.jetzt.format }
    }
    a.x = x
    a.y = y
    setVorschau(a.jetzt)
  }

  function runter(e: Zeiger<HTMLCanvasElement>) {
    e.preventDefault()
    if (e.pointerType === 'pen') {
      stiftBenutzt = true
      if (!nurStift) setNurStift(true)
      // Der Handballen war schneller als der Stift: seinen Strich verwerfen.
      if (zeiger.current?.typ === 'touch') verwirf()
    } else if (e.pointerType === 'touch' && nurStift) return
    if (zeiger.current || (e.pointerType === 'mouse' && e.button !== 0)) return
    if (eingabe) return beendeEingabe()

    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Zeiger ist schon wieder weg.
    }
    zeiger.current = { id: e.pointerId, typ: e.pointerType }
    const [x, y] = ort(e)
    if (werkzeug === 'stift') {
      aktion.current = { art: 'strich', strich: { art: 'strich', farbe, dicke: runde(staerke / breite), punkte: [x, y] } }
      maleLaufend()
    } else if (werkzeug === 'radierer') {
      const a: Aktion = { art: 'radieren', vorher: verlauf.blatt, jetzt: verlauf.blatt, x, y }
      aktion.current = a
      radiere(a, x, y)
    } else {
      const i = verlauf.blatt.elemente.findLastIndex((el) => el.art === 'text' && trifft(el, x, y, 8 / breite))
      aktion.current = { art: 'text', index: i < 0 ? null : i, x, y, vorher: verlauf.blatt, jetzt: verlauf.blatt }
    }
  }

  function bewegt(e: Zeiger<HTMLCanvasElement>) {
    const a = aktion.current
    if (!a || zeiger.current?.id !== e.pointerId) return
    e.preventDefault()
    // Der Browser fasst schnelle Bewegungen zusammen, hier stecken alle Zwischenpunkte.
    const zusammengefasst = e.nativeEvent.getCoalescedEvents?.() ?? []
    const orte = (zusammengefasst.length > 0 ? zusammengefasst : [e.nativeEvent]).map(ort)
    if (a.art === 'strich') {
      const p = a.strich.punkte
      for (const [x, y] of orte) {
        if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) * breite >= 0.7) p.push(x, y)
      }
      naechstesBild.current ||= requestAnimationFrame(maleLaufend)
    } else if (a.art === 'radieren') {
      for (const [x, y] of orte) radiere(a, x, y)
    } else if (a.index !== null) {
      const [x, y] = orte[orte.length - 1]
      if (a.jetzt === a.vorher && Math.hypot(x - a.x, y - a.y) * breite < 6) return
      const elemente = a.vorher.elemente.map((el, i) => (i === a.index && el.art === 'text' ? { ...el, x: runde(el.x + x - a.x), y: runde(el.y + y - a.y) } : el))
      a.jetzt = { elemente, format: a.vorher.format }
      setVorschau(a.jetzt)
    }
  }

  function hoch(e: Zeiger<HTMLCanvasElement>) {
    if (zeiger.current?.id === e.pointerId) schliesseAb()
  }

  /** Das System hat übernommen (z. B. Wischgeste). Beim Stift bleibt der Strich, beim Finger war er keiner. */
  function abgebrochen(e: Zeiger<HTMLCanvasElement>) {
    if (zeiger.current?.id !== e.pointerId) return
    if (e.pointerType === 'pen' && aktion.current?.art !== 'text') schliesseAb()
    else verwirf()
  }

  // ---- Text ----

  function beendeEingabe(verwerfen = false) {
    const roh = feld.current?.value.trim() ?? ''
    // Das Feld verliert beim Schließen auch den Fokus und meldet sich dann ein zweites Mal.
    if (!eingabe || beendet.current === eingabe) return
    beendet.current = eingabe
    setEingabe(null)
    if (verwerfen) return
    const { index, text } = eingabe
    const alle = verlauf.blatt.elemente
    if (index === null) {
      if (roh) uebernehme([...alle, { ...text, text: roh }])
    } else if (!roh) uebernehme(alle.filter((_, i) => i !== index))
    else if (roh !== text.text) uebernehme(alle.map((el, i) => (i === index ? { ...text, text: roh } : el)))
  }

  /** Nach jeder Darstellung die aktuelle Fassung, für Ereignisse außerhalb von React. */
  const sichereOffenes = useRef(() => {})
  useEffect(() => {
    sichereOffenes.current = () => {
      if (eingabe) beendeEingabe()
      else if (aktion.current && aktion.current.art !== 'text') schliesseAb()
    }
  })

  useEffect(() => {
    // App wechselt in den Hintergrund: auch den angefangenen Strich behalten.
    const sichern = () => document.visibilityState === 'hidden' && sichereOffenes.current()
    const verlassen = () => sichereOffenes.current()
    document.addEventListener('visibilitychange', sichern)
    window.addEventListener('pagehide', verlassen)
    return () => {
      document.removeEventListener('visibilitychange', sichern)
      window.removeEventListener('pagehide', verlassen)
      cancelAnimationFrame(naechstesBild.current)
      naechstesBild.current = 0
    }
  }, [])

  // React hängt Touch-Ereignisse passiv ein. Nur so verhindern wir Scrollen, Zoomen,
  // Lupe und Textauswahl auf iOS sicher.
  useEffect(() => {
    const w = wurzel.current
    const b = bereich.current
    if (!w || !b) return
    const halt = (e: Event) => e.cancelable && e.preventDefault()
    const haltAufBlatt = (e: Event) => (e.target as HTMLElement).tagName !== 'INPUT' && halt(e)
    b.addEventListener('touchstart', haltAufBlatt, { passive: false })
    w.addEventListener('touchmove', halt, { passive: false })
    w.addEventListener('gesturestart', halt, { passive: false })
    return () => {
      b.removeEventListener('touchstart', haltAufBlatt)
      w.removeEventListener('touchmove', halt)
      w.removeEventListener('gesturestart', halt)
    }
  }, [])

  const textFeldBreite = eingabe ? Math.max(120, textBreite(eingabe.text) * breite + 40) : 0

  return (
    <div
      ref={wurzel}
      className="flex size-full touch-manipulation flex-col bg-white pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-black select-none"
      style={{ WebkitUserSelect: 'none', WebkitTouchCallout: 'none' }}
      onPointerDownCapture={(e) => {
        // Vor jedem Knopfdruck den offenen Text übernehmen, iOS nimmt dem Feld den Fokus nicht von selbst.
        if (eingabe && e.target !== feld.current && e.target !== laufend.current) flushSync(() => beendeEingabe())
      }}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z' || eingabe) return
        e.preventDefault()
        if (e.shiftKey) geheVor()
        else geheZurueck()
      }}
    >
      <div className="flex items-center gap-2 px-2 pt-2">
        <button
          type="button"
          className={knopf}
          aria-label="Schließen"
          onClick={onZu}
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <h2 className="min-w-0 flex-1 text-sm leading-tight font-semibold sm:text-base">{titel}</h2>
        <button
          type="button"
          disabled={blatt.elemente.length === 0}
          onClick={() => onVergleichen(verlauf.blatt)}
          className="min-h-11 shrink-0 cursor-pointer rounded-full bg-[#1a66e0] px-4 text-sm font-medium text-white disabled:cursor-default disabled:opacity-35"
        >
          Fertig, vergleichen
        </button>
      </div>
      <div role="toolbar" aria-label="Werkzeuge" className="flex flex-wrap items-center gap-1 border-b border-black/10 px-2 py-1.5">
        {FARBEN.map(([name, wert]) => (
          <button
            key={wert}
            type="button"
            aria-label={name}
            aria-pressed={farbe === wert}
            className={`${knopf} ${farbe === wert && werkzeug !== 'radierer' ? gewaehlt : ''}`}
            onClick={() => {
              setFarbe(wert)
              if (werkzeug === 'radierer') setWerkzeug('stift')
            }}
          >
            <span className="size-6 rounded-full" style={{ background: wert }} />
          </button>
        ))}
        <span className="mx-1 h-7 w-px bg-black/15" aria-hidden="true" />
        {STAERKEN.map(([name, wert]) => (
          <button
            key={wert}
            type="button"
            aria-label={`Stift ${name.toLowerCase()}`}
            aria-pressed={werkzeug === 'stift' && staerke === wert}
            className={`${knopf} ${werkzeug === 'stift' && staerke === wert ? gewaehlt : ''}`}
            onClick={() => {
              setStaerke(wert)
              setWerkzeug('stift')
            }}
          >
            <span className="w-6 rounded-full bg-current" style={{ height: wert }} />
          </button>
        ))}
        <button type="button" aria-label="Radierer" aria-pressed={werkzeug === 'radierer'} className={`${knopf} ${werkzeug === 'radierer' ? gewaehlt : ''}`} onClick={() => setWerkzeug('radierer')}>
          <Eraser className="size-5" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Text" aria-pressed={werkzeug === 'text'} className={`${knopf} ${werkzeug === 'text' ? gewaehlt : ''}`} onClick={() => setWerkzeug('text')}>
          <Type className="size-5" aria-hidden="true" />
        </button>
        <span className="mx-1 h-7 w-px bg-black/15" aria-hidden="true" />
        <button type="button" aria-label="Rückgängig" disabled={verlauf.zurueck.length === 0} className={knopf} onClick={geheZurueck}>
          <Undo2 className="size-5" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Wiederholen" disabled={verlauf.vor.length === 0} className={knopf} onClick={geheVor}>
          <Redo2 className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Alles löschen"
          disabled={blatt.elemente.length === 0}
          className={knopf}
          onClick={() => {
            if (confirm('Die ganze Zeichnung löschen?')) uebernehme([])
          }}
        >
          <Trash2 className="size-5" aria-hidden="true" />
        </button>
        {nurStift && (
          <button
            type="button"
            aria-label="Mit Finger zeichnen"
            // Auf schmalen Bildschirmen nur das Symbol, sonst bräche die Leiste um und das Blatt würde mitten im Strich kleiner.
            className="ml-auto inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full text-sm text-black/75 hover:bg-black/5 md:px-3"
            onClick={() => {
              stiftBenutzt = false
              setNurStift(false)
            }}
          >
            <Pointer className="size-5" aria-hidden="true" />
            <span className="hidden md:inline">Mit Finger zeichnen</span>
          </button>
        )}
      </div>
      <div ref={bereich} className="relative min-h-0 flex-1 touch-none overflow-hidden bg-white">
        <div
          className="absolute top-1/2 left-1/2 -translate-1/2 touch-none"
          style={{ width: breite, height: hoehe, boxShadow: raum && Math.abs(raum.h / raum.b - format) > 0.01 ? '0 0 0 1px rgba(0,0,0,.12)' : undefined }}
        >
          <canvas ref={basis} className="absolute inset-0 size-full" />
          <canvas
            ref={laufend}
            aria-label="Zeichenfläche"
            className={`absolute inset-0 size-full touch-none ${werkzeug === 'text' ? 'cursor-text' : 'cursor-crosshair'}`}
            onPointerDown={runter}
            onPointerMove={bewegt}
            onPointerUp={hoch}
            onPointerCancel={abgebrochen}
          />
          {eingabe && (
            <input
              key={eingabe.index ?? 'neu'}
              ref={feld}
              defaultValue={eingabe.text.text}
              aria-label="Beschriftung"
              enterKeyHint="done"
              autoComplete="off"
              maxLength={80}
              onBlur={() => beendeEingabe()}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== 'Escape') return
                e.preventDefault()
                e.stopPropagation()
                beendeEingabe(e.key === 'Escape')
              }}
              className="absolute -translate-y-1/2 rounded border border-blue-600 bg-white px-1 py-0.5 font-medium select-text"
              style={{
                left: Math.max(0, Math.min(eingabe.text.x * breite - 5, breite - textFeldBreite)),
                top: eingabe.text.y * breite,
                width: textFeldBreite,
                maxWidth: '100%',
                color: eingabe.text.farbe,
                // Unter 16 px zoomt iOS die ganze Seite heran.
                fontSize: Math.max(16, eingabe.text.groesse * breite),
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

// ---- Vergleichen --------------------------------------------------------------

function Vergleich({
  modell: m,
  zeichnung,
  fertigText,
  onWeiter,
  onNeu,
  onFertig,
}: {
  modell: Modell
  zeichnung: Zeichnung
  fertigText: string
  onWeiter: () => void
  onNeu: () => void
  onFertig: () => void
}) {
  const [haken, setHaken] = useState<ReadonlySet<number>>(new Set())
  return (
    <div className="size-full overflow-y-auto overscroll-contain bg-bg text-ink">
      <div className="mx-auto max-w-6xl px-5 pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">
        <h2 className="mb-4 text-xl font-semibold tracking-tight">{m.titel}</h2>
        <div className="grid items-start gap-5 [@media(orientation:landscape)_and_(min-width:900px)_and_(min-height:500px)]:grid-cols-2">
          <section>
            <h3 className="mb-2 text-sm text-muted">Meine Zeichnung</h3>
            <ZeichnungBild zeichnung={zeichnung} name={m.titel} />
          </section>
          <section>
            <h3 className="mb-2 text-sm text-muted">Original</h3>
            <BildMitVorrang modell={m} bearbeiten={false} className="" ohneBild={<Aufbau punkte={m.aufbau} />} />
          </section>
        </div>
        <section className="mt-6">
          <h3 className="mb-1 font-medium">
            Checkliste <span className="font-normal text-muted tabular-nums">({haken.size} von {m.checkliste.length})</span>
          </h3>
          <ul>
            {m.checkliste.map((c, i) => (
              <li key={i}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 py-1.5">
                  <input
                    type="checkbox"
                    checked={haken.has(i)}
                    onChange={() =>
                      setHaken((h) => {
                        const n = new Set(h)
                        if (!n.delete(i)) n.add(i)
                        return n
                      })
                    }
                    className="size-5 shrink-0 accent-[var(--accent)]"
                  />
                  <Text>{c}</Text>
                </label>
              </li>
            ))}
          </ul>
        </section>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" className={knopfPrimaer} onClick={onFertig}>
            {fertigText}
          </button>
          <button type="button" className={knopfSekundaer} onClick={onWeiter}>
            Weiterzeichnen
          </button>
          <button type="button" className={knopfSekundaer} onClick={onNeu}>
            Neu beginnen
          </button>
        </div>
      </div>
    </div>
  )
}

function Aufbau({ punkte }: { punkte: string[] }) {
  return (
    <div className="mb-4">
      <p className="mb-2 font-medium">So ist das Modell aufgebaut</p>
      <ul className="space-y-1.5">
        {punkte.map((p, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="text-muted" aria-hidden="true">
              –
            </span>
            <Text>{p}</Text>
          </li>
        ))}
      </ul>
    </div>
  )
}
