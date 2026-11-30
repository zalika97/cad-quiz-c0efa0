import { useCallback, useEffect, useState } from 'react'

import type { CategoryId } from '@/lib/questions'

export type BestScores = Partial<
  Record<CategoryId, { score: number; total: number }>
>

const STORAGE_KEY = 'pop-quiz:best-scores'

/** Personal best per topic, kept in this browser only. */
export function useBestScores() {
  const [best, setBest] = useState<BestScores>({})

  // Read after mount so the server-rendered HTML matches the first client render.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setBest(JSON.parse(raw) as BestScores)
    } catch {
      // Ignore unreadable storage; best scores are a nice-to-have.
    }
  }, [])

  /** Saves the result and returns true when it beats the previous best. */
  const record = useCallback(
    (category: CategoryId, score: number, total: number) => {
      const previous = best[category]
      const isNewBest =
        !previous || score / total > previous.score / previous.total
      if (isNewBest) {
        const next = { ...best, [category]: { score, total } }
        setBest(next)
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          // Storage may be full or disabled.
        }
      }
      return isNewBest
    },
    [best],
  )

  return { best, record }
}
