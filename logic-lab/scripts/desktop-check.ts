import { go, launch, captureErrors } from './browser'

const base = process.env.SCAN_BASE || 'http://localhost:4189/'
const sizes = [
  [1024, 768],
  [1280, 620],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
]
const paths = [
  '',
  'figures',
  'story/8',
  'lesson/8.5/understand',
  'lesson/8.5/show-8.5.2',
  'lesson/2.4/show-2.4.2',
  'lesson/5.1/show-5.1.1',
  'lesson/3.3/show-3.3.2',
  'cpu',
]
const browser = await launch()
const errors: string[] = []
try {
  const p = await browser.newPage({ reducedMotion: 'reduce' })
  captureErrors(p, errors)
  let r = 0
  for (const path of paths) {
    await go(p, base, '#/' + path)
    if (
      path !== 'cpu' &&
      (await p.evaluate(() =>
        performance.getEntriesByType('resource').some((url) => url.name.includes('/three-')),
      ))
    )
      throw Error('课程阅读时不应提前加载 Three.js')
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height })
      const { hits, details } = await p.evaluate(async () => {
        await document.fonts.ready
        const topic = document.querySelector('.topic-active')
        if (topic) topic.scrollIntoView()
        await new Promise<void>((ok) => requestAnimationFrame(() => requestAnimationFrame(() => ok())))
        const hits: string[] = [],
          details: string[] = []
        const all = (s: string) =>
          [...document.querySelectorAll<HTMLElement>(s)].filter((t) => t.offsetWidth && t.offsetHeight)
        const rect = (el: Element) => el.getBoundingClientRect()
        const gap = (a: DOMRect, b: DOMRect) =>
          Math.max(b.top - a.bottom, b.left - a.right, a.top - b.bottom, a.left - b.right)
        if (document.documentElement.scrollWidth > innerWidth + 1) hits.push('整页超宽')
        if (all('.topbar nav a').length !== 6) hits.push('主导航未完整显示')
        for (const el of all(
          '.topbar nav a,.cpu-picker button,.cpu-steps button,.cpu-tools button,.hero-cta a,.story-nav a,.figure-panel button,.discovery-link,.figure-body,.probe-inputs',
        )) {
          if (el.scrollWidth > el.clientWidth + 3) hits.push('控件内容超宽 ' + el.innerText.slice(0, 20))
          if (el.matches('.topbar nav a') && el.getBoundingClientRect().height > 76) hits.push('主导航换行')
        }
        for (const row of [
          '.topbar-inner > *',
          '.topbar nav a',
          '.cpu-stage .unit-label',
          '.cpu-picker button,.cpu-picker label',
          '.cpu-steps button',
          '.story-nav a',
          '.discovery-link',
        ]) {
          const items = all(row)
          items.forEach((x, i) =>
            items.slice(i + 1).forEach((y) => {
              if (gap(rect(x), rect(y)) < -1)
                hits.push('控件重叠 ' + x.innerText.slice(0, 18) + ' / ' + y.innerText.slice(0, 18))
            }),
          )
        }
        for (const el of all(
          '.figure-panel .figure-answer,.figure-panel,.cpu-stage,.cpu-steps,.cpu-detail .cpu-flow,.story-sim .timing-table',
        )) {
          const box = rect(el)
          const border = el.closest('.figure-body')
          const limit = border ? rect(border).bottom : innerHeight
          if (box.bottom > limit + 1 || box.top < 0)
            hits.push(el.className + ' 超出首屏 ' + Math.round(box.bottom - limit))
          if (el.matches('.cpu-steps,.figure-answer'))
            details.push(el.className + ' 底部 ' + Math.round(box.bottom))
        }
        if (document.querySelector('.cpu-screen')) {
          const stage = rect(document.querySelector('.cpu-stage')!)
          details.push(document.querySelector<HTMLElement>('.cpu-screen')!.dataset.mode!)
          for (const item of all('.unit-label')) {
            const b = rect(item)
            if (
              b.left < stage.left - 1 ||
              b.right > stage.right + 1 ||
              b.top < stage.top - 1 ||
              b.bottom > stage.bottom + 1
            )
              hits.push('部件标签被裁剪 ' + item.innerText)
          }
        }
        return { hits, details }
      })
      for (const issue of hits) errors.push(width + ' /' + path + ' ' + issue)
      if (path === 'cpu') console.log(width + ' × ' + height, details.join(' '))
      r++
    }
  }
  console.log('桌面布局', r, '组，问题', errors.length)
  if (errors.length) {
    console.error(errors.join('\n'))
    process.exitCode = 1
  }
} finally {
  await browser.close()
}
