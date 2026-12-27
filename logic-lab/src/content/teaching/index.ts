import unit1 from './unit1'
import unit2 from './unit2'
import unit3 from './unit3'
import unit4 from './unit4'
import unit5 from './unit5'
import unit6 from './unit6'
import unit7 from './unit7'
import unit8 from './unit8'
import unit9 from './unit9'
import unit10 from './unit10'
import type { TeachingChapter, Explanation } from './types'

export const teaching: TeachingChapter[] = [
  unit1,
  unit2,
  unit3,
  unit4,
  unit5,
  unit6,
  unit7,
  unit8,
  unit9,
  unit10,
]
export const explanations: Record<string, Explanation> = Object.assign({}, ...teaching.map((u) => u.lessons))
export const guides = teaching.map((c) => c.guide)
export const trails = [
  {
    title: '负数怎样改变程序的去向',
    cue: '从 C5H 的最高位出发，算一次差，最后判断分支是否成立。',
    ids: ['1.3', '6.1', '7.3', '8.2'],
  },
  {
    title: '一个开关信号会不会被记住',
    cue: '化简真值表后，去示波器找毛刺，再看采样边沿和状态更新。',
    ids: ['2.2', '3.3', '4.2', '5.4', '8.4'],
  },
  {
    title: '一条 lw 在等谁',
    cue: '先找到操作数，再翻译地址、检查缓存，最后把延迟放回流水线。',
    ids: ['7.2', '9.4', '9.3', '8.5', '8.1'],
  },
  {
    title: '什么时候才算完成了一次读操作',
    cue: '从请求的握手沿走到状态端口，分开看 DMA 完成、中断与进程唤醒。',
    ids: ['4.3', '5.5', '10.2', '10.3', '10.4'],
  },
]
