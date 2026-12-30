import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { slides } from '../data/slides'

/** Carrossel de destaque da home com navegação, autoplay e fallback visual. */
export function HeroCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [failedImages, setFailedImages] = useState<Set<number>>(() => new Set())
  const total = slides.length

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (total < 2 || paused || reducedMotion) return
    const timer = window.setInterval(() => setActive((prev) => (prev + 1) % total), 6000)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion, total])

  if (total === 0) return null

  const current = slides[active]

  function go(direction: 1 | -1) {
    setActive((prev) => (prev + direction + total) % total)
  }

  function handleImageError(id: number) {
    setFailedImages((previous) => new Set(previous).add(id))
  }

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques de história"
      className="relative min-h-[620px] overflow-hidden bg-surface"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false) }}
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <img
            key={slide.id}
            src={failedImages.has(slide.id) ? '/history-icon.jpg' : slide.image}
            alt={failedImages.has(slide.id) ? '' : slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            onError={() => handleImageError(slide.id)}
            className={`absolute inset-0 h-full w-full object-cover ${reducedMotion ? '' : 'transition-opacity duration-[800ms]'} ${index === active ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={index !== active}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-end px-6 pb-20 md:pb-24">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3"><span className="h-px w-10 bg-brand" />Arquivo vivo da humanidade</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-cream sm:text-5xl lg:text-6xl">
            Civilizações que <em className="font-bold text-brand">permanecem</em>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-cream/80 md:text-base">
            Monumentos, ideias e sociedades que continuam a explicar o mundo em que vivemos. Explore com contexto e consulte as fontes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="rounded-sm bg-brand px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wide-2 text-ink transition hover:bg-gold-light">Explorar o acervo</Link>
            <Link to="/quiz" className="rounded-sm border border-cream/25 px-6 py-3.5 text-center text-sm font-medium uppercase tracking-wide-2 text-cream transition hover:border-brand hover:text-gold-light">Testar meus conhecimentos</Link>
          </div>
        </div>
      </div>

      <p className="absolute bottom-6 right-6 max-w-[16rem] text-right text-xs uppercase tracking-wide-2 text-cream/60">{current.alt}</p>

      <div className="absolute bottom-6 left-6 flex gap-2" role="tablist" aria-label="Selecionar slide">
        {slides.map((slide, index) => (
          <button key={slide.id} type="button" onClick={() => setActive(index)} className={`h-1 w-8 transition ${index === active ? 'bg-brand' : 'bg-cream/30 hover:bg-cream/60'}`} aria-label={`Ir para slide ${index + 1}: ${slide.title}`} aria-current={index === active} />
        ))}
      </div>

      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 gap-2 md:flex">
        <button type="button" onClick={() => go(-1)} className="border border-cream/20 p-2 text-cream transition hover:border-brand hover:text-gold-light" aria-label="Slide anterior"><FiChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" onClick={() => go(1)} className="border border-cream/20 p-2 text-cream transition hover:border-brand hover:text-gold-light" aria-label="Próximo slide"><FiChevronRight size={20} aria-hidden="true" /></button>
      </div>
    </section>
  )
}
