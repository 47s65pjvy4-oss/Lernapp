import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const MAX_ZOOM = 6
const begrenzt = (z: number) => Math.min(MAX_ZOOM, Math.max(1, z))
const knopf =
  'grid size-11 cursor-pointer place-items-center rounded-full border border-black/15 bg-white text-xl leading-none text-black shadow-md disabled:cursor-default disabled:text-black/30'

/** Aufgabenbild in voller Breite. Antippen öffnet es bildschirmfüllend und zoombar. */
export function BildGross({ pfad, className = 'my-4' }: { pfad?: string; className?: string }) {
  if (!pfad) return null
  return <BildQuelle src={`${import.meta.env.BASE_URL}assets/${pfad}`} className={className} />
}

/** Wie BildGross, aber mit fertiger Adresse (z. B. data:-URL eines eigenen Bildes). */
export function BildQuelle({ src, className = 'my-4' }: { src: string; className?: string }) {
  const [offen, setOffen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOffen(true)}
        aria-label="Bild vergrößern"
        className={`block w-full cursor-zoom-in rounded-xl bg-white p-2 ${className}`}
      >
        <img src={src} alt="" className="block h-auto w-full" />
      </button>
      {offen && <Vollbild src={src} onZu={() => setOffen(false)} />}
    </>
  )
}

function Vollbild({ src, onZu }: { src: string; onZu: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const flaeche = useRef<HTMLDivElement>(null)
  const bild = useRef<HTMLImageElement>(null)
  const zoomRef = useRef(1)
  /** Bildpunkt (Anteil 0–1), der beim Zoomen an der Bildschirmstelle x/y bleiben soll. */
  const anker = useRef<{ fx: number; fy: number; x: number; y: number } | null>(null)
  const [zoom, setZoom] = useState(1)
  /** Breite, bei der das ganze Bild auf den Bildschirm passt. */
  const [passend, setPassend] = useState(0)

  function zoome(neu: number, x?: number, y?: number) {
    const f = flaeche.current
    const b = bild.current
    if (!f || !b) return
    const r = b.getBoundingClientRect()
    const px = x ?? f.clientWidth / 2
    const py = y ?? f.clientHeight / 2
    anker.current = { fx: (px - r.left) / r.width, fy: (py - r.top) / r.height, x: px, y: py }
    zoomRef.current = begrenzt(neu)
    setZoom(zoomRef.current)
  }

  function einpassen() {
    const f = flaeche.current
    const b = bild.current
    if (!f || !b || !b.naturalWidth) return
    setPassend(Math.min(f.clientWidth, (f.clientHeight * b.naturalWidth) / b.naturalHeight))
  }

  useEffect(() => {
    const d = dialog.current
    if (d && !d.open) d.showModal()
    einpassen()
    window.addEventListener('resize', einpassen)
    return () => window.removeEventListener('resize', einpassen)
  }, [])

  useLayoutEffect(() => {
    const f = flaeche.current
    const a = anker.current
    if (!f || !bild.current || !a) return
    anker.current = null
    const r = bild.current.getBoundingClientRect()
    f.scrollLeft += r.left + a.fx * r.width - a.x
    f.scrollTop += r.top + a.fy * r.height - a.y
  }, [zoom])

  // Zwei-Finger-Zoom. React hängt touchmove passiv ein, deshalb hier von Hand.
  useEffect(() => {
    const f = flaeche.current
    if (!f) return
    let start: { abstand: number; zoom: number } | null = null
    const abstand = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)
    function beginn(e: TouchEvent) {
      start = e.touches.length === 2 ? { abstand: abstand(e.touches), zoom: zoomRef.current } : null
    }
    function bewegt(e: TouchEvent) {
      if (!start || e.touches.length !== 2) return
      e.preventDefault()
      const [a, b] = [e.touches[0], e.touches[1]]
      zoome((start.zoom * abstand(e.touches)) / start.abstand, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2)
    }
    f.addEventListener('touchstart', beginn, { passive: true })
    f.addEventListener('touchmove', bewegt, { passive: false })
    f.addEventListener('touchend', beginn, { passive: true })
    f.addEventListener('touchcancel', beginn, { passive: true })
    return () => {
      f.removeEventListener('touchstart', beginn)
      f.removeEventListener('touchmove', bewegt)
      f.removeEventListener('touchend', beginn)
      f.removeEventListener('touchcancel', beginn)
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      onClose={onZu}
      aria-label="Bild in groß"
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-white p-0"
    >
      <div
        ref={flaeche}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="flex size-full touch-pan-x touch-pan-y overflow-auto overscroll-contain"
      >
        <img
          ref={bild}
          src={src}
          alt=""
          draggable={false}
          onLoad={einpassen}
          onDoubleClick={(e) => zoome(zoomRef.current > 1 ? 1 : 2.5, e.clientX, e.clientY)}
          style={{ width: passend ? passend * zoom : '100%' }}
          className="m-auto block h-auto max-w-none shrink-0 select-none"
        />
      </div>
      <div className="absolute top-[calc(env(safe-area-inset-top)+0.75rem)] right-[calc(env(safe-area-inset-right)+0.75rem)] flex gap-2">
        <button type="button" className={knopf} aria-label="Verkleinern" disabled={zoom <= 1} onClick={() => zoome(zoomRef.current / 1.5)}>
          −
        </button>
        <button type="button" className={knopf} aria-label="Vergrößern" disabled={zoom >= MAX_ZOOM} onClick={() => zoome(zoomRef.current * 1.5)}>
          +
        </button>
        <button type="button" className={knopf} aria-label="Schließen" onClick={() => dialog.current?.close()}>
          ×
        </button>
      </div>
    </dialog>
  )
}
