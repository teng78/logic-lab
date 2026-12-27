import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  BookmarkMinus,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  FileUp,
  Play,
  TriangleAlert,
} from 'lucide-react'
import {
  chapters,
  sections,
  sectionById,
  label,
  unitLink,
  questionsFor,
  cards,
  itemById,
  cardsFor,
  requiredBy,
  type Flash,
} from '../content/catalog'
import { chapterOf } from '../content/book'
import { parseBackup, readBook, restore, toggle, useBook, writeNote } from '../core/storage'
import { download, tsv, type RecordBook } from '../core/study'
import { NearbyFigures } from './Figure'
import { Memory, Trails } from './Understand'
import { labsFor } from '../labs/algoRegistry'
import { Empty, Meter, Modal, Page, PrintButton, Table, Text } from './Common'
import { Deck, Exercise } from './Study'

export function ChapterFilter({ value, choose }: { value: number; choose: (v: number) => void }) {
  return (
    <select aria-label="筛选章节" value={value} onChange={(e) => choose(+e.target.value)}>
      <option value={0}>全部章节</option>
      {chapters.map((c) => (
        <option key={c.number} value={c.number}>
          第 {c.number} 章　{c.title}
        </option>
      ))}
    </select>
  )
}
export function LessonsIndex({
  type,
  chapter = 0,
}: {
  type: 'labs' | 'examples' | 'sheets' | 'terms'
  chapter?: number
}) {
  const [n, set] = useState(chapter),
    [query, find] = useState('')
  const entries = chapters.filter((c) => !n || n === c.number)
  const terms = entries
    .flatMap((c) => c.sections.flatMap((s) => s.terms.map((key) => ({ key, s }))))
    .filter((x) => (x.key + ' ' + x.s.title).toLowerCase().includes(query.toLowerCase().trim()))
  return (
    <Page
      title={{ labs: '互动实验', examples: '例题索引', sheets: '章末速查', terms: '术语表' }[type]}
      wide={type === 'sheets'}
      actions={
        <>
          <ChapterFilter value={n} choose={set} />
          <PrintButton />
        </>
      }
    >
      {type === 'labs' && (
        <div className="cpu-intro">
          <a href="#/figures">按知识点找交互图解 →</a>　<a href="#/cpu">在 3D CPU 里跟踪一条指令 →</a>
        </div>
      )}
      {type === 'terms' ? (
        <>
          <div className="filter">
            <input
              type="search"
              placeholder="输入中英文术语或别名"
              value={query}
              onChange={(e) => find(e.target.value)}
              aria-label="过滤术语"
            />
            <span>{terms.length} 条</span>
          </div>
          <div className="term-list">
            {terms.map(({ key, s }, i) => (
              <a href={unitLink(s.id, 'concept')} key={i}>
                <span>{key}</span>
                <small>{label(s)}</small>
              </a>
            ))}
          </div>
        </>
      ) : (
        entries.map((c) => (
          <section key={c.number} className="index-section">
            <h2>
              第 {c.number} 章　{c.title}
            </h2>
            {type === 'sheets' ? (
              <>
                <Memory n={c.number} />
                <h3>方法与易错点</h3>
                <Table
                  data={[
                    ['考点', '适用条件', '方法', '代价', '易错点'],
                    ...c.sections.map((s) => ['[[' + s.id + ']]', ...s.quick]),
                  ]}
                />
                <p className="small-print">
                  对照本章小结第 {c.summary} 页　<a href={'#/homework/' + c.number}>练习本章习题</a>
                </p>
              </>
            ) : (
              c.sections.map((s) =>
                type === 'examples' ? (
                  <a className="index-row" href={unitLink(s.id, 'example')} key={s.id}>
                    <span className="num">{s.id}</span>
                    <div>
                      <Text>{s.example.prompt}</Text>
                    </div>
                    <ChevronRight />
                  </a>
                ) : (
                  <div key={s.id}>
                    {labsFor(s.id).map((l) => (
                      <a className="index-row" key={l.id} href={unitLink(s.id, 'lab-' + l.id)}>
                        <span className="num">{s.id}</span>
                        <div>
                          <strong>{l.title}</strong>
                          <span>{l.question}</span>
                        </div>
                        <Play />
                      </a>
                    ))}
                    <NearbyFigures s={s} />
                  </div>
                ),
              )
            )}
          </section>
        ))
      )}
    </Page>
  )
}
export function Progress() {
  const d = useBook()
  const all = Object.values(d.answers),
    rev = Object.values(d.reviews)
  return (
    <Page
      title="学习进度"
      wide
      actions={
        <a className="action" href="#/backup">
          备份与恢复
        </a>
      }
    >
      <div className="progress-stats">
        <div>
          <b>
            {d.read.length} / {sections.length}
          </b>
          已读小节
        </div>
        <div>
          <b>
            {all.filter((a) => a.ok).length} / {all.length}
          </b>
          当前答对 / 已答
        </div>
        <a href="#/mistakes">
          <b>{all.filter((a) => !a.ok).length}</b>待订正
        </a>
        <a href="#/cards">
          <b>
            {rev.filter((r) => r.grade === 'known').length} / {cards.length}
          </b>
          已掌握卡片
        </a>
      </div>
      <p className="muted">下表只统计讲义练习和本节卡片。上方还包含往年卷配套的原创自测和卡片。</p>
      {chapters.map((c) => {
        const done = c.sections.filter((s) => d.read.includes(s.id)).length
        return (
          <details key={c.number} className="progress-detail" open={c.number === chapterOf(d.last || '1.1')}>
            <summary>
              第 {c.number} 章　{c.title}{' '}
              <span>
                <Meter value={done} total={c.sections.length} />
                {done} / {c.sections.length}
              </span>
            </summary>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>小节</th>
                    <th>已读</th>
                    <th>答对</th>
                    <th>掌握卡片</th>
                    <th>笔记</th>
                  </tr>
                </thead>
                <tbody>
                  {c.sections.map((s) => {
                    const qs = questionsFor(s.id),
                      fs = cardsFor(s.id)
                    return (
                      <tr key={s.id}>
                        <td>
                          <a href={unitLink(s.id)}>{label(s)}</a>
                        </td>
                        <td>
                          <input
                            type="checkbox"
                            aria-label={'标记已读 ' + s.id}
                            checked={d.read.includes(s.id)}
                            onChange={() => toggle('read', s.id)}
                          />
                        </td>
                        <td>
                          <a href={unitLink(s.id, 'practice')}>
                            {qs.filter((q) => d.answers[q.id]?.ok).length} / {qs.length}
                          </a>
                        </td>
                        <td>
                          <a href={unitLink(s.id, 'cards')}>
                            {fs.filter((f) => d.reviews[f.id]?.grade === 'known').length} / {fs.length}
                          </a>
                        </td>
                        <td>{d.notes[s.id] ? '有' : '—'}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </details>
        )
      })}
      <div className="action-row">
        <a href="#/mock">模拟卷记录</a>
        <a href="#/notes">我的笔记</a>
        <a href="#/bookmarks">我的书签</a>
      </div>
    </Page>
  )
}
export function Review() {
  const d = useBook()
  const [n, set] = useState(0),
    [mode, filter] = useState('all')
  const [now, refresh] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => refresh(Date.now()), 30000)
    return () => clearInterval(id)
  }, [])
  const group = cards.filter((c) => !n || chapterOf(c.section) === n)
  const due = (c: Flash) => !d.reviews[c.id] || d.reviews[c.id].due <= now
  const list = group.filter((c) =>
    mode === 'due'
      ? due(c)
      : mode === 'exam'
        ? c.id.startsWith('f-')
        : mode === 'all' || d.reviews[c.id]?.grade === mode,
  )
  return (
    <Page
      title="复习卡"
      actions={
        <button
          className="action"
          disabled={!list.length}
          onClick={() => download(tsv(list), 'logic-lab-anki.tsv', 'text/tab-separated-values')}
        >
          <Download />
          导出 Anki
        </button>
      }
    >
      <div className="filter">
        <ChapterFilter value={n} choose={set} />
        <select aria-label="卡片范围" value={mode} onChange={(e) => filter(e.target.value)}>
          <option value="all">全部卡片</option>
          <option value="due">新卡与到期卡</option>
          <option value="forgot">忘记</option>
          <option value="unsure">模糊</option>
          <option value="known">已掌握</option>
          <option value="exam">往年卷配套</option>
        </select>
        <span>新卡与到期卡 {group.filter(due).length} 张</span>
      </div>
      <div className="big-deck">
        <Deck key={mode + n} list={list} source />
      </div>
      <p className="small-print">
        点开答案后按记忆情况安排下次复习。连续掌握时，间隔依次为 3、7、14 和 30 天。Anki
        导出包含当前筛选内的所有卡片，使用 UTF-8、制表符分隔。
      </p>
    </Page>
  )
}
export function Mistakes() {
  const d = useBook()
  const [n, set] = useState(0),
    [history, show] = useState(false)
  const [initial] = useState(() =>
    Object.keys(d.answers)
      .filter((id) => d.answers[id].misses > 0 && !d.answers[id].ok)
      .sort((a, b) => d.answers[b].at - d.answers[a].at),
  )
  const ids = Array.from(
    new Set([
      ...initial,
      ...Object.keys(d.answers)
        .filter((id) => d.answers[id].misses > 0 && (history || !d.answers[id].ok))
        .sort((a, b) => d.answers[b].at - d.answers[a].at),
    ]),
  )
  const list = ids
    .filter((id) => d.answers[id]?.misses > 0)
    .map((id) => itemById.get(id)!)
    .filter((q) => !n || chapterOf(q.section) === n)
  return (
    <Page title="错题本" actions={<ChapterFilter value={n} choose={set} />}>
      <div className="filter">
        <label>
          <input type="checkbox" checked={history} onChange={(e) => show(e.target.checked)} /> 包含已订正
        </label>
        <span>待订正 {list.filter((q) => !d.answers[q.id].ok).length} 题</span>
      </div>
      {!list.length ? (
        <Empty title="当前没有待复习的错题">
          <a href="#/mock">做一套模拟卷</a>，或在<a href="#/">课程目录</a>里选择一节自测。
        </Empty>
      ) : (
        list.map((q) => (
          <section className="mistake" key={q.id}>
            <div className="spread">
              <a href={q.href}>{q.from}</a>
              <span>
                {d.answers[q.id].ok ? '已订正 · ' : ''}错过 {d.answers[q.id].misses} 次
              </span>
            </div>
            <Exercise item={q} redo />
          </section>
        ))
      )}
    </Page>
  )
}
export function Saved({ notes = false }: { notes?: boolean }) {
  const d = useBook(),
    ids = notes ? Object.keys(d.notes) : d.bookmarks
  const [remove, set] = useState('')
  return (
    <Page title={notes ? '我的笔记' : '我的书签'} actions={<PrintButton />}>
      {!ids.length ? (
        <Empty title={notes ? '还没有笔记' : '还没有书签'}>
          打开<a href={unitLink(d.last || '1.1')}>讲义</a>，
          {notes ? '在本节笔记中写下疑问和解题过程。' : '点击标题旁的书签按钮收藏。'}
        </Empty>
      ) : (
        ids.map((id) => (
          <section key={id} className="saved">
            <div className="spread">
              <a href={unitLink(id)}>
                {label(sectionById.get(id)!)}
                <ExternalLink />
              </a>
              {notes ? (
                <button className="plain" onClick={() => set(id)}>
                  删除笔记
                </button>
              ) : (
                <button className="plain" onClick={() => toggle('bookmarks', id)}>
                  <BookmarkMinus />
                  移除书签
                </button>
              )}
            </div>
            {notes && (
              <>
                <textarea
                  className="no-print"
                  value={d.notes[id]}
                  maxLength={20000}
                  aria-label={id + ' 笔记'}
                  onChange={(e) => {
                    const v = e.target.value
                    if (v) writeNote(id, v)
                    else set(id)
                  }}
                />
                <p className="print-only">{d.notes[id]}</p>
              </>
            )}
          </section>
        ))
      )}
      {remove && (
        <Modal title={'删除 ' + remove + ' 的笔记？'} onClose={() => set('')}>
          <p>删除后只能通过之前的备份恢复。</p>
          <div className="actions">
            <button className="action" onClick={() => set('')}>
              取消
            </button>
            <button
              className="primary"
              onClick={() => {
                writeNote(remove, '')
                set('')
              }}
            >
              确认删除
            </button>
          </div>
        </Modal>
      )}
    </Page>
  )
}
const counts = (d: RecordBook) =>
  `${d.read.length} 节已读，${d.bookmarks.length} 个书签，${Object.keys(d.notes).length} 条笔记，${Object.keys(d.answers).length} 道已答，${Object.keys(d.reviews).length} 张已复习，${Object.keys(d.mocks).length} 份模拟卷记录`
export function Backup() {
  const d = useBook(),
    [file, stage] = useState<RecordBook | null>(null),
    [error, fail] = useState(''),
    [msg, setMsg] = useState('')
  async function read(f: File) {
    stage(null)
    fail('')
    setMsg('')
    try {
      if (f.size > 12000000) throw new Error('文件超过 12 MB，请选择本站导出的备份。')
      stage(parseBackup(await f.text()))
    } catch (e) {
      fail((e instanceof SyntaxError ? '这不是有效的 JSON。' : (e as Error).message) + ' 原有记录已保留。')
    }
  }
  return (
    <Page
      title="备份与恢复"
      subtitle="记录保存在当前浏览器。换设备、换浏览器或清除站点数据前，请先导出 JSON。"
    >
      <section className="tool-part">
        <h2>当前记录</h2>
        <p>{counts(d)}。</p>
        <button
          className="primary"
          onClick={() =>
            download(
              JSON.stringify(readBook(), null, 2),
              'logic-lab-' + new Date().toISOString().slice(0, 10) + '.json',
              'application/json',
            )
          }
        >
          <Download />
          导出 JSON
        </button>
      </section>
      <section className="tool-part">
        <h2>从备份恢复</h2>
        <p>只接受 Logic Lab 版本 1 备份。先检查文件并预览内容，确认后覆盖本机记录。</p>
        <label className="action file">
          <FileUp />
          选择 JSON 文件
          <input
            type="file"
            accept=".json,application/json"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) read(f)
              e.target.value = ''
            }}
          />
        </label>
        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}
        {msg && (
          <div className="feedback success" role="status">
            <CheckCircle2 />
            {msg}
          </div>
        )}
      </section>
      {file && (
        <Modal title="确认恢复备份" onClose={() => stage(null)}>
          <p>{counts(file)}。</p>
          <div className="caution">
            <TriangleAlert /> 当前记录将被覆盖。如需保留，请先取消并导出。
          </div>
          <div className="actions">
            <button className="action" onClick={() => stage(null)}>
              取消
            </button>
            <button
              className="primary"
              onClick={async () => {
                await restore(file)
                stage(null)
                setMsg('已恢复备份。')
              }}
            >
              确认覆盖
            </button>
          </div>
        </Modal>
      )}
    </Page>
  )
}
export function MapPage({ current }: { current?: string }) {
  const s = sectionById.get(current || '4.3') || sections[0]
  const ref = useRef<HTMLDivElement>(null)
  const d = useBook()
  const groups = [s.requires.map((id) => sectionById.get(id)!), [s], requiredBy(s.id)]
  const lines = groups.flatMap((g, k) =>
    k === 1
      ? []
      : g.map((_, i) => {
          const begin = k === 0 ? 0 : 100,
            y = (100 * (i + 0.5)) / g.length,
            end = 50
          return `M${begin} ${y} C50 ${y} 50 50 ${end} 50`
        }),
  )
  return (
    <Page
      title="知识图谱"
      wide
      subtitle="选择一个小节，查看它的先修知识与后续应用。点选相邻的小节可以继续追溯，点击当前小节可以阅读讲义。"
    >
      <div className="filter">
        <select
          value={s.id}
          aria-label="图谱中心"
          onChange={(e) => (location.hash = '#/map/' + e.target.value)}
        >
          {sections.map((t) => (
            <option key={t.id} value={t.id}>
              {label(t)}
            </option>
          ))}
        </select>
        <a className="action" href={unitLink(s.id)}>
          <BookOpen />
          阅读当前节
        </a>
      </div>
      <div className="dependencies" ref={ref}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {lines.map((path, i) => (
            <path d={path} key={i} />
          ))}
        </svg>
        {groups.map((g, k) => (
          <div key={k} className={'dep-column c' + k}>
            <h3>{['先修知识', '当前小节', '后续应用'][k]}</h3>
            <div className="dep-nodes">
              {g.length ? (
                g.map((t) => (
                  <div key={t.id}>
                    <a href={k === 1 ? unitLink(t.id) : '#/map/' + t.id}>
                      {d.read.includes(t.id) && <CheckCircle2 />}
                      {label(t)}
                      {k === 1 ? <BookOpen /> : <ArrowRight />}
                    </a>
                  </div>
                ))
              ) : (
                <div className="muted">无直接关联</div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="callout">
        <h2>{label(s)}</h2>
        <p>
          <Text>{s.opening}</Text>
        </p>
        <a href={unitLink(s.id)}>
          查看讲义
          <ArrowRight />
        </a>
      </div>
      <Trails />
    </Page>
  )
}
