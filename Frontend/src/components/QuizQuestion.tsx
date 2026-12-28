import type { QuizQuestion as QuizQuestionType } from '../types/content'

interface QuizQuestionProps {
  question: QuizQuestionType
  index: number
  total: number
  /** Índice selecionado ou null. */
  selected: number | null
  onSelect: (index: number) => void
}

/** Renderiza uma pergunta do quiz com opções clicáveis e feedback de acerto. */
export function QuizQuestion({
  question,
  index,
  total,
  selected,
  onSelect,
}: QuizQuestionProps) {
  return (
    <fieldset className="mb-8">
      <legend className="mb-4 text-lg font-semibold text-white">
        <span className="mr-2 text-brand">
          {index + 1}/{total}.
        </span>
        {question.question}
      </legend>
      <div className="grid gap-3" role="radiogroup" aria-label="Opções de resposta">
        {question.options.map((option, optIndex) => {
          const isSelected = selected === optIndex
          const isCorrect = selected !== null && optIndex === question.answerIndex
          const isWrongPick = isSelected && !isCorrect

          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(optIndex)}
              className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                isCorrect
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                  : isWrongPick
                    ? 'border-red-500 bg-red-500/10 text-red-300'
                    : isSelected
                      ? 'border-brand bg-brand/10 text-brand'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-white'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                  isSelected ? 'border-brand bg-brand text-zinc-950' : 'border-zinc-600'
                }`}
              >
                {String.fromCharCode(65 + optIndex)}
              </span>
              {option}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}