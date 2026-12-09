'use client'

import { useCallback, useSyncExternalStore } from 'react'

const EVENT = 'stored-change'

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(EVENT, onChange)
  }
}

function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

// A localStorage value that renders `fallback` on the server and during hydration.
export function useStored<T extends string>(key: string, fallback: T) {
  const value = useSyncExternalStore(
    subscribe,
    () => (read(key) as T | null) ?? fallback,
    () => fallback,
  )

  const set = useCallback(
    (next: T) => {
      try {
        localStorage.setItem(key, next)
      } catch {}
      window.dispatchEvent(new Event(EVENT))
    },
    [key],
  )

  return [value, set] as const
}
