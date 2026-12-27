import { f, pick, slide, switches, toggles, tape, type Figure } from './spec'
import { bits, hex, range, signed } from '../core/algorithms/base'
import { lut, registerPair } from '../core/algorithms/sequential'
export const part5: Record<string, Figure> = {
  '5.1.1': f(
    '同一只 LUT 换一组答案',
    '先固定 ABC = 010，比较两种配置。把地址改为 111，再切换「表决清位 7」，观察哪一位变了。',
    [switches('地址 ABC', 3, 2), pick('配置', ['A 异或 B', '多数表决', '表决清位 7'], 1)],
    (q, k) => {
      const init = [60, 232, 104][k],
        out = lut(bits(init, 8), q),
        columns = out.rows.slice().reverse()
      return {
        flow: [
          ['INIT', hex(init, 2)],
          ['地址', q],
          ['输出', out.value, true],
        ],
        grid: [
          ['编号', ...columns.map((r) => r[1])],
          ['ABC', ...columns.map((r) => r[0])],
          ['内容', ...columns.map((r) => r[2])],
        ],
        highlightCol: 8 - q,
        note: '最低位对应地址 0。当前读的是从右向左数第 ' + (q + 1) + ' 位，修改别的地址不影响这次读出。',
      }
    },
  ),
  '5.1.2': f(
    '选中存储阵列中的一行',
    '四个四位字共 16 个存储位。切换字线，再选择读出内容中的一列。',
    [switches('字地址', 2, 2), slide('位号', 0, 3, 1)],
    (row, col) => {
      const mem = [10, 7, 12, 3]
      return {
        grid: [['字线', '位 3', '位 2', '位 1', '位 0'], ...mem.map((x, i) => [bits(i, 2), ...bits(x, 4)])],
        highlight: row,
        flow: [
          ['选中的字', bits(mem[row], 4)],
          ['第 ' + col + ' 位', (mem[row] >> col) & 1, true],
        ],
        note: '两个地址位只选了 4 个字中的一个。整行的四位可同时读出。这里再用一只选择器抽取其中一位，最低位在右。',
      }
    },
  ),
  '5.1.3': f(
    '逻辑功能相同，布线后会怎样',
    '设组合逻辑为 3 ns，寄存器相关开销为 1 ns。加长布线或放宽周期。',
    [slide('互连延迟', 1, 5, 3, ' ns'), slide('目标周期', 4, 10, 6, ' ns')],
    (w, t) => ({
      bars: [
        ['器件与互连', 4 + w, ' ns'],
        ['目标周期', t, ' ns'],
      ],
      values: [['建立裕量', t - 4 - w + ' ns', t < 4 + w]],
      note:
        '假定无时钟偏斜，最慢路径一共需要 ' +
        (4 + w) +
        ' ns。' +
        (t < 4 + w
          ? '即使 RTL 功能仿真正确，布局布线后也未必能在目标频率下工作。'
          : '这条路径通过了建立检查，还需检查其他路径和保持时间。'),
    }),
  ),
  '5.1.4': f(
    '什么产量能摊薄一次性费用',
    '只作成本算例。FPGA 单片 80 元，ASIC 设计费 30 万元，单片 20 元。',
    [slide('生产数量', 1, 12, 5, ' 千片')],
    (k) => {
      const a = 8 * k,
        b = 30 + 2 * k
      return {
        bars: [
          ['FPGA', a, ' 万元'],
          ['ASIC', b, ' 万元'],
        ],
        values: [['每片分摊设计费', +(300 / k).toFixed(2) + ' 元']],
        note:
          '设计费除以两者单价差 60 元，得到交点 5000 片。' +
          (a === b
            ? '两种方案的合计相等。'
            : (a < b ? 'FPGA' : 'ASIC') + ' 方案在当前假设下少花 ' + Math.abs(a - b) + ' 万元。') +
          '模型未计返工和上市时间。',
      }
    },
  ),
  '5.2.1': f(
    '两种语言写同一根输出线',
    '拨动开关，核对两种写法描述的逻辑。',
    [switches('a b', 2, 2), pick('运算', ['与', '或', '异或'])],
    (n, k) => {
      const a = n >> 1,
        b = n & 1,
        v = [a & b, a | b, a ^ b][k]
      return {
        code:
          'VHDL     y <= a ' +
          ['and', 'or', 'xor'][k] +
          ' b;\nVerilog  assign y = a ' +
          ['&', '|', '^'][k] +
          ' b;',
        values: [
          ['输入 a', a],
          ['输入 b', b],
          ['共同输出 y', v, true],
        ],
        note: '这里两行都表示并行的组合逻辑。VHDL 的信号赋值符号和 Verilog 时钟过程的非阻塞赋值看起来很像，含义需结合语言和上下文判断。',
      }
    },
  ),
  '5.2.2': f(
    '补上缺的那个测试向量',
    '规格为 a 与 b。选择一种接错的电路，试着只补一条测试。',
    [pick('实际接法', ['直通 a', '直通 b', 'a 或 b']), switches('新增 ab', 2, 2)],
    (k, ab) => {
      const rows = [0, 1, 3, ab].map((x) => {
        const a = x >> 1,
          b = x & 1,
          y = [a, b, a | b][k]
        return [bits(x, 2), a & b, y, y === (a & b) ? '通过' : '暴露故障']
      })
      return {
        grid: [['向量', '规格', '实测', '比较'], ...rows],
        highlight: 3,
        values: [
          ['不同向量', new Set(rows.map((r) => r[0])).size + ' / 4'],
          ['故障检出', rows.some((r) => r[3] === '暴露故障') ? '是' : '否', true],
        ],
        note: rows.slice(0, 3).some((r) => r[3] === '暴露故障')
          ? '前三组里已有反例。注意测试数量和发现特定错误的能力是两个问题。'
          : ab === 2
            ? '补入 10 后，正确值为 0，错误接线却交出 1。'
            : '这四次观察还不能区分直通 a 和相与，试试 a=1、b=0。',
      }
    },
  ),
  '5.3.1': f(
    '按位置接错两个端口',
    '二选一模块端口顺序是 a、b、s、y。交换两个数据端，看选择信号仍然选谁。',
    [switches('输入 p、q', 2, 2), toggles('s'), pick('实例', ['按名连接', '位置互换'])],
    (x, s, k) => {
      const a = x >> 1,
        b = x & 1,
        y = s ^ k ? b : a
      return {
        code: k ? 'mux2 u0(q, p, s, y);' : 'mux2 u0(.b(q), .a(p), .s(s), .y(y));',
        flow: [
          ['选中形式端口', s ? 'b' : 'a'],
          ['实际接线', s ^ k ? 'q' : 'p'],
          ['y', y, true],
        ],
        note:
          '模块内部写成 assign y = s ? b : a。' +
          (a === b ? '此时两个输入相同，错接也看不出差别。' : '两个输入不同，交换连线会直接改变输出。'),
      }
    },
  ),
  '5.3.2': f(
    '常量前面的位宽会截掉什么',
    '让一个十进制常量经过指定位宽，观察存进去的位。',
    [slide('十进制值', 0, 31, 16), slide('常量位宽', 2, 6, 4)],
    (x, w) => {
      const stored = x & ((1 << w) - 1)
      return {
        code: w + "'d" + x + '  →  ' + bits(stored, w),
        values: [
          ['无符号读法', stored],
          ['同宽补码读法', signed(stored, w)],
        ],
        note:
          x === stored
            ? '当前值能按无符号数装下。若把这串位又声明成 signed，最高位为 1 时会读成负数。'
            : '指定常量位宽后，只保留低 ' + w + ' 位。再接到更宽的目的端，也找不回丢失的高位。',
      }
    },
  ),
  '5.3.3': f(
    '同一四位值按两种类型加宽',
    '切换源信号是否声明为 signed，目的端为八位。',
    [switches('源信号', 4, 13), pick('源类型', ['unsigned', 'signed'])],
    (x, k) => {
      const v = k ? signed(x, 4) : x
      return {
        flow: [
          ['源', bits(x, 4)],
          ['补入高位', bits(v >> 4, 4)],
          ['目标', bits(v, 8), true],
        ],
        note:
          '按当前源类型，原值是 ' +
          v +
          '。这里假设右侧直接使用整个信号。切片、拼接和混合有符号运算都可能改变表达式的有符号性。',
      }
    },
  ),
  '5.3.4': f(
    '分清缩减、按位和逻辑运算',
    '保持 a、b 都非零，让它们的 1 完全错开。',
    [switches('a', 4, 10), switches('b', 4, 5)],
    (a, b) => ({
      grid: [
        ['表达式', '含义', '结果'],
        ['&a', '缩减与', +(a === 15)],
        ['a & b', '逐位与', bits(a & b, 4)],
        ['a && b', '逻辑与', +(!!a && !!b)],
        ["a | b & 4'b0001", '先与后或', bits(a | (b & 1), 4)],
        ["(a | b) & 4'b0001", '先或后与', bits((a | b) & 1, 4)],
      ],
      note: '这里 a、b 均为四位无符号且没有 X 或 Z。最后两行常数 1 按四位书写。只有先或后与，才会把除最低位以外的位置全清零。',
    }),
  ),
  '5.4.1': f(
    '三种模型都在选同一路吗',
    '二选一电路，改选择信号，再对照门级、数据流与行为写法。',
    [switches('a b', 2, 1), toggles('s', 1)],
    (x, s) => {
      const a = x >> 1,
        b = x & 1,
        left = (1 - s) & a,
        right = s & b
      return {
        grid: [
          ['建模', '核心表达', '结果'],
          ['门级', '(~s & a) | (s & b)', left | right],
          ['数据流', 's ? b : a', s ? b : a],
          ['行为', 'if (s) y=b; else y=a;', s === 1 ? b : a],
        ],
        values: [
          ['左与门', left],
          ['右与门', right],
          ['输出', left | right, true],
        ],
        note: '在这些确定的 0 和 1 输入上，三种描述等价。行为过程中的两个分支都给 y 赋值，没有要求它保存过去的 y。含未知态时还需另外核对仿真语义。',
      }
    },
  ),
  '5.4.2': f(
    '两行赋值能交换寄存器吗',
    '沿前 a=2、b=5。看第二句读到的是旧 a 还是新 a。',
    [pick('赋值', ['非阻塞 <=', '阻塞 =']), slide('上升沿数', 1, 5, 1)],
    (k, n) => {
      const r = registerPair(2, 5, !!k, n),
        op = k ? '=' : '<='
      return {
        code: 'always @(posedge clk) begin\n  a ' + op + ' b;\n  b ' + op + ' a;\nend',
        grid: [['拍', '旧 a', '旧 b', '新 a', '新 b'], ...r.rows],
        highlight: n - 1,
        note: k
          ? '第一句立刻覆盖 a。第二句每次都复制刚改好的 a，第一次之后原来的 2 已经丢失。'
          : '两次更新都使用沿前值。经过奇数拍两者互换，偶数拍回到最初的位置。',
      }
    },
  ),
  '5.5.1': f(
    '拼接式移位器丢了哪几位',
    '用八位输入实现逻辑左移，观察截掉的高位和补在低端的零。',
    [switches('a', 8, 153), slide('左移量 k', 0, 3, 2)],
    (x, k) => ({
      flow: [
        ['原值', bits(x, 8)],
        ['移出高位', k ? bits(x, 8).slice(0, k) : '无'],
        ['新值', bits(x << k, 8), true],
      ],
      code: k ? 'assign y = {a[' + (7 - k) + ':0], ' + k + "'b" + '0'.repeat(k) + '};' : 'assign y = a;',
      note:
        '此处 k 在生成示例时确定。保留下来的 ' +
        (8 - k) +
        ' 位和末尾 ' +
        k +
        ' 个 0 恰好凑成 8 位。若要让 k 在运行时变化，还需选择逻辑。',
    }),
  ),
  '5.5.2': f(
    '请求只举一拍，会不会丢',
    '第 1 拍发出请求，ready 只高一拍。观察两个信号何时同时为 1。',
    [pick('请求策略', ['等到接收', '只发一拍']), slide('ready 到达', 1, 6, 4, ' 拍')],
    (k, t) => {
      const req = range(7).map((i) => +(i < (k ? 1 : t))),
        ready = range(7).map((i) => +(i === t - 1)),
        take = req.map((r, i) => r & ready[i])
      return {
        traces: [tape('req', req), tape('ready', ready), tape('握手', take, true)],
        mark: t - 1,
        note: take.includes(1)
          ? '第 ' + t + ' 拍请求被接收。若是读取，还要在后续状态等待数据有效，不能把接收地址当成读完。'
          : '两段高电平错开，没有一个采样沿同时看到双方有效。此模型没有额外队列，接收方不会记住早先的脉冲。',
      }
    },
  ),
}
