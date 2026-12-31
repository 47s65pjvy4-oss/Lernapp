import { Link } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Check } from 'lucide-react'
import { Karte3D, Karte3DEintrag, Karte3DRaster } from '../components/Karte3D'
import { Balken, knopfPrimaer, Kopf, Seite } from '../components/ui'
import { umschalten, useAuswahl } from '../lib/auswahl'
import { gruppiere } from '../lib/bausteine'
import { alleItems, kartenItems } from '../lib/content'
import { useProgress, verteilung } from '../lib/progress'
import { themenOptik } from '../lib/themenoptik'
import { itemId, type Fach, type Thema } from '../types'

const sachgebiet = (t: Thema) => themenOptik(t.id, t.bereich).sachgebiet.titel

/** Alle Themen eines Bausteins mit Häkchen zum An- und Abwählen. */
export default function BausteinSeite({ fach, bereich, themen }: { fach: Fach; bereich: string; themen: Thema[] }) {
  const progress = useProgress()
  const auswahl = useAuswahl(fach).filter((t) => t.bereich === bereich)
  const gewaehlt = new Set(auswahl.map((t) => t.id))
  const kannLernen = kartenItems(auswahl).length > 0
  const gebiete = gruppiere(themen, sachgebiet)

  // Nummer innerhalb des Bausteins (E1, E2, … / Q1, Q2, …)
  const nummer = new Map(themen.map((t, i) => [t.id, `${t.grundlagen ? 'E' : 'Q'}${i + 1}`]))

  const karte = (t: Thema) => {
    const an = gewaehlt.has(t.id)
    const { sachgebiet, Icon } = themenOptik(t.id, t.bereich)
    const leer = t.karten.length + t.aufgaben.length === 0
    return (
      <Karte3DEintrag key={t.id}>
        <Karte3D
          titel={t.titel}
          to={`/${fach.id}/${t.id}`}
          thema={sachgebiet.thema}
          icon={<Icon />}
          gedimmt={!an}
          oben={
            <>
              <span className="tabular-nums">{nummer.get(t.id)}</span>
              {t.baustein === 'wahlpflicht' && (
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] tracking-wider uppercase">
                  Wahlpflicht
                </span>
              )}
            </>
          }
          beschreibung={
            leer
              ? 'Noch kein Material'
              : `${t.karten.length} Karten · ${t.aufgaben.length} Aufgaben${t.versuche?.length ? ` · ${t.versuche.length} Versuche` : ''}${t.modelle?.length ? ` · ${t.modelle.length} ${t.modelle.length === 1 ? 'Modell' : 'Modelle'}` : ''}`
          }
          unten={leer ? undefined : <Balken v={verteilung(progress, alleItems([t]).map(itemId))} spur="bg-white/20" />}
          aktion={
            <button
              type="button"
              role="checkbox"
              aria-checked={an}
              aria-label={`${t.titel} lernen`}
              title={an ? 'Wird mitgelernt' : 'Zum Lernen auswählen'}
              onClick={() => umschalten(fach, t.id)}
              className={`grid size-8 cursor-pointer place-items-center rounded-full ring-1 backdrop-blur-sm transition ${
                an ? 'bg-white text-slate-900 ring-white' : 'bg-white/10 text-transparent ring-white/50 hover:bg-white/20'
              }`}
            >
              <Check className="size-4" strokeWidth={3} />
            </button>
          }
        />
      </Karte3DEintrag>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <Seite breit>
        <Kopf
          zurueck={`/${fach.id}`}
          zurueckText={fach.titel}
          titel={bereich}
          unter={
            themen.every((t) => t.grundlagen)
              ? 'Nicht direkt Abi-Stoff, aber gut zum Wiederholen. Mit dem Häkchen lernst du sie mit.'
              : undefined
          }
        />

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {kannLernen ? (
            <Link to={`/${fach.id}/lernen?bereich=${encodeURIComponent(bereich)}`} className={knopfPrimaer}>
              Baustein lernen
            </Link>
          ) : (
            <span className={`${knopfPrimaer} pointer-events-none opacity-40`} aria-disabled="true">
              Baustein lernen
            </span>
          )}
          <p className="text-sm text-muted">
            {auswahl.length === 0
              ? 'Hake unten die Themen an, die du lernen willst.'
              : kannLernen
                ? `${auswahl.length} von ${themen.length} ${themen.length === 1 ? 'Thema' : 'Themen'} ausgewählt`
                : 'In deiner Auswahl gibt es noch keine Karten.'}
          </p>
        </div>

        {gebiete.map(([gebiet, liste]) => (
          <section key={gebiet} className="mt-8">
            {gebiete.length > 1 && (
              <h2 className="mb-3 text-xs font-medium tracking-wider text-muted uppercase">{gebiet}</h2>
            )}
            <Karte3DRaster>{liste.map(karte)}</Karte3DRaster>
          </section>
        ))}
      </Seite>
    </MotionConfig>
  )
}
