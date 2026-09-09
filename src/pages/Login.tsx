import { useState, type FormEvent } from 'react'
import { FaGoogle, FaFacebook } from 'react-icons/fa'
import type { Provider } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

type Mode = 'signin' | 'signup'

/** Tela de autenticação customizada com e-mail/senha e OAuth (Google/Facebook). */
export function Login() {
  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [oauthLoading, setOauthLoading] = useState<Provider | null>(null)

  function resetState() {
    setError(null)
    setLoading(false)
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (loading) return
    resetState()

    if (!email.trim() || !password) {
      setError('Preencha e-mail e senha.')
      return
    }

    setLoading(true)

    const { error: err } =
      mode === 'signin'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password })

    if (err) {
      setError(mode === 'signup' ? err.message : 'E-mail ou senha inválidos.')
      setLoading(false)
      return
    }

    if (mode === 'signup') {
      setMode('signin')
      setPassword('')
      setError('Conta criada! Faça login para continuar.')
      setLoading(false)
      return
    }

    // Login bem-sucedido: o gate de auth (useSession) redireciona para / via onAuthStateChange.
  }

  async function handleOAuth(provider: Provider) {
    setOauthLoading(provider)
    setError(null)
    const { error: err } = await supabase.auth.signInWithOAuth({ provider })
    if (err) setError(err.message)
    setOauthLoading(null)
  }

  const inputClass =
    'w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-brand'

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <img
            src="/history-icon.jpg"
            alt="Logo do History.com"
            className="mx-auto mb-4 h-16 w-16 rounded-xl object-cover"
          />
          <h1 className="text-4xl font-bold text-zinc-100">
            History<span className="text-brand">.com</span>
          </h1>
          <p className="mt-3 text-zinc-400">
            {mode === 'signin'
              ? 'Conecte-se ao History.com para continuar.'
              : 'Crie sua conta gratuita e explore a história.'}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl">
          {/* Tabs */}
          <div
            className="mb-6 grid grid-cols-2 gap-1 rounded-lg bg-zinc-800 p-1"
            role="tablist"
            aria-label="Modo de acesso"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              onClick={() => {
                setMode('signin')
                resetState()
              }}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                mode === 'signin'
                  ? 'bg-zinc-700 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => {
                setMode('signup')
                resetState()
              }}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                mode === 'signup'
                  ? 'bg-zinc-700 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Criar conta
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className={`mb-4 rounded-lg border px-4 py-3 text-sm ${
                error.includes('Criada') || error.includes('criada')
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-red-500/40 bg-red-500/10 text-red-300'
              }`}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-300">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="voce@exemplo.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-zinc-300">
                Senha
              </label>
              <input
                id="password"
                type="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-brand px-4 py-3 text-sm font-bold text-zinc-950 transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
            >
              {loading
                ? mode === 'signin'
                  ? 'Entrando…'
                  : 'Criando conta…'
                : mode === 'signin'
                  ? 'Entrar'
                  : 'Criar conta'}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-zinc-800" />
            <span className="text-xs uppercase tracking-wide text-zinc-500">ou</span>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => void handleOAuth('google')}
              disabled={oauthLoading !== null}
              className="flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaGoogle aria-hidden="true" className="text-red-400" />
              Google
            </button>
            <button
              type="button"
              onClick={() => void handleOAuth('facebook')}
              disabled={oauthLoading !== null}
              className="flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaFacebook aria-hidden="true" className="text-blue-400" />
              Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}