export type SourceTag = 'textbook' | 'supplement' | 'exam' | 'original'
export type SourceInfo = {
  tag: SourceTag
  page?: number
  bookRef?: string
  verified?: boolean
  errata?: string
}
export type ErrataItem = {
  page: number
  location: string
  applicable: boolean
  printed: string
  corrected: string
  affects: string[]
  status: 'verified' | 'unverified' | 'not-applicable'
}

export type Question = {
  prompt: string
  options: string[]
  answer: number // 0-based, single correct
  hints: [string, string]
  solution: string
}
export type Card = [front: string, back: string]
export type Method = {
  name: string
  input: string
  output: string
  pre: string
  invariant: string
  steps: string[]
  correctness: string
  complexity: string
  storage: string
  python: string
}
export type Lesson = {
  id: string // '2.4'
  title: string // 教材二级标题
  page: number
  starred?: boolean
  requires: string[] // 前置二级节号
  terms: string[] // 含英文与别称
  tips: string[] // 两至四条，最后一条为易错点
  opening: string
  definition: { name: string; text: string; counter: string }
  topics: {
    id: string // 教材三级节号 '2.4.1' 等，若无三级则采用二级节号
    title: string
    page: number
    text: string // 具体讲解，按需用两个换行分段
    formula?: string // 单独的 LaTeX 不加美元符
    table?: string[][] // 含表头
    code?: string
    starred?: boolean
  }[]
  theorem: {
    name: string
    problem: string
    statement: string
    idea: string
    proof: [step: string, basis: string][]
    necessity: string
  }
  method: Method
  example: { prompt: string; steps: string[]; answer: string }
  practice: Question[]
  cards: Card[]
  quick: [condition: string, method: string, cost: string, pitfall: string]
}
