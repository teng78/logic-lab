import { AxeBuilder } from '@axe-core/playwright'
import { go, launch } from './browser'

const base = process.env.SCAN_BASE || 'http://localhost:4189/'
const paths = process.env.SCAN_PATH?.split(',').map((p) => p.replace(/^#\//, '')) || [
  '',
  'labs',
  'figures',
  'cpu',
  'story/1',
  'story/4',
  'story/8',
  'lesson/6.3/understand',
  'lesson/2.4/show-2.4.2',
  'lesson/3.3/show-3.3.2',
  'lesson/8.5/show-8.5.2',
  'lesson/1.3/lab-1.3-ieee',
  'lesson/2.4/lab-2.4',
  'lesson/4.2/lab-4.2',
  'lesson/4.3/lab-4.3',
  'lesson/8.5/lab-8.5',
  'papers',
  'papers/2021/3',
  'homework/9/22',
  'map',
  'mock',
  'cards',
  'progress',
  'backup',
  'sources',
]
const browser = await launch()
const problems = new Map<string, string[]>()
const incomplete = new Set<string>()
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      colorScheme: width === 390 ? 'dark' : 'light',
      reducedMotion: 'reduce',
    })
    const page = await context.newPage()
    for (const path of paths) {
      await go(page, base, '#/' + path)
      await page.evaluate(() => document.fonts.ready)
      const report = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      for (const item of report.incomplete) incomplete.add(item.id)
      for (const v of report.violations) {
        const key = v.id + ' ' + v.help
        const group = problems.get(key) ?? []
        group.push(`${width} #/${path} (${v.nodes.length})`)
        for (const node of v.nodes) {
          const desc = String(node.target) + ' ' + node.failureSummary
          if (!group.includes(desc)) group.push(desc)
        }
        problems.set(key, group)
      }
    }
    await context.close()
    console.log(width, '检查页面', paths.length)
  }
} finally {
  await browser.close()
}
console.log('需人工判断的规则', Array.from(incomplete).join(', '))
for (const [message, hits] of problems) console.error(message + '\n' + hits.join('\n'))
console.log('触发违规的规则数', problems.size)
if (problems.size) process.exitCode = 1
