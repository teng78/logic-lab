import { f, pick, slide, switches, toggles, tape, type Figure } from './spec'
import { bits, range } from '../core/algorithms/base'
import { gates, minimize, type Gate } from '../core/algorithms/logic'
const gatesList = Object.keys(gates) as Gate[]
export const part2: Record<string, Figure> = {
  '2.1.1': f(
    '同一对输入穿过不同的门',
    '给两个开关相同的值，哪些门恰好给出相反结果？',
    [switches('AB', 2, 3), pick('逻辑门', gatesList)],
    (ab, k) => {
      const name = gatesList[k],
        a = ab >> 1,
        b = ab & 1
      return {
        flow: [
          ['AB', bits(ab, 2)],
          ['门', name],
          ['输出', gates[name](a, b), true],
        ],
        grid: [
          ['A', 'B', ...gatesList],
          ...range(4).map((x) => [x >> 1, x & 1, ...gatesList.map((g) => gates[g](x >> 1, x & 1))]),
        ],
        highlight: ab,
        note: '横着看这一行，AND 与 NAND、OR 与 NOR、XOR 与 XNOR 分别互补。再固定一列，从上往下读一个门的完整真值表。',
      }
    },
  ),
  '2.1.2': f(
    '把连续电压送进门槛',
    '从 0 V 向上拖，停在两条阈值之间。',
    [slide('输入电压', 0, 33, 19, ' × 0.1 V')],
    (t) => ({
      bars: [
        ['低态上限', 0.8, ' V'],
        ['当前电压', t / 10, ' V'],
        ['高态下限', 2, ' V'],
      ],
      values: [['接收判定', t <= 8 ? '0' : t >= 20 ? '1' : '未保证', true]],
      note:
        '本例规定不高于 0.8 V 接收为 0，不低于 2.0 V 接收为 1。' +
        (t > 8 && t < 20
          ? '中间区域不提供确定保证，不能把它算成第三个数字。'
          : '当前电压在保证区间，离最近边界的裕量为 ' + Math.abs(t - (t <= 8 ? 8 : 20)) / 10 + ' V。'),
    }),
  ),
  '2.1.3': f(
    '拉到电源还是接到地',
    '改变一个 CMOS 反相器的栅极输入，看哪条通路断开。',
    [toggles('输入 A')],
    (a) => ({
      values: [
        ['pMOS 上拉', a ? '关断' : '导通', !a],
        ['nMOS 下拉', a ? '导通' : '关断', !!a],
        ['Y', 1 - a, true],
      ],
      grid: [
        ['电源到地的顺序', '本次状态'],
        ['VDD → pMOS', a ? '断开' : '连通'],
        ['输出 Y', a ? '接地' : '接电源'],
        ['nMOS → GND', a ? '连通' : '断开'],
      ],
      highlight: a ? 2 : 0,
      note:
        '这是理想稳态开关模型。' +
        (a
          ? '栅极为高，nMOS 把输出拉到地，pMOS 切断电源路径。'
          : '栅极为低，pMOS 把输出拉到电源，nMOS 切断接地路径。') +
        '实际切换瞬间，两管可能都部分导通。',
    }),
  ),
  '2.1.4': f(
    '噪声先吃掉哪一边的余量',
    '设输出高、低态的最差值为 2.8 和 0.3 V。把干扰调到 0.6 V。',
    [slide('干扰幅度', 0, 12, 6, ' × 0.1 V')],
    (t) => ({
      grid: [
        ['路径', '最差接收电压', '剩余裕量', '还能保证'],
        ['高态向下', (28 - t) / 10 + ' V', (8 - t) / 10 + ' V', t <= 8 ? '是' : '否'],
        ['低态向上', (3 + t) / 10 + ' V', (5 - t) / 10 + ' V', t <= 5 ? '是' : '否'],
      ],
      bars: [
        ['干扰', t / 10, ' V'],
        ['高态容限', 0.8, ' V'],
        ['低态容限', 0.5, ' V'],
      ],
      note:
        '接收端门槛是 2.0 V 和 0.8 V。' +
        (t <= 5
          ? '两边都没有超出最小容限。'
          : t <= 8
            ? '低电平先失去保证，高电平还在安全范围。'
            : '两边都已经超出各自的容限。') +
        '负裕量表示规格不再保证，不等于一定读反。',
    }),
  ),
  '2.2.1': f(
    '让一条恒等式接受所有输入',
    '换规律，逐行检查左右两边。这里的加号表示逻辑或。',
    [pick('规律', ['同一', '互补', '分配']), switches('ABC', 3, 5)],
    (k, v) => {
      const rows = range(8).map((i) => {
        const a = i >> 2,
          b = (i >> 1) & 1,
          c = i & 1
        return [bits(i, 3), [a | 0, a | (1 - a), a & (b | c)][k], [a, 1, (a & b) | (a & c)][k]]
      })
      return {
        grid: [['ABC', ['A+0', 'A+A′', 'A(B+C)'][k], ['A', '1', 'AB+AC'][k]], ...rows],
        highlight: v,
        note:
          '所选行两边都得到 ' +
          rows[v][1] +
          '。证明恒等式要看全部输入。改看另一条规律，注意括号和乘法的作用范围。',
      }
    },
  ),
  '2.2.2': f(
    '删掉共识项后哪行会变',
    '先让 B=C=1，再切换 A，观察哪一项接手。',
    [switches('ABC', 3, 3)],
    (v) => {
      const a = v >> 2,
        b = (v >> 1) & 1,
        c = v & 1,
        p = a & b,
        q = (1 - a) & c,
        r = b & c
      return {
        values: [
          ['AB', p, !!p],
          ['A′C', q, !!q],
          ['BC', r, !!r],
        ],
        grid: [
          ['电路', '结果'],
          ['三项相或', p | q | r],
          ['只留前两项', p | q],
        ],
        note: r
          ? '此时 BC=1，但 ' +
            (a ? 'AB' : 'A′C') +
            ' 已覆盖这一行。改 A 只会让另一项接手。这里还没有计算切换延迟。'
          : 'BC 本身等于 0，删去它不会影响这一行。把 B 和 C 都拨成 1，检查剩下两行。',
      }
    },
  ),
  '2.3.1': f(
    '同样三张票，换一条通过规则',
    '找出多数表决与奇校验不同的输入。',
    [switches('XYZ', 3, 3)],
    (v) => {
      const count = [...bits(v, 3)].filter((c) => c === '1').length
      return {
        values: [
          ['票数', count],
          ['至少两票', +(count >= 2)],
          ['奇数票', count % 2],
        ],
        note:
          '亮灯数是 ' +
          count +
          '。' +
          (count >= 2 === !!(count % 2)
            ? '这行结果相同，仍不能断言两个函数等价。'
            : '这一行就是反例，两种函数输出不同。') +
          '试把三个输入全拨成 1。',
      }
    },
  ),
  '2.3.2': f(
    '把真值表按时间重新排列',
    '改掉第 3 段的输入。波形的其他时段会跟着变化吗？',
    [switches('第 3 段 XYZ', 3, 7)],
    (v) => {
      const xs = [0, 3, v, 6, 4, 5],
        p = xs.map((x) => x >> 2),
        q = xs.map((x) => (x >> 1) & 1),
        r = xs.map((x) => x & 1)
      return {
        traces: [
          tape('X', p),
          tape('Y', q),
          tape('Z', r),
          tape(
            '奇校验',
            p.map((x, i) => x ^ q[i] ^ r[i]),
            true,
          ),
        ],
        mark: 2,
        note:
          '每列等长，假设门延迟为零。第 3 段读真值表第 ' +
          v +
          ' 行（从 0 编号），其余时段只取决于各自的输入。',
      }
    },
  ),
  '2.3.3': f(
    '同一编号怎样写成两种标准项',
    '选定一个编号，再用另一个输入试它。',
    [slide('编号', 0, 7, 4), switches('测试 ABC', 3, 4)],
    (n, x) => {
      const term = (max: boolean) =>
        [...bits(n, 3)].map((v, k) => 'ABC'[k] + (Number(v) === +max ? '′' : '')).join(max ? ' + ' : '')
      return {
        values: [
          ['行号', bits(n, 3)],
          ['测试行', bits(x, 3), n === x],
        ],
        grid: [
          ['标准项', '写法', '当前值'],
          ['m' + n, term(false), +(x === n)],
          ['M' + n, term(true), +(x !== n)],
        ],
        note:
          '最小项只在指定行取 1，最大项只在该行取 0。' +
          (x === n ? '当前恰好选中编号行。' : '当前并非编号行。试把测试 ABC 换成 ' + bits(n, 3) + '。'),
      }
    },
  ),
  '2.4.1': f(
    '逐行看两个乘积项合为一个',
    '把 B 翻来覆去，检查 A 是否足以决定结果。',
    [switches('AB', 2, 2)],
    (x) => {
      const a = x >> 1,
        b = x & 1
      return {
        values: [
          ['AB', a & b],
          ['AB′', a & (1 - b)],
          ['相或', a, true],
        ],
        code: 'AB + AB′ = A(B + B′) = A',
        note: a
          ? '当 A=1 时，B 和 B′ 一定恰有一个为 1，两个乘积轮流承担输出。'
          : '当 A=0 时两个乘积都为 0，B 怎么变也没有用。',
      }
    },
  ),
  '2.4.2': f(
    '四角能圈在一起吗',
    '单击任意一格，在 0、1、X 间切换。先把右下角第 10 格从 1 改成 0。',
    [
      { ...slide('卡诺图', 0, 4294967295, 1285), kind: 'map' },
      pick('坐标', ['课文 YZ / WX', '实验 AB / CD']),
    ],
    (raw, lab) => {
      const dc = raw >>> 16
      const cells = range(16)
        .map((i) => ((dc >> i) & 1 ? 'X' : String((raw >> i) & 1)))
        .join('')
      const sol = minimize(cells)
      return {
        kmap: { cells, covers: sol.cover.map((c) => c.list), book: !lab },
        code: 'F = ' + (lab ? sol.expr : sol.expr.replace(/[ABCD]/g, (x) => 'WXYZ'['ABCD'.indexOf(x)])),
        note:
          (lab ? '行 AB，列 CD。' : '行 YZ，列 WX。') +
          (cells === '1010000010100000'
            ? lab
              ? '四角 B 和 D 恒为 0，得到 B′D′。'
              : '四角 X 和 Z 恒为 0，得到 X′Z′。'
            : '当前用 ' +
              sol.cover.length +
              ' 个乘积项、' +
              sol.literals +
              ' 个文字覆盖所有 1。X 是可利用的无关项，禁止覆盖 0。') +
          '格内的小标号表示属于哪个圈。',
      }
    },
  ),
  '2.4.3': f(
    '用三个与非门改接与或式',
    '让 F=AB+CD，观察两次取反如何抵消。',
    [switches('ABCD', 4, 13)],
    (x) => {
      const p = +((x & 12) === 12),
        q = +((x & 3) === 3)
      return {
        values: [
          ['(AB)′', 1 - p],
          ['(CD)′', 1 - q],
          ['末级与非', 1 - ((1 - p) & (1 - q)), true],
        ],
        code: 'F = ((AB)′ · (CD)′)′ = AB + CD',
        note:
          '原式相或得到 ' +
          (p | q) +
          '。只要第一层有一个 0，第二层与非门就给出 1。试把四个输入全清零再检查。',
      }
    },
  ),
}
