import { FiWifiOff, FiRefreshCw } from 'react-icons/fi'
import { useOffline } from '../../context/OfflineContext'

export default function OfflineStatus() {
  const { isOffline } = useOffline()

  if (!isOffline) return null

  return (
    <div className="mb-4 flex items-center justify-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
      <FiWifiOff />
      <span>Offline mode active. Changes will sync when you reconnect.</span>
      <FiRefreshCw className="animate-spin" />
    </div>
  )
}
