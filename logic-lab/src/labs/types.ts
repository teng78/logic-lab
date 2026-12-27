import { check, integer } from '../core/algorithms/base'
import type { Cube, Gate } from '../core/algorithms/logic'
export type Param = Record<string, string>
export type Field = {
  key: string
  label: string
  initial: string
  type: 'text' | 'number' | 'select' | 'bits' | 'map' | 'switch' | 'code' | 'byte' | 'float'
  options?: [string, string][]
  min?: number
  max?: number
  when?: (p: Param) => boolean
}
export type Value = string | number
export type TransitionInfo = { trans: number[][]; pattern: string; stream: number[]; path: number[] }
export type LabTable = {
  transition?: TransitionInfo
  caption?: string
  head: string[]
  rows: Value[][]
  active?: number
  trace?: boolean
}
export type Wave = { label: string; values: number[] }
export type Reading = {
  metrics: [string, Value][]
  explain: string
  tables?: LabTable[]
  waves?: Wave[]
  cover?: Cube[]
  gate?: Gate
  adder?: boolean
}
export type LabSpec = {
  id: string
  section: string
  title: string
  question: string
  fields: Field[]
  run: (values: Param) => Reading
  presets?: [title: string, values: Param][]
  params: { algorithm: string }
  source: { tag: 'supplement' }
}
export function lab(
  id: string,
  title: string,
  question: string,
  fields: Field[],
  compute: (p: Param) => Reading,
  presets?: LabSpec['presets'],
): LabSpec {
  return {
    id,
    section: id.split('-')[0],
    title,
    question,
    fields,
    params: { algorithm: id },
    source: { tag: 'supplement' },
    presets,
    run(p) {
      for (const f of fields) {
        if (f.when && !f.when(p)) continue
        const v = p[f.key]
        if (f.type === 'number') integer(v, f.min!, f.max!)
        else if (f.type === 'switch') check(['0', '1'].includes(v), '开关只能取 0 或 1。')
        else if (f.type === 'select')
          check(
            f.options?.some(([k]) => k === v),
            '请在列表中选择有效项目。',
          )
      }
      return compute(p)
    },
  }
}
export const defaults = (spec: LabSpec): Param =>
  Object.fromEntries(spec.fields.map((f) => [f.key, f.initial]))
export const field = (key: string, label: string, initial: string, type: Field['type'] = 'text'): Field => ({
  key,
  label,
  initial,
  type,
})
export const sw = (key: string, label: string, start = 0): Field => field(key, label, String(start), 'switch')
export const number = (key: string, label: string, v: number, min = 0, max = 255): Field => ({
  ...field(key, label, String(v), 'number'),
  min,
  max,
})
export const select = (
  key: string,
  label: string,
  items: (string | number | [string, string])[],
  v?: string | number,
): Field => {
  const options = items.map((x): [string, string] => (Array.isArray(x) ? x : [String(x), String(x)]))
  return { ...field(key, label, String(v ?? options[0][0]), 'select'), options }
}
export const tab = (head: string[], rows: Value[][], config: Partial<LabTable> = {}): LabTable => ({
  head,
  rows,
  ...config,
})
export const tick = { trace: true }
