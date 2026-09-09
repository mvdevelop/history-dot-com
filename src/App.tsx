import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useSession } from './hooks/useSession'
import { Layout } from './components/Layout'
import { Loading } from './components/Loading'
import { Login } from './pages/Login'
import { Home } from './pages/Home'
import { ContentDetail } from './pages/ContentDetail'
import { Quiz } from './pages/Quiz'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

/** Núcleo do app: gate de autenticação e definição de rotas. */
function AppShell() {
  const { session, loading } = useSession()

  if (loading) {
    return <Loading fullScreen label="Verificando sessão…" />
  }

  if (!session) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/content/:id" element={<ContentDetail />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/contact" element={<Contact />} />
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