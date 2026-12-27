import type { Flash, Item } from '../content/catalog'
import { check } from './algorithms/base'
export type Rating = 'forgot' | 'unsure' | 'known'
export type Review = { grade: Rating; at: number; due: number; streak: number }
export type Answer = { choice: number; ok: boolean; attempts: number; misses: number; at: number }
export type Mock = {
  seed: number
  ids: string[]
  picks: Record<string, number>
  started: number
  submitted: number
}
export type RecordBook = {
  course: 'logic-lab'
  version: 1
  updated: number
  last: string
  read: string[]
  bookmarks: string[]
  notes: Record<string, string>
  answers: Record<string, Answer>
  reviews: Record<string, Review>
  mocks: Record<string, Mock>
}
export const blank = (): RecordBook => ({
  course: 'logic-lab',
  version: 1,
  updated: 0,
  last: '',
  read: [],
  bookmarks: [],
  notes: {},
  answers: {},
  reviews: {},
  mocks: {},
})
export function gradeRecord(prev: Review | undefined, grade: Rating, at = Date.now()): Review {
  const streak = grade === 'known' ? Math.min((prev?.streak || 0) + 1, 10) : 0
  const delay =
    grade === 'forgot'
      ? 300000
      : grade === 'unsure'
        ? 86400000
        : 86400000 * [3, 7, 14, 30][Math.min(3, streak - 1)]
  return { grade, at, due: at + delay, streak }
}
export function answer(prev: Answer | undefined, q: Item, choice: number, at = Date.now()): Answer {
  const ok = q.answer === choice
  return { choice, ok, at, attempts: 1 + (prev?.attempts ?? 0), misses: +!ok + (prev?.misses ?? 0) }
}
export function shuffle<T>(values: T[], seed: number) {
  const out = values.slice()
  let s = seed >>> 0
  for (let k = out.length - 1; k > 0; k--) {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0
    const j = Math.floor((s / 4294967296) * (k + 1))
    ;[out[j], out[k]] = [out[k], out[j]]
  }
  return out
}
export const mockSets = [
  { id: 'logic', name: '数字逻辑专项', range: [1, 2, 3, 4, 5], seed: 202501 },
  { id: 'cpu', name: '计算机组成专项', range: [6, 7, 8, 9, 10], seed: 202502 },
  { id: 'full', name: '全书综合卷', range: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], seed: 202503 },
  { id: 'seed', name: '自选种子卷', range: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], seed: 2026 },
]
export function mockIds(id: string, seed: number, items: Item[]) {
  const spec = mockSets.find((s) => s.id === id)!
  const chosen = spec.range.flatMap((n) =>
    shuffle(
      items.filter((q) => q.id.startsWith('p-' + n + '.')),
      seed + n,
    ).slice(0, 20 / spec.range.length),
  )
  return shuffle(chosen, seed).map((q) => q.id)
}
export type Directory = { sections: Set<string>; questions: Map<string, Item>; cards: Set<string> }
const obj = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === 'object' && !Array.isArray(v) && Object.getPrototypeOf(v) === Object.prototype
const int = (v: unknown): v is number => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0
const time = (v: unknown) => int(v) && v <= 8640000000000000
const distinct = (v: unknown, has: (id: string) => boolean): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === 'string' && has(x)) && new Set(v).size === v.length
export function validate(data: unknown, dir: Directory): RecordBook {
  check(
    obj(data) && data.course === 'logic-lab' && data.version === 1,
    '只接受 Logic Lab 版本 1 的 JSON 备份。',
  )
  const d = blank()
  const section = (id: string) => dir.sections.has(id)
  const validChoice = (id: string, v: unknown) => int(v) && v < (dir.questions.get(id)?.options.length ?? 0)
  check(
    time(data.updated) && typeof data.last === 'string' && (!data.last || section(data.last)),
    '备份的学习位置或时间无效。',
  )
  d.updated = data.updated as number
  d.last = data.last
  check(distinct(data.read, section) && distinct(data.bookmarks, section), '章节或书签编号无效。')
  d.read = data.read
  d.bookmarks = data.bookmarks
  check(obj(data.notes) && obj(data.answers) && obj(data.reviews) && obj(data.mocks), '学习记录不完整。')
  for (const [id, n] of Object.entries(data.notes)) {
    check(section(id) && typeof n === 'string' && n.length <= 20000, '笔记内容或章节不匹配。')
    d.notes[id] = n
  }
  for (const [id, v] of Object.entries(data.answers)) {
    check(
      obj(v) &&
        validChoice(id, v.choice) &&
        v.ok === (dir.questions.get(id)?.answer === v.choice) &&
        int(v.attempts) &&
        int(v.misses) &&
        v.attempts >= 1 &&
        v.misses <= v.attempts &&
        ((v.ok && v.attempts > v.misses) || (!v.ok && v.misses >= 1)) &&
        time(v.at),
      '练习记录与题库不匹配。',
    )
    d.answers[id] = {
      choice: v.choice as number,
      ok: v.ok,
      attempts: v.attempts,
      misses: v.misses,
      at: v.at as number,
    }
  }
  for (const [id, v] of Object.entries(data.reviews)) {
    check(
      dir.cards.has(id) &&
        obj(v) &&
        typeof v.grade === 'string' &&
        ['known', 'unsure', 'forgot'].includes(v.grade) &&
        time(v.at) &&
        time(v.due) &&
        int(v.streak) &&
        v.streak <= 10 &&
        Number(v.due) >= Number(v.at) &&
        (v.grade === 'known') === v.streak > 0,
      '复习记录无效。',
    )
    d.reviews[id] = { grade: v.grade as Rating, at: v.at as number, due: v.due as number, streak: v.streak }
  }
  for (const [id, v] of Object.entries(data.mocks)) {
    const set = mockSets.find((s) => s.id === id)
    check(
      set &&
        obj(v) &&
        int(v.seed) &&
        v.seed < 2 ** 32 &&
        (id === 'seed' || v.seed === set.seed) &&
        time(v.started) &&
        time(v.submitted) &&
        distinct(v.ids, (x) => dir.questions.has(x)) &&
        v.ids.length === 20 &&
        obj(v.picks),
      '模拟卷记录无效。',
    )
    check(
      mockIds(id, v.seed, [...dir.questions.values()]).every((x, i) => x === (v.ids as string[])[i]),
      '模拟卷题目和种子不匹配。',
    )
    const picks: Record<string, number> = {}
    for (const [qid, c] of Object.entries(v.picks)) {
      check(v.ids.includes(qid) && validChoice(qid, c), '模拟卷选项无效。')
      picks[qid] = c as number
    }
    check(
      !v.submitted ||
        (Object.keys(picks).length === v.ids.length && Number(v.submitted) >= Number(v.started)),
      '已交卷记录不完整。',
    )
    d.mocks[id] = {
      ids: v.ids,
      picks,
      seed: v.seed,
      started: v.started as number,
      submitted: v.submitted as number,
    }
  }
  return d
}

function ankiText(s: string) {
  return s
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\$([^$]+)\$/g, '\\($1\\)')
    .replace(/\r\n|[\t\r\n]/g, ' ')
    .replace(/"/g, '""')
}
export function tsv(list: Flash[]) {
  return (
    [
      '#separator:tab',
      '#html:false',
      '#tags column:3',
      ...list.map((c) => `"${ankiText(c.front)}"\t"${ankiText(c.back)}"\tLogicLab::${c.section}`),
    ].join('\n') + '\n'
  )
}
export function download(value: string, file: string, mime: string) {
  const url = URL.createObjectURL(new Blob([value], { type: mime + ';charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = file
  document.body.append(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 30000)
}
