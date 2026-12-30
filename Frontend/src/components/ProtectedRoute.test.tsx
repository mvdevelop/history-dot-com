import { beforeEach, describe, expect, it, vi } from 'vitest'

let currentRole = 'visitor'
vi.mock('../hooks/useRole', () => ({ useRole: () => ({ role: currentRole, setRole: vi.fn() }) }))
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'

function renderGuard(role: string, required: 'review' | 'manage') {
  currentRole = role
  return render(
    <MemoryRouter initialEntries={['/protected']}>
      <Routes>
        <Route element={<ProtectedRoute required={required} />}>
          <Route path="/protected" element={<p>conteúdo protegido</p>} />
        </Route>
        <Route path="/" element={<p>início</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('ProtectedRoute', () => {
  beforeEach(() => { currentRole = 'visitor' })
  it('permite revisores na fila de revisão', () => {
    renderGuard('reviewer', 'review')
    expect(screen.getByText('conteúdo protegido')).toBeInTheDocument()
  })

  it('redireciona visitantes sem permissão', () => {
    renderGuard('visitor', 'review')
    expect(screen.getByText('início')).toBeInTheDocument()
    expect(screen.queryByText('conteúdo protegido')).not.toBeInTheDocument()
  })

  it('permite gestão somente para administradores', () => {
    renderGuard('reviewer', 'manage')
    expect(screen.getByText('início')).toBeInTheDocument()

    renderGuard('admin', 'manage')
    expect(screen.getByText('conteúdo protegido')).toBeInTheDocument()
  })
})
