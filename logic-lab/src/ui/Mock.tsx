import { useState } from 'react'
import { CheckCircle2, FilePenLine } from 'lucide-react'
import { items, itemById } from '../content/catalog'
import { mockIds, mockSets, answer, type Mock } from '../core/study'
import { useBook, update } from '../core/storage'
import { Modal, Page, PrintButton, Text } from './Common'
import { Choices, Feedback } from './Study'

const score = (m: Mock) => m.ids.filter((id) => itemById.get(id)!.answer === m.picks[id]).length * 5
export function MockExam({ id }: { id?: string }) {
  const d = useBook()
  const [seed, setSeed] = useState(String(d.mocks.seed?.seed ?? 2026))
  const [confirm, set] = useState('')
  const spec = mockSets.find((s) => s.id === id)
  const numeric = Number(seed)
  const valid = /^\d+$/.test(seed) && numeric < 2 ** 32
  function create(key: string) {
    const preset = mockSets.find((s) => s.id === key)!
    const choice = key === 'seed' ? numeric : preset.seed
    const m: Mock = {
      started: Date.now(),
      submitted: 0,
      seed: choice,
      ids: mockIds(key, choice, items),
      picks: {},
    }
    update((data) => {
      data.mocks[key] = m
    })
    set('')
    location.hash = '#/mock/' + key
    window.scrollTo(0, 0)
  }
  const m = spec && d.mocks[spec.id]
  if (!spec || !m)
    return (
      <Page
        title="模拟卷"
        subtitle="每卷 20 道原创单选，每题 5 分。按章均衡抽题，相同种子与相同版本题库得到同一份卷子。"
      >
        {mockSets.map((s) => {
          const old = d.mocks[s.id]
          return (
            <section key={s.id} className="tool-part mock-entry">
              <div>
                <h2>{s.name}</h2>
                <p>
                  第 {s.range[0]}–{s.range.at(-1)} 章　{s.id === 'seed' ? '自选种子' : '固定种子 ' + s.seed}
                </p>
                {s.id === 'seed' && (
                  <label>
                    组卷种子{' '}
                    <input
                      type="number"
                      min="0"
                      max="4294967295"
                      value={seed}
                      onChange={(e) => setSeed(e.target.value)}
                    />
                    {!valid && <small>输入 0 到 4294967295 的整数。</small>}
                  </label>
                )}
                {old && (
                  <p className="status-line">
                    {old.submitted
                      ? '成绩 ' + score(old) + ' / 100'
                      : '已答 ' + Object.keys(old.picks).length + ' / 20'}
                    　种子 {old.seed}
                  </p>
                )}
              </div>
              <div className="actions">
                {old && (
                  <a className="action" href={'#/mock/' + s.id}>
                    {old.submitted ? '查看解析' : '继续作答'}
                  </a>
                )}
                <button
                  className={old ? 'plain' : 'primary'}
                  disabled={s.id === 'seed' && !valid}
                  onClick={() => (old ? set(s.id) : create(s.id))}
                >
                  {old ? '重新组卷' : '开始答题'}
                </button>
              </div>
            </section>
          )
        })}
        {confirm && (
          <Modal title="重新组卷？" onClose={() => set('')}>
            <p>将替换本卷已有作答与成绩。其他卷和错题记录保留。</p>
            <div className="actions">
              <button className="action" onClick={() => set('')}>
                取消
              </button>
              <button className="primary" onClick={() => create(confirm)}>
                重新组卷
              </button>
            </div>
          </Modal>
        )}
      </Page>
    )
  const done = !!m.submitted,
    count = Object.keys(m.picks).length
  const field = spec.id
  function submit() {
    const at = Date.now()
    update((b) => {
      const paper = b.mocks[field]
      if (!paper || paper.submitted || paper.started !== m!.started) return
      paper.submitted = at
      for (const [key, k] of Object.entries(paper.picks))
        b.answers[key] = answer(b.answers[key], itemById.get(key)!, k, at)
    })
    set('')
    window.scrollTo(0, 0)
  }
  return (
    <Page
      title={spec.name}
      back={['#/mock', '模拟卷']}
      actions={
        <>
          <a href="#/mock" className="action">
            返回选卷
          </a>
          <PrintButton />
        </>
      }
    >
      <div className="spread">
        <span>种子 {m.seed}　20 道单选，每题 5 分</span>
        {done ? (
          <strong role="status" className="score">
            {score(m)} / 100 分
          </strong>
        ) : (
          <span>已答 {count} / 20</span>
        )}
      </div>
      <div className="mock-nav no-print">
        {m.ids.map((key, i) => (
          <a
            key={key}
            href={'#/mock/' + id + '/mock-' + i}
            className={
              done
                ? itemById.get(key)!.answer === m.picks[key]
                  ? 'ok'
                  : 'miss'
                : key in m.picks
                  ? 'filled'
                  : ''
            }
          >
            {i + 1}
          </a>
        ))}
      </div>
      {m.ids.map((key, i) => {
        const q = itemById.get(key)!
        return (
          <div className="exercise" key={key} id={'mock-' + i}>
            <div className="q-stem">
              <span>{i + 1}</span>
              <div>
                <Text>{q.prompt}</Text>
              </div>
            </div>
            <Choices
              item={q}
              selected={m.picks[key]}
              graded={done}
              choose={(v) =>
                update((b) => {
                  const current = b.mocks[field]
                  if (current && !current.submitted && current.started === m.started) current.picks[key] = v
                })
              }
            />
            {done && (
              <>
                <Feedback item={q} ok={q.answer === m.picks[key]} />
                <a href={q.href}>回看 {q.from}</a>
              </>
            )}
          </div>
        )
      })}
      <div className="spread no-print">
        <a href="#/mock">返回模拟卷列表</a>
        {done ? (
          <a href="#/mistakes" className="primary">
            查看错题本
          </a>
        ) : (
          <button className="primary" disabled={count !== m.ids.length} onClick={() => set('submit')}>
            <FilePenLine />
            交卷评分（{count}/20）
          </button>
        )}
      </div>
      {confirm === 'submit' && (
        <Modal title="交卷评分？" onClose={() => set('')}>
          <p>交卷后会显示答案和解析，错题自动加入错题本。</p>
          <div className="actions">
            <button className="action" onClick={() => set('')}>
              再检查
            </button>
            <button className="primary" onClick={submit}>
              <CheckCircle2 />
              确认交卷
            </button>
          </div>
        </Modal>
      )}
    </Page>
  )
}
