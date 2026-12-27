export type Control = {
  name: string
  kind: 'bits' | 'select' | 'range' | 'map'
  min: number
  max: number
  start: number
  choices?: string[]
  width?: number
  unit?: string
}
export type Datum = string | number
export type Field = [string, Datum, boolean?]
export type Plot = { name: string; levels: number[]; accent?: boolean }
export type Model = {
  // Chain stages, side-by-side observations, labeled bars, waveform or matrix.
  flow?: Field[]
  values?: Field[]
  bars?: [name: string, amount: number, unit?: string][]
  traces?: Plot[]
  times?: string[]
  mark?: number
  grid?: Datum[][]
  highlight?: number
  highlightCol?: number
  kmap?: { cells: string; covers: number[][]; book: boolean }
  code?: string
  note: string
}
export type Figure = {
  name: string
  prompt: string
  controls: Control[]
  run: (...args: number[]) => Model
}
export const f = (name: string, prompt: string, controls: Control[], run: Figure['run']): Figure => ({
  name,
  prompt,
  controls,
  run,
})
export const slide = (name: string, min: number, max: number, start: number, unit = ''): Control => ({
  name,
  kind: 'range',
  min,
  max,
  start,
  unit,
})
export const pick = (name: string, choices: string[], start = 0): Control => ({
  name,
  kind: 'select',
  min: 0,
  max: choices.length - 1,
  start,
  choices,
})
export const switches = (name: string, width: number, start: number): Control => ({
  name,
  kind: 'bits',
  min: 0,
  max: 2 ** width - 1,
  width,
  start,
})
export const initial = (f: Figure) => f.controls.map((c) => c.start)
export const toggles = (name: string, start = 0) => pick(name, ['0', '1'], start)
export const tape = (name: string, levels: number[] | string, accent = false): Plot => ({
  name,
  levels: typeof levels === 'string' ? [...levels].map(Number) : levels,
  accent,
})
export function span(lo: number, hi: number, size: number) {
  return Array.from({ length: size }, (_, i) => +(i >= lo && i < hi))
}
