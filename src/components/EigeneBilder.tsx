import { useEffect, useRef, useState } from 'react'
import { bilder, importiereBilder } from '../lib/bilder'
import { knopfPrimaer, knopfSekundaer } from './ui'

/** Einstellungen: Bilddatei importieren, alle eigenen Bilder löschen. */
export default function EigeneBilder() {
  const datei = useRef<HTMLInputElement>(null)
  const [anzahl, setAnzahl] = useState(0)
  const [laeuft, setLaeuft] = useState(false)
  const [meldung, setMeldung] = useState<{ ok: boolean; text: string } | null>(null)

  const zaehle = () => bilder.anzahl().then(setAnzahl, () => setAnzahl(0))
  useEffect(() => void zaehle(), [])

  async function importStarten(f: File | undefined) {
    if (!f) return
    setLaeuft(true)
    setMeldung(null)
    try {
      const e = await importiereBilder(await f.text())
      const teile = [`${e.uebernommen} ${e.uebernommen === 1 ? 'Bild' : 'Bilder'} übernommen.`]
      if (e.unbekannt > 0) teile.push(`${e.unbekannt} übersprungen, weil es das Modell nicht gibt.`)
      if (e.ungueltig > 0) teile.push(`${e.ungueltig} übersprungen, weil das Bild kein lesbares PNG, JPEG oder WebP ist.`)
      setMeldung({ ok: e.uebernommen > 0, text: teile.join(' ') })
    } catch (e) {
      setMeldung({ ok: false, text: e instanceof Error ? e.message : 'Die Bilder konnten nicht gespeichert werden.' })
    }
    setLaeuft(false)
    void zaehle()
    if (datei.current) datei.current.value = ''
  }

  async function allesLoeschen() {
    if (!confirm(`Alle ${anzahl} eigenen Bilder von diesem Gerät löschen?`)) return
    try {
      await bilder.leere()
      setMeldung({ ok: true, text: 'Alle eigenen Bilder gelöscht.' })
    } catch {
      setMeldung({ ok: false, text: 'Die Bilder konnten nicht gelöscht werden.' })
    }
    void zaehle()
  }

  return (
    <section className="mt-12">
      <h2 className="font-medium">Eigene Bilder</h2>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Buchfotos zu den Modellen, {anzahl === 1 ? '1 Bild liegt' : `${anzahl} Bilder liegen`} auf diesem Gerät. Sie werden
        nicht hochgeladen, nicht abgeglichen und stehen nicht im Lernstand-Export. Ein Import ersetzt nur die Bilder, die in
        der Datei stehen.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" disabled={laeuft} onClick={() => datei.current?.click()} className={knopfPrimaer}>
          {laeuft ? 'Importiert …' : 'Bilddatei importieren'}
        </button>
        <button type="button" disabled={laeuft || anzahl === 0} onClick={() => void allesLoeschen()} className={knopfSekundaer}>
          Alle eigenen Bilder löschen
        </button>
        <input
          ref={datei}
          type="file"
          accept="application/json,.json"
          hidden
          aria-label="Bilddatei"
          onChange={(e) => void importStarten(e.target.files?.[0])}
        />
      </div>
      {meldung && (
        <p role="status" className={`mt-3 text-sm ${meldung.ok ? 'text-s3' : 'text-s1'}`}>
          {meldung.text}
        </p>
      )}
    </section>
  )
}
