import { useEffect, useId, useState } from 'react'
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import { Text, Prose } from './Common'
import { toggle, update, useBook, writeNote } from '../core/storage'
import { answer, gradeRecord, type Rating } from '../core/study'
import type { Item, Flash } from '../content/catalog'

export function LessonActions({ id }: { id: string }) {
  const data = useBook(),
    read = data.read.includes(id),
    saved = data.bookmarks.includes(id)
  return (
    <div className="actions no-print">
      <button
        className={'action ' + (read ? 'done' : '')}
        onClick={() => toggle('read', id)}
        aria-pressed={read}
      >
        {read ? <CheckCircle2 /> : <Circle />}
        {read ? '已读完' : '标为已读'}
      </button>
      <button
        className={'icon-btn bordered ' + (saved ? 'on' : '')}
        onClick={() => toggle('bookmarks', id)}
        aria-label={saved ? '移除书签' : '添加书签'}
        aria-pressed={saved}
        title={saved ? '移除书签' : '添加书签'}
      >
        <Bookmark fill={saved ? 'currentColor' : 'none'} />
      </button>
    </div>
  )
}
export function Note({ id }: { id: string }) {
  const inputId = useId()
  const val = useBook().notes[id] || ''
  return (
    <div className="note no-print">
      <label htmlFor={inputId}>本节笔记</label>
      <textarea
        id={inputId}
        value={val}
        maxLength={20000}
        placeholder="记下容易混淆的条件…"
        onChange={(e) => writeNote(id, e.target.value)}
      />
      <small>自动保存到本机浏览器</small>
    </div>
  )
}
export function Choices({
  item,
  selected,
  graded,
  choose,
}: {
  item: Item
  selected?: number
  graded: boolean
  choose: (i: number) => void
}) {
  return (
    <div className="options" role="group" aria-label="单选">
      {item.options.map((v, i) => {
        const checked = selected === i,
          correct = graded && item.answer === i,
          wrong = graded && checked && !correct
        return (
          <button
            key={i}
            type="button"
            disabled={graded}
            className={correct ? 'correct' : wrong ? 'incorrect' : checked ? 'chosen' : ''}
            aria-pressed={checked}
            onClick={() => choose(i)}
          >
            <span className="letter">{String.fromCharCode(i + 65)}</span>
            <span>
              <Text>{v}</Text>
            </span>
            {correct ? <CheckCircle2 /> : wrong ? <XCircle /> : checked ? <Check /> : null}
          </button>
        )
      })}
    </div>
  )
}
export function Feedback({ item, ok }: { item: Item; ok: boolean }) {
  return (
    <div className={'feedback ' + (ok ? 'success' : 'warning')} role="status">
      <b>{ok ? '回答正确' : '参考答案为 ' + String.fromCharCode(item.answer + 65)}</b>
      <Prose>{item.solution}</Prose>
    </div>
  )
}
export function Exercise({ item, id, redo = false }: { item: Item; id?: string; redo?: boolean }) {
  const old = useBook().answers[item.id]
  const [choice, pick] = useState<number | undefined>(redo ? undefined : old?.choice)
  const [hints, reveal] = useState(0)
  const [graded, set] = useState(!redo && !!old)
  const ok = choice === item.answer
  function submit() {
    if (choice === undefined || graded) return
    set(true)
    const now = Date.now()
    update((d) => {
      d.answers[item.id] = answer(d.answers[item.id], item, choice, now)
    })
  }
  return (
    <div className="exercise" id={id} data-exercise={item.id}>
      <div className="q-stem">
        <span>{String(item.order).padStart(2, '0')}</span>
        <div>
          <Text>{item.prompt}</Text>
        </div>
      </div>
      <Choices item={item} selected={choice} graded={graded} choose={pick} />
      {!!hints && (
        <div className="hints">
          {item.hints.slice(0, hints).map((v, i) => (
            <p key={i}>
              提示 {i + 1}　<Text>{v}</Text>
            </p>
          ))}
        </div>
      )}
      {graded && <Feedback ok={ok} item={item} />}
      <div className="spread no-print">
        {!graded ? (
          <>
            <button className="plain" disabled={hints >= 2} onClick={() => reveal(hints + 1)}>
              <Lightbulb />
              {hints === 2 ? '提示已展开' : '查看提示 ' + (hints + 1) + '/2'}
            </button>
            <button className="primary" disabled={choice === undefined} onClick={submit}>
              提交答案
            </button>
          </>
        ) : (
          <>
            <span className="muted">{ok ? (old?.misses ? '已订正' : '已答对') : '已加入错题本'}</span>
            <button
              className="plain"
              onClick={() => {
                set(false)
                pick(undefined)
                reveal(0)
              }}
            >
              <RotateCcw />
              再做一次
            </button>
          </>
        )}
      </div>
    </div>
  )
}
export function Flashcard({
  card,
  grade,
  onFlip,
}: {
  card: Flash
  grade: (g: Rating) => void
  onFlip?: (open: boolean) => void
}) {
  const [open, set] = useState(false)
  const status = useBook().reviews[card.id]
  const reveal = () => {
    set(!open)
    onFlip?.(!open)
  }
  const save = (g: Rating) => {
    const now = Date.now()
    update((d) => {
      d.reviews[card.id] = gradeRecord(d.reviews[card.id], g, now)
    })
    set(false)
    grade(g)
  }
  return (
    <div className="flash" data-card={card.id}>
      <button className="flash-body" aria-expanded={open} onClick={reveal}>
        <small>
          {open
            ? '答案'
            : status
              ? '上次' + { forgot: '忘记', unsure: '模糊', known: '掌握' }[status.grade]
              : '问题'}
        </small>
        <span>
          <Text>{open ? card.back : card.front}</Text>
        </span>
        <small>{open ? '返回问题' : '点击查看答案'}</small>
      </button>
      {open && (
        <div className="rates">
          <button onClick={() => save('forgot')}>
            忘记 <small>5 分钟</small>
          </button>
          <button onClick={() => save('unsure')}>
            模糊 <small>1 天</small>
          </button>
          <button onClick={() => save('known')}>
            掌握 <small>{[3, 7, 14, 30][Math.min(status?.streak || 0, 3)]} 天</small>
          </button>
        </div>
      )}
    </div>
  )
}
export function Deck({ list, source = false }: { list: Flash[]; source?: boolean }) {
  const [target, select] = useState(list[0]?.id)
  const [msg, setMsg] = useState('')
  const i = Math.max(
      0,
      list.findIndex((c) => c.id === target),
    ),
    card = list[i]
  useEffect(() => {
    if (!msg) return
    const timer = window.setTimeout(() => setMsg(''), 3500)
    return () => window.clearTimeout(timer)
  }, [msg])
  if (!card) return <p className="empty">当前筛选下没有需要复习的卡片。</p>
  function step(n: number) {
    select(list[(i + n + list.length) % list.length].id)
  }
  return (
    <div className="deck">
      <div className="spread">
        <span>
          {source ? <a href={card.href}>{card.from}</a> : '复习卡'}　{i + 1} / {list.length}
        </span>
        {list.length > 1 && (
          <div className="actions no-print">
            <button className="icon-btn" aria-label="上一张" onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
            <button className="icon-btn" aria-label="下一张" onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
      <div className="no-print">
        <Flashcard
          key={card.id}
          card={card}
          grade={(g) => {
            setMsg('已记录「' + { forgot: '忘记', unsure: '模糊', known: '掌握' }[g] + '」')
            step(1)
          }}
        />
        <span className="deck-msg" role="status">
          {msg}
        </span>
      </div>
      <div className="print-only">
        {list.map((c) => (
          <div key={c.id}>
            <b>
              <Text>{c.front}</Text>
            </b>
            <p>
              <Text>{c.back}</Text>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
