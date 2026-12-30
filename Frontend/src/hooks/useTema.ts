import { useEffect, useState } from 'react'
import type { Tema } from '../types/conteudo'
import { buscarTemaPorSlug } from '../services/temasService'

export function useTema(slug: string | undefined) {
  const [tema, setTema] = useState<Tema | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    if (!slug) { setTema(null); setCarregando(false); return undefined }
    setCarregando(true)
    buscarTemaPorSlug(slug, controller.signal).then((resultado) => {
      setTema(resultado.dados)
      setErro(resultado.erro ?? null)
    }).catch((error) => {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setErro('Não foi possível carregar o tema.')
    }).finally(() => {
      if (!controller.signal.aborted) setCarregando(false)
    })
    return () => controller.abort()
  }, [slug])

  return { tema, carregando, erro }
}
