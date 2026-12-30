import { useCallback, useEffect, useState } from 'react'
import type { Tema } from '../types/conteudo'
import { listarTemas } from '../services/temasService'

export function useTemas() {
  const [temas, setTemas] = useState<Tema[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setCarregando(true)
    listarTemas(controller.signal).then((resultado) => {
      setTemas(resultado.dados)
      setErro(resultado.erro ?? null)
    }).catch((error) => {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setErro('Não foi possível carregar os temas.')
    }).finally(() => {
      if (!controller.signal.aborted) setCarregando(false)
    })
    return () => controller.abort()
  }, [tentativa])

  const recarregar = useCallback(() => setTentativa((valor) => valor + 1), [])
  return { temas, carregando, erro, recarregar }
}
