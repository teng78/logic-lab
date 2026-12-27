import { bits, hex, range, signed } from '../core/algorithms/base'
import { feedback, multiplexer8, vending } from '../core/algorithms/circuits'
import { traceProgram } from '../core/algorithms/machine'
import { field, lab, number, select, sw, tab, tick } from './types'

const loop26 =
  'addi x5,x0,1\nadd x6,x0,x0\nlw x7,3(x5)\nsub x7,x7,x5\nadd x6,x6,x5\nbltu x7,x6,12\naddi x5,x5,1\njal x0,-16'
const loop25 =
  'add x5,x0,x0\nlw x6,2(x5)\nbne x5,x6,28\naddi x5,x5,1\nlw x6,0(x5)\nslti x7,x6,1\nsub x6,x6,x7\nsw x6,0(x5)\njal x0,-24'
const earlyExit = 'addi x5,x0,-18\nbne x5,x0,16\naddi x5,x5,1\nslti x6,x5,0\njal x0,-12\naddi x5,x5,30'

export const examLabs = [
  lab(
    '3.2-select',
    '用八选一实现逻辑函数',
    '输入四变量函数的最小项编号，选 ABC 再拨动 D，观察同一支路的两个输出值。',
    [
      field('set', '最小项编号', '0 1 2 3 5 8 13'),
      select(
        'abc',
        '选择码 ABC',
        range(8).map((s) => [String(s), bits(s, 3)] as [string, string]),
        4,
      ),
      sw('d', '剩余变量 D'),
    ],
    (p) => {
      const { rows, term, output } = multiplexer8(p.set, +p.abc, +p.d)
      return {
        metrics: [
          ['当前行', 'm' + term],
          ['数据线接法', rows[+p.abc][4]],
          ['输出 Y', output],
        ],
        explain:
          'A 为最高位，D 为最低位。使能保持有效，每个数据端负责两个相邻的最小项。两行按 00、01、10、11 分别接 0、D、D′、1。',
        tables: [tab(['ABC', '数据端', 'D=0', 'D=1', '接法', '当前值'], rows, { active: +p.abc })],
      }
    },
    [
      ['2021 斐波那契数', { set: '0 1 2 3 5 8 13' }],
      ['专题 04', { set: '1 3 4 11 12 13 14 15', abc: '2' }],
    ],
  ),
  lab(
    '4.3-vend',
    '投币机的余额与出货',
    '每拍投入 0、1 或 2 个单位。切换找零方式，比较连续出货后的余额和下一状态。',
    [
      field('coins', '逐拍投入', '11220'),
      number('price', '单价 / 单位', 3, 2, 16),
      sw('refund', '多余金额找零'),
    ],
    (p) => {
      const { path, table, width, goods, change, balance } = vending(p.coins, +p.price, !!+p.refund)
      return {
        metrics: [
          ['出货', goods + ' 件'],
          ['末余额', balance],
          ['已找零', change],
          ['状态位', width],
        ],
        explain:
          '每次沿到来前计算出货和找零，沿后记入次态。每一单位可以代表一元或五角。第二张表按次态编码 / 出货 / 找零的顺序列出所有有效转移。',
        waves: [
          { label: '投 1', values: path.map((r) => +(r.x === 1)) },
          { label: '投 2', values: path.map((r) => +(r.x === 2)) },
          { label: '出货 Y', values: path.map((r) => r.dispense) },
          { label: '找零 Z', values: path.map((r) => r.back) },
        ],
        tables: [
          tab(
            ['拍', '原余额', '投入', '出货', '找零', '新余额', '沿后状态'],
            path.map((r) => [r.step, r.before, r.x, r.dispense, r.back, r.next, bits(r.next, width)]),
            tick,
          ),
          tab(['现态', '余额', '不投', '投 1', '投 2'], table, { caption: '转移表' }),
        ],
      }
    },
    [
      ['2025 保留余额', { coins: '11220', price: '3', refund: '0' }],
      ['专题 18 五角找零', { coins: '2212', price: '6', refund: '1' }],
    ],
  ),
  lab(
    '4.4-feedback',
    '反馈移位与自启动',
    '用 ABCD 表示从移出端到移入端的四位状态。每拍先输出 A，再变为 BCDF。输入反馈式 F，检查所有初态会流向哪些环。',
    [field('start', '初始 ABCD', '1111', 'bits'), field('expr', '反馈式 F', 'A⊕C')],
    (p) => {
      const { wait, cycle, trans, path, rings, outputs } = feedback(p.expr, p.start)
      const states = path.concat(cycle).slice(0, 24)
      return {
        metrics: [
          ['进入循环前', wait + ' 拍'],
          ['本环周期', cycle.length],
          ['本环输出', outputs],
          ['全局环数', rings.length],
        ],
        explain:
          (rings.length === 1
            ? '全部初态都进入同一环，最多 ' + rings[0].longest + ' 拍。'
            : '不同初值可能进入不同环。') +
          '输入支持 A 至 D、!、′、相邻相乘、⊕ 和 +。波形在第一圈之后再附一圈方便观察，最多 24 格。下表的每条轨迹在首次重复时结束。',
        waves: ['A / 输出', 'B', 'C', 'D', '反馈 F'].map((label, k) => ({
          label,
          values: states.map((q) => (k === 4 ? trans[q] & 1 : (q >> (3 - k)) & 1)),
        })),
        tables: [
          tab(
            ['拍', '现态', '输出', '反馈', '次态', '位置'],
            path.map((q, i) => [
              i,
              bits(q, 4),
              q >> 3,
              trans[q] & 1,
              bits(trans[q], 4),
              i < wait ? '过渡' : '环内',
            ]),
            tick,
          ),
          tab(
            ['环序列 / 十进制', '周期', '所含初态数', '最迟入环'],
            rings.map((r) => [r.cycle.join(' → '), r.cycle.length, r.states.length, r.longest + ' 拍']),
            { caption: '穷举 16 个初态' },
          ),
        ],
      }
    },
    [
      ['异或反馈', { expr: 'A⊕C', start: '1111' }],
      ['自启动扭环', { expr: 'A′+CB′', start: '0000' }],
      ['八拍序列', { expr: 'B′D+B′C′+BCD′', start: '0001' }],
      ['十拍序列', { expr: 'C′D+B′D′+A′D+ACD′', start: '1110' }],
    ],
  ),
  lab(
    '7.3-run',
    '执行一段 RV32I 程序',
    '跟踪分支和寄存器写回。输入最多 10 行本节支持的指令，用十进制字节偏移指定跳转距离。',
    [
      field('code', '汇编程序', loop26, 'code'),
      field('words', '数据区初始字（按地址递增）', '0 5'),
      sw('indexed', '按槽位访存（回忆稿模型）'),
    ],
    (p) => {
      const r = traceProgram(p.code, p.words, !!+p.indexed)
      return {
        metrics: [
          ['动态指令', r.rows.length],
          ['分支方向', r.branches.join('') || '无'],
          ['下一 PC', hex(r.pc)],
          ['状态', r.halted ? '到达末尾' : '已到 96 条上限'],
        ],
        explain:
          'PC 与寄存器初值均为 0，取指和数据区分离。1 表示条件分支跳转，0 表示顺序。' +
          (+p.indexed
            ? '按 2025 回忆题的抽象模型，每个数据地址保存一整个字。指令地址仍按字节。'
            : '数据按字节编址，每个初始值占 4 B，只支持对齐的字访问。') +
          '超过 96 条直接停止，显示已执行部分。',
        tables: [
          tab(['步', '行', 'PC', '指令', '本步动作', '下一 PC'], r.rows, tick),
          tab(
            ['寄存器', '位串 / 十六进制', '有符号值'],
            [0, ...r.written].map((k) => ['x' + k, hex(r.regs[k]), signed(r.regs[k], 32)]),
            { caption: 'x0 与已写入的寄存器' },
          ),
          tab(
            ['数据地址', '十六进制', '有符号值'],
            r.ram.map((x, k) => [k * (+p.indexed ? 1 : 4), hex(x), signed(x, 32)]),
            { caption: '执行后的数据区' },
          ),
        ],
      }
    },
    [
      ['2026 无符号比较', { code: loop26 }],
      ['2025 槽位模型', { code: loop25, words: '-2 -1 0 1 2', indexed: '1' }],
      ['未标年份 · bne', { code: earlyExit }],
      ['改用 beq', { code: earlyExit.replace('bne', 'beq') }],
    ],
  ),
]
