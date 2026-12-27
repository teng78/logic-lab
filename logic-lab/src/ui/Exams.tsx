import { useState } from 'react'
import { ArrowRight, BookMarked, ChevronLeft, ChevronRight, FileText, FlaskConical } from 'lucide-react'
import {
  cardById,
  chapters,
  homework,
  hwLink,
  itemById,
  labLink,
  label,
  paperLink,
  papers,
  sectionById,
  unitLink,
} from '../content/catalog'
import { hwUrl, photoUrl, type Paper } from '../content/exams'
import { Lab } from '../labs/Lab'
import { labById } from '../labs/algoRegistry'
import { Code, Empty, Out, Page, PrintButton, Prose, Source, Steps, Table, Text } from './Common'
import { Deck, Exercise } from './Study'

function Origin({ id, lab }: { id: string; lab?: string }) {
  const s = sectionById.get(id)!,
    l = labById.get(lab || id)!
  return (
    <div className="action-row">
      <a href={unitLink(s.id)}>
        <BookMarked />
        {label(s)}
      </a>
      <a href={labLink(l.id)}>
        <FlaskConical />
        {l.title}
      </a>
    </div>
  )
}
function Links({ p }: { p: Paper }) {
  return (
    <>
      <Out href={p.source}>查看原资料</Out>
      {p.extra && <Out href={p.extra[1]}>{p.extra[0]}</Out>}
    </>
  )
}
export function Papers({ id, question }: { id?: string; question?: string }) {
  const p = papers.find((v) => v.id === id)
  const k = Number(question) - 1
  const q = p?.problems[k]
  if (!p)
    return (
      <Page
        title="习题与试卷"
        subtitle="按教材题号核对解题过程，或选一套期末卷复习。解答由本站独立推导，回忆稿中缺失的条件会在题内标明。"
      >
        <div className="shortcut-row">
          <a href="#/homework">
            <BookMarked />
            <div>
              <h2>教材习题</h2>
              <small>10 章 · {homework.length} 道题目索引与解答</small>
            </div>
            <ChevronRight />
          </a>
          <a href="#/mock">
            <FileText />
            <div>
              <h2>模拟卷</h2>
              <small>专项练习、综合组卷与自动评分</small>
            </div>
            <ChevronRight />
          </a>
        </div>
        <section className="index-section">
          <h2>南大往年卷与专题</h2>
          {papers.map((p) => (
            <a href={paperLink(p)} className="index-row paper-entry" key={p.id}>
              <span className="tag">{p.type}</span>
              <div>
                <strong>{p.title}</strong>
                <span>{p.intro}</span>
                <small>{p.problems.length} 个精讲单元</small>
              </div>
              <ChevronRight />
            </a>
          ))}
        </section>
        <p className="small-print">
          各卷按公开资料的题号或能确认的题组编排。原始版面、选项和图示可从每卷的原资料链接查阅。
          <a href="#/sources">资料来源</a>
        </p>
      </Page>
    )
  if (!q)
    return (
      <Page
        title={p.title}
        back={['#/papers', '习题与试卷']}
        actions={
          <>
            <Links p={p} />
            <PrintButton />
          </>
        }
      >
        <div className="callout">
          <h2>考点速览</h2>
          <Prose>{p.intro}</Prose>
          <ul>
            {p.structure.map((v, i) => (
              <li key={i}>
                <Text>{v}</Text>
              </li>
            ))}
          </ul>
        </div>
        <section className="tool-part">
          <h2>建议复习顺序</h2>
          <div className="route">
            {p.route.map((id, i) => (
              <a key={id} href={unitLink(id)}>
                {i > 0 && <ArrowRight />}
                {label(sectionById.get(id)!)}
              </a>
            ))}
          </div>
        </section>
        {p.id === 'sample' && (
          <div className="action-row">
            <a href="#/papers/2021">
              查看 2021 春 A 卷的重合题详解
              <ArrowRight />
            </a>
          </div>
        )}
        {p.id === '2021' && (
          <div className="action-row">
            <a href="#/papers/sample">
              对读课堂样卷的差异
              <ArrowRight />
            </a>
          </div>
        )}
        <section className="index-section">
          <h2>{p.type === '专题' ? '专题审阅' : '整卷审阅'}</h2>
          {p.problems.map((v, i) => (
            <a href={paperLink(p, i)} className="index-row" key={i}>
              <span className="num">{v.no}</span>
              <div>
                <strong>{v.name}</strong>
                <span>
                  <Text>{v.answer}</Text>
                </span>
                <small>
                  易错　<Text>{v.pitfall}</Text>
                </small>
                <small>
                  {v.section} {sectionById.get(v.section)?.title}
                  {v.page ? '　原资料第 ' + v.page + ' 页' : ''}
                </small>
              </div>
              <ChevronRight />
            </a>
          ))}
        </section>
        <a className="primary no-print" href={paperLink(p, 0)}>
          开始逐题复习
          <ArrowRight />
        </a>
      </Page>
    )
  const item = itemById.get('e-' + p.id + '-' + k)!,
    card = cardById.get('f-' + p.id + '-' + k)!
  return (
    <Page
      title={q.no + '　' + q.name}
      back={[paperLink(p), p.title]}
      actions={
        <>
          <Links p={p} />
          <PrintButton />
        </>
      }
    >
      <article className="prose">
        <div className="callout">
          <h2>考点速览</h2>
          <Prose>{q.idea}</Prose>
          <p>
            <b>易错</b>　<Text>{q.pitfall}</Text>
          </p>
        </div>
        <div className="spread">
          <h2>题意整理</h2>
          <Source tag="exam" page={q.page} />
        </div>
        <Prose>{q.task}</Prose>
        {q.code && <Code text={q.code} lang="题设摘记" />}
        {q.images && (
          <div className="flex-wrap">
            {q.images.map((file, i) => (
              <Out href={photoUrl(file)} key={file}>
                查看题图{q.images!.length > 1 ? ' ' + (i + 1) : ''}
              </Out>
            ))}
          </div>
        )}
        {q.caveat && (
          <div className="caution">
            <b>资料说明</b>　<Text>{q.caveat}</Text>
          </div>
        )}
        <h2>解题过程</h2>
        <Steps items={q.steps} />
        {q.table && <Table data={q.table} />}
        <div className="answer-strip">
          <b>结论</b>　<Text>{q.answer}</Text>
        </div>
        {q.demo && (
          <details className="paper-demo no-print">
            <summary>
              <FlaskConical size={17} /> 用本题数据做实验
            </summary>
            <Lab spec={labById.get(q.demo[0])!} preset={q.demo[1]} />
          </details>
        )}
        <Origin id={q.section} lab={q.lab} />
        {q.also && (
          <div className="flex-wrap">
            {q.also.map((id) => (
              <a key={id} href={unitLink(id)}>
                {label(sectionById.get(id)!)}
              </a>
            ))}
          </div>
        )}
        <h2>原创变式</h2>
        <Exercise item={item} />
        <Deck list={[card]} />
      </article>
      <nav className="pager no-print">
        <a href={paperLink(p, k > 0 ? k - 1 : undefined)}>
          <ChevronLeft />
          {k > 0 ? '上一题' : '整卷审阅'}
        </a>
        <a href={paperLink(p, k + 1 < p.problems.length ? k + 1 : undefined)}>
          {k + 1 < p.problems.length ? '下一题' : '整卷审阅'}
          <ChevronRight />
        </a>
      </nav>
    </Page>
  )
}
export function HomeworkPage({ chapter, no }: { chapter?: string; no?: string }) {
  const [key, set] = useState('')
  const c = Number(chapter) || 0
  const h = homework.find((hw) => hw.chapter === c && hw.no === Number(no))
  const url = hwUrl(c)
  if (h) {
    const i = homework.indexOf(h),
      prev = homework[i - 1],
      next = homework[i + 1]
    return (
      <Page
        title={'习题 ' + c + '-' + h.no + '　' + h.title}
        back={['#/homework/' + c, '第 ' + c + ' 章习题']}
        actions={<PrintButton />}
      >
        <article className="prose">
          <div className="callout">
            <h2>考点速览</h2>
            <Prose>{h.hint}</Prose>
          </div>
          <div className="spread">
            <h2>题意摘要 {h.part && <small>选解 {h.part}</small>}</h2>
            <Source tag="textbook" page={h.page} />
          </div>
          <Prose>{h.task}</Prose>
          {h.note && (
            <div className="caution">
              <b>核对说明</b>　<Text>{h.note}</Text>
            </div>
          )}
          <div className="spread">
            <h2>解题过程</h2>
            <Source tag="supplement" />
          </div>
          <Steps items={h.steps} />
          {h.table && <Table data={h.table} />}
          {h.code && <Code text={h.code} />}
          <div className="answer-strip">
            <b>结论</b>　<Text>{h.result}</Text>
          </div>
          <Origin id={h.section} />
          {url && (
            <p className="small-print">
              <Out href={url}>本章公开作业参考</Out>　第三方资料只收录部分题目，题号与选题以教材为准。
            </p>
          )}
        </article>
        <div className="pager no-print">
          {prev ? (
            <a href={hwLink(prev)}>
              <ChevronLeft />
              习题 {prev.chapter}-{prev.no}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={hwLink(next)}>
              习题 {next.chapter}-{next.no}
              <ChevronRight />
            </a>
          )}
        </div>
      </Page>
    )
  }
  const list = homework.filter(
    (h) =>
      (!c || c === h.chapter) &&
      (h.title + h.task + h.chapter + '-' + h.no).toLowerCase().includes(key.trim().toLowerCase()),
  )
  return (
    <Page
      title="教材习题"
      back={['#/papers', '习题与试卷']}
      subtitle="按印刷页、题号和题意摘要查找。每道题都附有解题步骤，原图和完整题干请对照教材。"
    >
      <div className="filter">
        <select
          value={c}
          onChange={(e) => (location.hash = '#/homework/' + e.target.value)}
          aria-label="教材章节"
        >
          <option value="0">全部章节</option>
          {chapters.map((b) => (
            <option key={b.number} value={b.number}>
              第 {b.number} 章　{b.title}
            </option>
          ))}
        </select>
        <input
          type="search"
          value={key}
          onChange={(e) => set(e.target.value)}
          aria-label="查找习题"
          placeholder="知识点或题号，如 9-22"
        />
        <span>{list.length} 道</span>
      </div>
      {!list.length && <Empty title="没有匹配的题目">尝试切换章节或缩短关键词。</Empty>}
      {chapters.map((b) => {
        const part = list.filter((h) => h.chapter === b.number),
          u = hwUrl(b.number)
        if (!part.length) return null
        return (
          <section key={b.number} className="index-section">
            <div className="spread">
              <h2>
                第 {b.number} 章　{b.title}
              </h2>
              {u && <Out href={u}>本章公开作业参考</Out>}
            </div>
            {part.map((h) => (
              <a href={hwLink(h)} key={h.no} className="index-row">
                <span className="num">
                  {h.chapter}-{h.no}
                </span>
                <div>
                  <strong>{h.title}</strong>
                  <small>
                    第 {h.page} 页　{h.section} {sectionById.get(h.section)?.title}
                    {h.part ? '　选解 ' + h.part : ''}
                  </small>
                </div>
                <ChevronRight />
              </a>
            ))}
          </section>
        )
      })}
    </Page>
  )
}
