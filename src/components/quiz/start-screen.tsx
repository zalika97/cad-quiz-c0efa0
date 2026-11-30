import { ArrowRight, Trophy } from 'lucide-react'

import { cn } from '@/lib/utils'
import { CATEGORIES, ROUND_LENGTH, type CategoryId } from '@/lib/questions'
import type { BestScores } from './use-best-scores'

export function StartScreen({
  best,
  onStart,
}: {
  best: BestScores
  onStart: (category: CategoryId) => void
}) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none">
      <header className="text-center">
        <p className="inline-block -rotate-2 rounded-full border-2 border-border bg-secondary px-4 py-1 text-sm font-bold uppercase tracking-widest ink-shadow-sm">
          Trivia time
        </p>
        <h1 className="mt-6 font-display text-6xl font-extrabold tracking-tight sm:text-8xl">
          Pop Quiz<span className="text-primary">!</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
          Pick a topic, answer a quick round, and learn a fun fact with every
          question.
        </p>
      </header>

      <h2 className="mt-12 mb-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">
        Choose a topic
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {CATEGORIES.map((category, i) => {
          const record = best[category.id]
          return (
            <li key={category.id} className={cn(i === 0 && 'sm:col-span-2')}>
              <button
                type="button"
                onClick={() => onStart(category.id)}
                className={cn(
                  'group flex w-full items-center gap-4 rounded-xl border-2 border-border p-5 text-left ink-shadow transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 motion-reduce:transition-none',
                  category.tone,
                )}
              >
                <span
                  aria-hidden
                  className="flex size-14 shrink-0 items-center justify-center rounded-lg border-2 border-border bg-card text-3xl"
                >
                  {category.emoji}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-2xl font-extrabold">
                    {category.name}
                  </span>
                  <span className="block text-sm opacity-80">
                    {category.blurb} · {ROUND_LENGTH[category.id]} questions
                  </span>
                  {record && (
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold">
                      <Trophy className="size-3.5" aria-hidden />
                      Best: {record.score}/{record.total}
                    </span>
                  )}
                </span>
                <ArrowRight
                  className="size-6 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden
                />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
