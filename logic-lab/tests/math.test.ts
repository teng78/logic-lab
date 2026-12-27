import { describe, it, expect } from 'vitest'
import {
  adder,
  alu,
  bits,
  booth,
  bytes,
  codepoint,
  divide,
  float32,
  hex,
  range,
  signed,
  tinyCPU,
} from '../src/core/algorithms/base'
import { compare, compile, hazard, minimize, triState } from '../src/core/algorithms/logic'
import {
  counter,
  detect,
  lut,
  registerPair,
  sample,
  shiftRegister,
  testMux,
} from '../src/core/algorithms/sequential'
import {
  assembly,
  decode,
  encode,
  execute,
  fields,
  isa,
  issue,
  ops,
  parseLine,
  pipeline,
  predict,
} from '../src/core/algorithms/rv32'
import {
  averageAccess,
  bank,
  burst,
  cache,
  ioQueue,
  paging,
  ports,
  transfer,
} from '../src/core/algorithms/memory'
import { labs, labById, evaluate } from '../src/labs/algoRegistry'
import { defaults } from '../src/labs/types'
import { allIds } from '../src/content/book'

describe('编码、组合逻辑与算术', () => {
  it('端序、Unicode 补充平面与 IEEE 边界', () => {
    expect(bytes(0xabcdef01, true)).toEqual([1, 239, 205, 171])
    expect(bytes(0xabcdef01, false)).toEqual([171, 205, 239, 1])
    expect(codepoint('南').utf8).toEqual([0xe5, 0x8d, 0x97])
    expect(codepoint('𝄞').utf16).toEqual([0xd834, 0xdd1e])
    expect(float32(1, true).value).toBe(2 ** -149)
    expect(float32(0x80000000, true).value).toBe(-0)
    expect(float32(0x7f800000, true).value).toBe(Infinity)
    expect(float32(0x7fa12345, true).value).toBeNaN()
    expect(float32(16777217).value).toBe(16777216)
    expect(float32(-5).raw).toBe(0xc0a00000)
    expect(tinyCPU(0, 1, true).ram[6]).toBe(255)
  })
  it('8 位 ALU 全部操作数与四标志', () => {
    for (const sub of [false, true])
      for (let a = 0; a < 256; a++)
        for (let b = 0; b < 256; b++) {
          const r = alu(a, b, sub, 8)
          const u = a + (sub ? -b : b),
            s = signed(a, 8) + (sub ? -signed(b, 8) : signed(b, 8))
          if (
            r.out !== (u & 255) ||
            r.of !== +(s < -128 || s > 127) ||
            r.cf !== +(u < 0 || u > 255) ||
            r.zf !== +((u & 255) === 0) ||
            r.sf !== +!!(u & 128)
          )
            throw new Error([a, b, sub].join())
        }
  })
  it('全加器输入与三态', () => {
    for (let a = 0; a < 2; a++)
      for (let b = 0; b < 2; b++)
        for (let c = 0; c < 2; c++) {
          const r = adder(a, b, c)
          expect(r.sum + 2 * r.cout).toBe(a + b + c)
        }
    expect(triState(1, 0, 1, 1)).toBe('X')
    expect(triState(1, 1, 0, 0)).toBe('Z')
    expect(hazard(2, 6, false).gap).toBe(4)
    expect(hazard(2, 6, true).gap).toBe(0)
  })
  it('Booth 穷举 2–8 位含最小负数', () => {
    for (let n = 2; n <= 8; n++) {
      const m = 2 ** (n - 1)
      for (let x = -m; x < m; x++)
        for (let y = -m; y < m; y++) if (booth(x, y, n).product !== x * y) throw new Error([x, y, n].join())
    }
  })
  it('恢复余数除法穷举 8 位和除零', () => {
    for (let x = 0; x < 256; x++)
      for (let y = 1; y < 256; y++) {
        const { q, r } = divide(x, y, 8)
        if (q * y + r !== x || r >= y || r < 0) throw new Error([x, y].join())
      }
    expect(() => divide(4, 0, 8)).toThrow()
  })
  it('表达式词法、结合、反例、错误处理', () => {
    for (const [a, b] of [
      ['A+AB', 'A'],
      ['!(A+B)', "A'B'"],
      ['A^BC', 'A ⊕ (B·C)'],
      ['A(B+C)', 'AB+AC'],
      ['AB+!AC+BC', 'AB+!AC'],
    ])
      expect(compare(a, b).bad).toEqual([])
    expect(compare('AB+!AC', 'AB').bad).toEqual([2, 3, 6, 7])
    for (const e of ['', '(A', 'A+', 'A)', '@', 'AB/2', 'globalThis', 'A'.repeat(101)])
      expect(() => compile(e)).toThrow()
  })
  it('四变量精确覆盖，包括四角、无关项、常数和奇偶函数', () => {
    expect(minimize('1010000010100000').expr).toBe('B′D′')
    expect(minimize('1011110011XXXXXX').cover.length).toBeLessThan(5)
    expect(minimize('X'.repeat(16)).expr).toBe('0')
    expect(minimize('1'.repeat(16)).expr).toBe('1')
    expect(minimize('0110100110010110').cover.length).toBe(8)
    expect(() => minimize('1'.repeat(32))).toThrow()
  })
  it('穷举 65536 个四变量二值真值表，逐格重算覆盖；对三变量再用独立集合覆盖递推对照成本', () => {
    const costs = Array<number>(256).fill(Infinity)
    costs[0] = 0
    for (const a of ['0', '1', '-'])
      for (const b of ['0', '1', '-'])
        for (const c of ['0', '1', '-']) {
          const set = [a, b, c].join('')
          const mask = range(8)
            .filter((i) => [...bits(i, 3)].every((v, k) => v === set[k] || set[k] === '-'))
            .reduce((v, k) => v | (1 << k), 0)
          const cost = 100 + set.replaceAll('-', '').length
          for (let j = 0; j < 256; j++) costs[j | mask] = Math.min(costs[j] + cost, costs[j | mask])
        }
    for (let i = 0; i < 65536; i++) {
      const map = bits(i, 16),
        { cover, expr, literals } = minimize(map)
      const f = compile(expr)
      for (let j = 0; j < 16; j++) if (f(j) !== +map[j]) throw new Error(map + ' ' + expr)
      if ((i & 255) === i >>> 8) {
        const reversed = parseInt([...map.slice(0, 8)].reverse().join(''), 2)
        if (100 * cover.length + literals !== costs[reversed]) throw new Error(expr)
      }
    }
  }, 30000)
})
describe('时序与 FPGA', () => {
  it('所有长至 5 的目标与所有 8 位输入，和字符串滑动匹配独立对照', () => {
    for (let n = 1; n <= 5; n++)
      for (let x = 0; x < 2 ** n; x++)
        for (let y = 0; y < 256; y++) {
          const pat = bits(x, n),
            seq = bits(y, 8),
            r = detect(pat, seq)
          if (r.total !== range(8).filter((i) => seq.startsWith(pat, i)).length)
            throw new Error(pat + ':' + seq)
        }
    expect(detect('11', '11111', false).total).toBe(2)
    expect(detect('1011', '101101100').z.join('')).toBe('000100100')
  })
  it('锁存、触发、移位与同步复位', () => {
    const { waves } = sample('0110', '0100', 0)
    expect(waves[2].values).toEqual([0, 1, 0, 0])
    expect(waves[3].values).toEqual([0, 1, 1, 1])
    expect(shiftRegister(8, '0011', true).q).toBe(12)
    expect(shiftRegister(8, '0011', false).q).toBe(3)
    expect(counter(3, '111101', '000011').q).toBe(0)
    expect(registerPair(3, 7, true, 1)).toMatchObject({ a: 7, b: 7 })
    expect(registerPair(3, 7, false, 1)).toMatchObject({ a: 7, b: 3 })
  })
  it('LUT 初值位序与故障注入', () => {
    for (let i = 0; i < 256; i++)
      for (let j = 0; j < 8; j++) expect(lut(bits(i, 8), j).value).toBe((i >> j) & 1)
    expect(testMux('swap').fail).toBe(4)
    expect(testMux('ok').fail).toBe(0)
  })
})
describe('RV32I 与 CPU', () => {
  it('指令固定样例、非法操作数、对齐', () => {
    expect(hex(encode(parseLine('sub x7,x7,x5')))).toBe('0x405383B3')
    expect(hex(encode(parseLine('add x7,x7,x6')))).toBe('0x006383B3')
    expect(hex(encode(parseLine('addi x5,x0,-18')))).toBe('0xFEE00293')
    expect(hex(encode(parseLine('jal x0,-4')))).toBe('0xFFDFF06F')
    expect(hex(encode(parseLine('beq x0,x0,8')))).toBe('0x00000463')
    for (const v of ['add x0,x1,x32', 'beq x2,x3,13', 'jal x2,1048576', 'lw x2,2048(x1)'])
      expect(() => parseLine(v)).toThrow()
    expect(() => decode(0)).toThrow()
  })
  it('所有支持的指令格式与负数边界往返', () => {
    for (const op of ops) {
      const immSet = {
        R: [0],
        I: [-2048, -1, 2047],
        U: [0, 123456, 1048575],
        S: [-2048, -1, 2047],
        J: [-1048576, -2, 2048, 1048574],
        B: [-4096, -2, 2048, 4094],
      }[isa[op][0]]
      for (const imm of immSet) {
        const i = { op, rd: 31, rs1: 17, rs2: 29, imm },
          raw = encode(i),
          d = decode(raw)
        expect(d.imm).toBe(imm)
        expect(encode(parseLine(assembly(d)))).toBe(raw)
        expect(
          fields(i)
            .map((f) => f[2])
            .join(''),
        ).toBe(bits(raw, 32))
      }
    }
    for (let n = -4096; n < 4096; n += 2)
      if (decode(encode({ op: 'bltu', rd: 0, rs1: 1, rs2: 2, imm: n })).imm !== n) throw Error(String(n))
  })
  it('写回、比较、跳转', () => {
    const exec = (s: string) => execute(parseLine(s), 0x1000, 0x80000000, 1, 33)
    expect(exec('sub x7,x7,x5').flags).toMatchObject({ out: 0x7fffffff, of: 1, cf: 0, sf: 0, zf: 0 })
    expect(exec('bltu x1,x2,12').next).toBe(0x1004)
    expect(exec('blt x1,x2,12').next).toBe(0x100c)
    expect(exec('jal x1,-4')).toMatchObject({ wb: 0x1004, next: 0xffc })
    expect(exec('lw x7,4(x1)')).toMatchObject({ result: 0x80000004, wb: 33 })
  })
  it('RAW、Load-use、x0 与双发射', () => {
    const code = 'add x19,x9,x8;add x7,x19,x19;lw x6,0(x9);add x28,x6,x7'
    expect(pipeline(code, true).stalls).toBe(1)
    expect(pipeline(code, false).stalls).toBe(4)
    expect(pipeline('lw x0,0(x1);add x3,x0,x0', true).stalls).toBe(0)
    expect(pipeline('lw x1,0(x2);add x7,x3,x3;add x5,x7,x1', true).stalls).toBe(0)
    expect(issue('add x1,x2,x3;add x4,x5,x6', true).cycles).toBe(1)
    expect(issue('add x1,x2,x3;add x4,x1,x6', true).cycles).toBe(2)
    expect(predict([0, 1], 2, 3).miss).toBe(1)
  })
})
describe('存储和 I/O', () => {
  it('局部缺失率与芯片扩展', () => {
    expect(averageAccess(1, 8, 80, 0.1, 0.2).amat).toBeCloseTo(3.4)
    expect(bank(64, 16, 8, 4)).toMatchObject({ groups: 4, parallel: 4, total: 16 })
  })
  it('LRU、FIFO 及 TLB 的失效与页内偏移', () => {
    const trace = [0, 4, 0, 8, 0]
    expect(cache(trace, 4, 1, 2, 'LRU').hits).toBe(2)
    expect(cache(trace, 4, 1, 2, 'FIFO').hits).toBe(1)
    expect(cache([0, 3, 4, 7, 0], 4, 1, 1, 'LRU').hits).toBe(2)
    const pg = paging([0x001, 0x123, 0x234, 0x001], 256, 2, 4)
    expect(pg.faults).toBe(4)
    expect(pg.misses).toBe(4)
    expect(pg.rows[2].at(-1)).toBe('0x0034')
    expect(paging([0, 256, 0], 256, 3, 1)).toMatchObject({ misses: 3, faults: 2 })
  })
  it('地址别名、突发传输、DMA 和同刻进出队', () => {
    expect(ports(0xb4, 0x34, 6)).toMatchObject({ match: true, aliases: 4 })
    expect(burst(32, 100, 3, 64)).toMatchObject({ one: 19, many: 64, beats: 16 })
    expect(transfer(2, 500, 2, 500, 512, 1200).irqLoad).toBe(1)
    expect(ioQueue([0, 0, 1, 3], 3, 2)).toMatchObject({ drops: 1, finish: 9, wait: 6 })
  })
})
describe('实验注册', () => {
  it('每节有主实验，每个默认输入和预设均能计算', () => {
    expect(allIds.length).toBe(41)
    for (const id of allIds) expect(labById.get(id)?.section).toBe(id)
    for (const spec of labs) {
      expect(allIds).toContain(spec.section)
      for (const [, p] of [['默认', {}] as const, ...(spec.presets ?? [])]) {
        const r = evaluate(spec, { ...defaults(spec), ...p })
        expect(r.metrics.length).toBeGreaterThan(0)
        for (const table of r.tables ?? [])
          for (const row of table.rows) expect(row.length).toBe(table.head.length)
      }
    }
  })
})
