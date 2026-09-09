import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ContentSection } from './ContentSection'
import { contents } from '../test/fixtures'

vi.mock('../hooks/useContent', () => ({
  useContent: () => ({
    contents,
    loading: false,
    error: null,
    refetch: vi.fn(),
  }),
}))

function renderSection(query = '') {
  return render(
    <MemoryRouter>
      <ContentSection query={query} />
    </MemoryRouter>,
  )
}

describe('ContentSection', () => {
  it('renderiza os cards de conteúdo', () => {
    renderSection()
    expect(screen.getByText('Conteúdo Histórico')).toBeInTheDocument()
    expect(screen.getByText('Revolução Francesa')).toBeInTheDocument()
    expect(screen.getByText('Império Romano')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ver detalhes de Revolução Francesa/i })).toHaveAttribute(
      'href',
      '/content/1',
    )
  })

  it('filtra os cards quando há query', () => {
    renderSection('romano')
    expect(screen.getByText('Império Romano')).toBeInTheDocument()
    expect(screen.queryByText('Revolução Francesa')).not.toBeInTheDocument()
    // Contagem de resultados (texto dividido em múltiplos <span>)
    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toHaveTextContent('1')
    expect(heading).toHaveTextContent('resultado para')
    expect(heading).toHaveTextContent('romano')
  })

  it('mostra estado vazio quando não há match', () => {
    renderSection('marciano')
    expect(screen.getByText(/Nenhum resultado encontrado/)).toBeInTheDocument()
  })
})