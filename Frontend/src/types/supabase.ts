import type { Content } from './content'

/**
 * Representação manual do schema do projeto Supabase, usada como genérico
 * em `createClient<Database>` para dar tipagem completa às queries.
 *
 * Upgrade path (quando houver o CLI do Supabase):
 *   npx supabase gen types typescript --project-id <ref> --schema public
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      content: {
        Row: Content
        Insert: Omit<Content, 'id' | 'created_at'> &
          Partial<Pick<Content, 'id' | 'created_at'>>
        Update: Partial<Content>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}