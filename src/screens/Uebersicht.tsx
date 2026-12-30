import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Layers } from 'lucide-react'
import HeuteKarte from '../components/HeuteKarte'
import { Karte3D, Karte3DEintrag, Karte3DRaster } from '../components/Karte3D'
import { Balken, knopfPrimaer, knopfSekundaer, Legende, titelKlasse, NichtGefunden, Seite } from '../components/ui'
import { useAuswahl } from '../lib/auswahl'
import { bausteine, bausteinUrl } from '../lib/bausteine'
import { alleItems, findeFach, kartenItems } from '../lib/content'
import { legeThemaAn } from '../lib/eigene'
import { useProgress, verteilung } from '../lib/progress'
import { themenOptik } from '../lib/themenoptik'
import { setzeRichtung, useRichtung, type Richtung } from '../lib/richtung'
import { itemId, type Fach, type Thema } from '../types'
import BausteinSeite from './BausteinSeite'

function ThemaNeu({ fach }: { fach: string }) {
  const [offen, setOffen] = useState(false)
  const [titel, setTitel] = useState('')
  const navigate = useNavigate()
  if (!offen)
    return (
      <button type="button" onClick={() => setOffen(true)} className={`${knopfSekundaer} mt-6`}>
        + Eigenes Thema
      </button>
    )
  return (
    <form
      className="mt-6 flex flex-wrap gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        if (!titel.trim()) return
        navigate(`/${fach}/${legeThemaAn(fach, titel)}`)
      }}
    >
      <input
        value={titel}
        onChange={(e) => setTitel(e.target.value)}
        placeholder="Name des Themas"
        autoFocus
        className="min-w-60 rounded-lg border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-ink"
      />
      <button type="submit" disabled={!titel.trim()} className={`${knopfPrimaer} disabled:opacity-40`}>
        Anlegen
      </button>
      <button type="button" onClick={() => setOffen(false)} className={knopfSekundaer}>
        Abbrechen
      </button>
    </form>
  )
}

const anzahl = (n: number, eins: string, viele: string) => `${n} ${n === 1 ? eins : viele}`

function BausteinKarte({ fachId, bereich, themen }: { fachId: string; bereich: string; themen: Thema[] }) {
  const progress = useProgress()
  const items = alleItems(themen)
  const karten = kartenItems(themen).length
  // Farbe der Themen übernehmen, wenn sie sich einig sind.
  const farben = new Set(themen.map((t) => themenOptik(t.id, t.bereich).sachgebiet.thema))
  return (
    <Karte3D
      titel={bereich}
      to={bausteinUrl(fachId, bereich)}
      thema={farben.size === 1 ? [...farben][0] : 'slate'}
      icon={<Layers />}
      beschreibung={[
        anzahl(themen.length, 'Thema', 'Themen'),
        anzahl(karten, 'Karte', 'Karten'),
        anzahl(items.length - karten, 'Aufgabe', 'Aufgaben'),
      ].join(' · ')}
      unten={<Balken v={verteilung(progress, items.map(itemId))} spur="bg-white/20" />}
    />
  )
}

/** /:fach zeigt die Bausteine, /:fach?bereich=<Name> die Themen eines Bausteins. */
export default function Uebersicht() {
  const fach = findeFach(useParams().fach)
  const bereich = useSearchParams()[0].get('bereich')
  if (!fach) return <NichtGefunden />
  if (bereich === null) return <FachUebersicht key={fach.id} fach={fach} />
  const themen = bausteine(fach).find(([name]) => name === bereich)?.[1]
  if (!themen) return <Navigate to={`/${fach.id}`} replace />
  return <BausteinSeite key={bereich} fach={fach} bereich={bereich} themen={themen} />
}

function FachUebersicht({ fach }: { fach: Fach }) {
  const auswahl = useAuswahl(fach)
  const progress = useProgress()
  const richtung = useRichtung(fach.id)
  const vokabeln = fach.id === 'englisch'

  const anzahlKarten = kartenItems(auswahl).length
  const gesamt = verteilung(progress, alleItems(auswahl).map(itemId))
  const abiThemen = fach.themen.filter((t) => !t.grundlagen)
  const alleAbi = auswahl.length === abiThemen.length && auswahl.every((t) => !t.grundlagen)

  return (
    <MotionConfig reducedMotion="user">
      <Seite breit>
        <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pt-10 pb-8">
          <h1 className={titelKlasse}>{fach.titel}</h1>
        </header>

        <HeuteKarte fachId={fach.id} themen={auswahl} />

        <section className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-medium">Weiterlernen</h2>
              <p className="text-sm text-muted">
                {auswahl.length === 0
                  ? 'Kein Thema ausgewählt'
                  : `${alleAbi ? 'Alle Abi-Themen' : `${auswahl.length} ${auswahl.length === 1 ? 'Thema' : 'Themen'}`} gemischt, Lücken zuerst`}
              </p>
            </div>
            {anzahlKarten > 0 ? (
              <Link to={`/${fach.id}/lernen`} className={knopfPrimaer}>
                Start
              </Link>
            ) : (
              <span className={`${knopfPrimaer} pointer-events-none opacity-40`} aria-disabled="true">
                Start
              </span>
            )}
          </div>
          {anzahlKarten > 0 ? (
            <>
              <Balken v={gesamt} className="mt-5" />
              <Legende v={gesamt} className="mt-2.5" />
            </>
          ) : (
            <p className="mt-3 text-sm text-muted">
              {auswahl.length === 0
                ? 'Hake unten die Themen an, die du lernen willst.'
                : 'In deiner Auswahl gibt es noch keine Karten.'}
            </p>
          )}
        </section>

        {fach.themen.some((t) => t.karten.some((k) => k.umgekehrt)) && (
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-muted">{vokabeln ? 'Vokabeln' : 'Fachbegriffe'} abfragen:</span>
            <div role="radiogroup" aria-label={vokabeln ? 'Richtung der Vokabelkarten' : 'Richtung der Fachbegriffe'} className="flex rounded-full border border-line p-0.5">
              {(
                [
                  ['vor', vokabeln ? 'Englisch → Deutsch' : 'Begriff → Definition'],
                  ['rueck', vokabeln ? 'Deutsch → Englisch' : 'Definition → Begriff'],
                  ['gemischt', 'Gemischt'],
                ] as [Richtung, string][]
              ).map(([wert, label]) => (
                <button
                  key={wert}
                  type="button"
                  role="radio"
                  aria-checked={richtung === wert}
                  onClick={() => setzeRichtung(fach.id, wert)}
                  className={`rounded-full px-3.5 py-1.5 transition ${richtung === wert ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {fach.themen.length === 0 && <p className="mt-8 text-muted">Noch keine Themen angelegt.</p>}
        <ThemaNeu fach={fach.id} />

        {fach.themen.length > 0 && (
          <section aria-label="Bausteine" className="mt-8">
            <Karte3DRaster>
              {bausteine(fach).map(([bereich, themen]) => (
                <Karte3DEintrag key={bereich}>
                  <BausteinKarte fachId={fach.id} bereich={bereich} themen={themen} />
                </Karte3DEintrag>
              ))}
            </Karte3DRaster>
          </section>
        )}
      </Seite>
    </MotionConfig>
  )
}
