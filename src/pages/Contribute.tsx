import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FiCheckCircle, FiSend } from 'react-icons/fi'
import { mockApi } from '../lib/mockApi'

export function Contribute() {
  const [params] = useSearchParams()
  const articleId = Number(params.get('article') || 1)
  const [form, setForm] = useState({ name: '', email: '', summary: '', content: '', source: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!form.name.trim() || !form.summary.trim() || !form.content.trim() || !form.source.trim()) return
    setStatus('sending')
    try {
      await mockApi.createProposal({
        article_id: articleId,
        contributor_name: form.name.trim(),
        contributor_email: form.email.trim(),
        summary: form.summary.trim(),
        proposed_content: form.content.trim(),
        source_url: form.source.trim(),
        status: 'pending_review',
        created_at: new Date().toISOString(),
      })
      setStatus('success')
      setForm({ name: '', email: '', summary: '', content: '', source: '' })
    } catch {
      setStatus('error')
    }
  }

  const input = 'w-full rounded-xl border border-amber-100/10 bg-[#191816] px-4 py-3 text-sm text-[#f4f1ea] outline-none transition placeholder:text-zinc-600 focus:border-brand focus:ring-2 focus:ring-brand/20'

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <Link to="/" className="text-sm text-zinc-400 hover:text-brand">← Voltar ao acervo</Link>
      <header className="mt-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Contribuição voluntária</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#f4f1ea] sm:text-5xl">Ajude a tornar a história mais verificável.</h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-400">Envie uma correção ou complemento. Toda proposta passa por revisão antes de ser publicada.</p>
      </header>

      {status === 'success' && <div role="status" className="mt-8 flex gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-200"><FiCheckCircle className="mt-0.5 shrink-0" /> Proposta recebida. Ela está aguardando revisão editorial.</div>}
      {status === 'error' && <div role="alert" className="mt-8 rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-red-200">Não foi possível enviar a proposta. Verifique se o json-server está em execução.</div>}

      <form onSubmit={submit} className="mt-10 space-y-5 rounded-3xl border border-amber-100/10 bg-[#131311] p-6 shadow-2xl shadow-black/20 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm text-zinc-300">Seu nome *<input required className={`${input} mt-2`} value={form.name} onChange={(e) => update('name', e.target.value)} /></label>
          <label className="text-sm text-zinc-300">E-mail (opcional)<input type="email" className={`${input} mt-2`} value={form.email} onChange={(e) => update('email', e.target.value)} /></label>
        </div>
        <label className="block text-sm text-zinc-300">Resumo da alteração *<input required className={`${input} mt-2`} placeholder="Ex.: corrigir a data de início" value={form.summary} onChange={(e) => update('summary', e.target.value)} /></label>
        <label className="block text-sm text-zinc-300">Conteúdo proposto *<textarea required rows={7} className={`${input} mt-2 resize-y`} placeholder="Escreva em suas próprias palavras e mantenha o tom neutro." value={form.content} onChange={(e) => update('content', e.target.value)} /></label>
        <label className="block text-sm text-zinc-300">Fonte que sustenta a proposta *<input required type="url" className={`${input} mt-2`} placeholder="https://..." value={form.source} onChange={(e) => update('source', e.target.value)} /></label>
        <button disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-brand-dark disabled:opacity-60"><FiSend /> {status === 'sending' ? 'Enviando…' : 'Enviar para revisão'}</button>
      </form>
    </section>
  )
}
