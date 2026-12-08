import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadClubs, validateClubs,ClubsError } from '../lib/clubsData.js'

const ClubsContext = createContext(null)

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Development only: add ?simulate=slow, error, empty, or broken to the address
// to see each state without editing any file. It does nothing in a production build.
async function load() {
  const mode = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('simulate') : null
  if (mode === 'error') throw new ClubsError('network', 'Simulated failure')
  if (mode === 'empty') return validateClubs([])
  if (mode === 'slow') await wait(2500)
  const result = await loadClubs()
  if (mode === 'broken') {
    const broken = [{ id: 'club-x1', activity: 'art' }, { id: 'club-x2', name: 'Bad activity', activity: 'zzz' }, { ...result.clubs[0] }]
    return validateClubs([...result.clubs, ...broken])
  }
  return result
}

export function ClubsProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', clubs: [], skipped: [], error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setState((s) => ({ ...s, status: 'loading', error: null }))
    load()
      .then((result) => {
        if (cancelled) return
        if (import.meta.env.DEV && result.skipped.length > 0) console.warn('Club records skipped:', result.skipped)
        setState({ status: 'ready', clubs: result.clubs, skipped: result.skipped, error: null })
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', clubs: [], skipped: [], error })
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const reload = useCallback(() => setAttempt((a) => a + 1), [])
  const value = useMemo(() => ({ ...state, reload }), [state, reload])
  return <ClubsContext.Provider value={value}>{children}</ClubsContext.Provider>
}

export function useClubs() {
  const context = useContext(ClubsContext)
  if (!context) throw new Error('useClubs must be used inside ClubsProvider')
  return context
}
