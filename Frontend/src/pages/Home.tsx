import { Link, useSearchParams } from 'react-router-dom'
import { HeroCarousel } from '../components/HeroCarousel'
import { ContentSection } from '../components/ContentSection'
import { FiArrowRight, FiEdit3 } from 'react-icons/fi'

/** Página inicial: carrossel, apresentação e grade de conteúdos. */
export function Home() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  return (
    <>
      <HeroCarousel />

      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-24">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand">Arquivo vivo da humanidade</p>
        <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#f4f1ea] sm:text-5xl">
          Bem-vindo ao <span className="text-brand">History.com</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
          Explore civilizações, impérios, movimentos e pessoas que transformaram o mundo. Leia com contexto, consulte referências e ajude a corrigir o que precisa ser melhor explicado.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/article/revolucao-francesa"
            className="inline-flex items-center gap-2 rounded-lg border border-brand/40 px-6 py-3 text-sm font-semibold text-brand transition hover:bg-brand/10"
          >
            Ler artigo em destaque
          </Link>
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-brand-dark"
          >
            <FiEdit3 aria-hidden="true" />
            Teste seus conhecimentos
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white"
          >
            Fale conosco
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="border-y border-amber-100/10 bg-[#11110f]" aria-label="Como funciona">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          <div><p className="text-xs font-semibold uppercase tracking-wider text-brand">01 · Descubra</p><p className="mt-2 text-sm leading-6 text-zinc-400">Encontre eventos e ideias organizados para uma leitura clara.</p></div>
          <div><p className="text-xs font-semibold uppercase tracking-wider text-brand">02 · Verifique</p><p className="mt-2 text-sm leading-6 text-zinc-400">Consulte referências e entenda como cada conteúdo foi construído.</p></div>
          <div><p className="text-xs font-semibold uppercase tracking-wider text-brand">03 · Contribua</p><p className="mt-2 text-sm leading-6 text-zinc-400">Sugira melhorias com fontes para fortalecer o acervo.</p></div>
        </div>
      </section>
      <ContentSection query={query} />
    </>
  )
}