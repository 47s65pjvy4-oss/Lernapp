import { useState } from 'react'
import { zeichnungen } from '../lib/zeichnung'
import type { Modell } from '../types'
import { Text } from './Mathe'
import { BildMitVorrang, kleinerKnopf } from './ModellBild'
import { knopfPrimaer, Quelle } from './ui'
import { Abschnitt } from './Versuch'
import { Zeichnen } from './Zeichnen'
import { ZeichnungBild } from './ZeichnungBild'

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

const datum = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short' })

/** Knopf zum Zeichnen und darunter die letzte Zeichnung. Bewertet wird hier nichts. */
function ZeichenBereich({ modell: m }: { modell: Modell }) {
  const letzte = zeichnungen.use(m.id)
  const [offen, setOffen] = useState<'neu' | 'weiter' | null>(null)
  const [fehler, setFehler] = useState(false)
  return (
    <div className="mb-5">
      <button type="button" className={knopfPrimaer} onClick={() => setOffen('neu')}>
        Zeichnen
      </button>
      {letzte && (
        <section className="mt-4">
          <p className="mb-2 text-sm text-muted">Letzte Zeichnung, {datum.format(letzte.t)}</p>
          <ZeichnungBild zeichnung={letzte} name={m.titel} />
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={kleinerKnopf} onClick={() => setOffen('weiter')}>
              Weiterzeichnen
            </button>
            <button
              type="button"
              className={kleinerKnopf}
              onClick={() => {
                if (!confirm('Deine letzte Zeichnung zu diesem Modell löschen?')) return
                zeichnungen.entferne(m.id).then(
                  () => setFehler(false),
                  () => setFehler(true),
                )
              }}
            >
              Zeichnung löschen
            </button>
          </div>
        </section>
      )}
      {fehler && (
        <p role="alert" className="mt-2 text-sm text-s1">
          Die Zeichnung konnte nicht gelöscht werden.
        </p>
      )}
      {offen && <Zeichnen modell={m} weiter={offen === 'weiter'} fertigText="Fertig" onZu={() => setOffen(null)} />}
    </div>
  )
}

function ModellInhalt({ modell: m }: { modell: Modell }) {
  return (
    <div className="leading-relaxed">
      <BildMitVorrang modell={m} bearbeiten className="mb-4" />
      <ZeichenBereich modell={m} />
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

function Eintrag({ modell: m, anfangsOffen }: { modell: Modell; anfangsOffen: boolean }) {
  // Der Inhalt entsteht erst beim Aufklappen, sonst lägen alle Bilder des Fachs gleichzeitig im Speicher.
  const [offen, setOffen] = useState(anfangsOffen)
  return (
    <details className="group py-4" open={offen} onToggle={(e) => setOffen(e.currentTarget.open)}>
      <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">
        <span className="flex-1 font-medium group-hover:text-accent">{m.titel}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="mt-1 shrink-0 text-muted transition group-open:rotate-180">
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="pt-4">{offen && <ModellInhalt modell={m} />}</div>
    </details>
  )
}

/** Aufklappbare Liste von Modellen. Ein einzelnes Modell ist gleich offen. */
export function ModellListe({ modelle, offen = modelle.length === 1 }: { modelle: Modell[]; offen?: boolean }) {
  return (
    <ul>
      {modelle.map((m) => (
        <li key={m.id} className="border-b border-line last:border-0">
          <Eintrag modell={m} anfangsOffen={offen} />
        </li>
      ))}
    </ul>
  )
}
