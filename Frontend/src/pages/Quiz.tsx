import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiAward, FiRotateCcw, FiChevronRight } from 'react-icons/fi'
import { quizQuestions } from '../data/quiz'
import { QuizQuestion } from '../components/QuizQuestion'

/** Página de quiz interativo com feedback e placar final. */
export function Quiz() {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = quizQuestions[current]
  const answered = selected !== null

  function handleSelect(optIndex: number) {
    if (answered) return
    setSelected(optIndex)
    if (optIndex === question.answerIndex) setScore((s) => s + 1)
  }

  function handleNext() {
    if (current + 1 < quizQuestions.length) {
      setCurrent((c) => c + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  function handleRestart() {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const percentage = Math.round((score / quizQuestions.length) * 100)
    const result =
      percentage >= 80
        ? { emoji: '🏆', text: 'Historiador incrível!' }
        : percentage >= 50
          ? { emoji: '📚', text: 'Bom trabalho! Continue estudando.' }
          : { emoji: '💡', text: 'Nada mal. Releia o conteúdo e tente de novo!' }

    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-10">
          <div className="text-7xl" aria-hidden="true">
            {result.emoji}
          </div>
          <h1 className="mt-6 text-3xl font-bold text-white">Quiz concluído!</h1>
          <p className="mt-3 text-zinc-400">{result.text}</p>

          <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-4 rounded-xl border border-zinc-800 bg-zinc-950 p-6">
            <FiAward size={40} className="text-brand" aria-hidden="true" />
            <div className="text-left">
              <div className="text-4xl font-bold text-white">
                {score}
                <span className="text-xl text-zinc-500">/{quizQuestions.length}</span>
              </div>
              <div className="text-sm text-zinc-400">{percentage}% de acerto</div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-brand-dark"
            >
              <FiRotateCcw aria-hidden="true" />
              Refazer quiz
            </button>
            <Link
              to="/"
              className="rounded-lg border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500"
            >
              Ver conteúdo
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">Teste seus conhecimentos</h1>
        <p className="mt-2 text-zinc-400">
          Responda as perguntas e descubra o quanto você sabe de história.
        </p>
      </header>

      <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-brand transition-all"
          style={{ width: `${((current + (answered ? 1 : 0)) / quizQuestions.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8">
        <QuizQuestion
          question={question}
          index={current}
          total={quizQuestions.length}
          selected={selected}
          onSelect={handleSelect}
        />

        {answered && (
          <div
            role="status"
            className={`mb-4 rounded-lg border px-4 py-3 text-sm ${
              selected === question.answerIndex
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/40 bg-red-500/10 text-red-300'
            }`}
          >
            {selected === question.answerIndex
              ? '✅ Correto! Muito bem.'
              : `❌ Errado. A resposta certa é: ${
                  question.options[question.answerIndex]
                }.`}
          </div>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleNext}
            disabled={!answered}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {current + 1 === quizQuestions.length ? 'Ver resultado' : 'Próxima'}
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}