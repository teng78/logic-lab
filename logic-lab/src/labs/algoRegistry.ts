import { fundamentals } from './fundamentals'
import { digital } from './digital'
import { examLabs } from './examLabs'
import { cpu } from './cpu'
import { system } from './system'
import type { LabSpec, Param } from './types'

export const labs: LabSpec[] = [...fundamentals, ...digital, ...cpu, ...system, ...examLabs].sort((a, b) =>
  a.section.localeCompare(b.section, 'en', { numeric: true }),
)
export const algoRegistry = new Map(labs.map((spec) => [spec.params.algorithm, spec.run]))
export const labById = new Map(labs.map((l) => [l.id, l]))
export const labsFor = (id: string) => labs.filter((l) => l.section === id)
export function evaluate(spec: LabSpec, values: Param) {
  const run = algoRegistry.get(spec.params.algorithm)
  if (!run) throw new Error('尚未实现的实验 ' + spec.id)
  return run(values)
}
