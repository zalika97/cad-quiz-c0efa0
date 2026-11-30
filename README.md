# Pop Quiz

A quick, friendly trivia quiz. Pick a topic — Science, Geography, History, Arts & Words, or a Mixed Bag — answer a short round of multiple-choice questions, and learn a fun fact after every answer. At the end you get a score, a verdict, and a review of every question. Your best score for each topic is remembered in your browser.

## Features

- Five topics with 32 hand-written questions; questions and answer options are shuffled every round
- Instant feedback with the correct answer and a short fact
- Results screen with a per-question review and "Play again"
- Personal best per topic, stored in `localStorage`
- Keyboard play: `1`–`4` (or `A`–`D`) to answer, `Enter` to continue

## Tech

- [TanStack Start](https://tanstack.com/start) + React 19, Vite 8
- Tailwind CSS 4 (theme variables in `src/styles.css`)
- lucide-react icons
- Deployed on Netlify

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
# or, with Netlify emulation:
netlify dev
```

## Adding questions

Edit `src/lib/questions.ts`. Each question lists the **correct answer first** in `options`; options are shuffled when a round is built. Round sizes per topic live in `ROUND_LENGTH`.
