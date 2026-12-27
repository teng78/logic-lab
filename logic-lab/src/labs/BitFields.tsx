import { bits, flip, hex, integer } from '../core/algorithms/base'
const fields = [
  ['符号', 31, 31],
  ['阶码', 30, 23],
  ['小数', 22, 0],
] as const
export function FloatBits({ raw, set }: { raw: string; set: (text: string) => void }) {
  let word: number
  try {
    word = integer(raw, 0, 0xffffffff)
  } catch {
    return null
  }
  const encoded = bits(word, 32)
  return (
    <div className="float-parts no-print">
      {fields.map(([name, high, low]) => (
        <div key={high}>
          <div className="field-name">
            {name} <small>{high === low ? high : high + '…' + low}</small>
          </div>
          <div className="float-group" role="group" aria-label={name + '字段'}>
            {[...encoded.slice(31 - high, 32 - low)].map((b, i) => {
              const index = high - i
              const desc = name + '位 ' + index
              return (
                <button
                  className={'bit' + (b === '1' ? ' on' : '')}
                  key={index}
                  type="button"
                  title={desc}
                  aria-label={desc + '，值 ' + b}
                  aria-pressed={b === '1'}
                  onClick={() => set(hex(flip(word, index)))}
                >
                  {b}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
