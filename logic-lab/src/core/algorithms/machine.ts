import { check, hex, words } from './base'
import { assembly, execute, isa, parseCode } from './rv32'

// Architectural trace of the classroom subset, with disjoint instruction and
// data memories. The interpreter cannot evaluate arbitrary source code.
export function traceProgram(code: string, data: string, indexed: boolean, max = 96) {
  const list = parseCode(code)
  const ram = words(data, -2147483648, 4294967295, 32).map((x) => x >>> 0)
  const regs = new Uint32Array(32),
    written = new Set<number>()
  const rows: (string | number)[][] = [],
    branches: number[] = []
  let pc = 0
  check(max > 0 && Number.isInteger(max) && max <= 96, '一次最多执行 96 条动态指令。')
  while (pc !== list.length * 4 && rows.length < max) {
    check(
      pc % 4 === 0 && pc < list.length * 4,
      '取指地址 ' + hex(pc) + ' 未对齐或超出程序。程序末尾下一字为停止位置。',
    )
    const i = list[pc / 4],
      a = regs[i.rs1],
      b = regs[i.rs2],
      addr = (a + i.imm) >>> 0
    const mem = i.op === 'lw' || i.op === 'sw',
      slot = indexed ? addr : addr / 4
    if (mem) {
      check(
        Number.isInteger(slot),
        '第 ' + (pc / 4 + 1) + ' 条指令的地址 ' + hex(addr) + ' 未按 4 字节对齐。',
      )
      check(slot < ram.length, '给出的数据区不含地址 ' + hex(addr) + '，请补充初值。')
    }
    const r = execute(i, pc, a, b, mem ? ram[slot] : 0)
    let effect = '—'
    if (i.op === 'sw') {
      ram[slot] = b
      effect = 'M[' + addr + '] ← ' + hex(b)
    }
    if (isa[i.op][0] === 'B') {
      branches.push(+r.taken)
      effect = r.taken ? '跳转' : '顺序'
    }
    if (r.wr && i.rd) {
      regs[i.rd] = r.wb
      written.add(i.rd)
      effect = 'x' + i.rd + ' ← ' + hex(r.wb)
    }
    rows.push([rows.length + 1, pc / 4 + 1, pc, assembly(i), effect, r.next])
    pc = r.next
  }
  return {
    rows,
    regs,
    written: [...written].sort((a, b) => a - b),
    ram,
    pc,
    branches,
    halted: pc === list.length * 4,
  }
}
