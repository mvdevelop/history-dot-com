import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useContent } from './useContent'
import { contents, mockUseContentChain } from '../test/fixtures'

const MOCKED_SUPABASE = vi.hoisted(() => ({ from: vi.fn() }))

vi.mock('../lib/supabase', () => ({
  supabase: MOCKED_SUPABASE,
}))

describe('useContent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('carrega o conteúdo e marca loading como finalizado', async () => {
    const chain = mockUseContentChain({ data: contents, error: null })
    MOCKED_SUPABASE.from.mockImplementation(chain.from)

    const { result } = renderHook(() => useContent())

    expect(result.current.loading).toBe(true)

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.contents).toEqual(contents)
    expect(result.current.error).toBeNull()
    expect(chain.from).toHaveBeenCalledWith('content')
  })

  it('expõe o erro quando a query falha', async () => {
    const chain = mockUseContentChain({ data: null, error: { message: 'boom' } })
    MOCKED_SUPABASE.from.mockImplementation(chain.from)

    const { result } = renderHook(() => useContent())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toBe('boom')
    expect(result.current.contents).toEqual([])
  })

  it('refaz a busca quando refetch é chamado', async () => {
    const chain = mockUseContentChain({ data: contents, error: null })
    MOCKED_SUPABASE.from.mockImplementation(chain.from)

    const { result } = renderHook(() => useContent())
    await waitFor(() => expect(result.current.loading).toBe(false))

    result.current.refetch()
    await waitFor(() => expect(chain.from).toHaveBeenCalledTimes(2))
  })
})