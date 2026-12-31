import { useEffect, useSyncExternalStore } from 'react'

/** Speicher in IndexedDB für alles, was nur auf diesem Gerät bleibt: eigene
 *  Bilder und Zeichnungen. Bewusst getrennt von `store.ts`, damit weder Sync
 *  noch Lernstand-Export etwas davon mitbekommen. Schlüssel ist die Modell-ID. */

const DB = 'abi-lernapp-lokal'
const TABELLEN = ['bilder', 'zeichnungen'] as const
type Tabelle = (typeof TABELLEN)[number]

let offeneDb: Promise<IDBDatabase> | null = null

function oeffne(): Promise<IDBDatabase> {
  offeneDb ??= new Promise<IDBDatabase>((ok, fehler) => {
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => {
      for (const t of TABELLEN) if (!r.result.objectStoreNames.contains(t)) r.result.createObjectStore(t)
    }
    r.onsuccess = () => {
      const db = r.result
      // iOS trennt die Verbindung manchmal, wenn die App im Hintergrund war.
      db.onclose = () => (offeneDb = null)
      db.onversionchange = () => {
        db.close()
        offeneDb = null
      }
      ok(db)
    }
    r.onerror = () => fehler(r.error)
  }).catch((e) => {
    offeneDb = null
    throw e
  })
  return offeneDb
}

async function ausfuehren<T>(tabelle: Tabelle, modus: IDBTransactionMode, tu: (s: IDBObjectStore) => IDBRequest<T> | void, zweiter = false): Promise<T | undefined> {
  const db = await oeffne()
  let tx: IDBTransaction
  try {
    tx = db.transaction(tabelle, modus)
  } catch (e) {
    // Verbindung war schon zu: einmal neu öffnen.
    if (zweiter) throw e
    offeneDb = null
    return ausfuehren(tabelle, modus, tu, true)
  }
  return new Promise((ok, fehler) => {
    const r = tu(tx.objectStore(tabelle))
    tx.oncomplete = () => ok(r ? r.result : undefined)
    tx.onerror = () => fehler(tx.error)
    tx.onabort = () => fehler(tx.error ?? new Error('Speichern abgebrochen'))
  })
}

export function erstelleLokal<T>(tabelle: Tabelle) {
  /** undefined = noch nicht gelesen, null = nichts vorhanden. */
  const stand = new Map<string, T | null>()
  const hoerer = new Set<() => void>()
  const melde = () => hoerer.forEach((f) => f())
  const abonnieren = (f: () => void) => {
    hoerer.add(f)
    return () => hoerer.delete(f)
  }

  async function lade(id: string) {
    let wert: T | null = null
    try {
      wert = (await ausfuehren<T>(tabelle, 'readonly', (s) => s.get(id) as IDBRequest<T>)) ?? null
    } catch {
      // Ohne IndexedDB (z. B. privates Fenster) gibt es eben nichts.
    }
    // Inzwischen kann etwas gespeichert worden sein, das ist dann neuer.
    if (!stand.has(id)) {
      stand.set(id, wert)
      melde()
    }
  }

  return {
    get: (id: string): T | null | undefined => stand.get(id),
    use(id: string): T | null | undefined {
      useEffect(() => {
        if (!stand.has(id)) void lade(id)
      }, [id])
      return useSyncExternalStore(abonnieren, () => stand.get(id))
    },
    /** Schreibt alle Einträge in einem Rutsch: entweder alle oder keinen. */
    async setze(eintraege: Record<string, T>) {
      await ausfuehren(tabelle, 'readwrite', (s) => {
        for (const [id, wert] of Object.entries(eintraege)) s.put(wert, id)
      })
      for (const [id, wert] of Object.entries(eintraege)) stand.set(id, wert)
      melde()
    },
    async entferne(id: string) {
      await ausfuehren(tabelle, 'readwrite', (s) => void s.delete(id))
      stand.set(id, null)
      melde()
    },
    async leere() {
      await ausfuehren(tabelle, 'readwrite', (s) => void s.clear())
      for (const id of stand.keys()) stand.set(id, null)
      melde()
    },
    anzahl: async () => (await ausfuehren<number>(tabelle, 'readonly', (s) => s.count())) ?? 0,
  }
}
