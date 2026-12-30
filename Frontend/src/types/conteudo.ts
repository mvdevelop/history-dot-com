export type Categoria = 'História Geral' | 'História do Brasil'
export type StatusContribuicao = 'pendente' | 'aprovada' | 'rejeitada'
export type PapelUsuario = 'usuario' | 'moderador' | 'admin'

export interface ImagemTema {
  src: string
  alt: string
  legenda: string
  notaImagem: string
}

export interface SecaoTema {
  titulo: string
  paragrafos: string[]
}

export interface EventoLinhaDoTempo {
  data: string
  evento: string
}

export interface Fonte {
  titulo: string
  autor: string
}

export interface PerguntaQuiz {
  pergunta: string
  opcoes: string[]
  respostaCorreta: number
  explicacao: string
}

export interface Tema {
  slug: string
  categoria: Categoria
  era: string
  ordem: number
  titulo: string
  subtitulo: string
  resumo: string
  capa: ImagemTema
  imagens: ImagemTema[]
  linhaDoTempo: EventoLinhaDoTempo[]
  secoes: SecaoTema[]
  fontes: Fonte[]
  quiz: PerguntaQuiz[]
  destaque: boolean
  tempoLeituraMin?: number
}

export interface Contribuicao {
  id: string
  autorId: string
  titulo: string
  texto: string
  status: StatusContribuicao
  criadaEm: string
}

export interface Usuario {
  id: string
  email: string
  papel: PapelUsuario
}
