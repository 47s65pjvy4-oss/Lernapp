import { useEffect } from 'react'
import { datumVon, GERAET } from './log'
import { erstelleStore } from './store'

/** Stoppuhr für die Statistik: wie lange Karteikarten oder
 *  Übungsaufgaben offen waren, in ms.
 *  Ein Eintrag pro Tag, Gerät und Fach (Schlüssel „Datum|Gerät|Fach“). Jedes
 *  Gerät schreibt nur seine eigenen Einträge, deshalb wachsen sie nur und der
 *  Abgleich kann den größeren Wert nehmen. */
export type Zeiten = Record<string, number>

export const zeitStore = erstelleStore<Zeiten>('abi-lernapp:stoppuhr:v1', {})
export const useZeiten = zeitStore.use

/** So oft wird zwischengespeichert; mehr geht bei einem Absturz nicht verloren. */
const TAKT = 5_000
/** Größere Lücken entstehen nur, wenn das Gerät geschlafen hat. Sie zählen nicht. */
const MAX_LUECKE = 3 * TAKT

/** Läuft, solange `aktiv` gilt und die App sichtbar ist. */
export function useStoppuhr(fach: string, aktiv: boolean) {
  useEffect(() => {
    if (!aktiv) return
    /** Beginn des noch nicht verbuchten Abschnitts, null = angehalten. */
    let seit: number | null = null

    /** `abgleichen` nur beim Anhalten, sonst würde jeder Takt den Sync anstoßen. */
    function verbuche(abgleichen: boolean) {
      if (seit === null) return
      const jetzt = Date.now()
      const ms = jetzt - seit
      seit = jetzt
      const zaehlt = ms > 0 && ms <= MAX_LUECKE
      if (!zaehlt && !abgleichen) return
      const key = `${datumVon(jetzt)}|${GERAET}|${fach}`
      const alt = zeitStore.get()
      const neu = zaehlt ? { ...alt, [key]: (alt[key] ?? 0) + ms } : alt
      if (abgleichen) zeitStore.setze(neu)
      else zeitStore.ersetze(neu)
    }
    function anhalten() {
      verbuche(true)
      seit = null
    }
    function sichtbarkeit() {
      if (document.visibilityState === 'hidden') anhalten()
      else seit ??= Date.now()
    }

    sichtbarkeit()
    const takt = setInterval(() => verbuche(false), TAKT)
    document.addEventListener('visibilitychange', sichtbarkeit)
    window.addEventListener('pagehide', anhalten)
    window.addEventListener('pageshow', sichtbarkeit)
    return () => {
      clearInterval(takt)
      document.removeEventListener('visibilitychange', sichtbarkeit)
      window.removeEventListener('pagehide', anhalten)
      window.removeEventListener('pageshow', sichtbarkeit)
      anhalten()
    }
  }, [fach, aktiv])
}

/** Lernzeit pro Datum für ein Fach, alle Geräte zusammengezählt. */
export function zeitProTag(zeiten: Zeiten, fach: string): Record<string, number> {
  const aus: Record<string, number> = {}
  for (const [key, ms] of Object.entries(zeiten)) {
    const [datum, , f] = key.split('|')
    if (f === fach) aus[datum] = (aus[datum] ?? 0) + ms
  }
  return aus
}

/** 3 723 000 ms → „1:02:03“ */
export function alsUhr(ms: number): string {
  const s = Math.floor(ms / 1000)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`
}
