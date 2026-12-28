import { Link } from 'react-router-dom'
import { FiBookOpen, FiGithub, FiLinkedin } from 'react-icons/fi'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-amber-100/10 bg-[#0b0b0a] text-zinc-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold text-[#f4f1ea]"><FiBookOpen className="text-brand" /> History<span className="text-brand">.com</span></div>
          <p className="mt-4 max-w-sm text-sm leading-7">Um acervo histórico aberto, feito para aprender, consultar fontes e contribuir com responsabilidade.</p>
        </div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200">Explorar</h2><ul className="mt-4 space-y-3 text-sm"><li><Link to="/" className="hover:text-brand">Acervo histórico</Link></li><li><Link to="/quiz" className="hover:text-brand">Quiz de história</Link></li><li><Link to="/contribute" className="hover:text-brand">Contribuir com fontes</Link></li></ul></div>
        <div><h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200">Projeto</h2><ul className="mt-4 space-y-3 text-sm"><li><Link to="/contact" className="hover:text-brand">Fale conosco</Link></li><li><a href="https://github.com/mvdevelop" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-brand"><FiGithub /> Código do projeto</a></li><li><a href="https://www.linkedin.com/in/mvdevelop" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-brand"><FiLinkedin /> LinkedIn</a></li></ul></div>
      </div>
      <div className="border-t border-amber-100/10 px-4 py-5 text-center text-xs text-zinc-600">© {year} History.com · Conteúdo em construção colaborativa</div>
    </footer>
  )
}
