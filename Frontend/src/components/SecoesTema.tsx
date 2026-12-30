import type { SecaoTema } from '../types/conteudo'
interface SecoesTemaProps { secoes: SecaoTema[] }
export function SecoesTema({ secoes }: SecoesTemaProps) { if (!secoes.length) return null; return <div className="mt-12 max-w-prose space-y-10">{secoes.map((secao) => <section key={secao.titulo}><h2 className="text-2xl font-bold text-cream">{secao.titulo}</h2>{secao.paragrafos.map((paragrafo) => <p key={paragrafo} className="mt-4 leading-relaxed text-muted">{paragrafo}</p>)}</section>)}</div> }
