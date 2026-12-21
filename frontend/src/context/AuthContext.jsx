import { useState } from 'react'
import { AuthContext } from './auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    try {
      if (!email || !password) {
        return { success: false, error: 'Email and password are required.' }
      }

      // TODO: Replace with Laravel Sanctum API call (e.g. POST /api/login)
      const authenticatedUser = { email, role: 'admin' }
      setUser(authenticatedUser)
      return { success: true, role: authenticatedUser.role }
    } catch {
      return { success: false, error: 'Unable to sign in. Please try again.' }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
