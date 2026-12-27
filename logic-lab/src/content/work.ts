export type Homework = {
  chapter: number
  no: number
  page: number
  section: string
  title: string
  task: string
  hint: string
  steps: string[]
  result: string
  table?: string[][]
  code?: string
  note?: string
  // When the exercise is a selection, name the subquestions being solved.
  part?: string
}
