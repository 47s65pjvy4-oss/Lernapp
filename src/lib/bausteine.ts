import type { Fach, Thema } from '../types'

/** Gruppiert in Reihenfolge des ersten Auftretens. */
export function gruppiere<T>(liste: T[], schluessel: (x: T) => string): [string, T[]][] {
  const gruppen = new Map<string, T[]>()
  for (const x of liste) gruppen.set(schluessel(x), [...(gruppen.get(schluessel(x)) ?? []), x])
  return [...gruppen]
}

/** Bausteine eines Fachs: alle Themen mit demselben "bereich". */
export const bausteine = (fach: Fach): [string, Thema[]][] => gruppiere(fach.themen, (t) => t.bereich)

/** Als Suchparameter, damit sich die Adresse nicht mit /:fach/:thema überschneidet. */
export const bausteinUrl = (fachId: string, bereich: string) => `/${fachId}?bereich=${encodeURIComponent(bereich)}`
