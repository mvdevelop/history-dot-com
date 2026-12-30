import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { useContentById } from '../hooks/useContentById'
import { Loading } from '../components/Loading'
import { conteudos } from '../data/conteudos'

const imageSlugByTitle: Record<string, string> = {
  'Coliseu de Roma': 'roma-coliseu',
  'Pirâmides de Gizé': 'egito-gize',
  'Partenon de Atenas': 'grecia-partenon',
  'Babilônia e o Portão de Ishtar': 'mesopotamia-babilonia',
  'Chichén Itzá': 'maias-chichen-itza',
  'Império Romano': 'roma-coliseu',
}

/** Página de detalhes de um conteúdo histórico (`/content/:id`). */
export function ContentDetail() {
  const { id } = useParams<{ id: string }>()
  const numericId = Number(id)
  const { content, loading, error, notFound } = useContentById(Number.isNaN(numericId) ? -1 : numericId)

  if (loading) return <Loading label="Carregando conteúdo…" />
  if (notFound || (error === null && !content)) return <div className="mx-auto max-w-2xl px-6 py-24 text-center"><p className="text-6xl">🏛️</p><h1 className="mt-6 text-3xl font-bold text-cream">Conteúdo não encontrado</h1><p className="mt-3 text-muted">Não encontramos um registro para o id “{id}”.</p><Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-sm bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wide-2 text-ink transition hover:bg-gold-light"><FiArrowLeft aria-hidden="true" />Voltar ao início</Link></div>
  if (error || !content) return <div className="mx-auto max-w-xl border border-cream/10 bg-surface p-8 text-center"><p className="font-bold text-cream">Não foi possível carregar este conteúdo.</p><p className="mt-2 text-sm text-muted">Tente novamente mais tarde.</p><Link to="/" className="mt-6 inline-block rounded-sm border border-cream/25 px-6 py-3.5 text-sm uppercase tracking-wide-2 text-cream hover:border-brand hover:text-gold-light">Voltar</Link></div>

  const metadata = conteudos.find((item) => item.slug === imageSlugByTitle[content.nome])
  const image = metadata?.imagem ?? content.imagem
  const imageAlt = metadata?.alt ?? content.nome

  return <article className="mx-auto max-w-5xl px-6 py-10 md:py-16">
    <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-gold-light"><FiArrowLeft aria-hidden="true" />Voltar ao acervo</Link>
    <div className="mt-8 overflow-hidden border border-cream/10 bg-surface">
      <div className="aspect-[21/9] overflow-hidden bg-surface-raised"><img src={image} alt={imageAlt} onError={(event) => { event.currentTarget.src = '/history-icon.jpg' }} className="h-full w-full object-cover" /></div>
      <div className="p-6 md:p-10"><span className="eyebrow">{content.periodo}</span><h1 className="mt-4 text-3xl font-bold leading-tight text-cream sm:text-4xl md:text-5xl">{content.nome}</h1><p className="mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg">{content.descricao}</p>
        {metadata && <figure className="mt-8 border-l-2 border-brand/60 pl-4"><figcaption className="text-sm leading-relaxed text-cream/80">{metadata.legenda}</figcaption><p className="mt-2 text-xs leading-relaxed text-muted">Nota da imagem: {metadata.notaImagem}</p></figure>}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row"><Link to="/quiz" className="rounded-sm bg-brand px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wide-2 text-ink transition hover:bg-gold-light">Testar em um quiz</Link><Link to={`/contribute?article=${content.id}`} className="rounded-sm border border-cream/25 px-6 py-3.5 text-center text-sm font-medium uppercase tracking-wide-2 text-cream transition hover:border-brand hover:text-gold-light">Sugerir correção</Link></div>
      </div>
    </div>
  </article>
}
