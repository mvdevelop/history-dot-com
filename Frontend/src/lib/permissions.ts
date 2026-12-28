export type UserRole = 'visitor' | 'contributor' | 'reviewer' | 'admin'

export const roleLabels: Record<UserRole, string> = {
  visitor: 'Visitante',
  contributor: 'Colaborador',
  reviewer: 'Revisor',
  admin: 'Administrador',
}

export function canReview(role: UserRole): boolean {
  return role === 'reviewer' || role === 'admin'
}

export function canManage(role: UserRole): boolean {
  return role === 'admin'
}

export function canContribute(role: UserRole): boolean {
  return role !== 'visitor'
}
