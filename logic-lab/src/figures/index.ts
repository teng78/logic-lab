import { part1 } from './part1'
import { part2 } from './part2'
import { part3 } from './part3'
import { part4 } from './part4'
import { part5 } from './part5'
import { part6 } from './part6'
import { part7 } from './part7'
import { part8 } from './part8'
import { part9 } from './part9'
import { part10 } from './part10'
import type { Figure } from './spec'
export const figures: Record<string, Figure> = {
  ...part1,
  ...part2,
  ...part3,
  ...part4,
  ...part5,
  ...part6,
  ...part7,
  ...part8,
  ...part9,
  ...part10,
}
export const figureLink = (id: string) => '#/lesson/' + id.split('.').slice(0, 2).join('.') + '/show-' + id
export const preferred: Record<string, string> = {
  '1.1': '1.1.1',
  '1.2': '1.2.3',
  '1.3': '1.3.2',
  '1.4': '1.4.2',
  '1.5': '1.5.2',
  '2.1': '2.1.4',
  '2.2': '2.2.2',
  '2.3': '2.3.2',
  '2.4': '2.4.2',
  '3.1': '3.1.1',
  '3.2': '3.2.3',
  '3.3': '3.3.2',
  '4.1': '4.1.1',
  '4.2': '4.2.3',
  '4.3': '4.3.4',
  '4.4': '4.4.1',
  '5.1': '5.1.1',
  '5.2': '5.2.2',
  '5.3': '5.3.2',
  '5.4': '5.4.2',
  '5.5': '5.5.2',
  '6.1': '6.1.3',
  '6.2': '6.2.5',
  '6.3': '6.3.1',
  '7.1': '7.1',
  '7.2': '7.2.1',
  '7.3': '7.3.3',
  '8.1': '8.1.4',
  '8.2': '8.2.2',
  '8.3': '8.3.1',
  '8.4': '8.4.4',
  '8.5': '8.5.2',
  '8.6': '8.6.1',
  '9.1': '9.1.2',
  '9.2': '9.2.3',
  '9.3': '9.3.1',
  '9.4': '9.4.3',
  '10.1': '10.1.2',
  '10.2': '10.2.2',
  '10.3': '10.3.3',
  '10.4': '10.4.4',
}
