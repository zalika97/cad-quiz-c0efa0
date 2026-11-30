import { useCallback, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import {
  buildRound,
  getCategory,
  type CategoryId,
  type RoundQuestion,
} from '@/lib/questions'
import { QuestionScreen } from '@/components/quiz/question-screen'
import { ResultsScreen } from '@/components/quiz/results-screen'
import { StartScreen } from '@/components/quiz/start-screen'
import { useBestScores } from '@/components/quiz/use-best-scores'

export const Route = createFileRoute('/')({
  component: Home,
})

type Game =
  | { phase: 'start' }
  | {
      phase: 'playing' | 'done'
      category: CategoryId
      round: RoundQuestion[]
      index: number
      answers: number[]
      isNewBest: boolean
    }

function Home() {
  const [game, setGame] = useState<Game>({ phase: 'start' })
  const { best, record } = useBestScores()

  const start = useCallback((category: CategoryId) => {
    setGame({
      phase: 'playing',
      category,
      round: buildRound(category),
      index: 0,
      answers: [],
      isNewBest: false,
    })
    window.scrollTo({ top: 0 })
  }, [])

  const select = useCallback((option: number) => {
    setGame((g) =>
      g.phase === 'playing' && g.answers[g.index] === undefined
        ? { ...g, answers: [...g.answers, option] }
        : g,
    )
  }, [])

  const next = useCallback(() => {
    if (game.phase !== 'playing') return
    if (game.index < game.round.length - 1) {
      setGame({ ...game, index: game.index + 1 })
      return
    }
    const score = game.round.filter(
      (q, i) => game.answers[i] === q.correctIndex,
    ).length
    const isNewBest = record(game.category, score, game.round.length)
    setGame({ ...game, phase: 'done', isNewBest })
    window.scrollTo({ top: 0 })
  }, [game, record])

  const home = useCallback(() => setGame({ phase: 'start' }), [])

  return (
    <div className="paper-dots min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        {game.phase === 'start' && <StartScreen best={best} onStart={start} />}

        {game.phase === 'playing' && (
          <QuestionScreen
            key={game.round[game.index].id}
            category={getCategory(game.category)}
            question={game.round[game.index]}
            index={game.index}
            total={game.round.length}
            score={
              game.round.filter((q, i) => game.answers[i] === q.correctIndex)
                .length
            }
            selected={game.answers[game.index] ?? null}
            onSelect={select}
            onNext={next}
            onQuit={home}
          />
        )}

        {game.phase === 'done' && (
          <ResultsScreen
            category={getCategory(game.category)}
            round={game.round}
            answers={game.answers}
            isNewBest={game.isNewBest}
            onRetry={() => start(game.category)}
            onHome={home}
          />
        )}
      </main>
      <footer className="pb-8 text-center text-sm text-muted-foreground">
        Pop Quiz · Best scores are saved in this browser
      </footer>
    </div>
  )
}
