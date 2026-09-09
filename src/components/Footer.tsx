import { Link } from 'react-router-dom'
import { FiMail, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <h5 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-200">
            Sobre Nós
          </h5>
          <p className="text-sm leading-relaxed">
            O History.com reúne os grandes momentos da história em uma
            plataforma educativa e interativa. Explore civilizações,
            revoluções e impérios que moldaram o mundo.
          </p>
        </div>

        <div>
          <h5 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-200">
            Links Úteis
          </h5>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="transition hover:text-brand">
                Início
              </Link>
            </li>
            <li>
              <Link to="/quiz" className="transition hover:text-brand">
                Quiz de História
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-brand">
                Contato
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-200">
            Contato
          </h5>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FiMail aria-hidden="true" className="text-brand" />
              <a href="mailto:exemplo@history.com" className="transition hover:text-brand">
                exemplo@history.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FiPhone aria-hidden="true" className="text-brand" />
              <a href="tel:+551123456789" className="transition hover:text-brand">
                (11) 12345-6789
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href="https://github.com/mvdevelop"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
              aria-label="GitHub do autor"
            >
              <FiGithub size={18} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/mvdevelop"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
              aria-label="LinkedIn do autor"
            >
              <FiLinkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-500">
        &copy; {year} History.com — Todos os direitos reservados.
      </div>
    </footer>
  )
}