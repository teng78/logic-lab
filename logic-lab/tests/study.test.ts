import { describe, expect, it } from 'vitest'
import { blank, gradeRecord, answer, shuffle, mockIds, mockSets, tsv } from '../src/core/study'
import { parseBackup } from '../src/core/storage'
import { cards, items } from '../src/content/catalog'

function example() {
  const b = blank(),
    q = items[0]
  b.updated = 1799829770000
  b.read = ['1.1', '10.4']
  b.bookmarks = ['2.4']
  b.last = '10.4'
  b.notes['1.1'] = '第一行\t中文\n第二行 ✎'
  const missed = answer(undefined, q, (q.answer + 1) % q.options.length, 120)
  b.answers[q.id] = answer(missed, q, q.answer, 140)
  b.reviews[cards[0].id] = gradeRecord(undefined, 'known', 50)
  for (const { id, seed } of mockSets) {
    const ids = mockIds(id, seed, items)
    b.mocks[id] = { seed, ids, picks: { [ids[0]]: 0 }, started: 400, submitted: 0 }
  }
  return b
}
describe('本机学习记录', () => {
  it('版本化 JSON 完整往返，保留错题历史、笔记、进度和模拟卷', () => {
    const b = example()
    expect(parseBackup(JSON.stringify(b))).toEqual(b)
    expect(b.answers[items[0].id]).toMatchObject({ ok: true, attempts: 2, misses: 1 })
    expect(parseBackup(JSON.stringify(blank()))).toEqual(blank())
  })
  it('拒绝跨课、过期结构、非法节号、重复项、破损记录和无效 JSON', () => {
    const b = example()
    for (const v of [
      {},
      null,
      [],
      { course: 'ics-lab' },
      { version: 2 },
      { last: '7.42' },
      { read: ['1.1', '1.1'] },
      { bookmarks: [12] },
      { notes: { '9.5': 'a' } },
      { notes: { '1.1': 'a'.repeat(20001) } },
      { reviews: { x: {} } },
      { updated: -1 },
      { answers: { abc: 1 } },
    ]) {
      expect(() =>
        parseBackup(v && Object.keys(v).length ? JSON.stringify({ ...b, ...v }) : JSON.stringify(v)),
      ).toThrow()
    }
    expect(() => parseBackup('不完整')).toThrow()
  })
  it('重算答题、复习等级与模拟卷数据一致性', () => {
    for (const mutate of [
      (v: ReturnType<typeof example>) => (v.answers[items[0].id].ok = false),
      (v: ReturnType<typeof example>) => (v.answers[items[0].id].choice = 900),
      (v: ReturnType<typeof example>) => (v.answers[items[0].id].attempts = 0),
      (v: ReturnType<typeof example>) => (v.reviews[cards[0].id].due = 30),
      (v: ReturnType<typeof example>) => v.mocks.logic.ids.reverse(),
      (v: ReturnType<typeof example>) => (v.mocks.cpu.submitted = 600),
      (v: ReturnType<typeof example>) => v.mocks.full.seed++,
      (v: ReturnType<typeof example>) => (v.mocks.seed.picks[items.at(-1)!.id] = 1),
    ]) {
      const b = example()
      mutate(b)
      expect(() => parseBackup(JSON.stringify(b))).toThrow()
    }
  })
  it('复习间隔从 3、7、14 天到 30 天，模糊或忘记时重置', () => {
    let r = gradeRecord(undefined, 'known', 0)
    for (const day of [3, 7, 14, 30, 30, 30]) {
      expect(r.due - r.at).toBe(day * 86400000)
      r = gradeRecord(r, 'known', r.due)
    }
    expect(gradeRecord(r, 'unsure', 0)).toMatchObject({ due: 86400000, streak: 0 })
    expect(gradeRecord(r, 'forgot', 0)).toMatchObject({ due: 300000, streak: 0 })
  })
  it('四套组卷按比例抽样，不跨区、无重复、同种子无漂移', () => {
    const v = [1, 2, 3, 4]
    expect(shuffle(v, 123)).toEqual(shuffle(v, 123))
    expect(v).toEqual([1, 2, 3, 4])
    for (const s of mockSets) {
      const ids = mockIds(s.id, s.seed, items)
      expect(new Set(ids).size).toBe(20)
      expect(ids).toEqual(mockIds(s.id, s.seed, items))
      for (const n of s.range)
        expect(ids.filter((id) => id.startsWith('p-' + n + '.')).length).toBe(20 / s.range.length)
    }
    expect(mockIds('seed', 0, items)).not.toEqual(mockIds('seed', 1, items))
  })
  it('含制表符、汉字、引号、公式与换行的 Anki TSV 正好三列', () => {
    const text = tsv([{ ...cards[0], front: '甲\t"乙"\n二', back: '$a+b$ **等式**\r测试' }])
    expect(text).toContain('"甲 ""乙"" 二"\t"\\(a+b\\) 等式 测试"\tLogicLab::1.1')
    const blob = tsv(cards)
    expect(new TextDecoder('utf-8', { fatal: true }).decode(new TextEncoder().encode(blob))).toBe(blob)
    const lines = blob.trimEnd().split('\n')
    expect(lines.slice(0, 3)).toEqual(['#separator:tab', '#html:false', '#tags column:3'])
    expect(lines.length - 3).toBe(cards.length)
    for (const row of lines.slice(3)) expect(row.split('\t').length).toBe(3)
  })
})
