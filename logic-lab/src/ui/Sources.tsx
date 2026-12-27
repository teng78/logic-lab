import { errata } from '../content/errata'
import { papers, unitLink } from '../content/catalog'
import { examRepo, hwRepo, hwUrl } from '../content/exams'
import { Page, Out } from './Common'
export function Errata({ section }: { section?: string }) {
  const hits = section ? errata.filter((e) => e.affects.includes(section)) : errata
  if (!hits.length) return null
  return (
    <div className="errata">
      {section && <h3>本站校读记录</h3>}
      {hits.map((e) => (
        <details key={e.page} open={!section}>
          <summary>
            第 {e.page} 页　{e.location}{' '}
            <small>
              {{ verified: '本站核对', unverified: '未核实', 'not-applicable': '本印次不适用' }[e.status]}
            </small>
          </summary>
          <p>{e.printed}</p>
          <p>{e.corrected}</p>
          {!section &&
            e.affects.map((id) => (
              <a key={id} href={unitLink(id)}>
                回到 {id}　
              </a>
            ))}
        </details>
      ))}
    </div>
  )
}
export function Sources() {
  return (
    <Page title="教材与资料来源">
      <article className="prose">
        <h2>教材版本</h2>
        <p>
          袁春风主编，武港山、吴海军、余子濠编著，《数字逻辑与计算机组成》，机械工业出版社，2021 年 8 月第 1
          版第 2 次印刷，ISBN 978-7-111-66555-7。
        </p>
        <p>
          站内页码均为印刷页。目录的星标项以“选读”标识，章末小结见<a href="#/sheets">速查表</a>
          。习题以题号、题意摘要和独立推导对照教材，依赖原图的题请同时翻到所注页码。
        </p>
        <p>
          “教材要点”对应书中的概念和组织。“补充讲解”包含本站的证明、程序和实验模型，“本站原创”包括自测、例题和复习卡。讲义侧重考前复习，省略了教材中的部分背景与原图。
        </p>
        <h2>校读记录</h2>
        <p>未取得与此印次对应的官方勘误表。以下为本站根据印刷内容、图示和计算进行的校读，存疑处单独标明。</p>
        <Errata />
        <h2>公开作业与试题</h2>
        <p>
          感谢 <Out href={hwRepo}>thdlrt / CsNotes</Out> 的作业资料和{' '}
          <Out href={examRepo}>wsthtk / NJU-CS-Exams</Out>{' '}
          的南大试卷整理。以下链接打开对应资料版本。回忆稿可能缺少条件，站内推演会写明采用的假设。第三方材料及答案均由原作者保留。
        </p>
        <div className="flex-wrap">
          {[1, 2, 3, 4, 6, 7, 8].map((n) => (
            <Out key={n} href={hwUrl(n)!}>
              第 {n} 章作业参考
            </Out>
          ))}
        </div>
        <ul>
          {papers.map((p) => (
            <li key={p.id}>
              <Out href={p.source}>
                {p.title}（{p.type}）
              </Out>
              {p.extra && (
                <>
                  　<Out href={p.extra[1]}>{p.extra[0]}</Out>
                </>
              )}
            </li>
          ))}
        </ul>
        <p>
          扩展阅读可查阅{' '}
          <Out href="https://github.com/NJU-ProjectN/dlco-lecture-note">NJU-ProjectN 课程实验讲义</Out>、
          <Out href="https://ieeexplore.ieee.org/document/1620780">IEEE 1364-2005 标准条目</Out> 和{' '}
          <Out href="https://docs.oracle.com/cd/E19957-01/801-7639/801-7639.pdf#page=45">
            Oracle 浮点数指南
          </Out>
          。
        </p>
        <p>
          指令语义另参照{' '}
          <Out href="https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html">
            RISC-V 的 RV32I 规范
          </Out>
          、
          <Out href="https://docs.riscv.org/reference/isa/v20191213/_attachments/riscv-unprivileged.pdf#page=127">
            压缩指令表
          </Out>
          。C++ 标准流可核对{' '}
          <Out href="https://learn.microsoft.com/zh-cn/cpp/standard-library/using-extraction-operators?view=msvc-180">
            输入提取
          </Out>{' '}
          与{' '}
          <Out href="https://learn.microsoft.com/zh-cn/cpp/standard-library/using-insertion-operators-and-controlling-format?view=msvc-180">
            输出插入
          </Out>
          。
        </p>
        <h2>交互图解与三维部件</h2>
        <p>
          课文旁的图解、变式题、速记表和探头串讲是本站补充内容。<a href="#/cpu">3D CPU</a>{' '}
          的板体与部件造型改编自{' '}
          <Out href="https://github.com/zym9863/CPU-Internal-Roaming-and-Instruction-Execution-Visual-Simulator/tree/08c747ac57869080103c632f54a962fa0c2764c7">
            zym 的 CPU 模拟器
          </Out>
          ，按本课的 RV32I 教学模型重做连线、指令执行和分步讲解。三维绘制使用{' '}
          <Out href="https://github.com/mrdoob/three.js">Three.js</Out>。
          <Out href="./cpu-licenses.txt">查看 MIT 许可与署名</Out>。
        </p>
        <h2>关于 Logic Lab</h2>
        <p>
          个人复习站，与学校及出版社无隶属关系。学习记录保留在当前浏览器，可在
          <a href="#/backup">备份与恢复</a>迁移。本站不上传记录，访问外部资料时将打开第三方网站。
        </p>
        <div className="flex-wrap">
          <Out href="https://github.com/teng78/logic-lab">网站源码</Out>
          <Out href="https://teng78.github.io/ics-lab/">ICS Lab</Out>
          <Out href="https://teng78.github.io/graph-lab/">Graph Lab</Out>
        </div>
      </article>
    </Page>
  )
}
