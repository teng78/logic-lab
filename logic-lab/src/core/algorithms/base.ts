export function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}
export const range = (size: number) => Array.from({ length: size }, (_, i) => i)
export const bits = (x: number, n: number) => (x >>> 0).toString(2).padStart(n, '0').slice(-n)
export const hex = (x: number, digits = 8) =>
  '0x' + (x >>> 0).toString(16).toUpperCase().padStart(digits, '0').slice(-digits)
export const signed = (x: number, n: number) => (x << (32 - n)) >> (32 - n)
export const flip = (x: number, k: number) => (x ^ (1 << k)) >>> 0
export const bit = (x: number, k: number) => (x >>> k) & 1
export const num = (x: number, places = 4) => Number(x.toFixed(places))
export function binary(s: string, max = 24) {
  const val = s.replace(/\s/g, '')
  check(val.length <= max && /^[01]+$/.test(val), `请输入 1 到 ${max} 位 0、1 序列。`)
  return [...val].map(Number)
}
export function integer(s: string, lo: number, hi: number) {
  const v = s.trim()
  const x = Number(v)
  check(
    /^([+-]?[0-9]+|0[xX][a-fA-F0-9]+|0[bB][01]+)$/.test(v) && Number.isSafeInteger(x) && x >= lo && x <= hi,
    `请输入 ${lo} 到 ${hi} 的整数，二进制用 0b 开头，十六进制用 0x 开头。`,
  )
  return x
}
export function words(s: string, lo: number, hi: number, max = 24) {
  const list = s.trim().split(/[,\s，]+/)
  check(list.length <= max, `最多模拟 ${max} 项，请缩短输入。`)
  return list.map((v) => integer(v, lo, hi))
}
export function alu(a: number, b: number, sub: boolean, n: number) {
  check(Number.isInteger(n) && n >= 1 && n <= 32, '运算位宽为 1 到 32 位。')
  const rows = [],
    mod = 2 ** n
  a = (a >>> 0) % mod
  b = (b >>> 0) % mod
  let carry = +sub,
    out = 0
  for (let k = 0; k < n; k++) {
    const x = bit(a, k),
      y = bit(b, k) ^ +sub
    const { sum, cout } = adder(x, y, carry)
    rows.push([k, x, y, carry, sum, cout])
    out += sum * 2 ** k
    carry = cout
  }
  return {
    a,
    b,
    out,
    rows,
    carry,
    cf: carry ^ +sub,
    of: carry ^ rows[n - 1][3],
    sf: bit(out, n - 1),
    zf: +(out === 0),
  }
}
export function adder(a: number, b: number, cin = 0) {
  const p = a ^ b,
    g = a & b
  return { p, g, sum: p ^ cin, cout: g | (p & cin) }
}
export function booth(x: number, y: number, n: number) {
  check(
    Number.isInteger(n) &&
      n >= 2 &&
      n <= 16 &&
      [x, y].every((v) => Number.isInteger(v) && v >= -(2 ** (n - 1)) && v < 2 ** (n - 1)),
    '请检查 Booth 操作数的位宽与范围。',
  )
  // Arithmetic right shift across A (one guard bit), Q and Q[-1].
  const rows = []
  let a = 0,
    q = y & (2 ** n - 1),
    m = 0
  for (let i = 1; i <= n; i++) {
    const pair = '' + (q & 1) + m,
      delta = m - (q & 1)
    a += delta * x
    const before = bits(a, n + 1) + ' ' + bits(q, n) + ' ' + m
    m = q & 1
    q = (q >>> 1) | ((a & 1) << (n - 1))
    a = a >> 1
    rows.push([i, pair, ['−M', '保持', '+M'][delta + 1], before, bits(a, n + 1) + ' ' + bits(q, n) + ' ' + m])
  }
  return { rows, product: a * 2 ** n + q }
}
export function divide(dividend: number, divisor: number, n: number) {
  check(
    n >= 1 &&
      n <= 16 &&
      Number.isInteger(n) &&
      [dividend, divisor].every((v) => Number.isInteger(v) && v >= 0 && v < 2 ** n) &&
      divisor !== 0,
    '无符号操作数须在位宽内，除数不能为 0。',
  )
  const rows = []
  let q = 0,
    r = 0
  for (let i = n - 1; i >= 0; i--) {
    const trial = r * 2 + bit(dividend, i)
    const d = trial - divisor
    q = 2 * q + +(d >= 0)
    r = d < 0 ? trial : d
    rows.push([n - i, bit(dividend, i), trial, d, d < 0 ? '恢复，上 0' : '保留，上 1', r, bits(q, n)])
  }
  return { rows, q, r }
}
export function float32(input: number, fromBits = false) {
  const buf = new DataView(new ArrayBuffer(4))
  if (fromBits) buf.setUint32(0, input)
  else buf.setFloat32(0, input)
  const raw = buf.getUint32(0),
    value = buf.getFloat32(0)
  const sign = raw >>> 31,
    e = (raw >>> 23) & 255,
    f = raw & 0x7fffff
  const kind = e === 255 ? (f ? 'NaN' : '无穷大') : e ? '规格化数' : f ? '非规格化数' : '零'
  const mantissa = +(e !== 0) + f / 2 ** 23
  const power = e ? e - 127 : -126
  return { raw, value, sign, e, f, kind, power, mantissa }
}
export const repr = (x: number) => (Object.is(x, -0) ? '−0' : String(x))
export function bytes(n: number, little: boolean) {
  const data = new DataView(new ArrayBuffer(4))
  data.setUint32(0, n, little)
  return range(4).map((i) => data.getUint8(i))
}
export function codepoint(s: string) {
  check([...s].length === 1, '只输入一个 Unicode 码点，例如 南、A 或 𝄞。组合符号请拆开。')
  const cp = s.codePointAt(0)!
  check(!(cp >= 0xd800 && cp <= 0xdfff), '不能单独编码 UTF-16 代理项。')
  return { cp, utf8: [...new TextEncoder().encode(s)], utf16: range(s.length).map((i) => s.charCodeAt(i)) }
}
export function tinyCPU(a: number, b: number, subtract: boolean) {
  const ram = [0, 0, 0, 0, a, b, 0, 0]
  let acc = 0
  const rows = []
  const program = [
    ['LOAD', 4],
    [subtract ? 'SUB' : 'ADD', 5],
    ['STORE', 6],
    ['HALT', 0],
  ] as const
  for (const [pc, [op, address]] of program.entries()) {
    const before = acc
    if (op === 'LOAD') acc = ram[address]
    else if (op === 'ADD' || op === 'SUB') acc = alu(acc, ram[address], op === 'SUB', 8).out
    else if (op === 'STORE') ram[address] = acc
    rows.push([
      pc,
      op === 'HALT' ? op : op + ' ' + address,
      before,
      acc,
      ram[6],
      op === 'HALT' ? '停机' : pc + 1,
    ])
  }
  return { ram, rows }
}
