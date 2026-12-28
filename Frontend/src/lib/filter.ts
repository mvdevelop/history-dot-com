import type { Content } from '../types/content'

// Faixa Unicode de acentos combinantes (aplicados após NFD).
const NORMALIZED = /[̀-ͯ]/g

/** Remove acentos, normaliza caixa e espaços para busca indiferente a acento. */
export function normalize(value: string): string {
  return value.normalize('NFD').replace(NORMALIZED, '').toLowerCase().trim()
}

/**
 * Filtra conteúdos por nome ou descrição, ignorando acentos e caixa.
 * Query vazia retorna a lista completa.
 */
export function filterContents(contents: Content[], query: string): Content[] {
  const q = normalize(query)
  if (!q) return contents
  return contents.filter(
    (c) => normalize(c.nome).includes(q) || normalize(c.descricao).includes(q),
  )
}