import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin } from 'react-icons/fi'

export function Footer() {
  const year = new Date().getFullYear()
  return <footer className="border-t border-cream/10 bg-ink text-muted">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[2fr_1fr_1fr]">
      <div>
        <Link to="/" className="text-lg font-bold tracking-tight text-cream">History<span className="text-brand">.com</span></Link>
        <p className="mt-4 max-w-sm text-sm leading-relaxed">Um acervo histórico aberto, feito para aprender, consultar fontes e contribuir com responsabilidade.</p>
      </div>
      <div><h2 className="eyebrow text-cream">Explorar</h2><ul className="mt-4 space-y-1.5 text-sm"><li><Link to="/" className="block py-1.5 hover:text-gold-light">Acervo histórico</Link></li><li><Link to="/quiz" className="block py-1.5 hover:text-gold-light">Quiz de história</Link></li><li><Link to="/contribute" className="block py-1.5 hover:text-gold-light">Contribuir com fontes</Link></li></ul></div>
      <div><h2 className="eyebrow text-cream">Projeto</h2><ul className="mt-4 space-y-1.5 text-sm"><li><Link to="/contact" className="block py-1.5 hover:text-gold-light">Fale conosco</Link></li><li><a href="https://github.com/mvdevelop" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-1.5 hover:text-gold-light"><FiGithub aria-hidden="true" /> Código do projeto</a></li><li><a href="https://www.linkedin.com/in/mvdevelop" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 py-1.5 hover:text-gold-light"><FiLinkedin aria-hidden="true" /> LinkedIn</a></li></ul></div>
    </div>
    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-cream/10 px-6 py-6 text-xs uppercase tracking-wide-2 sm:flex-row"><span>© {year} History.com</span><span>Conteúdo em construção colaborativa</span></div>
  </footer>
}
