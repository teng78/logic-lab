import { f, pick, slide, switches, toggles, tape, span, type Figure } from './spec'
import { bits, adder, range } from '../core/algorithms/base'
import { hazard, mux, triState } from '../core/algorithms/logic'
export const part3: Record<string, Figure> = {
  '3.1.1': f(
    '沿着连线找驱动者',
    '保持两个门输出相反，切换接线方式。',
    [switches('门输出 P、Q', 2, 2), pick('接法', ['P 分成两路', 'P、Q 同时驱动', '用或门合并'])],
    (x, k) => {
      const p = x >> 1,
        q = x & 1
      return {
        values: [
          ['P', p],
          ['Q', q],
        ],
        flow: [
          ['接线', ['分叉', '并线', '逻辑或'][k]],
          ['观测', k === 0 ? p + '，' + p : k === 1 ? triState(p, q, 1, 1) : p | q, true],
        ],
        note:
          k === 0
            ? '一个驱动源送两个输入端，信号值相同。只要负载允许，这样的扇出是合法的。'
            : k === 1
              ? p !== q
                ? '两只普通门一高一低，争用时用 X 标记，电平未定。'
                : '两门此刻碰巧同值，仍不能保证下一组输入也不冲突。普通推挽输出不应这样并线。'
              : '或门同时读取两路，输出线上只有它一个驱动源，四种输入都有确定结果。',
      }
    },
  ),
  '3.1.2': f(
    '顺着分叉点逐层算值',
    '试着只翻 D，哪个中间节点一定不受它影响？',
    [switches('ABCD', 4, 12)],
    (x) => {
      const n = (x >> 3) & ((x >> 2) & 1),
        p = n | ((x >> 1) & 1),
        q = n ^ (x & 1)
      return {
        values: [
          ['N = AB', n],
          ['P = N+C', p],
          ['Q = N⊕D', q],
          ['F = PQ', p & q, true],
        ],
        code: 'A,B → 与门 → N ┬→ 或门(+C)  → P ┐\n              └→ 异或(⊕D) → Q ┴→ 与门 → F',
        note:
          'D 只有一条通往 Q 的路径。P 现在为 ' +
          p +
          '，' +
          (p ? '能把 Q 的变化传到 F。' : '把 Q 的变化挡在最后一级。') +
          '翻转 D 后，N 和 P 不动。',
      }
    },
  ),
  '3.1.3': f(
    '少一只门，还是少一层门',
    '比较 F=AB+AC+AD 和 F=A(B+C+D)。改变允许的门输入数。',
    [pick('最大输入数', ['2 个', '3 个']), slide('每只门延迟', 1, 6, 2, ' ns')],
    (three, t) => {
      const l = three ? 2 : 3
      return {
        grid: [
          ['实现', '门数', '最长级数', '最大延迟'],
          ['先展开', three ? 4 : 5, l, l * t + ' ns'],
          ['提取 A', three ? 2 : 3, l, l * t + ' ns'],
        ],
        bars: [
          ['展开后 A 的最短路', 2 * t, ' ns'],
          ['提取后 A 的路径', t, ' ns'],
        ],
        note: '假定每个门的延迟都相同，两个输入的或门按 (B+C)+D 连接。提取 A 减少了门数，A 到输出的路径只过一个门。最坏延迟还要把 B、C、D 的路径算进去。',
      }
    },
  ),
  '3.1.4': f(
    '从口头规则走到输出灯',
    '三票中至少两票才亮。拨动开关，找出所有满足条件的组合。',
    [switches('ABC', 3, 3)],
    (x) => {
      const a = x >> 2,
        b = (x >> 1) & 1,
        c = x & 1,
        p = a & b,
        q = a & c,
        r = b & c
      return {
        values: [
          ['AB', p],
          ['AC', q],
          ['BC', r],
        ],
        flow: [
          ['票数', a + b + c],
          ['规格', +(a + b + c >= 2)],
          ['实接电路', p | q | r, true],
        ],
        note:
          '当前有 ' + (p + q + r) + ' 对同时为 1。三路乘积最后相或，即使三对全通，灯也只有亮和灭两种状态。',
      }
    },
  ),
  '3.1.5': f(
    '两个人同时驱动一根总线',
    '分别控制两只三态门。都放手和争着驱动相反电平，结果有何区别？',
    [switches('驱动值 AB', 2, 2), switches('使能 EA、EB', 2, 3)],
    (x, e) => {
      const a = x >> 1,
        b = x & 1,
        s = e >> 1,
        t = e & 1,
        v = triState(a, b, s, t)
      return {
        values: [
          ['A 端', s ? a : 'Z'],
          ['B 端', t ? b : 'Z'],
          ['总线', v, true],
        ],
        note:
          v === 'Z'
            ? '无人驱动，这根线处于高阻态。没有上拉或下拉时，不能当作有效的 0。'
            : v === 'X'
              ? '一端想拉高，另一端想拉低。X 标记逻辑值无法确定，这种接法会产生争用。'
              : e === 3
                ? '暂时同值，仍应避免两端同时使能。试把任意一个驱动值翻转。'
                : '只有 ' + (s ? 'A' : 'B') + ' 端有驱动能力，另一端退出。',
      }
    },
  ),
  '3.2.1': f(
    '优先编码再译码能恢复原值吗',
    '最高编号优先，同时按下两个请求。',
    [switches('请求 D3 至 D0', 4, 10)],
    (x) => {
      const k = 31 - Math.clz32(x)
      return {
        flow: [
          ['请求', bits(x, 4)],
          ['优先编号', x ? bits(k, 2) : '无效'],
          ['再译码', bits(x ? 1 << k : 0, 4), true],
        ],
        values: [['有效位', +!!x]],
        note: !x
          ? '所有请求为零。用有效位区分无人请求和第 0 路请求，译码器在无效时禁用。'
          : x === 1 << k
            ? '当前恰有一个请求，译码结果与原始输入一致。'
            : '只保留了第 ' + k + ' 路，其他同时提出的低优先级请求已经丢失。',
      }
    },
  ),
  '3.2.2': f(
    '把选中的一路送给另一个端口',
    '左侧四选一，右侧一分四。两个选择码可以不同。',
    [switches('D3 至 D0', 4, 10), slide('从哪一路读', 0, 3, 1), slide('送到哪一路', 0, 3, 2)],
    (x, s, d) => {
      const y = mux(bits(x, 4), s).selected
      return {
        flow: [
          ['读 D' + s, bits(x, 4)],
          ['公共线', y, true],
          ['送 Y' + d, bits(y << d, 4)],
        ],
        grid: [
          ['编号', '数据端', '选中输入', '选中输出', '输出值'],
          ...range(4).map((i) => [i, (x >> i) & 1, +(i === s), +(i === d), i === d ? y : 0]),
        ],
        highlight: d,
        note:
          '输出端未选中的线路都置 0。' +
          (y
            ? '第 ' + d + ' 路收到一个 1。'
            : '当前传递的值是 0，所以看起来所有输出都灭着。看选通信号才能知道走了哪条线路。'),
      }
    },
  ),
  '3.2.3': f(
    '给半加器补上低一位的进位',
    '先把 AB 设成 01，再打开输入进位。',
    [switches('AB', 2, 1), toggles('低位进位', 1)],
    (x, c) => {
      const a = x >> 1,
        b = x & 1,
        h = adder(a, b),
        v = adder(a, b, c)
      return {
        grid: [
          ['电路', '进位', '和位', '合计'],
          ['半加器', h.cout, h.sum, a + b],
          ['全加器', v.cout, v.sum, a + b + c],
        ],
        highlight: 1,
        flow: [
          ['A⊕B', h.sum],
          ['再异或进位', v.sum],
          ['输出高低位', String(v.cout) + v.sum, true],
        ],
        note:
          '半加器只数 A、B 两个输入。全加器数三个输入，结果是 ' +
          a +
          ' + ' +
          b +
          ' + ' +
          c +
          ' = ' +
          (2 * v.cout + v.sum) +
          '，进位要按权重 2 计算。',
      }
    },
  ),
  '3.3.1': f(
    '最早改变和最晚稳定之间',
    '假设两个独立输入可经过两条敏化路径。移动观察点，判断能保证读到哪个时段的值。',
    [
      slide('快路最小延迟', 1, 4, 2, ' ns'),
      slide('慢路最大延迟', 6, 10, 8, ' ns'),
      slide('观察时刻', 0, 11, 5, ' ns'),
    ],
    (lo, hi, t) => ({
      traces: [
        tape('保留旧值', span(0, lo, 12)),
        tape('变化区间', span(lo, hi, 12)),
        tape('保证稳定', span(hi, 12, 12), true),
      ],
      times: range(12).map(String),
      mark: t,
      note:
        '横坐标每格 1 ns，从输入变化的 0 时刻开始。' +
        (t < lo
          ? '还没到最早传播时刻，输出仍是旧值。'
          : t < hi
            ? '已经可能发生变化，但不能保证所有路径都到齐。'
            : '最慢路径的上界也已到达，若输入保持，输出已稳定。') +
        '波形中的高段表示各条条件成立，不代表输出逻辑 1。',
    }),
  ),
  '3.3.2': f(
    '拖动两条路径，让毛刺出现或消失',
    'B=C=1，A 在 0 ns 下降。拖动延迟，再加回 BC。',
    [
      slide('AB 下降时刻', 1, 9, 1, ' ns'),
      slide('A′C 上升时刻', 1, 9, 4, ' ns'),
      pick('保持项', ['删去 BC', '保留 BC']),
    ],
    (fall, rise, extra) => {
      const direct = span(0, fall, 11),
        inverse = span(rise, 11, 11),
        { gap } = hazard(fall, rise, !!extra)
      return {
        traces: [
          tape('AB', direct),
          tape('A′C', inverse),
          tape(
            'F',
            direct.map((x, i) => x | inverse[i] | extra),
            true,
          ),
        ],
        times: range(11).map(String),
        values: [['低脉冲宽度', gap + ' ns', gap > 0]],
        note:
          '横轴单位为 ns，忽略末级或门延迟。' +
          (extra
            ? 'BC 恒为 1，接手两条路径的空档，输出始终为高。'
            : gap
              ? '从 ' + fall + ' ns 到 ' + rise + ' ns，两路同时为 0。给末级或门加纯传输延迟，只会平移脉冲。'
              : '先接通后断开，或两者同时到达，没有同时为 0 的空档。'),
      }
    },
  ),
}
