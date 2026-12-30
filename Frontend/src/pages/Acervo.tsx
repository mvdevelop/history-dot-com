import { Link } from 'react-router-dom'
import { useTemas } from '../hooks/useTemas'
import { Loading } from '../components/Loading'

export function Acervo() {
  const { temas, carregando, erro, recarregar } = useTemas()

  return <main><header className="mx-auto max-w-7xl px-6 pb-4 pt-12"><p className="eyebrow">Acervo histórico</p><h1 className="mt-3 text-4xl font-bold text-cream">Explore os temas</h1><p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">Encontre civilizações, ideias e acontecimentos organizados para uma leitura clara e verificável.</p></header><section className="mx-auto max-w-7xl px-6 pb-16" aria-label="Temas históricos">
    {carregando && <Loading label="Carregando temas…" />}
    {!carregando && erro && <div className="border border-cream/10 bg-surface py-16 text-center"><p className="font-bold text-cream">O acervo está indisponível no momento.</p><p className="mt-2 text-sm text-muted">{erro}</p><button type="button" onClick={recarregar} className="mt-6 rounded-sm border border-cream/25 px-6 py-3.5 text-sm uppercase tracking-wide-2 text-cream hover:border-brand hover:text-gold-light">Tentar novamente</button></div>}
    {!carregando && !erro && temas.length === 0 && <div className="border border-cream/10 bg-surface py-16 text-center"><p className="font-bold text-cream">Nenhum tema disponível.</p><p className="mt-2 text-sm text-muted">Novos temas serão adicionados em breve.</p></div>}
    {!carregando && !erro && temas.length > 0 && <><p className="mb-6 text-sm text-muted" aria-live="polite">{temas.length} {temas.length === 1 ? 'tema' : 'temas'} no acervo</p><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{temas.map((tema) => <Link key={tema.slug} to={`/tema/${tema.slug}`} className="group overflow-hidden border border-cream/10 bg-surface hover:border-brand/60 focus-visible:outline-none"><img src={tema.capa.src} alt={tema.capa.alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" /><div className="p-5"><p className="eyebrow">{tema.categoria} · {tema.era}</p><h2 className="mt-3 text-xl font-bold text-cream group-hover:text-gold-light">{tema.titulo}</h2><p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{tema.resumo}</p><span className="mt-5 inline-block text-sm text-brand">Ler tema →</span></div></Link>)}</div></>}
  </section></main>
}
