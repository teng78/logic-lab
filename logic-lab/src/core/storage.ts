import { useSyncExternalStore } from 'react'
import { openDB, type IDBPDatabase } from 'idb'
import { cardById, itemById, sectionById } from '../content/catalog'
import { blank, validate, type RecordBook, type Directory } from './study'

const key = 'logic-lab.v1'
const dir: Directory = {
  sections: new Set(sectionById.keys()),
  questions: itemById,
  cards: new Set(cardById.keys()),
}
export const parseBackup = (raw: string) => validate(JSON.parse(raw), dir)
const listeners = new Set<() => void>()
let db: IDBPDatabase | undefined
let message = ''
let state = blank()
let pending = Promise.resolve()
let serial = 0
function emit() {
  for (const fn of listeners) fn()
}
function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
export const useBook = () => useSyncExternalStore(subscribe, () => state)
export const useWarning = () => useSyncExternalStore(subscribe, () => message)
export const readBook = () => state
const fallback = 'IndexedDB 不可用，记录暂存于本机浏览器的 localStorage。请定期导出备份。'
function mirror(data: RecordBook) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    message = db
      ? '镜像写入失败，记录保存在 IndexedDB。请及时导出。'
      : '浏览器禁止本地存储，关闭页面前请导出备份。'
  }
}
function fromDisk() {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return parseBackup(raw)
  } catch {
    message = '无法读取本地镜像。可从 JSON 备份恢复。'
  }
  return blank()
}
export async function initStorage() {
  state = fromDisk()
  try {
    db = await openDB('logic-lab', 1, {
      upgrade(d) {
        d.createObjectStore('study')
      },
    })
    const old = await db.get('study', 'main')
    if (old !== undefined) state = validate(old, dir)
    else await db.put('study', state, 'main')
    mirror(state)
  } catch {
    db = undefined
    message = fallback
    mirror(state)
  }
  window.addEventListener('storage', async (e) => {
    if (e.key !== key || !e.newValue) return
    await pending
    const token = serial
    try {
      const latest = db ? validate(await db.get('study', 'main'), dir) : fromDisk()
      if (token === serial) {
        state = latest
        emit()
      }
    } catch {
      message = '无法同步另一个标签页的记录，请检查备份。'
      emit()
    }
  })
  emit()
}

type Update = (s: RecordBook) => void
// Apply locally now, then replay the same mutation against the latest value in
// a serialized read/write transaction, so unrelated updates in other tabs survive.
export function update(mutator: Update) {
  const now = Date.now(),
    token = ++serial
  const apply = (base: RecordBook) => {
    const next = structuredClone(base)
    mutator(next)
    next.updated = now
    return next
  }
  state = apply(state)
  if (!db) mirror(state)
  emit()
  pending = pending.then(async () => {
    if (!db) return
    try {
      const tx = db.transaction('study', 'readwrite')
      const base = (await tx.store.get('main')) as RecordBook | undefined
      const saved = apply(base ?? blank())
      await tx.store.put(saved, 'main')
      await tx.done
      if (token === serial) {
        state = saved
        mirror(saved)
        emit()
      }
    } catch {
      db = undefined
      message = fallback
      mirror(state)
      emit()
    }
  })
  return pending
}
export function toggle(key: 'read' | 'bookmarks', id: string) {
  const add = !state[key].includes(id)
  return update((s) => {
    s[key] = s[key].filter((v) => v !== id)
    if (add) s[key].push(id)
  })
}
export function writeNote(id: string, text: string) {
  return update((s) => {
    if (text) s.notes[id] = text
    else delete s.notes[id]
  })
}
export function restore(data: RecordBook) {
  const clean = validate(data, dir)
  return update((s) => Object.assign(s, structuredClone(clean)))
}
