import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/supabase'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? ''

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Copy .env.example to .env and fill it in.',
  )
}

/**
 * Cliente único e compartilhado do Supabase para toda a aplicação.
 * (Antes havia duas instâncias duplicadas em App.jsx e Login.jsx,
 * que podiam dessincronizar o estado de autenticação.)
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)