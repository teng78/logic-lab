import { useState } from 'react'
import { adder } from '../core/algorithms/base'

function Pad({
  x,
  y,
  label,
  value,
  toggle,
}: {
  x: number
  y: number
  label: string
  value: number
  toggle: () => void
}) {
  return (
    <g
      transform={`translate(${x},${y})`}
      role="button"
      aria-label={'切换输入 ' + label + ' ' + value}
      aria-pressed={!!value}
      tabIndex={0}
      className="keycap"
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          toggle()
        }
      }}
    >
      <rect className="pad-focus" x="-43" y="-40" width="86" height="85" rx="18" fill="none" />
      <rect
        x="-36"
        y="-30"
        width="72"
        height="71"
        rx="13"
        fill="#8271d9"
        opacity=".25"
        filter="url(#shadow)"
      />
      <rect x="-36" y="-30" width="72" height="70" rx="13" fill="#ae9eee" stroke="#917de2" />
      <rect x="-36" y="-34" width="72" height="67" rx="13" fill="url(#keyEdge)" stroke="#b5a9f3" />
      <rect x="-31" y="-30" width="62" height="58" rx="10" fill="#6352bb" />
      <text x="-58" y="6" textAnchor="middle" fontSize="21" fontWeight="650" fill="currentColor">
        {label}{' '}
      </text>
      <g className="key-top" transform={value ? 'translate(0 4)' : undefined}>
        <rect x="-28" y="-38" width="56" height="62" rx="9" fill={value ? '#3526ad' : '#b4a5ee'} />
        <rect
          x="-28"
          y="-38"
          width="56"
          height="53"
          rx="9"
          fill={value ? 'url(#purple)' : 'url(#keyEdge)'}
          stroke={value ? '#c0b8ff' : '#fff'}
          strokeWidth="1.6"
        />
        <text y="0" textAnchor="middle" fontSize="29" fontWeight="700" fill={value ? 'white' : '#4c419a'}>
          {value}
        </text>
      </g>
    </g>
  )
}
function Chip({ y, xor }: { y: number; xor?: boolean }) {
  const shape = xor
    ? 'M-67 -42 Q-36 0 -67 42 Q32 44 79 0 Q32 -44 -67 -42Z'
    : 'M-62 -42 H24 A42 42 0 0 1 24 42 H-62Z'
  return (
    <g transform={`translate(310 ${y})`}>
      <path d={shape} transform="translate(6 21)" fill="#4a32b5" opacity=".29" filter="url(#shadow)" />
      {[14, 10, 6, 2, 0].map((d, i) => (
        <path
          key={i}
          d={shape}
          transform={`translate(0 ${d})`}
          fill={['#4935aa', '#7153cd', '#aa99f8', '#e1d9ff', 'url(#purple)'][i]}
          stroke={i === 4 ? '#fff' : '#745ed8'}
          strokeWidth={i === 4 ? 2.6 : 1}
          strokeLinejoin="round"
        />
      ))}
      {xor && (
        <>
          <path
            d="M-82 -40 Q-51 1 -82 43"
            fill="none"
            stroke="#3823b3"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M-82 -43 Q-51 -1 -82 40"
            fill="none"
            stroke="#8877fc"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      )}
      <path
        d={shape}
        transform="scale(.89 .83)"
        stroke="#bfbaff"
        strokeWidth="1.4"
        fill="none"
        opacity=".76"
      />
      <text
        x={xor ? 0 : -4}
        y="7"
        fontWeight="700"
        textAnchor="middle"
        fontSize="20"
        letterSpacing="1"
        fill="#fff"
      >
        {xor ? 'XOR' : 'AND'}
      </text>
    </g>
  )
}
function Lamp({ y, label, value }: { y: number; label: string; value: number }) {
  return (
    <g transform={`translate(478 ${y})`}>
      <circle cy="8" r="33" fill="#9480e5" opacity=".24" filter="url(#shadow)" />
      <circle cy="6" r="32" fill="#a394de" stroke="#8d7ad0" />
      <circle r="32" fill="url(#keyEdge)" stroke="#b9abea" strokeWidth="1.5" />
      <circle r="24" fill="#5a4c99" stroke="white" strokeWidth="2" />
      <circle
        cy="-1"
        r="19"
        fill={value ? 'url(#amber)' : 'url(#cold)'}
        stroke={value ? '#ffcb3b' : '#9891dc'}
        strokeWidth="2.5"
      />
      {value ? (
        <>
          <circle cy="-1" r="33" fill="#ffc643" opacity=".36" filter="url(#shadow)" />
          {[-36, 0, 36].map((a) => (
            <path
              key={a}
              transform={'rotate(' + a + ')'}
              d="M0 -40v-8"
              stroke="#e9a212"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ))}
        </>
      ) : null}
      <ellipse cx="-6" cy="-10" rx="6" ry="3.5" transform="rotate(-28 -6 -10)" fill="#fff" opacity=".83" />
      <text x="48" y="7" fontSize="20" fontWeight="650" fill="currentColor">
        {label} = {value}
      </text>
    </g>
  )
}
export function HalfAdder() {
  const [a, setA] = useState(1),
    [b, setB] = useState(0)
  const { sum, cout } = adder(a, b)
  const wire = (d: string, high: number) => (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={high ? '#6650e5' : '#afa6e2'} strokeWidth={high ? 5 : 4} />
      {high === 1 && <path d={d} className="pulse" stroke="#b8adff" strokeWidth="2" strokeDasharray="3 16" />}
    </g>
  )
  return (
    <div className="half-adder">
      <svg viewBox="0 0 620 288" role="group" aria-label="可交互半加器，切换 A 和 B 查看和 S 与进位 C">
        <defs>
          <linearGradient id="purple" x2=".28" y2="1">
            <stop stopColor="#a79bff" />
            <stop offset=".4" stopColor="#8064fa" />
            <stop offset="1" stopColor="#5032cb" />
          </linearGradient>
          <linearGradient id="keyEdge" x2=".3" y2="1">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#e2e0ff" />
          </linearGradient>
          <radialGradient id="amber" cx=".38" cy=".25" r=".78">
            <stop stopColor="#fffbd0" />
            <stop offset=".38" stopColor="#ffe172" />
            <stop offset=".82" stopColor="#ffb326" />
            <stop offset="1" stopColor="#ec8219" />
          </radialGradient>
          <radialGradient id="cold" cx=".4" cy=".25" r=".78">
            <stop stopColor="#c6c1ff" />
            <stop offset="1" stopColor="#655daf" />
          </radialGradient>
          <filter id="shadow" x="-80%" width="260%" y="-80%" height="260%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <g stroke="#998ae3" strokeWidth="1.4" opacity=".29" fill="none">
          <path d="M-10 49h46l30-30h79l16 16h26M-20 143H95l20-20h11M166 287v-25l28-28h30M408 -4v27l14 14h16M518 -6v33l20 20h94M630 112h-87l-22 22h-90l-14-14h-15M623 124h-76l-21 21H405l-20-20h-20M528 289v-29l36-36h60M386 290v-26l30-30h16" />
          {[
            [187, 35],
            [126, 123],
            [224, 234],
            [438, 37],
            [402, 120],
            [365, 125],
            [432, 234],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" strokeWidth="2" />
          ))}
        </g>
        {wire('M100 77H147L167 57H274 M147 77V161L168 182H270', a)}
        <path d="M185 190a8 8 0 0 0 0-16" fill="none" stroke="var(--tint)" strokeWidth="10" />
        {wire('M100 205H185L202 222H267 M185 205V190a8 8 0 0 0 0-16V118L206 97H278', b)}
        {wire('M373 77H462', sum)}
        {wire('M365 202H463', cout)}
        <circle cx="147" cy="77" r="6" fill={a ? '#6548db' : '#a299db'} />
        <circle cx="185" cy="205" r="6" fill={b ? '#6548db' : '#a299db'} />
        <Pad x={89} y={77} label="A" value={a} toggle={() => setA(1 - a)} />
        <Pad x={89} y={205} label="B" value={b} toggle={() => setB(1 - b)} />
        <Chip y={77} xor />
        <Chip y={202} />
        <Lamp y={77} label="S" value={sum} />
        <Lamp y={202} label="C" value={cout} />
      </svg>
      <div className="half-hint" aria-live="polite">
        半加器 <span>按 A、B 切换输入</span>
        <b>
          {a} + {b} = {cout}
          {sum}₂
        </b>
      </div>
    </div>
  )
}
