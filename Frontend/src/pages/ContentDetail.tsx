import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { useContentById } from '../hooks/useContentById'
import { Loading } from '../components/Loading'

/** Página de detalhes de um conteúdo histórico (`/content/:id`). */
export function ContentDetail() {
  const { id } = useParams<{ id: string }>()
  const numericId = Number(id)
  const { content, loading, error, notFound } = useContentById(
    Number.isNaN(numericId) ? -1 : numericId,
  )

  if (loading) return <Loading label="Carregando conteúdo…" />

  if (notFound || (error === null && !content)) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-6xl">🏛️</p>
        <h1 className="mt-6 text-3xl font-bold text-white">Conteúdo não encontrado</h1>
        <p className="mt-3 text-zinc-400">
          Não encontramos um registro para o id “{id}”.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-brand-dark"
        >
          <FiArrowLeft aria-hidden="true" />
          Voltar ao início
        </Link>
      </div>
    )
  }

  if (error || !content) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-red-900/50 bg-red-950/30 p-8 text-center">
        <p className="text-red-300">Não foi possível carregar este conteúdo.</p>
        <p className="mt-1 text-sm text-red-400">{error}</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-zinc-500"
        >
          Voltar
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-brand"
      >
        <FiArrowLeft aria-hidden="true" />
        Voltar
      </Link>

      <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        <div className="aspect-[21/9] overflow-hidden">
          <img
            src={content.imagem}
            alt={content.nome}
            onError={(event) => {
              event.currentTarget.src = '/history-icon.jpg'
            }}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-6 sm:p-10">
          <span className="w-fit rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-sm font-medium text-zinc-300">
            {content.periodo}
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{content.nome}</h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-300">{content.descricao}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/quiz"
              className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-brand-dark"
            >
              Testar em um quiz
            </Link>
            <Link
              to={`/contribute?article=${content.id}`}
              className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-brand hover:text-brand"
            >
              Sugerir correção
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}