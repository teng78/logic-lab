import { binary, bits, check, range } from './base'

export function prefixTable(pattern: string, overlap = true) {
  check(/^[01]{1,8}$/.test(pattern), '目标序列只支持 1 到 8 位二进制。')
  return range(pattern.length + 1).map((state) =>
    [0, 1].map((x) => {
      const seq = (state === pattern.length && !overlap ? '' : pattern.slice(0, state)) + x
      for (let i = Math.min(seq.length, pattern.length); i >= 0; i--)
        if (seq.endsWith(pattern.slice(0, i))) return i
      return 0
    }),
  )
}
export function detect(pattern: string, stream: string, overlap = true) {
  const trans = prefixTable(pattern, overlap)
  const path: number[] = []
  let state = 0,
    total = 0
  const rows = binary(stream, 32).map((x, i) => {
    const prev = state
    path.push(prev)
    state = trans[state][x]
    const z = +(state === pattern.length)
    total += z
    return [i + 1, x, 'S' + prev, 'S' + state, z, total]
  })
  return { trans, total, rows, path, z: rows.map((r) => Number(r[4])) }
}
export function sample(clock: string, input: string, init: number) {
  const clk = binary(clock),
    d = binary(input)
  check(clk.length === d.length, '时钟和数据要有相同的采样点数。')
  let latch = init,
    q = init,
    t = init
  const rows = d.map((v, i) => {
    const rise = i > 0 && clk[i] === 1 && !clk[i - 1]
    if (clk[i]) latch = v
    if (rise) {
      q = v
      t = t ^ v
    }
    return [i, clk[i], v, rise ? '↑' : '—', latch, q, t]
  })
  return {
    rows,
    waves: ['CLK', 'D / T', 'D 锁存', 'D 触发', 'T 触发'].map((label, j) => ({
      label,
      values: rows.map((r) => Number(r[[1, 2, 4, 5, 6][j]])),
    })),
  }
}
export function shiftRegister(start: number, input: string, right: boolean) {
  let q = start
  const rows = binary(input).map((x, i) => {
    const prev = q
    q = right ? (x << 3) | (prev >> 1) : ((prev << 1) | x) & 15
    return [i + 1, x, bits(prev, 4), right ? prev & 1 : prev >> 3, bits(q, 4)]
  })
  return { rows, q }
}
export function registerPair(a: number, b: number, blocking: boolean, ticks: number) {
  const rows = range(ticks).map((i) => {
    const x = a,
      y = b
    a = y
    b = blocking ? a : x
    return [i + 1, x, y, a, b]
  })
  return { rows, a, b }
}
export function counter(modulus: number, enable: string, reset: string) {
  const en = binary(enable),
    rst = binary(reset)
  check(en.length === rst.length, '使能与复位位串应等长，每位对应一个上升沿。')
  let q = 0
  const rows = en.map((v, i) => {
    const prev = q
    if (rst[i]) q = 0
    else if (v) q = (q + 1) % modulus
    return [i + 1, v, rst[i], prev, q, rst[i] ? '同步复位' : !v ? '保持' : q ? '加一' : '回零']
  })
  return { rows, q }
}
export function lut(map: string, address: number) {
  check(/^[01]{8}$/.test(map), 'LUT 的 INIT 需要 8 位 0 或 1，最左端为 bit 7。')
  return {
    value: Number(map[7 - address]),
    rows: range(8).map((i) => [bits(i, 3), i, map[7 - i], i === address ? '选中' : '—']),
  }
}
export function testMux(fault: string) {
  const rows = range(8).map((i) => {
    const s = i >> 2,
      a = (i >> 1) & 1,
      b = i & 1
    const expected = s ? b : a
    const actual = fault === 'swap' ? (s ? a : b) : fault === 'zero' ? 0 : (s & b) | ((1 - s) & a)
    return [s, a, b, expected, actual, expected === actual ? '通过' : '不符']
  })
  return { rows, fail: rows.filter((r) => r[5] === '不符').length }
}
