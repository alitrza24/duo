import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import { useAuth } from './AuthProvider.jsx'
import { getAccountState } from '../../services/account/accountService.js'

const AccountContext = createContext(null)

export function AccountProvider({ children }) {
  const { user, session, isLoading: isAuthLoading } = useAuth()

  const [accountStatus, setAccountStatus] = useState(null)
  const [connectionStatus, setConnectionStatus] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [accountError, setAccountError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadAccountState() {
      if (isAuthLoading) {
        setIsLoading(true)
        return
      }

      if (!user || !session?.access_token) {
        setAccountStatus(null)
        setConnectionStatus(null)
        setAccountError(null)
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setAccountError(null)

      try {
        const data = await getAccountState(session.access_token)

        if (isMounted) {
          setAccountStatus(data.accountStatus)
          setConnectionStatus(data.connectionStatus)
        }
      } catch (error) {
        if (isMounted) {
          setAccountError(error)
          setAccountStatus(null)
          setConnectionStatus(null)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadAccountState()

    return () => {
      isMounted = false
    }
  }, [user, session, isAuthLoading])

  const value = {
    accountStatus,
    setAccountStatus,
    connectionStatus,
    setConnectionStatus,
    isLoading: isLoading || isAuthLoading,
    accountError,
  }

  return (
    <AccountContext.Provider value={value}>
      {children}
    </AccountContext.Provider>
  )
}

export function useAccount() {
  const context = useContext(AccountContext)

  if (!context) {
    throw new Error(
      'useAccount must be used inside AccountProvider.'
    )
  }

  return context
}