import { ArrowRight, Check } from 'lucide-react'
import type { TransitionInfo } from './types'

export function Transition({ info, step }: { info: TransitionInfo; step: number }) {
  const { path, stream, pattern, trans } = info
  const source = path[step]
  const x = stream[step]
  const prefix = (state: number) => (state === 0 ? '空前缀' : pattern.slice(0, state))
  return (
    <div className="transition" aria-live="polite">
      <div className="spread">
        <strong>
          第 {step + 1} 拍　X = {x}
        </strong>
        <span>沿后 Z = {Number(trans[source][x] === pattern.length)}</span>
      </div>
      <div className="branches">
        <div className="current-state">
          <small>现态</small>
          <b>S{source}</b>
          <code>{prefix(source)}</code>
        </div>
        {trans[source].map((to, input) => (
          <div className={'branch' + (input === x ? ' taken' : '')} key={input}>
            <span>
              X = {input} <ArrowRight />
            </span>
            <div>
              <b>S{to}</b>
              <code>{prefix(to)}</code>
            </div>
            {input === x && <Check aria-label="本拍选中" />}
          </div>
        ))}
      </div>
    </div>
  )
}
