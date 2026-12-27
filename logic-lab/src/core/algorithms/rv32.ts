import { alu, bits, check, hex, integer, range, signed } from './base'
export const isa = {
  add: ['R', 0x33, 0, 0],
  sub: ['R', 0x33, 0, 32],
  slt: ['R', 0x33, 2, 0],
  sltu: ['R', 0x33, 3, 0],
  or: ['R', 0x33, 6, 0],
  and: ['R', 0x33, 7, 0],
  xor: ['R', 0x33, 4, 0],
  addi: ['I', 0x13, 0, 0],
  slti: ['I', 0x13, 2, 0],
  lw: ['I', 3, 2, 0],
  jalr: ['I', 0x67, 0, 0],
  sw: ['S', 0x23, 2, 0],
  beq: ['B', 0x63, 0, 0],
  bne: ['B', 0x63, 1, 0],
  blt: ['B', 0x63, 4, 0],
  bltu: ['B', 0x63, 6, 0],
  lui: ['U', 0x37, 0, 0],
  jal: ['J', 0x6f, 0, 0],
} as const
export type Op = keyof typeof isa
export const ops = Object.keys(isa) as Op[]
export type Inst = { op: Op; rd: number; rs1: number; rs2: number; imm: number }
export function encode({ op, rd, rs1, rs2, imm }: Inst) {
  check(ops.includes(op), '暂不支持这条指令。')
  check(
    [rd, rs1, rs2].every((x) => Number.isInteger(x) && x >= 0 && x < 32),
    '寄存器编号为 0 到 31。',
  )
  const [type, opcode, f3, f7] = isa[op]
  const base = opcode | (f3 << 12)
  const immBits = { I: 12, S: 12, B: 13, J: 21, U: 20, R: 0 }[type]
  if (type === 'U')
    check(Number.isInteger(imm) && imm >= 0 && imm < 2 ** 20, 'LUI 输入 0–1048575 的 20 位字段值。')
  else if (type !== 'R') {
    const limit = 2 ** (immBits - 1)
    check(
      Number.isInteger(imm) && imm >= -limit && imm < limit,
      `${type} 型立即数应在 −${limit} 到 ${limit - 1} 之间。`,
    )
    if (type === 'B' || type === 'J') check(!(imm & 1), '分支与 JAL 的字节偏移须为偶数。')
  }
  let word = base
  if (type !== 'B' && type !== 'S') word |= rd << 7
  if (type !== 'J' && type !== 'U') word |= rs1 << 15
  if (type === 'R' || type === 'S' || type === 'B') word |= rs2 << 20
  if (type === 'R') word |= f7 << 25
  if (type === 'I') word |= imm << 20
  if (type === 'S') word |= ((imm & 31) << 7) | ((imm & 0xfe0) << 20)
  if (type === 'B')
    word |= ((imm & 0x1000) << 19) | ((imm & 0x7e0) << 20) | ((imm & 30) << 7) | ((imm & 0x800) >>> 4)
  if (type === 'J')
    word |= ((imm & 0x100000) << 11) | ((imm & 0x7fe) << 20) | ((imm & 0x800) << 9) | (imm & 0xff000)
  if (type === 'U') word |= imm << 12
  return word >>> 0
}
export function decode(word: number): Inst {
  const opcode = word & 127,
    f3 = (word >>> 12) & 7,
    f7 = word >>> 25
  const op = ops.find((key) => {
    const [fmt, code, func, ext] = isa[key]
    return code === opcode && (fmt === 'J' || fmt === 'U' || f3 === func) && (fmt !== 'R' || ext === f7)
  })
  check(op, '此指令不在本实验的 RV32I 子集中。请检查 opcode 和 funct 字段。')
  const fmt = isa[op][0]
  const rd = fmt === 'B' || fmt === 'S' ? 0 : (word >>> 7) & 31
  const rs1 = fmt === 'J' || fmt === 'U' ? 0 : (word >>> 15) & 31
  const rs2 = ['B', 'S', 'R'].includes(fmt) ? (word >>> 20) & 31 : 0
  const imm = {
    R: 0,
    I: word >> 20,
    U: word >>> 12,
    S: ((word >> 25) << 5) | ((word >>> 7) & 31),
    B: signed(
      ((word >>> 31) << 12) |
        (((word >>> 7) & 1) << 11) |
        (((word >>> 25) & 63) << 5) |
        (((word >>> 8) & 15) << 1),
      13,
    ),
    J: signed(
      ((word >>> 31) << 20) | (word & 0xff000) | (((word >>> 20) & 1) << 11) | (((word >>> 21) & 1023) << 1),
      21,
    ),
  }[fmt]
  return { op, rd, rs1, rs2, imm }
}
export function assembly({ op, rd, rs1, rs2, imm }: Inst) {
  const dst = 'x' + rd,
    a = 'x' + rs1,
    b = 'x' + rs2
  const operands = {
    R: [dst, a, b],
    I: op === 'lw' || op === 'jalr' ? [dst, imm + '(' + a + ')'] : [dst, a, imm],
    B: [a, b, imm],
    S: [b, imm + '(' + a + ')'],
    U: [dst, hex(imm, 5)],
    J: [dst, imm],
  }
  return op + ' ' + operands[isa[op][0]].join(', ')
}
export function fields(inst: Inst) {
  const fmt = isa[inst.op][0]
  const names = {
    R: ['funct7', 'rs2', 'rs1', 'funct3', 'rd', 'opcode'],
    I: ['imm[11:0]', 'rs1', 'funct3', 'rd', 'opcode'],
    S: ['imm[11:5]', 'rs2', 'rs1', 'funct3', 'imm[4:0]', 'opcode'],
    B: ['imm[12|10:5]', 'rs2', 'rs1', 'funct3', 'imm[4:1|11]', 'opcode'],
    J: ['imm[20|10:1|11|19:12]', 'rd', 'opcode'],
    U: ['imm[31:12]', 'rd', 'opcode'],
  }[fmt]
  const widths = fmt === 'I' ? [12, 5, 3, 5, 7] : fmt === 'U' || fmt === 'J' ? [20, 5, 7] : [7, 5, 5, 3, 5, 7]
  let hi = 31
  const raw = bits(encode(inst), 32)
  return names.map((k, i) => {
    const start = 31 - hi,
      width = widths[i]
    const row = [k, hi + '…' + (hi - width + 1), raw.slice(start, start + width)]
    hi -= width
    return row
  })
}
export function execute(instruction: Inst, pc: number, a: number, b: number, mem: number) {
  const i = decode(encode(instruction)),
    { op, imm } = i,
    fmt = isa[op][0]
  const ext = { R: '—', I: '000', S: '010', B: '011', J: '100', U: '001' }[fmt]
  const jump = op === 'jal' || op === 'jalr'
  const sub = fmt === 'B' || ['sub', 'slt', 'sltu', 'slti'].includes(op)
  const rhs = fmt === 'I' || fmt === 'S' ? imm : fmt === 'U' ? imm << 12 : b
  const x = jump ? pc : a,
    y = jump ? 4 : rhs
  const flags = alu(x, y, sub, 32)
  const taken =
    op === 'beq'
      ? !!flags.zf
      : op === 'bne'
        ? !flags.zf
        : op === 'blt'
          ? !!(flags.sf ^ flags.of)
          : op === 'bltu'
            ? !!flags.cf
            : jump
  const target = op === 'jalr' ? ((a + imm) & ~1) >>> 0 : (pc + imm) >>> 0
  const next = taken ? target : (pc + 4) >>> 0
  const result =
    (op === 'slt' || op === 'slti'
      ? flags.sf ^ flags.of
      : op === 'sltu'
        ? flags.cf
        : op === 'or'
          ? x | y
          : op === 'xor'
            ? x ^ y
            : op === 'and'
              ? x & y
              : op === 'lui'
                ? y
                : flags.out) >>> 0
  const wr = fmt !== 'S' && fmt !== 'B'
  const ctrl =
    op === 'lui'
      ? 'srcB'
      : op === 'slt' || op === 'slti'
        ? 'slt'
        : op === 'sltu'
          ? 'sltu'
          : ['and', 'or', 'xor'].includes(op)
            ? op
            : sub
              ? 'sub'
              : 'add'
  const rows = [
    ['ExtOp', ext, '立即数格式 ' + fmt],
    ['ALUASrc', jump ? '1' : '0', jump ? 'PC' : 'Bus A'],
    [
      'ALUBSrc',
      jump ? '01' : fmt === 'R' || fmt === 'B' ? '00' : '10',
      jump ? '常数 4' : fmt === 'R' || fmt === 'B' ? 'Bus B' : '立即数',
    ],
    ['ALU', ctrl, hex(result)],
    [
      'MemWr',
      +(op === 'sw'),
      op === 'sw'
        ? hex(b) + ' → M[' + hex(result) + ']'
        : op === 'lw'
          ? '读取 M[' + hex(result) + ']'
          : '不访存',
    ],
    ['MemtoReg', wr ? +(op === 'lw') : '—', wr ? (op === 'lw' ? '读数据' : 'ALU 结果') : '无写回'],
    ['RegWr', +wr, wr ? '写 rd' : '不写通用寄存器'],
    ['PC 来源', taken ? '目标' : '顺序', hex(next)],
  ]
  return { next, result, rows, wb: op === 'lw' ? mem : result, wr, flags, taken }
}
export function parseLine(line: string): Inst {
  const [name, ...args] = line.toLowerCase().trim().replace(/[,()]/g, ' ').trim().split(/\s+/)
  const op = name as Op
  check(ops.includes(op), '未知指令 ' + name + '。')
  const fmt = isa[op][0]
  const reg = (s: string) => {
    check(/^x([0-9]|[12][0-9]|3[01])$/.test(s), '需要寄存器 x0 到 x31。')
    return Number(s.slice(1))
  }
  const offset = (s: string) => integer(s, -1048576, 1048575)
  check(args.length === (fmt === 'U' || fmt === 'J' ? 2 : 3), '操作数个数不符。')
  const store = op === 'sw',
    memory = store || op === 'lw' || op === 'jalr'
  const rd = store || fmt === 'B' ? 0 : reg(args[0])
  const rs1 = fmt === 'U' || fmt === 'J' ? 0 : reg(args[memory ? 2 : fmt === 'B' ? 0 : 1])
  const rs2 = store ? reg(args[0]) : fmt === 'B' ? reg(args[1]) : fmt === 'R' ? reg(args[2]) : 0
  const imm = fmt === 'R' ? 0 : offset(args[memory || fmt === 'U' || fmt === 'J' ? 1 : 2])
  const inst = { op, rd, rs1, rs2, imm }
  encode(inst)
  return inst
}
export function parseCode(code: string) {
  const lines = code
    .split(/\n|;|；/)
    .map((s) => s.trim())
    .filter(Boolean)
  check(lines.length >= 1 && lines.length <= 10, '请按执行顺序输入 1–10 条指令，每行一条。')
  return lines.map((v, i) => {
    try {
      return parseLine(v)
    } catch (e) {
      throw new Error('第 ' + (i + 1) + ' 行，' + (e as Error).message)
    }
  })
}
export type PathRow = {
  index: number
  inst: Inst
  start: number
  ex: number
  end: number
  stall: number
  reason: string[]
}
export function pipeline(code: string, forward: boolean) {
  const ins = parseCode(code),
    last = new Map<number, PathRow>()
  const path: PathRow[] = []
  for (const [index, inst] of ins.entries()) {
    const prev = path.at(-1)
    const start = prev ? prev.ex - 1 : 1
    const reason: string[] = []
    let ex = start + 2
    for (const reg of new Set([inst.rs1, inst.rs2])) {
      const writer = last.get(reg)
      if (!writer) continue
      // Forward into EX, including the value to be stored. Without bypass,
      // ID can read on the writer's WB cycle (write first, then read).
      const ready = forward ? writer.ex + (writer.inst.op === 'lw' ? 2 : 1) : writer.end + 1
      if (start + 2 <= writer.end + 1) {
        const route =
          ready > start + 2
            ? '等 ' + (ready - start - 2) + ' 拍'
            : start + 2 === writer.end + 1
              ? '先写后读'
              : '转发'
        reason.push(`#${writer.index + 1} → x${reg} · ${route}`)
      }
      ex = Math.max(ex, ready)
    }
    const row = { index, inst, start, ex, end: ex + 2, stall: ex - start - 2, reason }
    if (inst.rd) last.set(inst.rd, row)
    path.push(row)
  }
  const cycles = path.at(-1)!.end
  const rows = path.map((p, i) => {
    const first = i ? path[i - 1].start + 1 : 1
    return [
      assembly(p.inst),
      ...range(cycles).map((c) => {
        const t = c + 1
        if (t < first || t > p.end) return ''
        if (t < p.start) return t === first ? 'IF' : '等'
        if (t === p.start) return first === p.start ? 'IF' : '等'
        if (t === p.start + 1) return 'ID'
        if (t < p.ex) return '停'
        return ['EX', 'M', 'WB'][t - p.ex]
      }),
    ]
  })
  return { path, cycles, rows, stalls: cycles - ins.length - 4 }
}
export function predict(outcomes: number[], width: number, init: number) {
  const max = 2 ** width - 1
  let counter = init,
    miss = 0
  const rows = outcomes.map((actual, i) => {
    const before = counter,
      pred = +(counter >= 2 ** (width - 1))
    if (pred !== actual) miss++
    counter = Math.max(0, Math.min(max, counter + (actual ? 1 : -1)))
    return [i + 1, bits(before, width), pred, actual, pred === actual ? '命中' : '误判', bits(counter, width)]
  })
  return { rows, miss }
}
// In-order issue. Reads and writes of a pair are simultaneous. No intra-pair forwarding.
export function issue(code: string, dual: boolean) {
  const list = parseCode(code)
  const rows = []
  let i = 0,
    cycle = 1
  const ready = new Map<number, number>()
  const canRead = (ins: Inst) => [ins.rs1, ins.rs2].every((r) => (ready.get(r) ?? 0) <= cycle)
  const mem = (ins: Inst) => ['lw', 'sw'].includes(ins.op)
  check(
    !list.some((i) => isa[i.op][0] === 'B' || ['jal', 'jalr'].includes(i.op)),
    '此处只比较直线代码，暂不执行分支与跳转。',
  )
  while (i < list.length) {
    const a = list[i],
      b = list[i + 1]
    if (!canRead(a)) {
      rows.push([cycle++, '—', '—', '等待 Load 数据'])
      continue
    }
    let reason = ''
    if (!dual) reason = '单发射'
    else if (!b) reason = '队尾'
    else if (!canRead(b)) reason = '后条等数据'
    else if (mem(a) && mem(b)) reason = '同用访存单元'
    else if (a.rd && [b.rs1, b.rs2].includes(a.rd)) reason = '同组 RAW'
    else if (a.rd && a.rd === b.rd) reason = '同组 WAW'
    const group = reason ? [a] : [a, b]
    rows.push([cycle, assembly(a), reason ? '—' : assembly(b), reason || '并发'])
    for (const t of group) if (t.rd) ready.set(t.rd, cycle + (t.op === 'lw' ? 2 : 1))
    i += group.length
    cycle++
  }
  return { rows, cycles: cycle - 1, count: list.length }
}
