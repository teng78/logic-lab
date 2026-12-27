// 每个讲解回应本节 opening。索引指向下一节最值得带着问题看的内容。
export type Explanation = {
  title: string
  analogy: string
  reasoning: string
  limit: string
  check: {
    ask: string
    options: [string, string]
    correct: 0 | 1
    feedback: [string, string]
  }
  connect: [section: string, why: string]
}
export type ChapterGuide = {
  name: string
  question: string
  setup: string
  insight: string
  change: string
  memory: string[][]
}
export type TeachingChapter = { guide: ChapterGuide; lessons: Record<string, Explanation> }
