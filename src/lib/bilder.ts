import { findeModell } from './content'
import { erstelleLokal } from './lokal'

/** Eigene Bilder zu Modellen (Buchfotos, Scans) als data:-URL. Sie bleiben auf
 *  diesem Gerät: kein Sync, kein Hochladen, nicht im Lernstand-Export. */
export const bilder = erstelleLokal<string>('bilder')

const ERLAUBT = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/
/** Fotos direkt aus der Kamera sind viel größer, als man zum Lernen braucht. */
const MAX_KANTE = 2400

function ladeBild(src: string): Promise<HTMLImageElement> {
  return new Promise((ok, fehler) => {
    const b = new Image()
    b.onload = () => (b.naturalWidth > 0 ? ok(b) : fehler(new Error('leer')))
    b.onerror = () => fehler(new Error('Bild nicht lesbar'))
    b.src = src
  })
}

/** Bittet den Browser, die Daten nicht von selbst zu löschen. */
async function dauerhaft() {
  try {
    if (!(await navigator.storage.persisted())) await navigator.storage.persist()
  } catch {
    // Ältere Browser kennen das nicht.
  }
}

function alsDatenUrl(datei: Blob): Promise<string> {
  return new Promise((ok, fehler) => {
    const r = new FileReader()
    r.onload = () => ok(r.result as string)
    r.onerror = () => fehler(r.error)
    r.readAsDataURL(datei)
  })
}

export async function setzeBild(id: string, datei: File) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(datei.type)) throw new Error('Nur PNG, JPEG oder WebP.')
  let url = await alsDatenUrl(datei)
  let b: HTMLImageElement
  try {
    b = await ladeBild(url)
  } catch {
    throw new Error('Das Bild ist beschädigt oder nicht lesbar.')
  }
  const kante = Math.max(b.naturalWidth, b.naturalHeight)
  if (kante > MAX_KANTE) {
    const c = document.createElement('canvas')
    c.width = Math.round((b.naturalWidth * MAX_KANTE) / kante)
    c.height = Math.round((b.naturalHeight * MAX_KANTE) / kante)
    const ctx = c.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.drawImage(b, 0, 0, c.width, c.height)
      url = c.toDataURL('image/jpeg', 0.9)
    }
  }
  await dauerhaft()
  await bilder.setze({ [id]: url })
}

export interface ImportErgebnis {
  uebernommen: number
  unbekannt: number
  ungueltig: number
}

/** Liest eine Bilddatei der Form { app, version, bilder: { "<modell-id>": "data:image/…" } }.
 *  Ersetzt nur die Bilder, die in der Datei stehen. */
export async function importiereBilder(text: string): Promise<ImportErgebnis> {
  let datei: unknown
  try {
    datei = JSON.parse(text)
  } catch {
    throw new Error('Die Datei ist kein gültiges JSON.')
  }
  const d = datei as { app?: unknown; version?: unknown; bilder?: unknown } | null
  if (d?.app !== 'abi-lernapp-bilder' || typeof d.bilder !== 'object' || !d.bilder || Array.isArray(d.bilder))
    throw new Error('Das ist keine Bilddatei der Abi Lernapp.')
  if (d.version !== 1) throw new Error('Diese Version der Bilddatei kennt die App nicht.')

  const gut: Record<string, string> = {}
  const ergebnis: ImportErgebnis = { uebernommen: 0, unbekannt: 0, ungueltig: 0 }
  for (const [id, url] of Object.entries(d.bilder)) {
    if (!findeModell(id)) {
      ergebnis.unbekannt++
      continue
    }
    if (typeof url !== 'string' || !ERLAUBT.test(url) || !(await ladeBild(url).then(() => true, () => false))) {
      ergebnis.ungueltig++
      continue
    }
    gut[id] = url
    ergebnis.uebernommen++
  }
  if (ergebnis.uebernommen > 0) {
    await dauerhaft()
    await bilder.setze(gut)
  }
  return ergebnis
}
