import { useCallback, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/** Merkt sich die besuchten Seiten dieses Tabs. So kann ein Zurück-Link im
 *  Browserverlauf wirklich zurückgehen, statt die Seite erneut anzuhängen –
 *  sonst führte die Zurück-Geste danach wieder in die eben verlassene Seite. */
const KEY = 'abi-lernapp:verlauf'

function lesen(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '[]') as string[]
  } catch {
    return []
  }
}

/** Seite ohne Nebensachen wie den offenen Tab eines Themas. */
function seitenSchluessel(pfad: string, suche: string): string {
  return `${pfad}|${new URLSearchParams(suche).get('bereich') ?? ''}`
}

/** Position im Verlauf, wie React Router sie in history.state ablegt. */
const position = () => (window.history.state as { idx?: number } | null)?.idx

/** Einmal in der App: führt den Verlauf mit und beginnt jede neue Seite oben. */
export function useSeitenwechsel() {
  const { pathname, search } = useLocation()
  const seite = seitenSchluessel(pathname, search)

  useEffect(() => {
    // Sonst stellt der Browser beim Zurückgehen die alte Scrollposition wieder her.
    window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [seite])

  useEffect(() => {
    const idx = position()
    if (idx === undefined) return
    const verlauf = lesen()
    verlauf[idx] = seite
    try {
      sessionStorage.setItem(KEY, JSON.stringify(verlauf))
    } catch {
      // egal
    }
  })
}

/** Geht zur letzten Stelle im Verlauf, an der `ziel` offen war. War es noch
 *  nicht offen (z. B. Thema über die Suche geöffnet), ersetzt es die Seite. */
export function useZurueck() {
  const navigate = useNavigate()
  return useCallback(
    (ziel: string) => {
      const [pfad, suche = ''] = ziel.split('?')
      const idx = position() ?? 0
      const treffer = lesen().slice(0, idx).lastIndexOf(seitenSchluessel(pfad, suche))
      if (treffer >= 0) navigate(treffer - idx)
      else navigate(ziel, { replace: true })
    },
    [navigate],
  )
}
