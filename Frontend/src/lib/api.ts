import { mockApi } from './mockApi'

/**
 * Ponto único de acesso a dados durante o desenvolvimento.
 * O adaptador Supabase poderá ser conectado aqui sem alterar as páginas.
 */
export const api = mockApi
export const dataSource = import.meta.env.VITE_DATA_SOURCE?.trim() || 'mock'
