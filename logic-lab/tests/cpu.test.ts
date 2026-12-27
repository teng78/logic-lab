import { expect, it } from 'vitest'
import { cpuTrace, demos, units, nets } from '../src/cpu/model'
import { decode } from '../src/core/algorithms/rv32'
import { points } from '../src/cpu/wiring'
it('3D CPU 控制、编码和状态对所有 256 个温度值一致', () => {
  for (let t = -128; t <= 127; t++)
    for (const op of demos) {
      const p = cpuTrace(op, t)
      expect(decode(Number(p.word))).toEqual(p.inst)
      expect(p.wr).toBe(!['sw', 'blt'].includes(op))
      expect(p.next).toBe(op === 'jal' ? 0x1018 : op === 'blt' && t < 0 ? 0x100c : 0x1004)
      if (op === 'lw') {
        expect(p.wb).toBe(t >>> 0)
        expect(p.result).toBe(0x1230)
      }
      if (op === 'sw') {
        expect(p.result).toBe(0x1234)
        expect(p.rows[4][1]).toBe(1)
      }
      if (op === 'add') expect(p.wb).toBe((t + 4) >>> 0)
      if (op === 'slt') expect(p.wb).toBe(+(t < 0))
      if (op === 'jal') expect(p.wb).toBe(0x1004)
      expect(p.phases.at(-1)!.wires.includes('write')).toBe(p.wr)
    }
})
it('平面图与 3D 场景连线一致，读写路径有正确的重点部件', () => {
  for (const op of demos) {
    const sim = cpuTrace(op, -2)
    for (const u of units) expect(sim.values[u]).toBeTruthy()
    for (const phase of sim.phases) {
      expect(phase.wires.flatMap((k) => [...nets[k]])).toContain(phase.focus)
      for (const k of phase.wires) {
        const path = points(k)
        path.slice(1).forEach(([x, z], i) => expect(+(x === path[i][0]) + +(z === path[i][1])).toBe(1))
      }
    }
  }
})
