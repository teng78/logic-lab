import { mkdtempSync, copyFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { sensorRTL } from '../src/content/teaching/sensorRTL'
import { ch5 } from '../src/content/ch5'
import { hw5 } from '../src/content/hw5'

const snippets = [
  sensorRTL,
  ...ch5.flatMap((s) => s.topics.map((t) => t.code)),
  ...hw5.map((h) => h.code),
].filter((s): s is string => !!s?.startsWith('module '))
const source = snippets.join('\n\n')
const count = (source.match(/^module /gm) || []).length
if (count !== 15) throw Error('请核对第 5 章模块数量和测试平台')
const cwd = mkdtempSync(join(tmpdir(), 'logic-lab-hdl-'))
console.log('临时仿真目录', cwd)
writeFileSync(join(cwd, 'course.v'), '\x60timescale 1ns/1ps\n' + source + '\n')
copyFileSync('tests/hdl/circuit_tb.v', join(cwd, 'circuit_tb.v'))
function run(file: string, args: string[]) {
  // Simulator command names and arguments are fixed. Course text only goes into course.v.
  const cmd =
    process.platform === 'win32' && file.startsWith('x') ? ['cmd.exe', '/d', '/c', file + '.bat'] : [file]
  const log = execFileSync(cmd[0], [...cmd.slice(1), ...args], {
    cwd,
    timeout: 120000,
    encoding: 'utf8',
    windowsHide: true,
  })
  for (const line of log.split(/\r?\n/)) if (/WARNING|ERROR|LOGIC_LAB/.test(line)) console.log(line)
  return log
}
let result: string
if (process.env.HDL_SIM === 'iverilog') {
  run('iverilog', ['-g2005', '-s', 'circuit_tb', '-o', 'simulation', 'course.v', 'circuit_tb.v'])
  result = run('vvp', ['simulation'])
} else {
  run('xvlog', ['course.v', 'circuit_tb.v'])
  run('xelab', ['work.circuit_tb', '-s', 'simulation'])
  result = run('xsim', ['simulation', '-runall'])
}
if (!/LOGIC_LAB vectors=2696 clocks=2284 errors=0\b/.test(result)) throw Error('测试平台未完整通过')
console.log('已从课文提取并仿真', count, '个 Verilog 模块')
