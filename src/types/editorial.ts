export type ArticleStatus = 'published' | 'draft' | 'under_review'
export type ProposalStatus = 'pending_review' | 'needs_revision' | 'approved' | 'rejected'

export interface Article {
  id: number
  slug: string
  title: string
  summary: string
  body: string
  status: ArticleStatus
  quality: 'basic' | 'reviewed' | 'featured'
  updated_at: string
}

export interface ArticleVersion {
  id: number
  article_id: number
  version_number: number
  body: string
  change_summary: string
  author_name: string
  created_at: string
  status: 'published' | 'archived'
}

export interface Source {
  id: number
  title: string
  author: string
  publisher: string
  year: number
  url: string
  type: 'book' | 'academic' | 'institutional' | 'primary' | 'journalism'
  article_id?: number
}

export type ReportStatus = 'open' | 'resolved' | 'dismissed'
export type ReportCategory = 'accuracy' | 'source' | 'spam' | 'abuse' | 'copyright'

export interface ContentReport {
  id?: number
  article_id: number
  reporter_name: string
  category: ReportCategory
  description: string
  status: ReportStatus
  moderator_note?: string
  created_at: string
  resolved_at?: string
}

export interface EditProposal {
  id?: number
  article_id: number
  contributor_name: string
  contributor_email: string
  summary: string
  proposed_content: string
  source_url: string
  status: ProposalStatus
  review_note?: string
  reviewer_name?: string
  reviewed_at?: string
  created_at: string
}
