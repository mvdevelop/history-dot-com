import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Home } from './pages/Home'
import { ContentDetail } from './pages/ContentDetail'
import { Quiz } from './pages/Quiz'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'
import { Contribute } from './pages/Contribute'
import { ArticlePage } from './pages/ArticlePage'
import { ReviewQueue } from './pages/ReviewQueue'
import { EditorialDashboard } from './pages/EditorialDashboard'
import { Moderation } from './pages/Moderation'
import { Acervo } from './pages/Acervo'
import { Tema } from './pages/Tema'
import { ProtectedRoute } from './components/ProtectedRoute'

/** Rotas públicas durante a fase de desenvolvimento sem login obrigatório. */
function AppShell() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/acervo" element={<Acervo />} />
        <Route path="/tema/:slug" element={<Tema />} />
        <Route path="/content/:id" element={<ContentDetail />} />
        <Route path="/article/:slug" element={<ArticlePage />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contribute" element={<Contribute />} />
        <Route element={<ProtectedRoute required="review" />}>
          <Route path="/review" element={<ReviewQueue />} />
        </Route>
        <Route element={<ProtectedRoute required="manage" />}>
          <Route path="/dashboard" element={<EditorialDashboard />} />
        </Route>
        <Route path="/moderation" element={<Moderation />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
