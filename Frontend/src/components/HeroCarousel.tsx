import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { slides } from '../data/slides'

/** Carrossel de destaque da home com navegação por botões e dots. */
export function HeroCarousel() {
  const [active, setActive] = useState(0)
  const total = slides.length

  if (total === 0) return null

  const current = slides[active]

  function go(direction: 1 | -1) {
    setActive((prev) => (prev + direction + total) % total)
  }

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques de história"
      className="relative overflow-hidden border-b border-amber-100/10 bg-[#11110f]"
    >
      <div className="relative aspect-[21/9] max-h-[520px] w-full">
        {slides.map((slide, index) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              index === active ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={index !== active}
          />
        ))}
        {/* Overlay para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0c] via-[#0d0d0c]/55 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 pb-10 sm:p-12 sm:pb-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            {current.title}
          </h2>
          <p className="mt-3 max-w-xl text-zinc-300">{current.caption}</p>
        </div>
      </div>

      <button
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-zinc-950/50 p-2.5 text-white backdrop-blur transition hover:bg-zinc-950/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        aria-label="Slide anterior"
      >
        <FiChevronLeft size={22} aria-hidden="true" />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-zinc-950/50 p-2.5 text-white backdrop-blur transition hover:bg-zinc-950/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        aria-label="Próximo slide"
      >
        <FiChevronRight size={22} aria-hidden="true" />
      </button>

      <div
        className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2"
        role="tablist"
        aria-label="Selecionar slide"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setActive(index)}
            className={`h-2.5 w-2.5 rounded-full transition ${
              index === active ? 'bg-brand' : 'bg-zinc-600 hover:bg-zinc-400'
            }`}
            aria-label={`Ir para slide ${index + 1}: ${slide.title}`}
            aria-current={index === active}
          />
        ))}
      </div>
    </section>
  )
}