import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { usePlan } from '../context/PlanContext.jsx'

const solid = 'inline-flex items-center gap-2 rounded-xl bg-raspberry px-4 py-2 font-semibold text-white hover:bg-raspberry-dark'
const outline = 'inline-flex items-center gap-2 rounded-xl border-2 border-raspberry-dark px-4 py-2 font-semibold text-raspberry-dark hover:bg-rose'

// Signed out: sends the visitor to sign in, then back here. Signed in: adds or removes the club.
export default function AddToPlanButton({ club }) {
  const { user } = useAuth()
  const { has, add, remove, error } = usePlan()
  const navigate = useNavigate()
  const location = useLocation()
  const [message, setMessage] = useState('')

  if (!user) {
    return (
      <button
        type="button"
        className={outline}
        onClick={() => navigate('/login', { state: { from: location.pathname + location.search } })}
      >
        Sign in to add<span className="sr-only"> {club.name} to your plan</span>
      </button>
    )
  }

  const inPlan = has(club.id)

  function toggle() {
    if (inPlan) {
      remove(club.id)
      setMessage(`${club.name} was removed from your plan.`)
    } else {
      add(club.id)
      setMessage(`${club.name} was added to your plan.`)
    }
  }

  return (
    <>
      <button type="button" onClick={toggle} className={inPlan ? outline : solid}>
        {inPlan ? <Check aria-hidden="true" size={18} /> : <Plus aria-hidden="true" size={18} />}
        {inPlan ? 'Remove from plan' : 'Add to plan'}
        <span className="sr-only">: {club.name}</span>
      </button>
      <span role="status" className="sr-only">{message}</span>
      {error?.id === club.id && <span role="alert" className="mt-1 block text-sm font-semibold text-brick">{error.message}</span>}
    </>
  )
}
