import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw, Route } from 'lucide-react'
import { chapters, label, unitLink } from '../content/catalog'
import { guides } from '../content/teaching'
import { sensorRTL } from '../content/teaching/sensorRTL'
import { bits, hex, range, signed } from '../core/algorithms/base'
import {
  batch,
  bufferAccess,
  getSample,
  littleWord,
  normal,
  program,
  schedule,
  sensor,
  token,
  vote,
  type Sample,
} from '../core/sensor'
import { Code, Page, PrintButton, Source, Table, Text } from './Common'
import { Memory } from './Understand'
import { useSampleAddress } from './navigation'
import { Flow, Wave, BitSwitches } from './Diagrams'
import './teaching.css'

const sensors = ['A', 'B', 'C']
const degrees = (v: number) => v + ' ℃'
function Samples({ s, update }: { s: Sample; update: (s: Sample) => void }) {
  function change(k: number, v: number) {
    const next: Sample = [...s]
    next[k] = v
    update(next)
  }
  return (
    <section className="probe-inputs">
      <div className="spread">
        <h2>三只温度探头</h2>
        <button className="plain no-print" onClick={() => update([...normal])}>
          <RotateCcw />
          复位
        </button>
      </div>
      <div className="probe-values">
        {s.map((x, k) => (
          <div className={x < 0 ? 'cold' : ''} key={k}>
            <b>{sensors[k]}</b>
            <output>{degrees(x)}</output>
            <small>{x < 0 ? '低温 · 1' : '正常 · 0'}</small>
          </div>
        ))}
      </div>
      <div className="no-print">
        <label className="probe-a">
          调节 A
          <input
            type="range"
            aria-label="探头 A 温度"
            min={-128}
            max={127}
            value={s[0]}
            onChange={(e) => change(0, +e.target.value)}
          />
        </label>
        <BitSwitches value={s[0]} width={8} label="探头 A" change={(x) => change(0, signed(x, 8))} signed />
        <div className="probe-presets">
          {[-128, -2, 0, 127].map((v) => (
            <button key={v} aria-pressed={s[0] === v} onClick={() => change(0, v)}>
              {degrees(v)}
            </button>
          ))}
        </div>
        {[1, 2].map((k) => (
          <div className="probe-select" key={k} role="group" aria-label={'设置探头 ' + sensors[k]}>
            <span>探头 {sensors[k]}</span>
            {[-1, 1].map((sign) => {
              const v = Math.abs(normal[k]) * sign
              return (
                <button key={v} aria-pressed={s[k] === v} onClick={() => change(k, v)}>
                  {degrees(v)}
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <div className="probe-conclusion">
        <span>{s.filter((x) => x < 0).length} 票低温</span>
        <b>表决 V = {sensor(s).v}</b>
      </div>
      <small>低于 0 ℃ 投 1。至少两票为 1 时表决通过，连续两拍通过才报警。切换章节会保留读数。</small>
    </section>
  )
}
function Reading({ n, s }: { n: number; s: Sample }) {
  const [forward, setForward] = useState(true),
    [conflict, setConflict] = useState(false),
    [count, setCount] = useState(16)
  const { signs, select, address, mux, steps, map, sum, math, short, load, cmp, branch, byte, v } = sensor(s)
  const [x, y] = s
  const cpu = '#/cpu/lw/' + token(s)
  switch (n) {
    case 1:
      return (
        <>
          <Flow
            nodes={[
              ['A 的位串', byte],
              ['无符号读法', x & 255],
              ['补码读法', degrees(x), true],
            ]}
          />
          <Table
            data={[
              ['探头', '补码字节', '扩展后的字', '内存由低到高'],
              ...s.map((x, k) => [sensors[k], hex(x, 2), hex(x), littleWord(x)]),
            ]}
          />
          <p className="reading-paragraph">
            {x < 0
              ? '最高位为 1，扩展时要在左侧补 24 个 1。若误补 0，程序会看到 ' + (x & 255) + ' ℃。'
              : '最高位为 0，左侧补零，符号扩展与零扩展在这组输入上恰好相同。'}
          </p>
        </>
      )
    case 2:
      return (
        <>
          <Flow
            nodes={[
              ['AB', signs[0] & signs[1]],
              ['AC', signs[0] & signs[2]],
              ['BC', signs[1] & signs[2]],
              ['三项取或', v, !!v],
            ]}
          />
          <div className="vote-grid" aria-label="多数表决真值表">
            {range(8).map((i) => {
              const result = vote(i >> 2, (i >> 1) & 1, i & 1)
              return (
                <div key={i} className={address === i ? 'selected' : ''}>
                  <span>{bits(i, 3)}</span>
                  <b>{result}</b>
                </div>
              )
            })}
          </div>
          <p className="reading-paragraph">
            上排是 ABC，下面是表决结果。当前选中 {bits(address, 3)}，共有 {signs.reduce((a, b) => a + b, 0)}{' '}
            票。若改用奇校验，输出会是 {signs[0] ^ signs[1] ^ signs[2]}。
          </p>
        </>
      )
    case 3:
      return (
        <>
          <div className="mux-live">
            <div>
              {mux.map((d, i) => (
                <div key={i} className={i === select ? 'chosen' : ''}>
                  <span>AB = {bits(i, 2)}</span>
                  <b>
                    D{i} ← {['0', 'C', 'C', '1'][i]}
                  </b>
                  <strong>{d}</strong>
                </div>
              ))}
            </div>
            <div className="mux-symbol">
              4 选 1<br />选 D{select}
            </div>
            <ArrowRight />
            <output>V = {mux[select]}</output>
          </div>
          <p className="reading-paragraph">
            A、B 选中 D{select}。
            {select === 1 || select === 2
              ? '这一端接 C，所以 C 一改变，输出就跟着变。'
              : '这一端接的是常数，单独拨动 C 改变不了表决。'}
          </p>
        </>
      )
    case 4:
      return (
        <>
          <Wave
            traces={[
              { name: '本次 V', levels: steps.map((t) => t.current) },
              { name: '旧 prev', levels: steps.map((t) => t.old) },
              { name: '新 alarm', levels: steps.map((t) => t.alarm), accent: true },
            ]}
            mark={2}
            caption="每一列代表一个采样沿。前两行读沿前的值，最后一行读沿后的值。"
          />
          <p className="reading-paragraph">
            复位后 prev 和 alarm 都为 0。第 3 拍旧 prev 为 1，当前 V 为 {v}，于是报警灯
            {v ? '第一次亮起，第 4 拍仍亮，第 5 拍熄灭' : '保持熄灭，孤立的第 2 拍没有触发报警'}。
          </p>
        </>
      )
    case 5:
      return (
        <>
          <Flow
            nodes={[
              ['地址 ABC', bits(address, 3)],
              ['INIT[' + address + ']', map.value],
              ['第三拍新 alarm', steps[2].alarm, !!steps[2].alarm],
            ]}
          />
          <div className="vote-grid">
            {range(8)
              .reverse()
              .map((i) => (
                <div key={i} className={i === address ? 'selected' : ''}>
                  <span>位 {i}</span>
                  <b>{map.rows[i][2]}</b>
                </div>
              ))}
          </div>
          <p className="reading-paragraph">
            设第 2 拍已通过表决，第 3 拍使用当前读数。a、b、c 接三个符号位。复位 rst
            在上升沿被采样，优先于两次正常更新。
          </p>
          <Code lang="Verilog · 表决与两拍确认" text={sensorRTL} />
        </>
      )
    case 6:
      return (
        <>
          <Flow
            nodes={[
              ['真实和', x + ' + (' + y + ') = ' + math],
              ['低八位', bits(sum.out, 8)],
              ['按补码读', short, true],
            ]}
          />
          <Table
            data={[
              ['检查', '结果', '怎样解释'],
              ['CF', String(sum.cf), sum.cf ? '无符号相加有第 9 位进位' : '无符号相加没有进位'],
              ['OF', String(sum.of), sum.of ? '补码超界，应先扩展' : '八位能表示真值'],
              ['九位补码', bits(math, 9), String(signed(math, 9))],
            ]}
          />
          <p className="reading-paragraph">
            这条诊断通路只计算 A+B。用于报警的 V 仍按三张票决定，本次为 {v}，不会因为和的符号改变而改变。
          </p>
        </>
      )
    case 7:
      return (
        <>
          <Flow
            nodes={[
              ['lw · x5', hex(load.wb)],
              ['slt · x7', cmp.wb],
              ['后继 PC', hex(branch.next, 4), true],
            ]}
          />
          <Code lang="RV32I · 从 0x1000 起" text={program} />
          <p className="reading-paragraph">
            第三条在 0x1008。x7 为 {cmp.wb}，所以
            {branch.taken ? '加 8 跳到 0x1010' : '不跳转，继续执行 0x100C'}。这一段只计算 A 的一票，还没有对
            B、C 表决。
          </p>
          <a className="action no-print" href={cpu}>
            用当前 A 在 3D CPU 里看取数 →
          </a>
        </>
      )
    case 8: {
      const p = schedule(forward)
      return (
        <>
          <div className="probe-select no-print" role="group" aria-label="转发策略">
            <button aria-pressed={forward} onClick={() => setForward(true)}>
              有转发
            </button>
            <button aria-pressed={!forward} onClick={() => setForward(false)}>
              无转发
            </button>
          </div>
          <div className="timing-table">
            <Table
              stages
              data={[
                ['周期', ...range(p.cycles).map((k) => String(k + 1))],
                ...p.rows.map(([instruction, ...rest]) => [instruction.split(' ')[0], ...rest]),
              ]}
            />
          </div>
          <p className="reading-paragraph">
            {forward ? '有转发' : '无转发'}时，slt 在第 {p.path[1].ex} 拍进入 EX，三条指令一共花 {p.cycles}{' '}
            拍，数据依赖造成 {p.stalls} 拍停顿。分支比较的目标是 x7 是否非零，这次
            {branch.taken ? '会' : '不会'}跳转。
          </p>
          <div className="flex-wrap no-print">
            <a href="#/lesson/8.5/lab-8.5">换一段程序试验</a>
            <a href={cpu}>在 3D CPU 看同一读数 →</a>
          </div>
        </>
      )
    }
    case 9: {
      const r = bufferAccess(conflict)
      return (
        <>
          <div className="probe-select no-print" role="group" aria-label="缓存访问序列">
            <button aria-pressed={!conflict} onClick={() => setConflict(false)}>
              顺序读 A、B、C
            </button>
            <button aria-pressed={conflict} onClick={() => setConflict(true)}>
              再读 0570H 和 A
            </button>
          </div>
          <Table
            data={[
              ['内容', '虚拟地址', '物理地址', '组', '标记', '结果'],
              ...r.rows.map((row, i) => [
                ['A', 'B', 'C', '插入', 'A'][i],
                i === 3 ? '—' : hex(r.virtual[i % 4], 4),
                String(row[1]),
                String(row[3]),
                hex(Number(row[4]), 2),
                String(row[6]),
              ]),
            ]}
          />
          <p className="reading-paragraph">
            共 {r.rows.length} 次访问，命中 {r.hits} 次。
            {conflict
              ? '插入块的标记为 15H，挤掉了同组原来的 14H。最后再读 A 得重新加载。'
              : '第一次访问装入整块，B、C 所在的偏移 4 和 8 都在块里。'}
            只改温度会改变字节内容，访问地址保持相同。
          </p>
        </>
      )
    }
    case 10: {
      const t = batch(count)
      return (
        <>
          <div className="probe-select no-print" role="group" aria-label="每批采样组数">
            {[1, 4, 16, 64].map((k) => (
              <button aria-pressed={k === count} key={k} onClick={() => setCount(k)}>
                {k} 组
              </button>
            ))}
          </div>
          <Flow
            nodes={[
              ['每批 ' + count + ' 组', t.bytes + ' B'],
              ['每秒完成通知', t.notices + ' 次'],
              ['首组等满一批', +t.waitMs.toFixed(3) + ' ms', true],
            ]}
          />
          <div className="byte-strip">
            {s.map((v, k) => (
              <span key={k}>
                <b>{sensors[k]}</b>
                {littleWord(v)}
              </span>
            ))}
          </div>
          <p className="reading-paragraph">
            上面的 12 字节是本次一组数据的内存顺序。每秒搬运 {t.rate} B。第一组到最后一组之间有 {count - 1}{' '}
            个采样间隔，等待时间还未计入 DMA 传输、排队和中断处理。
          </p>
        </>
      )
    }
  }
}
export function Story({ n, code }: { n: number; code?: string }) {
  const [s, set] = useState<Sample>(() => getSample(code))
  const share = useSampleAddress()
  function update(next: Sample) {
    set(next)
    share('#/story/' + n + '/' + token(next))
  }
  const c = chapters[n - 1],
    g = guides[n - 1]
  const url = (i: number) => '#/story/' + i + '/' + token(s)
  return (
    <Page title="三只探头的低温报警器" wide actions={<PrintButton />}>
      <nav aria-label="全书串讲" className="story-nav no-print">
        {['补码', '逻辑', '选路', '采样', 'FPGA', '加法', '指令', '流水线', '内存', 'I/O'].map((word, k) => (
          <a key={k} href={url(k + 1)} title={guides[k].name} aria-current={n === k + 1 ? 'step' : undefined}>
            {k + 1} {word}
          </a>
        ))}
      </nav>
      <div className="story-layout">
        <div className="story-sidebar">
          <Samples s={s} update={update} />
          <a className="story-directory no-print" href="#/map">
            <Route />
            再看四条跨章路线
          </a>
        </div>
        <div className="story-article">
          <div className="spread">
            <span className="story-id">
              第 {n} 章 · {c.title}
            </span>
            <Source tag="supplement" />
          </div>
          <h2>{g.name}</h2>
          <p className="reading-paragraph story-q">{g.question}</p>
          <p className="reading-paragraph">
            <Text>{g.setup}</Text>
          </p>
          <div className={'story-sim' + ([1, 2, 10].includes(n) ? ' parallel-view' : '')} aria-live="polite">
            <Reading n={n} s={s} />
          </div>
          <p className="reading-paragraph">
            <Text>{g.insight}</Text>
          </p>
          <p className="reading-paragraph">
            <b>动手验证</b>　<Text>{g.change}</Text>
          </p>
          <nav className="story-next no-print" aria-label="带着读数切换章节">
            {n > 1 ? (
              <a href={url(n - 1)}>
                <ChevronLeft />
                上章 · {guides[n - 2].name}
              </a>
            ) : (
              <span />
            )}
            <a href={url((n % 10) + 1)}>
              {n === 10 ? '带着数据回到开头' : '下章 · ' + guides[n].name}
              <ChevronRight />
            </a>
          </nav>
          <Memory n={n} link={false} />
          <div className="back-topics no-print">
            <h3>回到本章讲义</h3>
            {c.sections.map((item) => (
              <a key={item.id} href={unitLink(item.id, 'understand')}>
                {label(item)}
                <ArrowRight />
              </a>
            ))}
            <a href={'#/sheets/' + n}>
              解题方法与易错点
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </Page>
  )
}
