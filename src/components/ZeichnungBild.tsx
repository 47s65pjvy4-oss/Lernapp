import { useEffect, useRef } from 'react'
import { leereFlaeche, male, type Zeichnung } from '../lib/zeichnung'

/** Fertige Zeichnung in voller Breite, scharf in jeder Größe. */
export function ZeichnungBild({ zeichnung: z, name }: { zeichnung: Zeichnung; name: string }) {
  const flaeche = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = flaeche.current
    if (!c) return
    const beobachter = new ResizeObserver(() => {
      const ctx = leereFlaeche(c, c.clientWidth, c.clientHeight)
      if (ctx) male(ctx, z.elemente, c.width)
    })
    beobachter.observe(c)
    return () => beobachter.disconnect()
  }, [z])
  return (
    <div className="rounded-xl border border-line bg-white p-2">
      <canvas ref={flaeche} role="img" aria-label={`Meine Zeichnung: ${name}`} className="block w-full" style={{ aspectRatio: `1 / ${z.format}` }} />
    </div>
  )
}
