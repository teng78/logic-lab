import { audit, go, captureErrors, launch, routes } from './browser'
import { labs } from '../src/labs/algoRegistry'
import { sectionById } from '../src/content/catalog'

const base = process.env.SCAN_BASE || 'http://localhost:4189/'
const issues: string[] = [],
  links = new Set<string>()
const screens = [
  [1440, 900],
  [1280, 720],
  [390, 844],
]
const print = process.env.SCAN_PRINT === '1'
const samples = process.env.SCAN_PATH ? process.env.SCAN_PATH.split(',') : routes
function valid(ref: string) {
  if (routes.includes(ref)) return true
  const [, kind, id, target] = ref.split('/')
  if (kind === 'story' || kind === 'cpu')
    return /^#\/(?:story\/(?:[1-9]|10)|cpu\/(?:lw|sw|add|slt|blt|jal))(?:\/[0-9A-F]{6})?$/.test(ref)
  if (kind === 'lesson') {
    const s = sectionById.get(id)
    return (
      !!s &&
      [
        'concept',
        'understand',
        'proof',
        'summary',
        'example',
        'method',
        'practice',
        'cards',
        'related',
        ...s.topics.map((t) => 't-' + t.id),
        ...s.topics.map((t) => 'show-' + t.id),
        ...s.practice.map((_, k) => 'practice-' + k),
        ...labs.filter((l) => l.section === id).map((l) => 'lab-' + l.id),
      ].includes(target)
    )
  }
  return kind === 'homework' && id === '0'
}
async function scan() {
  const browser = await launch()
  console.log('Chrome', browser.version(), base, '路径数', samples.length)
  try {
    for (const [width, height] of print ? [[680, 998]] : screens) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
      if (print) await page.emulateMedia({ media: 'print' })
      const before = issues.length
      captureErrors(page, issues)
      let tables = 0,
        cells = 0,
        formulas = 0,
        paragraphs = 0,
        count = 0
      for (const ref of samples) {
        try {
          await go(page, base, ref)
          const r = await audit(page, print ? 'print' : 'screen')
          for (const error of r.errors) issues.push(`${width} ${ref} ${error}`)
          for (const href of r.refs) links.add(href)
          paragraphs += r.paragraphs
          tables += r.tables
          cells += r.cells
          formulas += r.math
          count += r.labs
        } catch (e) {
          issues.push(`${width} ${ref} ${e}`)
          if (!(await page.locator('[data-view]').count())) throw e
        }
      }
      console.log(
        `${width}×${height} ${print ? '打印' : '屏幕'}  路径 ${samples.length}，正文段落 ${paragraphs}，表 ${tables}，单元格 ${cells}，公式节点 ${formulas}，实验 ${count}，问题 ${issues.length - before}`,
      )
      await page.close()
    }
  } finally {
    await browser.close()
  }
  for (const link of links) if (!valid(link)) issues.push('坏链接 ' + link)
  console.log('去重站内链接', links.size, '问题', issues.length)
  if (issues.length) {
    console.error(issues.join('\n'))
    process.exitCode = 1
  }
}
await scan()
