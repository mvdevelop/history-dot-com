import { Link } from 'react-router-dom'
import type { Content } from '../types/content'
import { conteudos } from '../data/conteudos'

interface ContentCardProps {
  content: Content
}

/** Card clicável de um conteúdo histórico, ligando à página de detalhes. */
export function ContentCard({ content }: ContentCardProps) {
  const imageSlugByTitle: Record<string, string> = {
    'Coliseu de Roma': 'roma-coliseu',
    'Pirâmides de Gizé': 'egito-gize',
    'Partenon de Atenas': 'grecia-partenon',
    'Babilônia e o Portão de Ishtar': 'mesopotamia-babilonia',
    'Chichén Itzá': 'maias-chichen-itza',
    'Império Romano': 'roma-coliseu',
  }
  const imageMetadata = conteudos.find((item) => item.slug === imageSlugByTitle[content.nome])
  const image = imageMetadata?.imagem ?? content.imagem
  const imageAlt = imageMetadata?.alt ?? content.nome

  return (
    <Link to={`/content/${content.id}`} className="group overflow-hidden border border-cream/10 bg-surface transition-colors hover:border-brand/60 focus-visible:outline-none" aria-label={`Ver detalhes de ${content.nome}`}>
      <div className="aspect-[16/10] overflow-hidden bg-surface-raised">
        <img src={image} alt={imageAlt} loading="lazy" onError={(event) => { event.currentTarget.src = '/history-icon.jpg' }} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <span className="eyebrow">{content.periodo}</span>
        <h3 className="mt-2 text-lg font-bold leading-snug text-cream transition group-hover:text-gold-light">{content.nome}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{content.descricao}</p>
        <div className="mt-4 flex items-center justify-between border-t border-cream/10 pt-4 text-xs uppercase tracking-wide-2 text-muted">
          <span>Acervo histórico</span>
          <span className="text-brand transition group-hover:translate-x-1">Ler →</span>
        </div>
      </div>
    </Link>
  )
}
