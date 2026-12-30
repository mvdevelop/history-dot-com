import type { Fonte } from '../types/conteudo'
interface FontesTemaProps { fontes: Fonte[] }
export function FontesTema({ fontes }: FontesTemaProps) { if (!fontes.length) return null; return <section aria-labelledby="fontes-titulo" className="mt-12"><h2 id="fontes-titulo" className="text-2xl font-bold text-cream">Fontes</h2><ul className="mt-4 space-y-3 text-sm text-muted">{fontes.map((fonte) => <li key={`${fonte.titulo}-${fonte.autor}`} className="border-l border-brand/50 pl-4"><span className="text-cream">{fonte.titulo}</span> — {fonte.autor}</li>)}</ul></section> }
