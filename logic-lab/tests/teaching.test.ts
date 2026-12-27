import { expect, it } from 'vitest'
import { figures, preferred } from '../src/figures'
import { initial } from '../src/figures/spec'
import { sections } from '../src/content/catalog'
import { explanations, guides } from '../src/content/teaching'
import {
  batch,
  bufferAccess,
  getSample,
  littleWord,
  schedule,
  sensor,
  token,
  type Sample,
} from '../src/core/sensor'
import { bits } from '../src/core/algorithms/base'
it('每个主题的图解都有可变输入，极值组合、离散选项与图表形状合法', () => {
  const topics = sections.flatMap((s) => s.topics.map((t) => t.id))
  expect(topics.length).toBe(139)
  expect(Object.keys(figures).sort()).toEqual(topics.sort())
  for (const s of sections) expect(s.topics.map((t) => t.id)).toContain(preferred[s.id])
  for (const [id, spec] of Object.entries(figures)) {
    const init = initial(spec),
      different = new Set<string>()
    const params: number[][] = [init]
    for (const [k, c] of spec.controls.entries()) {
      expect(c.start).toBeGreaterThanOrEqual(c.min)
      expect(c.start).toBeLessThanOrEqual(c.max)
      const choices =
        c.kind === 'map'
          ? [0, 65535, 65535 * 65536, 1285 ^ 1024, 1285 ^ 1024 ^ (1 << 26)]
          : c.choices?.map((_, i) => i) || [c.min, c.max]
      for (const x of choices) params.push(init.map((v, j) => (j === k ? x : v)))
    }
    for (let mask = 0; mask < 1 << init.length; mask++)
      params.push(spec.controls.map((c, k) => ((mask >> k) & 1 ? c.max : c.min)))
    for (const args of params) {
      const m = spec.run(...args),
        key = id + ' ' + args.join(',')
      const content = JSON.stringify(m)
      different.add(content)
      expect(m.note.length, key).toBeGreaterThan(14)
      expect(content, key).not.toMatch(/:null|undefined|[^a-z]Infinity|�/)
      if (m.grid)
        expect(
          m.grid.every((r) => r.length === m.grid![0].length),
          key,
        ).toBeTruthy()
      if (m.highlight !== undefined) expect(m.grid?.[m.highlight + 1], key).toBeDefined()
      if (m.highlightCol !== undefined) expect(m.grid?.[0][m.highlightCol], key).toBeDefined()
      if (m.traces)
        expect(
          m.traces.every(
            (t) =>
              t.levels.length === m.traces![0].levels.length && t.levels.every((x) => x === 1 || x === 0),
          ),
          key,
        ).toBeTruthy()
      if (m.bars)
        expect(
          m.bars.every((t) => t[1] >= 0 && Number.isFinite(t[1])),
          key,
        ).toBeTruthy()
    }
    expect(different.size, id).toBeGreaterThan(1)
  }
})
it('逐个改变全部控制输入，在相同的其他条件下至少能产生两种不同结果', () => {
  let controls = 0
  for (const [id, figure] of Object.entries(figures)) {
    const min = figure.controls.map((c) => c.min)
    const max = figure.controls.map((c) => c.max)
    for (const [k, c] of figure.controls.entries()) {
      controls++
      const values = new Set([c.start, c.min, c.max])
      const steps = Math.min(c.max - c.min, 512)
      if (steps === c.max - c.min) for (let i = c.min; i <= c.max; i++) values.add(i)
      else for (let i = 0; i < 18; i++) values.add(Math.floor(c.min + ((c.max - c.min) * i) / 18))
      let different = false
      for (const base of [initial(figure), min, max]) {
        const outcomes = new Set<string>()
        for (const v of values) {
          const args = [...base]
          args[k] = v
          const m = figure.run(...args)
          const key = JSON.stringify(m, (_, value) => {
            if (typeof value === 'number' && !Number.isFinite(value))
              throw new Error(id + ' 非有限数值 ' + args.join(','))
            return value
          })
          outcomes.add(key)
          if (m.times && m.traces) expect(m.times.length, id).toBe(m.traces[0].levels.length)
          if (m.mark !== undefined && m.traces) expect(m.traces[0].levels[m.mark], id).toBeDefined()
        }
        different ||= outcomes.size > 1
      }
      expect(different, id + ' ' + c.name).toBe(true)
    }
  }
  expect(controls).toBe(268)
  // With all exponent bits set, NaN is a legitimate classification, not a failed calculation.
  expect(figures['1.3.3'].run(0, 3, 1).values?.[0][1]).toBe('NaN')
  expect(figures['1.3.3'].run(1, 3, 0).values?.[0][1]).toBe('无穷大')
})

it('一份读数在不同章节、不同电路与 RV32I 的解释一致', () => {
  const seen = new Set<number>()
  for (const a of [-128, -2, -1, 0, 1, 127])
    for (const b of [-4, 4])
      for (const c of [-3, 3]) {
        const sample: Sample = [a, b, c],
          m = sensor(sample)
        expect(getSample(token(sample))).toEqual(sample)
        seen.add(m.address)
        expect(m.v).toBe(+(sample.filter((x) => x < 0).length >= 2))
        expect(m.map.value).toBe(m.v)
        expect(m.mux[m.select]).toBe(m.v)
        expect(m.steps.map((row) => row.alarm)).toEqual([0, 0, m.v, m.v, 0])
        expect(m.load.wb | 0).toBe(a)
        expect(m.branch.next).toBe(a < 0 ? 0x1010 : 0x100c)
        expect(m.sum.of).toBe(+(a + b > 127 || a + b < -128))
        expect(m.byte).toBe(bits(a, 8))
      }
  expect(seen.size).toBe(8)
  expect(littleWord(-2)).toEqual('FE FF FF FF')
  expect(getSample('bad')).toEqual([-2, -4, 3])
  expect(schedule(true).stalls).toBe(1)
  expect(schedule(false).stalls).toBe(4)
  expect(bufferAccess(true).rows.map((r) => r[6])).toEqual(['缺失', '命中', '命中', '缺失', '缺失'])
  expect(batch(16)).toEqual({ notices: 64, bytes: 192, rate: 12288, waitMs: (15 * 1000) / 1024 })
})
it('对照讲义中的代表性数字、易错边界和推演', () => {
  expect(guides).toHaveLength(10)
  expect(Object.keys(explanations)).toHaveLength(41)
  const run = (id: string, ...xs: number[]) => figures[id].run(...(xs.length ? xs : initial(figures[id])))
  expect(
    run('1.3.2')
      .grid?.slice(1)
      .map((row) => row[1]),
  ).toEqual([197, '−69', '−58', -59, 69])
  expect(run('2.4.2').code).toBe('F = X′Z′')
  expect(run('2.4.2', 1285, 1).code).toBe('F = B′D′')
  expect(run('2.4.2', 261, 0).kmap?.covers.length).toBe(2)
  expect(run('3.3.2').values?.[0][1]).toBe('3 ns')
  expect(run('3.3.2', 1, 4, 1).values?.[0][1]).toBe('0 ns')
  const traces = run('4.2.3').traces!
  expect(traces[2].levels.join('')).toBe('000001110000')
  expect(traces[3].levels.join('')).toBe('000000000000')
  expect(run('4.3.4').flow?.[1][1]).toBe(1)
  expect(run('4.3.4', 2, 1, 1).flow?.[1][1]).toBe(0)
  expect(run('5.4.2').grid?.[1]).toEqual([1, 2, 5, 5, 2])
  expect(run('6.2.5').values?.[0][1]).toBe(-15)
  expect(run('6.3.1').values?.[1][1]).toBe('0x3F800000')
  expect(run('6.3.1', 1, 2).values?.[1][1]).toBe('0x3F800002')
  expect(run('7.3.3').flow?.[2][1]).toBe('0x12345ABC')
  expect(run('8.2.4').values?.[1][1]).toBe('580 ps')
  expect(run('8.5.2').values?.[2][1]).toBe('1 拍')
  expect(run('9.3.1').values?.[0][1]).toBe('0 / 16')
  expect(run('9.3.1', 0, 1).values?.[0][1]).toBe('12 / 16')
  expect(run('10.3.3').flow?.[2][1]).toBe(1954)
  expect(
    run('10.4.2')
      .grid?.slice(1)
      .map((r) => r[3]),
  ).toEqual([124, 1024, 352])
})
it('四位基 4 乘法与并行进位展开式穷举', () => {
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 16; j++) {
      const v = figures['6.2.6'].run(i - 8, j - 8)
      expect(v.values?.[1][1]).toBe((i - 8) * (j - 8))
      for (const cin of [0, 1]) {
        const p = figures['6.1.2'].run(i, j, cin)
        expect(p.grid?.slice(1).some((row) => row[2] === 1)).toBe(i + j + cin >= 16)
      }
    }
})
