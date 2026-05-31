import { SOLUTION_LIST } from '../constants/wordList'

export function pickRandomWord(): string {
  return SOLUTION_LIST[Math.floor(Math.random() * SOLUTION_LIST.length)]
}
