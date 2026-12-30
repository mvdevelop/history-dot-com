import { useSearchParams } from 'react-router-dom'
import { HeroCarousel } from '../components/HeroCarousel'
import { ContentSection } from '../components/ContentSection'

/** Página inicial: carrossel, pilares e grade de conteúdos. */
export function Home() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  return (
    <>
      <HeroCarousel />
      <section className="border-y border-cream/10 bg-surface/50" aria-label="Como funciona">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-14 md:grid-cols-3 md:py-16">
          <div><p className="text-sm font-bold text-brand">01</p><h2 className="mt-3 text-sm font-bold uppercase tracking-wide-2 text-cream">Descubra</h2><p className="mt-2 text-sm leading-relaxed text-muted">Encontre eventos e ideias organizados para uma leitura clara.</p></div>
          <div className="border-t border-cream/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"><p className="text-sm font-bold text-brand">02</p><h2 className="mt-3 text-sm font-bold uppercase tracking-wide-2 text-cream">Verifique</h2><p className="mt-2 text-sm leading-relaxed text-muted">Consulte referências e entenda como cada conteúdo foi construído.</p></div>
          <div className="border-t border-cream/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"><p className="text-sm font-bold text-brand">03</p><h2 className="mt-3 text-sm font-bold uppercase tracking-wide-2 text-cream">Contribua</h2><p className="mt-2 text-sm leading-relaxed text-muted">Sugira melhorias com fontes para fortalecer o acervo.</p></div>
        </div>
      </section>
      <ContentSection query={query} />
    </>
  )
}
