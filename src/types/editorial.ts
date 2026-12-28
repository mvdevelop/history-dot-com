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
  created_at: string
}
