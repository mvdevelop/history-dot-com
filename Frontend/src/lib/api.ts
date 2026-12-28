import { backendApi } from './backendApi'
import { mockApi } from './mockApi'

export const dataSource = import.meta.env.VITE_DATA_SOURCE?.trim().toLowerCase() || 'mock'

/** Seleciona o backend sem que as páginas precisem conhecer a implementação. */
export const api = (dataSource === 'backend' ? backendApi : mockApi) as typeof mockApi
