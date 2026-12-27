import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { examLinks, papers } from '../src/content/catalog'
import { hwUrl, photoUrl } from '../src/content/exams'

// Compare the public links with the Git trees at the cited revisions.
// A local GitHub API response cache also allows offline checks before publishing.
type Tree = { sha: string; truncated: boolean; tree: { path: string; type: 'blob' | 'tree' }[] }
const cache = process.env.GIT_TREE_CACHE
const reads = new Map<string, Map<string, string>>()
const images = examLinks.flatMap(({ problem }) => (problem.images ?? []).map(photoUrl))
const exercises = Array.from({ length: 10 }, (_, i) => hwUrl(i + 1)).filter((v): v is string => !!v)
const citations = papers.flatMap((p) => (p.extra ? [p.source, p.extra[1]] : [p.source]))
const credits = readFileSync('public/cpu-licenses.txt', 'utf8').replaceAll('\r', '')
const cpu = credits.split('\n').find((v) => v.startsWith('https://github.com/') && v.includes('/tree/'))
if (!cpu || !credits.includes('Copyright (c) 2025 zym')) throw Error('缺少上游 CPU 授权信息')
if (!credits.includes(readFileSync('node_modules/three/LICENSE', 'utf8').replaceAll('\r', '').trim()))
  throw Error('Three.js 许可与本机安装版本不符')
const model = ['js/cpu-simulator.js', 'LICENSE'].map((file) => cpu.replace('/tree/', '/blob/') + '/' + file)
const links = new Set([...citations, ...exercises, ...images, ...model])
for (const href of links) {
  const url = new URL(href)
  const [, owner, name, kind, rev, ...rest] = url.pathname.split('/')
  if (url.origin !== 'https://github.com' || !['blob', 'tree'].includes(kind) || !/^[a-f0-9]{40}$/.test(rev))
    throw Error('引用未固定到提交 ' + href)
  const repo = owner + '/' + name
  const id = repo + '@' + rev
  if (!reads.has(id)) {
    const file = cache
      ? readFileSync(join(cache, owner + '_' + name + '.json'), 'utf8')
      : execFileSync('gh', ['api', 'repos/' + repo + '/git/trees/' + rev + '?recursive=1'], {
          encoding: 'utf8',
          maxBuffer: 32 * 1024 * 1024,
        })
    const source = JSON.parse(file.replace(/^\uFEFF/, '')) as Tree
    if (source.truncated || source.sha !== rev) throw Error('文件清单不完整或版本不一致 ' + id)
    reads.set(id, new Map(source.tree.map((t) => [t.path, t.type])))
  }
  const path = decodeURIComponent(rest.join('/'))
  if (reads.get(id)!.get(path) !== kind) throw Error('原件路径失效 ' + path)
}
console.log(
  'GitHub 文件树',
  reads.size,
  '作业',
  exercises.length,
  '卷题引用',
  citations.length,
  '题图',
  images.length,
  '模型和许可',
  model.length,
  '去重链接',
  links.size,
  '错误 0',
)
