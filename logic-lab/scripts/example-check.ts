import { spawnSync } from 'node:child_process'
import { sections } from '../src/content/catalog'

// Only run the examples shipped in the lessons, never imported notes or exam files.
// Expected output uses Python 3.10+ tuple, Fraction, and insertion-ordered dict formatting.
const expected: Record<string, string> = {
  '1.1': '[(0, 227, 3, 9), (1, 226, 2, 17)]',
  '1.2': "('0.01001', 6, 320)",
  '1.3': '-13/2',
  '1.4': "b'A1! Z'",
  '1.5': '0x12345678',
  '2.1': '[(800, 500, False)]',
  '2.2': 'None',
  '2.3': '([1, 2, 4, 7], [0, 3, 5, 6])',
  '2.4': "['-0-0']",
  '3.1': "['P', 'F']",
  '3.2': "['C', 'NOT C', 'NOT C', 'C']\n['0', 'C', 'C', '1']",
  '3.3': "({'A': (0, 0), 'B': (0, 0), 'C': (0, 0), 'N': (8, 16), 'P': (15, 51), 'F': (20, 96)}, 20, 96)",
  '4.1': "('0001100001', 3)",
  '4.2': "[(13, 1), (23, 'X'), (33, 0)]",
  '4.3': '[0, 1, 2, 0]',
  '4.4': "['1001', '0011', '1001', '1001']",
  '5.1': '0xe8',
  '5.2': '([], (2, 0, 1))',
  '5.3': '(8, 198)',
  '5.4': '[(0, 0), (1, 0), (0, 1), (1, 0)]',
  '5.5':
    '1 False False SEND\n2 False False SEND\n3 True False WAIT_DATA\n4 False False WAIT_DATA\n5 False True IDLE',
  '6.1':
    "(8, [0, 1, 1, 1, 0], {'OF': 1, 'SF': 1, 'ZF': 0, 'CF': 0})\n(0, [0, 1, 1, 1, 1], {'OF': 0, 'SF': 0, 'ZF': 1, 'CF': 1})",
  '6.2': '11110001 -15',
  '6.3': '(8, -2)',
  '7.1': '0x206 0x20c',
  '7.2': '[3, 9, 144]',
  '7.3': '-12 0x1000',
  '8.1': '(1.8, 9e-08)',
  '8.2': '580',
  '8.3': '(15, 3.75)',
  '8.4': '110',
  '8.5': '([3, 5], 1, 7)',
  '8.6': '(8, 1.5, 4)',
  '9.1': '11.5256',
  '9.2': '(1, 2257, 1)',
  '9.3': '[False, True, False, True, False, False]',
  '9.4': '(False, 1332, 10, 3, 4)',
  '10.1': '(400000000.0, 5)',
  '10.2': '状态\n控制\n未选中\n未选中',
  '10.3': '(4000000, 1.5, 1.5)\n(1954, 0.003908, 0.003908)',
  '10.4': "(['乙', 'A', 'B', 'A', '乙'], 2)",
}
const python = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3')
let failures = 0
if (Object.keys(expected).length !== sections.length) throw Error('样例数量与讲义数量不一致')
for (const { id, method } of sections) {
  const res = spawnSync(python, ['-I', '-X', 'utf8', '-B', '-'], {
    input: method.python,
    encoding: 'utf8',
    timeout: 8000,
  })
  if (res.error) throw res.error
  if (res.status !== 0 || res.stderr || res.stdout.trim().replace(/\r\n/g, '\n') !== expected[id]) {
    console.error(id, method.name, '期望', expected[id], '收到', res.stderr || res.stdout)
    failures++
  }
}
console.log('Python 讲义示例', sections.length, '输出不符或运行错误', failures)
if (failures) process.exitCode = 1
