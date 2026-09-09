import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Content } from '../types/content'

const TIMEOUT_MS = 10_000

export interface UseContentByIdResult {
  content: Content | null
  loading: boolean
  error: string | null
  /** true quando o id não existe no banco (para renderizar 404 amigável). */
  notFound: boolean
}

/** Busca um único conteúdo por id no Supabase. */
export function useContentById(id: number): UseContentByIdResult {
  const [content, setContent] = useState<Content | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    let active = true

    setLoading(true)
    setError(null)
    setNotFound(false)

    async function load() {
      const { data, error: err } = await supabase
        .from('content')
        .select('*')
        .eq('id', id)
        .abortSignal(controller.signal)
        .maybeSingle()

      if (!active) return
      clearTimeout(timer)

      if (err) {
        setError(
          err.name === 'AbortError'
            ? 'A requisição demorou demais. Tente novamente.'
            : err.message,
        )
      } else if (!data) {
        setNotFound(true)
      } else {
        setContent(data as Content)
      }
      setLoading(false)
    }

    void load()

    return () => {
      active = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [id])

  return { content, loading, error, notFound }
}