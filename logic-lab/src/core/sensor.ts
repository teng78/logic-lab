import { alu, bits, hex, range, signed } from './algorithms/base'
import { lut } from './algorithms/sequential'
import { execute, parseLine, pipeline } from './algorithms/rv32'
import { addressParts, cache } from './algorithms/memory'
export type Sample = [number, number, number]
export const normal: Sample = [-2, -4, 3]
export const token = (values: Sample) => values.map((v) => hex(v, 2).slice(2)).join('')
export function getSample(code?: string): Sample {
  if (!code || !/^[0-9a-f]{6}$/i.test(code)) return [...normal]
  return [0, 2, 4].map((i) => signed(parseInt(code.slice(i, i + 2), 16), 8)) as Sample
}
export const littleWord = (v: number) =>
  range(4)
    .map((i) => hex(v >>> (8 * i), 2).slice(2))
    .join(' ')
export const vote = (a: number, b: number, c: number) => (a & b) | (a & c) | (b & c)
export function sensor(s: Sample) {
  const [x, y] = s,
    signs = s.map((v) => +(v < 0))
  const [a, b, c] = signs,
    v = vote(a, b, c),
    select = 2 * a + b,
    address = select * 2 + c
  const mux = [0, c, c, 1]
  const votes = [0, 1, v, v, 0]
  const steps = votes.map((current, i) => {
    const old = i ? votes[i - 1] : 0
    return { old, current, alarm: old & current }
  })
  const map = lut('11101000', address)
  const sum = alu(x, y, false, 8)
  const math = x + y,
    short = signed(sum.out, 8)
  const load = execute(parseLine('lw x5, 0(x6)'), 0x1000, 0x1230, 0, x >>> 0)
  const cmp = execute(parseLine('slt x7, x5, x0'), load.next, load.wb, 0, 0)
  const branch = execute(parseLine('bne x7, x0, 8'), cmp.next, cmp.wb, 0, 0)
  return { v, signs, select, address, mux, steps, map, sum, math, short, load, cmp, branch, byte: bits(x, 8) }
}
export const program = 'lw x5, 0(x6)\nslt x7, x5, x0\nbne x7, x0, 8'
export function schedule(forward: boolean) {
  return pipeline(program, forward)
}
export function bufferAccess(conflict: boolean) {
  const virtual = [0x1230, 0x1234, 0x1238]
  const physical = virtual.map((v) => 0x500 + (v & 255))
  if (conflict) {
    physical.push(0x0570)
    physical.push(0x0530)
  }
  const { hits, rows } = cache(physical, 16, 4, 1, 'LRU')
  return { virtual, physical, hits, rows, fields: physical.map((x) => addressParts(x, 16, 4)) }
}
export function batch(count: number) {
  const bytes = 12,
    frequency = 1024
  return {
    bytes: count * bytes,
    rate: bytes * frequency,
    notices: frequency / count,
    waitMs: ((count - 1) * 1000) / frequency,
  }
}
