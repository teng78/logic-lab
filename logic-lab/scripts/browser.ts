import { chromium, type Page } from 'playwright'
import {
  chapters,
  examLinks,
  homework,
  hwLink,
  paperLink,
  papers,
  sections,
  unitLink,
} from '../src/content/catalog'

export const urlFor = (base: string, path: string) => base.replace(/#.*$/, '') + path
const staticPages = [
  '',
  'examples',
  'figures',
  'terms',
  'story',
  'labs',
  'sheets',
  'papers',
  'homework',
  'mock',
  'cards',
  'progress',
  'map',
  'mistakes',
  'bookmarks',
  'notes',
  'backup',
  'sources',
]
export const routes = [
  ...new Set([
    '#/cpu',
    '#/cpu/jal',
    ...staticPages.map((n) => '#/' + n),
    ...sections.map((s) => unitLink(s.id)),
    ...chapters.flatMap((c) =>
      ['#/chapter/', '#/sheets/', '#/story/', '#/homework/'].map((s) => s + c.number),
    ),
    ...sections.map((s) => '#/map/' + s.id),
    ...papers.map((p) => paperLink(p)),
    ...examLinks.map((x) => x.href),
    ...homework.map(hwLink),
  ]),
]
export const launch = () => chromium.launch({ channel: 'chrome', headless: true })
export function captureErrors(page: Page, list: string[]) {
  page.on('pageerror', (e) => list.push(page.url() + ' pageerror ' + e.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning')
      list.push(page.url() + ' console ' + msg.type() + ' ' + msg.text())
  })
  page.on('response', (res) => {
    if (res.status() >= 400) list.push('HTTP ' + res.status() + ' ' + res.url())
  })
}
export async function go(page: Page, base: string, path: string) {
  if (!page.url().includes('#/'))
    await page.goto(urlFor(base, path), { waitUntil: 'domcontentloaded', timeout: 60000 })
  else
    await page.evaluate((hash) => {
      location.hash = hash
    }, path)
  await page.locator('[data-view="' + path + '"] main h1').waitFor({ state: 'visible', timeout: 15000 })
  if (path.startsWith('#/cpu'))
    await page.locator('.cpu-screen:not([data-mode=loading])').waitFor({ state: 'attached', timeout: 15000 })
}
export async function audit(page: Page, mode: 'screen' | 'print' = 'screen') {
  return page.evaluate(async (mode) => {
    const errors: string[] = []
    const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector))
    // Expand secondary explanation, exercise lab and chapter details as well.
    all('main details').forEach((d) => ((d as HTMLDetailsElement).open = true))
    void document.body.offsetHeight
    await document.fonts.ready
    const scrollTargets = all('main .codepane pre,main .formula,main .equation').filter(
      (el) => !el.closest('button, a, .table-scroll') && el.scrollWidth > el.clientWidth + 2,
    )
    if (mode === 'screen' && scrollTargets.length) {
      // Allow ResizeObserver to run for any details that the scan just opened.
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      )
      for (const el of scrollTargets)
        if (el.tabIndex < 0 && el.scrollWidth > el.clientWidth + 2)
          errors.push('键盘无法滚动 ' + el.className + ' ' + el.innerText.slice(0, 35))
    }
    const root = document.documentElement
    const title = document.querySelector('main h1')?.textContent?.trim() || ''
    if (!title || all('main h1').length !== 1 || /不存在|暂无课程/.test(title))
      errors.push('标题异常 ' + title)
    if (root.scrollWidth > root.clientWidth + 1)
      errors.push('整页横向溢出 ' + root.scrollWidth + ' > ' + root.clientWidth)
    if (all('.error,.math-error,.bad-link,.katex-error').length) errors.push('实验、公式或引用异常')
    if (/尚未实现|\uFFFD/.test(document.body.innerText)) errors.push('未完成的内容或乱码')
    const ids = all('[id]').map((el) => el.id)
    for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) errors.push('重复 id ' + id)
    const shown = (e: HTMLElement) => e.offsetWidth && e.offsetHeight
    const info = (e: HTMLElement) =>
      e.tagName + ' ' + e.className + ' ' + (e.innerText || '').trim().slice(0, 32)
    const paragraphs = all(
      [
        '.reading-paragraph',
        '.article section > p',
        '.opening > p',
        '.method-details > p',
        '.statement',
        '.prose > p:not(.small-print)',
        '.callout > p',
        '.errata p',
        '.answer-strip',
        '.article .caution',
        '.prose .caution',
        '.lab > p',
        '.hints > p',
        '.feedback > p',
        '.q-stem > div',
      ].join(','),
    ).filter(shown)
    for (const el of paragraphs) {
      const cs = getComputedStyle(el)
      if (Math.abs(parseFloat(cs.textIndent) / parseFloat(cs.fontSize) - 2) > 0.002)
        errors.push('正文首行缩进异常 ' + info(el))
      if (el.scrollWidth > el.clientWidth + 2) errors.push('段落超宽 ' + info(el))
    }
    for (const el of all(
      'main :is(h1,h2,h3,li,th,td,pre,code,button,.source-label,.q-stem > span,.formula,.equation,.katex)',
    ).filter(shown)) {
      if (parseFloat(getComputedStyle(el).textIndent) !== 0) errors.push('非正文继承缩进 ' + info(el))
    }
    const cells = all('main table :is(th,td)').filter(shown)
    for (const el of all(
      'main .table-scroll,main .wave-scroll,main .codepane pre,main .equation,main .formula',
    ).filter(shown)) {
      const overflow = el.scrollWidth > el.clientWidth + 2
      if (el.closest('td,th') && el.matches('.equation') && mode === 'screen') continue
      if (overflow && (mode === 'print' || !['auto', 'scroll'].includes(getComputedStyle(el).overflowX)))
        errors.push('横向裁切 ' + el.scrollWidth + '/' + el.clientWidth + ' ' + info(el))
    }
    if (mode === 'print') {
      for (const cell of cells)
        if (cell.scrollWidth > cell.clientWidth + 3)
          errors.push('打印单元格超宽 ' + cell.scrollWidth + '/' + cell.clientWidth + ' ' + info(cell))
    }
    if (mode === 'screen') {
      for (const cell of cells) {
        if (cell.offsetWidth < 60 && cell.innerText.trim().length >= 6)
          errors.push('单元格挤压 ' + cell.offsetWidth + ' ' + info(cell))
        if (cell.scrollWidth > cell.clientWidth + 2) errors.push('单元格超宽 ' + info(cell))
      }
      for (const el of all(
        'main h1,main p,main .index-row,main .lab,main .metrics,main .options button,main .action,main .q-stem,main .k-cells,main .steps li,main .pager',
      ).filter(shown)) {
        if (
          el.scrollWidth > el.clientWidth + 3 &&
          !['auto', 'scroll'].includes(getComputedStyle(el).overflowX)
        )
          errors.push('文本或控件溢出 ' + info(el))
      }
    }
    return {
      errors: [...new Set(errors)],
      title,
      paragraphs: paragraphs.length,
      math: all('.katex').length,
      tables: all('main table').filter(shown).length,
      cells: cells.length,
      labs: all('main [data-lab]').filter(shown).length,
      refs: [...new Set(all('a[href^="#/"]').map((a) => a.getAttribute('href')!))],
    }
  }, mode)
}
