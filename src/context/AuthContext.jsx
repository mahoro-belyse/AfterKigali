import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { getSessionUser, loginUser, registerUser, signOut } from '../lib/auth.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSessionUser())

  const register = useCallback(async (values) => {
    const result = await registerUser(values)
    if (result.ok) setUser(result.user)
    return result
  }, [])

  const login = useCallback(async (values) => {
    const result = await loginUser(values)
    if (result.ok) setUser(result.user)
    return result
  }, [])

  const logout = useCallback(() => {
    signOut()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, register, login, logout }), [user, register, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
