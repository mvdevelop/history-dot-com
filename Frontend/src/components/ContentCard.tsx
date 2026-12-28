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
      className="group flex flex-col overflow-hidden rounded-2xl border border-amber-100/10 bg-[#191816] transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-2xl hover:shadow-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      aria-label={`Ver detalhes de ${content.nome}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={content.imagem}
          alt={content.nome}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = '/history-icon.jpg'
          }}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="w-fit rounded-full border border-brand/25 bg-brand/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand">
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