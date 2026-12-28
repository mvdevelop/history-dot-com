import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiActivity, FiAlertCircle, FiCheckCircle, FiClock, FiUsers } from 'react-icons/fi'
import { mockApi } from '../lib/mockApi'
import type { Article, EditProposal } from '../types/editorial'
import { Loading } from '../components/Loading'
import { useRole } from '../hooks/useRole'
import { roleLabels, type UserRole } from '../lib/permissions'

export function EditorialDashboard() {
  const { role, setRole } = useRole()
  const [articles, setArticles] = useState<Article[]>([])
  const [proposals, setProposals] = useState<EditProposal[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    Promise.all([mockApi.listArticles(), mockApi.listProposals()]).then(([nextArticles, nextProposals]) => { setArticles(nextArticles); setProposals(nextProposals) }).finally(() => setLoading(false))
  }, [])
  if (loading) return <Loading label="Carregando painel editorial…" />
  const pending = proposals.filter((item) => item.status === 'pending_review').length
  const approved = proposals.filter((item) => item.status === 'approved').length
  const revisions = proposals.filter((item) => item.status === 'needs_revision').length
  const contributors = new Set(proposals.map((item) => item.contributor_name)).size
  const cards = [{ label: 'Artigos publicados', value: articles.length, icon: FiActivity, tone: 'text-brand' }, { label: 'Aguardando revisão', value: pending, icon: FiClock, tone: 'text-amber-300' }, { label: 'Propostas aprovadas', value: approved, icon: FiCheckCircle, tone: 'text-emerald-300' }, { label: 'Colaboradores ativos', value: contributors, icon: FiUsers, tone: 'text-sky-300' }]
  return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20"><header className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Transparência do projeto</p><h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#f4f1ea]">Painel editorial</h1><p className="mt-3 max-w-2xl text-zinc-400">Uma visão geral da atividade de revisão e da evolução do acervo.</p></div><div className="flex flex-wrap items-center gap-3"><label className="text-xs text-zinc-500">Modo local<select value={role} onChange={(event) => setRole(event.target.value as UserRole)} className="ml-2 rounded-lg border border-amber-100/10 bg-[#191816] px-3 py-2 text-sm text-zinc-200 outline-none focus:border-brand">{(['visitor', 'contributor', 'reviewer', 'admin'] as UserRole[]).map((item) => <option key={item} value={item}>{roleLabels[item]}</option>)}</select></label><Link to="/review" className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-brand-dark">Abrir fila de revisão</Link></div></header><div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({ label, value, icon: Icon, tone }) => <div key={label} className="rounded-2xl border border-amber-100/10 bg-[#191816] p-5"><Icon className={`${tone} text-xl`} /><p className="mt-5 text-3xl font-semibold text-[#f4f1ea]">{value}</p><p className="mt-1 text-sm text-zinc-500">{label}</p></div>)}</div><div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><section className="rounded-2xl border border-amber-100/10 bg-[#191816] p-6"><div className="flex items-center justify-between"><h2 className="text-lg font-semibold text-[#f4f1ea]">Saúde editorial</h2><FiCheckCircle className="text-emerald-300" /></div><div className="mt-6 space-y-5"><Metric label="Propostas aprovadas" value={approved} total={proposals.length} tone="bg-emerald-400" /><Metric label="Ajustes solicitados" value={revisions} total={proposals.length} tone="bg-amber-400" /><Metric label="Em revisão" value={pending} total={proposals.length} tone="bg-sky-400" /></div></section><section className="rounded-2xl border border-amber-100/10 bg-[#191816] p-6"><div className="flex items-center gap-2"><FiAlertCircle className="text-brand" /><h2 className="text-lg font-semibold text-[#f4f1ea]">Próximas ações</h2></div><ul className="mt-5 space-y-4 text-sm leading-6 text-zinc-400"><li>Revise as propostas pendentes para manter o acervo atualizado.</li><li>Solicite fontes adicionais em alterações controversas.</li><li>Priorize artigos com poucas referências.</li></ul><Link to="/contribute" className="mt-6 inline-block text-sm font-semibold text-brand hover:underline">Fazer uma contribuição →</Link></section></div></section>
}

function Metric({ label, value, total, tone }: { label: string; value: number; total: number; tone: string }) { const percent = total ? Math.round((value / total) * 100) : 0; return <div><div className="flex justify-between text-sm"><span className="text-zinc-400">{label}</span><span className="text-zinc-200">{value} <span className="text-zinc-600">/ {total}</span></span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800"><div className={`h-full rounded-full ${tone}`} style={{ width: `${percent}%` }} /></div></div> }
