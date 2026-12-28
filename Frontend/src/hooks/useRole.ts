import { useState } from 'react'
import type { UserRole } from '../lib/permissions'

const STORAGE_KEY = 'history.mock.role'

export function useRole() {
  const [role, setRoleState] = useState<UserRole>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved === 'reviewer' || saved === 'admin' || saved === 'contributor' ? saved : 'visitor'
    } catch { return 'visitor' }
  })

  function setRole(nextRole: UserRole) {
    setRoleState(nextRole)
    try { window.localStorage.setItem(STORAGE_KEY, nextRole) } catch { /* storage opcional */ }
  }

  return { role, setRole }
}
