import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import { loadPlan, savePlan } from '../lib/plan.js'
import { USE_BACKEND, api } from '../lib/api.js'

const PlanContext = createContext(null)
export const MAX_PLAN = 8

export function PlanProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [ids, setIds] = useState(() => (!USE_BACKEND && userId ? loadPlan(userId) : []))
  const [error, setError] = useState(null) // { id, message }

  // Each account has its own plan. Backend mode: it is loaded from the server.
  useEffect(() => {
    setError(null)
    if (!userId) {
      setIds([])
      return
    }
    if (!USE_BACKEND) {
      setIds(loadPlan(userId))
      return
    }
    let cancelled = false
    api('/plan')
      .then((data) => !cancelled && setIds(data.clubIds))
      .catch(() => {
        if (cancelled) return
        setIds([])
        setError({ id: null, message: 'We could not load your plan. Please try again.' })
      })
    return () => {
      cancelled = true
    }
  }, [userId])

  // Shows the change at once, then saves it. If saving fails, the change is undone.
  const save = useCallback(
    async (next, clubId) => {
      const previous = ids
      setIds(next)
      setError(null)
      if (!userId) return
      if (!USE_BACKEND) {
        savePlan(userId, next)
        return
      }
      try {
        const data = await api('/plan', { method: 'PUT', body: { clubIds: next } })
        setIds(data.clubIds)
      } catch (err) {
        setIds(previous)
        setError({ id: clubId, message: err.message || 'We could not save your plan. Please try again.' })
      }
    },
    [ids, userId],
  )

  const add = useCallback(
    (id) => {
      if (!userId || ids.includes(id)) return
      if (ids.length >= MAX_PLAN) {
        setError({ id, message: `You can keep up to ${MAX_PLAN} clubs in a plan.` })
        return
      }
      save([...ids, id], id)
    },
    [userId, ids, save],
  )
  const remove = useCallback((id) => save(ids.filter((x) => x !== id), id), [ids, save])
  const clear = useCallback(() => save([], null), [save])
  const has = useCallback((id) => ids.includes(id), [ids])

  const value = useMemo(() => ({ ids, error, add, remove, clear, has }), [ids, error, add, remove, clear, has])
  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>
}

export function usePlan() {
  const context = useContext(PlanContext)
  if (!context) throw new Error('usePlan must be used inside PlanProvider')
  return context
}
