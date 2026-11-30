import { useEffect, useRef } from 'react'
import { ArrowRight, Check, Lightbulb, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import type { Category, RoundQuestion } from '@/lib/questions'

const LETTERS = ['A', 'B', 'C', 'D']

export function QuestionScreen({
  category,
  question,
  index,
  total,
  score,
  selected,
  onSelect,
  onNext,
  onQuit,
}: {
  category: Category
  question: RoundQuestion
  index: number
  total: number
  score: number
  selected: number | null
  onSelect: (option: number) => void
  onNext: () => void
  onQuit: () => void
}) {
  const answered = selected !== null
  const isCorrect = selected === question.correctIndex
  const isLast = index === total - 1
  const nextRef = useRef<HTMLButtonElement>(null)

  // Keyboard play: 1–4 or A–D to answer, Enter to continue.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (!answered) {
        const key = event.key.toUpperCase()
        const byNumber = Number(key) - 1
        const byLetter = LETTERS.indexOf(key)
        const choice = byNumber >= 0 && byNumber < 4 ? byNumber : byLetter
        if (choice >= 0 && choice < question.options.length) {
          event.preventDefault()
          onSelect(choice)
        }
      } else if (
        event.key === 'Enter' &&
        document.activeElement !== nextRef.current
      ) {
        event.preventDefault()
        onNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answered, onNext, onSelect, question.options.length])

  // Move focus to "Next" once answered so keyboard and screen-reader users can continue.
  useEffect(() => {
    if (answered) nextRef.current?.focus()
  }, [answered])

  const progress = ((index + (answered ? 1 : 0)) / total) * 100

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300 motion-reduce:animate-none">
      <div className="flex items-center justify-between gap-4 text-sm font-bold">
        <button
          type="button"
          onClick={onQuit}
          className="rounded-md px-2 py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50"
        >
          ← Topics
        </button>
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-border bg-card px-3 py-1 ink-shadow-sm">
          <span aria-hidden>{category.emoji}</span>
          {category.name}
        </span>
        <span aria-live="polite" className="tabular-nums">
          Score {score}
        </span>
      </div>

      <div
        className="mt-6 h-4 overflow-hidden rounded-full border-2 border-border bg-card"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index + (answered ? 1 : 0)}
      >
        <div
          className="h-full bg-primary transition-[width] duration-500 motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-8 text-sm font-bold uppercase tracking-widest text-muted-foreground">
        Question {index + 1} of {total}
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        {question.prompt}
      </h1>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {question.options.map((option, i) => {
          const isAnswer = i === question.correctIndex
          const isPicked = i === selected
          const state = !answered
            ? 'idle'
            : isAnswer
              ? 'correct'
              : isPicked
                ? 'wrong'
                : 'dimmed'
          return (
            <li key={option}>
              <button
                type="button"
                disabled={answered}
                onClick={() => onSelect(i)}
                aria-describedby={answered ? 'answer-feedback' : undefined}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl border-2 border-border p-4 text-left text-lg font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 motion-reduce:transition-none',
                  state === 'idle' &&
                    'bg-card ink-shadow hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-secondary active:translate-x-0.5 active:translate-y-0.5',
                  state === 'correct' &&
                    'bg-success text-success-foreground ink-shadow',
                  state === 'wrong' &&
                    'translate-x-0.5 translate-y-0.5 bg-destructive text-destructive-foreground',
                  state === 'dimmed' && 'bg-card opacity-50',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-lg border-2 border-border bg-background font-display text-base font-extrabold text-foreground',
                  )}
                >
                  {state === 'correct' ? (
                    <Check className="size-5" />
                  ) : state === 'wrong' ? (
                    <X className="size-5" />
                  ) : (
                    LETTERS[i]
                  )}
                </span>
                <span className="flex-1">{option}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {!answered && (
        <p className="mt-6 hidden text-center text-sm text-muted-foreground sm:block">
          Tip: press{' '}
          <kbd className="rounded border border-border bg-card px-1.5 font-mono text-xs">
            1
          </kbd>
          –
          <kbd className="rounded border border-border bg-card px-1.5 font-mono text-xs">
            4
          </kbd>{' '}
          to answer
        </p>
      )}

      {answered && (
        <div
          id="answer-feedback"
          role="status"
          className="mt-8 animate-in fade-in slide-in-from-bottom-2 rounded-xl border-2 border-border bg-card p-5 ink-shadow duration-300 motion-reduce:animate-none"
        >
          <p className="font-display text-2xl font-extrabold">
            {isCorrect ? 'Correct! 🎉' : 'Not quite.'}
          </p>
          {!isCorrect && (
            <p className="mt-1">
              The answer is{' '}
              <strong>{question.options[question.correctIndex]}</strong>.
            </p>
          )}
          <p className="mt-3 flex gap-2 text-muted-foreground">
            <Lightbulb
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden
            />
            <span>{question.fact}</span>
          </p>
          <div className="mt-5 flex justify-end">
            <button
              ref={nextRef}
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-border bg-primary px-5 py-3 text-lg font-bold text-primary-foreground ink-shadow transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
              {isLast ? 'See my score' : 'Next question'}
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
