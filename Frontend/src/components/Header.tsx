import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiLogOut, FiSearch, FiMenu, FiX } from 'react-icons/fi'
import { useSession } from '../hooks/useSession'

export function Header() {
  const { session, signOut } = useSession()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/?q=${encodeURIComponent(q)}`)
    setOpen(false)
  }

  async function handleSignOut() {
    await signOut()
    navigate('/login')
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-zinc-800 text-brand'
        : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-amber-100/10 bg-[#11110f]/85 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
        aria-label="Navegação principal"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5"
          aria-label="History.com — início"
          onClick={() => setOpen(false)}
        >
          <img
            src="/history-icon.jpg"
            alt=""
            className="h-9 w-9 rounded-md object-cover"
          />
          <span className="text-lg font-bold tracking-tight text-white">
            History<span className="text-brand">.com</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          <NavLink to="/" end className={navLinkClass}>
            Início
          </NavLink>
          <NavLink to="/quiz" className={navLinkClass}>
            Quiz
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contato
          </NavLink>
          <NavLink to="/contribute" className={navLinkClass}>
            Contribuir
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            Painel
          </NavLink>
          <NavLink to="/moderation" className={navLinkClass}>
            Moderação
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <form
            onSubmit={handleSearch}
            className="hidden items-center md:flex"
            role="search"
          >
            <label htmlFor="busca" className="sr-only">
              Buscar conteúdo
            </label>
            <input
              id="busca"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar… (ex.: Roma)"
              className="w-44 rounded-l-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-brand lg:w-56"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-r-lg border border-l-0 border-zinc-700 bg-zinc-800 px-3 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-700 hover:text-white"
              aria-label="Buscar"
            >
              <FiSearch aria-hidden="true" />
            </button>
          </form>

          {session?.user && (
            <div className="hidden items-center gap-2 lg:flex">
              <span className="max-w-[10rem] truncate text-sm text-zinc-400">
                {session.user.email}
              </span>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-2 text-sm font-medium text-zinc-300 transition hover:border-red-500/50 hover:text-red-400"
              >
                <FiLogOut aria-hidden="true" />
                Sair
              </button>
            </div>
          )}

          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-zinc-300 transition hover:bg-zinc-800 hover:text-white lg:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <FiX size={20} aria-hidden="true" /> : <FiMenu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="menu-mobile"
          className="border-t border-zinc-800 bg-zinc-900 px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={navLinkClass} onClick={() => setOpen(false)}>
              Início
            </NavLink>
            <NavLink to="/quiz" className={navLinkClass} onClick={() => setOpen(false)}>
              Quiz
            </NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={() => setOpen(false)}>
              Contato
            </NavLink>
            <NavLink to="/contribute" className={navLinkClass} onClick={() => setOpen(false)}>
              Contribuir
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass} onClick={() => setOpen(false)}>
              Painel
            </NavLink>
            <NavLink to="/moderation" className={navLinkClass} onClick={() => setOpen(false)}>
              Moderação
            </NavLink>

            <form onSubmit={handleSearch} className="mt-3 flex" role="search">
              <label htmlFor="busca-mobile" className="sr-only">
                Buscar conteúdo
              </label>
              <input
                id="busca-mobile"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar conteúdo…"
                className="flex-1 rounded-l-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-brand"
              />
              <button
                type="submit"
                className="rounded-r-lg border border-l-0 border-zinc-700 bg-zinc-800 px-3 py-2 text-zinc-300"
                aria-label="Buscar"
              >
                <FiSearch aria-hidden="true" />
              </button>
            </form>

            {session?.user && (
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-zinc-800 pt-3">
                <span className="truncate text-sm text-zinc-400">{session.user.email}</span>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-2 text-sm text-zinc-300 transition hover:border-red-500/50 hover:text-red-400"
                >
                  <FiLogOut aria-hidden="true" />
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}