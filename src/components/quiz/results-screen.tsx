import { Check, RotateCcw, Trophy, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { verdict, type Category, type RoundQuestion } from '@/lib/questions'

export function ResultsScreen({
  category,
  round,
  answers,
  isNewBest,
  onRetry,
  onHome,
}: {
  category: Category
  round: RoundQuestion[]
  answers: number[]
  isNewBest: boolean
  onRetry: () => void
  onHome: () => void
}) {
  const score = round.filter((q, i) => answers[i] === q.correctIndex).length
  const total = round.length
  const { title, note } = verdict(score, total)

  return (
    <div className="animate-in fade-in zoom-in-95 duration-500 motion-reduce:animate-none">
      <section className="rounded-2xl border-2 border-border bg-card p-8 text-center ink-shadow sm:p-10">
        <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
          <span aria-hidden>{category.emoji}</span> {category.name} · Final
          score
        </p>
        <p className="mt-4 font-display text-8xl font-extrabold tabular-nums sm:text-9xl">
          {score}
          <span className="text-muted-foreground">/{total}</span>
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold">{title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{note}</p>
        {isNewBest && (
          <p className="mt-5 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-border bg-secondary px-4 py-1 font-bold ink-shadow-sm">
            <Trophy className="size-4" aria-hidden /> New personal best!
          </p>
        )}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-primary px-5 py-3 text-lg font-bold text-primary-foreground ink-shadow transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            <RotateCcw className="size-5" aria-hidden /> Play again
          </button>
          <button
            type="button"
            onClick={onHome}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-background px-5 py-3 text-lg font-bold ink-shadow transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Pick another topic
          </button>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold">Your answers</h2>
        <ol className="mt-4 space-y-3">
          {round.map((q, i) => {
            const picked = answers[i]
            const right = picked === q.correctIndex
            return (
              <li
                key={q.id}
                className="flex gap-4 rounded-xl border-2 border-border bg-card p-4"
              >
                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-lg border-2 border-border',
                    right
                      ? 'bg-success text-success-foreground'
                      : 'bg-destructive text-destructive-foreground',
                  )}
                >
                  {right ? (
                    <Check className="size-5" aria-label="Correct" />
                  ) : (
                    <X className="size-5" aria-label="Incorrect" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="font-bold">
                    {i + 1}. {q.prompt}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {right ? (
                      <>
                        You said{' '}
                        <strong className="text-foreground">
                          {q.options[picked]}
                        </strong>
                      </>
                    ) : (
                      <>
                        You said{' '}
                        <span className="line-through">
                          {q.options[picked]}
                        </span>{' '}
                        · Answer:{' '}
                        <strong className="text-foreground">
                          {q.options[q.correctIndex]}
                        </strong>
                      </>
                    )}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
