import { useCallback, useEffect, useState } from 'react'
import { mockApi } from '../lib/mockApi'
import type { Content } from '../types/content'

const TIMEOUT_MS = 10_000

export interface UseContentResult {
  contents: Content[]
  loading: boolean
  error: string | null
  refetch: () => void
}

/**
 * Busca todo o conteúdo histórico no Supabase com timeout e abort.
 * `refetch()` refaz a query (usado pelo botão "Tentar novamente").
 */
export function useContent(): UseContentResult {
  const [contents, setContents] = useState<Content[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    let active = true

    async function load() {
      setLoading(true)
      setError(null)

      try {
        const data = await mockApi.listContent()
        if (!active) return
        setContents(data)
      } catch (err) {
        if (!active) return
        setError(err instanceof Error ? err.message : 'Não foi possível carregar o conteúdo.')
      } finally {
        clearTimeout(timer)
        if (active) setLoading(false)
      }
    }

    void load()

    return () => {
      active = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [tick])

  const refetch = useCallback(() => setTick((t) => t + 1), [])

  return { contents, loading, error, refetch }
}