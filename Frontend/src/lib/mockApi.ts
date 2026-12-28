import type { Content } from '../types/content'
import type { Article, ArticleVersion, ContentReport, EditProposal, Source } from '../types/editorial'

const API_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3001'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, init)
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  return response.json() as Promise<T>
}

export const mockApi = {
  listContent: () => request<Content[]>('/content?_sort=id'),
  getContent: (id: number) => request<Content[]>(`/content?id=${id}`),
  listArticles: () => request<Article[]>('/articles'),
  getArticleById: (id: number) => request<Article[]>(`/articles?id=${id}`),
  updateArticle: (id: number, update: Partial<Article>) =>
    request<Article>(`/articles/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(update),
    }),
  createVersion: (version: Omit<ArticleVersion, 'id'>) =>
    request<ArticleVersion>('/article_versions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(version),
    }),
  getArticle: (slug: string) => request<Article[]>(`/articles?slug=${encodeURIComponent(slug)}`),
  listSources: (articleId: number) => request<Source[]>(`/sources?article_id=${articleId}`),
  listVersions: (articleId: number) => request<ArticleVersion[]>(`/article_versions?article_id=${articleId}&_sort=-version_number`),
  createProposal: (proposal: Omit<EditProposal, 'id'>) =>
    request<EditProposal>('/edit_proposals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(proposal),
    }),
  listProposals: () => request<EditProposal[]>('/edit_proposals?_sort=-created_at'),
  listReports: () => request<ContentReport[]>('/content_reports?_sort=-created_at'),
  createReport: (report: Omit<ContentReport, 'id'>) => request<ContentReport>('/content_reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(report) }),
  updateReport: (id: number, update: Partial<ContentReport>) => request<ContentReport>(`/content_reports/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(update) }),
  updateProposal: (id: number, update: Partial<EditProposal>) =>
    request<EditProposal>(`/edit_proposals/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(update),
    }),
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
