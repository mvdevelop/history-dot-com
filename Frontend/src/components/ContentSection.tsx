import { Link } from 'react-router-dom'
import { useContent } from '../hooks/useContent'
import { filterContents } from '../lib/filter'
import { ContentCard } from './ContentCard'

interface ContentSectionProps {
  query?: string
}

function ContentSkeleton() {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 3 }, (_, index) => <div key={index} className="animate-pulse overflow-hidden border border-cream/10 bg-surface">
      <div className="aspect-[16/10] bg-surface-raised" />
      <div className="space-y-3 p-5"><div className="h-3 w-24 bg-surface-raised" /><div className="h-5 w-4/5 bg-surface-raised" /><div className="h-4 w-full bg-surface-raised" /><div className="h-4 w-3/4 bg-surface-raised" /></div>
    </div>)}
  </div>
}

/** Grade de conteúdos com suporte à busca por `query` (URL ?q=). */
export function ContentSection({ query = '' }: ContentSectionProps) {
  const { contents, loading, error, refetch } = useContent()
  const hasQuery = query.trim().length > 0
  const filtered = filterContents(contents, query)

  return <section id="conteudo" className="mx-auto max-w-7xl px-6 py-16 md:py-20" aria-label="Conteúdo histórico">
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow">Em destaque</p>
        <span className="sr-only">Conteúdo Histórico</span>
        <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-cream md:text-4xl">{hasQuery ? <><span className="text-brand">{filtered.length}</span> {filtered.length === 1 ? 'resultado' : 'resultados'} para “{query.trim()}”</> : <>Para começar a explorar</>}</h2>
      </div>
      <Link to="/" className="text-sm uppercase tracking-wide-2 text-muted transition hover:text-gold-light">{hasQuery ? 'Limpar busca →' : 'Ver todo o acervo →'}</Link>
    </div>

    {loading && <ContentSkeleton />}
    {!loading && error && <div className="border border-cream/10 bg-surface py-16 text-center"><p className="font-bold text-cream">O acervo está indisponível no momento.</p><p className="mt-2 text-sm text-muted">Verifique sua conexão e tente de novo.</p><button onClick={refetch} className="mt-6 rounded-sm border border-cream/25 px-6 py-3.5 text-sm font-medium uppercase tracking-wide-2 text-cream transition hover:border-brand hover:text-gold-light">Tentar novamente</button></div>}
    {!loading && !error && filtered.length === 0 && <div className="border border-cream/10 bg-surface py-16 text-center"><p className="font-bold text-cream">{hasQuery ? 'Nenhum resultado encontrado.' : 'O acervo ainda está vazio.'}</p><p className="mt-2 text-sm text-muted">{hasQuery ? 'Tente buscar por outro termo.' : 'Novos conteúdos serão adicionados em breve.'}</p></div>}
    {!loading && !error && filtered.length > 0 && <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((item) => <ContentCard key={item.id} content={item} />)}</div>}
  </section>
}
