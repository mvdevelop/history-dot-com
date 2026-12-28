import { describe, it, expect } from 'vitest'
import { filterContents, normalize } from './filter'
import { contents } from '../test/fixtures'

describe('normalize', () => {
  it('remove acentos e normaliza caixa', () => {
    expect(normalize('Revolução')).toBe('revolucao')
    expect(normalize('  GRÉCIA  ')).toBe('grecia')
  })
})

describe('filterContents', () => {
  it('retorna todos quando a query está vazia', () => {
    expect(filterContents(contents, '')).toHaveLength(2)
    expect(filterContents(contents, '   ')).toHaveLength(2)
  })

  it('filtra por nome ignorando acentos', () => {
    const result = filterContents(contents, 'revolucao')
    expect(result).toHaveLength(1)
    expect(result[0].nome).toBe('Revolução Francesa')
  })

  it('é insensível a caixa', () => {
    const result = filterContents(contents, 'ROMANO')
    expect(result).toHaveLength(1)
    expect(result[0].nome).toBe('Império Romano')
  })

  it('busca também na descrição', () => {
    const result = filterContents(contents, 'ocidente')
    expect(result).toHaveLength(1)
    expect(result[0].nome).toBe('Império Romano')
  })

  it('retorna lista vazia quando não há match', () => {
    expect(filterContents(contents, 'inexistente')).toEqual([])
  })
})