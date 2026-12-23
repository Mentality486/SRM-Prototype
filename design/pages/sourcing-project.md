# 页面级交付记录 · `sourcing-project`（战略寻源 / 寻源项目）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5A（采购需求 + 战略寻源第一批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `sourcing-project` / 寻源项目 |
| 所属模块 / 原菜单 | 战略寻源 / 战略寻源 > 寻源项目（MENU_TREE 排序 1） |
| 原路由 / 组件 / 权限标识 | `/sourcing/project` · `sourcing/project/index` · `src:project:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「战略寻源 > 寻源项目」→ `data-view="sourcing-project"` / `#view-sourcing-project` / `data-page-key="sourcing-project"`；导航 leaf id `sourcing-project` 的 `data-view-target` 由 `real-placeholder` 映射为 `sourcing-project`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 「新建项目」「刷新」两按钮 + 4 字段筛选 + **13 列宽表** + `10条/页` 分页）+ 只读详情 Drawer（项目字段 13 + 审批信息 6 + **数量汇总 4 指标** + **需求关联 8 列表**）+ 行内 详情/执行（执行 → 只读提示，不跳转）+ 新建项目（宽 Modal 880px，12 字段 + **可分配需求 8 列子表**） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统页头/两按钮/4 字段筛选（项目状态 9/寻源方式 6 已采集）/13 列/行内 详情·执行/详情 4 区块（含数量汇总 4 指标与需求关联 8 列）/新建项目弹窗 12 字段 + 8 列可分配需求子表结构 `VERIFIED`；数据态截图 10 行可见；**执行跳转、刷新、新建提交、预算/日期校验、查询/分页交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 战略寻源表·寻源项目行、§2 详情「项目详情（drawer）」、§3 新建项目、§3c 项目状态/寻源方式选项；`raw/pages/sourcing-project-ex.txt`、`raw/v2/detail-sourcing-project.txt`、`raw/v2/add-sourcing-project.txt`、`raw/v2/opts-sourcing-project.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/sourcing-project.png`（列表，10 行；1440 下可见 项目编号/项目名称/寻源方式/负责人/项目状态 + 固定操作列）、`detail-sourcing-project.png`（项目详情 Drawer，约 740px）、`add-sourcing-project.png`（新建项目弹窗，约 880px）；截图含真实项目编号/名称/负责人/需求单号，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「寻源项目」+ 副标题「战略寻源项目管理：项目头、需求关联、提交与取消」+ 右上两按钮「+ 新建项目」「刷新」（均为描边次级样式，刷新带图标）；面包屑「战略寻源>寻源项目」；筛选两行：项目编号[input ph=项目编号]、项目名称[input ph=项目名称]、项目状态[select ph=全部；选项 草稿/审批中/已发布/报价中/已截止/评审中/已定标/已关闭/已取消]；第二行 寻源方式[select ph=全部；选项 公开询价/定向询价/竞争性谈判/竞价采购/招标采购/单一来源] + 「查询」「重置」；表格 **13 列**：项目编号、项目名称、寻源方式、负责人、项目状态、审批状态、报价截止、盲评、密封、提交时间、创建人、创建时间、操作；**1440 截图仅见前 5 列 + 固定操作列，审批状态/报价截止/盲评/密封/提交时间/创建人/创建时间 7 列不可见**；首屏 10 行（共 40 条 4 页）；寻源方式列**混排**：部分行显示 Tag「公开询价」（蓝），部分行显示纯文本代码（如 `RFQ`）；项目状态 Tag：已取消（红描边）/ 评审中（蓝描边）；负责人截图中显示账号名（不抄录）；行内「详情」「执行」单行；分页「共 40 条 10条/页 1 2 3 4 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「项目详情」 | 右侧抽屉（约 740px），标题「项目详情」+ 关闭 X，**无底部按钮**；4 个区块：**项目字段 13 项**（两列）：项目编号、项目名称、寻源方式（Tag）、项目状态（Tag）、负责人、基准币种、计划开始、报价截止、预算金额、创建时间、盲评（否）、默认密封（否）、项目说明（整行）；**审批信息** 6 项：审批状态（Tag 未提交）、当前节点、审批人、审批时间、提交时间、审批意见；**数量汇总（服务端口径）**：4 个指标格 有效分配 / 已定标 / 已释放 / 有效关联行（数值）；**需求关联** 表 8 列：需求单号、行号、PR需求数量、本项目分配、标的合计、拆分状态（Tag 已平衡）、已定标、全局可分配余量（740px 内仅见前 6 列，已定标/全局可分配余量 被裁切；行首有展开箭头 `>`）（`detail-sourcing-project.txt`；`VERIFIED` 结构） |
| 新建项目弹窗（仅打开/取消） | 标题「新建项目」，约 880px：12 字段：`*项目名称`[input ph=请输入项目名称，计数 0/200]、`*寻源方式`[select ph=请选择寻源方式]、`*项目负责人`[select ph=请选择负责人]、基准币种[input，默认 CNY]、采购组织[select ph=请选择采购组织]、需求工厂[select ph=请选择工厂]、采购组[select ph=请选择采购组]、采购品类[select ph=请选择采购品类]、计划开始[date]、报价截止[date]、预算金额[input ph=不小于 0，最多两位小数]、项目说明[textarea 0/1000]；**需求关联** 区（右上「+ 选择需求」按钮；说明「创建成功后，系统会为每条需求自动生成 1 条初始标的（数量 = 本次分配数量）；保存后可在编辑页继续拆分标的。」；表 **8 列**：需求单号、行号、物料、规格、需求数量、可分配余量、本次分配、操作；空态「尚未关联需求（可创建纯项目头）」；截图 880px 下「操作」列被裁切）；底部「取消」「创建」（`add-sourcing-project.txt`；`VERIFIED` 结构/默认值/文案；创建/选择需求交互 `UNVERIFIED`） |
| 证据差异与限制 | 寻源方式列数据混排（Tag 与纯代码文本并存）——真实数据形态，新 UI 统一按选项 Tag 渲染（数据态 UNVERIFIED）；负责人截图为账号名 → DEMO 中性姓名；计划开始/报价截止先后与「预算金额不小于 0，最多两位小数」为 placeholder 所述规则（`VERIFIED` 文本），真实校验/精度规则未采集（DEMO 候选）；「本次分配」可编辑范围/是否必填、选择需求弹窗候选列表与字段、创建后自动生成初始标的的规则（说明文案）均未采集；执行跳转目标（寻源执行页）行为未采集；刷新行为未采集；`raw` filters 末项 `"[]"` 为残留（按 4 个有效筛选）；查询/分页/新建提交/详情滚动、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 战略寻源 > 寻源项目；`/sourcing/project`；`src:project:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 + 两按钮 | H1「寻源项目」+ 副标题 + 右上「+ 新建项目」「刷新」；面包屑「战略寻源>寻源项目」 | 页面加载 | `sourcing-project.png` | `VERIFIED` |
| `F-03` | 筛选：项目编号 / 项目名称 | 两个文本输入（ph=项目编号 / 项目名称） | 筛选卡 | `sourcing-project-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：项目状态 | 下拉 ph=全部；选项 草稿/审批中/已发布/报价中/已截止/评审中/已定标/已关闭/已取消（9 项） | 筛选卡 | `opts-sourcing-project.txt` | `VERIFIED` 选项 |
| `F-05` | 筛选：寻源方式 | 下拉 ph=全部；选项 公开询价/定向询价/竞争性谈判/竞价采购/招标采购/单一来源（6 项） | 筛选卡 | `opts-sourcing-project.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「查询」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新建项目入口 + 弹窗 | 「+ 新建项目」；弹窗 12 字段（3 必填：项目名称/寻源方式/项目负责人；基准币种默认 CNY；计数 0/200、0/1000）+ 需求关联子表 + 选择需求 + 取消/创建；仅打开/取消 | 页头 | `add-sourcing-project.png`；§3 | `VERIFIED` 结构 / 创建 `UNVERIFIED` |
| `F-08` | 可分配需求子表 | 8 列：需求单号/行号/物料/规格/需求数量/可分配余量/本次分配/操作；「+ 选择需求」；空态「尚未关联需求（可创建纯项目头）」；说明「创建成功后，系统会为每条需求自动生成 1 条初始标的（数量 = 本次分配数量）；保存后可在编辑页继续拆分标的。」 | 弹窗内 | `add-sourcing-project.png`；`add-sourcing-project.txt` | 结构/文案 `VERIFIED` / 选择与编辑交互 `UNVERIFIED` |
| `F-09` | 表格列 | 13 列：项目编号、项目名称、寻源方式、负责人、项目状态、审批状态、报价截止、盲评、密封、提交时间、创建人、创建时间、操作 | 主内容区 | `sourcing-project-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-10` | 寻源方式 / 项目状态 / 审批状态标签 | 寻源方式（6 项；截图见 Tag 公开询价 与纯文本代码混排）、项目状态（9 项；已取消红/评审中蓝）、审批状态（5 项） | 表格列 | 截图；§3c 选项 | 词表 `VERIFIED` / 数据态配色部分 `UNVERIFIED` |
| `F-11` | 盲评 / 密封 / 时间列 | 盲评、密封（截图 盲评 否；默认密封 否）；报价截止、提交时间、创建时间 | 表格列 | 清单；详情 raw | 列 `VERIFIED` / 数据态格式 `UNVERIFIED` |
| `F-12` | 详情入口 + Drawer | 行内「详情」→ Drawer「项目详情」：项目字段 13 + 审批信息 6 + 数量汇总（服务端口径）4 指标 + 需求关联表 8 列，无按钮 | 操作列 | `detail-sourcing-project.png`；§2 | `VERIFIED` 结构 |
| `F-13` | 行内执行 | 行内「执行」（未点击；进入寻源执行页面的真实跳转/行为未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-14` | 刷新按钮 | 页头右上「刷新」（行为未采集） | 页头 | 截图 | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-15` | 分页 | 共 40 条、10条/页（下拉）、4 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-16` | 权限/可见性 | `src:project:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-18` | 全局 Shell | 顶部多页签「寻源项目」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 13 列表格在 1440 下仅见前 5 列 + 固定操作列，**审批状态/报价截止/盲评/密封/提交时间/创建人/创建时间 7 列不可见**且无可见横向滚动提示；审批状态/盲评/密封/截止等关键信息默认不可见 | 高 | 截图（可见列 vs DOM 13 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 13 列全部可达，390 下仅容器滚动 |
| `UX-02` | 详情 Drawer 子表 | 740px Drawer 内「需求关联」8 列表仅见前 6 列，**已定标/全局可分配余量 2 列被裁切**且无清晰滚动提示；数量汇总 4 指标与需求关联表之间无说明（「服务端口径」为弱化小标题） | 中 | `detail-sourcing-project.png` | Drawer 宽 760px；需求关联表在 Drawer 内 `.table-scroll` 横向滚动（tabindex=0 + 阴影提示）保证 8 列可达；数量汇总用 4 格指标卡（label+数值）并保留标题「数量汇总（服务端口径）」原文 |
| `UX-03` | 寻源方式列展示不一致 | 截图中寻源方式列部分行为 Tag（公开询价），部分行为纯文本代码（RFQ）——同类字段混排，视觉与语义不一致（数据值形态问题） | 中 | 截图 | 新 UI 统一以「寻源方式 6 项选项文本」渲染为分类 Tag（公开询价 info / 定向询价 info / 竞争性谈判 warning / 竞价采购 warning / 招标采购 info / 单一来源 neutral；候选配色），不显示原始代码；DEMO 全用选项文本 |
| `UX-04` | 状态色多组 | 项目状态 9 态 + 审批状态 5 态 + 寻源方式 6 类同时出现在 13 列中，状态词多、颜色语义多（已取消红/评审中蓝/公开询价蓝）；仅见部分配色 | 中 | 截图；§3c | 项目状态 Tag（D-10：草稿 neutral / 审批中 info / 已发布 info / 报价中 info / 已截止 neutral / 评审中 info / 已定标 success / 已关闭 neutral / 已取消 danger）；审批状态（未提交 neutral / 审批中 info / 已通过 success / 已驳回 danger / 已撤回 neutral）；寻源方式（分类 Tag）；盲评/密封（是 `.tag-info` / 否 `.tag-neutral`）；文字+圆点+颜色 |
| `UX-05` | 新建项目弹窗 | 880px 弹窗含 12 字段 + 8 列子表；子表空态「尚未关联需求（可创建纯项目头）」与长说明文案混排；「+ 选择需求」真实弹窗未采集；预算金额/日期校验仅 placeholder 提示，无错误摘要证据；截图「操作」列被裁切 | 中 | `add-sourcing-project.png`；`add-sourcing-project.txt` | 宽 Modal 880px + 2 组（项目信息 / 需求关联）+ 8 列子表在容器内横向滚动保证「操作（移除）」可达；说明文案与空态原文保留；「+ 选择需求」→ 只读提示 Modal（说明未采集 + DEMO-ONLY「添加示例需求行（DEMO）」本地演示按钮）；预算金额 ≥0/两位小数、计划开始 ≤ 报价截止为本地 DEMO 校验（规则来自 placeholder，标 UNVERIFIED）；错误摘要 + 首错聚焦 |
| `UX-06` | 页头双按钮/空态/状态 | 页头「+ 新建项目」「刷新」均为描边次级样式，新建入口不够突出；未观察 Loading/No-result/Error | 低 | 截图；§7 | 保留两按钮文本/图标与右侧位置；「+ 新建项目」为创建入口（可用 primary 描边强调，待确认），「刷新」次级；复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–5A 已规划的块/指标/可编辑子表/空态/只读提示等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="sourcing-project" id="view-sourcing-project" data-page-key="sourcing-project" data-demo-view="true" hidden>`；面包屑「战略寻源 / 寻源项目」；`data-perm="src:project:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `SOURCING · PROJECTS`、H1「寻源项目」、说明「战略寻源项目管理：项目头、需求关联、提交与取消（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧**两按钮**：`+ 新建项目`（`data-r5a-action="open-create"`，创建入口，带 + 图标；可用 `.btn-primary` 强调，原截图为描边次级——待确认）与 `刷新`（`data-r5a-action="refresh-sourcing"`，刷新图标 `aria-hidden` + 文案，`.btn-secondary`）。
- 顺序：筛选卡（4 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「执行」→ 只读提示（不跳转）。**无更多、无编辑、无删除。**
### 9.4.2 筛选与表格（13 列宽表）
- 筛选 4 字段（顺序对齐截图）：`[name="projectNo"]` input（ph=项目编号）、`[name="projectName"]` input（ph=项目名称）、`[name="projectStatus"]` select（全部 + 9 项原样：草稿/审批中/已发布/报价中/已截止/评审中/已定标/已关闭/已取消）、`[name="sourcingMode"]` select（全部 + 6 项原样：公开询价/定向询价/竞争性谈判/竞价采购/招标采购/单一来源）；查询/重置回第 1 页；Enter 提交。
- 13 列全保留、顺序不变：项目编号（等宽 mono 主文本，如 `DEMO_SP_0001`）、项目名称（弹性截断 + `title`）、寻源方式（分类 Tag，统一选项文本：公开询价 `.tag-info` / 定向询价 `.tag-info` / 竞争性谈判 `.tag-warning` / 竞价采购 `.tag-warning` / 招标采购 `.tag-info` / 单一来源 `.tag-neutral`）、负责人（文本，如 示例负责人 A）、项目状态（Tag：草稿 neutral / 审批中 info / 已发布 info / 报价中 info / 已截止 neutral / 评审中 info（观察蓝）/ 已定标 success / 已关闭 neutral / 已取消 danger（观察红））、审批状态（未提交 neutral / 审批中 info / 已通过 success / 已驳回 danger / 已撤回 neutral）、报价截止（等宽，空 `-`）、盲评（Tag：否 `.tag-neutral` / 是 `.tag-info`）、密封（Tag：否 `.tag-neutral` / 是 `.tag-info`）、提交时间（等宽，空 `-`）、创建人、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选：`详情` `.link-btn` / `执行` `.link-btn` info 蓝，单行）。
- 行操作：`详情`（`detail` → Drawer）、`执行`（`execute` → `#sourcing-exec-note-modal`：标题「进入寻源执行（未采集）」，正文「原页面「执行」为进入寻源执行页面/流程的入口；真实跳转目标、页面与行为未采集（UNVERIFIED）。本原型仅保留入口演示，不跳转、不离开当前页面。」按钮「知道了」，焦点返回）；无更多/编辑/删除。
- DEMO：12 条中性记录（`DEMO_SP_0001…12`、`示例寻源项目 01…12`、寻源方式覆盖 6 项、`示例负责人 A/B`、项目状态 草稿×1/审批中×1/已发布×1/报价中×1/已截止×1/评审中×2/已定标×1/已关闭×1/已取消×2、审批状态 未提交×2/审批中×2/已通过×5/已驳回×1/已撤回×2、报价截止 `2027-01-15` 或 `-`、盲评 否×10/是×2、密封 否×9/是×3、提交时间示例或 `-`、创建人「示例创建人」、创建时间示例；2 页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（宽 Drawer 760px，4 区块）
- `#sourcing-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="sourcing-drawer-title"][hidden]`，右侧滑出，宽 `min(760px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`；标题「项目详情」+ 关闭 X；**仅 X + Esc/遮罩关闭，无底部按钮/无编辑控件**。
- **区块 1 · 项目字段（13 项，2 列）**：项目编号（等宽）、项目名称、寻源方式（Tag）、项目状态（Tag）、负责人、基准币种、计划开始、报价截止、预算金额（等宽右对齐）、创建时间、盲评（Tag）、默认密封（Tag）、项目说明（整行）；空值 `-`。
- **区块 2 · 审批信息（6 项，2 列）**：审批状态（Tag）、当前节点、审批人、审批时间、提交时间、审批意见（整行）；空值 `-`。
- **区块 3 · 数量汇总（服务端口径）**：4 格指标 `[data-r5a-metrics="sourcingSummary"]`：有效分配 / 已定标 / 已释放 / 有效关联行（label muted + 等宽数值，大号数字；DEMO 中性示例值如 100/40/0/2）；标题保留原文括注「服务端口径」。
- **区块 4 · 需求关联（8 列表格，容器内横向滚动）**：需求单号（mono，可带展开箭头占位 `aria-hidden`）、行号、PR需求数量（右对齐）、本项目分配（右对齐）、标的合计（右对齐）、拆分状态（Tag：已平衡 success / 其他词未采集 → DEMO 仅用 已平衡）、已定标（右对齐）、全局可分配余量（右对齐）；DEMO 1–2 行；无行时「暂无数据」。
### 9.4.4 新建项目（宽 Modal 880px，12 字段 + 可分配需求 8 列子表）与刷新
- `#sourcing-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="sourcing-modal-title"][hidden]`，宽 `min(880px,100%)`（D-16 含 1 内嵌表；8 列子表在容器内横向滚动兜底），2 列（窄屏 1 列），body 内滚动；表单 `#sourcing-form[data-r5a-form="sourcing-project"]`，2 组：**项目信息**：`*项目名称`（input，ph=请输入项目名称，maxlength=200，`0 / 200` 计数）、`*寻源方式`（select，ph=请选择寻源方式；6 项原样）、`*项目负责人`（select，ph=请选择负责人；DEMO 示例负责人 A/B/C，真实用户列表未采集 `UNVERIFIED`）、基准币种（input，默认 `CNY`）、采购组织（select，ph=请选择采购组织；DEMO 示例组织 A/B）、需求工厂（select，ph=请选择工厂；DEMO 示例工厂 A/B）、采购组（select，ph=请选择采购组；DEMO 示例采购组 A/B）、采购品类（select，ph=请选择采购品类；8 项原样）、计划开始（type=date）、报价截止（type=date）、预算金额（input，ph=不小于 0，最多两位小数；帮助「金额规则来自界面提示（VERIFIED 文本）；本地仅作 DEMO 示例校验，真实规则 UNVERIFIED。」）、项目说明（textarea 整行，maxlength=1000，`0 / 1000` 计数）；**需求关联**（整行）：区头 `h4`「需求关联」+ 右按钮「+ 选择需求」（`data-r5a-action="pick-demand"`：打开只读提示 `#sourcing-pick-note-modal`——说明「选择需求弹窗/候选列表未采集（UNVERIFIED）」，并提供 DEMO-ONLY 操作「添加示例需求行（DEMO）」→ 本地追加一条示例行并关闭，焦点返回）；说明原文「创建成功后，系统会为每条需求自动生成 1 条初始标的（数量 = 本次分配数量）；保存后可在编辑页继续拆分标的。」；可编辑子表 `field.type:'lineItems'` **8 列**：需求单号（只读 mono）、行号（只读）、物料（只读）、规格（只读）、需求数量（只读右对齐）、可分配余量（只读右对齐）、**本次分配**（number，min=0，max=可分配余量，step=1，默认 0；DEMO 候选校验：不得大于可分配余量，标 UNVERIFIED）、操作（行内「移除」`.link-btn--danger`，`aria-label="移除第 N 行"`）；空态原文「尚未关联需求（可创建纯项目头）」；子表外层 `.table-scroll` 横向滚动（8 列全可达）。
- 校验与提交：3 项必填（项目名称/寻源方式/项目负责人）；**本地 DEMO 校验**：预算金额 ≥0 且最多 2 位小数（规则来自 placeholder 原文）；计划开始 ≤ 报价截止（日期先后为 DEMO 候选，标 `UNVERIFIED`）；本次分配 0 ≤ x ≤ 可分配余量；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 创建（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不创建项目」。
- **刷新**：`[data-r5a-action="refresh-sourcing"]` → 仅本地 DEMO 重载（清空筛选、回到第 1 页、重新渲染初始 DEMO 行 + Toast「示例反馈：已重新载入本地 DEMO 数据（不请求真实接口）」）；不请求、不改初始数据。
### 9.4.5 数据 Schema 与共享引擎扩展（供 Prototyper）
```js
// prototype/data/r5-batch5/sourcing-project-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5_DEMO['sourcing-project']）
window.SRM_R5_BATCH5_DEMO = window.SRM_R5_BATCH5_DEMO || {};
window.SRM_R5_BATCH5_DEMO['sourcing-project'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { projectStatus: [ /* 9 项原样 */ ], sourcingMode: [ /* 6 项原样 */ ] },
  rows: [ { id: 1, projectNo: 'DEMO_SP_0001', projectName: '示例寻源项目 01', sourcingMode: 'open', sourcingModeLabel: '公开询价', owner: '示例负责人 A', projectStatus: 'review', projectStatusLabel: '评审中', approvalStatus: 'submitted', approvalStatusLabel: '审批中', quoteDeadline: '2027-01-15', blind: '0', blindLabel: '否', sealed: '0', sealedLabel: '否', submitTime: '2026-12-20 10:00:00（示例）', creator: '示例创建人', createdAt: '2026-12-19 09:00:00（示例）', baseCurrency: 'CNY', planStart: '2026-12-25', budgetAmount: '500,000.00', description: '示例项目说明（DEMO）', approvalInfo: { /* 6 项 */ }, summary: { validAlloc: 100, awarded: 40, released: 0, validLines: 2 }, demands: [ { reqNo: 'DEMO_PR_0001', lineNo: 1, material: '示例物料 01', spec: '规格示例 A', prQty: 100, alloc: 60, lotTotal: 60, splitStatusLabel: '已平衡', awarded: 40, globalRemain: 40 } ], demo: true } /* …12 条 */ ],
  form: { modes: [ /* 6 项 */ ], owners: [ /* 示例负责人 A/B/C */ ], orgs: [ /* 示例组织 A/B */ ], factories: [ /* 示例工厂 A/B */ ], groups: [ /* 示例采购组 A/B */ ], categories: [ /* 8 项原样 */ ], sampleDemand: { reqNo: 'DEMO_PR_0001', lineNo: 1, material: '示例物料 01', spec: '规格示例 A', prQty: 100, available: 100 } },
  detail: { kind: 'drawer', drawerId: 'sourcing-drawer', title: '项目详情', width: 760, blocks: [ { kind: 'fields', fields: [ /* 13 项 */ ] }, { kind: 'fields', title: '审批信息', fields: [ /* 6 项 */ ] }, { kind: 'metrics', title: '数量汇总（服务端口径）', items: [ /* 4 指标 */ ] }, { kind: 'table', title: '需求关联', columns: [ /* 8 列 */ ], rowsKey: 'demands', emptyText: '暂无数据' } ] },
  moreMenu: null
});
```
- **最小引擎扩展**（P0→P2；与 Batch 4A/4B/5A 合并）：`E1` `getData` 支持 `storeKey:'r5-batch5'`。`E2`（P0）**页头多动作** `headerActions:[{key:'open-create', label:'新建项目', icon:'i-plus', tone:'primary'?},{key:'refresh-sourcing', label:'刷新', icon:'i-refresh', action:'demo-reload'}]`（复用 `pool` 的 `headerActions`，支持 `open-create` 与 `demo-reload`）。`E3`（P0）**详情 blocks 扩展**：`kind:'fields'` 可带 `title`（区块小标题，如「审批信息」）；新增 **`kind:'metrics'`** `{title, items:[{key,label}]}` → 4 格指标卡 `[data-r5a-metrics]`（label muted + 等宽数值，`aria-label`）；`kind:'table'` 支持 `innerScroll`（需求关联 8 列容器滚动）。`E4`（P0）**可编辑明细子表 `field.type:'lineItems'`（只读行 + 可编辑数量版）**：`{name:'demands', columns:[需求单号/行号/物料/规格/需求数量/可分配余量 readonly/本次分配 number(maxKey:'available')/操作 remove], pickAction:{label:'+ 选择需求', action:'pick-demand', note:'pick'}, emptyText:'尚未关联需求（可创建纯项目头）', help:'创建成功后，系统会为每条需求自动生成 1 条初始标的（数量 = 本次分配数量）；保存后可在编辑页继续拆分标的。', minRows:0, maxRows:10}`（与 5A `procurement-req/po` 共用可编辑表内核；`pick-demand` note 弹窗含 DEMO-ONLY 追加示例行按钮）。`E5`（P1）`create.customValidate`（预算金额 ≥0/两位小数；计划开始 ≤ 报价截止；本次分配 ≤ 可分配余量；均为 DEMO 候选标 UNVERIFIED）+ `create.groups`（Modal 880）。`E6`（P1）**行内 `execute` 只读提示**（`config.notes.execute` 通用 `openNote`；不跳转）。`E7`（P1）`tagMaps` 多组（`modeMap`、`statusMap`、`approvalMap`、`yesNoMap`）；13 列 `tableMinWidth` ~1600 + sticky 操作列。
- **本页 hooks**：根 `[data-r5a-page="sourcing-project"]`；筛选 `form[data-r5a-filter="sourcing-project"]`（`name="projectNo"|"projectName"|"projectStatus"|"sourcingMode"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="sourcing-project"]`/`[data-r5a-tbody="sourcing-project"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="sourcing-project"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；页头 `[data-r5a-action="open-create"]`、`[data-r5a-action="refresh-sourcing"]`；行操作 `[data-r5a-row-action="detail"|"execute"][data-row-id]`；详情 `#sourcing-drawer[data-r5a-drawer="sourcing-project"]`（块 `[data-r5a-detail-block="fields|metrics|table"]`、指标 `[data-r5a-metrics="sourcingSummary"]`）；新建 `[data-r5a-action="open-create"]` → `#sourcing-modal`/`#sourcing-form`（字段 `#sourcing-f-projectName|mode|owner|baseCurrency|org|factory|group|category|planStart|quoteDeadline|budgetAmount|description`；子表 `[data-r5a-line-items="demands"]`、`[data-r5a-line-add="pick-demand"]`、`[data-r5a-line-remove]`、行 `[data-r5a-line-row]`）；提示 `#sourcing-exec-note-modal`、`#sourcing-pick-note-modal`；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；无 more。配置：`pageKey:'sourcing-project', prefix:'sourcing', storeKey:'r5-batch5', breadcrumb:['战略寻源','寻源项目'], perm:'src:project:list', filter, columns[13], tagMaps:{modeMap, statusMap, approvalMap, yesNoMap}, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail',{key:'execute',label:'执行',tone:'info'}], moreMenu:null, create:{modalId:'sourcing-modal', width:880, fields[12], lineItems:true}, headerActions:[{key:'open-create', label:'新建项目', icon:'i-plus'}, {key:'refresh-sourcing', label:'刷新', icon:'i-refresh'}], detail:{drawerId:'sourcing-drawer', width:760, blocks[4]}, noteDialogs:['execute','pick'], demoDataKey:'sourcing-project'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 13 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1600）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、详情 Drawer 全宽（需求关联表容器滚动、指标 2×2 网格）、新建弹窗全宽（子表容器滚动、字段单列）、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+圆点+颜色、指标区 `role="list"`/`role="listitem"`（label+数值）、子表 `table` 语义 + 本次分配输入 `aria-label` + 移除按钮 `aria-label`、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「结构/字段已采集（VERIFIED 文本）；数据态部分来自截图观察；校验/创建/执行/刷新/跳转未验证（UNVERIFIED）」+ 页脚注说明寻源方式统一按选项文本 Tag 渲染、盲评/密封/状态配色为候选；项目编号/名称/负责人/需求单号全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：执行跳转目标/页面与行为；刷新行为；选择需求弹窗/候选列表/字段与「本次分配」可编辑范围/是否必填；创建后自动生成初始标的规则；预算金额规则实现、计划开始/报价截止先后校验；寻源方式/项目状态/审批状态/盲评/密封配色（部分观察）；数据态字段格式（报价截止/预算金额/提交时间）；查询/分页/新建提交交互；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：详情 Drawer 760px + 4 区块（含 metrics 指标块）；新建项目 Modal 880px + 8 列子表容器滚动 + 「+ 选择需求」只读提示 + DEMO 追加示例行；「+ 新建项目」按钮是否用 primary 强调；执行只读提示不跳转；刷新本地重载；13 列 sticky 操作列 + 容器滚动；寻源方式统一 Tag。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 战略寻源 > 寻源项目；`/sourcing/project`；`src:project:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-sourcing-project`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「寻源项目」+ 副标题 + 「+ 新建项目」「刷新」；面包屑 | 页头/标题/页头按钮 | `.page-head` H1 + 说明 + `headerActions`（新建项目 / 刷新）+ DEMO 徽标；面包屑「战略寻源 / 寻源项目」 | 视图切换同步；新建项目打开 `#sourcing-modal`；刷新本地重载 | 保留页头结构/两按钮文本与位置；新建入口可强调（UX-06） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：项目编号 / 项目名称 input | 文本筛选 | `input[name="projectNo"]`、`input[name="projectName"]` | 本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：项目状态(9)/寻源方式(6) | 枚举筛选 | `select[name="projectStatus"]`、`select[name="sourcingMode"]`（全部 + 原样选项） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 「查询」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 保留（原页本就「查询」） | 覆盖 | `VERIFIED` |
| `F-06` | 「+ 新建项目」→ 新建项目弹窗 12 字段 | 新建寻源项目 | `#sourcing-modal`（880px，2 组 12 字段）；字段/必填/默认/计数一一对应 | 3 必填 + DEMO 校验（预算/日期）+ 错误摘要；创建仅示例 Toast | 保留字段/必填/控件/默认/计数；宽 Modal + 分组（UX-05） | 覆盖 12/12 字段 | `VERIFIED` 结构 / 创建 `UNVERIFIED` |
| `F-07` | 可分配需求子表 8 列 +「+ 选择需求」+ 空态/说明 | 需求关联 | `type:'lineItems'` 8 列（只读 6 列 + 本次分配 number + 移除）；「+ 选择需求」只读提示（DEMO 追加示例行）；空态/说明原文 | 添加/移除行；本次分配 ≤ 可分配余量（DEMO 候选） | 保留 8 列/按钮/文案；子表容器滚动保证可达 | 覆盖 8/8 列 | 结构/文案 `VERIFIED` / 交互 `UNVERIFIED` |
| `F-08` | 表格 13 列 | 列表展示 | `.data-table[data-r5a-table="sourcing-project"]` 13 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；13 列可达 | 保留列/顺序；修复 7 列不可见（UX-01） | 覆盖 13/13 | `VERIFIED` 列清单 |
| `F-09` | 寻源方式（Tag/代码混排）、项目状态 9 态、审批状态 5 态 | 类型/状态展示 | 寻源方式分类 Tag（统一选项文本）；项目状态/审批状态 D-10 Tag；盲评/密封 是·否 Tag | 按 DEMO 渲染；文字+圆点+颜色 | 统一混排为 Tag（UX-03）；保留词表；配色候选 | 覆盖 | 词表 `VERIFIED` / 数据态部分 `UNVERIFIED` |
| `F-10` | 盲评/密封/时间列 | 属性展示 | 盲评 Tag / 密封 Tag；报价截止/提交时间/创建时间 等宽（空 `-`） | 按 DEMO 渲染 | 保留列 | 覆盖 | 列 `VERIFIED` / 格式 `UNVERIFIED` |
| `F-11` | 行内「详情」→ Drawer「项目详情」4 区块 | 只读详情 | `#sourcing-drawer`（760px：fields 13 + fields 审批信息 6 + metrics 数量汇总 4 + table 需求关联 8 列，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭返回焦点；子表容器滚动 | 保留 4 区块/字段/列/原文；补齐指标块与滚动（UX-02） | 覆盖 13 字段 + 6 + 4 指标 + 8 列 | `VERIFIED` 结构 |
| `F-12` | 行内「执行」 | 进入寻源执行（未采集） | `[data-r5a-row-action="execute"]` → `#sourcing-exec-note-modal` 只读提示 | 仅提示未采集，**不跳转/不离开页面** | 保留入口 + 安全占位 | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-13` | 「刷新」按钮 | 刷新列表（未采集） | `[data-r5a-action="refresh-sourcing"]` → 本地重载 + Toast | 不请求、不改初始数据 | 保留入口 + 安全占位 | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-14` | 分页（共 40 条/10条/页/4 页/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉与前往页 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `src:project:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-17` | 顶部多页签「寻源项目」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-project-1440x1000.png` | `#view-sourcing-project` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch5/sourcing-project-390x844.png` | `#view-sourcing-project` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 详情 Drawer（4 区块：项目字段/审批信息/数量汇总/需求关联） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-project-detail-1440x1000.png` | `#view-sourcing-project` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新建项目 Modal（880px，12 字段 + 8 列需求关联） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-project-new-project-1440x1000.png` | `#view-sourcing-project` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · + 选择需求只读提示（含 DEMO 添加示例行） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-project-pick-note-1440x1000.png` | `#view-sourcing-project` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5A 五页验收 **357/357 PASS**（每视口 119 项：1440×1000 / 1024×900 / 390×844；其中 procurement-req 31、procurement-pool 22、procurement-po 23、sourcing-project 22、sourcing-org 21）；同轮回归 **210/210 PASS**（每视口 70 项：Batch 4B 5 页 + Batch 4A 5 页 + Batch 3 7 页 + Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + 剩余真实占位（sourcing-method））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选（含日期范围/禁用项）/列可达/行操作/明细子表/详情或 Tab/校验/确认/刷新/错误态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 页头双动作「+ 新建项目」「刷新」（headerActions：open-create + demo-reload）；4 字段筛选（项目编号/名称/项目状态 9/寻源方式 6 原样）；**13 列全可达**（容器滚动 + sticky 操作列；寻源方式统一 6 选项文本 Tag；盲评/密封 是·否 Tag；项目/审批状态下拉 9/6）；12 条 DEMO 10/页 2 页；行内 详情/执行（执行 → `#sourcing-exec-note-modal`「进入寻源执行（未采集）」只读提示，不跳转）；**详情 Drawer 760px 4 区块**：项目字段 13 + 审批信息 6（带子标题）+ **数量汇总（服务端口径）4 指标卡**（有效分配/已定标/已释放/有效关联行，role=list）+ 需求关联 8 列（容器滚动、2 行、拆分状态 Tag 已平衡）；**新建项目 Modal 880px**：12 字段（*项目名称 0/200、*寻源方式、*项目负责人、基准币种 CNY、采购组织/需求工厂/采购组/采购品类、计划开始/报价截止 date、预算金额、项目说明 0/1000）+ **8 列需求关联 lineItems**（只读 6 列 + 本次分配 number max=可分配余量 + 移除；空态「尚未关联需求（可创建纯项目头）」+ 原说明文案；「+ 选择需求」→ `#sourcing-pick-note-modal` 只读提示 + DEMO-ONLY「添加示例需求行（DEMO）」本地追加行）；本地 DEMO 校验：预算 -5 报「不小于 0，最多两位小数」、计划开始晚于报价截止报「不得早于」、本次分配 150>100 报「不得大于 可分配余量」并聚焦；有效提交仅关闭 + Toast；刷新清筛选/回页 1/重载 + Toast。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：13 列全可达、寻源方式统一 Tag、详情 4 区块与 4 指标、8 列子表选择需求只读提示 + DEMO 追加、预算/日期/分配上限校验、执行不跳转、刷新本地重载 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「寻源项目」/副标题/「+ 新建项目」「刷新」/`data-perm="src:project:list"`/`.page-head`；4 字段筛选（项目编号/名称/状态 9/寻源方式 6 原样）+ 查询/重置；13 列全部可达（容器滚动 + sticky 操作列；寻源方式统一 Tag、盲评/密封 Tag）；12 条 DEMO 10/页 2 页；行内详情/执行（执行仅只读提示，不跳转）；详情 760px 4 区块：项目字段 13 + 审批信息 6 + 数量汇总 4 指标 + 需求关联 8 列；新建 880px Modal 12 字段 + 8 列需求子表（空态与说明原文、选择需求只读提示 + DEMO 追加示例行）；预算/日期/本次分配上限校验、错误摘要、首错聚焦；合法提交仅关闭 + Toast，刷新清筛选/回页 1/本地重载 + Toast |
| 操作语义/权限/状态/流程一致性 | `PASS` | 筛选、列、字段、选项与 §9.1–§9.5 一致；`data-perm` 仅元数据、不隐藏入口（D-14）；项目状态 9/寻源方式 6 原样；执行不编造跳转目标；选择需求/预算/日期/分配规则均标 DEMO 或 `UNVERIFIED`；未验证项未冒充真实创建流程 |
| 交互与可访问性 | `PASS` | D-01 查询/重置、分页/No-result；Drawer 4 区块及数量汇总 `role=list`；Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；3 必填与行校验、错误摘要、首错聚焦；只读提示层关闭后焦点回到触发按钮；确认类与消息/用户页隔离；focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；13 列与详情 8 列仅容器滚动，操作列 sticky；880px Modal 在桌面按设定宽度、390 为 366px；760px Drawer 在桌面按设定宽度、390 全宽；内部子表与指标卡不撑破页面；Logo 170×24；本地 97 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5A；页头双动作、数量汇总指标、Tag 与状态样式符合设计；本页 5 张 `r5-batch5/sourcing-project-*.png` 均存在且为 DEMO，26 张批次截图完整；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实项目/需求单号/物料/供应商/人员/金额；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；创建/刷新/执行均不真实写入或跳转 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 111/111 通过（主套件 99 + 专项补充 12，三视口）；Batch 5A 五页独立验收 724/724 通过（浏览器 718 项：1440×1000 240、1024×900 239、390×844 239；静态审计 6/6），0 失败；同轮回归 135/135、确认模态隔离 15/15 通过（含 Batch 4B/4A/3/2A/2B/2.1、消息、design-demo 与剩余真实占位）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 未发现功能、安全、可访问性或响应式缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 4 区块/新建弹窗结构；执行/刷新/创建交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/sourcing-project.js` + `prototype/data/r5-batch5/sourcing-project-demo.js` + 共享 `r5-list-engine.js`（Batch 5A E1–E14 扩展）/ `r5-batch5.css`；自测 357/357 PASS（见 §9.7）；独立 QA 724/724 通过（本页 111/111），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（交互 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；执行跳转、真实刷新/查询/分页/权限、选择需求候选与规则、创建后自动生成标的、预算/日期真实校验与提交结果等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
