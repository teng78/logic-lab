import { execute, encode, isa, parseLine } from '../core/algorithms/rv32'
import { hex } from '../core/algorithms/base'

export const cpuUnits = {
  pc: [
    'PC',
    '程序计数器',
    '保存当前指令的字节地址。下一次取指要用哪个地址，由右边的地址选择电路决定。',
    '1.1',
  ],
  im: [
    'IM',
    '指令存储器',
    '用 PC 取出 32 位机器字。这里把取指口和数据口分开画，点开 DM 可以对比两个地址。',
    '7.3',
  ],
  cu: [
    'CU',
    '控制器',
    '根据操作码和功能字段生成控制信号。指令选择哪一路数据、允许写入哪里，都由这些信号决定。',
    '8.3',
  ],
  npc: [
    'NPC',
    '下一地址选择',
    '顺序地址取 PC 加 4。分支和直接跳转的目标由本条 PC 加上符号扩展后的字节偏移得到。',
    '7.2',
  ],
  rf: [
    'RF',
    '寄存器堆',
    '按源寄存器编号同时读两个端口。写回时还要检查写使能和目的编号，x0 永远读出 0。',
    '4.4',
  ],
  alu: [
    'ALU',
    '算术逻辑部件',
    '走到这个部件，先看第二个操作数来自寄存器、立即数还是常数 4。地址计算和条件比较也用它。',
    '6.1',
  ],
  dm: [
    'DM',
    '数据存储器',
    '本模型只读写对齐的 32 位字。访存地址来自 ALU，存数时还要另送一份寄存器的内容。',
    '9.3',
  ],
  wb: [
    'WB',
    '写回选择器',
    '在 ALU 的计算结果和存储器的读出值之间选一路。选出值还不够，写使能必须有效。',
    '3.2',
  ],
} as const
export type Unit = keyof typeof cpuUnits
export const units = Object.keys(cpuUnits) as Unit[]
// Positions on the XZ plane, shared by the interactive board and accessible SVG plan.
export const placement: Record<Unit, [x: number, z: number]> = {
  pc: [-6, -3.1],
  im: [-2, -3.1],
  cu: [2, -3.1],
  npc: [6, -3.1],
  rf: [-6, 2.4],
  alu: [-2, 2.4],
  dm: [2, 2.4],
  wb: [6, 2.4],
}
export const nets = {
  fetch: ['pc', 'im'],
  decode: ['im', 'cu'],
  fields: ['im', 'rf'],
  seq: ['pc', 'npc'],
  pcin: ['pc', 'alu'],
  immediate: ['im', 'alu'],
  mode: ['cu', 'alu'],
  reg: ['rf', 'alu'],
  addr: ['alu', 'dm'],
  store: ['rf', 'dm'],
  load: ['dm', 'wb'],
  bypass: ['alu', 'wb'],
  write: ['wb', 'rf'],
  test: ['alu', 'npc'],
  offset: ['im', 'npc'],
  branch: ['cu', 'npc'],
  update: ['npc', 'pc'],
  wr: ['cu', 'dm'],
} as const satisfies Record<string, readonly [Unit, Unit]>
export type Net = keyof typeof nets
export const allNets = Object.keys(nets) as Net[]
export const instructions = {
  lw: ['取数', 'lw x5, 0(x6)'],
  sw: ['存数', 'sw x5, 4(x6)'],
  add: ['加法', 'add x7, x5, x8'],
  slt: ['比较', 'slt x7, x5, x0'],
  blt: ['分支', 'blt x5, x0, 12'],
  jal: ['跳转', 'jal x1, 24'],
} as const
export type Demo = keyof typeof instructions
export const demos = Object.keys(instructions) as Demo[]
type Phase = { name: string; focus: Unit; title: string; text: string; flow: string; wires: Net[] }
export function cpuTrace(kind: Demo, temp: number) {
  const inst = parseLine(instructions[kind][1]),
    { op, rd, imm, rs1, rs2 } = inst
  const pc = 0x1000,
    base = 0x1230
  const regs: Record<number, number> = { 0: 0, 5: kind === 'lw' ? 0 : temp, 6: base, 8: 4 }
  const a = regs[rs1] >>> 0,
    b = regs[rs2] >>> 0,
    mem = temp >>> 0
  const { result, wb, next, taken, wr, flags, rows } = execute(inst, pc, a, b, mem)
  const fmt = isa[op][0],
    word = hex(encode(inst))
  const load = op === 'lw',
    store = op === 'sw',
    branch = op === 'blt',
    jump = op === 'jal',
    memory = load || store,
    control = branch || jump
  const target = hex(pc + imm, 4)
  const read = jump
    ? '不用读源寄存器'
    : 'x' + rs1 + ' = ' + (a | 0) + (load ? '' : '，x' + rs2 + ' = ' + (b | 0))
  const expression = jump
    ? 'PC + 4'
    : memory
      ? 'x6 + ' + imm
      : branch
        ? 'x5 − x0'
        : op === 'slt'
          ? 'x5 < x0（有符号）'
          : 'x5 + x8'
  const action = load ? '读出 ' + temp : store ? '写入 ' + (b | 0) : '无数据访问'
  const write = wr ? 'x' + rd + ' ← ' + hex(wb) : '禁止写回'
  const decision = control ? (branch ? (taken ? '条件成立' : '条件不成立') : '无条件跳转') : '顺序执行'
  const values: Record<Unit, string> = {
    pc: hex(pc, 4) + ' → ' + hex(next, 4),
    im: word,
    cu: fmt + ' 型 · RegWr = ' + Number(wr) + '，MemWr = ' + Number(store),
    npc: decision + '，选 ' + hex(next, 4),
    rf: read,
    alu: expression + ' → ' + hex(result),
    dm: memory ? 'M[' + hex(result, 4) + '] · ' + action : action,
    wb: write,
  }
  const phases: Phase[] = [
    {
      name: '取指',
      focus: 'im',
      title: '从 PC 指向的位置读出指令',
      flow: 'PC → IM　' + hex(pc, 4) + ' → ' + word,
      wires: ['fetch', 'seq'],
      text:
        '这条 32 位指令从 ' +
        hex(pc, 4) +
        ' 开始，占四个字节。顺序取指的候选地址是 0x1004。此时从 IM 取回的是指令编码，温度数据还留在原处。',
    },
    {
      name: '译码',
      focus: jump ? 'cu' : 'rf',
      title: jump ? '从 J 型字段拼回跳转偏移' : '寄存器编号决定读哪个端口',
      flow: 'IM → CU' + (jump ? '' : '、RF') + '　' + read,
      wires: jump ? ['decode', 'offset'] : ['decode', 'fields'],
      text:
        fmt +
        ' 型指令 ' +
        op +
        '。' +
        (jump
          ? '偏移量为 24 字节，x1 是要写回的目的寄存器。'
          : load
            ? 'x6 保存首地址 0x1230，x5 是目的寄存器。先不要把 x5 中的旧值拿来算地址。'
            : store
              ? 'x6 存基址，x5 存要写入的数据。这两个寄存器都要读，指令里没有目的寄存器。'
              : branch
                ? 'x5 与 x0 做有符号比较。偏移 12 只参与目标地址计算。'
                : op === 'slt'
                  ? 'x0 读出常数零。用它与读数比较，便能判断温度是否低于零。'
                  : 'x5 是本次读数，x8 保存校正量 4。x7 等待写入结果。'),
    },
    {
      name: '执行',
      focus: 'alu',
      title: memory
        ? '先算地址，数据另走一条线'
        : branch
          ? '从比较结果决定是否改道'
          : jump
            ? '同一个 PC 分两路相加'
            : '把操作数送进 ALU',
      flow: expression + ' → ' + hex(result),
      wires: jump
        ? ['pcin', 'mode', 'offset', 'branch']
        : memory
          ? ['reg', 'mode', 'immediate']
          : branch
            ? ['reg', 'mode', 'test', 'offset']
            : ['reg', 'mode'],
      text: memory
        ? '基址 0x1230 加字节偏移 ' +
          imm +
          '，得到 ' +
          hex(result, 4) +
          '。' +
          (load
            ? '这是要访问的位置，里面的值要等读完才知道。'
            : 'x5 的值无需经过这次加法，下一步会直接送到数据口。')
        : branch
          ? '减法得到 SF = ' +
            flags.sf +
            '、OF = ' +
            flags.of +
            '，两者异或为 ' +
            (flags.sf ^ flags.of) +
            '。所以 ' +
            temp +
            ' < 0 ' +
            (taken ? '成立，选择目标 ' + target : '不成立，沿用 0x1004') +
            '。标志只在本条指令内部使用。'
          : jump
            ? 'ALU 算的是供返回使用的 0x1004。另一条通路算出 0x1000 + 24 = 0x1018，给下一次取指用。'
            : op === 'slt'
              ? temp + ' 和 0 按有符号数比较，答案是 ' + result + '。若把同一位串当无符号数，它绝不会小于 0。'
              : '把 ' +
                temp +
                ' 加上 4，得到 ' +
                (result | 0) +
                '。加法在 32 位中完成，十六进制显示结果的补码。',
    },
    {
      name: '访存',
      focus: memory ? 'dm' : branch ? 'npc' : 'wb',
      title: load ? '用计算出的地址取走一个字' : store ? '让地址与写数据同时到位' : '这一步不访问数据存储器',
      flow: load
        ? 'ALU → DM　M[0x1230] = ' + hex(mem)
        : store
          ? 'RF → DM　M[0x1234] ← ' + hex(b)
          : branch
            ? '条件 → NPC　' + decision
            : 'ALU → WB　' + hex(result),
      wires: load ? ['addr'] : store ? ['addr', 'store', 'wr'] : branch ? ['test', 'branch'] : ['bypass'],
      text: load
        ? '0x1230 开始的四个字节按小端拼成 ' +
          hex(mem) +
          '，按补码读是 ' +
          temp +
          '。换一个读数，地址保持不变，但这一步读到的内容会改变。'
        : store
          ? '写使能 MemWr = 1，在 0x1234 开始的四个字节写入 ' +
            (b | 0) +
            '。这是一次独立的存数示例，会覆盖原来的第二个字。'
          : branch
            ? '分支只要比较结果和两个候选地址。既不读写 DM，也不给寄存器堆写数据。'
            : 'MemWr = 0，也不需要读 DM。写回选择器可以直接接收 ALU 的结果。',
    },
    {
      name: '更新',
      focus: wr ? 'wb' : 'npc',
      title: wr ? '分别核对寄存器和下一条 PC' : '只更新需要改变的状态',
      flow: write + '　PC ← ' + hex(next, 4),
      wires: wr ? [load ? 'load' : 'bypass', 'write', 'update'] : ['update'],
      text:
        (wr
          ? (load ? '选择存储器读数' : jump ? '选择返回地址 PC + 4' : '选择 ALU 结果') +
            '，写入 x' +
            rd +
            '。'
          : store
            ? '存数已经改变了内存，RegWr = 0，寄存器堆保持不变。'
            : '分支没有目的寄存器，RegWr = 0。') +
        decision +
        '，下一条指令从 ' +
        hex(next, 4) +
        ' 取出。',
    },
  ]
  return { phases, values, word, rows, inst, result, wb, wr, next, pc, taken }
}
