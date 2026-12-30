import { erstelleStore } from './store'

/** Richtung bei Karten mit Gegenrichtung (`umgekehrt`): vor, rück oder gemischt.
 *  In Englisch heißt „vor“ Englisch → Deutsch, sonst Begriff → Definition.
 *  Wird pro Fach gespeichert und bleibt auf dem Gerät. */
export type Richtung = 'vor' | 'rueck' | 'gemischt'

const stores = new Map<string, ReturnType<typeof neuerStore>>()

function neuerStore(fachId: string) {
  // Englisch behält den alten Schlüssel, damit die bisherige Einstellung erhalten bleibt.
  const key = fachId === 'englisch' ? 'abi-lernapp:richtung' : `abi-lernapp:richtung:${fachId}`
  return erstelleStore<Richtung>(key, 'vor', (r) => (r === 'rueck' || r === 'gemischt' ? r : 'vor'))
}

export function richtungStore(fachId: string) {
  let store = stores.get(fachId)
  if (!store) stores.set(fachId, (store = neuerStore(fachId)))
  return store
}
export const useRichtung = (fachId: string) => richtungStore(fachId).use()
export const setzeRichtung = (fachId: string, r: Richtung) => richtungStore(fachId).ersetze(r)

/** Ob die Karte in dieser Runde rückwärts gezeigt wird. Bei „gemischt“ ergibt sich
 *  die Richtung stabil aus Karte und Position, wechselt also nicht beim Neuzeichnen. */
export function istRueckwaerts(r: Richtung, kartenId: string, pos: number): boolean {
  if (r === 'vor') return false
  if (r === 'rueck') return true
  let h = pos * 31
  for (let i = 0; i < kartenId.length; i++) h = (h * 31 + kartenId.charCodeAt(i)) | 0
  return (h & 1) === 1
}
