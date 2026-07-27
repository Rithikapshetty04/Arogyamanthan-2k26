import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getPendingQueue, savePendingQueue } from '../services/offlineStorage'

const OfflineContext = createContext(null)

export function OfflineProvider({ children }) {
  const [isOffline, setIsOffline] = useState(!navigator.onLine)
  const [pendingQueue, setPendingQueue] = useState([])

  useEffect(() => {
    const syncState = () => setIsOffline(!navigator.onLine)
    window.addEventListener('online', syncState)
    window.addEventListener('offline', syncState)
    getPendingQueue().then(setPendingQueue)
    return () => {
      window.removeEventListener('online', syncState)
      window.removeEventListener('offline', syncState)
    }
  }, [])

  useEffect(() => {
    savePendingQueue(pendingQueue)
  }, [pendingQueue])

  const value = useMemo(() => ({
    isOffline,
    setIsOffline,
    pendingQueue,
    setPendingQueue,
  }), [isOffline, pendingQueue])

  return <OfflineContext.Provider value={value}>{children}</OfflineContext.Provider>
}

export function useOffline() {
  return useContext(OfflineContext)
}
