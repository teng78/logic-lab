import { useState } from 'react'
import { ArrowRight, Check, CornerDownRight, Route, RotateCcw } from 'lucide-react'
import { explanations, guides, trails } from '../content/teaching'
import { label, sectionById, unitLink } from '../content/catalog'
import { chapterOf } from '../content/book'
import { Source, Prose, Text, Table } from './Common'
import './teaching.css'

export function Understand({ id }: { id: string }) {
  const [choice, set] = useState<number | null>(null)
  const {
    title,
    analogy,
    reasoning,
    limit,
    check,
    connect: [target, why],
  } = explanations[id]
  const section = sectionById.get(target)!
  const n = chapterOf(id)
  return (
    <section id="understand" className="understand">
      <div className="spread">
        <h2>{title}</h2>
        <Source tag="supplement" />
      </div>
      <div className="analogy">
        <Prose>{analogy}</Prose>
      </div>
      <Prose>{reasoning}</Prose>
      <p className="edge-note">
        <b>适用边界</b>　<Text>{limit}</Text>
      </p>
      <div className="vary">
        <h3>换个条件试一试</h3>
        <p className="reading-paragraph" id="vary-question">
          <Text>{check.ask}</Text>
        </p>
        <div className="vary-buttons" role="group" aria-labelledby="vary-question">
          {check.options.map((text, i) => (
            <button
              key={i}
              aria-pressed={choice === i}
              className={choice === i ? (i === check.correct ? 'picked-right' : 'picked-wrong') : ''}
              onClick={() => set(i)}
            >
              <b>{i ? 'B' : 'A'}</b>
              <span>
                <Text>{text}</Text>
              </span>
            </button>
          ))}
        </div>
        <div className="no-print" role="status" aria-live="polite">
          {choice !== null && (
            <div className={choice === check.correct ? 'vary-right' : 'vary-wrong'}>
              <b>
                {choice === check.correct ? (
                  <>
                    <Check />
                    答对了
                  </>
                ) : (
                  <>
                    <RotateCcw />
                    再想一步
                  </>
                )}
              </b>
              <p className="reading-paragraph">
                <Text>{check.feedback[choice]}</Text>
              </p>
            </div>
          )}
        </div>
        <p className="printed-explanation reading-paragraph">
          选 {check.correct ? 'B' : 'A'}。<Text>{check.feedback[check.correct]}</Text>
        </p>
      </div>
      <div className="why-link">
        <a href={unitLink(target, 'understand')}>
          <CornerDownRight />
          {label(section)} <ArrowRight />
        </a>
        <p className="reading-paragraph">
          <Text>{why}</Text>
        </p>
        <a className="story-inline no-print" href={'#/story/' + n}>
          <Route />
          本章串讲 · {guides[n - 1].name}
        </a>
      </div>
    </section>
  )
}

export function Memory({ n, link = true }: { n: number; link?: boolean }) {
  const guide = guides[n - 1]
  return (
    <section className="memory">
      <div className="spread">
        <h3>第 {n} 章速记表</h3>
        {link && (
          <a href={'#/story/' + n} className="no-print">
            跟着实例串起来 →
          </a>
        )}
      </div>
      <Table data={guide.memory} />
    </section>
  )
}

export function Trails() {
  return (
    <section className="trails">
      <div className="spread">
        <h2>跨章追问</h2>
        <a href="#/story">三只探头串起十章 →</a>
      </div>
      {trails.map(({ title, cue, ids }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p className="reading-paragraph">{cue}</p>
          <div className="trail-path">
            {ids.map((id, i) => (
              <span key={id}>
                {i > 0 && <ArrowRight />}
                <a href={unitLink(id, 'understand')}>
                  {id} {explanations[id].title}
                </a>
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
