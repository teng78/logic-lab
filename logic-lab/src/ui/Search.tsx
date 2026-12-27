import { useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Search as Magnifier } from 'lucide-react'
import { examLinks, homework, hwLink, items, label, sections, unitLink, labLink } from '../content/catalog'
import { labs } from '../labs/algoRegistry'
import { useBook } from '../core/storage'
import { guides, explanations } from '../content/teaching'
import { figures, figureLink } from '../figures'
import { Modal, Text } from './Common'

type Entry = { name: string; type: string; keys: string; href: string }
const norm = (s: string) => s.toLowerCase().normalize('NFKC').replace(/[\s-]/g, '')
const index: Entry[] = [
  {
    name: '3D CPU 数据通路',
    type: '实验',
    keys: 'CPU 架构 三维交互 模型 RV32I 处理器 RISC-V 取指 译码 分支 跳转',
    href: '#/cpu',
  },
  ...guides.map((g, k) => ({
    name: '第 ' + (k + 1) + ' 章串讲 · ' + g.name,
    type: '串讲',
    keys: [g.question, g.setup, g.insight, g.change, ...g.memory.flat(), '低温报警器 速记表 全书串讲'].join(
      ' ',
    ),
    href: '#/story/' + (k + 1),
  })),
  ...sections.flatMap((s) => [
    {
      name: explanations[s.id].title,
      type: '直观讲解',
      keys: [
        explanations[s.id].analogy,
        explanations[s.id].reasoning,
        explanations[s.id].limit,
        explanations[s.id].check.ask,
      ].join(' '),
      href: unitLink(s.id, 'understand'),
    },
    {
      name: label(s),
      type: '讲义',
      keys: [...s.terms, ...s.tips, s.opening, s.definition.name, s.definition.text].join(' '),
      href: unitLink(s.id),
    },
    ...s.topics
      .filter((t) => figures[t.id])
      .map((t) => ({
        name: figures[t.id].name,
        type: '交互图解',
        keys: '交互图解 ' + t.id + ' ' + t.title + ' ' + figures[t.id].prompt,
        href: figureLink(t.id),
      })),
    ...s.topics.map((t) => ({
      name: t.id + ' ' + t.title,
      type: '考点',
      keys: t.text + ' ' + (t.table?.flat().join(' ') || ''),
      href: unitLink(s.id, 't-' + t.id),
    })),
    { name: s.theorem.name, type: '推导', keys: s.theorem.statement, href: unitLink(s.id, 'proof') },
    { name: s.method.name, type: '方法', keys: s.method.steps.join(' '), href: unitLink(s.id, 'method') },
    { name: s.example.prompt, type: '例题', keys: s.example.answer, href: unitLink(s.id, 'example') },
  ]),
  ...labs.map((l) => ({ name: l.title, type: '实验', keys: l.id + ' ' + l.question, href: labLink(l.id) })),
  ...examLinks.map(({ paper, problem, href }) => ({
    name: paper.title + ' ' + problem.no + ' ' + problem.name,
    type: '试卷',
    keys: paper.id + ' ' + problem.task + ' ' + problem.answer,
    href,
  })),
  ...homework.map((h) => ({
    name: `第 ${h.chapter} 章习题 ${h.no}　${h.title}`,
    type: '习题',
    keys: h.chapter + '-' + h.no + ' ' + h.task + ' ' + h.result,
    href: hwLink(h),
  })),
  ...items.map((q) => ({ name: q.prompt, type: '练习', keys: q.from + ' ' + q.solution, href: q.href })),
].map((x) => ({ ...x, keys: norm(x.keys) }))
export function Search({ close }: { close: () => void }) {
  const [query, set] = useState(''),
    [selected, pick] = useState(0)
  const d = useBook()
  const refs = useRef<(HTMLAnchorElement | null)[]>([])
  const found = useMemo(() => {
    const q = norm(query)
    if (!q)
      return index.filter(
        (x) => x.type === '实验' && ['2.4', '4.2', '7.3', '8.5', '9.3'].some((id) => x.href === labLink(id)),
      )
    const exercise = /^(?:教材)?(?:习题)?(\d{1,2})[-–—](\d{1,2})$/.exec(
      query.normalize('NFKC').replace(/\s/g, ''),
    )
    if (exercise) {
      const [, chapter, no] = exercise
      return index.filter((x) => x.href === '#/homework/' + Number(chapter) + '/' + Number(no))
    }
    const results = index.concat(
      Object.entries(d.notes).map(([id, v]) => ({
        name: id + ' ' + v.slice(0, 120),
        type: '笔记',
        keys: norm(v),
        href: unitLink(id),
      })),
    )
    const score = (item: Entry) => {
      const s = norm(item.name)
      return s === q ? 4 : s.startsWith(q) ? 3 : s.includes(q) ? 2 : item.keys.includes(q) ? 1 : 0
    }
    return results
      .map((x) => ({ x, s: score(x) }))
      .filter((r) => r.s)
      .sort((a, b) => b.s - a.s)
      .map((v) => v.x)
  }, [query, d.notes])
  return (
    <Modal title="搜索课程" onClose={close} className="search-modal">
      <div className="search-line">
        <Magnifier />
        <input
          type="search"
          data-focus
          value={query}
          onChange={(e) => {
            set(e.target.value)
            pick(0)
            refs.current[0]?.parentElement?.scrollTo(0, 0)
          }}
          placeholder="章节、术语、题号（如 9-22）或笔记"
          aria-label="搜索课程"
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === 'Escape') {
              e.preventDefault()
              close()
              return
            }
            if (!found.length) return
            if (e.key === 'Enter') {
              e.preventDefault()
              refs.current[selected]?.click()
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              const n = (selected + (e.key === 'ArrowUp' ? -1 : 1) + found.length) % found.length
              pick(n)
              refs.current[n]?.scrollIntoView({ block: 'nearest' })
            }
          }}
        />
      </div>
      <div className="search-summary" role="status">
        {query ? '找到 ' + found.length + ' 条结果' : '试试这些实验'}
      </div>
      <div className="search-hits">
        {!found.length && <p>没有匹配内容。可以试试“卡诺图”“Booth”或“8.5”。</p>}
        {found.map((x, i) => (
          <a
            key={i}
            href={x.href}
            ref={(el) => {
              refs.current[i] = el
            }}
            onClick={close}
            className={i === selected ? 'is-selected' : ''}
          >
            <small>{x.type}</small>
            <span>{x.type === '笔记' ? x.name : <Text>{x.name}</Text>}</span>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </Modal>
  )
}
