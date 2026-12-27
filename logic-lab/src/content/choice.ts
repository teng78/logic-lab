import type { ExamProblem } from './exams'
import { drill } from './exams'
import type { Card } from './types'
export type ShortEntry = [
  name: string,
  section: string,
  task: string,
  idea: string,
  steps: string[],
  answer: string,
  pitfall: string,
  variant: Parameters<typeof drill>,
  card: Card,
  lab?: string,
]
export function single(entries: ShortEntry[], firstPageCount: number, base = 1): ExamProblem[] {
  return entries.map(([name, section, task, idea, steps, answer, pitfall, variant, card, lab], i) => ({
    no: '一·' + (i + base),
    page: firstPageCount ? (i < firstPageCount ? 1 : 2) : undefined,
    name,
    section,
    task,
    idea,
    steps,
    answer,
    pitfall,
    drill: drill(...variant),
    card,
    lab,
  }))
}
