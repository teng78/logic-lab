import { launch, go, captureErrors } from './browser'
import { sections } from '../src/content/catalog'
import { figures, figureLink } from '../src/figures'
const base = process.env.SCAN_BASE || 'http://localhost:4189/'
const issues: string[] = []
const chrome = await launch()
console.log('检查图解', chrome.version(), base)
try {
  for (const [width, height] of [
    [1280, 620],
    [1024, 768],
    [1440, 900],
    [1280, 720],
    [390, 844],
  ]) {
    if (process.env.SCAN_HEIGHT && Number(process.env.SCAN_HEIGHT) !== height) continue
    const page = await chrome.newPage({
      viewport: { width, height },
      reducedMotion: 'reduce',
      colorScheme: height === 620 ? 'dark' : 'light',
    })
    page.setDefaultTimeout(6000)
    captureErrors(page, issues)
    const before = issues.length,
      scrolling: string[] = [],
      partial: string[] = []
    let count = 0,
      changed = 0
    for (const s of sections) {
      for (const t of s.topics) {
        const path = figureLink(t.id)
        if (!figures[t.id]) throw Error(t.id + ' 未注册图解')
        await go(page, base, path)
        const r = await page.evaluate(
          async ({ id, doChange, desktop }) => {
            const panel = document.querySelector<HTMLElement>('[data-figure="' + id + '"]')!
            if (!panel) throw Error('缺失图解 ' + id)
            const errors: string[] = []
            const twoFrames = () =>
              new Promise<void>((ok) => requestAnimationFrame(() => requestAnimationFrame(() => ok())))
            await document.fonts.ready
            const article = document.querySelector('main')!,
              root = document.documentElement
            const top = document.getElementById('t-' + id)!
            const left = top.getBoundingClientRect(),
              right = panel.getBoundingClientRect()
            if (
              desktop &&
              (left.right > right.left || left.top > 200 || right.top > 130 || right.bottom > innerHeight + 1)
            )
              errors.push(
                '分栏位置错误 ' + JSON.stringify([left.right, left.top, right.left, right.top, right.bottom]),
              )
            if (!desktop && panel.parentElement !== top) errors.push('窄屏未就地显示')
            const body = panel.querySelector<HTMLElement>('.figure-body')!
            const result = panel.querySelector<HTMLElement>('.figure-result')!
            function audit() {
              if (desktop) {
                const panelLimit = panel.getBoundingClientRect().bottom
                if (body.getBoundingClientRect().bottom > panelLimit + 1) errors.push('面板底部被裁剪')
                const links = body.querySelector('.figure-links')!
                body.scrollTop = body.scrollHeight
                if (links.getBoundingClientRect().bottom > panelLimit + 1) errors.push('底部扩展阅读不可达')
                body.scrollTop = 0
              }
              if (
                root.scrollWidth > innerWidth + 2 ||
                article.scrollWidth > article.clientWidth + 3 ||
                body.scrollWidth > body.clientWidth + 2
              )
                errors.push(
                  '横向溢出 ' +
                    [
                      root.scrollWidth,
                      article.scrollWidth - article.clientWidth,
                      body.scrollWidth - body.clientWidth,
                    ].join('/'),
                )
              const boxes = panel.querySelectorAll<HTMLElement>(
                'p,button,td,th,pre,.figure-ctrl,.figure-result,.figure-values>div,.signal-flow>div,.figure-nav,.figure-bits,.figure-bars>div' +
                  (desktop ? ',.table-scroll' : ''),
              )
              for (const el of boxes) {
                if (el.scrollWidth > el.clientWidth + 3)
                  errors.push(
                    '元素超宽 ' +
                      el.className +
                      ' ' +
                      el.innerText.slice(0, 32) +
                      ' ' +
                      el.scrollWidth +
                      '/' +
                      el.clientWidth,
                  )
                if (
                  el.tagName === 'P' &&
                  Math.abs(
                    parseFloat(getComputedStyle(el).textIndent) / parseFloat(getComputedStyle(el).fontSize) -
                      2,
                  ) > 0.002
                )
                  errors.push('段落缩进异常')
              }
              if (
                !result.innerText.trim() ||
                /undefined|Infinity|未实现|�/.test(result.innerText) ||
                (id !== '1.3.3' && result.innerText.includes('NaN'))
              )
                errors.push('演示结果异常')
            }
            audit()
            if (desktop) {
              const controls = Array.from(
                panel.querySelectorAll<HTMLElement>('.figure-top button,.figure-top a,.figure-nav a'),
              )
              for (const button of controls) {
                const b = button.getBoundingClientRect()
                if (
                  b.height > 0 &&
                  document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)?.closest('a,button') !==
                    button
                )
                  errors.push('操作按钮被覆盖')
              }
            }
            const baseline = result.innerHTML
            let acted = false
            const partial =
              result.querySelector('.figure-answer')!.getBoundingClientRect().bottom >
              Math.min(body.getBoundingClientRect().bottom, panel.getBoundingClientRect().bottom) + 1
            if (desktop && partial)
              errors.push(
                '默认结论未与操作同屏 ' +
                  Math.ceil(
                    result.querySelector('.figure-answer')!.getBoundingClientRect().bottom -
                      body.getBoundingClientRect().bottom,
                  ) +
                  'px',
              )
            if (doChange) {
              const ctrl = panel.querySelector<HTMLElement>('.figure-ctrl')!
              for (const el of ctrl.querySelectorAll<HTMLInputElement | HTMLButtonElement>(
                'input[type=range], .bit-switches button, button:not([aria-pressed=true])',
              )) {
                if (el instanceof HTMLInputElement) {
                  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(
                    el,
                    el.value === el.min ? el.max : el.min,
                  )
                  el.dispatchEvent(new Event('input', { bubbles: true }))
                } else el.click()
                await twoFrames()
                if (result.innerHTML !== baseline) {
                  acted = true
                  break
                }
              }
              if (!acted) errors.push('输入变更后结果始终未变')
              audit()
              panel.querySelector<HTMLButtonElement>('.figure-top button')!.click()
              await twoFrames()
              if (result.innerHTML !== baseline) errors.push('未恢复默认结果')
            }
            return {
              errors: [...new Set(errors)],
              scroll: body.scrollHeight > body.clientHeight + 3,
              partial,
              acted,
            }
          },
          { id: t.id, doChange: height === 720, desktop: width >= 961 },
        )
        if (r.scroll) scrolling.push(t.id)
        if (r.partial) partial.push(t.id)
        if (r.acted) changed++
        for (const issue of r.errors) issues.push(width + '×' + height + ' ' + path + ' ' + issue)
        count++
      }
    }
    console.log(
      width + '×' + height,
      '图解',
      count,
      '实际改参并复位',
      changed,
      '问题',
      issues.length - before,
      '面板可竖滚',
      scrolling.length,
      '结论需下滚',
      partial.length,
      partial.join(' '),
    )
    await page.close()
  }
} finally {
  await chrome.close()
}
console.log('图解问题', issues.length)
if (issues.length) {
  console.error(issues.join('\n'))
  process.exitCode = 1
}
