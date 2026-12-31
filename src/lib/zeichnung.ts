import { erstelleLokal } from './lokal'

/** Alle Längen sind Anteile der Blattbreite, auch die senkrechten. So bleibt die
 *  Zeichnung unverzerrt, egal wie groß das Blatt gerade angezeigt wird. */
export interface Strich {
  art: 'strich'
  farbe: string
  dicke: number
  /** x1, y1, x2, y2, … */
  punkte: number[]
}

export interface Beschriftung {
  art: 'text'
  farbe: string
  groesse: number
  /** Linke Kante und Mitte der Zeile. */
  x: number
  y: number
  text: string
}

export type Element = Strich | Beschriftung

export interface Zeichnung {
  v: 1
  /** Höhe des Blatts geteilt durch seine Breite. */
  format: number
  elemente: Element[]
  /** Zeitpunkt der letzten Änderung. */
  t: number
  /** Schon verglichen? Dann beginnt das nächste Zeichnen mit einem leeren Blatt. */
  fertig: boolean
}

/** Pro Modell die letzte Zeichnung, nur auf diesem Gerät. */
export const zeichnungen = erstelleLokal<Zeichnung>('zeichnungen')

const SCHRIFT = '-apple-system, system-ui, sans-serif'

/** Malt Elemente auf ein Blatt, das `breite` Einheiten der Zeichenfläche breit ist. */
export function male(ctx: CanvasRenderingContext2D, elemente: readonly Element[], breite: number) {
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.textBaseline = 'middle'
  for (const e of elemente) {
    ctx.fillStyle = ctx.strokeStyle = e.farbe
    if (e.art === 'text') {
      ctx.font = `500 ${e.groesse * breite}px ${SCHRIFT}`
      ctx.fillText(e.text, e.x * breite, e.y * breite)
      continue
    }
    const p = e.punkte
    ctx.beginPath()
    if (p.length <= 2) {
      ctx.arc(p[0] * breite, p[1] * breite, (e.dicke * breite) / 2, 0, 2 * Math.PI)
      ctx.fill()
      continue
    }
    ctx.lineWidth = e.dicke * breite
    ctx.moveTo(p[0] * breite, p[1] * breite)
    // Kurven durch die Mitten zweier Punkte, damit schnelle Striche nicht eckig werden.
    for (let i = 2; i < p.length - 2; i += 2) {
      ctx.quadraticCurveTo(p[i] * breite, p[i + 1] * breite, ((p[i] + p[i + 2]) / 2) * breite, ((p[i + 1] + p[i + 3]) / 2) * breite)
    }
    ctx.lineTo(p[p.length - 2] * breite, p[p.length - 1] * breite)
    ctx.stroke()
  }
}

/** Stellt eine Zeichenfläche auf ihre Größe in Gerätepixeln ein und leert sie. */
export function leereFlaeche(canvas: HTMLCanvasElement, breite: number, hoehe: number): CanvasRenderingContext2D | null {
  const dpr = window.devicePixelRatio || 1
  const [w, h] = [Math.round(breite * dpr), Math.round(hoehe * dpr)]
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx?.clearRect(0, 0, w, h)
  return ctx
}

let messen: CanvasRenderingContext2D | null = null

export function textBreite(e: Beschriftung): number {
  messen ??= document.createElement('canvas').getContext('2d')
  if (!messen) return e.text.length * e.groesse * 0.5
  messen.font = `500 100px ${SCHRIFT}`
  return (messen.measureText(e.text).width * e.groesse) / 100
}

function abstandZurStrecke(x: number, y: number, ax: number, ay: number, bx: number, by: number) {
  const [dx, dy] = [bx - ax, by - ay]
  const laenge2 = dx * dx + dy * dy
  const t = laenge2 === 0 ? 0 : Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / laenge2))
  return Math.hypot(x - ax - t * dx, y - ay - t * dy)
}

/** Liegt die Stelle auf dem Element oder höchstens `rand` daneben? */
export function trifft(e: Element, x: number, y: number, rand: number): boolean {
  if (e.art === 'text') {
    return x >= e.x - rand && x <= e.x + textBreite(e) + rand && Math.abs(y - e.y) <= e.groesse * 0.6 + rand
  }
  const p = e.punkte
  const r = rand + e.dicke / 2
  if (p.length <= 2) return Math.hypot(x - p[0], y - p[1]) <= r
  for (let i = 0; i < p.length - 2; i += 2) {
    if (abstandZurStrecke(x, y, p[i], p[i + 1], p[i + 2], p[i + 3]) <= r) return true
  }
  return false
}
