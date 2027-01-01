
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
  const { user, isLoading: isAuthLoading } = useAuth()

  const [accountStatus, setAccountStatus] = useState(null)
  const [coupleId, setCoupleId] = useState(null)
  const [connectionStatus, setConnectionStatus] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [accountError, setAccountError] = useState(null)

  async function refreshAccountState() {
    setIsLoading(true)
    setAccountError(null)

    try {
      const data = await getAccountState()

      setAccountStatus(data.accountStatus)
      setCoupleId(data.coupleId)
      setConnectionStatus(null)

      return data
    } catch (error) {
      setAccountError(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    async function loadAccountState() {
      if (isAuthLoading) {
        setIsLoading(true)
        return
      }

      if (!user) {
        setAccountStatus(null)
        setCoupleId(null)
        setConnectionStatus(null)
        setAccountError(null)
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setAccountError(null)

      try {
        const data = await getAccountState()

        if (isMounted) {
          setAccountStatus(data.accountStatus)
          setCoupleId(data.coupleId)
          setConnectionStatus(null)
        }
      } catch (error) {
        if (isMounted) {
          setAccountError(error)
          setAccountStatus(null)
          setCoupleId(null)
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
  }, [user, isAuthLoading])

  const value = {
    accountStatus,
    setAccountStatus,
    coupleId,
    setCoupleId,
    connectionStatus,
    setConnectionStatus,
    isLoading: isLoading || isAuthLoading,
    accountError,
    refreshAccountState,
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
