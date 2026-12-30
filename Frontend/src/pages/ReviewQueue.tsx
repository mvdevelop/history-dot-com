import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FiCheck, FiClock, FiExternalLink, FiX } from 'react-icons/fi'
import { api, dataSource } from '../lib/api'
import type { EditProposal } from '../types/editorial'
import { Loading } from '../components/Loading'

export function ReviewQueue() {
  const [proposals, setProposals] = useState<EditProposal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending_review' | 'needs_revision' | 'approved' | 'rejected'>('pending_review')

  async function load() {
    setLoading(true)
    try { setProposals(await api.listProposals()) }
    catch (err) { setError(err instanceof Error ? err.message : 'Não foi possível carregar a fila.') }
    finally { setLoading(false) }
  }

  useEffect(() => { void load() }, [])

  async function decide(proposal: EditProposal, status: 'approved' | 'rejected' | 'needs_revision', note: string) {
    if (!proposal.id) return
    const action = status === 'approved' ? 'aprovar' : status === 'rejected' ? 'rejeitar' : 'solicitar ajustes para'
    if (!window.confirm(`Confirma ${action} esta proposta? Esta decisão ficará registrada.`)) return
    setBusyId(proposal.id)
    try {
      if (proposal.status !== 'pending_review') throw new Error('Esta proposta já recebeu uma decisão.')
      if (status === 'approved' && dataSource !== 'backend') {
        const articles = await api.getArticleById(proposal.article_id)
        const article = articles[0]
        if (!article) throw new Error('Artigo relacionado não encontrado.')
        const versions = await api.listVersions(article.id)
        const nextVersion = (versions[0]?.version_number ?? 0) + 1
        const now = new Date().toISOString()
        await api.createVersion({
          article_id: article.id,
          version_number: nextVersion,
          body: proposal.proposed_content,
          change_summary: proposal.summary,
          author_name: proposal.contributor_name,
          created_at: now,
          status: 'published',
        })
        await api.updateArticle(article.id, { body: proposal.proposed_content, updated_at: now })
      }
      const reviewedAt = new Date().toISOString()
      const reviewData = { status, review_note: note.trim(), reviewer_name: 'Revisor local', reviewed_at: reviewedAt }
      await api.updateProposal(proposal.id, reviewData)
      setProposals((items) => items.map((item) => item.id === proposal.id ? { ...item, ...reviewData } : item))
    } catch { setError('Não foi possível registrar a decisão.') }
    finally { setBusyId(null) }
  }

  const pending = proposals.filter((proposal) => proposal.status === 'pending_review')
  const resolved = proposals.filter((proposal) => proposal.status !== 'pending_review')
  const visibleProposals = filter === 'all' ? proposals : proposals.filter((proposal) => proposal.status === filter)

  if (loading) return <Loading label="Carregando fila de revisão…" />

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
      <Link to="/" className="text-sm text-zinc-400 hover:text-brand">← Voltar ao acervo</Link>
      <header className="mt-8 flex flex-wrap items-end justify-between gap-5">
        <div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Governança editorial</p><h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#f4f1ea]">Fila de revisão</h1><p className="mt-3 max-w-2xl text-zinc-400">Avalie propostas com base em evidências, clareza e neutralidade. Cada decisão fica registrada.</p></div>
        <div className="rounded-2xl border border-amber-100/10 bg-[#191816] px-5 py-4 text-center"><strong className="block text-2xl text-brand">{pending.length}</strong><span className="text-xs uppercase tracking-wider text-zinc-500">pendentes</span></div>
      </header>
      {error && <div role="alert" className="mt-8 rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-red-200">{error}</div>}
      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar propostas">{([['pending_review', 'Pendentes'], ['needs_revision', 'Ajustes'], ['approved', 'Aprovadas'], ['rejected', 'Rejeitadas'], ['all', 'Todas']] as const).map(([value, label]) => <button key={value} type="button" role="tab" aria-selected={filter === value} onClick={() => setFilter(value)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === value ? 'bg-brand text-zinc-950' : 'border border-amber-100/10 text-zinc-400 hover:border-brand/50 hover:text-white'}`}>{label}</button>)}</div>
      <div className="mt-5 space-y-5">
        {visibleProposals.length === 0 && <div className="rounded-2xl border border-dashed border-amber-100/15 p-12 text-center text-zinc-500">Nenhuma proposta neste filtro.</div>}
        {visibleProposals.map((proposal) => proposal.status === 'pending_review' ? <ProposalCard key={proposal.id} proposal={proposal} busy={busyId === proposal.id} onDecide={decide} /> : <DecisionCard key={proposal.id} proposal={proposal} />)}
      </div>
      {resolved.length > 0 && <section className="mt-14"><h2 className="text-xl font-semibold text-[#f4f1ea]">Decisões recentes</h2><div className="mt-4 space-y-3">{resolved.map((proposal) => <div key={proposal.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-100/10 bg-[#151513] px-4 py-3 text-sm"><span className="text-zinc-300">{proposal.summary}</span><span className={proposal.status === 'approved' ? 'text-emerald-300' : 'text-red-300'}>{proposal.status === 'approved' ? 'Aprovada' : proposal.status === 'needs_revision' ? 'Ajustes solicitados' : 'Rejeitada'}</span></div>)}</div></section>}
    </section>
  )
}

function renderWordDiff(current: string, proposed: string): ReactNode {
  const oldWords = current.split(/(\\s+)/)
  const newWords = proposed.split(/(\\s+)/)
  const oldSet = new Set(oldWords.filter((word) => word.trim()))
  return newWords.map((word, index) => word.trim() && !oldSet.has(word) ? <mark key={`${word}-${index}`} className="rounded bg-emerald-400/20 px-0.5 text-emerald-200">{word}</mark> : <span key={`${word}-${index}`}>{word}</span>)
}

function removedWords(current: string, proposed: string): string[] {
  const newSet = new Set(proposed.split(/(\\s+)/).filter((word) => word.trim()))
  return current.split(/(\\s+)/).filter((word) => word.trim() && !newSet.has(word))
}

function DecisionCard({ proposal }: { proposal: EditProposal }) {
  const label = proposal.status === 'approved' ? 'Aprovada' : proposal.status === 'needs_revision' ? 'Ajustes solicitados' : 'Rejeitada'
  const tone = proposal.status === 'approved' ? 'text-emerald-300' : proposal.status === 'needs_revision' ? 'text-amber-300' : 'text-red-300'
  return <article className="rounded-2xl border border-amber-100/10 bg-[#151513] p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold text-zinc-200">{proposal.summary}</h2><p className="mt-1 text-sm text-zinc-500">Enviada por {proposal.contributor_name}</p></div><span className={`text-sm font-semibold ${tone}`}>{label}</span></div>{proposal.review_note && <p className="mt-4 border-l-2 border-amber-300/50 pl-3 text-sm leading-6 text-zinc-400">{proposal.review_note}</p>}{proposal.reviewed_at && <p className="mt-3 text-xs text-zinc-600">Decisão por {proposal.reviewer_name ?? 'revisor'} em {new Date(proposal.reviewed_at).toLocaleString('pt-BR')}</p>}</article>
}

function ProposalCard({ proposal, busy, onDecide }: { proposal: EditProposal; busy: boolean; onDecide: (proposal: EditProposal, status: 'approved' | 'rejected' | 'needs_revision', note: string) => void }) {
  const [note, setNote] = useState('')
  const [currentBody, setCurrentBody] = useState('Carregando versão atual…')
  const [articleSlug, setArticleSlug] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    void api.getArticleById(proposal.article_id).then((articles) => {
      if (active) {
        setCurrentBody(articles[0]?.body ?? 'Artigo não encontrado.')
        setArticleSlug(articles[0]?.slug ?? null)
      }
    }).catch(() => { if (active) setCurrentBody('Não foi possível carregar a versão atual.') })
    return () => { active = false }
  }, [proposal.article_id])
  return <article className="rounded-3xl border border-amber-100/10 bg-[#191816] p-6 shadow-xl shadow-black/10 sm:p-8"><div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300"><FiClock /> Aguardando revisão</div><h2 className="mt-3 text-xl font-semibold text-[#f4f1ea]">{proposal.summary}</h2><p className="mt-2 text-sm text-zinc-500">Enviada por {proposal.contributor_name} em {new Date(proposal.created_at).toLocaleDateString('pt-BR')}</p></div>{articleSlug && <Link to={`/article/${articleSlug}`} className="inline-flex items-center gap-2 text-sm text-brand hover:underline">Ver artigo <FiExternalLink /></Link>}</div><div className="mt-6 grid gap-5 lg:grid-cols-2"><div><h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Versão atual</h3><p className="mt-2 rounded-xl border border-amber-100/10 bg-[#11110f] p-4 text-sm leading-6 text-zinc-400">{currentBody}</p></div><div><h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">Conteúdo proposto</h3><p className="mt-2 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-sm leading-6 text-zinc-200">{renderWordDiff(currentBody, proposal.proposed_content)}</p>{removedWords(currentBody, proposal.proposed_content).length > 0 && <p className="mt-2 text-xs leading-5 text-red-300"><span className="font-semibold uppercase tracking-wider">Removido: </span><del>{removedWords(currentBody, proposal.proposed_content).join(' ')}</del></p>}</div><div className="lg:col-span-2"><h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Fonte apresentada</h3><a href={proposal.source_url} target="_blank" rel="noreferrer" className="mt-2 block break-all rounded-xl border border-amber-100/10 bg-[#11110f] p-4 text-sm text-brand hover:underline">{proposal.source_url}</a></div></div><div className="mt-6 border-t border-amber-100/10 pt-5"><label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">Nota da revisão *</label><textarea value={note} onChange={(event) => setNote(event.target.value)} rows={2} placeholder="Explique a decisão ou peça uma correção específica…" className="mt-2 w-full rounded-xl border border-amber-100/10 bg-[#11110f] px-4 py-3 text-sm text-zinc-200 outline-none focus:border-brand" /><div className="mt-4 flex flex-wrap justify-end gap-3"><button disabled={busy || !note.trim()} onClick={() => onDecide(proposal, 'rejected', note)} className="inline-flex items-center gap-2 rounded-xl border border-red-400/30 px-4 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-400/10 disabled:opacity-50"><FiX /> Rejeitar</button><button disabled={busy || !note.trim()} onClick={() => onDecide(proposal, 'needs_revision', note)} className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 px-4 py-2.5 text-sm font-semibold text-amber-300 hover:bg-amber-400/10 disabled:opacity-50"><FiClock /> Pedir ajustes</button><button disabled={busy || !note.trim()} onClick={() => onDecide(proposal, 'approved', note)} className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-300 disabled:opacity-50"><FiCheck /> Aprovar proposta</button></div></div></article>
}
