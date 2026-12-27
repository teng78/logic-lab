import type { Homework } from './work'

export const hw2: Homework[] = [
  {
    chapter: 2,
    no: 1,
    page: 54,
    section: '2.3',
    title: '逻辑抽象、门电路和化简术语',
    task: '解释本章从逻辑变量到最简表达式的概念，区分电平、函数的表示和覆盖关系。',
    hint: '先分清电路的物理量与抽象的 0、1，再把“写出函数”和“简化函数”分开回答。',
    steps: [
      '逻辑变量取 0 或 1。逻辑表达式用常量、变量和逻辑运算写出规则，逻辑函数给每组输入唯一输出，真值表逐行列出这种映射。正逻辑用高电平表示 1，负逻辑用低电平表示 1。',
      '缓冲器保持逻辑值，可增强驱动或隔离负载。传输门是控制导通或断开的双向开关。转换时间量单根信号从一个规定电平越到另一个电平所需的时间。传输延迟量输入变化传到输出需要多久。',
      '静态功耗来自状态稳定时仍流过的电流。动态功耗来自开关过程中电容充放电和短时导通等。表达式的对偶式通过交换与、或及 0、1 得到，保留变量与原括号层次。',
      '文字指一个变量或其反变量。若干文字相与形成乘积项，相或形成求和项。乘积项相或是积之和，求和项相与是和之积。每个变量恰出现一次的标准乘积项称最小项，标准求和项称最大项。',
      '把输出为 1 的行号写成最小项列表，再取对应项的或，得到标准与−或式。把输出为 0 的行号写成最大项列表，再取对应项的与，得到标准或−与式。',
      '某乘积项为 1 必使函数为 1，称该函数的蕴涵项。再删任一文字就失去此性质的叫质蕴涵项。某个必需的 1 格只被一个质蕴涵项覆盖，这个项就是实质蕴涵项。在覆盖所有必需 1 格且避开 0 格的方案中，按代价选最小覆盖，写出对应的最简逻辑表达式。',
    ],
    result:
      '例如 $XY+X\\overline Y$ 与 X 的真值表相同。XY 是蕴涵项，但还可以删去 Y。X 已不能再删，是这里唯一的质蕴涵项和实质蕴涵项。',
  },
  {
    chapter: 2,
    no: 2,
    page: 54,
    section: '2.1',
    title: '两输入 CMOS 或门的六管接法',
    task: '给出实现 $F=A+B$ 的互补 CMOS 晶体管连接及工作原理。',
    hint: '先让第一级仅在 A、B 均为低电平时把中间结点拉高，再反相。',
    steps: [
      '设中间结点为 N。上拉网络从电源串联两个 pMOS 到 N，栅极分别接 A、B。只有 A=B=0 时两管才都导通。',
      '下拉网络从 N 到地并联两个 nMOS，栅极分别接 A、B。任一输入为 1 就会下拉，所以 $N=\\overline{A+B}$。',
      '第二级用一只 pMOS 和一只 nMOS 构成反相器，栅极都接 N，两漏极相接作为 F。此时 $F=\\overline N=A+B$。',
    ],
    code: `       VDD                    VDD
        │                      │
      p(A)                   p(N)
        │                      │
      p(B)                   F ●──→ 输出
        │                      │
      N ●──────┐             n(N)
        │      │               │
      n(A)   n(B)             GND
        │      │
       GND    GND

括号内为栅极信号，两个 n 管的上端共接 N。`,
    result: '第一级是四管或非门，第二级是两管反相器，共六管。00 时 F=0，01、10、11 时 F=1。',
  },
  {
    chapter: 2,
    no: 3,
    page: 54,
    section: '2.2',
    title: '用全体赋值证明 T2 至 T5',
    task: '逐项验证空元素、同一、还原和互补关系及相应对偶式。',
    hint: '这里只有一个变量，列 X=0 和 X=1 两行即可。每列同时与定理右端核对。',
    steps: [
      'T2 与对偶式要求 $X+1=1$、$X\\cdot0=0$。T3 与对偶式要求 $X+X=X$、$XX=X$。',
      'T4 要求 $\\overline{\\overline X}=X$。T5 与对偶式要求 $X+\\overline X=1$、$X\\overline X=0$。',
      '对 X 的两种取值分别算出各左端。表中第 2、3 列恒为 1、0。中间三列逐行等于 X。末两列恒为 1、0。',
    ],
    table: [
      ['X', 'X+1', 'X·0', 'X+X', 'XX', '双重非', 'X+¬X', 'X·¬X'],
      ['0', '1', '0', '0', '0', '0', '1', '0'],
      ['1', '1', '0', '1', '1', '1', '1', '0'],
    ],
    result: '两行已穷尽 X 的定义域。每种赋值下等式两侧都相等，七个关系全部成立。',
  },
  {
    chapter: 2,
    no: 4,
    page: 54,
    section: '2.2',
    title: '逐行核对交换、结合、分配与吸收',
    task: '以完备归纳法证明 T6 至 T9 及其对偶式。',
    hint: '统一取 XYZ 从 000 到 111。把每一列的八个输出按行连接成八位串，逐对比较。',
    steps: [
      '三变量共 8 种赋值，输入列 X=00001111、Y=00110011、Z=01010101。只用两变量的式子把 Z 两种取值都列出，结果重复也无妨。',
      '逐位计算表中每一对式子。例如 T8 中，Y+Z 得 01110111，再与 X 得 00000111。另一边 XY=00000011、XZ=00000101，两者相或也得 00000111。',
      '以下把每列从上到下的真值排成一串。每行的左、右结果在全部 8 个位置相等。',
    ],
    table: [
      ['定理', '左式', '右式', '左式输出列', '右式输出列'],
      ['T6', 'X+Y', 'Y+X', '00111111', '00111111'],
      ['T6D', 'XY', 'YX', '00000011', '00000011'],
      ['T7', '(X+Y)+Z', 'X+(Y+Z)', '01111111', '01111111'],
      ['T7D', '(XY)Z', 'X(YZ)', '00000001', '00000001'],
      ['T8', 'X(Y+Z)', 'XY+XZ', '00000111', '00000111'],
      ['T8D', 'X+YZ', '(X+Y)(X+Z)', '00011111', '00011111'],
      ['T9', 'X+XY', 'X', '00001111', '00001111'],
      ['T9D', 'X(X+Y)', 'X', '00001111', '00001111'],
    ],
    result: '真值列逐位相等，说明每个等式对所有布尔输入都成立。',
  },
  {
    chapter: 2,
    no: 5,
    page: 54,
    section: '2.2',
    title: '德·摩根变换丢失括号的后果',
    task: '判断为什么有人把 $X+YZ$ 的反函数写成 $\\overline X\\,\\overline Y+\\overline Z$，在 XYZ=110 时却与原式同值。',
    hint: '先把 YZ 看成一个整体 U，对 X+U 求反，再展开 U 的反。',
    steps: [
      '最外层是或，故 $\\overline{X+YZ}=\\overline X\\cdot\\overline{YZ}$。内层与的反为 $\\overline Y+\\overline Z$，这整个和项都应与 $\\overline X$ 相与。',
      '代入 110，原式为 $1+1\\cdot0=1$，正确反式为 $0\\cdot(0+1)=0$。若漏括号，最后的 $\\overline Z=1$ 会直接把结果置为 1。',
    ],
    result:
      '正确反式为 $\\overline X(\\overline Y+\\overline Z)$。若展开，应得到 $\\overline X\\,\\overline Y+\\overline X\\,\\overline Z$。',
  },
  {
    chapter: 2,
    no: 6,
    page: 55,
    section: '2.4',
    title: '用互补、吸收和一致律化简三式',
    task: '对题中 WXYZ 乘括号的表达式、含 AB 的五项式和含 MNO 的五项式分别作代数化简。',
    hint: '第一式逐项相乘找互补因子。第二式先看 AB。第三式先删被 MR 吸收的项，再按 N 的两种取值分析。',
    steps: [
      '（1）外因子 WXYZ 与括号内四项分别相乘。各积依次出现 $W\\overline W$、$X\\overline X$、$Y\\overline Y$、$Z\\overline Z$，故四项全为 0。',
      '（2）$AB+A B\\overline C D+ABD\\overline E+AB\\overline C E=AB$，前三个附加项都带 AB，被它吸收。余下独立的 $\\overline C DE$ 要保留。',
      '（3）$MR+PRM=MR$。把 $\\overline QOM\\overline P$ 乘以 $N+\\overline N$。含 N 的一半已被 MNO 覆盖，含 $\\overline N$ 的一半已被 $\\overline Q\\,\\overline P\\,\\overline N$ 覆盖，所以该项可删。',
    ],
    result: '三式依次化为 $0$、$AB+\\overline C DE$、$MNO+\\overline Q\\,\\overline P\\,\\overline N+MR$。',
  },
  {
    chapter: 2,
    no: 7,
    page: 55,
    section: '2.3',
    title: '九个函数的完整真值表',
    task: '按原题各函数的变量名顺序列出输出。下表把输出列按每四行一组横排，另附逐行结果，便于核对长反相线。',
    hint: '最左变量作最高位，输入按无符号整数递增。短反相线先算，外层长反相线最后算。',
    steps: [
      '（1）提取 $\\overline X$ 得 $\\overline X(Y+Z)$，只在行 1、2、3 为 1。（2）三个乘积项分别覆盖 W=0 且 X=1、YZ=00、XZ=01 的行，取并集。',
      '（3）W=1 时整段输出 1，W=0 时再查 $\\overline X(\\overline Y+Z)$。（4）VW=11 时最后八行都为 1，其余只取 XYZ=001。',
      '（5）后半式 $\\overline{\\overline Y+\\overline Z}=YZ$，再排除 WX=11。只剩 3、7、11 行。（6）$AB+\\overline BC+\\overline CD+\\overline DA$ 在 A=1 时恒为 1，在 A=0 时只看中间两项。',
      '（7）A=1 时要让第一因子成立必须满足 B=0、C=D=1，此时第二因子必为 0。A=0 时只查 $B+\\overline C+\\overline D\\,\\overline E$。',
      '（8）令 $U=\\overline{A+B}+\\overline C$，原式为 $\\overline{\\overline U+D}=U\\overline D$。（9）先找四个和项各自为 0 的行，合起来是 0、3、5、7、8、9、11，其余行输出 1。',
    ],
    table: [
      ['小问', '变量顺序', '按行号递增的输出列'],
      ['1', 'XYZ', '0111 0000'],
      ['2', 'WXYZ', '1101 1111 1101 1000'],
      ['3', 'WXYZ', '1101 0000 1111 1111'],
      ['4', 'VWXYZ', '0100 0000 0100 0000 0100 0000 1111 1111'],
      ['5', 'WXYZ', '0001 0001 0001 0000'],
      ['6', 'ABCD', '0111 0100 1111 1111'],
      ['7', 'ABCDE', '1111 1000 1111 1111 0000 0000 0000 0000'],
      ['8', 'ABCD', '1010 1000 1000 1000'],
      ['9', 'ABCD', '0110 1010 0010 1111'],
    ],
    code: `行  输入   1  2  3  4  5  6  7  8  9
 0  00000  0  1  1  0  0  0  1  1  0
 1  00001  1  1  1  1  0  1  1  0  1
 2  00010  1  0  0  0  0  1  1  1  1
 3  00011  1  1  1  0  1  1  1  0  0
 4  00100  0  1  0  0  0  0  1  1  1
 5  00101  0  1  0  0  0  1  0  0  0
 6  00110  0  1  0  0  0  0  0  0  1
 7  00111  0  1  0  0  1  0  0  0  0
 8  01000  ·  1  1  0  0  1  1  1  0
 9  01001  ·  1  1  1  0  1  1  0  0
10  01010  ·  0  1  0  0  1  1  0  1
11  01011  ·  1  1  0  1  1  1  0  0
12  01100  ·  1  1  0  0  1  1  1  1
13  01101  ·  0  1  0  0  1  1  0  1
14  01110  ·  0  1  0  0  1  1  0  1
15  01111  ·  0  1  0  0  1  1  0  1
16  10000  ·  ·  ·  0  ·  ·  0  ·  ·
17  10001  ·  ·  ·  1  ·  ·  0  ·  ·
18  10010  ·  ·  ·  0  ·  ·  0  ·  ·
19  10011  ·  ·  ·  0  ·  ·  0  ·  ·
20  10100  ·  ·  ·  0  ·  ·  0  ·  ·
21  10101  ·  ·  ·  0  ·  ·  0  ·  ·
22  10110  ·  ·  ·  0  ·  ·  0  ·  ·
23  10111  ·  ·  ·  0  ·  ·  0  ·  ·
24  11000  ·  ·  ·  1  ·  ·  0  ·  ·
25  11001  ·  ·  ·  1  ·  ·  0  ·  ·
26  11010  ·  ·  ·  1  ·  ·  0  ·  ·
27  11011  ·  ·  ·  1  ·  ·  0  ·  ·
28  11100  ·  ·  ·  1  ·  ·  0  ·  ·
29  11101  ·  ·  ·  1  ·  ·  0  ·  ·
30  11110  ·  ·  ·  1  ·  ·  0  ·  ·
31  11111  ·  ·  ·  1  ·  ·  0  ·  ·`,
    result:
      '逐行表中，三、四、五变量分别取输入列最右的 3、4、5 位。点号表示超出该小问的行数。各小问输出 1 的行数依次为 3、11、11、11、3、12、13、5、9。',
  },
  {
    chapter: 2,
    no: 8,
    page: 55,
    section: '2.3',
    title: '六个三变量函数的两种标准式',
    task: '依照每小问的原变量名，写出标准与−或和标准或−与两种表示。',
    hint: '行号写成三位二进制。最小项在位 0 处取反，最大项在位 1 处取反。',
    steps: [
      '先确定两组行号。（1）（2）用给定列表在 0 至 7 中取补集。（3）X=1 或 YZ=00 时为 1。（4）$\\overline V+\\overline{\\overline W+X}=\\overline V+W\\overline X$。（5）X=1 或 Y、Z 不同时为 1。（6）$A+\\overline AB+BC=A+B$。',
      '（1）按 ABC 排列。标准与−或式为 $\\overline{A}B\\overline{C}+A\\overline{B}\\overline{C}+AB\\overline{C}+ABC$，标准或−与式为 $(A+B+C)(A+B+\\overline{C})(A+\\overline{B}+\\overline{C})(\\overline{A}+B+\\overline{C})$。',
      '（2）按 WXY 排列。标准与−或式为 $\\overline{W}X\\overline{Y}+WX\\overline{Y}+WXY$，标准或−与式为 $(W+X+Y)(W+X+\\overline{Y})(W+\\overline{X}+\\overline{Y})(\\overline{W}+X+Y)(\\overline{W}+X+\\overline{Y})$。',
      '（3）按 XYZ 排列。标准与−或式为 $\\overline{X}\\overline{Y}\\overline{Z}+X\\overline{Y}\\overline{Z}+X\\overline{Y}Z+XY\\overline{Z}+XYZ$，标准或−与式为 $(X+Y+\\overline{Z})(X+\\overline{Y}+Z)(X+\\overline{Y}+\\overline{Z})$。',
      '（4）按 VWX 排列。标准与−或式为 $\\overline{V}\\overline{W}\\overline{X}+\\overline{V}\\overline{W}X+\\overline{V}W\\overline{X}+\\overline{V}WX+VW\\overline{X}$，标准或−与式为 $(\\overline{V}+W+X)(\\overline{V}+W+\\overline{X})(\\overline{V}+\\overline{W}+\\overline{X})$。',
      '（5）按 XYZ 排列。标准与−或式为 $\\overline{X}\\overline{Y}Z+\\overline{X}Y\\overline{Z}+X\\overline{Y}\\overline{Z}+X\\overline{Y}Z+XY\\overline{Z}+XYZ$，标准或−与式为 $(X+Y+Z)(X+\\overline{Y}+\\overline{Z})$。',
      '（6）按 ABC 排列。标准与−或式为 $\\overline{A}B\\overline{C}+\\overline{A}BC+A\\overline{B}\\overline{C}+A\\overline{B}C+AB\\overline{C}+ABC$，标准或−与式为 $(A+B+C)(A+B+\\overline{C})$。',
    ],
    table: [
      ['小问 / 变量顺序', '最小项之和', '最大项之积'],
      ['1 / ABC', '$\\sum m(2,4,6,7)$', '$\\prod M(0,1,3,5)$'],
      ['2 / WXY', '$\\sum m(2,6,7)$', '$\\prod M(0,1,3,4,5)$'],
      ['3 / XYZ', '$\\sum m(0,4,5,6,7)$', '$\\prod M(1,2,3)$'],
      ['4 / VWX', '$\\sum m(0,1,2,3,6)$', '$\\prod M(4,5,7)$'],
      ['5 / XYZ', '$\\sum m(1,2,4,5,6,7)$', '$\\prod M(0,3)$'],
      ['6 / ABC', '$\\sum m(2,3,4,5,6,7)$', '$\\prod M(0,1)$'],
    ],
    result: '表中同一行的两个下标集互不相交，合起来恰是 0 到 7。展开每个标准项时必须出现全部三个变量。',
  },
  {
    chapter: 2,
    no: 9,
    page: 55,
    section: '2.2',
    title: '消去展开后的冗余乘积',
    task: '用布尔恒等式把 $(X+Y)(\\overline X+Z)$ 化成 $XZ+\\overline XY$。',
    hint: '先分配展开。对多出的 YZ 乘上 $X+\\overline X$ 再分别吸收。',
    steps: [
      '展开得 $X\\overline X+XZ+\\overline XY+YZ$，首项是 0。',
      '由互补律 $YZ=(X+\\overline X)YZ=XYZ+\\overline XYZ$。',
      '由吸收律 $XZ+XYZ=XZ$，$\\overline XY+\\overline XYZ=\\overline XY$。',
    ],
    result: '两项吸收后恰为 $XZ+\\overline XY$，等式成立。',
  },
  {
    chapter: 2,
    no: 10,
    page: 55,
    section: '2.2',
    title: '用归纳法推广两条德·摩根定理',
    task: '从二变量关系出发，证明任意有限个变量的积求反、和求反公式。',
    hint: '将前 k 个因子或加项视为一个新变量，把 k+1 元表达式降成二元情形。',
    steps: [
      '一个变量时两式都只得到 $\\overline{X_1}$。两个变量时按 00、01、10、11 列真值，$\\overline{XY}$ 与 $\\overline X+\\overline Y$ 均为 1110，$\\overline{X+Y}$ 与 $\\overline X\\,\\overline Y$ 均为 1000。',
      '设 k 元两式都成立。记 $P=\\prod_{i=1}^k X_i$，则 $\\overline{PX_{k+1}}=\\overline P+\\overline{X_{k+1}}=\\sum_{i=1}^{k+1}\\overline{X_i}$。第一步用二元关系，第二步用归纳假设。',
      '同理，令 $S=\\sum_{i=1}^k X_i$，有 $\\overline{S+X_{k+1}}=\\overline S\\,\\overline{X_{k+1}}=\\prod_{i=1}^{k+1}\\overline{X_i}$。这里求和符号表示逻辑或。',
    ],
    result: '由有限归纳得 T13 与 T13D 对每个正整数 n 都成立。',
  },
  {
    chapter: 2,
    no: 11,
    page: 55,
    section: '2.1',
    title: '四个二输入与门的树形结构',
    task: '用恰好四个二输入与门实现五输入的连与，按连接结构分类并解释计数口径。',
    hint: '从最后一级与门的两个输入往回数，每边分别连接了多少个原始变量？',
    steps: [
      '五个独立输入都要进入一个输出。每个二输入门最多把两组互不重叠的变量合为一组，四个门刚好够做四次合并。若有重复使用导致两组重叠，就无法纳入所有五个不同变量。因此结构是一棵有五个叶子的满二叉树。',
      '最后一级可分为 1+4 或 2+3。1+4 的四叶子树又可分成 1+3 或 2+2，给出两种形状。2+3 的两侧各自形状唯一，另得一种。',
      '代表式依次可写为 $V(W(X(YZ)))$、$V((WX)(YZ))$ 和 $(VW)(X(YZ))$。最长门级数分别为 4、3、3。',
    ],
    result: '把输入变量重命名和与门两端对调视为同一结构，共 3 种。',
    note: '若固定叶子从左到右的顺序、区分括号位置，则为 $1\\times5+1\\times2+2\\times1+5\\times1=14$ 种。若叶子带不同名字、仅忽略每个门的两端互换，则有 $14\\cdot5!/2^4=105$ 种接法。',
  },
  {
    chapter: 2,
    no: 12,
    page: 55,
    section: '2.2',
    title: '单用与非门或异或门能实现哪些函数',
    task: '判定二输入与非门、二输入异或门各自能否构成完全集，分别构造或反证。',
    hint: '与非门先把两个输入接在一起。异或网络则考察每个中间结点能否出现两个变量相乘的项。',
    steps: [
      '记 $N(X,Y)=\\overline{XY}$。只用与非门便有 $\\overline X=N(X,X)$。再令 $U=N(X,Y)$，则 $XY=N(U,U)$。',
      '由德·摩根定理，$X+Y=N(N(X,X),\\allowbreak N(Y,Y))$。已经能实现非、与、或三类门，因此可实现任意标准与−或式。',
      '即便允许常量，纯异或网络每个结点都只能是一个常量与若干输入的异或。输入满足此性质，两式再异或仍保持此性质，重复变量会成对消去。',
      '若二输入与能写成 $c\\oplus aX\\oplus bY$，令 00、10、01 依次代入，必有 $c=a=b=0$。代入 11 就会得到 0，与所需的 1 矛盾。',
    ],
    result: '二输入与非门单独完备。二输入异或门即使接入常量，也无法实现与函数，因而不完备。',
  },
  {
    chapter: 2,
    no: 13,
    page: 55,
    section: '2.4',
    title: '五幅卡诺图与两级与非实现',
    task: '对四个最小项列表和一个最大项列表求最简与−或式，并逐一写成与非−与非结构。',
    hint: '先扩大每个 1 格所在的圈，再找只被一个最大圈覆盖的格。设 $N(a,b,\\ldots)=\\overline{ab\\cdots}$，末级与非接各乘积的反。',
    steps: [
      '（1）圈 1、3、5、7 得 Z。圈 6、7 得 XY。两圈分别含只能由自己覆盖的格 1 与 6。',
      '（2）圈 4、5、6、7 得 $\\overline W X$。圈 6、7、14、15 得 XY。利用首尾相邻圈 1、9 得 $\\overline X\\,\\overline Y Z$。格 4、14、9 分别迫使选取这三圈，额外的 1、5 圈可以省去。',
      '（3）圈 0、1、8、9 与 6、7、14、15，得到 $\\overline X\\,\\overline Y$ 和 XY。W、Z 在各圈内都会取遍 0 和 1。',
      '（4）格 11 只能与 15 配对。再选 4、5 和 5、13 以及 6、14 三个二格圈。没有合法四格圈，七个 1 至少要四个二格圈，所以达到下界。',
      '（5）先取零格的补集，1 格为 0、1、2、3、7、8、9、10、11、12、14。八格圈 B=0、四格圈 AD=10、二格圈 3 与 7 分别给出 $\\overline B$、$A\\overline D$、$\\overline A CD$。格 0、12、7 各要求保留对应最大圈。',
      '下表各级只用与非。单文字 Z 的反可用 N(Z,Z) 产生。第（5）问首项为 $\\overline B$，它的反 B 可直接进入末级。若只有原变量，表中其他带反号的输入也可通过两端短接的与非门得到。',
    ],
    table: [
      ['小问', '最简与−或式', '与非−与非式'],
      ['1', '$Z+XY$', '$N(N(Z,Z),\\allowbreak N(X,Y))$'],
      [
        '2',
        '$\\overline W X+XY+\\overline X\\,\\overline Y Z$',
        '$N(N(\\overline W,X),\\allowbreak N(X,Y),\\allowbreak N(\\overline X,\\overline Y,Z))$',
      ],
      ['3', '$\\overline X\\,\\overline Y+XY$', '$N(N(\\overline X,\\overline Y),\\allowbreak N(X,Y))$'],
      [
        '4',
        '$ACD+\\overline A B\\overline C+B\\overline C D+BC\\overline D$',
        '$N(N(A,C,D),\\allowbreak N(\\overline A,B,\\overline C),\\allowbreak N(B,\\overline C,D),\\allowbreak N(B,C,\\overline D))$',
      ],
      [
        '5',
        '$\\overline B+A\\overline D+\\overline A CD$',
        '$N(B,N(A,\\overline D),\\allowbreak N(\\overline A,C,D))$',
      ],
    ],
    result:
      '五式的最少乘积项数依次为 2、3、2、4、3，文字总数为 3、7、4、12、6。第（4）问可有多种同代价覆盖。',
  },
  {
    chapter: 2,
    no: 14,
    page: 55,
    section: '2.4',
    title: '按互补变量拆分并删去冗余项',
    task: '判断 $CD\\overline E\\,\\overline F G+BCE\\overline F G+ABCD\\overline F G$ 是否已是最简与−或式。为免重名，把输出记为 H。',
    hint: '三项都有 $C\\overline F G$。提出公因子后，把最后的 ABD 分成 E=0 和 E=1 两部分。',
    steps: [
      '令 $K=C\\overline F G$，则 $H=K(D\\overline E+BE+ABD)$。',
      '由 $E+\\overline E=1$，得 $ABD=ABDE+ABD\\overline E$。前一项被 BE 吸收，后一项被 $D\\overline E$ 吸收。',
      '剩下两个乘积都必须有 $C\\overline F G$，否则会覆盖 C=0、F=1 或 G=0 的零格。固定 K=1 后，BDE=010 与 101 分别只由两项中的一项覆盖，这两点不能合在一个乘积里。',
      '当 BDE=010，去掉 D 或 $\\overline E$ 都会覆盖零格。BDE=101 时，去掉 B 或 E 同样会覆盖零格。因此这两项也已不能进一步减少文字。',
    ],
    result: '原式仍可化简。最简与−或式为 $H=CD\\overline E\\,\\overline F G+BCE\\overline F G$，第三项可删。',
  },
]
