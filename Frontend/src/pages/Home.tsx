import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { HeroCarousel } from '../components/HeroCarousel'
import { ContentSection } from '../components/ContentSection'

/** Página inicial: carrossel, pilares e grade de conteúdos. */
export function Home() {
  const [searchParams] = useSearchParams()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const query = searchParams.get('q') ?? ''

  function subscribe(event: FormEvent) {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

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
      <section className="border-y border-cream/10 bg-surface py-14" aria-label="Newsletter">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 md:grid-cols-2">
          <div><p className="eyebrow">Boletim do arquivo</p><h2 className="mt-3 text-2xl font-bold text-cream md:text-3xl">Uma civilização por semana, no seu email.</h2><p className="mt-3 text-sm text-muted">Receba uma seleção de histórias, fontes e descobertas do acervo.</p></div>
          <div>{subscribed ? <p className="text-sm font-bold text-brand" role="status">Inscrição registrada.</p> : <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row"><label htmlFor="newsletter-email" className="sr-only">Seu email</label><input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="seu@email.com" className="min-w-0 flex-1 rounded-sm border border-cream/10 bg-ink px-4 py-3.5 text-sm text-cream placeholder:text-muted outline-none focus:border-brand/60" /><button type="submit" className="rounded-sm bg-brand px-6 py-3.5 text-sm font-bold uppercase tracking-wide-2 text-ink transition hover:bg-gold-light">Assinar</button></form>}</div>
        </div>
      </section>
    </>

  )
}
