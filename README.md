# Wordle

A Wordle clone built with Vite, React, TypeScript, and Tailwind CSS v4.

## Setup

```bash
npm install
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

## Features

- Correct duplicate-letter handling (standard Wordle algorithm)
- On-screen QWERTY keyboard with status indicators
- Bundled word list (~800 solutions, ~3000 valid guesses) — no network dependency
- Statistics tracking (wins, streak, guess distribution) via localStorage
- Dark mode support (follows system preference)
- Flip animations, shake on invalid guess
- Accessibility: ARIA labels, focus trap, live region
