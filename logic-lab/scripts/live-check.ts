import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import type { Page } from 'playwright'
import { audit, go, captureErrors, launch, routes } from './browser'

const root = new URL(process.env.LIVE_BASE || 'https://teng78.github.io/logic-lab/')
if (!root.pathname.endsWith('/')) root.pathname += '/'
const token = Date.now().toString(36)
const base = root.href + '?verify=' + token
const issues: string[] = []
const out = 'dist'
function listFiles(path: string): string[] {
  return readdirSync(path).flatMap((file) => {
    const full = join(path, file)
    return statSync(full).isDirectory() ? listFiles(full) : [full]
  })
}
async function checkAssets(page: Page) {
  const entries = listFiles(out).map((file) => ({
    path: relative(out, file).split(sep).join('/'),
    sha: createHash('sha256').update(readFileSync(file)).digest('hex'),
  }))
  if (!entries.find((e) => e.path === 'index.html')) throw Error('请先构建 dist')
  let checked = 0
  // Use the same trusted browser session for the document, stylesheet, chunks and local fonts.
  const digests = await page.evaluate(
    async ({ entries, token }) => {
      const result: Record<string, string> = {}
      const jobs = [...entries]
      async function worker() {
        let job
        while ((job = jobs.shift())) {
          const { path, sha } = job
          for (let attempt = 0; attempt < 3; attempt++) {
            try {
              const url = new URL(path, document.baseURI)
              url.search = '?verify=' + token + '-' + attempt
              const response = await fetch(url, {
                credentials: 'omit',
                cache: 'no-store',
                signal: AbortSignal.timeout(30000),
              })
              if (!response.ok) throw Error('HTTP ' + response.status)
              const bytes = new Uint8Array(
                await crypto.subtle.digest('SHA-256', await response.arrayBuffer()),
              )
              result[path] = Array.from(bytes, (n) => n.toString(16).padStart(2, '0')).join('')
              if (result[path] === sha) break
            } catch (error) {
              result[path] = String(error)
            }
          }
        }
      }
      await Promise.all(Array.from({ length: 4 }, worker))
      return result
    },
    { entries, token },
  )
  for (const entry of entries) {
    if (digests[entry.path] !== entry.sha)
      issues.push(entry.path + ' 本地 ' + entry.sha + ' 线上 ' + digests[entry.path])
    else checked++
  }
  console.log(
    'SHA-256 与本地相同',
    checked + '/' + entries.length,
    '首页指纹',
    entries.find((e) => e.path === 'index.html')!.sha,
  )
}
const browser = await launch()
try {
  console.log(browser.version(), root.href)
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: 'reduce',
      colorScheme: width < 600 ? 'dark' : 'light',
    })
    captureErrors(page, issues)
    await go(page, base, '#/')
    const half = page.locator('.half-hint b')
    const initial = await half.innerText()
    const input = page.getByRole('button', { name: '切换输入 B' })
    await input.click()
    if (!initial.includes('01₂') || !(await half.innerText()).includes('10₂')) issues.push('半加器结果错误')
    await input.click()
    if (width === 1440) await checkAssets(page)
    let labs = 0,
      paragraphs = 0,
      math = 0,
      links = 0
    for (const hash of routes) {
      await go(page, base, hash)
      const report = await audit(page)
      for (const e of report.errors) issues.push(width + ' ' + hash + ' ' + e)
      paragraphs += report.paragraphs
      labs += report.labs
      math += report.math
      links += report.refs.length
    }
    if (!math || !labs || !links) issues.push('没有渲染公式、实验或链接')
    console.log(
      width + '×' + height,
      '路径',
      routes.length,
      '实验',
      labs,
      '正文段落',
      paragraphs,
      '公式节点',
      math,
      '累计问题',
      issues.length,
    )
    await page.close()
  }
} finally {
  await browser.close()
}
if (issues.length) {
  console.error(issues.join('\n'))
  process.exitCode = 1
}
