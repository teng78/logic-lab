import { bit, bits, check, range } from './base'

export const gates = {
  AND: (a: number, b: number) => a & b,
  OR: (a: number, b: number) => a | b,
  XOR: (a: number, b: number) => a ^ b,
  NAND: (a: number, b: number) => 1 - (a & b),
  NOR: (a: number, b: number) => 1 - (a | b),
  XNOR: (a: number, b: number) => 1 - (a ^ b),
}
export type Gate = keyof typeof gates
export function gate(name: Gate, a: number, b: number) {
  return { value: gates[name](a, b), rows: range(4).map((k) => [k >> 1, k & 1, gates[name](k >> 1, k & 1)]) }
}
export const signals = (k: number, n = 4) => range(n).map((i) => bit(k, n - i - 1))
type Fn = (x: number) => number
// NOT > AND > XOR > OR. Recursive descent on a small, closed grammar.
export function compile(expression: string): Fn {
  const s = expression
    .toUpperCase()
    .replace(/\s/g, '')
    .replace(/[·∧*&]/g, '·')
    .replace(/[∨|]/g, '+')
    .replace(/[~¬]/g, '!')
    .replace(/[’′]/g, "'")
    .replace(/\^/g, '⊕')
  check(s.length > 0 && s.length <= 100, '表达式长度应为 1–100 个非空字符。')
  let i = 0
  const match = (token: string) => s[i] === token && ++i > 0
  function atom(): Fn {
    const start = i
    let f: Fn
    if (match('!')) {
      const arg = atom()
      return (x) => arg(x) ^ 1
    }
    if (match('(')) {
      f = or()
      check(match(')'), `第 ${start + 1} 位的左括号未闭合。`)
    } else {
      const c = s[i++]
      check(c && /[ABCD01]/.test(c), `第 ${start + 1} 位需要 A、B、C、D、0、1 或子表达式。`)
      const j = 'ABCD'.indexOf(c)
      f = j < 0 ? () => Number(c) : (x) => bit(x, 3 - j)
    }
    while (match("'")) {
      const prev = f
      f = (x) => prev(x) ^ 1
    }
    return f
  }
  function and(): Fn {
    let f = atom()
    while (match('·') || (i < s.length && /[!ABCD01(]/.test(s[i]))) {
      const a = f,
        b = atom()
      f = (x) => a(x) & b(x)
    }
    return f
  }
  function xor(): Fn {
    let f = and()
    while (match('⊕')) {
      const a = f,
        b = and()
      f = (x) => a(x) ^ b(x)
    }
    return f
  }
  function or(): Fn {
    let f = xor()
    while (match('+')) {
      const a = f,
        b = xor()
      f = (x) => a(x) | b(x)
    }
    return f
  }
  const fn = or()
  check(i === s.length, `第 ${i + 1} 位有多余字符 “${s[i]}”。`)
  return fn
}
export function compare(left: string, right: string) {
  const f = compile(left),
    g = compile(right)
  const rows = range(16).map((i) => [...signals(i), f(i), g(i), f(i) === g(i) ? '＝' : '≠'])
  const bad = range(16).filter((i) => f(i) !== g(i))
  return { rows, bad }
}
export const gray = [0, 1, 3, 2]
export function counts(n: number) {
  let k = 0
  for (; n; n &= n - 1) k++
  return k
}
export type Cube = { mask: number; ones: number; list: number[]; cost: number; term: string; pattern: string }
function pop(mask: number) {
  return range(16).filter((i) => mask & (1 << i))
}
// Four axes, each fixed to zero, fixed to one or unrestricted.
// Minimize the number of implicants first, the number of literals second.
export function minimize(map: string) {
  check(/^[01X]{16}$/.test(map), '卡诺图支持 4 个变量与 16 格 0、1、X。超出范围不做精确求解。')
  let must = 0,
    forbid = 0
  for (const [i, c] of [...map].entries()) {
    if (c === '1') must |= 1 << i
    if (c === '0') forbid |= 1 << i
  }
  const candidates: Cube[] = []
  for (let fixed = 0; fixed < 16; fixed++) {
    for (let pattern = 0; pattern < 16; pattern++) {
      if ((pattern & fixed) !== pattern) continue
      let mask = 0
      for (let k = 0; k < 16; k++) if ((k & fixed) === pattern) mask |= 1 << k
      if (mask & forbid || !(mask & must)) continue
      const term =
        [...'ABCD']
          .map((name, i) => (bit(fixed, 3 - i) ? name + (bit(pattern, 3 - i) ? '' : '′') : ''))
          .join('') || '1'
      candidates.push({
        mask,
        ones: mask & must,
        list: pop(mask),
        cost: counts(fixed),
        term,
        pattern: [...bits(pattern, 4)].map((v, i) => (bit(fixed, 3 - i) ? v : '–')).join(''),
      })
    }
  }
  const primes = candidates.filter((c) => !candidates.some((d) => c !== d && (c.mask & d.mask) === c.mask))
  const memo = new Map<number, Cube[]>()
  const cost = (arr: Cube[]) => arr.reduce((n, v) => n + v.cost, 0)
  function solve(rem: number): Cube[] {
    if (!rem) return []
    const old = memo.get(rem)
    if (old) return old
    const first = rem & -rem
    let best: Cube[] | undefined
    for (const c of primes) {
      if (!(c.mask & first)) continue
      const next = [c, ...solve(rem & ~c.ones)]
      if (!best || best.length > next.length || (best.length === next.length && cost(best) > cost(next)))
        best = next
    }
    check(best, '找不到覆盖，请检查卡诺图。')
    memo.set(rem, best)
    return best
  }
  const cover = solve(must)
  return {
    primes,
    cover,
    expr: cover.map((c) => c.term).join(' + ') || '0',
    literals: cost(cover),
    ones: pop(must),
    zeroes: pop(forbid),
  }
}
export function triState(v1: number, v2: number, ena1: number, ena2: number) {
  if (ena1 && ena2) return v1 === v2 ? String(v1) : 'X'
  if (ena1 || ena2) return String(ena1 ? v1 : v2)
  return 'Z'
}
export function mux(data: string, s: number) {
  check(/^[01]{4}$/.test(data) && s >= 0 && s <= 3, '按 D3 到 D0 输入四位 0、1。')
  const lines = [...data].reverse().map(Number)
  return {
    selected: lines[s],
    rows: range(4).map((i) => [bits(i, 2), 'D' + i, lines[i], +(i === s), lines[i] & +(i === s)]),
  }
}
export function hazard(fall: number, rise: number, extra: boolean) {
  // F=AB + A' C, B=C=1, A falls at zero. Transport delay model.
  const t = [0, ...new Set([fall, rise].sort((a, b) => a - b)), Math.max(fall, rise) + 1]
  const rows = t.map((time) => {
    const ab = +(time < fall),
      ac = +(time >= rise)
    return [time, ab, ac, +extra, ab | ac | +extra]
  })
  return { rows, gap: extra ? 0 : Math.max(0, rise - fall) }
}
