import { useId, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, FlaskConical } from 'lucide-react'
import { bits, flip, integer, range } from '../core/algorithms/base'
import { gray, type Cube, type Gate } from '../core/algorithms/logic'
import { evaluate } from './algoRegistry'
import { FloatBits } from './BitFields'
import { Transition } from './Transition'
import {
  defaults,
  type Field,
  type LabSpec,
  type LabTable,
  type Param,
  type Reading,
  type Wave,
} from './types'

function Karnaugh({ value, change, cover }: { value: string; change: (v: string) => void; cover: Cube[] }) {
  const [selected, setSelected] = useState<number | null>(null)
  const current = cover.find((c) => c.mask === selected)
  const style = (i: number) => ({ '--group': String((i * 77 + 252) % 360) }) as CSSProperties
  return (
    <div className="k-map">
      <div className="k-cells">
        <strong>AB＼CD</strong>
        {gray.map((i) => (
          <b key={i}>{bits(i, 2)}</b>
        ))}
        {gray.map((r) => (
          <div className="k-row" key={r}>
            <b>{bits(r, 2)}</b>
            {gray.map((c) => {
              const k = r * 4 + c,
                active = current ? current.list.includes(k) : value[k] === '1'
              const step = () => {
                setSelected(null)
                change(
                  value.slice(0, k) +
                    ({ 0: '1', 1: 'X', X: '0' } as Record<string, string>)[value[k]] +
                    value.slice(k + 1),
                )
              }
              return (
                <button
                  key={k}
                  aria-label={`m${k} ${value[k]}`}
                  aria-description="点击可切换格子的值"
                  onClick={step}
                  className={(active ? 'selected ' : '') + (value[k] === 'X' ? 'dc' : '')}
                  style={current ? style(cover.indexOf(current)) : undefined}
                >
                  <small>m{k}</small> {value[k]}
                  <span className="group-dots">
                    {cover.map((cg, i) => cg.list.includes(k) && <i style={style(i)} key={cg.mask} />)}
                  </span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <div className="groups">
        <b>圈组选取</b>
        <div className="flex-wrap">
          {cover.map((cg, i) => (
            <button
              className="groupbtn"
              aria-pressed={cg.mask === selected}
              style={style(i)}
              key={cg.mask}
              onClick={() => setSelected(cg === current ? null : cg.mask)}
            >
              <i />
              {cg.term}
            </button>
          ))}
        </div>
        <p>
          {current
            ? '组内相同位为 ' + current.pattern + '，横线表示消去的变量。'
            : cover.length
              ? '选择一项查看对应圈组。一个格子可属于多个组。'
              : '没有必须覆盖的 1。'}
        </p>
      </div>
    </div>
  )
}

function Input({
  field: f,
  value: v,
  set,
  cover,
}: {
  field: Field
  value: string
  set: (v: string) => void
  cover: Cube[]
}) {
  const id = useId()
  if (f.type === 'map') return <Karnaugh value={v} change={set} cover={cover} />
  if (f.type === 'switch')
    return (
      <button
        type="button"
        role="switch"
        aria-checked={v === '1'}
        aria-label={f.label + ' ' + v}
        className="switch"
        onClick={() => set(v === '1' ? '0' : '1')}
      >
        <span>{f.label}</span>
        <i />
        <b>{v}</b>
      </button>
    )
  if (f.type === 'bits' || f.type === 'byte') {
    let data = v
    const byte = f.type === 'byte'
    if (byte) {
      try {
        data = bits(integer(v, 0, 255), 8)
      } catch {
        data = '????????'
      }
    }
    return (
      <div className="bit-field">
        <div className="spread">
          <label htmlFor={byte ? id : undefined}>{f.label}</label>
          {byte && (
            <input
              className="byte-input"
              id={id}
              value={v}
              inputMode="text"
              onChange={(e) => set(e.target.value)}
              aria-label={f.label + ' 数值'}
            />
          )}
        </div>
        <div className="bitrow" role="group" aria-label={f.label}>
          {[...data].map((b, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={b === '1'}
              aria-label={f.label + (byte ? ' 位 ' + (7 - i) : ' 第 ' + (i + 1) + ' 格') + '，值 ' + b}
              className={'bit ' + (b === '1' ? 'on' : '')}
              disabled={b === '?'}
              onClick={() =>
                set(
                  byte
                    ? String(flip(Number(v), 7 - i))
                    : data.slice(0, i) + (b === '1' ? 0 : 1) + data.slice(i + 1),
                )
              }
            >
              {b}
            </button>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className={'lab-field ' + (f.type === 'code' || f.type === 'float' ? 'full' : '')}>
      <label htmlFor={id}>
        {f.label}
        {f.type === 'number' && (
          <span className="bounds">
            {f.min}…{f.max}
          </span>
        )}
      </label>
      {f.type === 'select' ? (
        <select id={id} value={v} onChange={(e) => set(e.target.value)}>
          {f.options?.map(([k, name]) => (
            <option key={k} value={k}>
              {name}
            </option>
          ))}
        </select>
      ) : f.type === 'code' ? (
        <textarea
          id={id}
          value={v}
          spellCheck={false}
          rows={Math.min(9, Math.max(3, v.split('\n').length))}
          onChange={(e) => set(e.target.value)}
          maxLength={1200}
        />
      ) : (
        <input
          id={id}
          value={v}
          maxLength={512}
          type={f.type === 'number' ? 'number' : 'text'}
          min={f.min}
          max={f.max}
          spellCheck="false"
          onChange={(e) => set(e.target.value)}
        />
      )}
      {f.type === 'float' && <FloatBits raw={v} set={set} />}
    </div>
  )
}
function Waves({ waves }: { waves: Wave[] }) {
  const n = waves[0].values.length,
    w = 32 * n,
    h = waves.length * 41
  return (
    <div className="wave-scroll" tabIndex={0} role="region" aria-label="时序波形，可水平滚动">
      <svg
        className="waves"
        role="img"
        aria-label={waves.map((r) => r.label + ' ' + r.values.join('')).join('，')}
        viewBox={`0 0 ${w + 97} ${h + 36}`}
        style={{ minWidth: Math.min(w + 97, n * 23 + 90) }}
      >
        <g transform="translate(86 22)">
          {range(n + 1).map((i) => (
            <g key={i} transform={`translate(${i * 32} 0)`}>
              <path d={`M0 0V${h}`} stroke="var(--line)" strokeDasharray="3 3" />
              {i < n && (
                <text x={16} y={-5} textAnchor="middle" className="wave-tick">
                  {i}
                </text>
              )}
            </g>
          ))}
          {waves.map(({ label, values }, j) => (
            <g key={j} transform={`translate(0 ${j * 41 + 7})`}>
              <text x="-12" y="17" textAnchor="end">
                {label}
              </text>
              {values.map((b, k) =>
                b ? (
                  <rect
                    key={k}
                    x={k * 32}
                    y={1}
                    width={32}
                    height={25}
                    fill={j === 0 ? 'var(--soft)' : 'var(--tint)'}
                  />
                ) : null,
              )}
              <path
                d={
                  'M0 ' +
                  (values[0] ? 1 : 26) +
                  values.map((b, i) => 'V' + (b ? 1 : 26) + 'H' + 32 * (i + 1)).join(' ')
                }
                stroke={j === 0 ? 'var(--ink)' : 'var(--accent)'}
                fill="none"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
function DataTable({ table: t }: { table: LabTable }) {
  const [position, set] = useState(t.transition ? 0 : -1)
  const pos = Math.min(position, t.rows.length - 1)
  const refs = useRef<(HTMLTableRowElement | null)[]>([])
  const to = (i: number) => {
    set(i)
    if (i >= 0) refs.current[i]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  const pipeline = t.head[0] === '指令' && t.head[1] === '1'
  return (
    <div className="trace-box">
      {t.transition && pos >= 0 && <Transition info={t.transition} step={Math.max(pos, 0)} />}
      {t.trace && (
        <div className="trace-control no-print">
          <button className="icon-btn" aria-label="上一步" disabled={pos <= 0} onClick={() => to(pos - 1)}>
            <ArrowLeft />
          </button>
          <input
            type="range"
            aria-label="逐步跟踪"
            min={0}
            max={t.rows.length}
            value={pos + 1}
            onChange={(e) => to(+e.target.value - 1)}
          />
          <span>{pos === -1 ? '共 ' + t.rows.length + ' 行' : pos + 1 + ' / ' + t.rows.length}</span>
          <button
            className="icon-btn"
            aria-label="下一步"
            disabled={pos >= t.rows.length - 1}
            onClick={() => to(pos + 1)}
          >
            <ArrowRight />
          </button>
          <button className="plain" onClick={() => to(-1)}>
            全表
          </button>
        </div>
      )}
      <div
        className={'table-scroll' + (t.trace ? ' trace' : '')}
        tabIndex={0}
        role="region"
        aria-label={t.caption || '实验计算表'}
      >
        <table className={pipeline ? 'pipeline' : ''}>
          {t.caption && <caption>{t.caption}</caption>}
          <thead>
            <tr>
              {t.head.map((c, i) => (
                <th scope="col" key={i}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, j) => (
              <tr
                key={j}
                ref={(el) => {
                  refs.current[j] = el
                }}
                className={
                  j === (pos >= 0 ? pos : t.active) ? 'highlight' : pos >= 0 && j > pos ? 'later' : ''
                }
              >
                {r.map((cell, k) => (
                  <td
                    key={k}
                    data-cell={
                      pipeline || cell === '命中' || cell === '缺失' || cell === '误判' ? cell : undefined
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
function GateDiagram({ name, a, b, y }: { name: Gate; a: number; b: number; y: number }) {
  const and = name === 'AND' || name === 'NAND',
    x = name.includes('X'),
    inv = ['NOR', 'NAND', 'XNOR'].includes(name)
  const color = (v: number) => (v ? 'var(--accent)' : 'var(--muted)')
  return (
    <svg viewBox="0 0 360 115" className="gate-diagram" role="img" aria-label={name + ' 逻辑门输出 ' + y}>
      <g fill="none" strokeWidth="3">
        <path d="M65 35H145" stroke={color(a)} />
        <path d="M65 80H145" stroke={color(b)} />
        <path d="M237 58H299" stroke={color(y)} />
        <path
          d={
            and
              ? 'M118 15H195A43 43 0 0 1 195 101H118Z'
              : 'M117 15Q151 58 117 101Q205 101 238 58Q205 15 117 15Z'
          }
          stroke="var(--accent)"
          fill="var(--tint)"
        />
        {x && <path d="M104 15Q138 58 104 101" stroke="var(--accent)" />}
        {inv && <circle cx="245" cy="58" r="7" stroke="var(--accent)" fill="var(--surface)" />}
      </g>
      <text x="8" y="40" fill={color(a)}>
        A = {a}
      </text>
      <text x="8" y="85" fill={color(b)}>
        B = {b}
      </text>
      <text x="176" y="64" textAnchor="middle" fill="var(--accent)">
        {name}
      </text>
      <text x="303" y="63" fill={color(y)}>
        Y = {y}
      </text>
    </svg>
  )
}
export function Lab({ spec, preset }: { spec: LabSpec; preset?: number }) {
  const initial = () => ({ ...defaults(spec), ...(preset === undefined ? {} : spec.presets?.[preset]?.[1]) })
  const [inputs, set] = useState<Param>(initial)
  let result: Reading | undefined,
    error = ''
  try {
    result = evaluate(spec, inputs)
  } catch (e) {
    error = (e as Error).message
  }
  const change = (p: Param) => set((last) => ({ ...last, ...p }))
  return (
    <section className="lab" id={'lab-' + spec.id} data-lab={spec.id}>
      <div className="spread lab-header">
        <h3>
          <FlaskConical />
          {spec.title}
        </h3>
        <button className="plain no-print" onClick={() => set(initial())}>
          <RotateCcw />
          重置
        </button>
      </div>
      <p>{spec.question}</p>
      {spec.presets && (
        <div className="presets no-print">
          {spec.presets.map(([label, p]) => (
            <button key={label} className="small" onClick={() => set({ ...defaults(spec), ...p })}>
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="lab-controls">
        {spec.fields
          .filter((f) => !f.when || f.when(inputs))
          .map((f) => (
            <Input
              field={f}
              key={f.key}
              value={inputs[f.key]}
              set={(v) => change({ [f.key]: v })}
              cover={result?.cover || []}
            />
          ))}
      </div>
      {error && (
        <div role="alert" className="error">
          {error}
        </div>
      )}
      {result && (
        <>
          {result.gate && (
            <GateDiagram name={result.gate} a={+inputs.a} b={+inputs.b} y={+result.metrics[0][1]} />
          )}
          {result.adder && (
            <div className="adders">
              <div>
                半加器 1{' '}
                <b>
                  {inputs.a} + {inputs.b} = {bits(+inputs.a + +inputs.b, 2)}₂
                </b>
              </div>
              <ArrowRight />
              <div>
                半加器 2{' '}
                <b>
                  {+inputs.a ^ +inputs.b} + {inputs.cin} = {bits((+inputs.a ^ +inputs.b) + +inputs.cin, 2)}₂
                </b>
              </div>
            </div>
          )}
          <dl className="metrics" aria-live="polite">
            {result.metrics.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="explain">{result.explain}</p>
          {result.waves && <Waves waves={result.waves} />}
          {result.tables?.map((t, i) => (
            <DataTable key={i + '-' + JSON.stringify(inputs)} table={t} />
          ))}
        </>
      )}
    </section>
  )
}
