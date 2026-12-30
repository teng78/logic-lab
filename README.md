# Logic Lab · 数字逻辑与计算机组成

学时序电路时，状态表上的一行怎么变成波形上的一个脉冲？在这里可以改输入、逐拍看状态，再回到讲义核对推导。课程按袁春风主编《数字逻辑与计算机组成》的印刷目录编排，适合跟课学习和期末复习。

**[试试序列检测器](https://teng78.github.io/logic-lab/#/lesson/4.3/lab-4.3)** · [课程首页](https://teng78.github.io/logic-lab/) · [互动实验](https://teng78.github.io/logic-lab/#/labs) · [教材习题](https://teng78.github.io/logic-lab/#/homework) · [南大往年卷与专题](https://teng78.github.io/logic-lab/#/papers) · [模拟卷](https://teng78.github.io/logic-lab/#/mock) · [离线使用](#本地运行)

## 七拍输入，能检测到几次 `1101`？

打开[第 4.3 节的可重叠序列检测器](https://teng78.github.io/logic-lab/#/lesson/4.3/lab-4.3)，点「1101 重叠」。目标是 `1101`，输入是 `1101101`。先找出两段匹配共用的那一位，再看输出 Z。

<picture>
  <source media="(max-width: 640px)" srcset=".github/sequence-1101-mobile.png">
  <img src=".github/sequence-1101.png" width="688" alt="允许重叠时，输入 X 为 1101101，输出 Z 为 0001001。第 4 拍和第 7 拍各出现一个高电平，检测次数为 2。">
</picture>

1. **对齐波形和表格。** 波形横轴从 0 开始，逐拍表从第 1 拍开始。Z 在标号 3、6 处拉高，对应表中第 4、7 拍的「沿后 Z」为 1。
2. **停在第 5 拍。** 拖动逐拍表上方的滑块到 `5 / 7`。第 4 拍的 `1` 既能结束第一次匹配，也能开启第二次匹配。再读一个 `1`，就有了前缀 `11`，状态从 S4 转到 S2。
3. **关掉「允许重叠」。** 把滑块重新拖到第 5 拍，状态从 S4 转到 S1，只记住刚读到的 `1`。到第 7 拍，累计仍是 1 次。

**换一串试试**　点「连续 1」，在 `11111` 里找 `11`。切换「允许重叠」，看看能否解释为什么两次读数分别是 4 和 2。

## 课程怎么读

全书共 10 章、41 节，涵盖 138 个三级目录项。第 7.1 节没有下设三级标题，单独作为一个讲解主题。打开讲义先看考点速览，再按需展开推导、例题和程序。每节有 3 道自测题、3 张复习卡，卷题另配原创变式和复习卡。全站共 217 道原创单选、217 张卡。

- 打开[图解目录](https://teng78.github.io/logic-lab/#/figures)，按章筛选 139 幅交互图解。也可在讲义小标题旁点「交互图解」，左侧留着原文，右侧调参数。按 Esc 回到刚读的段落。
- 从[流水线的传菜窗类比](https://teng78.github.io/logic-lab/#/lesson/8.5/understand)开始，先判断数据什么时候备好，再比较[开关转发后的时间表](https://teng78.github.io/logic-lab/#/lesson/8.5/show-8.5.2)。每节有一道可重试的条件变式，答错后可读原因，不计入自测成绩。
- 把[三只温度探头](https://teng78.github.io/logic-lab/#/story)中的 A 调到 −128 ℃，带着读数依次看符号扩展、多数表决、选路、连续两拍确认、FPGA、溢出、读数指令、流水线、Cache 和 DMA。每章有一张[速记表](https://teng78.github.io/logic-lab/#/sheets)，[知识图谱](https://teng78.github.io/logic-lab/#/map)另有四条跨章路线。
- 在 [3D CPU](https://teng78.github.io/logic-lab/#/cpu/blt) 拖动视角，点选部件，用左右方向键分步观察。再把 A 从 −1 改为 0，观察分支指令的下一条 PC。串讲和 CPU 的地址可复制，保留输入读数和所选章节或指令。

三维部件改编自 [zym 的开源 CPU 模拟器](https://github.com/zym9863/CPU-Internal-Roaming-and-Instruction-Execution-Visual-Simulator/tree/08c747ac57869080103c632f54a962fa0c2764c7)，连线和执行过程按本课重写。这里用五个观察步骤讲解 RV32I 的 `lw`、`sw`、`add`、`slt`、`blt` 和 `jal`，步骤数不代表时钟周期数。绘制所需的 Three.js 随站点发布，打开 CPU 页面才加载。不支持 WebGL 2 时仍可操作平面图。详见[开源许可与署名](./logic-lab/public/cpu-licenses.txt)。

## 从一道题开始

- 在任意页面按 `/`，输入 `9-22`，可以直接查看[地址翻译与 Cache 查找](https://teng78.github.io/logic-lab/#/homework/9/22)。也支持按节号、术语、英文别名和自己的笔记查找。
- 在[单精度浮点数](https://teng78.github.io/logic-lab/#/lesson/1.3/lab-1.3-ieee)里选「正无穷」，翻转小数的最低位，观察分类变化。
- 在[四变量卡诺图](https://teng78.github.io/logic-lab/#/lesson/2.4/lab-2.4)里点按格子切换 0、1 和 X，选中一个圈组，查看它消去了哪些变量。
- 在[指令执行实验](https://teng78.github.io/logic-lab/#/lesson/7.3/lab-7.3-run)里比较分支条件，再去[数据冒险与转发](https://teng78.github.io/logic-lab/#/lesson/8.5/lab-8.5)查看流水线。指令实验实现的是界面注明的 RV32I 教学子集。

## 资料与解答

教材为机械工业出版社 2021 年 8 月第 1 版第 2 次印刷，袁春风主编，武港山、吴海军、余子濠编著，ISBN 978-7-111-66555-7。站内页码使用印刷页码。143 道教材题按原题号编排，给出题意摘要、思路与推导。完整题干和原图请对照书本。

| 复习资料 | 精讲组数 | 使用说明 |
| --- | ---: | --- |
| [2021 春期末 A 卷](https://teng78.github.io/logic-lab/#/papers/2021) | 18 | 有试题和手写参考链接 |
| [2022 期末回忆卷](https://teng78.github.io/logic-lab/#/papers/2022) | 13 | 缺图处说明可推出的范围 |
| [2025 春期末回忆卷](https://teng78.github.io/logic-lab/#/papers/2025) | 11 | 文字与 PDF 记录合并整理 |
| [2026 春期末回忆卷](https://teng78.github.io/logic-lab/#/papers/2026) | 19 | 有歧义的条件分情况讨论 |
| [未标年份的期末回忆卷](https://teng78.github.io/logic-lab/#/papers/undated) | 11 | 保留年份未知的标记 |
| [历年电路题选讲](https://teng78.github.io/logic-lab/#/papers/circuits) | 19 | 关联 23 张公开题图 |
| [课堂样卷对读](https://teng78.github.io/logic-lab/#/papers/sample) | 3 | 对读重合题与差异条件 |

感谢 [wsthtk/NJU-CS-Exams](https://github.com/wsthtk/NJU-CS-Exams) 整理试卷，感谢 [thdlrt/CsNotes](https://github.com/thdlrt/CsNotes) 提供第 1、2、3、4、6、7、8 章的公开作业参考。站内链接固定到查阅时的文件版本。原始文件由对应仓库提供，本站整理题意并独立推演，24 处可直接载入题中参数做实验。资料出处和本印次的 14 条校读记录见[教材与资料来源](https://teng78.github.io/logic-lab/#/sources)。第 325 页 TLB 表有两处页框号超出题设范围，未核实正确值，已标明不影响本题地址的查找。

本站与学校、出版社无隶属关系。答案供复习参考，回忆卷可能缺少条件。未取得对应印次的官方勘误表，校读记录只代表本站核对结果。仓库不提供教材扫描件、页图或第三方试卷副本。

## 学习记录

阅读、书签、笔记、答题、错题、复习计划和模拟卷保留在当前浏览器，主存储为 IndexedDB，localStorage 保存镜像。全站没有账号和学习记录上传接口。换设备、换浏览器或清理站点数据前，请在[备份与恢复](https://teng78.github.io/logic-lab/#/backup)导出版本 1 JSON。恢复时先校验并预览，确认后会覆盖本机记录。正式站与本地预览地址的记录相互独立。

[复习卡](https://teng78.github.io/logic-lab/#/cards)支持按章节筛选和导出 UTF-8 TSV。模拟卷有数字逻辑、计算机组成、全书综合和自选种子四种模式。相同题库与相同种子可重现试题。浏览器打印可用于保存讲义、题解和试卷。

## 本地运行

**准备离线版**　使用 Node.js 22.12 或更新的受支持版本与 npm。克隆后从仓库根目录进入同名应用目录，联网安装依赖并构建一次。

```sh
cd logic-lab
npm ci
npm run build
npm run preview
```

保持终端打开，访问[本机课程首页](http://localhost:4189/)或[本机序列检测器](http://localhost:4189/#/lesson/4.3/lab-4.3)。以后断网时，在同一应用目录运行 `npm run preview` 即可。也可将完整的 `logic-lab/dist/` 复制到另一台电脑，用静态 HTTP 服务打开。脚本、样式和公式字体均随站点发布，外部原件链接仍需联网。

**开发与检查**　安装依赖后，在应用目录运行 `npm run dev`，打开 [localhost:5189](http://localhost:5189/)。

- `logic-lab/src/content` 包含印刷目录、讲义、教材题解、试卷、专题及校读记录。
- `logic-lab/src/core/algorithms` 存放可独立验证的计算逻辑。`logic-lab/src/labs` 负责 50 个实验的参数、显示和交互。
- `logic-lab/src/content/teaching` 存放类比、变式、跨章提问和速记表，`logic-lab/src/core/sensor.ts` 提供串讲计算。图解模型在 `logic-lab/src/figures`，三维视图和控制信号在 `logic-lab/src/cpu`。
- `logic-lab/src/ui` 实现阅读与学习工具，`logic-lab/src/core/study.ts` 和 `storage.ts` 管理本机记录。
- `npm run validate` 依次运行类型检查、单元测试、公式、覆盖、校读与生产构建。浏览器、Python、Verilog 和线上资源检查见[测试记录和复现命令](./logic-lab/docs/test-results.md)。
- `main` 保存源码、测试与文档。`gh-pages` 只发布静态构建产物和 `.nojekyll`。Vite 使用相对资源路径和 hash 路由，可部署到项目子目录。`materials/` 仅用于本机校读，构建不依赖该目录。

同系列课程有 [ICS Lab](https://teng78.github.io/ics-lab/) 和 [Graph Lab](https://teng78.github.io/graph-lab/)。
