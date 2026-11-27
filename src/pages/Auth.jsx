import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'
import { useAuth } from '../context/AuthContext.jsx'
import { MIN_PASSWORD } from '../lib/auth.js'

const fieldClass = 'w-full rounded-xl border border-cocoa/30 bg-white px-3 py-2.5 text-cocoa'
const labelClass = 'mb-1 block text-sm font-semibold'

// One file for both pages: /login and /register use this component with a different "mode".
export default function Auth({ mode }) {
  const isRegister = mode === 'register'
  usePageTitle(`${isRegister ? 'Register' : 'Sign in'} | AfterClass Kigali`)

  const { user, login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/clubs'

  const [values, setValues] = useState({ username: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const errorRef = useRef(null)

  // Switching between the two pages clears old messages and passwords
  useEffect(() => {
    setErrors({})
    setFormError('')
    setValues((v) => ({ ...v, password: '', confirm: '' }))
  }, [mode])

  // Once signed in (or if already signed in), go to where the visitor came from
  useEffect(() => {
    if (user) navigate(from, { replace: true })
  }, [user, from, navigate])

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setErrors({})
    setFormError('')

    const result = isRegister ? await register(values) : await login(values)
    setBusy(false)

    if (!result.ok) {
      setErrors(result.errors ?? {})
      setFormError(result.formError ?? '')
      // Keep the nickname, clear the passwords, and move focus to the problem
      setValues((v) => ({ ...v, password: '', confirm: '' }))
      setTimeout(() => errorRef.current?.focus(), 0)
    }
  }

  const errorList = [...Object.values(errors), formError].filter(Boolean)

  return (
    <div className="mx-auto max-w-xl px-4 pb-4 pt-4 md:px-6">
      <h1 className="text-4xl font-semibold md:text-5xl">{isRegister ? 'Create an account' : 'Sign in'}</h1>
      <p className="mt-3 text-lg">
        {isRegister
          ? 'An account lets you build and keep your weekly club plan.'
          : 'Sign in to open your weekly club plan.'}
      </p>

      <p className="mt-4 rounded-2xl bg-butter p-4 text-sm text-cocoa">
        This is a sample sign-in. Accounts are saved in this browser only, nothing is sent to a server, and we ask for
        no email or real name. Please choose a password that you do not use anywhere else.
      </p>

      {errorList.length > 0 && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="mt-4 rounded-2xl border-2 border-brick bg-white p-4 text-brick focus:outline-none"
        >
          <p className="font-semibold">Please fix the following:</p>
          <ul className="mt-1 list-disc pl-5">
            {errorList.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4 rounded-2xl border border-rose bg-white p-5">
        <div>
          <label htmlFor="a-username" className={labelClass}>Nickname</label>
          <input
            id="a-username"
            type="text"
            value={values.username}
            onChange={(e) => setField('username', e.target.value)}
            autoComplete="username"
            maxLength={20}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={isRegister ? 'a-username-help' : undefined}
            className={fieldClass}
          />
          {isRegister && (
            <p id="a-username-help" className="mt-1 text-sm">
              3 to 20 letters, numbers, dashes, or underscores. Please do not use your real name.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="a-password" className={labelClass}>Password</label>
          <input
            id="a-password"
            type={showPassword ? 'text' : 'password'}
            value={values.password}
            onChange={(e) => setField('password', e.target.value)}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={isRegister ? 'a-password-help' : undefined}
            className={fieldClass}
          />
          {isRegister && (
            <p id="a-password-help" className="mt-1 text-sm">At least {MIN_PASSWORD} characters.</p>
          )}
        </div>

        {isRegister && (
          <div>
            <label htmlFor="a-confirm" className={labelClass}>Confirm password</label>
            <input
              id="a-confirm"
              type={showPassword ? 'text' : 'password'}
              value={values.confirm}
              onChange={(e) => setField('confirm', e.target.value)}
              autoComplete="new-password"
              aria-invalid={Boolean(errors.confirm)}
              className={fieldClass}
            />
          </div>
        )}

        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} className="h-4 w-4 accent-raspberry" />
          Show password
        </label>

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-raspberry px-6 py-3 font-semibold text-white hover:bg-raspberry-dark disabled:opacity-60"
        >
          {busy ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 text-lg">
        {isRegister ? 'Already have an account? ' : 'New here? '}
        <Link
          to={isRegister ? '/login' : '/register'}
          state={location.state}
          className="font-semibold text-raspberry-dark underline underline-offset-4"
        >
          {isRegister ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </div>
  )
}
