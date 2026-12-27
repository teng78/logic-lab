import { errata } from '../src/content/errata'
import { sectionById } from '../src/content/catalog'
const count = { verified: 0, unverified: 0, 'not-applicable': 0 }
const issues: string[] = []
for (const e of errata) {
  count[e.status]++
  const loc = `p.${e.page} ${e.location}`
  if (
    !e.location ||
    !e.printed ||
    !e.corrected ||
    !e.affects.length ||
    e.page < 1 ||
    e.page > 360 ||
    !Object.hasOwn(count, e.status) ||
    e.applicable === (e.status === 'not-applicable')
  )
    issues.push(loc + ' 字段无效')
  if (!e.affects.every((id) => sectionById.has(id))) issues.push(loc + ' 影响章节异常')
  console.log(`[${e.status}] ${loc} → ${e.affects.join('、')}`)
}
if (!errata.length) issues.push('未读取到校读记录。')
console.log('来源为本站校读，未取得本印次官方勘误表。', count, '数据错误', issues.length)
if (issues.length) {
  console.error(issues.join('\n'))
  process.exitCode = 1
}
