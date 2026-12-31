import { Link, useParams } from 'react-router-dom'
import { ModellListe } from '../components/Modell'
import { Kopf, NichtGefunden, Seite } from '../components/ui'
import { findeFach } from '../lib/content'
import type { Thema } from '../types'

/** Alle Modelle eines Fachs, nach Baustein und Thema sortiert. */
export default function Modelle() {
  const fach = findeFach(useParams().fach)
  if (!fach) return <NichtGefunden />

  const bereiche = new Map<string, Thema[]>()
  for (const t of fach.themen)
    if ((t.modelle?.length ?? 0) > 0) bereiche.set(t.bereich, [...(bereiche.get(t.bereich) ?? []), t])

  return (
    <Seite>
      <Kopf zurueck={`/${fach.id}`} zurueckText={fach.titel} titel="Modelle" />

      {bereiche.size === 0 && <p className="text-muted">Noch keine Modelle angelegt.</p>}

      {[...bereiche].map(([bereich, themen]) => (
        <section key={bereich} className="mt-12 first-of-type:mt-0">
          <h2 className="text-xl font-semibold tracking-tight">{bereich}</h2>
          {themen.map((t) => (
            <div key={t.id} className="mt-6">
              <h3 className="text-xs font-medium tracking-wider text-muted uppercase">
                <Link to={`/${fach.id}/${t.id}?tab=modelle`} className="hover:text-ink">
                  {t.titel}
                </Link>
              </h3>
              <ModellListe modelle={t.modelle ?? []} offen={false} />
            </div>
          ))}
        </section>
      ))}
    </Seite>
  )
}
