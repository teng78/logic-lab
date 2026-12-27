import {
  adder,
  alu,
  bits,
  bytes,
  codepoint,
  flip,
  float32,
  hex,
  integer,
  num,
  range,
  repr,
  signed,
  tinyCPU,
} from '../core/algorithms/base'
import {
  compare,
  gate,
  gates,
  hazard,
  minimize,
  mux,
  signals,
  triState,
  type Gate,
} from '../core/algorithms/logic'
import { unbridged } from '../core/algorithms/circuits'
import { field, lab, number, select, sw, tab, tick } from './types'
export const fundamentals = [
  lab(
    '1.1',
    '跟踪取指与执行',
    '机器按顺序执行四条指令，修改两个数据单元，观察累加器和存储器谁先改变。',
    [number('a', 'M[4]', 39), number('b', 'M[5]', 12), sw('sub', '改做减法')],
    (p) => {
      const { rows, ram } = tinyCPU(+p.a, +p.b, !!+p.sub)
      return {
        metrics: [
          ['M[6]', ram[6]],
          ['存储位串', bits(ram[6], 8)],
          ['下一条指令', '停机'],
        ],
        explain:
          '教学机按字寻址，指令放在 0–3 号单元，数据宽 8 位。ALU 只保留低 8 位，写入内存发生在 STORE，PC 列按取指前记录。',
        tables: [tab(['PC', '指令', 'ACC 前', 'ACC 后', 'M[6]', '下一 PC'], rows, tick)],
      }
    },
    [['试一次回绕', { a: '255', b: '1', sub: '0' }]],
  ),
  lab(
    '1.2',
    '位权与进制换算',
    '翻转任意一位，观察八进制和十六进制怎样分组。',
    [field('word', '8 位无符号数', '173', 'byte')],
    (p) => {
      const n = integer(p.word, 0, 255)
      const rows = range(8).map((i) => [
        7 - i,
        bits(n, 8)[i],
        2 ** (7 - i),
        +bits(n, 8)[i] * 2 ** (7 - i),
        flip(n, 7 - i),
      ])
      return {
        metrics: [
          ['二进制', bits(n, 8)],
          ['八进制', n.toString(8)],
          ['十进制', n],
          ['十六进制', hex(n, 2)],
        ],
        explain: `从最低位开始，八进制每 3 位一组，十六进制每 4 位一组。${
          rows
            .map((r) => r[3])
            .filter(Boolean)
            .join(' + ') || 0
        } = ${n}。`,
        tables: [tab(['位号', '当前位', '位权', '贡献', '翻转后'], rows)],
      }
    },
  ),
  lab(
    '1.3',
    '同一位串的四种解释',
    '先把 8 位字改成 10000000，再对比原码、反码、补码中的零与最小值。',
    [field('word', '机器数', '128', 'byte')],
    (p) => {
      const n = integer(p.word, 0, 255),
        negative = n >= 128
      const sm = negative ? -(n & 127) : n,
        oc = negative ? n - 255 : n
      return {
        metrics: [
          ['无符号', n],
          ['原码', repr(sm)],
          ['反码', repr(oc)],
          ['补码', signed(n, 8)],
        ],
        explain: `最高位在补码中的位权是 −128。当前补码真值为 ${negative ? '−128' : '0'} + ${n & 127} = ${signed(n, 8)}。原码和反码各有两种零。`,
        tables: [
          tab(
            ['解释', '编码范围', '零的位串'],
            [
              ['原码', '−127…127', '00000000 / 10000000'],
              ['反码', '−127…127', '00000000 / 11111111'],
              ['补码', '−128…127', '00000000'],
            ],
          ),
        ],
      }
    },
    [
      ['全 1', { word: '255' }],
      ['最小负数的补码', { word: '128' }],
    ],
  ),
  lab(
    '1.3-ieee',
    '拆解 IEEE 754 单精度',
    '输入 32 位机器字或直接点按位串。试着只翻转符号位，再把正无穷的小数最低位改为 1。',
    [field('raw', '机器字', '0xC0A00000', 'float')],
    (p) => {
      const f = float32(integer(p.raw, 0, 0xffffffff), true)
      return {
        metrics: [
          ['真值', repr(f.value)],
          ['类别', f.kind],
          ['阶码字段', f.e],
        ],
        explain:
          f.e === 255
            ? '阶码全 1。小数部分为 0 表示无穷，非零表示 NaN。'
            : `${f.sign ? '−' : '+'}${f.mantissa} × 2^${f.power}。${f.e ? '隐藏位为 1。' : '阶码全 0，不补隐藏的 1。'}`,
        tables: [
          tab(
            ['字段', '位串', '无符号值'],
            [
              ['符号', f.sign, f.sign],
              ['阶码', bits(f.e, 8), f.e],
              ['小数', bits(f.f, 23), f.f],
            ],
          ),
        ],
      }
    },
    [
      ['正无穷', { raw: '0x7F800000' }],
      ['最小正非规格化数', { raw: '0x00000001' }],
      ['NaN', { raw: '0x7FC00000' }],
    ],
  ),
  lab(
    '1.4',
    '字符如何存入字节',
    '输入一个字符。一个 Unicode 码点是否总能放进一个 16 位码元？',
    [field('char', '单个字符', '南')],
    (p) => {
      const { cp, utf8, utf16 } = codepoint(p.char)
      return {
        metrics: [
          ['Unicode', 'U+' + cp.toString(16).toUpperCase().padStart(4, '0')],
          ['UTF-8', utf8.length + ' B'],
          ['UTF-16', utf16.length + ' 个码元'],
        ],
        explain:
          '码点编号和存储字节是两个层次。表中的 UTF-16 按码元列出，未加 BOM。ASCII 范围的字符在 UTF-8 中只占一个字节。',
        tables: [
          tab(
            ['编码', '十六进制', '二进制'],
            [
              ['UTF-8', utf8.map((x) => hex(x, 2)).join(' '), utf8.map((x) => bits(x, 8)).join(' ')],
              ['UTF-16', utf16.map((x) => hex(x, 4)).join(' '), utf16.map((x) => bits(x, 16)).join(' ')],
            ],
          ),
        ],
      }
    },
    [
      ['ASCII', { char: 'A' }],
      ['补充平面', { char: '𝄞' }],
    ],
  ),
  lab(
    '1.5',
    '按地址拆解一个字',
    '从最低地址读两个字节，按当前字节序解释为无符号半字，会得到什么？',
    [field('word', '32 位字', '0x12345678'), sw('little', '小端序', 1)],
    (p) => {
      const word = integer(p.word, 0, 0xffffffff),
        small = !!+p.little,
        data = bytes(word, small)
      return {
        metrics: [
          ['最低地址', hex(data[0], 2)],
          ['首半字', hex(small ? word & 65535 : word >>> 16, 4)],
          ['字节序', small ? '小端' : '大端'],
        ],
        explain: `地址逐字节递增。低地址放${small ? '低' : '高'}有效字节，字节内部位序不变。`,
        tables: [
          tab(
            ['地址', '字节', '二进制', '源位号'],
            data.map((v, i) => {
              const lo = (small ? i : 3 - i) * 8
              return [hex(0x1000 + i, 4), hex(v, 2), bits(v, 8), lo + 7 + '…' + lo]
            }),
          ),
        ],
      }
    },
  ),
  lab(
    '2.1',
    '拨动逻辑门',
    '选择逻辑门，拨动 A、B，观察输出与真值表所在行。',
    [select('name', '门类型', Object.keys(gates), 'XOR'), sw('a', 'A', 1), sw('b', 'B')],
    (p) => {
      const name = p.name as Gate,
        { value, rows } = gate(name, +p.a, +p.b)
      return {
        gate: name,
        metrics: [
          ['Y', value],
          ['为 1 的输入', rows.filter((r) => r[2]).length + ' / 4'],
        ],
        explain: `此时 A = ${p.a}，B = ${p.b}，${name} 输出${value ? '高' : '低'}电平。表中列出全部输入，可比较互补的两种门。`,
        tables: [tab(['A', 'B', 'Y'], rows, { active: +p.a * 2 + +p.b })],
      }
    },
  ),
  lab(
    '2.2',
    '布尔等式检验',
    '输入两个表达式，穷举 A–D 的 16 种赋值。支持 ! 或后置撇号、相邻相乘、^ 异或、+ 或，优先级依次降低。',
    [field('f', 'F', 'A + AB'), field('g', 'G', 'A')],
    (p) => {
      const { rows, bad } = compare(p.f, p.g)
      return {
        metrics: [
          ['判定', bad.length ? '不等价' : '等价'],
          ['反例数', bad.length],
        ],
        explain: bad.length
          ? '第一个反例为 ABCD = ' + bits(bad[0], 4) + '，请对照两列输出。'
          : '两列逐行相同。若未写全四个变量，多出来的行只会重复验证。',
        tables: [tab(['A', 'B', 'C', 'D', 'F', 'G', '比较'], rows, { active: bad[0] })],
      }
    },
    [
      ['德摩根律', { f: '!(A+B)', g: '!A!B' }],
      ['删项反例', { f: 'AB + !AC', g: 'AB' }],
      ['一致律', { f: 'AB + !AC + BC', g: 'AB + !AC' }],
    ],
  ),
  lab(
    '2.3',
    '真值表与标准式',
    '从 m₀ 到 m₇ 点按输出位，在标准与或式和标准或与式之间切换观察。',
    [field('seq', 'F(000) 到 F(111)', '01101001', 'bits')],
    (p) => {
      const ones = range(8).filter((i) => p.seq[i] === '1'),
        zero = range(8).filter((i) => p.seq[i] === '0')
      const term = (i: number, one: boolean) =>
        signals(i, 3)
          .map((b, j) => 'ABC'[j] + (b === +one ? '' : '′'))
          .join(one ? '' : ' + ')
      return {
        metrics: [
          ['最小项', ones.length ? 'Σm(' + ones.join(',') + ')' : '0'],
          ['最大项', zero.length ? 'ΠM(' + zero.join(',') + ')' : '1'],
        ],
        explain:
          'A 为最高位。F = 1 的每行贡献一个最小项，F = 0 的每行贡献一个最大项。全 0 或全 1 可直接写常数。',
        tables: [
          tab(
            ['编号', 'A', 'B', 'C', 'F', '对应项'],
            range(8).map((i) => [
              i,
              ...signals(i, 3),
              p.seq[i],
              p.seq[i] === '1' ? term(i, true) : '(' + term(i, false) + ')',
            ]),
          ),
        ],
      }
    },
  ),
  lab(
    '2.4',
    '四变量卡诺图',
    '点按格子循环切换 0、1、X。先尝试连通四角，再选一个圈组查看它消去了哪些变量。',
    [field('cells', 'AB 行，CD 列', '1010000010100000', 'map')],
    (p) => {
      const { cover, expr, literals, ones, primes } = minimize(p.cells)
      const gaps = unbridged(ones, cover)
      return {
        metrics: [
          ['最简与或式', expr],
          ['乘积项', cover.length],
          ['文字数', literals],
          ['潜在冒险边', gaps.length],
        ],
        cover,
        explain: `必选最小项 ${ones.length ? ones.join('、') : '为空'}。共 ${primes.length} 个质蕴涵项，在四变量上精确比较覆盖，先最少项再最少文字。X 可用可不用，多个等价最优解只展示一个。冒险只检查单变量变化下没有共同覆盖的相邻 1 格。`,
        tables: cover.length
          ? [
              tab(
                ['组', '对应项', 'ABCD', '覆盖格号'],
                cover.map((c, i) => [i + 1, c.term, c.pattern, c.list.join(', ')]),
              ),
              ...(gaps.length
                ? [
                    tab(
                      ['相邻项', '变化位', '可补项'],
                      gaps.map((g) => [g.a + ' ↔ ' + g.b, g.change, g.consensus]),
                      { caption: '静态 1 冒险检查' },
                    ),
                  ]
                : []),
            ]
          : [],
      }
    },
    [
      ['四角相邻', { cells: '1010000010100000' }],
      ['利用无关项', { cells: '1011110011XXXXXX' }],
      ['全清零', { cells: '0'.repeat(16) }],
      ['奇校验', { cells: '0110100110010110' }],
      ['2022 合数', { cells: '0000101011101011' }],
      ['8421 合法码', { cells: '1111111111000000' }],
      ['专题 01', { cells: '0011110110100101' }],
      ['专题 02', { cells: '0101010111001100' }],
      ['专题 03', { cells: '110110010X01X1X1' }],
    ],
  ),
  lab(
    '3.1',
    '三态门共用总线',
    '把两路输出接在一根总线上，什么情况下既不是 0 也不是 1？',
    [sw('a', '数据 A', 1), sw('ea', '使能 A', 1), sw('b', '数据 B'), sw('eb', '使能 B')],
    (p) => {
      const val = triState(+p.a, +p.b, +p.ea, +p.eb)
      return {
        metrics: [
          ['总线', val],
          ['驱动器数', +p.ea + +p.eb],
        ],
        explain:
          val === 'X'
            ? '两路同时强驱动不同电平，发生争用。禁止这种接法。'
            : val === 'Z'
              ? '无人驱动，总线处于高阻；不能把浮空当作逻辑 0。'
              : +p.ea && +p.eb
                ? '当前同值，仍须用互斥使能，避免下一拍出现争用。'
                : '只有一路被使能，总线跟随该路。',
        tables: [
          tab(
            ['使能 A', '使能 B', 'A 端', 'B 端', '总线'],
            range(4).map((i) => [
              i >> 1,
              i & 1,
              i >> 1 ? p.a : 'Z',
              i & 1 ? p.b : 'Z',
              triState(+p.a, +p.b, i >> 1, i & 1),
            ]),
            { active: +p.ea * 2 + +p.eb },
          ),
        ],
      }
    },
  ),
  lab(
    '3.2',
    '从半加器到全加器',
    '改变低位进位，比较两个半加器各自的进位与最终结果。',
    [sw('a', 'A', 1), sw('b', 'B', 1), sw('cin', '低位进位')],
    (p) => {
      const a = +p.a,
        b = +p.b,
        c = +p.cin,
        r = adder(a, b, c)
      return {
        adder: true,
        metrics: [
          ['和 S', r.sum],
          ['进位 Cout', r.cout],
          ['二进制结果', '' + r.cout + r.sum],
        ],
        explain: `第一级产生 P = A ⊕ B = ${r.p}，G = AB = ${r.g}。第二级将 P 与 Cin 相加，Cout = G + P·Cin = ${r.cout}。`,
        tables: [
          tab(
            ['A', 'B', 'Cin', 'P', 'G', 'S', 'Cout'],
            range(8).map((i) => {
              const [x, y, z] = signals(i, 3),
                v = adder(x, y, z)
              return [x, y, z, v.p, v.g, v.sum, v.cout]
            }),
            { active: a * 4 + b * 2 + c },
          ),
        ],
      }
    },
  ),
  lab(
    '3.2-mux',
    '四选一数据通路',
    '选择端按 S₁S₀ 编号。改变未被选中的输入，输出会发生变化吗？',
    [
      field('data', 'D3 D2 D1 D0', '1011', 'bits'),
      select(
        's',
        'S₁S₀',
        range(4).map((i) => [String(i), bits(i, 2)] as [string, string]),
        2,
      ),
    ],
    (p) => {
      const { selected, rows } = mux(p.data, +p.s)
      return {
        metrics: [
          ['选中', 'D' + p.s],
          ['输出 Y', selected],
        ],
        explain: '每条支路用选通信号与数据做与运算。四个结果相或，仅有一个选通信号为 1。',
        tables: [tab(['选择码', '输入', '值', '选通', '与门输出'], rows, { active: +p.s })],
      }
    },
  ),
  lab(
    '3.3',
    '静态 1 冒险',
    '让 A 从 1 降到 0，固定 B=C=1。观察 AB 与 A′C 到达或门的时差，再接入一致项 BC。',
    [
      number('fall', 'AB 下降 / ns', 2, 1, 20),
      number('rise', 'A′C 上升 / ns', 6, 1, 20),
      sw('extra', '接入 BC'),
    ],
    (p) => {
      const fall = +p.fall,
        rise = +p.rise,
        extra = !!+p.extra,
        { gap, rows } = hazard(fall, rise, extra)
      const samples = range(Math.max(fall, rise) + 2).map((t) => [
        +(t < fall),
        +(t >= rise),
        +extra,
        +(t < fall || t >= rise || extra),
      ])
      return {
        metrics: [
          ['低脉冲', gap + ' ns'],
          ['静态冒险', gap ? '出现' : '本次未出现'],
        ],
        explain: `按传输延迟模型，忽略末级或门的共同延迟。${gap ? '两项同时为零，稳态真值表看不到这段毛刺。' : extra ? 'BC 始终保持为 1，覆盖此次切换。' : '上升不晚于下降，两支路没有同时为 0。'} 波形每格 1 ns。`,
        waves: ['AB', 'A′C', 'BC 支路', 'F'].map((label, i) => ({ label, values: samples.map((s) => s[i]) })),
        tables: [tab(['时刻 / ns', 'AB', 'A′C', 'BC 支路', 'F'], rows)],
      }
    },
  ),
]
export function aluDemo(a: number, b: number, sub: boolean, n: number) {
  const r = alu(a, b, sub, n)
  return {
    metrics: [
      ['结果', bits(r.out, n)],
      ['补码真值', signed(r.out, n)],
      ['OF CF SF ZF', [r.of, r.cf, r.sf, r.zf].join(' ')],
    ] as [string, string | number][],
    explain: `真值运算为 ${signed(a, n)} ${sub ? '−' : '+'} (${signed(b, n)}) = ${num(signed(a, n) + (sub ? -1 : 1) * signed(b, n))}。${r.of ? '有符号溢出，结果回绕。' : '有符号结果可表示。'}${sub ? '减法用 B 取反加一，CF 为末级进位的反。' : '加法的 CF 取末级进位。'}`,
    tables: [tab(['位 i', 'Aᵢ', sub ? 'Bᵢ 取反' : 'Bᵢ', 'Cin', 'Sᵢ', 'Cout'], r.rows, tick)],
  }
}
