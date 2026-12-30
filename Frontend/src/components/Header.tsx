import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiChevronDown, FiLogOut, FiMenu, FiSearch, FiX } from 'react-icons/fi'
import { useSession } from '../hooks/useSession'
import { useRole } from '../hooks/useRole'
import { canManage, canReview } from '../lib/permissions'

export function Header() {
  const { session, signOut } = useSession()
  const { role } = useRole()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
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
    setUserMenuOpen(false)
    navigate('/login')
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-2 py-2 text-xs font-medium uppercase tracking-wide-2 transition focus-visible:outline-none ${
      isActive ? 'text-brand after:absolute after:inset-x-2 after:bottom-0 after:h-px after:bg-brand' : 'text-muted hover:text-cream'
    }`

  const initial = session?.user.email.charAt(0).toUpperCase() ?? ''

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6" aria-label="Navegação principal">
        <Link to="/" className="shrink-0 text-lg font-bold tracking-tight text-cream" aria-label="History.com — início" onClick={() => setOpen(false)}>
          History<span className="text-brand">.com</span>
        </Link>

        <div className="hidden items-center gap-4 lg:flex">
          <NavLink to="/" end className={navLinkClass}>Início</NavLink>
          <NavLink to="/quiz" className={navLinkClass}>Quiz</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contato</NavLink>
          <NavLink to="/contribute" className={navLinkClass}>Contribuir</NavLink>
          {(canReview(role) || canManage(role)) && <div className="ml-2 flex items-center gap-4 border-l border-cream/10 pl-4">
            {canReview(role) && <NavLink to="/review" className={navLinkClass}>Revisão</NavLink>}
            {canManage(role) && <><NavLink to="/dashboard" className={navLinkClass}>Painel</NavLink><NavLink to="/moderation" className={navLinkClass}>Moderação</NavLink></>}
          </div>}
        </div>

        <div className="flex items-center gap-3">
          <form onSubmit={handleSearch} className="relative hidden md:block" role="search">
            <label htmlFor="busca" className="sr-only">Buscar conteúdo</label>
            <FiSearch aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input id="busca" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar... (ex: Roma)" className="w-56 rounded-sm border border-cream/10 bg-surface py-2 pl-9 pr-3 text-sm text-cream placeholder:text-muted outline-none transition focus:border-brand/60" />
          </form>

          {session?.user && <div className="relative hidden lg:block">
            <button type="button" onClick={() => setUserMenuOpen((value) => !value)} className="flex items-center gap-2 text-sm text-muted hover:text-cream" aria-expanded={userMenuOpen} aria-haspopup="menu">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand font-bold text-ink">{initial}</span>
              <FiChevronDown aria-hidden="true" className={`transition ${userMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {userMenuOpen && <div className="absolute right-0 top-11 z-10 w-56 rounded-sm border border-cream/10 bg-surface p-2" role="menu">
              <p className="truncate border-b border-cream/10 px-3 py-2 text-xs text-muted">{session.user.email}</p>
              {canManage(role) && <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="block px-3 py-2 text-sm text-cream hover:text-gold-light">Painel</Link>}
              <button type="button" onClick={handleSignOut} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-muted hover:text-gold-light"><FiLogOut aria-hidden="true" /> Sair</button>
            </div>}
          </div>}

          <button type="button" onClick={() => setOpen((value) => !value)} className="p-2 text-muted hover:text-cream lg:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu-mobile">
            {open ? <FiX size={20} aria-hidden="true" /> : <FiMenu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && <div id="menu-mobile" className="border-b border-cream/10 bg-ink px-6 py-4 lg:hidden">
        <div className="flex flex-col">
          <NavLink to="/" end className={navLinkClass} onClick={() => setOpen(false)}>Início</NavLink>
          <NavLink to="/quiz" className={navLinkClass} onClick={() => setOpen(false)}>Quiz</NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={() => setOpen(false)}>Contato</NavLink>
          <NavLink to="/contribute" className={navLinkClass} onClick={() => setOpen(false)}>Contribuir</NavLink>
          {canReview(role) && <NavLink to="/review" className={navLinkClass} onClick={() => setOpen(false)}>Revisão</NavLink>}
          {canManage(role) && <><NavLink to="/dashboard" className={navLinkClass} onClick={() => setOpen(false)}>Painel</NavLink><NavLink to="/moderation" className={navLinkClass} onClick={() => setOpen(false)}>Moderação</NavLink></>}
          <form onSubmit={handleSearch} className="relative mt-4" role="search">
            <label htmlFor="busca-mobile" className="sr-only">Buscar conteúdo</label>
            <FiSearch aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input id="busca-mobile" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar... (ex: Roma)" className="w-full rounded-sm border border-cream/10 bg-surface py-3 pl-9 pr-3 text-sm text-cream placeholder:text-muted outline-none focus:border-brand/60" />
          </form>
          {session?.user && <button type="button" onClick={handleSignOut} className="mt-4 flex items-center gap-2 border-t border-cream/10 pt-4 text-left text-sm text-muted hover:text-gold-light"><FiLogOut aria-hidden="true" /> Sair de {session.user.email}</button>}
        </div>
      </div>}
    </header>
  )
}
