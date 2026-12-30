import { Link, useParams } from 'react-router-dom'
import { conteudos } from '../data/conteudos'

export function Tema() {
  const { slug } = useParams<{ slug: string }>()
  const tema = conteudos.find((item) => item.slug === slug)

  if (!tema) return <section className="mx-auto max-w-2xl px-6 py-24 text-center"><h1 className="text-3xl font-bold text-cream">Tema não encontrado</h1><p className="mt-3 text-muted">Não encontramos este tema no acervo.</p><Link to="/acervo" className="mt-6 inline-block rounded-sm bg-brand px-6 py-3.5 text-sm font-bold uppercase tracking-wide-2 text-ink hover:bg-gold-light">Voltar ao acervo</Link></section>

  const title = tema.titulo ?? tema.slug
  const image = tema.imagem
  return <article className="mx-auto max-w-5xl px-6 py-12 md:py-16"><Link to="/acervo" className="text-sm text-muted hover:text-gold-light">← Voltar ao acervo</Link><header className="mt-8"><p className="eyebrow">{tema.categoria ?? 'História'}</p><h1 className="mt-3 text-4xl font-bold text-cream md:text-5xl">{title}</h1>{tema.subtitulo && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{tema.subtitulo}</p>}</header><figure className="mt-8 overflow-hidden border border-cream/10 bg-surface"><img src={image} alt={tema.alt} className="aspect-[21/9] w-full object-cover" /><figcaption className="p-5 text-sm text-muted"><p>{tema.legenda}</p><p className="mt-2 text-xs">Nota da imagem: {tema.notaImagem}</p></figcaption></figure>{tema.resumo && <section className="mt-10 max-w-prose"><h2 className="text-2xl font-bold text-cream">Resumo</h2><p className="mt-4 leading-relaxed text-muted">{tema.resumo}</p></section>}{tema.linhaDoTempo && <section className="mt-10"><h2 className="text-2xl font-bold text-cream">Linha do tempo</h2><ol className="mt-5 space-y-4 border-l border-brand/50 pl-5">{tema.linhaDoTempo.map((evento) => <li key={`${evento.data}-${evento.evento}`}><strong className="text-brand">{evento.data}</strong><p className="mt-1 text-sm leading-relaxed text-muted">{evento.evento}</p></li>)}</ol></section>}</article>
}
