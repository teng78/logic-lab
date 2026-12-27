import { bits, check, hex, range } from './base'

export function addressParts(address: number, block: number, sets: number) {
  const line = Math.floor(address / block)
  return { offset: address % block, blockNo: line, index: line % sets, tag: Math.floor(line / sets) }
}
export function cache(
  addresses: number[],
  block: number,
  sets: number,
  ways: number,
  policy: 'LRU' | 'FIFO',
) {
  check(
    [block, sets, ways].every((v) => v >= 1 && v <= 64 && Number.isInteger(Math.log2(v))),
    '块长、组数和路数须为 1 到 64 的 2 的幂。',
  )
  const store = range(sets).map(() => [] as number[])
  let hits = 0
  const rows = addresses.map((address, i) => {
    const { tag, index, offset, blockNo } = addressParts(address, block, sets)
    const group = store[index]
    const indexInGroup = group.indexOf(tag),
      hit = indexInGroup >= 0
    let evicted = '—'
    if (hit) {
      hits++
      if (policy === 'LRU') group.push(...group.splice(indexInGroup, 1))
    } else {
      if (group.length === ways) evicted = String(group.shift())
      group.push(tag)
    }
    return [
      i + 1,
      hex(address, 4),
      blockNo,
      index,
      tag,
      offset,
      hit ? '命中' : '缺失',
      evicted,
      group.join(' → '),
    ]
  })
  return { rows, hits, store }
}
// 16-bit virtual address, demand paging, fully associative TLB, LRU frames.
export function paging(addresses: number[], pageBytes: number, frames: number, tlbSize: number) {
  const tlb = new Map<number, number>(),
    table = new Map<number, number>()
  let misses = 0,
    faults = 0
  const rows = addresses.map((address) => {
    const page = Math.floor(address / pageBytes),
      offset = address % pageBytes
    const hit = tlb.has(page)
    let victim = '—'
    if (!hit) misses++
    let frame = hit ? tlb.get(page) : table.get(page)
    const absent = frame === undefined
    if (frame === undefined) {
      faults++
      if (table.size === frames) {
        const old = table.keys().next().value!
        frame = table.get(old)!
        table.delete(old)
        tlb.delete(old)
        victim = String(old)
      } else frame = table.size
    }
    table.delete(page)
    table.set(page, frame)
    tlb.delete(page)
    if (tlb.size === tlbSize) tlb.delete(tlb.keys().next().value!)
    tlb.set(page, frame)
    return [
      hex(address, 4),
      page,
      offset,
      hit ? '命中' : '未命中',
      absent ? '缺页' : '在内存',
      victim,
      frame,
      hex(frame * pageBytes + offset, 4),
    ]
  })
  return { rows, misses, faults, tlb, table }
}
export function bank(totalKiB: number, width: number, chipK: number, pins: number) {
  const depth = (totalKiB * 8) / width
  const parallel = width / pins,
    groups = depth / chipK
  check(
    parallel >= 1 && groups >= 1 && Number.isInteger(parallel) && Number.isInteger(groups),
    '目标比一组芯片小。请提高容量或总位宽，或换用更小的芯片。',
  )
  const step = chipK * 1024 * (width / 8)
  const rows = range(groups).map((i) => [
    i,
    bits(i, Math.max(1, Math.log2(groups))),
    hex(i * step, 6),
    hex((i + 1) * step - 1, 6),
    parallel,
  ])
  return { rows, parallel, groups, depth, total: groups * parallel }
}
export function averageAccess(l1: number, l2: number, mem: number, miss1: number, miss2: number) {
  const next = l2 + miss2 * mem
  return { next, amat: l1 + miss1 * next, global: miss1 * miss2 }
}
export function burst(width: number, mhz: number, setup: number, bytes: number) {
  const beats = Math.ceil(bytes / (width / 8))
  const one = beats + setup,
    many = beats * (setup + 1)
  return { beats, one, many, rate: (bytes * mhz) / one, solo: (bytes * mhz) / many, peak: (width / 8) * mhz }
}
export function ports(address: number, base: number, n: number) {
  const mask = (1 << n) - 1
  const match = (address & mask) === (base & mask)
  return {
    match,
    mask,
    aliases: 2 ** (8 - n),
    rows: range(2 ** (8 - n)).map((i) => {
      const a = (i << n) | (base & mask)
      return [hex(a, 2), bits(a, 8), bits(base & mask, n), address === a ? '当前地址' : '—']
    }),
  }
}
export function transfer(
  rate: number,
  clock: number,
  width: number,
  irq: number,
  block: number,
  setup: number,
) {
  const events = rate / width,
    budget = clock / events
  const blocks = rate / block,
    dmaBudget = clock / blocks
  return { events, budget, blocks, dmaBudget, irqLoad: irq / budget, dmaLoad: setup / dmaBudget }
}
// One channel, work conserving, no preemption. End times at t are retired before arrivals at t.
export function ioQueue(arrivals: number[], service: number, capacity: number) {
  check(
    arrivals.every((v, i) => i === 0 || v >= arrivals[i - 1]),
    '按非递减的到达时刻输入批次。',
  )
  let pending: number[] = [],
    drops = 0,
    wait = 0
  const rows = arrivals.map((time, i) => {
    pending = pending.filter((v) => v > time)
    if (pending.length >= capacity) {
      drops++
      return [i + 1, time, pending.length, '满，丢弃', '—', '—']
    }
    const start = pending.at(-1) ?? time
    pending.push(start + service)
    wait += start - time
    return [i + 1, time, pending.length, start, start - time, start + service]
  })
  return { rows, drops, wait, finish: pending.at(-1)! }
}
