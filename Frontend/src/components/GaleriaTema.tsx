import { useState } from 'react'
import type { ImagemTema } from '../types/conteudo'

interface GaleriaTemaProps { imagens: ImagemTema[] }

export function GaleriaTema({ imagens }: GaleriaTemaProps) {
  const [active, setActive] = useState<number | null>(null)
  if (imagens.length === 0) return null
  const imagem = active === null ? null : imagens[active]
  return <section aria-labelledby="galeria-titulo" className="mt-12"><h2 id="galeria-titulo" className="text-2xl font-bold text-cream">Galeria</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{imagens.map((item, index) => <button type="button" key={item.src} onClick={() => setActive(index)} className="group overflow-hidden border border-cream/10 bg-surface text-left focus-visible:outline-none"><img src={item.src} alt={item.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" /><span className="block p-3 text-xs leading-relaxed text-muted">{item.legenda}</span></button>)}</div>{imagem && <div role="dialog" aria-modal="true" aria-label="Imagem ampliada" className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-6" onClick={() => setActive(null)}><div className="max-w-4xl" onClick={(event) => event.stopPropagation()}><img src={imagem.src} alt={imagem.alt} className="max-h-[75vh] w-auto object-contain" /><p className="mt-4 text-sm text-cream">{imagem.legenda}</p><p className="mt-2 text-xs text-muted">{imagem.notaImagem}</p><button type="button" onClick={() => setActive(null)} className="mt-5 rounded-sm border border-cream/25 px-4 py-2 text-sm text-cream hover:border-brand hover:text-gold-light">Fechar (Esc)</button></div></div>}</section>
}
