import { useRef, useState } from 'react'
import { bilder, setzeBild } from '../lib/bilder'
import { findeModell } from '../lib/content'
import type { Modell } from '../types'
import { BildGross, BildQuelle } from './BildGross'
import { Text } from './Mathe'
import { Quelle } from './ui'
import { Abschnitt } from './Versuch'

const kleinerKnopf =
  'inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line bg-surface px-4 text-sm font-medium transition active:scale-[0.98] disabled:opacity-40'

/** Bild eines Modells. Das eigene Bild auf diesem Gerät hat Vorrang vor dem mitgelieferten. */
function BildMitVorrang({ modell: m, bearbeiten, className }: { modell: Modell; bearbeiten: boolean; className: string }) {
  const eigenes = bilder.use(m.id)
  const datei = useRef<HTMLInputElement>(null)
  const [fehler, setFehler] = useState<string | null>(null)
  // Noch nicht gelesen: nichts zeigen, sonst blitzt das falsche Bild auf.
  if (eigenes === undefined) return null

  async function versuche(tu: () => Promise<void>) {
    setFehler(null)
    try {
      await tu()
    } catch (e) {
      setFehler(e instanceof Error && e.message ? e.message : 'Das Bild konnte nicht gespeichert werden.')
    }
  }

  const leer = !eigenes && !m.bild
  return (
    <div className={className}>
      {eigenes ? <BildQuelle src={eigenes} className="" /> : <BildGross pfad={m.bild} className="" />}
      {(bearbeiten || leer) && (
        <div className={leer ? 'flex flex-col items-center gap-3 rounded-xl border border-dashed border-line-strong px-4 py-8' : 'mt-2 flex flex-wrap gap-2'}>
          {leer && <p className="text-muted">Noch kein Bild</p>}
          <button type="button" className={kleinerKnopf} onClick={() => datei.current?.click()}>
            {eigenes ? 'Bild ersetzen' : leer ? 'Bild hinzufügen' : 'Eigenes Bild hinzufügen'}
          </button>
          {eigenes && (
            <button
              type="button"
              className={kleinerKnopf}
              onClick={() => {
                if (confirm('Dein Bild zu diesem Modell entfernen?')) void versuche(() => bilder.entferne(m.id))
              }}
            >
              Bild entfernen
            </button>
          )}
          <input
            ref={datei}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            hidden
            aria-label={`Bild zu ${m.titel}`}
            onChange={(e) => {
              const f = e.target.files?.[0]
              e.target.value = ''
              if (f) void versuche(() => setzeBild(m.id, f))
            }}
          />
        </div>
      )}
      {fehler && (
        <p role="alert" className="mt-2 text-sm text-s1">
          {fehler}
        </p>
      )}
    </div>
  )
}

/** Bild eines Modells auf der Antwortseite einer Karte. */
export function ModellBild({ id }: { id?: string }) {
  const modell = findeModell(id)
  return modell ? <BildMitVorrang key={modell.id} modell={modell} bearbeiten={false} className="my-4" /> : null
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
      <BildMitVorrang modell={m} bearbeiten className="mb-5" />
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
