import { useRef, useState, type ReactNode } from 'react'
import { bilder, setzeBild } from '../lib/bilder'
import { findeModell } from '../lib/content'
import type { Modell } from '../types'
import { BildGross, BildQuelle } from './BildGross'

export const kleinerKnopf =
  'inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line bg-surface px-4 text-sm font-medium transition active:scale-[0.98] disabled:opacity-40'

/** Bild eines Modells. Das eigene Bild auf diesem Gerät hat Vorrang vor dem mitgelieferten. */
export function BildMitVorrang({
  modell: m,
  bearbeiten,
  className,
  ohneBild,
}: {
  modell: Modell
  bearbeiten: boolean
  className: string
  /** Steht über „Noch kein Bild“, wenn es keins gibt. */
  ohneBild?: ReactNode
}) {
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
      {leer && ohneBild}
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
