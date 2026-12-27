import type { Card, Question } from './types'
export type ExamProblem = {
  no: string
  name: string
  section: string
  also?: string[]
  page?: number
  images?: string[]
  task: string
  idea: string
  steps: string[]
  answer: string
  pitfall: string
  table?: string[][]
  code?: string
  caveat?: string
  drill: Question
  card: Card
  lab?: string
  demo?: [lab: string, preset?: number]
}
export type Paper = {
  id: string
  title: string
  type: '试题' | '回忆版' | '样卷' | '专题'
  source: string
  extra?: [string, string]
  intro: string
  structure: string[]
  route: string[]
  problems: ExamProblem[]
}
export function drill(
  prompt: string,
  options: string[],
  answer: number,
  first: string,
  second: string,
  solution: string,
): Question {
  return { prompt, options, answer, hints: [first, second], solution }
}
export const examRepo = 'https://github.com/wsthtk/NJU-CS-Exams'
export const examUrl = (file: string) =>
  examRepo + '/blob/54378268d2ef31971a0ee619c8d5e8587706cee7/数字逻辑与计算机组成/期末/数逻-' + file
const photoFolder = examUrl('往年真题专题截图（含2016试题等）')
export const photoIndex = photoFolder.replace('/blob/', '/tree/')
export const photoUrl = (file: string) => photoFolder + '/' + encodeURIComponent(file + '.jpg')
export const hwRepo = 'https://github.com/thdlrt/CsNotes'
export const hwUrl = (n: number) =>
  [1, 2, 3, 4, 6, 7, 8].includes(n)
    ? hwRepo +
      '/blob/4f3e371806b6865e438c2c92d7ca8c30d55fe56c/docs/学校课程/归档课程/数字逻辑与计算机组成/作业答案/第' +
      '〇一二三四五六七八九十'[n] +
      '章作业答案' +
      (n <= 2 ? '%20-%202' : '') +
      '.pdf'
    : undefined
