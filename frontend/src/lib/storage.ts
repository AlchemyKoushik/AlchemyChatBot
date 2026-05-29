const STORAGE_KEY = 'alchemy-chatbot-session'

const getNavigationType = () => {
  if (typeof window === 'undefined' || typeof performance === 'undefined') {
    return null
  }

  const navigationEntries = performance.getEntriesByType('navigation')
  const firstEntry = navigationEntries[0] as PerformanceNavigationTiming | undefined
  return firstEntry?.type ?? null
}

export const loadSession = <T>(fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback
  }

  try {
    if (getNavigationType() === 'reload') {
      window.sessionStorage.removeItem(STORAGE_KEY)
      return fallback
    }

    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export const saveSession = <T>(value: T) => {
  if (typeof window === 'undefined') {
    return
  }

  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}
