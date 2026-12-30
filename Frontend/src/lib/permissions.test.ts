import { describe, expect, it } from 'vitest'
import { canContribute, canManage, canReview } from './permissions'

describe('permissions', () => {
  it('permite revisão para revisores e administradores', () => {
    expect(canReview('visitor')).toBe(false)
    expect(canReview('contributor')).toBe(false)
    expect(canReview('reviewer')).toBe(true)
    expect(canReview('admin')).toBe(true)
  })

  it('restringe gestão ao administrador', () => {
    expect(canManage('reviewer')).toBe(false)
    expect(canManage('admin')).toBe(true)
  })

  it('permite contribuição para qualquer papel autenticado', () => {
    expect(canContribute('visitor')).toBe(false)
    expect(canContribute('contributor')).toBe(true)
    expect(canContribute('reviewer')).toBe(true)
    expect(canContribute('admin')).toBe(true)
  })
})
