interface LoadingProps {
  label?: string
  /** Quando true, ocupa a tela inteira (animação central). */
  fullScreen?: boolean
}

export function Loading({ label = 'Carregando…', fullScreen = false }: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={
        fullScreen
          ? 'flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-950 text-zinc-100'
          : 'flex flex-col items-center justify-center gap-3 py-16 text-zinc-100'
      }
    >
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 animate-ping rounded-full bg-brand opacity-20"></div>
        <div className="absolute inset-2 animate-spin rounded-full border-2 border-zinc-700 border-t-brand"></div>
      </div>
      <p className="text-sm text-zinc-400">{label}</p>
    </div>
  )
}