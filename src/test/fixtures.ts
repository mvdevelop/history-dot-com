import { vi } from 'vitest'
import type { Content } from '../types/content'

export const contents: Content[] = [
  {
    id: 1,
    nome: 'Revolução Francesa',
    periodo: '1789-1799',
    imagem: '/img/franca.jpg',
    descricao: 'Queda da monarquia absoluta e ascensão da república.',
  },
  {
    id: 2,
    nome: 'Império Romano',
    periodo: '27 a.C. - 476 d.C.',
    imagem: '/img/roma.jpg',
    descricao: 'O maior império do Ocidente.',
  },
]

interface SelectResult {
  data: unknown
  error: unknown
}

/**
 * Mock da cadeia usada por `useContent`:
 * `from(...).select(...).order(...).abortSignal(...)`
 * Retorna a função `from` spy, que chamas de teste podem inspecionar.
 */
export function mockUseContentChain(result: SelectResult) {
  const abortSignal = vi.fn().mockResolvedValue(result)
  const order = vi.fn(() => ({ abortSignal }))
  const select = vi.fn(() => ({ order }))
  const from = vi.fn(() => ({ select }))
  return { from, order, abortSignal }
}

/**
 * Mock da cadeia usada por `useContentById`:
 * `from(...).select(...).eq(...).abortSignal(...).maybeSingle()`
 */
export function mockUseContentByIdChain(result: SelectResult) {
  const maybeSingle = vi.fn().mockResolvedValue(result)
  const abortSignal = vi.fn(() => ({ maybeSingle }))
  const eq = vi.fn(() => ({ abortSignal }))
  const select = vi.fn(() => ({ eq }))
  const from = vi.fn(() => ({ select }))
  return { from, eq, abortSignal, maybeSingle }
}