import { useEffect, useLayoutEffect, useState } from 'react'
import { ChartNoAxesColumn, ChevronDown, Menu, Monitor, Moon, Search as Magnifier, Sun } from 'lucide-react'
import { bookTitle, chapterOf } from './content/book'
import { sectionById } from './content/catalog'
import { useWarning } from './core/storage'
import { parts, useHash, goToPart } from './ui/navigation'
import { Home, ChapterList, Resources } from './ui/Home'
import { Modal, Out, Page } from './ui/Common'
import { Search } from './ui/Search'
import { Lesson } from './ui/Lesson'
import { Backup, LessonsIndex, MapPage, Mistakes, Progress, Review, Saved } from './ui/Tools'
import { Sources } from './ui/Sources'
import { Papers, HomeworkPage } from './ui/Exams'
import { Story } from './ui/Story'
import { FigureIndex } from './ui/FigureIndex'
import { CpuPage } from './cpu/CpuPage'
import { MockExam } from './ui/Mock'
const nav = [
  ['', '课程首页'],
  ['story', '全书串讲'],
  ['labs', '互动实验'],
  ['cpu', '3D CPU'],
  ['papers', '习题与试卷'],
  ['map', '知识图谱'],
]
const themes = {
  light: { title: '浅色', icon: Sun, next: 'dark' },
  dark: { title: '深色', icon: Moon, next: 'auto' },
  auto: { title: '跟随系统', icon: Monitor, next: 'light' },
} as const
type Theme = keyof typeof themes
function ThemeButton() {
  const [theme, set] = useState<Theme>(() => {
    const t = document.documentElement.dataset.theme
    return t === 'dark' || t === 'light' ? t : 'auto'
  })
  const { title, icon: Icon } = themes[theme]
  const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  const next = theme === 'auto' ? (system === 'light' ? 'dark' : 'light') : theme === system ? 'auto' : system
  const desc = title + '，切换为' + themes[next].title
  function click() {
    set(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('logic-lab.theme', next)
    } catch {
      /* in-memory preference */
    }
  }
  return (
    <button className="icon-btn theme-btn" onClick={click} title={desc} aria-label={desc}>
      <Icon />
    </button>
  )
}
export function App() {
  const { hash, visit } = useHash(),
    [route, slug, part] = parts(hash)
  const [overlay, open] = useState(''),
    warning = useWarning()
  const close = () => open('')
  const current = route === 'lesson' && slug ? sectionById.get(slug) : undefined
  const navKey = ['homework', 'mock', 'papers'].includes(route)
    ? 'papers'
    : route === 'figures'
      ? 'labs'
      : ['chapter', 'lesson', 'examples', 'terms', 'sheets'].includes(route)
        ? ''
        : route
  const navLinks = nav.map(([key, title]) => (
    <a key={key} href={'#/' + key} aria-current={navKey === key ? 'page' : undefined}>
      {title}
    </a>
  ))
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        overlay ||
        document.querySelector('dialog[open]') ||
        (e.target as HTMLElement).closest?.('input,textarea,select,[contenteditable]')
      )
        return
      if (e.key === '/') {
        e.preventDefault()
        open('search')
      }
    }
    function sameLink(e: MouseEvent) {
      const a = (e.target as Element).closest?.('a')
      if (a?.getAttribute('href') === location.hash && a instanceof HTMLAnchorElement) {
        close()
        requestAnimationFrame(() => goToPart(route === 'lesson' || route === 'mock' ? part || '' : ''))
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', sameLink)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', sameLink)
    }
  }, [overlay, hash, part, route])
  useLayoutEffect(() => {
    open('')
    document.title = (document.querySelector('main h1')?.textContent || bookTitle) + ' · Logic Lab'
    const target =
      route === 'lesson' || route === 'mock' ? part : route === 'chapter' ? 'chapter-' + slug : undefined
    goToPart(target || '')
  }, [hash, part, route, slug, visit])
  const show = () => {
    switch (route) {
      case '':
      case 'chapter':
        return <Home chapter={slug} />
      case 'lesson':
        if (current) return <Lesson s={current} part={part} menu={() => open('menu')} />
        break
      case 'terms':
      case 'examples':
      case 'labs':
      case 'sheets':
        return <LessonsIndex type={route} chapter={Number(slug) || 0} />
      case 'figures':
        return <FigureIndex />
      case 'story':
        if (!slug || /^(?:[1-9]|10)$/.test(slug))
          return <Story n={Number(slug) || 1} code={part} key={slug + '-' + part} />
        break
      case 'cpu':
        return <CpuPage op={slug} sample={part} />
      case 'progress':
        return <Progress />
      case 'cards':
        return <Review />
      case 'mistakes':
        return <Mistakes />
      case 'notes':
        return <Saved notes />
      case 'bookmarks':
        return <Saved />
      case 'map':
        return <MapPage current={slug} />
      case 'backup':
        return <Backup />
      case 'homework':
        return <HomeworkPage chapter={slug} no={part} />
      case 'papers':
        return <Papers id={slug} question={part} />
      case 'mock':
        return <MockExam id={slug} />
      case 'sources':
        return <Sources />
    }
    return (
      <Page title="这个页面不存在">
        <a href="#/">返回课程目录</a>
      </Page>
    )
  }
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          const m = document.querySelector('main')
          if (m) {
            m.tabIndex = -1
            m.focus()
            m.scrollIntoView()
          }
        }}
      >
        跳到正文
      </a>
      <header className="topbar no-print">
        <div className={'topbar-inner ' + (current ? 'reader-width' : 'shell')}>
          <button className="icon-btn menu-btn" aria-label="打开菜单" onClick={() => open('menu')}>
            <Menu />
          </button>
          <a href="#/" className="brand">
            <img src="./gate.svg" width="35" height="35" alt="" />
            Logic Lab
          </a>
          <nav aria-label="主导航">{navLinks}</nav>
          <div className="right-tools">
            <button
              className="search-btn"
              aria-label="搜索课程、试题 /"
              aria-keyshortcuts="/"
              onClick={() => open('search')}
            >
              <Magnifier />
              <span>搜索课程、试题</span>
              <kbd>/</kbd>
            </button>
            <ThemeButton />
            <a className="icon-btn" href="#/progress" aria-label="学习进度" title="学习进度">
              <ChartNoAxesColumn />
            </a>
            <button
              className="icon-btn more-btn"
              aria-label="学习工具"
              title="学习工具"
              onClick={() => open('tools')}
            >
              <ChevronDown />
            </button>
          </div>
        </div>
      </header>
      {warning && (
        <div role="alert" className="storage-alert">
          {warning}
        </div>
      )}
      <div
        data-view={hash}
        key={
          ['story', 'cpu'].includes(route)
            ? route + visit
            : route + '-' + (slug || '') + (['papers', 'homework'].includes(route) ? '/' + part : '')
        }
      >
        {show()}
      </div>
      {!current && (
        <footer className="shell no-print">
          <span>
            Logic Lab　<a href="#/sources">教材与来源</a>
          </span>
          <div>
            <Out href="https://teng78.github.io/ics-lab/">ICS Lab</Out>
            <Out href="https://teng78.github.io/graph-lab/">Graph Lab</Out>
            <Out href="https://github.com/teng78/logic-lab">GitHub</Out>
          </div>
        </footer>
      )}
      {overlay === 'search' && <Search close={close} />}
      {(overlay === 'menu' || overlay === 'tools') && (
        <Modal title={overlay === 'menu' ? '课程导航' : '学习工具'} className="drawer" onClose={close}>
          <div
            onClick={(e) => {
              if ((e.target as Element).closest('a')) close()
            }}
          >
            <div className="drawer-links">
              {navLinks}
              <a href="#/progress">学习进度</a>
              <a href="#/homework">教材习题</a>
              <a href="#/examples">例题索引</a>
              <a href="#/terms">术语表</a>
            </div>
            {overlay === 'menu' && (
              <ChapterList compact active={current?.id} openChapter={current ? chapterOf(current.id) : 0} />
            )}
            <Resources />
            <a href="#/sources">教材与资料来源</a>
          </div>
        </Modal>
      )}
    </>
  )
}
