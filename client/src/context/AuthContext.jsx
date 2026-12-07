import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getSessionUser, loginUser, registerUser, signOut, validateRegistration } from '../lib/auth.js'
import { ApiError, USE_BACKEND, api } from '../lib/api.js'

const AuthContext = createContext(null)

// Backend mode: the server checks the password and keeps the session in a cookie.
async function backendRegister(values) {
  const errors = validateRegistration(values) // quick checks first, including "passwords match"
  if (Object.keys(errors).length > 0) return { ok: false, errors }
  try {
    const data = await api('/auth/register', {
      method: 'POST',
      body: { username: values.username.trim(), password: values.password },
    })
    return { ok: true, user: data.user }
  } catch (error) {
    if (error instanceof ApiError && Object.keys(error.fields).length > 0) return { ok: false, errors: error.fields }
    return { ok: false, formError: error.message }
  }
}

async function backendLogin({ username, password }) {
  if (!username.trim() || !password) return { ok: false, formError: 'Enter your nickname and password.' }
  try {
    const data = await api('/auth/login', { method: 'POST', body: { username: username.trim(), password } })
    return { ok: true, user: data.user }
  } catch (error) {
    return { ok: false, formError: error.message }
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (USE_BACKEND ? null : getSessionUser()))
  // In backend mode we first ask the server "who am I?", so "ready" says when we know
  const [ready, setReady] = useState(!USE_BACKEND)

  useEffect(() => {
    if (!USE_BACKEND) return
    let cancelled = false
    api('/auth/me')
      .then((data) => !cancelled && setUser(data.user))
      .catch(() => !cancelled && setUser(null))
      .finally(() => !cancelled && setReady(true))
    return () => {
      cancelled = true
    }
  }, [])

  const register = useCallback(async (values) => {
    const result = await (USE_BACKEND ? backendRegister(values) : registerUser(values))
    if (result.ok) setUser(result.user)
    return result
  }, [])

  const login = useCallback(async (values) => {
    const result = await (USE_BACKEND ? backendLogin(values) : loginUser(values))
    if (result.ok) setUser(result.user)
    return result
  }, [])

  const logout = useCallback(async () => {
    if (USE_BACKEND) {
      try {
        await api('/auth/logout', { method: 'POST' })
      } catch {
        /* we sign out on this screen either way */
      }
    } else {
      signOut()
    }
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, ready, register, login, logout }), [user, ready, register, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
