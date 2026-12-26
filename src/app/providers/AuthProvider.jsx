import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import {
  getSession,
  onSessionChange,
  signOut,
} from '../../services/auth/session.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [authError, setAuthError] = useState(null)

  useEffect(() => {
    let isMounted = true
    let unsubscribe = () => { }

    async function initializeAuth() {
      try {
        unsubscribe = onSessionChange((event, newSession) => {
          if (isMounted) {
            setSession(newSession)
          }
        })

        const currentSession = await getSession()

        if (isMounted) {
          setSession(currentSession)
        }
      } catch (error) {
        if (isMounted) {
          setAuthError(error)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    initializeAuth()

    return () => {
      isMounted = false
      unsubscribe()
    }
  }, [])

  async function logout() {
    setAuthError(null)

    try {
      await signOut()
    } catch (error) {
      setAuthError(error)
      throw error
    }
  }

  const value = {
    session,
    user: session?.user ?? null,
    isLoading,
    authError,
    isAuthenticated: Boolean(session),
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider.'
    )
  }

  return context
}