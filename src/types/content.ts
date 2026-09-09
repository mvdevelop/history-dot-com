/**
 * Formato de um item de conteúdo histórico exibido no site.
 * Espelha a tabela `public.content` do Supabase (ver schema no README).
 */
export interface Content {
  id: number
  /** Título do conteúdo, ex.: "Revolução Francesa" */
  nome: string
  /** Período histórico, ex.: "1789-1799" */
  periodo: string
  /** URL pública da imagem (sem token de expiração) */
  imagem: string
  /** Descrição textual */
  descricao: string
  /** Data de criação, preenchida automaticamente pelo banco */
  created_at?: string
}

/** Dados de um slide do carrossel da home. */
export interface Slide {
  id: number
  /** URL pública de storage (Sem assinatura/expiração) */
  image: string
  title: string
  caption: string
  alt: string
}

/** Pergunta do quiz. */
export interface QuizQuestion {
  question: string
  options: string[]
  /** Índice (0-based) da opção correta em `options`. */
  answerIndex: number
}