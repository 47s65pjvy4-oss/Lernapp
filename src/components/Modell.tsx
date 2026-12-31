import { findeModell } from '../lib/content'
import type { Modell } from '../types'
import { BildGross } from './BildGross'
import { Text } from './Mathe'
import { Quelle } from './ui'
import { Abschnitt } from './Versuch'

/** Bild eines Modells auf der Antwortseite einer Karte. */
export function ModellBild({ id }: { id?: string }) {
  return <BildGross pfad={findeModell(id)?.bild} />
}

function Punkte({ titel, punkte }: { titel: string; punkte: string[] }) {
  if (punkte.length === 0) return null
  return (
    <Abschnitt titel={titel}>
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
    </Abschnitt>
  )
}

function Schritte({ titel, schritte }: { titel: string; schritte: string[] }) {
  if (schritte.length === 0) return null
  return (
    <Abschnitt titel={titel}>
      <ol className="space-y-1.5">
        {schritte.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="w-4 shrink-0 text-right text-sm text-muted tabular-nums">{i + 1}</span>
            <Text>{s}</Text>
          </li>
        ))}
      </ol>
    </Abschnitt>
  )
}

function ModellInhalt({ modell: m }: { modell: Modell }) {
  return (
    <div className="leading-relaxed">
      <BildGross pfad={m.bild} className="mb-5" />
      <Abschnitt titel="Frage">
        <Text>{m.frage}</Text>
      </Abschnitt>
      <Punkte titel="Aufbau" punkte={m.aufbau} />
      <Schritte titel="Ablauf" schritte={m.ablauf} />
      <Abschnitt titel="Kernaussage">
        <Text className="font-medium">{m.kernaussage}</Text>
      </Abschnitt>
      <Punkte titel="Annahmen" punkte={m.annahmen} />
      <Punkte titel="Grenzen" punkte={m.grenzen} />
      <Schritte titel="So wendest du es an" schritte={m.anwendung} />
      <Quelle>{m.quelle}</Quelle>
    </div>
  )
}

/** Aufklappbare Liste von Modellen. Ein einzelnes Modell ist gleich offen. */
export function ModellListe({ modelle, offen = modelle.length === 1 }: { modelle: Modell[]; offen?: boolean }) {
  return (
    <ul>
      {modelle.map((m) => (
        <li key={m.id} className="border-b border-line last:border-0">
          <details className="group py-4" open={offen}>
            <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">
              <span className="flex-1 font-medium group-hover:text-accent">{m.titel}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="mt-1 shrink-0 text-muted transition group-open:rotate-180">
                <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="pt-4">
              <ModellInhalt modell={m} />
            </div>
          </details>
        </li>
      ))}
    </ul>
  )
}
