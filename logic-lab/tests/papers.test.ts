import { describe, it, expect } from 'vitest'
import { alu, bits, range, signed } from '../src/core/algorithms/base'
import { feedback, multiplexer8, unbridged, vending } from '../src/core/algorithms/circuits'
import { compile, minimize } from '../src/core/algorithms/logic'
import { detect, prefixTable } from '../src/core/algorithms/sequential'
import { traceProgram } from '../src/core/algorithms/machine'
import { execute, parseLine, pipeline, predict } from '../src/core/algorithms/rv32'
import { labById, evaluate } from '../src/labs/algoRegistry'
import { defaults } from '../src/labs/types'
import { papers, examLinks } from '../src/content/catalog'
function params(id: string, k: number) {
  const l = labById.get(id)!
  return { ...defaults(l), ...l.presets![k][1] }
}
function program(k: number) {
  const { code, words, indexed } = params('7.3-run', k)
  return traceProgram(code, words, indexed === '1')
}
function table(expr: string, n = 4) {
  const fn = compile(expr)
  return range(2 ** n).map((k) => fn(k << (4 - n)))
}
describe('卷题编排和交互数据', () => {
  it('整卷、专题和直接复现题', () => {
    expect(Object.fromEntries(papers.map((p) => [p.id, p.problems.length]))).toEqual({
      '2021': 18,
      '2022': 13,
      '2025': 11,
      '2026': 19,
      undated: 11,
      circuits: 19,
      sample: 3,
    })
    for (const { problem: v } of examLinks) {
      if (!v.demo) continue
      const [id, preset] = v.demo,
        l = labById.get(id)!
      expect(
        evaluate(l, preset === undefined ? defaults(l) : params(id, preset)).metrics.length,
      ).toBeGreaterThan(0)
    }
  })
  it('2021 A 卷和 151 专题逐行还原选择器', () => {
    for (const [k, expected] of [
      ['1 1 D 0 D′ 0 D 0', [0, 1, 2, 3, 5, 8, 13]],
      ['D D D′ 0 0 D 1 1', [1, 3, 4, 11, 12, 13, 14, 15]],
    ] as const) {
      const v = params('3.2-select', expected.length === 7 ? 0 : 1)
      const result = range(16).filter((i) => multiplexer8(v.set, i >> 1, i & 1).output)
      expect(result).toEqual(expected)
      expect(
        multiplexer8(v.set, 0, 0)
          .rows.map((r) => r[4])
          .join(' '),
      ).toBe(k)
    }
    expect(() => multiplexer8('16', 0, 1)).toThrow()
  })
  it('2021 模六格雷环恢复路径与 16 位 M 机', () => {
    const initial = (q: number) => ((q << 1) & 6) + +!(q & 4)
    const fixed = (q: number) => initial(q) & (q & 5 ? 7 : 3)
    const ring = [0, 1, 3, 7, 6, 4]
    expect(ring.map(fixed)).toEqual([1, 3, 7, 6, 4, 0])
    expect([2, 5].map(initial)).toEqual([5, 2])
    expect([5, 2].map(fixed)).toEqual([2, 1])
    const regs = [0, 0xfffb, 0x81, 8]
    function m(i: number) {
      return alu(regs[(i >> 6) & 3], regs[(i >> 4) & 3], true, 16)
    }
    expect(m(0x02d2)).toMatchObject({ out: 13, cf: 1, sf: 0, of: 0, zf: 0 })
    expect(m(0x01b2).out).toBe(121)
    expect(signed(0xfff8, 16) / signed(0x0b48 & 63, 6)).toBe(-1)
  })
  it('合数、正倍数、含 0 的倍数和 BCD 判据', () => {
    expect(table('BD′+AD′+AB′C′+ABC').join('')).toBe(params('2.4', 4).cells)
    expect(table('BD′+AD′+AB′C′+ABC')).toEqual(
      range(16).map((i) => +range(i).some((k) => k >= 2 && i % k === 0)),
    )
    expect(table('A′B+AC′', 3)).toEqual(range(8).map((n) => +(n > 0 && (n % 2 === 0 || n % 3 === 0))))
    expect(table('A′B+C′', 3)).toEqual(range(8).map((n) => +(n % 2 === 0 || n % 3 === 0)))
    expect(table('A′+B′C′').join('')).toBe(params('2.4', 5).cells)
    expect(table('A′+B′C′')).toEqual(range(16).map((i) => +(i < 10)))
  })
  it('三份电路题的覆盖与静态 1 冒险修补', () => {
    const entries = [
      ['BD+AB′D′+A′BC′+A′B′C', 'B′CD′+A′CD'],
      ['A′D+AC′', 'C′D'],
      ['CD+B′D+A′C′D′+AB', 'A′B′C′'],
    ]
    for (const [k, [base, fix]] of entries.entries()) {
      const { cells } = params('2.4', k + 6)
      const t = table(base),
        expanded = table(base + '+' + fix)
      expect(t).toEqual(expanded)
      const { ones, primes, cover, literals } = minimize(cells)
      expect(cover.length).toBe(base.split('+').length)
      expect(literals).toBe(base.replace(/[^ABCD]/g, '').length)
      for (let i = 0; i < 16; i++) if (cells[i] !== 'X') expect(t[i]).toBe(+cells[i])
      expect(
        unbridged(
          ones,
          base.split('+').map((term) => primes.find((p) => p.term === term)!),
        ),
      ).toHaveLength(k === 2 ? 1 : 2)
      for (const x of ones)
        for (const y of ones)
          if ([1, 2, 4, 8].includes(x ^ y))
            expect(
              (base + '+' + fix)
                .split('+')
                .map(compile)
                .some((fn) => fn(x) && fn(y)),
            ).toBeTruthy()
    }
  })
  it('2022 和历年 1011 的 Mealy 与滑窗一致', () => {
    for (const [pat, hi, lo] of [
      ['1101', 'A′BC+AB′', 'A′B′C+AB′C′+ABC'],
      ['1011', 'BC′+AB′C', 'C'],
    ]) {
      const h = table(hi, 3),
        l = table(lo, 3)
      for (let i = 0; i < 4096; i++) {
        const word = bits(i, 12)
        let q = 0
        for (let k = 0; k < 12; k++) {
          const index = q * 2 + +word[k]
          if ((index === 7) !== word.slice(0, k + 1).endsWith(pat)) throw Error(pat + ' / ' + word)
          q = 2 * h[index] + l[index]
        }
      }
    }
    expect(detect('1101', '1101101').total).toBe(2)
  })
  it('2026 Moore 次态化简、四张图、自启动和波形', () => {
    const trans = prefixTable('1011')
    const cols = ['BCD', 'CD′+BC′D+AD′', '(C′+B′)D', 'A'].map((x) => table(x))
    const next = range(16).map((i) => 4 * cols[0][i] + 2 * cols[1][i] + cols[2][i])
    expect(next.slice(0, 10)).toEqual(trans.flat())
    expect(next.slice(10)).toEqual([2, 1, 2, 3, 2, 4])
    const rows = papers.find((p) => p.id === '2026')!.problems.find((v) => v.no === '三·3–4')!.table!
    const order = [0, 1, 3, 2]
    expect(
      order.map((r) => [
        bits(r, 2),
        ...cols.map((col) => order.map((c) => (4 * r + c < 10 ? col[4 * r + c] : 'd')).join('')),
      ]),
    ).toEqual(rows.slice(1))
    const states = detect('1011', '101101100').rows.map((r) => Number(String(r[3]).slice(1)))
    expect([2, 1, 0].map((b) => states.map((s) => (s >> b) & 1).join(''))).toEqual([
      '000100100',
      '011011010',
      '101001000',
    ])
    const t = labById.get('4.3-time')!
    expect(evaluate(t, defaults(t)).metrics[2][1]).toBe('2.5 GHz')
  })
  it('2025 投币机每个有效转移和两种价格策略', () => {
    const [hi, lo, y] = ['BC+A′B′D+AC′D′', 'BC′D′+A′B′C+AD', 'BD+AD+AC'].map(compile)
    for (let state = 0; state < 3; state++)
      for (const coin of [0, 1, 2]) {
        const ix = state * 4 + [0, 2, 1][coin]
        expect(2 * hi(ix) + lo(ix)).toBe((state + coin) % 3)
        expect(y(ix)).toBe(+(state + coin >= 3))
      }
    expect(vending('11220', 3, false).path.map((r) => r.next)).toEqual([1, 2, 1, 0, 0])
    expect(vending('2212', 6, true)).toMatchObject({ goods: 1, change: 1, balance: 0 })
    for (let i = 0; i < 729; i++) {
      const seq = i.toString(3).padStart(6, '0'),
        sum = [...seq].reduce((n, v) => n + +v, 0)
      for (const cost of [2, 3, 6])
        for (const refund of [false, true]) {
          const r = vending(seq, cost, refund)
          if (sum !== r.goods * cost + r.change + r.balance || r.balance >= cost || (!refund && r.change))
            throw Error(seq)
        }
    }
  })
  it('三个触发器的八拍窗口与四位反馈全部 16 个初态', () => {
    const f = compile('B′C′+A′BC+AC′')
    let q = 7
    const order = range(8).map(() => {
      const state = q
      q = (q >> 1) + 4 * f(q * 2)
      return state
    })
    expect(order).toEqual([7, 3, 5, 2, 1, 0, 4, 6])
    expect(order.map((x) => x & 1).join('')).toBe('11101000')
    expect(q).toBe(7)
    for (const [k, seq] of ['111100', '00001111', '00011101', '1110110001'].entries()) {
      const { expr, start } = params('4.4-feedback', k),
        r = feedback(expr, start)
      expect(r.outputs).toBe(seq)
      expect(r.rings).toHaveLength(k ? 1 : 4)
      expect(r.rings.flatMap((s) => s.states).sort((a, b) => a - b)).toEqual(range(16))
      if (k) expect(r.rings[0].longest).toBe([0, 5, 1, 2][k])
    }
  })
  it('同步装数和 BCD 分位译码首次成立时刻', () => {
    expect(range(256).find((n) => (n & 0x5a) === 0x5a)).toBe(90)
    expect(range(256).find((n) => (n & 0x3b) === 0x3b)).toBe(59)
    expect(range(100).find((n) => (Math.floor(n / 10) & 5) === 5 && ((n % 10) & 9) === 9)).toBe(59)
    expect(range(100).find((n) => (Math.floor(n / 10) & 3) === 3 && (n % 10) & 8)).toBe(38)
    expect(
      range(1000).find(
        (n) => (Math.floor(n / 100) & 3) === 3 && ((Math.floor(n / 10) % 10) & 6) === 6 && (n % 10) & 4,
      ),
    ).toBe(364)
  })
})
describe('卷中程序动态分析', () => {
  it('2026 两轮，11 条指令，一次预测失败', () => {
    const r = program(0)
    expect(r.halted).toBe(true)
    expect(r.rows.map((v) => v[1])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 4, 5, 6])
    expect([...r.regs.slice(5, 8)]).toEqual([2, 3, 2])
    expect(r.branches).toEqual([0, 1])
    expect(predict(r.branches, 2, 3).miss).toBe(1)
    expect(
      r.rows.length + pipeline(params('7.3-run', 0).code, true).stalls + 2 * predict(r.branches, 2, 3).miss,
    ).toBe(14)
  })
  it('2025 按槽位追踪，验证用完整动态轨迹的 Load-use 和两次错判', () => {
    const r = program(1)
    expect(r.rows.map((v) => v[1])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 3])
    expect(r.ram.map((x) => x | 0)).toEqual([-2, -2, 0, 1, 2])
    expect(alu(-1, 1, true, 32)).toMatchObject({ out: 4294967294, sf: 1, zf: 0, of: 0, cf: 0 })
    expect(pipeline(r.rows.map((v) => v[3]).join('\n'), true)).toMatchObject({ cycles: 16, stalls: 2 })
    expect(predict(r.branches, 1, 1).miss).toBe(2)
    const p = params('7.3-run', 1)
    expect(() => traceProgram(p.code, p.words, false)).toThrow(/对齐/)
  })
  it('未标年份的 bne 首轮退出，beq 替代条件执行 75 条', () => {
    const a = program(2),
      b = program(3)
    expect(a.rows.map((r) => r[1])).toEqual([1, 2, 6])
    expect(a.regs[5]).toBe(12)
    expect(a.written).not.toContain(6)
    expect((a.rows.length + 4 + a.branches.length * 0.2 * 2) * 0.2).toBeCloseTo(1.48)
    expect(b.rows).toHaveLength(75)
    expect(b.branches).toHaveLength(19)
    expect(b.regs[5]).toBe(30)
    expect(b.regs[6]).toBe(0)
  })
  it('边界、JALR 清最低位、x0、无限循环及未映射数据', () => {
    const r = execute(parseLine('jalr x1,3(x5)'), 0, 0x1002, 0, 0)
    expect([r.next, r.wb]).toEqual([0x1004, 4])
    expect(traceProgram('jal x0,0', '0', false)).toMatchObject({ halted: false, written: [] })
    expect(() => traceProgram('jal x0,2', '0', false)).toThrow()
    expect(() => traceProgram('lw x1,4(x0)', '0', false)).toThrow()
    expect(traceProgram('addi x0,x0,2', '0', false).regs[0]).toBe(0)
  })
})
