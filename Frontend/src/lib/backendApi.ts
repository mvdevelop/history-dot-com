import type { Content } from '../types/content'
import type { Article, ArticleVersion, ContentReport, EditProposal, Source } from '../types/editorial'

const API_URL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:5171/api'

type BackendArticle = { id: number; slug: string; title: string; summary: string; body: string; status: Article['status']; quality: Article['quality']; updatedAt: string }
type BackendVersion = { id: number; articleId: number; versionNumber: number; body: string; changeSummary: string; authorName: string; createdAt: string; status: ArticleVersion['status'] }
type BackendSource = { id: number; articleId: number; title: string; author: string; publisher: string; year?: number; url: string; type: Source['type']; createdAt: string }
type BackendProposal = { id: number; articleId: number; contributorName: string; contributorEmail?: string; summary: string; proposedContent: string; sourceUrl: string; status: EditProposal['status']; reviewNote?: string; reviewerName?: string; reviewedAt?: string; createdAt: string }
type BackendReport = { id: number; articleId: number; reporterName: string; category: ContentReport['category']; description: string; status: ContentReport['status']; moderatorNote?: string; createdAt: string; resolvedAt?: string }

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, init)
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  return response.json() as Promise<T>
}

export const backendApi = {
  listArticles: async (): Promise<Article[]> => (await request<BackendArticle[]>('/articles')).map(mapArticle),
  getArticleById: async (id: number): Promise<Article[]> => (await request<BackendArticle[]>('/articles')).filter((item) => item.id === id).map(mapArticle),
  updateArticle: async () => { throw new Error('A atualização de artigo é realizada pela aprovação da proposta no backend.') },
  createVersion: async () => { throw new Error('A criação de versão é realizada pela aprovação da proposta no backend.') },
  getArticle: async (slug: string): Promise<Article[]> => { const response = await fetch(`${API_URL}/articles/${encodeURIComponent(slug)}`); if (response.status === 404) return []; if (!response.ok) throw new Error(`API error: ${response.status}`); return [mapArticle(await response.json() as BackendArticle)] },
  listSources: async (articleId: number): Promise<Source[]> => (await request<BackendSource[]>(`/articles/${articleId}/sources`)).map(mapSource),
  listVersions: async (articleId: number): Promise<ArticleVersion[]> => (await request<BackendVersion[]>(`/articles/${articleId}/versions`)).map(mapVersion),
  listProposals: async (): Promise<EditProposal[]> => (await request<BackendProposal[]>('/proposals')).map(mapProposal),
  createProposal: (proposal: Omit<EditProposal, 'id'>) => request<BackendProposal>('/proposals', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ articleId: proposal.article_id, contributorName: proposal.contributor_name, contributorEmail: proposal.contributor_email, summary: proposal.summary, proposedContent: proposal.proposed_content, sourceUrl: proposal.source_url }) }).then(mapProposal),
  updateProposal: (id: number, update: Partial<EditProposal>) => request<BackendProposal>(`/proposals/${id}/review`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: update.status, reviewNote: update.review_note ?? '', reviewerName: update.reviewer_name ?? 'Revisor local' }) }).then(mapProposal),
  listReports: async (): Promise<ContentReport[]> => (await request<BackendReport[]>('/reports')).map(mapReport),
  createReport: (report: Omit<ContentReport, 'id'>) => request<BackendReport>('/reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ articleId: report.article_id, reporterName: report.reporter_name, category: report.category, description: report.description }) }).then(mapReport),
  updateReport: (id: number, update: Partial<ContentReport>) => request<BackendReport>(`/reports/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: update.status, moderatorNote: update.moderator_note ?? '' }) }).then(mapReport),
}

function mapArticle(item: BackendArticle): Article { return { id: item.id, slug: item.slug, title: item.title, summary: item.summary, body: item.body, status: item.status, quality: item.quality, updated_at: item.updatedAt } }
function mapVersion(item: BackendVersion): ArticleVersion { return { id: item.id, article_id: item.articleId, version_number: item.versionNumber, body: item.body, change_summary: item.changeSummary, author_name: item.authorName, created_at: item.createdAt, status: item.status } }
function mapSource(item: BackendSource): Source { return { id: item.id, article_id: item.articleId, title: item.title, author: item.author, publisher: item.publisher, year: item.year ?? 0, url: item.url, type: item.type } }
function mapProposal(item: BackendProposal): EditProposal { return { id: item.id, article_id: item.articleId, contributor_name: item.contributorName, contributor_email: item.contributorEmail ?? '', summary: item.summary, proposed_content: item.proposedContent, source_url: item.sourceUrl, status: item.status, review_note: item.reviewNote, reviewer_name: item.reviewerName, reviewed_at: item.reviewedAt, created_at: item.createdAt } }
function mapReport(item: BackendReport): ContentReport { return { id: item.id, article_id: item.articleId, reporter_name: item.reporterName, category: item.category, description: item.description, status: item.status, moderator_note: item.moderatorNote, created_at: item.createdAt, resolved_at: item.resolvedAt } }

export type { Content }
