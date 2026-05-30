# Wordle Revamp Plan

## Current State (CRA + React 18 + TS 4.6)

| Area | Issues |
|------|--------|
| Build tool | Create React App (deprecated, slow) |
| Styling | Single `index.css`, commented-out animations |
| State mgmt | Multiple `useState` calls in one hook |
| Architecture | Flat files, empty `services/` `utils/` `constants/` `types/` dirs |
| Word source | Remote API (random-word-api.herokuapp.com) with no fallback |
| Game logic | `formatGuess` ignores duplicate-letter rules |
| UX | No on-screen keyboard, no loading/error states, solution leaked in UI |
| Accessibility | No ARIA, no focus management |

---

## Target Stack

| Layer | Choice |
|-------|--------|
| Bundler | **Vite** (fast HMR, native ESM) |
| Styling | **Tailwind CSS v4** with `@tailwindcss/vite` |
| Language | **TypeScript 5.x** |
| Testing | **Vitest** + `@testing-library/react` |
| Word source | **Bundled word list only** (~2000 solutions, ~10k valid guesses) |

---

## Implementation Steps

### Step 1 — Scaffold Vite + Tailwind

- `npm create vite@latest . -- --template react-ts`
- Install `tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/jest-dom jsdom`
- Configure `vite.config.ts` (Tailwind plugin, path alias `@/` → `src/`, vitest)
- Extend Tailwind theme: add `wordle-green`, `wordle-yellow`, `wordle-grey`, `wordle-darkgrey`
- Add `dark:` variant support via `prefers-color-scheme`

### Step 2 — Project Structure

```
src/
├── main.tsx
├── App.tsx
├── components/
│   ├── Game.tsx
│   ├── Grid.tsx
│   ├── Row.tsx
│   ├── Keyboard.tsx
│   └── Modal.tsx
├── hooks/
│   └── useGame.ts
├── services/
│   └── wordService.ts
├── utils/
│   ├── wordUtils.ts
│   └── storage.ts
├── constants/
│   ├── game.ts
│   ├── wordList.ts
│   └── validGuesses.ts
├── types/
│   └── game.ts
└── styles/
    └── animations.css
```

### Step 3 — Types & Constants

- **`types/game.ts`**: `LetterStatus` (`'green' | 'yellow' | 'grey' | 'empty'`), `GuessLetter`, `GameState`, `GameAction` (discriminated union for reducer), `GameStats`
- **`constants/game.ts`**: `WORD_LENGTH = 5`, `MAX_GUESSES = 6`, `KEYBOARD_ROWS` (three-row QWERTY layout as string arrays)

### Step 4 — Word List

- **`constants/wordList.ts`**: Export `SOLUTION_LIST: string[]` — ~2000 curated 5-letter words
- **`constants/validGuesses.ts`**: Export `VALID_GUESSES: Set<string>` — ~10k words a player can type
- **`services/wordService.ts`**: `pickRandomWord()` → random item from `SOLUTION_LIST`

### Step 5 — Core Game Logic

- **`utils/wordUtils.ts`**:
  - `formatGuess(currentGuess, solution)` → `GuessLetter[]`:
    1. Pass 1: mark exact matches `'green'`, count remaining solution chars
    2. Pass 2: for remaining positions, mark `'yellow'` if leftover count > 0, decrement; else `'grey'`
  - `isWordValid(word)` → boolean (check against `VALID_GUESSES` + `SOLUTION_LIST`)
  - `getKeyboardStatuses(guesses, solution)` → `Record<string, LetterStatus>`
- **`hooks/useGame.ts`** — `useReducer` with actions:
  - `ADD_LETTER`: append to `currentGuess` (max 5)
  - `DELETE_LETTER`: slice last char
  - `SUBMIT_GUESS`: validate (length 5, valid word, not duplicate), call `formatGuess`, increment turn, check win
  - `NEW_GAME`: reset state with new solution

### Step 6 — Components

- **`App.tsx`**: Picks solution via `wordService`, renders `<Game key={gameId}/>` (remounts on new game)
- **`Game.tsx`**: Owns `useGame` hook, listens to `keydown`, renders `<Grid>` + `<Keyboard>` + `<Modal>`
- **`Grid.tsx`**: 6 rows, each is a `<Row>`; passes `guesses[turn]` or `currentGuess` or empty array
- **`Row.tsx`**: 5 `<div>` tiles; renders per `GuessLetter` (color class + letter). Current row = typed + empty placeholders. Flip animation on completed rows.
- **`Keyboard.tsx`**: 3 rows of buttons, each key has status color from `getKeyboardStatuses()`. Handles `onClick` → dispatches `ADD_LETTER` / `DELETE_LETTER` / `SUBMIT_GUESS`.
- **`Modal.tsx`**: Shown on game end. Displays win/loss, solution, turn count, "Play Again" button, share-results button. Focus trap + `Escape` to close.

### Step 7 — Tailwind & Animations

- Global CSS: `@import "tailwindcss"`, define `@theme` colors, add `@keyframes flip` and `@keyframes shake`
- Tile classes: `bg-green-500`, `bg-yellow-500`, `bg-gray-500`, `bg-gray-800` (dark mode via `dark:`)
- Flip animation: coordinate via `animation-delay` per tile index
- Shake animation: applied to current row on invalid guess
- Modal: `backdrop-blur`, `fixed inset-0`, fade transition

### Step 8 — Accessibility

- Tiles: `aria-label="{letter}, {status}"`, `role="img"`
- Keyboard buttons: `aria-label="{key}"`, `aria-pressed="true"` for used keys
- Modal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- Focus: trap inside modal, auto-focus "Play Again"
- Live region: `aria-live="polite"` announcing game status

### Step 9 — Statistics

- **`utils/storage.ts`**: `loadStats()`, `saveStats(stats)`, `GameStats` shaped as `{ gamesPlayed, wins, currentStreak, maxStreak, guessDistribution: number[] }`
- Call `saveStats` on game end
- Display stats in `Modal` (or separate `StatsModal`)

### Step 10 — Testing

- `npx vitest` runs unit + component tests
- Tests for `formatGuess` (especially duplicate-letter edge cases), `isWordValid`, `getKeyboardStatuses`
- Tests for reducer actions (`SUBMIT_GUESS`, `NEW_GAME`, etc.)
- Component smoke tests: Grid renders correct tiles, Keyboard dispatches on click

### Step 11 — Cleanup

- Remove CRA files: `public/manifest.json`, `public/robots.txt`, `src/reportWebVitals.ts`, `src/setupTests.ts`
- Update `public/index.html` metadata
- Update `README.md`
- Remove `node_modules/`, `package-lock.json`, reinstall with Vite deps

---

## Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| `useReducer` over `useState` | Game state transitions are complex and interrelated; reducer gives predictable, testable state machine |
| Bundled word list | Zero network dependency, instant load, offline-capable |
| Tailwind over CSS Modules | Consistent design system, dark mode via `dark:` variants, smaller CSS output with purging |
| Remount Game on new game | Simpler than resetting all state — just change `key` prop in App |
