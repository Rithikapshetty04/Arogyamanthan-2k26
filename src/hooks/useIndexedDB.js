import { useEffect, useState } from 'react'
import { openDB } from 'idb'

export function useIndexedDB() {
  const [dbReady, setDbReady] = useState(false)

  useEffect(() => {
    const init = async () => {
      await openDB('mediverse-db', 1, {
        upgrade(db) {
          if (!db.objectStoreNames.contains('health-records')) {
            db.createObjectStore('health-records', { keyPath: 'id' })
          }
          if (!db.objectStoreNames.contains('reminders')) {
            db.createObjectStore('reminders', { keyPath: 'id' })
          }
        },
      })
      setDbReady(true)
    }

    init()
  }, [])

  return { dbReady }
}
