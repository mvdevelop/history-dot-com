import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useRole } from '../hooks/useRole'
import { canManage, canReview } from '../lib/permissions'

interface ProtectedRouteProps {
  required: 'review' | 'manage'
}

export function ProtectedRoute({ required }: ProtectedRouteProps) {
  const { role } = useRole()
  const location = useLocation()
  const allowed = required === 'review' ? canReview(role) : canManage(role)

  if (!allowed) {
    return <Navigate to="/" replace state={{ from: location.pathname, reason: 'forbidden' }} />
  }

  return <Outlet />
}

