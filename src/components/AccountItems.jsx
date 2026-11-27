import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { usePlan } from '../context/PlanContext.jsx'

// Extra items for the navigation list: My plan, and Sign in / Register or the signed-in nickname.
export default function AccountItems({ onNavigate }) {
  const { user, logout } = useAuth()
  const { ids } = usePlan()

  const linkClass = ({ isActive }) =>
    [
      'block rounded-lg px-4 py-2 font-semibold transition-colors',
      isActive ? 'bg-rose underline decoration-raspberry decoration-4 underline-offset-8' : 'hover:bg-rose',
    ].join(' ')

  return (
    <>
      <li>
        <NavLink to="/plan" className={linkClass} onClick={onNavigate}>
          My plan{user && ids.length > 0 ? ` (${ids.length})` : ''}
        </NavLink>
      </li>
      {user ? (
        <>
          <li className="px-4 py-2 font-semibold">Hi, {user.username}</li>
          <li>
            <button
              type="button"
              onClick={() => {
                logout()
                onNavigate?.()
              }}
              className="block w-full rounded-lg border-2 border-cocoa px-4 py-2 text-left font-semibold hover:bg-rose md:w-auto md:text-center"
            >
              Sign out
            </button>
          </li>
        </>
      ) : (
        <>
          <li>
            <NavLink to="/login" className={linkClass} onClick={onNavigate}>Sign in</NavLink>
          </li>
          <li>
            <Link
              to="/register"
              onClick={onNavigate}
              className="block rounded-lg bg-raspberry px-4 py-2 text-center font-semibold text-white hover:bg-raspberry-dark"
            >
              Register
            </Link>
          </li>
        </>
      )}
    </>
  )
}
