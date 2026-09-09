import { useState, type FormEvent } from 'react'
import { FiSend } from 'react-icons/fi'
import { validateContact, type ContactErrors } from '../lib/validate'

const emptyForm = { nome: '', email: '', assunto: '', mensagem: '' }

const wrapError = {
  nome: 'nome-error',
  email: 'email-error',
  assunto: 'assunto-error',
  mensagem: 'mensagem-error',
} as const

/** Formulário de contato com validação e envio simulado. */
export function Contact() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(name: keyof typeof emptyForm, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (sending) return

    const nextErrors = validateContact(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).some((k) => nextErrors[k as keyof ContactErrors])) {
      return
    }

    setSending(true)
    // Envio simulado — sem rede. (Documentado como mock no README/portfolio.)
    await new Promise((resolve) => setTimeout(resolve, 900))

    setSending(false)
    setSubmitted(true)
    setValues(emptyForm)
    window.setTimeout(() => setSubmitted(false), 6000)
  }

  const inputClass = (invalid: boolean) =>
    `w-full rounded-lg border bg-zinc-800 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-brand ${
      invalid ? 'border-red-500' : 'border-zinc-700'
    }`

  return (
    <section id="contact" className="mx-auto max-w-2xl px-4 py-16 sm:px-6" aria-label="Contato">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-white">Entre em contato conosco</h1>
        <p className="mt-3 text-zinc-400">
          Tem uma sugestão de conteúdo ou quer reportar um erro? Escreva para a
          gente.
        </p>
      </header>

      {submitted && (
        <div
          role="status"
          className="mb-6 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300"
        >
          🎉 Mensagem enviada com sucesso! Responderemos em breve.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8"
        aria-describedby="form-contato-nota"
      >
        <p id="form-contato-nota" className="sr-only">
          Campos obrigatórios são marcados com asterisco.
        </p>

        <div>
          <label htmlFor="nome" className="mb-1.5 block text-sm font-medium text-zinc-300">
            Nome <span className="text-brand">*</span>
          </label>
          <input
            id="nome"
            type="text"
            value={values.nome}
            onChange={(e) => handleChange('nome', e.target.value)}
            className={inputClass(Boolean(errors.nome))}
            placeholder="Seu nome"
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? wrapError.nome : undefined}
          />
          {errors.nome && (
            <p id={wrapError.nome} role="alert" className="mt-1.5 text-sm text-red-400">
              {errors.nome}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-300">
            E-mail <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={inputClass(Boolean(errors.email))}
            placeholder="voce@exemplo.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? wrapError.email : undefined}
          />
          {errors.email && (
            <p id={wrapError.email} role="alert" className="mt-1.5 text-sm text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="assunto" className="mb-1.5 block text-sm font-medium text-zinc-300">
            Assunto <span className="text-brand">*</span>
          </label>
          <input
            id="assunto"
            type="text"
            value={values.assunto}
            onChange={(e) => handleChange('assunto', e.target.value)}
            className={inputClass(Boolean(errors.assunto))}
            placeholder="Assunto da mensagem"
            aria-invalid={Boolean(errors.assunto)}
            aria-describedby={errors.assunto ? wrapError.assunto : undefined}
          />
          {errors.assunto && (
            <p id={wrapError.assunto} role="alert" className="mt-1.5 text-sm text-red-400">
              {errors.assunto}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="mensagem" className="mb-1.5 block text-sm font-medium text-zinc-300">
            Mensagem <span className="text-brand">*</span>
          </label>
          <textarea
            id="mensagem"
            rows={5}
            value={values.mensagem}
            onChange={(e) => handleChange('mensagem', e.target.value)}
            className={inputClass(Boolean(errors.mensagem))}
            placeholder="Sua mensagem"
            aria-invalid={Boolean(errors.mensagem)}
            aria-describedby={errors.mensagem ? wrapError.mensagem : undefined}
          />
          {errors.mensagem && (
            <p id={wrapError.mensagem} role="alert" className="mt-1.5 text-sm text-red-400">
              {errors.mensagem}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiSend aria-hidden="true" />
          {sending ? 'Enviando…' : 'Enviar'}
        </button>
      </form>
    </section>
  )
}