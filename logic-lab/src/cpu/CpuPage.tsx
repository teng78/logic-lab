import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  Minus,
  RotateCcw,
  Map as PlanIcon,
} from 'lucide-react'
import { Page, Out, Table, PrintButton } from '../ui/Common'
import { unitLink, sectionById } from '../content/catalog'
import { getSample, token } from '../core/sensor'
import { useSampleAddress } from '../ui/navigation'
import {
  allNets,
  cpuTrace,
  cpuUnits,
  demos,
  instructions,
  nets,
  placement,
  units,
  type Net,
  type Unit,
  type Demo,
} from './model'
import { points, signalColor } from './wiring'
import type { buildBoard } from './board'
import './cpu.css'

type Board = NonNullable<ReturnType<typeof buildBoard>>
function Plan({ wires }: { wires: Net[] }) {
  return (
    <svg className="cpu-plan" aria-hidden="true" viewBox="-8 -6 16 12" preserveAspectRatio="none">
      <defs>
        {['#36f6d0', '#ffbc63'].map((color, i) => (
          <marker
            key={i}
            id={'pointer' + i}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="4"
            markerHeight="4"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10Z" fill={color} />
          </marker>
        ))}
      </defs>
      {allNets.map((k) => (
        <polyline key={k} fill="none" points={points(k).join(' ')} stroke="#424b74" strokeWidth=".057" />
      ))}
      {wires.map((k) => {
        const path = points(k),
          last = path.at(-1)!,
          prev = path.at(-2)!
        path[path.length - 1] = [
          last[0] + Math.sign(prev[0] - last[0]) * 1.54,
          last[1] + Math.sign(prev[1] - last[1]) * 1.07,
        ]
        return (
          <polyline
            key={k}
            fill="none"
            points={path.join(' ')}
            stroke={signalColor(k)}
            strokeWidth=".13"
            markerEnd={signalColor(k) === '#36f6d0' ? 'url(#pointer0)' : 'url(#pointer1)'}
          />
        )
      })}
    </svg>
  )
}

function View({ wires, focus, select }: { wires: Net[]; focus: Unit; select: (id: Unit) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    labels = useRef(new Map<Unit, HTMLElement>()),
    board = useRef<Board | null>(null)
  const [mode, set] = useState<'loading' | 'flat' | '3d' | 'unavailable'>('loading')
  const flat = mode !== '3d'
  const active = [...new Set(wires.flatMap((k) => [...nets[k]]))]
  const pick = useRef(select)
  useEffect(() => {
    pick.current = select
  }, [select])
  useEffect(() => {
    const el = canvas.current!
    let canceled = false
    const fallback = () => {
      if (!canceled) set('unavailable')
    }
    function lost(e: Event) {
      e.preventDefault()
      fallback()
    }
    el.addEventListener('webglcontextlost', lost)
    import('./board')
      .then(({ buildBoard }) => {
        if (canceled) return
        const api = buildBoard(el, labels.current, (u) => pick.current(u))
        if (api) {
          board.current = api
          set('3d')
        } else fallback()
      })
      .catch(fallback)
    return () => {
      canceled = true
      el.removeEventListener('webglcontextlost', lost)
      board.current?.dispose()
      board.current = null
    }
  }, [])
  useLayoutEffect(() => {
    if (!flat) board.current?.update(active, focus, wires)
  }, [mode, focus, wires])
  return (
    <div className="cpu-screen no-print" data-mode={mode}>
      <div className="cpu-tools">
        <button
          disabled={mode === 'unavailable' || mode === 'loading'}
          onClick={() => set(flat ? '3d' : 'flat')}
        >
          {flat ? <Box /> : <PlanIcon />}
          {mode === 'loading'
            ? '正在载入 3D'
            : mode === 'unavailable'
              ? '平面视图'
              : flat
                ? '转到 3D'
                : '切到平面'}
        </button>
        {!flat && (
          <>
            <button aria-label="缩小模型" onClick={() => board.current?.zoom(-0.12)}>
              <Minus />
            </button>
            <button aria-label="放大模型" onClick={() => board.current?.zoom(0.12)}>
              <Plus />
            </button>
            <button onClick={() => board.current?.reset()}>
              <RotateCcw /> 复位视角
            </button>
          </>
        )}
      </div>
      <div className="cpu-stage" role="group" aria-label="点选 CPU 部件">
        <canvas ref={canvas} aria-hidden="true" hidden={flat} />
        {flat && <Plan wires={wires} />}
        {units.map((u) => {
          const [x, z] = placement[u],
            [short, title] = cpuUnits[u]
          return (
            <button
              key={u}
              type="button"
              className={'unit-label' + (active.includes(u) ? ' flowing' : '')}
              aria-pressed={focus === u}
              style={flat ? { left: ((x + 8) / 16) * 100 + '%', top: ((z + 6) / 12) * 100 + '%' } : undefined}
              data-unit={u}
              aria-label={short + ' ' + title}
              ref={(el) => {
                if (el) labels.current.set(u, el)
                else labels.current.delete(u)
              }}
              onClick={() => select(u)}
            >
              <b>{short}</b>
              <span>{title}</span>
            </button>
          )
        })}
      </div>
      <div className="cpu-caption">
        <span>数据与地址</span>
        <span>控制</span>
        <small>
          {mode === 'unavailable'
            ? '设备未启用 3D，仍可点选部件'
            : flat
              ? '点选部件查看用途'
              : '拖动旋转 · 点选部件'}
          <span className="keys-hint"> · ← → 分步</span>
        </small>
      </div>
    </div>
  )
}

export function CpuPage({ op, sample }: { op?: string; sample?: string }) {
  const start = demos.find((v) => v === op) || 'lw'
  const [kind, choose] = useState<Demo>(start)
  const [initial, b, c] = getSample(sample)
  const [temp, change] = useState(initial)
  const share = useSampleAddress()
  const link = (op: Demo, value: number) => '#/cpu/' + op + '/' + token([value, b, c])
  const [index, move] = useState(0),
    [playing, play] = useState(false)
  const [selected, select] = useState<Unit>()
  const sim = useMemo(() => cpuTrace(kind, temp), [kind, temp])
  const phase = sim.phases[index],
    last = sim.phases.length - 1
  const focus = selected || phase.focus,
    [short, title, description, ref] = cpuUnits[focus]
  const lesson = sectionById.get(ref)!
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => {
      if (index < last) {
        select(undefined)
        move(index + 1)
      } else play(false)
    }, 3800)
    return () => window.clearTimeout(id)
  }, [index, last, playing])
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        e.shiftKey ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.isComposing ||
        document.querySelector('dialog[open]')
      )
        return
      if ((e.target as Element)?.closest?.('input,select,textarea,a,[contenteditable]')) return
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault()
      play(false)
      select(undefined)
      move((i) => Math.max(0, Math.min(last, i + (e.key === 'ArrowLeft' ? -1 : 1))))
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [last])
  function to(i: number) {
    play(false)
    move(i)
    select(undefined)
  }
  function toggle() {
    if (!playing && index === last) move(0)
    select(undefined)
    play(!playing)
  }
  function inspect(u: Unit) {
    play(false)
    select(u)
  }
  return (
    <Page wide title="3D CPU 数据通路" back={['#/labs', '互动实验']} actions={<PrintButton />}>
      <div className="cpu-intro">
        <span>RV32I · 单条指令</span>五步拆开看一次执行。单周期实现中，这些动作可以在同一拍内完成。
      </div>
      <div className="cpu-picker no-print">
        <div role="group" aria-label="选择指令">
          {demos.map((k) => (
            <button
              key={k}
              aria-pressed={k === kind}
              onClick={() => {
                choose(k)
                share(link(k, temp))
                to(0)
              }}
            >
              <b>{k}</b>
              {instructions[k][0]}
            </button>
          ))}
        </div>
        <label>
          探头 A{' '}
          <input
            type="range"
            min="-128"
            max="127"
            value={temp}
            onChange={(e) => {
              play(false)
              change(+e.target.value)
              share(link(kind, +e.target.value))
            }}
          />
          <output>{temp} ℃</output>
        </label>
      </div>
      <div className="cpu-workbench">
        <div className="cpu-left">
          <View wires={phase.wires} focus={focus} select={inspect} />
          <div className="cpu-mobile-info no-print">
            {selected ? short + ' · ' + title + '　' + sim.values[selected] : phase.flow}
          </div>
          <div className="cpu-steps no-print">
            <div role="group" aria-label="执行过程">
              {sim.phases.map((ph, i) => (
                <button key={i} aria-pressed={i === index} onClick={() => to(i)}>
                  {i + 1} {ph.name}
                </button>
              ))}
            </div>
            <div>
              <button
                className="plain"
                aria-keyshortcuts="ArrowLeft"
                disabled={index === 0}
                onClick={() => to(index - 1)}
              >
                <ChevronLeft />
                上一步
              </button>
              <button className="primary" onClick={toggle}>
                {playing ? <Pause /> : <Play />}
                {playing ? '暂停' : index === last ? '重新播放' : '自动播放'}
              </button>
              <button
                className="plain"
                aria-keyshortcuts="ArrowRight"
                disabled={index === last}
                onClick={() => to(index + 1)}
              >
                下一步
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
        <section className="cpu-detail">
          <div aria-live="polite" aria-atomic="true">
            <div className="cpu-ins">
              <code>{instructions[kind][1]}</code> <span>{sim.word}</span>
            </div>
            <div className="cpu-count">
              第 {index + 1} / {last + 1} 步　{phase.name}
            </div>
            <h2>{phase.title}</h2>
            <div className="cpu-flow">{phase.flow}</div>
            <p className="reading-paragraph">{phase.text}</p>
          </div>
          <div className="cpu-probe" aria-live="polite">
            <h3>
              {short} · {title}
            </h3>
            <strong>{sim.values[focus]}</strong>
            <p className="reading-paragraph">{description}</p>
            <a href={unitLink(ref)}>
              {ref} {lesson.title} →
            </a>
          </div>
        </section>
      </div>
      <div className="cpu-notes">
        <section>
          <h2>先改一个量，再追一根线</h2>
          <p className="reading-paragraph">
            选取数，拖动读数，观察第三步算出的地址和第四步读出的内容。再选分支，把 −1 改成 0，预测下一条 PC
            会从 0x100C 变到哪里。选跳转时，对照写回口和 PC，找出两个不同的加法结果。
          </p>
          <p className="reading-paragraph">
            每次单独演示一条指令，初始 PC 为 0x1000，x6 为 0x1230，x8 为 4。内存首字保存 A
            的符号扩展值。除取数时 x5 初值为 0 外，其他示例预先把 A 放入
            x5。点选部件看到的是该指令执行期间的值，连线只画关键路径，板上位置仅作示意。
          </p>
          <div className="flex-wrap no-print">
            <a href={'#/story/7/' + token([temp, b, c])}>带读数看第 7 章串讲</a>
            <a href="#/lesson/8.2/lab-8.2">自己输入指令</a>
            <a href="#/lesson/8.5/lab-8.5">继续看流水线</a>
          </div>
        </section>
        <section>
          <h2>本条指令的控制信号</h2>
          <Table data={[['信号', '取值', '用途'], ...sim.rows.map((r) => r.map(String))]} />
        </section>
      </div>
      <div className="cpu-print">
        <h2>输入为 {temp} ℃ 时的五步推演</h2>
        {sim.phases.map((p) => (
          <div key={p.name}>
            <h3>
              {p.name} · {p.flow}
            </h3>
            <p className="reading-paragraph">{p.text}</p>
          </div>
        ))}
      </div>
      <div className="cpu-credit">
        三维部件改编自{' '}
        <Out href="https://github.com/zym9863/CPU-Internal-Roaming-and-Instruction-Execution-Visual-Simulator/tree/08c747ac57869080103c632f54a962fa0c2764c7">
          zym 的 CPU 模拟器
        </Out>
        ，用 <Out href="https://github.com/mrdoob/three.js">Three.js</Out> 绘制。本站按 RV32I
        重新设计连线与执行过程。<Out href="./cpu-licenses.txt">许可与署名</Out>
      </div>
    </Page>
  )
}
