import {
  binary,
  bits,
  booth,
  check,
  divide,
  float32,
  hex,
  integer,
  repr,
  signed,
} from '../core/algorithms/base'
import {
  counter,
  detect,
  lut,
  registerPair,
  sample,
  shiftRegister,
  testMux,
} from '../core/algorithms/sequential'
import { aluDemo } from './fundamentals'
import { field, lab, number, select, sw, tab, tick } from './types'
export const digital = [
  lab(
    '4.1',
    '同一输入与不同现态',
    '用一个奇偶校验机跟踪已收到的 1 的个数。试试改变初态，哪些输出会跟着改变？',
    [field('in', '输入串', '10011010'), sw('init', '初态奇数')],
    (p) => {
      let q = +p.init
      const rows = binary(p.in).map((x, k) => {
        const last = q
        q ^= x
        return [k + 1, x, last, q, last, q]
      })
      return {
        metrics: [
          ['最终状态', q ? '奇' : '偶'],
          ['收到 1 的个数', rows.reduce((n, r) => n + r[1], 0)],
        ],
        explain:
          '次态为 Q ⊕ X。Moore 在沿前输出 Q，Mealy 在沿前输出 Q ⊕ X，后者已包含本拍输入。时钟沿后 Moore 更新到相同的结果。',
        tables: [tab(['拍', 'X', 'Q', 'Q*', '沿前 Moore', '沿前 Mealy'], rows, tick)],
        waves: ['输入 X', 'Moore', 'Mealy'].map((label, i) => ({
          label,
          values: rows.map((r) => r[[1, 4, 5][i]]),
        })),
      }
    },
  ),
  lab(
    '4.2',
    '锁存器与触发器波形',
    '按位修改 CLK 或数据，比较高电平透明和上升沿采样。第一格给出初始电平，不假定此前有边沿。',
    [
      field('clk', 'CLK', '001110011100', 'bits'),
      field('d', 'D 或 T', '011010101011', 'bits'),
      sw('init', '初值 Q'),
    ],
    (p) => {
      const { rows, waves } = sample(p.clk, p.d, +p.init)
      return {
        metrics: [
          ['上升沿', rows.filter((r) => r[3] === '↑').length],
          ['锁存末值', rows.at(-1)![4]],
          ['D 触发末值', rows.at(-1)![5]],
          ['T 触发末值', rows.at(-1)![6]],
        ],
        waves,
        explain:
          '理想离散模型忽略建立、保持与传播时间。每格的数据视为已在该沿之前稳定。D 锁存器在 CLK=1 时跟随，D 触发器只在上升沿复制，T 触发器在上升沿且 T=1 时翻转。',
        tables: [tab(['格', 'CLK', '数据', '边沿', '锁存', 'D 触发', 'T 触发'], rows, tick)],
      }
    },
  ),
  lab(
    '4.3',
    '可重叠序列检测器',
    '输入目标序列与采样串。比较检测后保留前缀与清空历史两种策略。',
    [
      field('pattern', '目标 · 1 至 8 位', '1011'),
      field('stream', '输入 · 最多 32 位', '101101100'),
      sw('overlap', '允许重叠', 1),
    ],
    (p) => {
      const { trans, rows, total, z, path } = detect(p.pattern, p.stream, !!+p.overlap)
      const stream = binary(p.stream, 32)
      return {
        metrics: [
          ['检测次数', total],
          ['Moore 状态', trans.length],
          ['最少编码位', Math.ceil(Math.log2(trans.length))],
        ],
        explain:
          'Sᵢ 记录与目标前 i 位匹配的最长后缀。完整匹配时 Z 为 1。表和波形都记录上升沿后的状态，关闭重叠后，下一位从空前缀开始比较。',
        waves: [
          { label: 'X', values: stream },
          { label: 'Z', values: z },
        ],
        tables: [
          tab(
            ['现态', 'X=0', 'X=1', 'Z', '编码'],
            trans.map(([a, b], i) => [
              'S' + i,
              'S' + a,
              'S' + b,
              +(i === trans.length - 1),
              bits(i, Math.ceil(Math.log2(trans.length))),
            ]),
          ),
          tab(['拍', 'X', '现态', '次态', '沿后 Z', '累计'], rows, {
            trace: true,
            transition: { trans, pattern: p.pattern, stream, path },
          }),
        ],
      }
    },
    [
      ['1101 重叠', { pattern: '1101', stream: '1101101', overlap: '1' }],
      ['连续 1', { pattern: '11', stream: '11111', overlap: '1' }],
    ],
  ),
  lab(
    '4.3-time',
    '寄存器间的时序约束',
    '改变最长与最短路径延迟。若保持时间不足，降低时钟频率能否补救？',
    [
      number('cq', '最大 clk→Q / ps', 160, 0, 5000),
      number('mincq', '最小 clk→Q / ps', 40, 0, 5000),
      number('max', '组合最长 / ps', 200, 0, 10000),
      number('min', '组合最短 / ps', 10, 0, 10000),
      number('setup', '建立 / ps', 40, 0, 5000),
      number('hold', '保持 / ps', 10, 0, 5000),
    ],
    (p) => {
      check(+p.mincq <= +p.cq && +p.min <= +p.max, '同一部件的最短延迟不能大于最长延迟。')
      const t = +p.cq + +p.max + +p.setup,
        margin = +p.mincq + +p.min - +p.hold
      check(t > 0, '建立路径的总延迟应大于 0。')
      return {
        metrics: [
          ['建立约束下限', t + ' ps'],
          ['保持余量', margin + ' ps'],
          ['最高频率', margin < 0 ? '保持违规' : Number((1000 / t).toFixed(4)) + ' GHz'],
        ],
        explain: `忽略时钟偏斜。建立约束要求 T ≥ ${p.cq} + ${p.max} + ${p.setup} ps。保持约束要求 ${p.mincq} + ${p.min} ≥ ${p.hold} ps。${margin < 0 ? '延长最短数据路径至少 ' + -margin + ' ps，单纯降频无效。' : '两种约束可同时满足。'}`,
      }
    },
    [['制造保持违规', { hold: '80' }]],
  ),
  lab(
    '4.4',
    '四位移位寄存器',
    '从左到右读入串行位。改变方向，查看先移出的究竟是最高位还是最低位。',
    [
      field('start', '初始 Q₃…Q₀', '1010', 'bits'),
      field('stream', '串行输入', '01101'),
      sw('right', '向右移', 1),
    ],
    (p) => {
      const { q, rows } = shiftRegister(parseInt(p.start, 2), p.stream, !!+p.right)
      return {
        metrics: [
          ['末态', bits(q, 4)],
          ['移出串', rows.map((r) => r[3]).join('')],
        ],
        explain: +p.right
          ? '串行位进入 Q₃，旧 Q₀ 移出。四拍后初始内容全部离开。'
          : '串行位进入 Q₀，旧 Q₃ 移出。四拍后初始内容全部离开。',
        tables: [tab(['拍', '串入', '旧 Q', '移出', '新 Q'], rows, tick)],
      }
    },
  ),
  lab(
    '5.1',
    '用一张 LUT 实现逻辑函数',
    '拨动地址位 ABC 或配置存储位，用同一个查找表实现不同函数。',
    [field('map', 'INIT[7:0]', '10010110', 'bits'), field('addr', '地址 ABC', '101', 'bits')],
    (p) => {
      const k = parseInt(p.addr, 2),
        { value, rows } = lut(p.map, k)
      return {
        metrics: [
          ['INIT', hex(parseInt(p.map, 2), 2)],
          ['选中位', k],
          ['输出 Y', value],
        ],
        explain: '三输入 LUT 有 8 个存储位。ABC 是地址，000 选择最右端 bit 0。改一位配置只改变一行真值。',
        tables: [tab(['ABC', '位号', '存储值', '选择'], rows, { active: k })],
      }
    },
    [
      ['三输入与', { map: '10000000' }],
      ['多数表决', { map: '11101000' }],
      ['奇校验', { map: '10010110' }],
    ],
  ),
  lab(
    '5.2',
    '用测试平台定位故障',
    '测试平台以 Y = S ? B : A 为参照。对被测电路遍历全部输入，找出首个不同的向量。',
    [
      select('mode', '被测实现', [
        ['swap', 'A、B 对调'],
        ['zero', '输出卡在 0'],
        ['ok', '门级实现'],
      ]),
    ],
    (p) => {
      const { rows, fail } = testMux(p.mode)
      const first = rows.find((r) => r[5] === '不符')
      return {
        metrics: [
          ['通过', 8 - fail + ' / 8'],
          ['首个反例', first ? 'SAB = ' + first.slice(0, 3).join('') : '无'],
        ],
        explain: `被测输出为 ${p.mode === 'swap' ? 'S ? A : B' : p.mode === 'zero' ? '常数 0' : '(S & B) | (~S & A)'}。这里只比较二值组合功能，仿真通过仍不能保证满足布线后的时序。`,
        tables: [
          tab(['S', 'A', 'B', '参考', '实测', '结果'], rows, {
            active: first ? rows.indexOf(first) : undefined,
          }),
        ],
      }
    },
  ),
  lab(
    '5.3',
    '定宽左移与截断',
    '令 a 为 4 位 unsigned，比较先存回 4 位再扩展与先扩展至 8 位再移位。',
    [field('a', 'a[3:0]', '1011', 'bits'), number('n', '左移位数', 2, 0, 8)],
    (p) => {
      const x = parseInt(p.a, 2),
        full = x << +p.n
      return {
        metrics: [
          ['先截成 4 位', bits(full & 15, 8)],
          ['8 位移位', bits(full, 8)],
          ['数学值', full],
        ],
        explain:
          '中间量宽度由表达式及赋值上下文共同决定。这里显式指定中间寄存器和拼接宽度，移出的高位不会自动回到结果中。',
        tables: [
          tab(
            ['Verilog 片段', '位宽', '位串', '无符号值'],
            [
              ['t[3:0] = a << n', 4, bits(full, 4), full & 15],
              ["y[7:0] = {4'b0,t}", 8, bits(full & 15, 8), full & 15],
              ["y[7:0] = {4'b0,a} << n", 8, bits(full, 8), full & 255],
            ],
          ),
        ],
      }
    },
  ),
  lab(
    '5.4',
    '阻塞与非阻塞赋值',
    '同一上升沿过程先把 b 赋给 a，再把 a 赋给 b。两句能交换寄存器内容吗？',
    [
      number('a', '初值 a', 3),
      number('b', '初值 b', 7),
      sw('blocking', '阻塞赋值 ='),
      number('ticks', '时钟拍数', 4, 1, 16),
    ],
    (p) => {
      const { a, b, rows } = registerPair(+p.a, +p.b, !!+p.blocking, +p.ticks)
      return {
        metrics: [
          ['末值 a', a],
          ['末值 b', b],
          ['赋值符', +p.blocking ? '=' : '<='],
        ],
        explain: +p.blocking
          ? 'a = b 立即更新，b = a 读到新的 a，两个寄存器最后都取旧 b。'
          : 'a <= b 与 b <= a 先取各自右侧的旧值，随后一起更新。因此每拍交换一次。',
        tables: [tab(['拍', '旧 a', '旧 b', '新 a', '新 b'], rows, tick)],
      }
    },
  ),
  lab(
    '5.5',
    '带同步复位的模 N 计数器',
    '每一列对应一个上升沿。复位与使能同时为 1 时，哪一个优先？',
    [
      number('mod', '模数 N', 5, 2, 16),
      field('en', '使能', '111011110111', 'bits'),
      field('rst', '复位', '100000010000', 'bits'),
    ],
    (p) => {
      const { rows, q } = counter(+p.mod, p.en, p.rst)
      const width = Math.ceil(Math.log2(+p.mod))
      return {
        metrics: [
          ['最少位数', width],
          ['终值', q],
          ['编码', bits(q, width)],
        ],
        explain: '优先检查同步复位，其次检查使能。仅当计数有效且旧值为 N−1 时自然回零，其余有效拍加一。',
        tables: [tab(['拍', 'en', 'rst', '旧 Q', '新 Q', '动作'], rows, tick)],
      }
    },
  ),
  lab(
    '6.1',
    '加减器与四个标志',
    '输入两个 8 位机器数。从最低位逐行跟踪进位，区分有符号溢出和无符号进位。',
    [field('a', 'A', '127', 'byte'), field('b', 'B', '1', 'byte'), sw('sub', '做减法')],
    (p) => aluDemo(integer(p.a, 0, 255), integer(p.b, 0, 255), !!+p.sub, 8),
    [
      ['只进位', { a: '255', b: '1', sub: '0' }],
      ['发生借位', { a: '2', b: '3', sub: '1' }],
      ['负数减正数溢出', { a: '128', b: '1', sub: '1' }],
    ],
  ),
  lab(
    '6.2',
    'Booth 补码乘法',
    '检查每拍 Q₀Q₋₁ 的变化。附加位初值为 0，A 比操作数多一位，整体算术右移。',
    [
      select('n', '位宽', [4, 6, 8, 12], 4),
      number('x', '被乘数 M', -5, -2048, 2047),
      number('y', '乘数 Q', 3, -2048, 2047),
    ],
    (p) => {
      const n = +p.n,
        m = 2 ** (n - 1),
        x = integer(p.x, -m, m - 1),
        y = integer(p.y, -m, m - 1)
      const { rows, product } = booth(x, y, n)
      return {
        metrics: [
          ['积', product],
          ['双倍位宽', bits(product, 2 * n)],
          ['低半部补码', signed(product, n)],
        ],
        explain:
          '01 加 M，10 减 M，00 与 11 保持。每次运算后对 A、Q 和附加位整体算术右移。末拍去掉 A 的保护位与 Q₋₁。',
        tables: [tab(['轮', 'Q₀Q₋₁', '对 A', '移位前 A Q 附加位', '移位后 A Q 附加位'], rows, tick)],
      }
    },
  ),
  lab(
    '6.2-div',
    '恢复余数除法',
    '按从高位到低位的顺序移入被除数，每一步试减后要不要恢复？',
    [number('n', '被除数', 171), number('d', '非零除数', 13, 1)],
    (p) => {
      const { rows, r, q } = divide(+p.n, +p.d, 8)
      return {
        metrics: [
          ['商', q],
          ['余数', r],
        ],
        explain: `每拍保留 0 ≤ 余数 < 除数。终值检查为 ${p.n} = ${p.d} × ${q} + ${r}。`,
        tables: [tab(['轮', '移入', '临时余数', '试减', '动作', '新余数', '商寄存器'], rows, tick)],
      }
    },
  ),
  lab(
    '6.3',
    '单精度舍入',
    '先将两个十进制输入各自舍入为单精度，再观察加法或乘法的最后一次舍入。',
    [field('a', 'A', '16777216'), select('op', '运算', ['+', '×']), field('b', 'B', '1')],
    (p) => {
      check(
        [p.a, p.b].every(
          (s) => /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s.trim()) && Number.isFinite(+s),
        ),
        '请输入有限十进制数，可使用科学记数法。',
      )
      const a = float32(+p.a),
        b = float32(+p.b)
      check(
        [a, b].every((x) => Number.isFinite(x.value)),
        '操作数已超出单精度范围。',
      )
      const exact = p.op === '+' ? a.value + b.value : a.value * b.value
      const out = float32(exact)
      return {
        metrics: [
          ['双精度中间值', repr(exact)],
          ['单精度结果', repr(out.value)],
          ['末次舍入差', repr(out.value - exact)],
        ],
        explain:
          '按最近偶数舍入。先用浏览器双精度计算中间值，极大阶差时该中间值也可能丢失低位。表中阶码列为原始字段的十进制值。',
        tables: [
          tab(
            ['对象', '值', '十六进制', '阶码', '小数位'],
            [a, b, out].map((f, i) => [['A', 'B', '结果'][i], repr(f.value), hex(f.raw), f.e, bits(f.f, 23)]),
          ),
        ],
      }
    },
    [
      ['半个 ULP', { a: '1', b: '5.960464477539063e-8', op: '+' }],
      ['十进制小数', { a: '0.1', b: '0.2', op: '+' }],
      ['下溢', { a: '1e-30', b: '1e-20', op: '×' }],
    ],
  ),
]
