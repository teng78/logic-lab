import { bits, check, range } from './base'
import { compile, type Cube } from './logic'

// Count only specified high outputs. Adjacent don't-cares need not be protected.
export function unbridged(ones: number[], cover: Cube[]) {
  return ones.flatMap((a) =>
    [1, 2, 4, 8].flatMap((delta) => {
      const b = a ^ delta
      if (b < a || !ones.includes(b) || cover.some((c) => c.list.includes(a) && c.list.includes(b))) return []
      const variable = 3 - Math.log2(delta)
      const consensus = [...bits(a, 4)]
        .map((d, k) => (k === variable ? '' : 'ABCD'[k] + (d === '0' ? '′' : '')))
        .join('')
      return [{ a, b, change: 'ABCD'[variable], consensus }]
    }),
  )
}

export function multiplexer8(minterms: string, sel: number, d: number) {
  check(
    Number.isInteger(sel) && sel >= 0 && sel < 8 && (d === 0 || d === 1),
    '请选择三位选择码，并提供一位数据。',
  )
  const list = minterms.trim().split(/[,，、\s]+/)
  check(
    list.every((v) => /^(?:[0-9]|1[0-5])$/.test(v)),
    '按编号输入 0 到 15 之间的最小项，用空格或逗号分开。',
  )
  const on = new Set(list.map(Number))
  const rows = range(8).map((s) => {
    const x = +on.has(2 * s),
      y = +on.has(2 * s + 1)
    return [bits(s, 3), 'D' + s, x, y, ['0', 'D', 'D′', '1'][2 * x + y], d ? y : x]
  })
  return { rows, term: sel * 2 + d, output: Number(rows[sel][5]) }
}

// One symbol represents no coin, one unit, or two units. Prices are in coin units.
export function vending(input: string, price: number, refund: boolean) {
  const data = input.replace(/[\s,，]/g, '')
  check(/^[012]{1,32}$/.test(data), '请用 0、1、2 输入 1 到 32 拍，0 代表不投币。')
  check(Number.isInteger(price) && price >= 2 && price <= 16, '价格以最小币值为单位，支持 2 到 16。')
  let balance = 0,
    goods = 0,
    change = 0
  const width = Math.ceil(Math.log2(price))
  const transition = (q: number, x: number) => {
    const due = q + x,
      dispense = +(due >= price)
    const back = dispense && refund ? due - price : 0
    return { next: due - price * dispense - back, dispense, back }
  }
  const path = [...data].map((letter, i) => {
    const x = Number(letter),
      before = balance
    const { next, dispense, back } = transition(before, x)
    balance = next
    goods += dispense
    change += back
    return { step: i + 1, before, x, next, dispense, back }
  })
  const table = range(price).map((q) => [
    bits(q, width),
    q,
    ...[0, 1, 2].map((x) => {
      const { next, dispense, back } = transition(q, x)
      return [bits(next, width), dispense, back].join(' / ')
    }),
  ])
  return { path, table, width, goods, change, balance }
}

export function feedback(expr: string, initial: string) {
  const f = compile(expr)
  check(/^[01]{4}$/.test(initial), '初态应为 4 位二进制。')
  const trans = range(16).map((q) => (q * 2 + f(q)) & 15)
  function orbit(q: number) {
    const path: number[] = []
    while (!path.includes(q)) {
      path.push(q)
      q = trans[q]
    }
    const start = path.indexOf(q),
      cycle = path.slice(start)
    return { path, start, cycle, leader: Math.min(...cycle) }
  }
  const all = range(16).map(orbit),
    start = Number.parseInt(initial, 2)
  const { cycle, path, start: wait } = all[start],
    basins = new Map<number, number[]>()
  for (const [q, run] of all.entries()) {
    const key = run.leader
    basins.set(key, [...(basins.get(key) ?? []), q])
  }
  const rings = Array.from(basins.entries()).map(([leader, states]) => ({
    cycle: all[leader].cycle,
    states,
    longest: Math.max(...states.map((s) => all[s].start)),
  }))
  const outputs = cycle.map((q) => q >> 3).join('')
  return { path, wait, cycle, rings, trans, outputs }
}
