# 工程力学 · 期末复习

[在线复习](https://mioreverie.github.io/mechanics-final-review/)　·　[画图训练](https://mioreverie.github.io/mechanics-final-review/#g/0)　·　[自测](https://mioreverie.github.io/mechanics-final-review/#t/0)

面向静力学和材料力学课程。例题依据课堂练习改写并重绘，解析为独立推导。适合按题练习，也可以按主题查公式。

- 教材例题含 2-10、2-18、5-2、5-3、7-9、7-10、8-8、8-9、8-15，最后一题按四种边界条件分别求解。
- 随堂练习按三组编排，含 6 道受力图和 15 个计算或作图分题。概念题放在自测中。测试（三）满分 50 分，包括 [10 道判断题](https://mioreverie.github.io/mechanics-final-review/#t/20)（每题 2 分）和 [2 道计算题](https://mioreverie.github.io/mechanics-final-review/#e/III-1)（每题 15 分）。
- 画图训练包含临时草稿板和可移动的截面。先画图，再按端点、跃变量、斜率和面积核对。
- 公式速查涵盖静力学、轴向拉压、剪切挤压、扭转、弯曲与变形、主应力、压杆稳定和单位换算。
- 36 道自测包含 30 道随堂概念改编题与 6 道补充题。笔记、掌握情况和答题记录只写入当前浏览器本地存储，草稿板不持久保存。

## 约定和数据

向右为 x 正向，挠度向上为正，弯矩使下缘受拉为正。向下的分布荷载用 q 的正值表示。图中示例参数只用于展示曲线，符号推导以题干为准。图形为示意，长度以标注为准。教材页码仅作索引，不同版本可能不同。

8-9 的 16a 槽钢采用 [GB/T 706—2016 表 A.2](https://www.synergia.cn/uploads/41683/files/GB_T706-2016-HR-Profile-Steel.pdf#page=13) 的强轴截面系数。测试（二）第 5 题的 D 点力偶为逆时针 5 kN·m，按题图上箭头向左、下箭头向右标示。内容用于课程学习。

## 本地使用

直接打开 index.html，或者用任意静态文件服务器。页面自带 KaTeX 和字体。第三方许可见 [KaTeX LICENSE](katex/LICENSE)。

使用 Node.js 运行 `node check.cjs` 可检查题目结构、公式排版、内力图与位移导数关系和部分数值。运行 `node offline.cjs` 可在上级目录生成单文件离线版。网页上的打印菜单可输出当前题、当前栏目或整本资料。

## 内容维护

- `problems.js` 保存教材题，`papers.js` 保存随堂练习。新增练习时同时更新分组。
- `figures.js` 和 `paper-figures.js` 绘制矢量图及交互曲线。
- `study.js` 保存公式与自测，`app.js` 负责页面交互，`style.css` 负责屏幕和打印布局。
