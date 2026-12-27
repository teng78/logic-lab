import { useState } from 'react'
import { ArrowRight, ChevronRight, MousePointerClick } from 'lucide-react'
import { chapters } from '../content/catalog'
import { figureLink, figures } from '../figures'
import { initial } from '../figures/spec'
import { Page, Text, PrintButton } from './Common'
import { Wave } from './Diagrams'

const entries = chapters.map((c) => ({
  ...c,
  topics: c.sections.flatMap((s) => s.topics.map((t) => ({ ...t, section: s.title, ...figures[t.id] }))),
}))
const examples = ['2.4.2', '3.3.2', '8.5.2']
function Sample({ id }: { id: string }) {
  const spec = figures[id]
  const m = spec.run(...initial(spec))
  return (
    <a className="discovery-link" href={figureLink(id)}>
      <div className="discovery-preview" aria-hidden="true">
        {m.kmap && (
          <div className="corner-review">
            {[0, 4, 12, 8, 1, 5, 13, 9, 3, 7, 15, 11, 2, 6, 14, 10].map((i) => (
              <span key={i} className={m.kmap!.cells[i] === '1' ? 'lit' : ''}>
                {m.kmap!.cells[i]}
              </span>
            ))}
          </div>
        )}
        {m.traces && <Wave traces={m.traces} times={m.times} caption="高低电平随时间变化" />}
        {m.grid && (
          <div className="pipe-review">
            {m.grid.slice(1).map((row, i) => (
              <div key={i}>
                {row.map((x, j) => (
                  <span key={j} className={x === '停' ? 'halt' : x === 'EX' ? 'lit' : ''}>
                    {x}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
      <span>
        {id} · {spec.name}
        <ArrowRight />
      </span>
    </a>
  )
}
export function FigureIndex() {
  const [chapter, choose] = useState(0),
    [q, find] = useState('')
  const key = q.trim().toLowerCase()
  const matches = entries
    .filter((c) => !chapter || c.number === chapter)
    .map((c) => ({
      ...c,
      topics: c.topics.filter((t) =>
        [t.id, t.section, t.title, t.name, t.prompt].join(' ').toLowerCase().includes(key),
      ),
    }))
    .filter((c) => c.topics.length)
  const count = matches.reduce((n, c) => n + c.topics.length, 0)
  return (
    <Page wide title="交互图解" back={['#/labs', '互动实验']} actions={<PrintButton />}>
      {!key && !chapter && (
        <div className="discovery no-print">
          {examples.map((id) => (
            <Sample key={id} id={id} />
          ))}
        </div>
      )}
      <div className="figure-find">
        <div className="filter no-print">
          <input
            aria-label="查找交互图解"
            type="search"
            placeholder="按主题或节号查找，如 补码、8.5"
            value={q}
            onChange={(e) => find(e.target.value)}
          />
          <select aria-label="图解章节" value={chapter} onChange={(e) => choose(+e.target.value)}>
            <option value={0}>全部章节</option>
            {chapters.map((c) => (
              <option key={c.number} value={c.number}>
                第 {c.number} 章　{c.title}
              </option>
            ))}
          </select>
          <span role="status">{count} 幅图解</span>
        </div>
        {!count && (
          <div>
            没有匹配的图解。
            <button
              className="plain"
              onClick={() => {
                find('')
                choose(0)
              }}
            >
              查看全部
            </button>
          </div>
        )}
        {matches.map((c) => (
          <section className="figure-group" key={c.number}>
            <div className="spread">
              <h2>
                第 {c.number} 章　{c.title}
              </h2>
              <a className="no-print" href={'#/story/' + c.number}>
                结合本章串讲 →
              </a>
            </div>
            <div>
              {c.topics.map((t) => (
                <a href={figureLink(t.id)} key={t.id}>
                  <span>
                    <MousePointerClick />
                    {t.id}　<Text>{t.title}</Text>
                  </span>
                  <b>{t.name}</b>
                  <ChevronRight />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  )
}
