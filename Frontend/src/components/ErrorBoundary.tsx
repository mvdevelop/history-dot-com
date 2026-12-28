import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string | null
}

/**
 * Armadilha de erros de renderização: exibe uma tela amigável com opção
 * de recarregar em vez de deixar o app em branco ao lançar um erro.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: null }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Erro inesperado',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary capturou:', error, info.componentStack)
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: null })
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-950 px-4 text-center text-zinc-100">
        <div className="text-6xl" role="img" aria-label="Erro">
          ⚠️
        </div>
        <h1 className="text-2xl font-bold">Algo deu errado</h1>
        <p className="max-w-md text-zinc-400">{this.state.message}</p>
        <button
          onClick={this.handleReset}
          className="rounded-lg bg-brand px-5 py-2 font-semibold text-zinc-950 transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          Tentar novamente
        </button>
      </div>
    )
  }
}