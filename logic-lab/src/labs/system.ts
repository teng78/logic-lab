import { bits, hex, integer, num, words } from '../core/algorithms/base'
import {
  averageAccess,
  bank,
  burst,
  cache,
  ioQueue,
  paging,
  ports,
  transfer,
} from '../core/algorithms/memory'
import { field, lab, number, select, sw, tab, tick } from './types'
const stream = field('stream', '字节地址序列', '0 4 0 8 16 0 4 24 8')
export const system = [
  lab(
    '9.1',
    '两级 Cache 的平均访问时间',
    '两级都用局部缺失率，第二级和内存只在前一级缺失时串行查询。',
    [
      number('l1', 'L1 / ns', 1, 1, 100),
      number('l2', 'L2 / ns', 8, 1, 500),
      number('mem', '主存 / ns', 80, 1, 5000),
      number('a', 'L1 缺失 / %', 10, 0, 100),
      number('b', 'L2 局部缺失 / %', 20, 0, 100),
    ],
    (p) => {
      const a = +p.a / 100,
        b = +p.b / 100,
        { next, amat, global } = averageAccess(+p.l1, +p.l2, +p.mem, a, b)
      return {
        metrics: [
          ['平均访问时间', num(amat) + ' ns'],
          ['主存访问占比', num(100 * global) + '%'],
          ['L1 缺失附加时间', num(next) + ' ns'],
        ],
        explain: `每次都花 ${p.l1} ns 访问 L1，缺失时再花 ${p.l2} + ${b} × ${p.mem} ns。表中按一万次访问的数学期望计数。`,
        tables: [
          tab(
            ['结果', '期望次数', '路径耗时 / ns'],
            [
              ['L1 命中', num(10000 * (1 - a)), p.l1],
              ['L2 命中', num(10000 * a * (1 - b)), +p.l1 + +p.l2],
              ['访问主存', num(10000 * global), +p.l1 + +p.l2 + +p.mem],
            ],
          ),
        ],
      }
    },
  ),
  lab(
    '9.2',
    '存储器芯片扩展',
    '从地址 0 开始按字节编址。按目标容量与总线宽度分组，区分并接的数据线与分组片选。',
    [
      select('total', '总容量 / KiB', [16, 32, 64, 128, 256], 64),
      select('width', '总位宽', [8, 16, 32], 16),
      select('chip', '芯片深度 / K', [4, 8, 16], 8),
      select('pins', '每片位宽', [1, 4, 8], 4),
    ],
    (p) => {
      const { rows, parallel, groups, depth, total } = bank(+p.total, +p.width, +p.chip, +p.pins)
      return {
        metrics: [
          ['总深度', depth + ' K'],
          ['每组', parallel + ' 片'],
          ['组数', groups],
          ['总芯片', total + ' 片'],
        ],
        explain: `用 ${Math.log2(groups)} 根高位线选组，每片用 ${Math.log2(+p.chip * 1024)} 根片内地址线，字节位置另占 ${Math.log2(+p.width / 8)} 位。同组各片共同提供一个字。`,
        tables: [tab(['组号', '选择码', '起址', '末址', '片数'], rows)],
      }
    },
  ),
  lab(
    '9.3',
    'Cache 逐次访问',
    '冷启动缓存，输入 16 位字节地址。比较相同访问串下映射方式和替换策略造成的差异。',
    [
      stream,
      select('b', '块大小 / B', [1, 2, 4, 8, 16, 32], 4),
      select('s', '组数', [1, 2, 4, 8, 16], 2),
      select('w', '路数', [1, 2, 4, 8], 2),
      select('p', '替换策略', ['LRU', 'FIFO']),
    ],
    (p) => {
      const addrs = words(p.stream, 0, 65535, 48),
        b = +p.b,
        s = +p.s,
        w = +p.w,
        { rows, hits } = cache(addrs, b, s, w, p.p as 'LRU' | 'FIFO')
      return {
        metrics: [
          ['命中', hits + ' / ' + rows.length],
          ['命中率', num((100 * hits) / rows.length, 2) + '%'],
          ['数据容量', b * s * w + ' B'],
        ],
        explain: `地址拆分为标记 ${16 - Math.log2(s * b)} 位、组号 ${Math.log2(s)} 位、偏移 ${Math.log2(b)} 位。末列只看当前组的标记，左端最先被换出。${p.p === 'LRU' ? '命中时移至队尾。' : '命中不改变顺序。'}`,
        tables: [
          tab(['次', '地址', '块号', '组', '标记', '偏移', '结果', '淘汰标记', '组内标记'], rows, tick),
        ],
      }
    },
    [
      ['比较 LRU 与 FIFO', { stream: '0 4 0 8 0', b: '4', s: '1', w: '2', p: 'LRU' }],
      ['直接映射冲突', { stream: '0 16 0 16 4 5', b: '4', s: '4', w: '1' }],
    ],
  ),
  lab(
    '9.4',
    'TLB 与缺页跟踪',
    '输入 16 位虚拟地址，区分 TLB 未命中与缺页。观察物理页框被换出时，旧映射如何失效。',
    [
      { ...stream, initial: '0x0034 0x0134 0x0240 0x0038 0x0334 0x0134' },
      select('b', '页大小 / B', [64, 256, 1024, 4096], 256),
      select('f', '页框数', [2, 3, 4, 8], 3),
      select('t', 'TLB 项数', [1, 2, 4, 8], 2),
    ],
    (p) => {
      const { rows, faults, misses } = paging(words(p.stream, 0, 65535, 32), +p.b, +p.f, +p.t)
      return {
        metrics: [
          ['TLB 未命中', misses],
          ['仅查页表', misses - faults],
          ['缺页', faults],
        ],
        explain: `从空内存和空 TLB 开始，二者均用 LRU，缺页后立即调入。物理地址保留低 ${Math.log2(+p.b)} 位页内偏移。假定所有虚页合法。`,
        tables: [tab(['虚拟地址', '页号', '偏移', 'TLB', '驻留', '淘汰页', '页框', '物理地址'], rows, tick)],
      }
    },
  ),
  lab(
    '10.1',
    '总线突发传送',
    '传一块数据前，地址与仲裁占用若干周期。若只付一次开销，有效带宽能提升多少？',
    [
      select('w', '数据线宽', [8, 16, 32, 64], 32),
      number('mhz', '频率 / MHz', 100, 1, 5000),
      number('setup', '启动周期', 3, 0, 100),
      number('size', '有效字节', 64, 1, 65536),
    ],
    (p) => {
      const { beats, one, many, rate, solo, peak } = burst(+p.w, +p.mhz, +p.setup, +p.size)
      return {
        metrics: [
          ['数据拍', beats],
          ['突发带宽', num(rate, 2) + ' MB/s'],
          ['峰值利用率', num((100 * rate) / peak, 2) + '%'],
        ],
        explain: `每拍一次传输，峰值为 ${peak} MB/s。末拍不足整拍也占一个周期。MB 按十进制计算。`,
        tables: [
          tab(
            ['方式', '总周期', '总时间 / ns', '有效 MB/s'],
            [
              ['逐次启动', many, num((many * 1000) / +p.mhz), num(solo)],
              ['一次突发', one, num((one * 1000) / +p.mhz), num(rate)],
            ],
          ),
        ],
      }
    },
  ),
  lab(
    '10.2',
    '端口译码与地址别名',
    '在 8 位 I/O 地址空间，只译码低 n 位。未参与译码的位改变时还能选中同一端口吗？',
    [
      field('addr', '总线地址', '0xB4'),
      field('base', '指定端口', '0x34'),
      select('n', '译码位数', [4, 5, 6, 7, 8], 6),
    ],
    (p) => {
      const addr = integer(p.addr, 0, 255),
        base = integer(p.base, 0, 255),
        { match, mask, aliases, rows } = ports(addr, base, +p.n)
      return {
        metrics: [
          ['片选', match ? '有效' : '无效'],
          ['地址数', aliases],
          ['比较掩码', hex(mask, 2)],
        ],
        explain: `将 ${bits(addr, 8)} 与掩码逐位相与得到 ${hex(addr & mask, 2)}，端口号同理得 ${hex(base & mask, 2)}。片选仅比较这两者。`,
        tables: [tab(['可选地址', '地址位串', '比较位', '状态'], rows)],
      }
    },
  ),
  lab(
    '10.3',
    '中断与 DMA 的 CPU 开销',
    '设备持续输入。比较每个数据项中断一次与每块 DMA 只让 CPU 参与首尾两次的周期预算。',
    [
      number('rate', '设备速率 / MB/s', 2, 1, 10000),
      number('clk', '主频 / MHz', 500, 1, 100000),
      select('word', '每次中断 / B', [1, 2, 4, 8], 2),
      number('irq', '每次中断周期', 500, 1, 100000),
      select('block', 'DMA 块 / B', [16, 64, 512, 4096], 512),
      number('cost', '每块总开销 / 周期', 1200, 1, 1000000),
    ],
    (p) => {
      const d = transfer(+p.rate, +p.clk, +p.word, +p.irq, +p.block, +p.cost)
      return {
        metrics: [
          ['中断占用', num(d.irqLoad * 100, 3) + '%'],
          ['DMA 占用', num(d.dmaLoad * 100, 3) + '%'],
        ],
        explain:
          '按每秒事件数乘每次开销，再除以每秒时钟数。超过 100% 意味着 CPU 无法持续处理。此处忽略总线争用，MB 按十进制计。',
        tables: [
          tab(
            ['方式', '每秒事件数', '可用周期 / 次', 'CPU 所需周期 / 次', '结论'],
            [
              ['中断', num(d.events * 1e6), num(d.budget), p.irq, d.irqLoad > 1 ? '超出预算' : '预算内'],
              ['DMA', num(d.blocks * 1e6), num(d.dmaBudget), p.cost, d.dmaLoad > 1 ? '超出预算' : '预算内'],
            ],
          ),
        ],
      }
    },
  ),
  lab(
    '10.4',
    '驱动程序与请求队列',
    '同一设备按到达顺序服务请求，槽位包含正在服务的请求。增加缓冲能否减少丢弃？',
    [
      field('time', '到达时刻 / ms', '0 1 2 2 3 6 9'),
      number('cost', '服务时长 / ms', 3, 1, 1000),
      number('slots', '请求槽数', 3, 1, 64),
      sw('detail', '展开软件路径'),
    ],
    (p) => {
      const ts = words(p.time, 0, 100000),
        { rows, drops, finish, wait } = ioQueue(ts, +p.cost, +p.slots)
      return {
        metrics: [
          ['丢弃', drops],
          ['已接受平均等待', num(wait / (ts.length - drops), 2) + ' ms'],
          ['最后完成', finish + ' ms'],
        ],
        explain:
          '单通道 FIFO，先处理同一时刻的完成中断，再接收新请求。满时直接丢弃，仅用于分析有限缓冲。实际系统也可能阻塞调用者。',
        tables: [
          tab(['请求', '到达', '占槽', '开始', '等待', '完成'], rows, tick),
          ...(+p.detail
            ? [
                tab(
                  ['软件层次', '操作', '本次计数'],
                  [
                    ['设备无关层', '提出请求', ts.length],
                    ['设备驱动', '写控制寄存器', ts.length - drops],
                    ['中断服务', '确认完成并通知', ts.length - drops],
                  ],
                ),
              ]
            : []),
        ],
      }
    },
  ),
]
