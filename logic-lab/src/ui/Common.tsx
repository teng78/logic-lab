import { Fragment, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronRight, Copy, ExternalLink, Printer, X } from 'lucide-react'
import { mathFragments, mathHtml } from '../core/math'
import { sourceLabels, unitLink, sectionById } from '../content/catalog'
import type { SourceTag } from '../content/types'
// Make overflow keyboard-scrollable without adding a tab stop for each short formula.
// Recheck after layout changes (opening details, reflow or a new font).
function scrollAccess(el: HTMLElement | null) {
  if (!el || el.closest('button, a, .table-scroll')) return
  const measure = () => {
    if (el.scrollWidth > el.clientWidth + 1) {
      el.tabIndex = 0
      el.setAttribute('role', 'region')
      el.setAttribute('aria-label', (el.tagName === 'PRE' ? '代码' : '公式') + '，可用左右方向键滚动')
    } else {
      el.removeAttribute('tabindex')
      el.removeAttribute('role')
      el.removeAttribute('aria-label')
    }
  }
  const observer = new ResizeObserver(measure)
  observer.observe(el)
  if (el.firstElementChild) observer.observe(el.firstElementChild)
  return () => observer.disconnect()
}
export function Formula({ tex, block = false }: { tex: string; block?: boolean }) {
  try {
    const html = mathHtml(tex, block)
    return block ? (
      <div ref={scrollAccess} className="formula" dangerouslySetInnerHTML={{ __html: html }} />
    ) : (
      <span ref={scrollAccess} className="equation" dangerouslySetInnerHTML={{ __html: html }} />
    )
  } catch (e) {
    return (
      <code className="math-error" title={String(e)}>
        {tex}
      </code>
    )
  }
}
function words(s: string): ReactNode {
  return s.split(/(\*\*.+?\*\*|\[\[[^\]]+\]\]|`[^`\n]+`)/g).map((v, i) => {
    if (v.startsWith('**') && v.endsWith('**')) return <strong key={i}>{v.slice(2, -2)}</strong>
    if (v.startsWith('[[') && v.endsWith(']]')) {
      const id = v.slice(2, -2),
        sec = sectionById.get(id)
      return sec ? (
        <a key={i} href={unitLink(id)}>
          {id} {sec.title}
        </a>
      ) : (
        <span key={i} className="bad-link">
          {id}
        </span>
      )
    }
    if (v.startsWith('`') && v.endsWith('`')) return <code key={i}>{v.slice(1, -1)}</code>
    return v
  })
}
export function Text({ children }: { children: string }) {
  return (
    <>
      {mathFragments(children).map((s, i) =>
        i % 2 ? <Formula key={i} tex={s.slice(1, -1)} /> : <Fragment key={i}>{words(s)}</Fragment>,
      )}
    </>
  )
}
export function Prose({ children }: { children: string }) {
  return (
    <>
      {children.split(/\n\n+/).map((para, i) => (
        <p className="reading-paragraph" key={i}>
          <Text>{para}</Text>
        </p>
      ))}
    </>
  )
}
export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="steps">
      {items.map((s, i) => (
        <li key={i}>
          <Text>{s}</Text>
        </li>
      ))}
    </ol>
  )
}
export function Source({ tag, page }: { tag: SourceTag; page?: number }) {
  return (
    <span className="source-label">
      {sourceLabels[tag]}
      {page ? ' · 第 ' + page + ' 页' : ''}
    </span>
  )
}
export function Table({ data, stages = false }: { data: string[][]; stages?: boolean }) {
  if (!data.length) return null
  return (
    <div className="table-scroll" role="region" aria-label={data[0].join('、')} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {data[0].map((h, i) => (
              <th key={i} scope="col">
                <Text>{h}</Text>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.slice(1).map((r, j) => (
            <tr key={j}>
              {r.map((v, k) => (
                <td
                  key={k}
                  className={
                    stages
                      ? v === 'EX'
                        ? 'executing'
                        : ['停', '等'].includes(v)
                          ? 'stalled'
                          : undefined
                      : undefined
                  }
                >
                  <Text>{v}</Text>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export function Code({ text, lang = '代码' }: { text: string; lang?: string }) {
  const [copied, set] = useState('')
  const ref = useRef<HTMLElement>(null)
  function copy() {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        set('已复制')
        setTimeout(() => set(''), 1800)
      })
      .catch(select)
    if (!navigator.clipboard) select()
  }
  function select() {
    if (!ref.current) return
    const r = document.createRange()
    r.selectNodeContents(ref.current)
    const sel = window.getSelection()
    sel?.removeAllRanges()
    sel?.addRange(r)
    set('已选中，请手动复制')
  }
  return (
    <div className="codepane">
      <div>
        {lang}
        <button className="plain" onClick={copy}>
          {copied ? <Check /> : <Copy />}
          {copied || '复制'}
        </button>
      </div>
      <pre ref={scrollAccess}>
        <code ref={ref}>{text}</code>
      </pre>
    </div>
  )
}
export function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="out" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalLink size={14} />
    </a>
  )
}
export function PrintButton() {
  return (
    <button className="plain no-print" onClick={() => window.print()}>
      <Printer />
      打印
    </button>
  )
}
export function Bread({ links }: { links: [string, string][] }) {
  return (
    <nav aria-label="页面位置" className="crumbs no-print">
      <a href="#/">课程首页</a>
      {links.map(([href, name], i) => (
        <Fragment key={i}>
          <ChevronRight />
          {href ? <a href={href}>{name}</a> : <span>{name}</span>}
        </Fragment>
      ))}
    </nav>
  )
}
export function Page({
  title,
  subtitle,
  actions,
  children,
  back,
  wide = false,
}: {
  title: string
  subtitle?: ReactNode
  actions?: ReactNode
  children: ReactNode
  back?: [string, string]
  wide?: boolean
}) {
  return (
    <main id="main" className={'page ' + (wide ? 'wide' : '')}>
      <Bread links={[...(back ? [back] : []), ['', title]]} />
      <div className="page-head">
        <h1>{title}</h1>
        <div className="actions">{actions}</div>
      </div>
      {subtitle && <div className="lead">{subtitle}</div>}
      {children}
    </main>
  )
}
export function Modal({
  title,
  onClose,
  children,
  className = '',
}: {
  title: string
  onClose: () => void
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-focus]')?.focus()
    document.body.classList.add('locked')
    return () => {
      dialog.close()
      document.body.classList.remove('locked')
    }
  }, [])
  return (
    <dialog
      className={className}
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="modal-inner">
        <div className="modal-head">
          <h2 id={id}>{title}</h2>
          <button onClick={onClose} className="icon-btn" aria-label="关闭">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Empty({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      {children}
    </div>
  )
}
export function Meter({ value, total }: { value: number; total: number }) {
  return <progress aria-label="完成进度" max={total || 1} value={value} />
}
