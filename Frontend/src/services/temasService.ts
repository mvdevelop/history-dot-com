import type { Tema } from '../types/conteudo'
import { conteudos } from '../data/conteudos'

export interface ResultadoTemas {
  dados: Tema[]
  origem: 'api' | 'local'
  erro?: string
}

export interface ResultadoTema {
  dados: Tema | null
  origem: 'api' | 'local'
  erro?: string
}

const API_URL = import.meta.env.VITE_TEMAS_API_URL?.trim()

function temasLocais(): Tema[] {
  return conteudos.filter((item) => item.titulo && item.categoria && item.era && item.imagens?.length === 6).map((item, index) => ({
    slug: item.slug,
    categoria: item.categoria as Tema['categoria'],
    era: item.era as string,
    ordem: index + 1,
    titulo: item.titulo as string,
    subtitulo: item.subtitulo ?? '',
    resumo: item.resumo ?? '',
    capa: { src: item.imagem, alt: item.alt, legenda: item.legenda, notaImagem: item.notaImagem },
    imagens: item.imagens ?? [],
    linhaDoTempo: item.linhaDoTempo ?? [],
    secoes: item.secoes ?? [],
    fontes: item.fontes ?? [],
    quiz: item.quiz ?? [],
    destaque: item.destaque ?? false,
    tempoLeituraMin: item.tempoLeituraMin,
  }))
}

/** Camada única de acesso aos temas. O endpoint será configurado quando o backend estiver pronto. */
export async function listarTemas(signal?: AbortSignal): Promise<ResultadoTemas> {
  if (!API_URL) return { dados: temasLocais(), origem: 'local' }
  try {
    const response = await fetch(API_URL, { signal })
    if (!response.ok) return { dados: temasLocais(), origem: 'local', erro: 'Não foi possível carregar os temas.' }
    const dados = await response.json() as Tema[]
    return dados.length > 0 ? { dados, origem: 'api' } : { dados: [], origem: 'local' }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    return { dados: temasLocais(), origem: 'local', erro: 'Não foi possível carregar os temas.' }
  }
}

export async function buscarTemaPorSlug(slug: string, signal?: AbortSignal): Promise<ResultadoTema> {
  const resultado = await listarTemas(signal)
  return { dados: resultado.dados.find((tema) => tema.slug === slug) ?? null, origem: resultado.origem, erro: resultado.erro }
}
