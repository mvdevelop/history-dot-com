import { Link } from 'react-router-dom'
import type { Content } from '../types/content'

interface ContentCardProps {
  content: Content
}

/** Card clicável de um conteúdo histórico, ligando à página de detalhes. */
export function ContentCard({ content }: ContentCardProps) {
  return (
    <Link
      to={`/content/${content.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition hover:border-brand hover:shadow-lg hover:shadow-brand/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      aria-label={`Ver detalhes de ${content.nome}`}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={content.imagem}
          alt={content.nome}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="w-fit rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
          {content.periodo}
        </span>
        <h3 className="text-lg font-semibold leading-snug text-white group-hover:text-brand">
          {content.nome}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-zinc-400">{content.descricao}</p>
        <span className="mt-1 text-sm font-medium text-brand transition group-hover:translate-x-1">
          Ler mais →
        </span>
      </div>
    </Link>
  )
}