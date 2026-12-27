import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

export function Flow({ nodes }: { nodes: [label: string, value: ReactNode, lit?: boolean][] }) {
  return (
    <div className="signal-flow">
      {nodes.map(([name, value, on], i) => (
        <div key={i} className={on ? 'on' : ''}>
          {i > 0 && <ArrowRight aria-hidden="true" />}
          <span>{name}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  )
}
export function BitSwitches({
  value,
  width,
  change,
  label = '位',
  signed = false,
}: {
  value: number
  width: number
  change: (n: number) => void
  label?: string
  signed?: boolean
}) {
  return (
    <div className="bit-switches" role="group" aria-label={label + '的二进制开关'}>
      {Array.from({ length: width }, (_, i) => {
        const k = width - i - 1,
          on = (value >>> k) & 1
        return (
          <div key={k}>
            <small>
              {i === 0 && signed ? '−' : ''}
              {2 ** k}
            </small>
            <button
              type="button"
              aria-label={label + '的第 ' + k + ' 位，当前为 ' + on}
              aria-pressed={!!on}
              onClick={() => change(value ^ (1 << k))}
            >
              {on}
            </button>
          </div>
        )
      })}
    </div>
  )
}
export type Trace = { name: string; levels: number[]; accent?: boolean }
export function Wave({
  traces,
  times,
  mark,
  caption,
}: {
  traces: Trace[]
  times?: string[]
  mark?: number
  caption: string
}) {
  const n = traces[0].levels.length,
    left = 80,
    dx = 480 / n,
    bottom = traces.length * 46 + 26
  return (
    <figure className="signal-wave">
      <svg
        viewBox={'0 0 568 ' + (bottom + 4)}
        role="img"
        aria-label={caption + '。' + traces.map((t) => t.name + ' ' + t.levels.join('')).join('。')}
      >
        {mark !== undefined && (
          <rect x={left + dx * mark} width={dx} y={0} height={bottom} fill="var(--tint)" />
        )}
        {Array.from({ length: n + 1 }, (_, i) => (
          <g key={i}>
            <line
              x1={left + dx * i}
              x2={left + dx * i}
              y1="22"
              y2={bottom}
              stroke="var(--border)"
              strokeDasharray="4 4"
            />
            {i < n && (
              <text
                x={left + dx * (i + 0.5)}
                y="16"
                textAnchor="middle"
                fill="var(--muted)"
                fontSize={n > 18 ? 11 : 14}
              >
                {times?.[i] ?? i + 1}
              </text>
            )}
          </g>
        ))}
        {traces.map(({ name, levels, accent }, k) => {
          const y = 46 + k * 46
          return (
            <g key={k}>
              <text x="0" y={y + 6} fill="var(--ink)" fontSize="15">
                {name}
              </text>
              <path
                fill="none"
                stroke={accent ? 'var(--good)' : 'var(--accent)'}
                strokeWidth="2.5"
                d={levels
                  .map(
                    (v, i) => (i ? 'V' : 'M' + left + ' ') + (y + 12 - 24 * v) + 'H' + (left + (i + 1) * dx),
                  )
                  .join('')}
              />
              {n <= 10 &&
                levels.map((v, i) => (
                  <text
                    key={i}
                    fill="var(--muted)"
                    x={left + dx * (i + 0.5)}
                    y={v ? y + 10 : y - 3}
                    textAnchor="middle"
                    fontSize={13}
                  >
                    {v}
                  </text>
                ))}
            </g>
          )
        })}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
