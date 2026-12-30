import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiBookOpen, FiCheckCircle, FiClock } from 'react-icons/fi'
import { api } from '../lib/api'
import type { Article, ArticleVersion, Source } from '../types/editorial'
import { Loading } from '../components/Loading'

export function ArticlePage() {
  const { slug = '' } = useParams()
  const [article, setArticle] = useState<Article | null>(null)
  const [sources, setSources] = useState<Source[]>([])
  const [versions, setVersions] = useState<ArticleVersion[]>([])
  const [selectedVersion, setSelectedVersion] = useState<ArticleVersion | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const articles = await api.getArticle(slug)
        if (!active) return
        const current = articles[0] ?? null
        setArticle(current)
        if (current) {
          setSources(await api.listSources(current.id))
          setVersions(await api.listVersions(current.id))
        }
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Não foi possível carregar o artigo.')
      } finally {
        if (active) setLoading(false)
      }
    }
    void load()
    return () => { active = false }
  }, [slug])

  if (loading) return <Loading label="Carregando artigo…" />
  if (error || !article) {
    return <div className="mx-auto max-w-2xl px-4 py-24 text-center"><h1 className="text-3xl font-semibold text-white">Artigo não encontrado</h1><p className="mt-3 text-zinc-400">{error ?? 'Este artigo ainda não foi publicado.'}</p><Link to="/" className="mt-6 inline-block text-brand hover:underline">Voltar ao acervo</Link></div>
  }

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
      <Link to="/" className="text-sm text-zinc-400 transition hover:text-brand">← Voltar ao acervo</Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-emerald-300"><FiCheckCircle /> Publicado</span>
            <span className="inline-flex items-center gap-1.5 text-zinc-500"><FiClock /> Atualizado em {new Date(article.updated_at).toLocaleDateString('pt-BR')}</span>
          </div>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#f4f1ea] sm:text-6xl">{article.title}</h1>
          <p className="mt-6 border-l-2 border-brand pl-5 text-xl leading-relaxed text-zinc-300">{article.summary}</p>
          <div className="mt-10 space-y-6 text-lg leading-8 text-zinc-300"><p>{article.body}</p></div>
          <div className="mt-12 rounded-2xl border border-brand/20 bg-brand/5 p-6"><p className="text-sm font-semibold uppercase tracking-wider text-brand">Ajude a melhorar este artigo</p><p className="mt-2 text-sm leading-6 text-zinc-400">Encontrou um erro ou possui uma fonte melhor? Todas as propostas passam por revisão antes da publicação.</p><div className="mt-4 flex flex-wrap gap-3"><Link to={`/contribute?article=${article.id}`} className="inline-flex rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-brand-dark">Sugerir correção</Link><Link to={`/moderation?article=${article.id}`} className="inline-flex rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-300 hover:border-brand hover:text-brand">Sinalizar problema</Link></div></div>
          <section className="mt-12 border-t border-amber-100/10 pt-8" aria-labelledby="historico-titulo">
            <div className="flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-brand">Transparência editorial</p><h2 id="historico-titulo" className="mt-2 text-2xl font-semibold text-[#f4f1ea]">Histórico de versões</h2></div><span className="text-sm text-zinc-500">{versions.length} {versions.length === 1 ? 'versão' : 'versões'}</span></div>
            <div className="mt-5 space-y-3">{versions.map((version) => <button key={version.id} type="button" onClick={() => setSelectedVersion(version)} className="w-full rounded-2xl border border-amber-100/10 bg-[#191816] p-4 text-left transition hover:border-brand/50"><div className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold text-zinc-200">Versão {version.version_number} · {version.change_summary}</span><span className="text-xs text-zinc-500">{new Date(version.created_at).toLocaleDateString('pt-BR')}</span></div><p className="mt-2 text-sm text-zinc-500">Por {version.author_name}</p></button>)}</div>
            {selectedVersion && <div className="mt-5 rounded-2xl border border-brand/25 bg-brand/5 p-5"><div className="flex items-center justify-between gap-3"><h3 className="font-semibold text-brand">Versão {selectedVersion.version_number}</h3><button type="button" onClick={() => setSelectedVersion(null)} className="text-xs text-zinc-400 hover:text-white">Fechar</button></div><p className="mt-4 leading-7 text-zinc-300">{selectedVersion.body}</p></div>}
          </section>
        </div>
        <aside className="h-fit rounded-2xl border border-amber-100/10 bg-[#191816] p-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#f4f1ea]"><FiBookOpen className="text-brand" /> Sobre este artigo</div>
          <dl className="mt-5 space-y-4 text-sm"><div><dt className="text-zinc-500">Qualidade</dt><dd className="mt-1 text-emerald-300">{article.quality === 'reviewed' ? 'Revisado' : 'Básico'}</dd></div><div><dt className="text-zinc-500">Fontes</dt><dd className="mt-1 text-zinc-200">{sources.length} {sources.length === 1 ? 'referência' : 'referências'}</dd></div><div><dt className="text-zinc-500">Status editorial</dt><dd className="mt-1 text-zinc-200">Publicado</dd></div></dl>
          {sources.length > 0 && <div className="mt-6 border-t border-amber-100/10 pt-5"><h2 className="text-sm font-semibold text-[#f4f1ea]">Referências</h2><ol className="mt-3 space-y-4">{sources.map((source, index) => <li key={source.id} className="text-xs leading-5 text-zinc-400"><span className="mr-1 text-brand">[{index + 1}]</span>{source.author}. <span className="text-zinc-300">{source.title}</span>. {source.publisher}, {source.year}.<a href={source.url} target="_blank" rel="noreferrer" className="mt-1 block break-all text-brand hover:underline">Consultar fonte</a></li>)}</ol></div>}
        </aside>
      </div>
    </article>
  )
}
