import { useEffect, useState, useSyncExternalStore } from 'react'
import { RotateCcw, X, ChevronRight, ChevronLeft, MousePointerClick, PanelRightOpen } from 'lucide-react'
import { figureLink, figures } from '../figures'
import { initial, type Model } from '../figures/spec'
import { unitLink } from '../content/catalog'
import { gray } from '../core/algorithms/logic'
import { bits } from '../core/algorithms/base'
import type { Lesson } from '../content/types'
import { Text } from './Common'
import { BitSwitches, Flow, Wave } from './Diagrams'
import './figure.css'
const media = () => matchMedia('(min-width: 961px)')
function widthChange(fn: () => void) {
  const q = media()
  q.addEventListener('change', fn)
  return () => q.removeEventListener('change', fn)
}
export const useDock = () => useSyncExternalStore(widthChange, () => media().matches)
const cpuTargets: Record<string, string> = {
  '1.1.1': 'lw',
  '1.1.2': 'lw',
  '3.2.2': 'add',
  '4.4.2': 'add',
  '6.1.3': 'blt',
  '6.1.4': 'slt',
  '7.1': 'add',
  '7.2.1': 'lw',
  '7.2.3': 'blt',
  '7.3.1': 'add',
  '7.3.2': 'lw',
  '7.3.3': 'jal',
  '8.1.1': 'lw',
  '8.1.2': 'add',
  '8.1.3': 'sw',
  '8.2.1': 'jal',
  '8.2.2': 'jal',
  '8.2.3': 'sw',
  '8.2.4': 'lw',
  '8.5.2': 'lw',
  '9.3.2': 'lw',
}
export function FigureEntry({
  id,
  active = false,
  short = false,
}: {
  id: string
  active?: boolean
  short?: boolean
}) {
  if (!figures[id]) return null
  return (
    <a className={'figure-entry no-print' + (active ? ' active' : '')} href={figureLink(id)}>
      <PanelRightOpen />
      {short ? '动手试 · ' : '交互图解 · '}
      {figures[id].name}
    </a>
  )
}
function Kmap({
  value,
  model,
  update,
}: {
  value: number
  model: NonNullable<Model['kmap']>
  update: (v: number) => void
}) {
  const { cells, covers } = model
  const cycle = (i: number) => {
    const old = cells[i],
      next =
        old === '1'
          ? value & ~(1 << i)
          : old === '0'
            ? value | (1 << (i + 16))
            : (value & ~(1 << (i + 16))) | (1 << i)
    update(next >>> 0)
  }
  return (
    <div className="map-4x4">
      {[model.book ? 'YZ＼WX' : 'AB＼CD', ...gray.map((i) => bits(i, 2))].map((k) => (
        <span key={k}>{k}</span>
      ))}
      {gray.map((r) => (
        <div key={r} className="map-line">
          <span>{bits(r, 2)}</span>
          {gray.map((c) => {
            const i = model.book ? 4 * c + r : 4 * r + c,
              groups = covers.map((members, j) => (members.includes(i) ? j + 1 : 0)).filter(Boolean)
            return (
              <button
                key={i}
                className={groups.length ? 'covered' : ''}
                data-bit={i}
                data-groups={groups.join('·')}
                aria-label={
                  i + ' 号格，当前 ' + cells[i] + (groups.length ? '，属于圈 ' + groups.join(' 和 ') : '')
                }
                onClick={() => cycle(i)}
              >
                <b>{cells[i]}</b>
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
function Results({ m }: { m: Model }) {
  const largest = Math.max(...(m.bars?.map((r) => r[1]) || []), 0) || 1
  return (
    <>
      {m.flow && <Flow nodes={m.flow} />}
      {m.traces && (
        <Wave
          traces={m.traces}
          times={m.times}
          mark={m.mark}
          caption={m.traces.map((t) => t.name).join(' · ')}
        />
      )}
      {m.values && (
        <div className="figure-values">
          {m.values.map(([k, v, em], i) => (
            <div key={i} className={em ? 'emph' : ''}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
      )}
      {m.bars && (
        <div className="figure-bars">
          {m.bars.map(([k, v, u], i) => (
            <div key={i}>
              <span>{k}</span>
              <div>
                <i style={{ width: (100 * v) / largest + '%' }} />
              </div>
              <strong>
                {v}
                {u}
              </strong>
            </div>
          ))}
        </div>
      )}
      {m.code && (
        <pre className="figure-code" tabIndex={0}>
          <code>{m.code}</code>
        </pre>
      )}
      {m.grid && (
        <div
          className="table-scroll figure-grid"
          tabIndex={0}
          role="region"
          aria-label={m.grid[0].join('、')}
        >
          <table>
            <thead>
              <tr>
                {m.grid[0].map((h, i) => (
                  <th scope="col" key={i} className={i === m.highlightCol ? 'executing' : undefined}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {m.grid.slice(1).map((row, i) => (
                <tr key={i} className={i === m.highlight ? 'live-row' : ''}>
                  {row.map((v, j) => (
                    <td
                      key={j}
                      className={
                        v === '停' || v === '等'
                          ? 'stalled'
                          : v === 'EX' || j === m.highlightCol
                            ? 'executing'
                            : ''
                      }
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="figure-answer" role="status">
        <p className="reading-paragraph">
          <Text>{m.note}</Text>
        </p>
      </div>
    </>
  )
}
export function FigurePanel({ s, id }: { s: Lesson; id: string }) {
  const spec = figures[id],
    i = s.topics.findIndex((t) => t.id === id)
  const [args, change] = useState(() => initial(spec))
  const set = (k: number, v: number) => change((xs) => xs.map((x, j) => (j === k ? v : x)))
  const m = spec.run(...args)
  const close = unitLink(s.id, 't-' + id)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('dialog[open]'))
        location.hash = close
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [close])
  return (
    <aside
      className="figure-panel no-print"
      aria-label={'随堂交互图解 · ' + spec.name}
      tabIndex={-1}
      data-figure={id}
    >
      <div className="figure-top">
        <span>
          <MousePointerClick />
          {id} · <span className="figure-kind">交互图解</span>
          <span className="compact-name">{spec.name}</span>
        </span>
        <div>
          <button className="plain" onClick={() => change(initial(spec))}>
            <RotateCcw />
            复位
          </button>
          <a
            className="icon-btn"
            aria-keyshortcuts="Escape"
            aria-label="关闭交互图解"
            title="关闭交互图解 (Esc)"
            href={close}
          >
            <X />
          </a>
        </div>
      </div>
      <div className="figure-body">
        <h2>{spec.name}</h2>
        <p className="reading-paragraph">{spec.prompt}</p>
        <div className="figure-ctrl">
          {spec.controls.map((c, k) => {
            const val = args[k],
              setValue = (v: number) => set(k, v)
            if (c.kind === 'map') return <Kmap key={k} value={val} update={setValue} model={m.kmap!} />
            if (c.kind === 'bits')
              return (
                <div key={k} className="figure-bits">
                  <span>{c.name}</span>
                  <BitSwitches value={val} width={c.width!} label={c.name} change={setValue} />
                </div>
              )
            if (c.kind === 'select')
              return (
                <div key={k} className="figure-select" role="group" aria-label={c.name}>
                  <span>{c.name}</span>
                  <div>
                    {c.choices!.map((choice, j) => (
                      <button key={j} aria-pressed={val === j} onClick={() => setValue(j)}>
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
              )
            return (
              <label key={k}>
                <span>{c.name}</span>
                <input
                  aria-label={c.name}
                  type="range"
                  min={c.min}
                  max={c.max}
                  step={1}
                  value={val}
                  aria-valuetext={val + (c.unit || '')}
                  onChange={(e) => setValue(+e.target.value)}
                />
                <output>
                  {val}
                  {c.unit}
                </output>
              </label>
            )
          })}
        </div>
        <div className="figure-result">
          <Results m={m} />
        </div>
        <div className="figure-links">
          {cpuTargets[id] && <a href={'#/cpu/' + cpuTargets[id]}>在 3D CPU 里看 {cpuTargets[id]} →</a>}
          <a href={unitLink(s.id, 'lab-' + s.id)}>本节完整实验 →</a>
          <a href={unitLink(s.id, 'understand')}>读讲解与变式 →</a>
        </div>
      </div>
      {s.topics.length > 1 && (
        <nav aria-label="本节图解切换" className="figure-nav">
          {[-1, 1].map((dir) => {
            const t = s.topics[i + dir]
            return t && figures[t.id] ? (
              <a key={dir} href={figureLink(t.id)} title={(dir < 0 ? '上一幅 · ' : '下一幅 · ') + t.title}>
                {dir < 0 && <ChevronLeft />}
                <span>
                  <Text>{t.title}</Text>
                </span>
                {dir > 0 && <ChevronRight />}
              </a>
            ) : (
              <span key={dir} />
            )
          })}
        </nav>
      )}
    </aside>
  )
}
export function NearbyFigures({ s }: { s: Lesson }) {
  return (
    <div className="figure-list">
      {s.topics.map(
        (t) =>
          figures[t.id] && (
            <a key={t.id} href={figureLink(t.id)}>
              <PanelRightOpen />
              {t.id} · {figures[t.id].name}
            </a>
          ),
      )}
    </div>
  )
}
