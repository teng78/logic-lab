import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  Bookmark,
  Boxes,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  CircuitBoard as GateIcon,
  ClipboardList,
  Cpu,
  FileCheck2,
  FileText,
  FlaskConical,
  HardDrive,
  Layers3,
  MemoryStick,
  NotebookPen,
  Plug,
  SquareCode,
  SquareStack,
  Workflow,
  GitFork,
  Clock3,
} from 'lucide-react'
import { bookTitle } from '../content/book'
import { chapters, sections, sectionById, label, unitLink, homework, papers } from '../content/catalog'
import { labs } from '../labs/algoRegistry'
import { useBook } from '../core/storage'
import { Meter } from './Common'
import { figures } from '../figures'
import { HalfAdder } from './HalfAdder'

const icons = [Binary, GateIcon, Workflow, Clock3, SquareCode, Calculator, Boxes, Cpu, MemoryStick, Plug]
export function ChapterList({
  compact = false,
  active = '',
  openChapter = 0,
}: {
  compact?: boolean
  active?: string
  openChapter?: number
}) {
  const data = useBook()
  const [expanded, set] = useState<number[]>(openChapter ? [openChapter] : [])
  const all = expanded.length === chapters.length
  function toggle(n: number) {
    set((e) => (e.includes(n) ? e.filter((i) => i !== n) : [...e, n]))
  }
  return (
    <div className={'chapter-list ' + (compact ? 'compact' : '')}>
      <div className="spread">
        <h2>课程目录</h2>
        <button className="plain" onClick={() => set(all ? [] : chapters.map((c) => c.number))}>
          {all ? '全部收起' : '全部展开'}
          <ChevronDown className={all ? 'up' : ''} />
        </button>
      </div>
      {chapters.map((c) => {
        const open = expanded.includes(c.number)
        const done = c.sections.filter((s) => data.read.includes(s.id)).length
        const Icon = icons[c.number - 1]
        return (
          <div
            key={c.number}
            id={compact ? undefined : 'chapter-' + c.number}
            className={'chapter' + (open ? ' expanded' : '')}
          >
            <button className="ch-title" aria-expanded={open} onClick={() => toggle(c.number)}>
              {!compact && (
                <span className="ch-icon">
                  <Icon />
                </span>
              )}
              <span className="ch-no">
                {compact ? String(c.number).padStart(2, '0') : '第 ' + c.number + ' 章'}
              </span>
              <strong>{c.title}</strong>
              {!compact && (
                <span className="ch-count">
                  {done} / {c.sections.length} 节
                </span>
              )}
              <ChevronRight className={open ? 'down' : ''} />
            </button>
            {open && (
              <div className="ch-lessons">
                {c.sections.map((s) => (
                  <a
                    href={unitLink(s.id)}
                    key={s.id}
                    className={active === s.id ? 'active' : ''}
                    aria-current={active === s.id ? 'page' : undefined}
                  >
                    {data.read.includes(s.id) ? <CheckCircle2 className="read" /> : <Circle />}
                    <span>
                      {label(s)} {s.starred && <small>选读</small>}
                    </span>
                    {!compact && <small>第 {s.page} 页</small>}
                  </a>
                ))}
                <div className="ch-more">
                  <a href={'#/story/' + c.number}>本章串讲</a>
                  <a href={'#/sheets/' + c.number}>章末速查</a>
                  <a href={'#/homework/' + c.number}>课后习题</a>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
export function Resources() {
  const d = useBook()
  const wrong = Object.values(d.answers).filter((a) => !a.ok).length
  const mastered = Object.values(d.reviews).filter((r) => r.grade === 'known').length
  const links = [
    [SquareStack, '复习卡', 'cards', mastered + ' 张已掌握'],
    [FileCheck2, '错题本', 'mistakes', wrong + ' 道待订正'],
    [ClipboardList, '模拟卷', 'mock', ''],
    [BookOpen, '章末速查', 'sheets', ''],
    [NotebookPen, '我的笔记', 'notes', Object.keys(d.notes).length + ' 条'],
    [Bookmark, '我的书签', 'bookmarks', d.bookmarks.length + ' 个'],
    [HardDrive, '备份与恢复', 'backup', ''],
  ] as const
  return (
    <div className="home-box tools">
      <h2>复习工具</h2>
      {links.map(([Icon, title, path, count]) => (
        <a key={path} href={'#/' + path}>
          <Icon />
          <span>{title}</span>
          <small>{count}</small>
          <ChevronRight />
        </a>
      ))}
    </div>
  )
}
export function Home({ chapter }: { chapter?: string }) {
  const d = useBook()
  const target = sectionById.get(d.last) || sections[0]
  const read = d.read.length
  const percent = Math.round((read * 100) / (sections.length || 1))
  if (!target)
    return (
      <main id="main">
        <h1>暂无课程内容</h1>
      </main>
    )
  return (
    <main id="main" className="home shell">
      <section className="hero">
        <div className="hero-text">
          <h1>{bookTitle}</h1>
          <p>
            袁春风 主编　<span>机械工业出版社</span>
          </p>
          <div className="facts">
            <span>
              <BookOpen />
              {chapters.length} 章
            </span>
            <span>
              <Layers3 />
              {sections.length} 节
            </span>
            <a href="#/labs">
              <FlaskConical />
              {labs.length} 个实验
            </a>
            <a className="figure-total" href="#/figures">
              <Workflow />
              {Object.keys(figures).length} 幅图解
            </a>
            <a href="#/papers">
              <FileText />
              {papers.filter((p) => p.type !== '专题').length} 套试卷
            </a>
          </div>
          <div className="hero-cta">
            <a className="primary" href={unitLink(target.id)}>
              {d.last ? '继续学习' : '开始学习'}
              <ArrowRight />
            </a>
            <a className="resume" href={unitLink(target.id)}>
              {label(target)}
            </a>
          </div>
        </div>
        <HalfAdder />
      </section>
      <div className="home-body">
        <div>
          <ChapterList openChapter={Number(chapter) || 0} />
          <div className="home-bottom">
            <a href="#/examples">
              <BookOpen />
              例题索引<span>{sections.length} 道</span>
            </a>
            <a href="#/homework">
              <NotebookPen />
              教材习题<span>{homework.length} 题</span>
            </a>
            <a href="#/terms">
              <GitFork />
              术语表
              <ChevronRight />
            </a>
          </div>
        </div>
        <aside className="dashboard">
          <div className="home-box home-progress">
            <div className="spread">
              <h2>学习进度</h2>
              <a href="#/progress">
                查看详情
                <ChevronRight />
              </a>
            </div>
            <div className="spread reading">
              <strong>{percent}%</strong>
              <span>
                已读 {read} / {sections.length} 节
              </span>
            </div>
            <Meter value={read} total={sections.length} />
          </div>
          <Resources />
          <a className="text-link" href="#/sources">
            教材版本、校勘与资料来源
            <ArrowUpRight />
          </a>
        </aside>
      </div>
    </main>
  )
}
