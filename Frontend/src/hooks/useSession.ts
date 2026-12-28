import { useCallback, useEffect, useState } from 'react'
import { mockAuth } from '../lib/mockApi'

export interface UseSessionResult {
  session: { user: { email: string } } | null
  loading: boolean
  signOut: () => Promise<void>
}

export function useSession(): UseSessionResult {
  const [session, setSession] = useState<UseSessionResult['session']>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setSession(mockAuth.getSession() ? { user: { email: 'mock@history.local' } } : null)
    setLoading(false)
  }, [])

  const signOut = useCallback(async () => {
    mockAuth.signOut()
    setSession(null)
  }, [])

  return { session, loading, signOut }
}
