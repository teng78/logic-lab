import { useEffect, useState } from 'react'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FilePenLine,
  FlaskConical,
  Lightbulb,
  Link2,
  List,
  PanelLeftClose,
  PanelLeftOpen,
  SquareStack,
} from 'lucide-react'
import type { Lesson as LessonType } from '../content/types'
import {
  cardsFor,
  chapters,
  examsFor,
  homework,
  hwLink,
  label,
  lessonBlocks,
  questionsFor,
  requiredBy,
  sectionById,
  sections,
  unitLink,
} from '../content/catalog'
import { chapterOf } from '../content/book'
import { labsFor } from '../labs/algoRegistry'
import { Lab } from '../labs/Lab'
import { useBook, update } from '../core/storage'
import { Understand } from './Understand'
import { FigureEntry, FigurePanel, useDock } from './Figure'
import { figures, preferred } from '../figures'
import { ChapterList } from './Home'
import { Bread, Code, Formula, PrintButton, Prose, Source, Steps, Table, Text } from './Common'
import { Deck, Exercise, LessonActions, Note } from './Study'
import { Errata } from './Sources'

function Guide({ s, compact = false }: { s: LessonType; compact?: boolean }) {
  const records = useBook(),
    questions = questionsFor(s.id)
  const nav = [
    ['summary', '考点速览'],
    ['concept', '定义与辨析'],
    ['understand', '直观讲解与变式'],
    ...s.topics.map((t) => ['t-' + t.id, t.title]),
    ['proof', '推导与条件'],
    ['method', '解题方法'],
    ...labsFor(s.id).map((l) => ['lab-' + l.id, l.title]),
    ['example', '例题精讲'],
    ['practice', '本节练习'],
    ['cards', '复习卡'],
    ['related', '相关内容'],
  ]
  const [active, focus] = useState('summary')
  useEffect(() => {
    const els = nav.map(([key]) => document.getElementById(key)).filter((v): v is HTMLElement => !!v)
    function onScroll() {
      const prev = els.filter((el) => el.getBoundingClientRect().top <= 125).at(-1)
      focus(
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5
          ? 'related'
          : prev?.id || 'summary',
      )
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [s.id])
  return (
    <>
      <nav aria-label="本节目录" className="toc">
        <h3>本节目录</h3>
        {nav.map(([key, name]) => (
          <a
            key={key}
            href={unitLink(s.id, key)}
            className={active === key ? 'active' : ''}
            aria-current={active === key ? 'location' : undefined}
          >
            {key.startsWith('lab-') && <FlaskConical />}
            {name}
          </a>
        ))}
      </nav>
      <div className="guide-stats">
        <h3>本节进度</h3>已答 {questions.filter((q) => records.answers[q.id]).length} 题　答对{' '}
        {questions.filter((q) => records.answers[q.id]?.ok).length} 题
      </div>
      {!compact && <Note id={s.id} />}
      <div className="guide-stats">
        {['1.1', '3.2', '4.4', '6.1', '7.1', '7.2', '7.3', '8.1', '8.2', '8.3', '8.4', '8.5', '9.3'].includes(
          s.id,
        ) && <a href="#/cpu">3D CPU 数据通路</a>}
        <a href={'#/story/' + chapterOf(s.id)}>本章串讲</a>
        <a href={'#/sheets/' + chapterOf(s.id)}>本章速查表</a>
        <PrintButton />
      </div>
    </>
  )
}
function Related({ s }: { s: LessonType }) {
  const before = s.requires.map((id) => sectionById.get(id)!),
    after = requiredBy(s.id)
  const exams = examsFor(s.id),
    hw = homework.filter((h) => h.section === s.id)
  return (
    <section className="related" id="related">
      <h2>相关内容</h2>
      {!!before.length && (
        <div>
          <b>先修知识</b>
          {before.map((b) => (
            <a key={b.id} href={unitLink(b.id)}>
              {label(b)}
            </a>
          ))}
        </div>
      )}
      {!!after.length && (
        <div>
          <b>后续章节</b>
          {after.map((b) => (
            <a key={b.id} href={unitLink(b.id)}>
              {label(b)}
            </a>
          ))}
        </div>
      )}
      {!!hw.length && (
        <div>
          <b>教材习题</b>
          {hw.map((h) => (
            <a key={h.no} href={hwLink(h)}>
              习题 {h.no}　{h.title}
            </a>
          ))}
        </div>
      )}
      {!!exams.length && (
        <div>
          <b>往年卷</b>
          {exams.map((x) => (
            <a key={x.href} href={x.href}>
              {x.paper.title} · {x.problem.no} {x.problem.name}
            </a>
          ))}
        </div>
      )}
      <Errata section={s.id} />
      <div className="flex-wrap">
        <a href={'#/sheets/' + chapterOf(s.id)}>章末速查</a>
        <a href={'#/map/' + s.id}>查看知识图谱</a>
      </div>
    </section>
  )
}
export function Lesson({ s, menu, part }: { s: LessonType; menu: () => void; part?: string }) {
  const dock = useDock()
  const activeFigure = s.topics.find((t) => figures[t.id] && part === 'show-' + t.id)?.id
  const c = chapters[chapterOf(s.id) - 1],
    i = sections.indexOf(s),
    prev = sections[i - 1],
    next = sections[i + 1]
  const [hidden, hide] = useState(false)
  const [guide, show] = useState(false)
  const labs = labsFor(s.id),
    q = questionsFor(s.id),
    cards = cardsFor(s.id)
  const header = lessonBlocks(s)[0]
  const m = s.method,
    t = s.theorem,
    ex = s.example
  useEffect(() => {
    update((d) => {
      d.last = s.id
    })
  }, [s.id])
  return (
    <div className={'reader' + (hidden ? ' hide-left' : '') + (activeFigure ? ' show-figure' : '')}>
      <aside className="chapter-aside no-print">
        <ChapterList compact openChapter={c.number} active={s.id} />
        <nav>
          <a href="#/examples">例题索引</a>
          <a href="#/terms">术语表</a>
          <a href="#/cards">复习卡</a>
          <a href="#/mistakes">错题本</a>
          <a href="#/notes">我的笔记</a>
        </nav>
      </aside>
      <main id="main" className="article">
        <div className="reader-nav no-print">
          <button
            className="icon-btn hide-nav"
            aria-label={hidden ? '显示课程目录' : '收起课程目录'}
            onClick={() => hide(!hidden)}
          >
            {hidden ? <PanelLeftOpen /> : <PanelLeftClose />}
          </button>
          <button className="icon-btn open-nav" aria-label="打开课程目录" onClick={menu}>
            <List />
          </button>
          <Bread
            links={[
              [`#/chapter/${c.number}`, '第 ' + c.number + ' 章'],
              ['', s.id],
            ]}
          />
          <button className="plain mini-toc" aria-expanded={guide} onClick={() => show(!guide)}>
            本节目录
          </button>
        </div>
        {guide && (
          <div
            className="mobile-toc no-print"
            onClick={(e) => {
              if ((e.target as Element).closest('a')) show(false)
            }}
          >
            <Guide s={s} compact />
          </div>
        )}
        <div className="lesson-head">
          <h1>
            {s.title}
            {s.starred && <small>选读</small>}
          </h1>
          <LessonActions id={s.id} />
        </div>
        <div className="facts">
          <span>
            <BookOpen />
            教材第 {s.page} 页
          </span>
          <a href={unitLink(s.id, 'lab-' + s.id)}>
            <FlaskConical />
            {labs.length} 个实验
          </a>
          <a href={unitLink(s.id, 'practice')}>
            <FilePenLine />
            {q.length} 道练习
          </a>
          <a href={unitLink(s.id, 'cards')}>
            <SquareStack />
            {cards.length} 张卡片
          </a>
        </div>
        <div className="callout" id="summary">
          <h2>
            <Lightbulb />
            {header.title}
          </h2>
          <ul>
            {header.items.map((item, k) => (
              <li key={k}>
                <Text>{item}</Text>
              </li>
            ))}
          </ul>
        </div>
        <div className="opening">
          <Prose>{s.opening}</Prose>
        </div>
        <section id="concept" className="definition">
          <div className="spread">
            <h2>{s.definition.name}</h2>
            <Source tag="textbook" page={s.page} />
          </div>
          <Prose>{s.definition.text}</Prose>
          <div className="caution">
            <b>辨析</b>　<Text>{s.definition.counter}</Text>
          </div>
        </section>
        <Understand key={s.id} id={s.id} />
        <FigureEntry id={preferred[s.id]} short />
        {s.topics.map((top) => (
          <section id={'t-' + top.id} key={top.id} className={activeFigure === top.id ? 'topic-active' : ''}>
            <div className="spread">
              <h2>
                <a className="heading-link" href={unitLink(s.id, 't-' + top.id)}>
                  {top.id} <Text>{top.title}</Text>
                  <Link2 />
                </a>
                {top.starred && <small>选读</small>}
              </h2>
              <Source tag="textbook" page={top.page} />
            </div>
            <FigureEntry id={top.id} active={activeFigure === top.id} />
            {!dock && activeFigure === top.id && <FigurePanel key={top.id} s={s} id={top.id} />}
            <Prose>{top.text}</Prose>
            {top.formula && <Formula block tex={top.formula} />}
            {top.table && <Table data={top.table} />}
            {top.code && <Code text={top.code} />}
            {['8.1.2', '8.2.2', '8.3.1', '7.3.3', '1.1.2'].includes(top.id) && (
              <a className="action no-print" href={top.id === '8.2.2' ? '#/cpu/jal' : '#/cpu'}>
                打开 3D CPU，逐步跟踪指令 →
              </a>
            )}
          </section>
        ))}
        <section id="proof">
          <div className="spread">
            <h2>
              <Text>{t.name}</Text>
            </h2>
            <Source tag="supplement" />
          </div>
          <Prose>{t.problem}</Prose>
          <div className="statement">
            <Text>{t.statement}</Text>
          </div>
          <Prose>{t.idea}</Prose>
          <ol className="steps">
            {t.proof.map(([step, basis], k) => (
              <li key={k}>
                <Text>{step}</Text>
                <small>
                  依据　<Text>{basis}</Text>
                </small>
              </li>
            ))}
          </ol>
          <div className="caution">
            <b>条件改变时</b>　<Text>{t.necessity}</Text>
          </div>
        </section>
        <section id="method">
          <div className="spread">
            <h2>
              <Text>{m.name}</Text>
            </h2>
            <Source tag="supplement" />
          </div>
          <dl className="explain-grid">
            {[
              ['输入', m.input],
              ['输出', m.output],
              ['前提', m.pre],
              ['不变量', m.invariant],
            ].map(([a, b]) => (
              <div key={a}>
                <dt>{a}</dt>
                <dd>
                  <Text>{b}</Text>
                </dd>
              </div>
            ))}
          </dl>
          <h3>伪代码</h3>
          <Steps items={m.steps} />
          <div className="method-details">
            <p>
              <b>正确性</b>　<Text>{m.correctness}</Text>
            </p>
            <p>
              <b>时间</b>　<Text>{m.complexity}</Text>
            </p>
            <p>
              <b>空间</b>　<Text>{m.storage}</Text>
            </p>
          </div>
          <details>
            <summary>Python 参考实现</summary>
            <Code lang="Python 3" text={m.python} />
          </details>
        </section>
        {labs.map((l) => (
          <Lab key={l.id} spec={l} />
        ))}
        <section id="example">
          <div className="spread">
            <h2>例题精讲</h2>
            <Source tag="original" />
          </div>
          <Prose>{ex.prompt}</Prose>
          <Steps items={ex.steps} />
          <div className="answer-strip">
            <b>结果</b>　<Text>{ex.answer}</Text>
          </div>
        </section>
        <section id="practice">
          <div className="spread">
            <h2>本节练习</h2>
            <Source tag="original" />
          </div>
          {q.map((item, i) => (
            <Exercise key={item.id} item={item} id={'practice-' + i} />
          ))}
        </section>
        <section id="cards">
          <Deck list={cards} />
        </section>
        <Related s={s} />
        <div className="mobile-note">
          <Note id={s.id} />
        </div>
        <div className="end-read">
          <LessonActions id={s.id} />
          <PrintButton />
        </div>
        <nav className="pager no-print">
          {prev ? (
            <a href={unitLink(prev.id)}>
              <ChevronLeft />
              <span>
                上一节<b>{label(prev)}</b>
              </span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={unitLink(next.id)}>
              <span>
                下一节<b>{label(next)}</b>
              </span>
              <ChevronRight />
            </a>
          ) : (
            <a href="#/progress">
              查看学习进度
              <ChevronRight />
            </a>
          )}
        </nav>
      </main>
      {dock && activeFigure && <FigurePanel key={activeFigure} s={s} id={activeFigure} />}
      <aside className="reader-guide no-print">
        <Guide s={s} />
      </aside>
    </div>
  )
}
