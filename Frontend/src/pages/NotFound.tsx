import { Link } from 'react-router-dom'
import { FiHome } from 'react-icons/fi'

/** Página 404. */
export function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">Página não encontrada</h1>
      <p className="mt-3 max-w-md text-zinc-400">
        O endereço que você tentou acessar não existe ou foi movido.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-brand-dark"
      >
        <FiHome aria-hidden="true" />
        Voltar ao início
      </Link>
    </section>
  )
}