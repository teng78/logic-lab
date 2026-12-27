import { homework, papers, sectionById, sections } from '../src/content/catalog'
import { mathHtml, mathFragments } from '../src/core/math'

import { teaching } from '../src/content/teaching'
let inline = 0,
  display = 0,
  refs = 0
const errors: string[] = []
const render = (raw: string, path: string, block = false) => {
  if (block) display++
  else inline++
  try {
    mathHtml(raw, block)
  } catch (e) {
    errors.push(`${path} ‣ ${raw} ‣ ${e}`)
  }
}
function visit(data: unknown, path: string) {
  if (typeof data === 'string') {
    // Code, raw external URLs, and Python are rendered as plain text in the UI.
    if (/\.(code|python|source)$/.test(path)) return
    if (path.endsWith('.formula')) return render(data, path, true)
    for (const [i, chunk] of mathFragments(data).entries()) {
      if (i % 2) render(chunk.slice(1, -1), path)
      else {
        if (chunk.includes('$')) errors.push(path + ' 未配对的美元符 ' + chunk)
        for (const match of chunk.matchAll(/\[\[([^\]]+)\]\]/g)) {
          refs++
          if (!sectionById.has(match[1])) errors.push(path + ' 坏引用 ' + match[0])
        }
      }
    }
  } else if (data && typeof data === 'object') {
    for (const [key, val] of Object.entries(data)) visit(val, path + '.' + key)
  }
}
visit(teaching, '串讲')
for (const s of sections) visit(s, '节' + s.id)
for (const h of homework) visit(h, '习题' + h.chapter + '-' + h.no)
for (const p of papers) visit(p, p.title)
if (!display || !inline) errors.push('未检出公式，请检查内容注册情况。')
console.log(
  `KaTeX 严格渲染 ${inline + display} 处，行内 ${inline}，独立 ${display}，行内节号链接 ${refs}，错误 ${errors.length}。`,
)
if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
}
