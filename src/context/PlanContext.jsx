import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import { loadPlan, savePlan } from '../lib/plan.js'

const PlanContext = createContext(null)

export function PlanProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [ids, setIds] = useState(() => (userId ? loadPlan(userId) : []))

  // Each account has its own plan. Switching accounts loads that account's plan.
  useEffect(() => {
    setIds(userId ? loadPlan(userId) : [])
  }, [userId])

  const persist = useCallback(
    (next) => {
      setIds(next)
      if (userId) savePlan(userId, next)
    },
    [userId],
  )

  const add = useCallback((id) => {
    if (userId && !ids.includes(id)) persist([...ids, id])
  }, [userId, ids, persist])

  const remove = useCallback((id) => persist(ids.filter((x) => x !== id)), [ids, persist])
  const clear = useCallback(() => persist([]), [persist])
  const has = useCallback((id) => ids.includes(id), [ids])

  const value = useMemo(() => ({ ids, add, remove, clear, has }), [ids, add, remove, clear, has])
  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>
}

export function usePlan() {
  const context = useContext(PlanContext)
  if (!context) throw new Error('usePlan must be used inside PlanProvider')
  return context
}
