import type { Lesson, Question, Card, SourceInfo } from './types'
import type { Homework } from './work'
import type { Paper } from './exams'
import { explanations } from './teaching'
import { book } from './book'
import { labsFor } from '../labs/algoRegistry'

export type Item = Question & { id: string; section: string; from: string; href: string; order: number }
export type Flash = { id: string; section: string; front: string; back: string; from: string; href: string }
export const chapters = book.map((b) => {
  const byNo = lectureModules()
  return { ...b, sections: byNo['./ch' + b.number + '.ts']?.['ch' + b.number] ?? [] }
})
function lectureModules() {
  return import.meta.glob<Record<string, Lesson[]>>('./ch[0-9]*.ts', { eager: true })
}
export const sections = chapters.flatMap((c) => c.sections)
export const sectionById = new Map(sections.map((s) => [s.id, s]))
export const homework = Object.values(
  import.meta.glob<Record<string, Homework[]>>('./hw[0-9]*.ts', { eager: true }),
)
  .flatMap((f) => Object.values(f).flat())
  .sort((a, b) => a.chapter - b.chapter || a.no - b.no)
export const papers = Object.values(import.meta.glob<{ default: Paper }>('./papers/*.ts', { eager: true }))
  .map((m) => m.default)
  .sort((a, b) => (Number(b.id) || +(b.type !== '专题')) - (Number(a.id) || +(a.type !== '专题')))
export const sourceLabels: Record<SourceInfo['tag'], string> = {
  textbook: '教材要点',
  supplement: '补充讲解',
  original: '本站原创',
  exam: '往年卷',
}
export const overview = (s: Lesson) => ({
  kind: 'callout' as const,
  tone: 'tip' as const,
  title: '考点速览',
  items: s.tips,
})
export function lessonBlocks(s: Lesson) {
  const book: SourceInfo = { tag: 'textbook', page: s.page, bookRef: s.id, verified: true }
  const supplement: SourceInfo = { tag: 'supplement' }
  const original: SourceInfo = { tag: 'original' }
  return [
    { ...overview(s), source: supplement },
    { kind: 'opening', data: s.opening, source: supplement },
    { kind: 'definition', data: s.definition, source: book },
    { kind: 'understand', data: explanations[s.id], source: supplement },
    ...s.topics.map((t) => ({ kind: 'topic', data: t, source: { ...book, page: t.page, bookRef: t.id } })),
    { kind: 'theorem', data: s.theorem, source: supplement },
    { kind: 'algorithm', data: s.method, source: supplement },
    ...labsFor(s.id).map((l) => ({ kind: 'lab', data: l, source: supplement })),
    { kind: 'example', data: s.example, source: original },
    ...s.practice.map((q) => ({ kind: 'exercise', data: q, source: original })),
    { kind: 'cards', data: s.cards, source: original },
  ] as const
}
export const unitLink = (id: string, part = '') => '#/lesson/' + id + (part ? '/' + part : '')
export const labLink = (id: string) => unitLink(id.split('-')[0], 'lab-' + id)
export const hwLink = (h: Homework) => '#/homework/' + h.chapter + '/' + h.no
export const paperLink = (p: Paper, i?: number) => '#/papers/' + p.id + (i === undefined ? '' : '/' + (i + 1))
export const examLinks = papers.flatMap((p) =>
  p.problems.map((v, i) => ({ paper: p, problem: v, index: i, href: paperLink(p, i) })),
)
export const examsFor = (section: string) =>
  examLinks.filter((x) => x.problem.section === section || x.problem.also?.includes(section))
export const label = (s: Lesson) => s.id + ' ' + s.title
export const requiredBy = (id: string) => sections.filter((s) => s.requires.includes(id))
function makeCard(id: string, section: string, [front, back]: Card, from: string, href: string): Flash {
  return { id, section, front, back, from, href }
}
export const items: Item[] = [
  ...sections.flatMap((s) =>
    s.practice.map((q, k) => ({
      ...q,
      id: 'p-' + s.id + '-' + k,
      section: s.id,
      from: label(s),
      href: unitLink(s.id, 'practice-' + k),
      order: k + 1,
    })),
  ),
  ...examLinks.map(({ paper, problem, href, index }) => ({
    ...problem.drill,
    id: 'e-' + paper.id + '-' + index,
    section: problem.section,
    from: paper.title + ' ' + problem.no,
    href,
    order: 1,
  })),
]
export const cards: Flash[] = [
  ...sections.flatMap((s) =>
    s.cards.map((c, k) => makeCard('c-' + s.id + '-' + k, s.id, c, label(s), unitLink(s.id, 'cards'))),
  ),
  ...examLinks.map(({ paper, problem, href, index }) =>
    makeCard(
      'f-' + paper.id + '-' + index,
      problem.section,
      problem.card,
      paper.title + ' ' + problem.no,
      href,
    ),
  ),
]
export const itemById = new Map(items.map((q) => [q.id, q]))
export const cardById = new Map(cards.map((f) => [f.id, f]))
export const questionsFor = (id: string) => items.filter((q) => q.section === id && q.id.startsWith('p-'))
export const cardsFor = (id: string) => cards.filter((q) => q.section === id && q.id.startsWith('c-'))
