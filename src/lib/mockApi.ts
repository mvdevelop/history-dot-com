import type { Content } from '../types/content'

const API_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3001'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, init)
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  return response.json() as Promise<T>
}

export const mockApi = {
  listContent: () => request<Content[]>('/content?_sort=id'),
  getContent: (id: number) => request<Content[]>(`/content?id=${id}`),
}

export const mockAuth = {
  getSession(): boolean {
    return window.localStorage.getItem('history.mock.session') === 'active'
  },
  signIn(email: string, password: string): boolean {
    if (!email.trim() || !password) return false
    window.localStorage.setItem('history.mock.session', 'active')
    return true
  },
  signUp(email: string, password: string): boolean {
    return Boolean(email.trim() && password)
  },
  signOut(): void {
    window.localStorage.removeItem('history.mock.session')
  },
}
