import { Link } from 'react-router-dom'
import { useContent } from '../hooks/useContent'
import { filterContents } from '../lib/filter'
import { ContentCard } from './ContentCard'
import { Loading } from './Loading'

interface ContentSectionProps {
  query?: string
}

/** Grade de conteúdos com suporte à busca por `query` (URL ?q=). */
export function ContentSection({ query = '' }: ContentSectionProps) {
  const { contents, loading, error, refetch } = useContent()

  if (loading) return <Loading label="Carregando conteúdos…" />

  if (error) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-red-900/50 bg-red-950/30 p-8 text-center">
        <p className="text-red-300">Não foi possível carregar o conteúdo.</p>
        <p className="mt-1 text-sm text-red-400">{error}</p>
        <button
          onClick={refetch}
          className="mt-4 rounded-lg border border-red-500/50 px-4 py-2 text-sm font-medium text-red-200 transition hover:bg-red-500/10"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  const filtered = filterContents(contents, query)
  const hasQuery = query.trim().length > 0

  return (
    <section id="conteudo" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-label="Conteúdo histórico">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {hasQuery ? (
              <>
                <span className="text-brand">{filtered.length}</span>{' '}
                {filtered.length === 1 ? 'resultado' : 'resultados'} para{' '}
                <span className="text-brand">“{query.trim()}”</span>
              </>
            ) : (
              'Conteúdo Histórico'
            )}
          </h2>
          {hasQuery && (
            <Link
              to="/"
              className="mt-2 inline-block text-sm text-zinc-400 transition hover:text-brand"
            >
              ← Limpar busca
            </Link>
          )}
        </div>
        <p aria-live="polite" className="text-sm text-zinc-500">
          {filtered.length} {filtered.length === 1 ? 'item' : 'itens'} no total
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 py-16 text-center">
          <p className="text-zinc-400">
            Nenhum resultado encontrado para “{query.trim()}”.
          </p>
          <Link to="/" className="mt-3 inline-block text-sm font-medium text-brand hover:underline">
            Ver todo o conteúdo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <ContentCard key={item.id} content={item} />
          ))}
        </div>
      )}
    </section>
  )
}