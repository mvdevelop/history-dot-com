import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useContent } from './useContent'
import { contents } from '../test/fixtures'

const MOCKED_API = vi.hoisted(() => ({ listContent: vi.fn() }))

vi.mock('../lib/mockApi', () => ({
  mockApi: MOCKED_API,
}))

describe('useContent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('carrega o conteúdo e marca loading como finalizado', async () => {
    MOCKED_API.listContent.mockResolvedValue(contents)

    const { result } = renderHook(() => useContent())

    expect(result.current.loading).toBe(true)

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.contents).toEqual(contents)
    expect(result.current.error).toBeNull()
    expect(MOCKED_API.listContent).toHaveBeenCalledTimes(1)
  })

  it('expõe o erro quando a query falha', async () => {
    MOCKED_API.listContent.mockRejectedValue(new Error('boom'))

    const { result } = renderHook(() => useContent())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toBe('boom')
    expect(result.current.contents).toEqual([])
  })

  it('refaz a busca quando refetch é chamado', async () => {
    MOCKED_API.listContent.mockResolvedValue(contents)

    const { result } = renderHook(() => useContent())
    await waitFor(() => expect(result.current.loading).toBe(false))

    result.current.refetch()
    await waitFor(() => expect(MOCKED_API.listContent).toHaveBeenCalledTimes(2))
  })
})