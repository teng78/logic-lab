import { binary, check, hex, integer, num, range } from '../core/algorithms/base'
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
  type Inst,
  type Op,
} from '../core/algorithms/rv32'
import { field, lab, number, select, sw, tab, tick, type Param } from './types'

const program = 'addi x5,x0,1\nadd x6,x0,x0\nlw x7,3(x5)\nsub x7,x7,x5\nadd x6,x6,x5\nbltu x7,x6,12'
const asInt = (v: string) => integer(v, -0x80000000, 0xffffffff) >>> 0
const decodeInput = (p: Param) =>
  p.mode === 'hex' ? decode(integer(p.word, 0, 0xffffffff)) : parseLine(p.line)
function describe(i: Inst) {
  const word = encode(i)
  return {
    metrics: [
      ['机器字', hex(word)],
      ['格式', isa[i.op][0]],
      ['反汇编', assembly(decode(word))],
    ] as [string, string][],
    explain:
      '按 bit 31 到 bit 0 排列。B、J 型输入字节偏移，最低位固定为 0，不写入机器字。LUI 输入 20 位字段本身。支持 ' +
      ops.join('、') +
      '。',
    tables: [tab(['字段', '位号', '位串'], fields(i))],
  }
}
export const cpu = [
  lab(
    '7.1',
    '分配指令编码空间',
    '等长指令固定寄存器个数和操作数字段后，剩下多少操作码？',
    [
      select('n', '指令长 / 位', [16, 24, 32]),
      select('r', '寄存器个数', [4, 8, 16, 32, 64], 16),
      number('k', '寄存器字段数', 2, 0, 4),
      number('imm', '立即数字段宽', 4, 0, 24),
    ],
    (p) => {
      const r = Math.log2(+p.r),
        left = +p.n - r * +p.k - +p.imm
      check(left >= 0, `已超过指令长 ${-left} 位。减少字段数或缩短立即数。`)
      return {
        metrics: [
          ['寄存器号', r + ' 位'],
          ['操作码', left + ' 位'],
          ['最多操作', 2 ** left],
        ],
        explain: `按每种编码都使用同一种格式、无保留位计算。${p.n} − ${p.k} × ${r} − ${p.imm} = ${left}。变长或扩展操作码需要另计。`,
        tables: [
          tab(
            ['字段', '位数', '可编码数'],
            [
              ['操作码', left, 2 ** left],
              ...range(+p.k).map((i) => ['寄存器 ' + (i + 1), r, +p.r]),
              ['立即数', p.imm, 2 ** +p.imm],
            ],
          ),
        ],
      }
    },
  ),
  lab(
    '7.2',
    '有效地址与操作数',
    '基址寄存器、PC 和偏移同时给出，换一种寻址方式后究竟取了哪一个？',
    [
      select('mode', '寻址方式', [
        ['base', '基址加偏移'],
        ['indirect', '寄存器间接'],
        ['relative', 'PC 相对转移'],
        ['reg', '寄存器直接'],
        ['imm', '立即数'],
      ]),
      field('base', '寄存器内容', '0x1200'),
      field('pc', '当前 PC', '0x4000'),
      number('disp', '有符号偏移 / B', -8, -2048, 2047),
      field('data', '有效地址处的字', '0x1300'),
    ],
    (p) => {
      const base = asInt(p.base),
        pc = asInt(p.pc),
        off = +p.disp,
        word = asInt(p.data),
        relative = p.mode === 'relative'
      const addr = p.mode === 'base' ? base + off : p.mode === 'indirect' ? base : pc + off
      const mem = ['base', 'indirect'].includes(p.mode)
      return {
        metrics: [
          ['地址或转移目标', mem || relative ? hex(addr) : '无'],
          [relative ? '下一 PC' : '值', hex(mem ? word : relative ? addr : p.mode === 'reg' ? base : off)],
          ['额外数据访存', mem ? 1 : 0],
        ],
        explain: mem
          ? '按字节编址，假定允许未对齐访问。有效地址是送到地址端的数，读出的字才是操作数。'
          : relative
            ? '这里按 RISC-V 的约定，从当前 PC 加上已解码的字节偏移。只演示目标地址加法，不检查具体指令的对齐限制。'
            : '操作数直接来自指令或寄存器，不再通过它访问数据存储器。',
      }
    },
  ),
  lab(
    '7.3',
    'RV32I 编码与反汇编',
    '输入汇编或十六进制机器字。对照字段边界，检查分支负偏移是怎样拆散的。',
    [
      select('mode', '输入方式', [
        ['asm', '汇编指令'],
        ['hex', '机器字'],
      ]),
      { ...field('line', '汇编指令', 'sub x7,x7,x5'), when: (p) => p.mode === 'asm' },
      { ...field('word', '机器字', '0x405383B3'), when: (p) => p.mode === 'hex' },
    ],
    (p) => describe(decodeInput(p)),
    [
      ['负偏移分支', { mode: 'asm', line: 'bne x5,x6,-12' }],
      ['I 型负数', { mode: 'asm', line: 'addi x5,x0,-18' }],
      ['J 型返回循环', { mode: 'asm', line: 'jal x0,-16' }],
      ['反汇编', { mode: 'hex', word: '0x405383B3' }],
    ],
  ),
  lab(
    '8.1',
    '从指令组合算 CPU 时间',
    '算术与访存指令的 CPI 不同。提高频率或改变访存比例，哪个更有效？',
    [
      number('n', '动态指令 / 百万条', 120, 1, 10000),
      number('share', '访存占比 / %', 25, 0, 100),
      number('a', '算术 CPI', 1, 1, 100),
      number('b', '访存 CPI', 4, 1, 100),
      number('clock', '主频 / MHz', 2000, 1, 100000),
    ],
    (p) => {
      const m = +p.share / 100,
        cpi = (1 - m) * +p.a + m * +p.b,
        cycles = +p.n * cpi
      return {
        metrics: [
          ['平均 CPI', num(cpi)],
          ['总周期 / 百万', num(cycles)],
          ['CPU 时间', num((cycles * 1000) / +p.clock) + ' ms'],
        ],
        explain: '每类指令按执行次数加权。百万条乘 CPI 得百万周期，再除以 MHz 得秒。忽略 I/O 等待。',
        tables: [
          tab(
            ['类别', '比例', '百万条', '每条周期', '百万周期'],
            [1 - m, m].map((w, i) => [
              i ? '访存' : '算术',
              num(100 * w) + '%',
              num(+p.n * w),
              i ? p.b : p.a,
              num(+p.n * w * +(i ? p.b : p.a)),
            ]),
          ),
        ],
      }
    },
  ),
  lab(
    '8.2',
    '单周期数据通路',
    '选择指令，给出两条读总线与立即数。追踪 ALU、寄存器堆和下址选择。',
    [
      select(
        'op',
        '指令',
        ['add', 'sub', 'addi', 'slt', 'sltu', 'lw', 'sw', 'beq', 'bne', 'bltu', 'jal'],
        'lw',
      ),
      field('a', 'Bus A', '0x1000'),
      field('b', 'Bus B', '0x10'),
      number('imm', '字节偏移或立即数', 12, -2048, 2047),
      field('data', '存储器读数据', '0x2A'),
      field('pc', 'PC', '0x4000'),
    ],
    (p) => {
      const a = asInt(p.a),
        b = asInt(p.b),
        pc = asInt(p.pc),
        data = asInt(p.data),
        op = p.op as Op
      const inst = decode(encode({ op, rd: 7, rs1: 5, rs2: 6, imm: +p.imm }))
      const r = execute(inst, pc, a, b, data)
      const warn = (['lw', 'sw'].includes(op) && r.result % 4 !== 0) || r.next % 4 !== 0
      return {
        metrics: [
          ['ALUout', hex(r.result)],
          ['写 x7', r.wr ? hex(r.wb) : '—'],
          ['下一 PC', hex(r.next)],
        ],
        explain:
          assembly(inst) +
          '。按教材单周期模型，目标地址由独立加法器处理。' +
          (warn
            ? '出现未按 4 B 对齐的地址，这里只算组合逻辑，不模拟异常。'
            : '表中为一个周期的控制值，“—”表示无关。'),
        tables: [tab(['控制或部件', '值', '通路'], r.rows)],
      }
    },
    [
      ['相等分支', { op: 'beq', a: '12', b: '12', imm: '-8' }],
      ['跳转并链接', { op: 'jal', imm: '64' }],
      ['存储', { op: 'sw' }],
    ],
  ),
  lab(
    '8.3',
    '多周期控制器走哪条路',
    '从取指开始追踪控制器。若译码阶段没有并行计算访存地址，需要多用几拍？',
    [
      select('kind', '指令类别', ['Load', 'Store', 'I', 'R', 'Jump']),
      sw('early', '译码期预计算 MAR', 1),
      number('period', '时钟周期 / ps', 260, 1, 5000),
    ],
    (p) => {
      const path = [0, 1]
      const mem = p.kind === 'Load' || p.kind === 'Store'
      if (mem && !+p.early) path.push(10)
      path.push(...{ Load: [8, 9], Store: [6, 7], I: [3, 5], R: [4, 5], Jump: [2] }[p.kind]!)
      const desc = [
        '取指，更新顺序 PC',
        '译码、读寄存器' + (mem && +p.early ? '，计算访存地址' : ''),
        '转移目标写入 PC',
        '寄存器与立即数运算',
        '两寄存器运算',
        '结果写回寄存器',
        '准备待写数据',
        '写入存储器',
        '读存储器',
        'Load 写回寄存器',
        '单独计算访存地址',
      ]
      return {
        metrics: [
          ['用时', path.length + ' 拍'],
          ['执行时间', path.length * +p.period + ' ps'],
        ],
        explain:
          '按第 8.3 节的教学指令集与控制状态编号。未预计算时增加一个地址计算状态，用 EA 标出。末态完成后回到取指。',
        tables: [
          tab(
            ['周期', '状态', '本拍操作', '下一状态'],
            path.map((v, i) => [
              i + 1,
              v === 10 ? 'EA' : v,
              desc[v],
              path[i + 1] === 10 ? 'EA' : (path[i + 1] ?? 0),
            ]),
            tick,
          ),
        ],
      }
    },
  ),
  lab(
    '8.4',
    '五段流水线时空图',
    '改变指令条数或最慢段延迟，对比非流水实现与理想流水线。',
    [
      number('n', '独立指令条数', 5, 1, 16),
      field('d', 'IF、ID、EX、M、WB 延迟 / ps', '180 120 150 200 100'),
      number('r', '每周期寄存器开销 / ps', 20, 0, 500),
    ],
    (p) => {
      const ds = p.d
        .trim()
        .split(/[\s,，]+/)
        .map((x) => integer(x, 1, 10000))
      check(ds.length === 5, '请按 IF、ID、EX、M、WB 顺序输入五个延迟。')
      const n = +p.n,
        t = Math.max(...ds) + +p.r,
        total = (n + 4) * t,
        base = n * (ds.reduce((a, b) => a + b) + +p.r)
      return {
        metrics: [
          ['周期', t + ' ps'],
          ['流水总时长', total + ' ps'],
          ['非流水', base + ' ps'],
          ['加速比', num(base / total, 3)],
        ],
        explain:
          '无冒险时首条需 5 拍，其后每拍完成一条。比较对象为组合路径串联、每条一次寄存器开销的非流水实现。',
        tables: [
          tab(
            ['指令', ...range(n + 4).map((i) => String(i + 1))],
            range(n).map((i) => [
              '#' + (i + 1),
              ...range(n + 4).map((c) => ['IF', 'ID', 'EX', 'M', 'WB'][c - i] ?? ''),
            ]),
          ),
        ],
      }
    },
  ),
  lab(
    '8.5',
    '数据冒险与转发',
    '按动态顺序输入最多 10 条 RV32I 子集指令。比较开关转发后的停顿数，检查 Load-use。',
    [field('code', '指令序列', program, 'code'), sw('forward', '转发至 EX', 1)],
    (p) => {
      const { cycles, path, rows, stalls } = pipeline(p.code, !!+p.forward)
      return {
        metrics: [
          ['总周期', cycles],
          ['停顿', stalls + ' 拍'],
          ['含装排的 CPI', num(cycles / path.length, 3)],
        ],
        explain:
          '五段顺序流水，WB 先写后读。转发包括 EX 的比较输入和待存数据。IF 后的“等”表示取指被冻结，“停”表示 ID 保持。只计算数据冒险，分支按给定顺序，不计控制罚时。',
        tables: [
          tab(['指令', ...range(cycles).map((i) => String(i + 1))], rows),
          tab(
            ['指令', '相邻相关及处理', 'EX 拍号', '额外停顿'],
            path.map((r) => ['#' + (r.index + 1), r.reason.join('，') || '—', r.ex, r.stall]),
          ),
        ],
      }
    },
    [
      ['相邻相依', { code: 'lw x2,0(x1)\nadd x3,x2,x4\nsub x1,x3,x4' }],
      ['插入独立指令', { code: 'lw x2,0(x1)\naddi x6,x0,9\nadd x3,x2,x4' }],
    ],
  ),
  lab(
    '8.5-pred',
    '动态分支预测器',
    '输入同一分支的实际结果，1 表示跳转，0 表示顺序执行。观察预测器怎样改变方向。',
    [
      field('seq', '结果串', '001'),
      select('bits', '计数器位宽', [1, 2], 2),
      sw('taken', '初始强跳转', 1),
      number('pen', '每次误判罚时', 2, 0, 20),
    ],
    (p) => {
      const seq = binary(p.seq, 48),
        n = +p.bits,
        { rows, miss } = predict(seq, n, +p.taken ? 2 ** n - 1 : 0)
      return {
        metrics: [
          ['误判', miss + ' / ' + seq.length],
          ['命中率', num(100 * (1 - miss / seq.length), 1) + '%'],
          ['罚时', miss * +p.pen + ' 拍'],
        ],
        explain: '先按高位给出预测，再按实际结果更新饱和计数器。只追踪一个分支的状态，不含目标缓冲缺失。',
        tables: [tab(['次序', '预测前', '预测', '实际', '结果', '更新后'], rows, tick)],
      }
    },
    [
      ['2025 一位预测', { seq: '01', bits: '1' }],
      ['2026 两位预测', { seq: '01', bits: '2' }],
    ],
  ),
  lab(
    '8.6',
    '双发射的配对限制',
    '顺序发射，两个通用执行槽共享一个访存口。试着重新排列独立指令，减少空槽。',
    [
      field('code', '直线代码', 'lw x1,0(x2)\nlw x3,4(x2)\nadd x4,x1,x5\nadd x6,x3,x7\nsub x8,x6,x4', 'code'),
      sw('dual', '允许双发射', 1),
    ],
    (p) => {
      const { count, cycles, rows } = issue(p.code, !!+p.dual)
      return {
        metrics: [
          ['发射用时', cycles + ' 拍'],
          ['发射 IPC', num(count / cycles, 3)],
          ['未用槽', cycles * (+p.dual ? 2 : 1) - count],
        ],
        explain:
          '简化模型只统计发射拍数。ALU 结果下一拍可用，Load 要隔一拍。组内不能有先写后读或同写相关，按序双读后写，不推测访存别名。',
        tables: [tab(['拍', '槽 A', '槽 B', '配对判定'], rows, tick)],
      }
    },
  ),
]
