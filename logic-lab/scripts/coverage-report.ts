import { allIds, book, chapterOf, starred } from '../src/content/book'
import {
  cardById,
  cards,
  chapters,
  examLinks,
  examsFor,
  homework,
  itemById,
  items,
  lessonBlocks,
  papers,
  sectionById,
  sections,
} from '../src/content/catalog'
import type { Question } from '../src/content/types'
import { algoRegistry, evaluate, labById, labs, labsFor } from '../src/labs/algoRegistry'
import { defaults } from '../src/labs/types'

import { figures, preferred } from '../src/figures'
import { explanations, guides, trails } from '../src/content/teaching'
const issues: string[] = [],
  notices: string[] = []
const check = (ok: unknown, msg: string) => {
  if (!ok) issues.push(msg)
}
const filled = (...values: unknown[]) => values.every((v) => typeof v === 'string' && !!v.trim())
const unique = (s: string[]) => new Set(s).size === s.length
function grid(data: string[][] | undefined, where: string) {
  if (data)
    check(
      data.length > 1 && data[0]?.length > 0 && data.every((row) => row.length === data[0].length),
      where + ' 表格列数异常',
    )
}
function question(q: Question, where: string) {
  check(
    filled(q.prompt, q.solution, ...q.hints, ...q.options) &&
      q.hints.length === 2 &&
      unique(q.hints) &&
      q.options.length >= 3 &&
      unique(q.options) &&
      Number.isInteger(q.answer) &&
      q.answer >= 0 &&
      q.answer < q.options.length,
    where + ' 单选题或两步提示不完整',
  )
}
check(Object.keys(explanations).length === sections.length, '讲解数量有误')
check(guides.length === chapters.length && unique(guides.map((g) => g.name)), '串讲缺失或重复')
for (const [i, g] of guides.entries()) {
  grid(g.memory, '速记 ' + (i + 1))
  check(
    filled(g.name, g.question, g.setup, g.insight, g.change, ...g.memory.flat()) && g.memory.length >= 5,
    '速记或串讲条目不完整 ' + (i + 1),
  )
}
for (const s of sections) {
  const e = explanations[s.id]
  check(
    e &&
      filled(
        e.title,
        e.analogy,
        e.reasoning,
        e.limit,
        e.connect[1],
        e.check.ask,
        ...e.check.options,
        ...e.check.feedback,
      ) &&
      e.reasoning.length >= 100 &&
      e.reasoning.includes('\n\n') &&
      unique(e.check.options) &&
      unique(e.check.feedback) &&
      [0, 1].includes(e.check.correct),
    s.id + ' 直观讲解或变式不完整',
  )
  check(
    e && sectionById.has(e.connect[0]) && chapterOf(e.connect[0]) !== chapterOf(s.id),
    s.id + ' 跨章讲解链接有误',
  )
}
for (const t of trails)
  check(t.ids.every((id) => sectionById.has(id)) && unique(t.ids), t.title + ' 跨章路线错误')
console.log(
  '直观讲解与变式 ' +
    sections.length +
    ' 节，串讲与速记表 ' +
    guides.length +
    ' 章，跨章路线 ' +
    trails.length +
    ' 条',
)
const topicIds = sections.flatMap((s) => s.topics.map((t) => t.id))
check(
  topicIds.length === Object.keys(figures).length &&
    topicIds.every(
      (id) => figures[id]?.controls.length > 0 && filled(figures[id]?.name, figures[id]?.prompt),
    ),
  '图解未覆盖全部主题',
)
check(
  sections.every((s) => s.topics.some((t) => t.id === preferred[s.id])),
  '开篇图解链接不匹配',
)
console.log('可调交互图解 ' + Object.keys(figures).length + ' 幅')
const hwCounts = [17, 14, 11, 12, 8, 12, 18, 19, 22, 10]
const sectionCount = book.reduce((n, b) => n + b.starts.length, 0)
let subtopics = 0,
  blocks = 0,
  labRuns = 0,
  demos = 0,
  photos = 0
const seenStars: string[] = []
check(chapters.length === 10 && sectionCount === 41 && sections.length === sectionCount, '章或节未注册齐全')
check(allIds.every((id, i) => id === sections[i]?.id) && sectionById.size === 41, '目录节号、排序或节数有误')
check(cards.length === cardById.size && items.length === itemById.size, '自测题或卡片 ID 重复')
check(
  items.length === 3 * sections.length + examLinks.length && cards.length === items.length,
  '自测题与卡片数不符',
)
check(labs.length === labById.size && labs.length === algoRegistry.size, '实验 ID 或算法 ID 重复')
for (const c of chapters) {
  const hw = homework.filter((h) => h.chapter === c.number)
  const orig = book[c.number - 1]
  const next = book[c.number]?.starts[0] ?? 361
  check(c.sections.length === orig.starts.length, c.title + ' 节数不符')
  check(hw.length === hwCounts[c.number - 1], c.title + ' 题数不符')
  for (const [i, h] of hw.entries()) {
    const where = '习题 ' + h.chapter + '-' + h.no
    check(h.no === i + 1 && h.page >= c.hw && h.page < next, where + ' 页码或排序有误')
    check(sectionById.has(h.section) && chapterOf(h.section) === c.number, where + ' 回链异常')
    check(
      filled(h.title, h.task, h.hint, h.result, ...h.steps) && h.steps.length >= 2,
      where + ' 缺题意、考点或步骤',
    )
    if (h.part) notices.push(where + ' 仅有部分小问')
    grid(h.table, where)
  }
  for (const [k, s] of c.sections.entries()) {
    const id = s.id,
      t = s.theorem,
      m = s.method
    const topics = c.topics[k],
      want = topics.length ? topics : [s.page]
    check(s.page === c.starts[k], id + ' 起始页不符')
    if (s.starred) seenStars.push(s.id)
    check(s.topics.length === want.length, id + ' 三级主题数不符')
    for (const [i, u] of s.topics.entries()) {
      const code = topics.length ? id + '.' + (i + 1) : id
      if (topics.length) subtopics++
      if (u.starred) seenStars.push(u.id)
      check(u.id === code && u.page === want[i] && filled(u.title, u.text), code + ' 三级主题或页码异常')
      grid(u.table, code)
    }
    const seq = lessonBlocks(s),
      first = seq[0]
    blocks += seq.length
    check(
      first?.kind === 'callout' &&
        first.tone === 'tip' &&
        first.title === '考点速览' &&
        first.items.length >= 2 &&
        first.items.length <= 4 &&
        filled(...first.items),
      id + ' 首块考点异常',
    )
    check(
      seq.every((b) => b.source && ['textbook', 'supplement', 'original'].includes(b.source.tag)),
      id + ' 来源标记不全',
    )
    check(
      filled(s.opening, s.definition.name, s.definition.text, s.definition.counter, ...s.terms) &&
        s.terms.length > 0,
      id + ' 缺开场、定义或术语',
    )
    check(
      t.proof.length >= 2 && filled(t.name, t.problem, t.idea, t.statement, t.necessity, ...t.proof.flat()),
      id + ' 缺分步推导或依据',
    )
    check(
      filled(
        m.name,
        m.input,
        m.output,
        m.pre,
        m.invariant,
        m.correctness,
        m.complexity,
        m.storage,
        m.python,
        ...m.steps,
      ) && m.steps.length >= 2,
      id + ' 算法字段不全',
    )
    check(
      filled(s.example.prompt, s.example.answer, ...s.example.steps) && s.example.steps.length >= 2,
      id + ' 缺例题',
    )
    check(
      s.practice.length === 3 && s.cards.length === 3 && filled(...s.cards.flat()),
      id + ' 练习或卡片不符',
    )
    s.practice.forEach((q, i) => question(q, id + '-' + i))
    check(s.quick.length === 4 && filled(...s.quick), id + ' 速查表缺列')
    check(labsFor(id).length && labById.has(id), id + ' 缺主实验')
    check(unique(s.requires) && s.requires.every((x) => sectionById.has(x) && x !== id), id + ' 先修链接异常')
  }
  const topics = c.sections.reduce((n, s) => n + s.topics.length, 0)
  console.log(
    `第 ${c.number} 章  ${c.sections.length} 节  ${topics} 主题  ${labs.filter((l) => chapterOf(l.section) === c.number).length} 实验  ${hw.length} 习题，教材小结 p.${c.summary}、习题 p.${c.hw}`,
  )
}
const visited = new Set<string>()
function walk(id: string, path: string[]) {
  if (path.includes(id)) {
    issues.push('先修成环 ' + path.join('→') + '→' + id)
    return
  }
  if (visited.has(id)) return
  for (const r of sectionById.get(id)?.requires || []) walk(r, [...path, id])
  visited.add(id)
}
allIds.forEach((id) => walk(id, []))
check(
  unique(seenStars) && seenStars.sort().join() === starred.slice().sort().join(),
  '选读项与教材不符 ' + seenStars.join(),
)
check(homework.length === hwCounts.reduce((n, k) => n + k, 0), '有越界的章末习题')
for (const spec of labs) {
  const { id } = spec
  check(
    sectionById.has(spec.section) &&
      spec.source.tag === 'supplement' &&
      algoRegistry.has(spec.params.algorithm) &&
      spec.fields.length &&
      unique(spec.fields.map((f) => f.key)),
    id + ' 实验注册异常',
  )
  for (const preset of [{}, ...(spec.presets || []).map((r) => r[1])]) {
    try {
      const p = { ...defaults(spec), ...preset }
      check(Object.keys(p).length === spec.fields.length, id + ' 预设字段有误')
      const v = evaluate(spec, p)
      labRuns++
      check(
        v.metrics.length && filled(v.explain) && v.metrics.every(([k, x]) => k && x !== undefined),
        id + ' 反馈不全',
      )
      check(!JSON.stringify(v).includes('尚未实现'), id + ' 尚未实现')
      for (const table of v.tables || [])
        check(
          table.head.length && table.rows.every((row) => row.length === table.head.length),
          id + ' 数据列不齐',
        )
      if (v.waves)
        check(
          v.waves.every(
            (w) => w.values.length === v.waves![0].values.length && w.values.every((x) => x === 0 || x === 1),
          ),
          id + ' 波形不齐',
        )
    } catch (e) {
      issues.push(id + ' 执行异常 ' + e)
    }
  }
}
check(
  unique(papers.map((p) => p.id)) &&
    ['2021', '2022', '2025', '2026', 'undated', 'sample', 'circuits'].every((k) =>
      papers.some((p) => p.id === k),
    ),
  '试卷或专题索引不全',
)
for (const p of papers) {
  console.log(p.title, p.problems.length, '组')
  check(
    filled(p.title, p.intro, ...p.structure) &&
      p.structure.length > 1 &&
      p.route.length &&
      p.route.every((id) => sectionById.has(id)) &&
      p.source.startsWith('https://github.com/'),
    p.id + ' 来源或整卷审阅缺项',
  )
  check(p.problems.length && unique(p.problems.map((v) => v.no)), p.id + ' 题号缺失或重复')
  for (const [i, v] of p.problems.entries()) {
    const where = p.id + ' ' + v.no
    check(
      filled(v.name, v.task, v.idea, v.answer, v.pitfall, ...v.card, ...v.steps) && v.steps.length >= 2,
      where + ' 缺讲解、结论、易错点或复习卡',
    )
    for (const id of [v.section, ...(v.also ?? [])])
      check(
        sectionById.has(id) && examsFor(id).some((x) => x.paper === p && x.index === i),
        where + ' 讲义双向链接错误',
      )
    check(labById.has(v.lab || v.section), where + ' 实验回链错误')
    if (v.demo) {
      const [id, k] = v.demo
      check(
        labById.has(id) && (k === undefined || !!labById.get(id)?.presets?.[k]),
        where + ' 题内实验不存在',
      )
      demos++
    }
    if (v.images) {
      photos += v.images.length
      check(filled(...v.images), where + ' 题图丢失')
    }
    grid(v.table, where)
    question(v.drill, where)
  }
}
check(photos === 23, '专题题图数不符')
console.log(
  `共 ${sections.length} 节，${subtopics} 个三级目录项，${sections.reduce((n, s) => n + s.topics.length, 0)} 个讲解主题，${blocks} 个教学块。${homework.length} 道教材题，${examLinks.length} 组卷题，${photos} 份题图链接，${items.length} 道原创单选，${cards.length} 张卡。`,
)
console.log(
  `实验 ${labs.length} 个，默认及预设运行 ${labRuns} 次，题内复现 ${demos} 处。豁免 0，问题 ${issues.length}，提示 ${notices.length}。`,
)
if (issues.length || notices.length) {
  console.error([...issues, ...notices].join('\n'))
  process.exitCode = 1
}
