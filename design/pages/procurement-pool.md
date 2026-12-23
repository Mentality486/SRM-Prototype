# 页面级交付记录 · `procurement-pool`（采购需求 / 需求分配）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5A（采购需求 + 战略寻源第一批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `procurement-pool` / 需求分配 |
| 所属模块 / 原菜单 | 采购需求 / 采购需求 > 需求分配（MENU_TREE 排序 2） |
| 原路由 / 组件 / 权限标识 | `/procurement/pool` · `procurement/pool/index` · `prc:req:pool`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「采购需求 > 需求分配」→ `data-view="procurement-pool"` / `#view-procurement-pool` / `data-page-key="procurement-pool"`；导航 leaf id `procurement-pool` 的 `data-view-target` 由 `real-placeholder` 映射为 `procurement-pool`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 规则提示条 + 4 字段筛选含日期范围 + **15 列宽表** + `10条/页` 分页）+ **3 Tab 只读详情 Drawer**（基本信息 / 需求明细 / 数量流水，950px）+ 行内 详情/分配/释放（分配、释放为写入动作 → 只读提示安全占位）+ 页头「刷新」（本地 DEMO 重载）；**无新增/无更多** |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统页头/规则提示条/4 字段筛选（需求类型 5 项已采集）/15 列/行内 详情·分配·释放/刷新/3 Tab 详情（Tab 名、字段、列、数量流水空态「暂无数据」）/分页 共 41 条 `VERIFIED`；数据态截图 10 行可见；**分配、释放写入动作、刷新、查询/分页交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 采购需求表·需求分配行、§2 详情「需求详情与数量流水（drawer，3 个 Tab）」、§3c 需求类型选项；`raw/pages/procurement-pool-ex.txt`、`raw/v2/detail-procurement-pool-tabs.txt`、`raw/v2/opts-procurement-pool.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/procurement-pool.png`（列表，10 行；1440 下可见 需求单号/需求标题/行号/物料编码/物料名称/规格 + 固定操作列）、`detail-procurement-pool.png`（3 Tab Drawer，约 950px，截图停在「基本信息」Tab）；截图含真实需求单号/物料，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「需求分配」+ 副标题「已审批通过、仍在等待寻源的需求明细，按可分配余量汇总 ｜ 本页 10 张需求单 / 10 行明细」+ 右上「刷新」按钮（带刷新图标）；面包屑「采购需求>需求分配」；**规则提示条**（信息图标）：「分配把需求余量占用给采购作业；释放按量回退（不得低于已定标量，原因必填）。操作均带客户端令牌，重复提交由后端幂等处理。」；筛选两行：需求单号[input ph=需求单号]、需求标题[input ph=需求标题]、需求类型[select ph=全部；选项 常规/紧急/项目/备件/服务]；第二行 需求日期[日期范围：开始日期 - 结束日期] + 「查询」「重置」；表格 **15 列**：需求单号、需求标题、行号、物料编码、物料名称、规格、单位、需求数量、已分配、已定标、可分配余量、分配状态、定标状态、期望到货、操作；**1440 截图仅见前 6 列 + 固定操作列，单位/需求数量/已分配/已定标/可分配余量/分配状态/定标状态/期望到货 8 列不可见**；首屏 10 行（共 41 条 5 页）；行内「详情」「分配」+ 释放（截图中被操作列右缘截断，清单记录 详情/分配/释放）；分页「共 41 条 10条/页 1 2 3 4 5 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「需求详情与数量流水」（3 Tab，据 raw 原文） | 右侧抽屉（约 950px），标题「需求详情与数量流水」+ 关闭 X，**无底部按钮**；Tab（下划线样式）：基本信息 / 需求明细 / 数量流水。**基本信息** 12 字段（两列）：需求单号、需求标题、需求类型（Tag 常规）、需求部门、申请人、需求日期、审批状态（Tag 已通过）、业务状态（Tag 待寻源）、当前节点、提交时间、审批意见、需求说明。**需求明细** 8 列：行号、物料编码、物料名称、需求数量、已分配、已定标、可分配余量、分配状态（示例行 行号 1、需求数量 100、已分配 0、已定标 0、可分配余量 100、分配状态 未分配）。**数量流水** 9 列：业务类型、行号、变动前、变动量、变动后、关联单据、操作人、操作时间、说明；空态「暂无数据」（`VERIFIED` 结构/字段/空态） |
| 证据差异与限制 | 行内「释放」按钮在截图中被裁切（清单记录 详情/分配/释放，按清单保留三动作）；**分配、释放的弹窗/字段/校验/结果未采集**（提示条给出规则文案：分配占用需求余量给采购作业；释放按量回退不得低于已定标量、原因必填、客户端令牌幂等——`VERIFIED` 文本）；分配状态/定标状态词表仅观察「未分配」「未定标」（其他词 `UNVERIFIED`，DEMO 仅用已观察词）；数量关系（需求数量 = 已分配 + 已定标 + 可分配余量）仅作 DEMO 展示，不宣称后端规则（`UNVERIFIED`）；刷新按钮行为未采集（本地重载 DEMO 占位）；`raw` filters 末项 `"[]"` 为残留（按 4 个有效筛选含日期范围）；查询/分页/详情滚动、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 采购需求 > 需求分配；`/procurement/pool`；`prc:req:pool` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/副标题/面包屑 | H1「需求分配」+ 副标题（等待寻源明细/本页 N 单 N 行）+ 右上「刷新」按钮；面包屑「采购需求>需求分配」 | 页面加载 | `procurement-pool.png` | `VERIFIED` |
| `F-03` | 规则提示条 | 信息提示：「分配把需求余量占用给采购作业；释放按量回退（不得低于已定标量，原因必填）。操作均带客户端令牌，重复提交由后端幂等处理。」 | 页头下方 | 截图 | `VERIFIED`（文案） |
| `F-04` | 刷新按钮 | 右上「刷新」（带刷新图标；行为未采集） | 页头 | 截图 | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-05` | 筛选：需求单号 / 需求标题 | 两个文本输入（ph=需求单号 / 需求标题） | 筛选卡 | `procurement-pool-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 筛选：需求类型 | 下拉 ph=全部；选项 常规/紧急/项目/备件/服务 | 筛选卡 | `opts-procurement-pool.txt` | `VERIFIED` 选项 |
| `F-07` | 筛选：需求日期 | 日期范围：开始日期 - 结束日期 | 筛选卡 | `procurement-pool-ex.txt`；截图 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-08` | 查询/重置 | 「查询」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-09` | 表格列 | 15 列：需求单号、需求标题、行号、物料编码、物料名称、规格、单位、需求数量、已分配、已定标、可分配余量、分配状态、定标状态、期望到货、操作 | 主内容区 | `procurement-pool-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-10` | 数量列 | 需求数量、已分配、已定标、可分配余量（数值；1440 不可见） | 表格列 | 清单；raw 示例行 | `VERIFIED` 列/示例值；关系规则 `UNVERIFIED` |
| `F-11` | 分配状态 / 定标状态 | 分配状态（示例观察 未分配）、定标状态（示例观察 未定标）；标签 未分配/未定标 | 表格列 | 截图标签；raw 详情 | 已观察词 `VERIFIED` / 其余词 `UNVERIFIED` |
| `F-12` | 详情入口 + 3 Tab Drawer | 行内「详情」→ Drawer「需求详情与数量流水」：Tab 基本信息（12 字段）/ 需求明细（8 列）/ 数量流水（9 列 + 空态「暂无数据」），无按钮 | 操作列 | `detail-procurement-pool.png`；`detail-procurement-pool-tabs.txt`；§2 | `VERIFIED` 结构 |
| `F-13` | 行内分配 | 行内「分配」（未点击；写入动作，弹窗/字段/结果未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 行内释放 | 行内「释放」（截图中被裁切，清单记录存在；未点击；写入动作，弹窗/字段/结果未采集） | 操作列 | `FUNCTION_INVENTORY.md`；截图 | 按钮 `VERIFIED`（清单）/ 流程 `UNVERIFIED` |
| `F-15` | 无新增/无更多 | 清单 allbtns 无新增入口；无「更多」菜单证据 | — | `procurement-pool-ex.txt`；截图 | `VERIFIED`（无新增/无更多；不添加） |
| `F-16` | 分页 | 共 41 条、10条/页（下拉）、5 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-17` | 权限/可见性 | `prc:req:pool`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-18` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-19` | 全局 Shell | 顶部多页签「需求分配」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 15 列表格在 1440 下仅见前 6 列 + 固定操作列，**单位/需求数量/已分配/已定标/可分配余量/分配状态/定标状态/期望到货 8 列不可见**且无可见横向滚动提示；分配/定标/余量等核心数量信息全部不可见 | 高 | `procurement-pool.png`（可见列 vs DOM 15 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 15 列全部可达，390 下仅容器滚动 |
| `UX-02` | 操作列裁切 | 操作列位于右缘，行内「释放」被裁切仅露部分（截图「详情 分配 …」）；写入动作在窄宽下不可达 | 中 | 截图；清单（详情/分配/释放） | 操作列 3 动作紧凑不换行（详情/分配/释放），sticky right + 列宽保证 1440 全显；释放用 danger/warning 语义区分（见 UX-03） |
| `UX-03` | 数量/状态层级 | 15 列中 4 个数量列（需求数量/已分配/已定标/可分配余量）若混排文本难对比；分配状态/定标状态词表仅观察 未分配/未定标，数据态配色未知 | 中 | 清单；raw 详情；截图 | 数量列等宽右对齐、列头清晰；可分配余量列加粗强调（可用量）；分配状态 Tag：未分配 `.tag-info`（观察蓝）/ 已分配 `.tag-success`、定标状态 Tag：未定标 `.tag-neutral` / 已定标 `.tag-success`（未观察词仅作候选 `UNVERIFIED`，DEMO 仅用 未分配/未定标）；文字+圆点+颜色 |
| `UX-04` | 规则提示条 | 分配/释放规则以长段提示文案展示（「不得低于已定标量，原因必填」「客户端令牌幂等」），与操作按钮分离；行内「释放」无原因输入入口证据（弹窗未采集） | 中 | 截图提示条 | 保留提示条原文（`.notice.notice-info` 置于筛选卡上方，`role="note"`）；分配/释放点击 → 只读提示 Modal（含规则原文摘录），不编造弹窗字段/原因输入 |
| `UX-05` | 筛选/页头 | 筛选 4 字段两行（第二行仅日期范围 + 查询/重置）；刷新按钮孤立于页头右上无文案说明 | 低 | 截图 | 响应式筛选网格（1440 单行 4 字段 + 查询/重置 或 2+2 对齐）；页头「刷新」为次级描边按钮（带图标 + 文案），点击本地重载 DEMO 并 Toast |
| `UX-06` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3/4A/4B 已规划或落地的多 Tab/块/空态/只读提示等扩展），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="procurement-pool" id="view-procurement-pool" data-page-key="procurement-pool" data-demo-view="true" hidden>`；面包屑「采购需求 / 需求分配」；`data-perm="prc:req:pool"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `PROCUREMENT · ALLOCATION POOL`、H1「需求分配」、说明「已审批通过、仍在等待寻源的需求明细，按可分配余量汇总（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧**次级按钮「刷新」**（`data-r5a-action="refresh-pool"`，刷新图标 `aria-hidden` + 文案「刷新」）。副标题中「本页 10 张需求单 / 10 行明细」以工具行计数「共 12 条（DEMO）」替代（DEMO 12 行）。
- **规则提示条**（页头下、筛选卡上）：`.notice.notice-info[role="note"]` 原文「分配把需求余量占用给采购作业；释放按量回退（不得低于已定标量，原因必填）。操作均带客户端令牌，重复提交由后端幂等处理。」；**不可关闭**（信息提示，对齐证据）。
- 顺序：规则提示条 → 筛选卡（4 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 3 Tab Drawer；「分配」「释放」→ 只读提示（§9.4.4）。**无新增、无更多、无编辑、无删除。**
### 9.4.2 筛选与表格（15 列宽表）
- 筛选 4 字段（顺序对齐截图）：`[name="reqNo"]` input（需求单号）、`[name="reqTitle"]` input（需求标题）、`[name="reqType"]` select（全部 + 5 项原样）、`[name="reqDate"]` **dateRange**（`[data-r5a-date-from]` 开始日期 + `[data-r5a-date-to]` 结束日期）；查询/重置回第 1 页；Enter 提交。
- 15 列全保留、顺序不变：需求单号（等宽 mono 主文本，如 `DEMO_PR_0001`）、需求标题（弹性截断 + `title`）、行号（数字居中，如 `1`）、物料编码（mono 定宽）、物料名称（弹性截断）、规格（截断）、单位（文本，如 件）、需求数量（等宽右对齐）、已分配（等宽右对齐）、已定标（等宽右对齐）、**可分配余量**（等宽右对齐 + 加粗强调）、分配状态（Tag：未分配 `.tag-info` / 已分配 `.tag-success`（候选））、定标状态（Tag：未定标 `.tag-neutral` / 已定标 `.tag-success`（候选））、期望到货（等宽，空 `-`）、操作（`.is-actions` 右对齐，sticky right 候选：`详情` `.link-btn` / `分配` `.link-btn` info 蓝 / `释放` `.link-btn.link-btn--warning` 或 danger 语义（候选，只读占位），3 动作单行不换行）。
- DEMO：12 条中性记录（`DEMO_PR_0001…12`、`示例需求 01…12`、行号 1，`DEMO_MAT_01…12`、`示例物料 01…12`、`规格示例 A/B`、单位 件、需求数量 100/50/200/80 等、已分配 0、已定标 0、可分配余量 = 需求数量（如 100）、分配状态 未分配、定标状态 未定标、期望到货 `2026-12-25` 或 `-`）；10 条/页 → 2 页（原 41 条 5 页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（3 Tab，宽 Drawer 950px）
- `#pool-drawer.drawer.r5a-drawer--tabs[role="dialog"][aria-modal="true"][aria-labelledby="pool-drawer-title"][hidden]`，右侧滑出，桌面宽 `min(950px,100vw)`（窄屏全宽），body 内滚动；触发 `[data-r5a-row-action="detail"]`；标题「需求详情与数量流水」+ 关闭 X；**仅 X + Esc/遮罩关闭，无底部按钮/无编辑控件**。
- **Tab 导航**（`role="tablist"`，`button[role="tab"][aria-selected][aria-controls]`，←→/Home/End，默认「基本信息」，打开新行重置首 Tab，窄屏横向滚动）：基本信息(`base`) / 需求明细(`lines`) / 数量流水(`flows`)；面板 `role="tabpanel"`。
- **Tab1 基本信息（12 字段，2 列键值，顺序对齐 §2）**：需求单号（等宽）、需求标题、需求类型（Tag）、需求部门、申请人、需求日期、审批状态（Tag）、业务状态（Tag）、当前节点、提交时间、审批意见（整行）、需求说明（整行）；空值 `-`。
- **Tab2 需求明细（8 列表格）**：行号、物料编码（mono）、物料名称、需求数量（右对齐）、已分配（右对齐）、已定标（右对齐）、可分配余量（右对齐加粗）、分配状态（Tag：未分配 info）；DEMO 行同列表（1–2 行）；无行时「暂无数据」。
- **Tab3 数量流水（9 列表格）**：业务类型、行号、变动前、变动量、变动后、关联单据、操作人、操作时间、说明；DEMO 默认空数组 → 空态 **「暂无数据」原文**（如 DEMO 某行提供 1 条中性流水示例：业务类型 `示例业务（DEMO）`、变动前 0、变动量 0、变动后 0、关联单据 `DEMO_BIZ_001`、操作人 `示例操作人`、时间示例、说明「示例流水说明（DEMO）」，仅用于展示 9 列；默认多数行为空以演示空态）。
### 9.4.4 分配 / 释放 / 刷新（安全占位）
- **分配**：`[data-r5a-row-action="alloc"]` → 打开只读提示 Modal `#pool-alloc-note-modal`（`role="dialog"`，标题「分配需求（未采集）」，正文：「真实分配弹窗、分配量上限与提交结果未采集（UNVERIFIED）。原页面规则：分配把需求余量占用给采购作业；操作带客户端令牌，重复提交由后端幂等处理。本原型仅保留入口演示，不执行分配、不改变数量。」；按钮「知道了」，焦点返回触发按钮）；**不改已分配/可分配余量**。
- **释放**：`[data-r5a-row-action="release"]` → 打开只读提示 Modal `#pool-release-note-modal`（标题「释放需求（未采集）」，正文：「真实释放弹窗与原因输入未采集（UNVERIFIED）。原页面规则：释放按量回退（不得低于已定标量，原因必填）；操作带客户端令牌，重复提交由后端幂等处理。本原型仅保留入口演示，不执行释放、不改变数量。」；按钮「知道了」）；**不改数量**。
- **刷新**：页头「刷新」`[data-r5a-action="refresh-pool"]` → 仅本地 DEMO 重载：清空筛选条件、回到第 1 页、重新渲染初始 DEMO 行 + Toast「示例反馈：已重新载入本地 DEMO 数据（不请求真实接口）」；**不发起请求、不改变 DEMO 初始数据**（真实刷新行为 `UNVERIFIED`）。
### 9.4.5 数据 Schema 与共享引擎扩展（供 Prototyper）
```js
// prototype/data/r5-batch5/procurement-pool-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5_DEMO['procurement-pool']）
window.SRM_R5_BATCH5_DEMO = window.SRM_R5_BATCH5_DEMO || {};
window.SRM_R5_BATCH5_DEMO['procurement-pool'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { reqTypes: [ /* 5 项原样 */ ] },
  notice: '分配把需求余量占用给采购作业；释放按量回退（不得低于已定标量，原因必填）。操作均带客户端令牌，重复提交由后端幂等处理。',
  rows: [ { id: 1, reqNo: 'DEMO_PR_0001', reqTitle: '示例需求 01', lineNo: 1, materialCode: 'DEMO_MAT_01', materialName: '示例物料 01', spec: '规格示例 A', unitLabel: '件', reqQty: 100, allocated: 0, awarded: 0, available: 100, allocStatus: 'unallocated', allocStatusLabel: '未分配', awardStatus: 'unawarded', awardStatusLabel: '未定标', expectedDate: '2026-12-25', detail: { /* 基本信息 12 字段 */ lines: [ /* 8 列行 */ ], quantityFlows: [] }, demo: true } /* …12 条 */ ],
  form: {}, detail: { kind: 'drawer', drawerId: 'pool-drawer', title: '需求详情与数量流水', width: 950, tabs: [ { key: 'base', label: '基本信息', blocks: [{ kind: 'fields', fields: [ /* 12 项 */ ] }] }, { key: 'lines', label: '需求明细', blocks: [{ kind: 'table', columns: [ /* 8 列 */ ], rowsKey: 'lines', emptyText: '暂无数据' }] }, { key: 'flows', label: '数量流水', blocks: [{ kind: 'table', columns: [ /* 9 列 */ ], rowsKey: 'quantityFlows', emptyText: '暂无数据' }] } ] },
  moreMenu: null
});
```
- **最小引擎扩展**（P0→P2；与 Batch 4A/4B/5A-req 合并）：`E1` `getData` 支持 `storeKey:'r5-batch5'`（优先 `window.SRM_R5_BATCH5_DEMO`）。`E2`（P0）**日期范围筛选 `type:'daterange'`**（与 `procurement-req` 共用）。`E3`（P0）**3 Tab 详情 Drawer + blocks**（4A E2/E3：`detail.tabs[].blocks`，fields/table + innerScroll；Tab 键盘/aria；空态原文「暂无数据」）。`E4`（P0）**通用只读提示行内动作**：`config.notes[action]` + `rowActions` 对象（`[{key:'detail'},{key:'alloc',label:'分配',tone:'info'},{key:'release',label:'释放',tone:'warning'}]`；`alloc`/`release` 走 `openNote`，不写数据）。`E5`（P0）**页头次级动作** `headerActions:[{key:'refresh-pool', label:'刷新', icon:'i-refresh', action:'demo-reload'}]`：本地重载（清筛选/回页 1/重渲染 + Toast；不请求、不改初始数据）。`E6`（P1）**页头下提示条** `pageNotice:'…'`（`.notice.notice-info[role="note"]` 不可关闭；与 4A `tableNotice` 合并为通用 notice 位置参数）。`E7`（P1）`tagMaps` 多组（`allocMap`、`awardMap`）；列类型 `numEmphasis`（可分配余量加粗右对齐，可用 `num` + class）；15 列 `tableMinWidth` ~1650 + sticky 操作列。`E8`（P2）`columns` 的 `actions` sticky 宽度保证 3 动作（详情/分配/释放）1440 全显。
- **本页 hooks**：根 `[data-r5a-page="procurement-pool"]`；筛选 `form[data-r5a-filter="procurement-pool"]`（`name="reqNo"|"reqTitle"|"reqType"`；日期范围 `[data-r5a-date-from]`/`[data-r5a-date-to]`；`[data-r5a-action="query"|"reset"]`）；刷新 `[data-r5a-action="refresh-pool"]`；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="procurement-pool"]`/`[data-r5a-tbody="procurement-pool"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="procurement-pool"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"alloc"|"release"][data-row-id]`；详情 `#pool-drawer[data-r5a-drawer="procurement-pool"]`（Tab `[data-r5a-tab="base|lines|flows"]`、面板 `[data-r5a-tabpanel]`、块 `[data-r5a-detail-block="fields|table"]`）；提示 `#pool-alloc-note-modal`、`#pool-release-note-modal`；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；**无 create/more/document 节点**。配置：`pageKey:'procurement-pool', prefix:'pool', storeKey:'r5-batch5', breadcrumb:['采购需求','需求分配'], perm:'prc:req:pool', filter, columns[15], tagMaps:{allocMap, awardMap}, pagination:{pageSize:10, pageSizes:[10]}, rowActions:[{key:'detail'},{key:'alloc',label:'分配',tone:'info'},{key:'release',label:'释放',tone:'warning'}], moreMenu:null, create:null, headerActions:[{key:'refresh-pool', label:'刷新', icon:'i-refresh'}], pageNotice:'…', detail:{drawerId:'pool-drawer', width:950, tabs[3]}, noteDialogs:['alloc','release'], demoDataKey:'procurement-pool'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 15 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1650）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列（日期范围两输入）、表格仅 `.table-scroll` 容器横向滚动、3 Tab Drawer 全宽（tablist 横向滚动、表格容器滚动）、提示条与提示 Modal 自适应、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+圆点+颜色、提示条 `role="note"`、Tab `role=tablist/tab/tabpanel` + ←→/Home/End、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 规则提示条保持原文 + 提示 Modal 标注「未采集（UNVERIFIED），仅演示」+ 页脚注说明数量关系与状态词为 DEMO 展示（仅用 未分配/未定标 已观察词）；单号/标题/物料/数量全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：分配、释放的弹窗/字段/校验/原因输入/结果；刷新行为；分配状态/定标状态其他词表与配色；数量关系（需求数量=已分配+已定标+可分配余量）后端规则；查询/日期范围/分页交互；详情 3 Tab 数据完整性；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：分配/释放用只读提示 Modal（含规则原文摘录，不改数量）而非确认弹窗；刷新为本地 DEMO 重载 + Toast；3 Tab Drawer 950px；4 动作中「释放」warning/danger 语义；15 列 sticky 操作列 + 容器滚动；DEMO 12 条（已分配/已定标均为 0、可分配余量=需求数量，仅用 未分配/未定标 词）。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 采购需求 > 需求分配；`/procurement/pool`；`prc:req:pool` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-procurement-pool`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「需求分配」+ 副标题 + 刷新按钮；面包屑 | 页头/标题 | `.page-head` H1 + 说明 + `headerActions`「刷新」+ DEMO 徽标；面包屑「采购需求 / 需求分配」 | 视图切换同步 | 保留原页头结构；副标题明细数由工具行计数替代（DEMO） | 覆盖 | `VERIFIED` |
| `F-03` | 规则提示条（分配/释放/令牌幂等） | 规则说明 | `pageNotice`（`.notice.notice-info[role="note"]` 原文，不可关闭） | 静态展示 | 保留原文（UX-04） | 覆盖 | `VERIFIED` 文案 |
| `F-04` | 「刷新」按钮 | 刷新列表（行为未采集） | `[data-r5a-action="refresh-pool"]` → 本地重载（清筛选/回页 1 + Toast） | 不请求、不改初始数据 | 保留入口 + 安全占位（UX-05） | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-05` | 筛选：需求单号 / 需求标题 | 文本筛选 | `input[name="reqNo"]`、`input[name="reqTitle"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 筛选：需求类型（5 项） | 枚举筛选 | `select[name="reqType"]`（全部 + 5 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-07` | 筛选：需求日期（范围） | 日期范围筛选 | `daterange`：`reqDateFrom` + `reqDateTo` | 本地闭区间过滤；可只填一端（DEMO 约定） | 保留两输入 + 分隔符 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-08` | 「查询」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 保留 | 覆盖 | `VERIFIED` |
| `F-09` | 表格 15 列 | 列表展示 | `.data-table[data-r5a-table="procurement-pool"]` 15 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；15 列可达 | 保留列/顺序；修复 8 列不可见（UX-01） | 覆盖 15/15 | `VERIFIED` 列清单 |
| `F-10` | 数量列（需求数量/已分配/已定标/可分配余量） | 数量展示 | 4 个等宽右对齐数值列（可分配余量加粗） | 按 DEMO 渲染（关系仅展示，不宣称规则） | 保留列；右对齐 + 重点强调（UX-03） | 覆盖 | 列/示例 `VERIFIED` / 关系 `UNVERIFIED` |
| `F-11` | 分配状态 / 定标状态 | 状态展示 | Tag：未分配 info / 已分配 success（候选）；未定标 neutral / 已定标 success（候选） | 按 DEMO 渲染（仅用 未分配/未定标） | 保留已观察词；D-10 配色（其余词标 UNVERIFIED） | 覆盖 | 已观察 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-12` | 行内「详情」→ 3 Tab Drawer（基本信息 12 字段 / 需求明细 8 列 / 数量流水 9 列 + 空态） | 只读详情 | `#pool-drawer`（950px，`role=tablist` 3 Tab + blocks，无底部按钮） | 点击「详情」打开默认基本信息；←→/Home/End 切 Tab；Esc/遮罩/X 关闭返回焦点 | 保留 3 Tab 内容/空态原文；补齐键盘/aria | 覆盖 3/3 Tab | `VERIFIED` 结构 |
| `F-13` | 行内「分配」 | 写入动作（未采集） | `[data-r5a-row-action="alloc"]` → `#pool-alloc-note-modal` 只读提示（含规则原文摘录） | 不执行分配、不改变数量 | 保留入口 + 只读提示安全占位（UX-04） | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 行内「释放」 | 写入动作（未采集） | `[data-r5a-row-action="release"]` → `#pool-release-note-modal` 只读提示（含规则原文摘录） | 不执行释放、不改变数量 | 保留入口（截图中被裁切）+ 安全占位；3 动作保证全显（UX-02） | 覆盖（安全占位） | 按钮 `VERIFIED`（清单）/ 流程 `UNVERIFIED` |
| `F-15` | 无新增/无更多 | — | 不渲染新增按钮/更多菜单 | — | 保留原样，不添加未采集入口 | 覆盖（无遗漏） | `VERIFIED` |
| `F-16` | 分页（共 41 条/10条/页/5 页/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉与前往页 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-17` | 权限 `prc:req:pool`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-18` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-19` | 顶部多页签「需求分配」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-pool-1440x1000.png` | `#view-procurement-pool` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch5/procurement-pool-390x844.png` | `#view-procurement-pool` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条 2 页 / 15 列） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-pool-sample-rows-1440x1000.png` | `#view-procurement-pool` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 3-Tab 详情 Drawer：基本信息 | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-pool-detail-1440x1000.png` | `#view-procurement-pool` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 3-Tab 详情 Drawer：数量流水 9 列 | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-pool-detail-flows-1440x1000.png` | `#view-procurement-pool` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 分配只读提示（含规则原文摘录） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-pool-allocate-notice-1440x1000.png` | `#view-procurement-pool` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5A 五页验收 **357/357 PASS**（每视口 119 项：1440×1000 / 1024×900 / 390×844；其中 procurement-req 31、procurement-pool 22、procurement-po 23、sourcing-project 22、sourcing-org 21）；同轮回归 **210/210 PASS**（每视口 70 项：Batch 4B 5 页 + Batch 4A 5 页 + Batch 3 7 页 + Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + 剩余真实占位（sourcing-method））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选（含日期范围/禁用项）/列可达/行操作/明细子表/详情或 Tab/校验/确认/刷新/错误态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 页头「刷新」次级按钮（`refresh-pool` / demo-reload）+ 规则提示条原文（`.notice.notice-info[role=note]`，不可关闭）；4 字段筛选（需求单号/标题/需求类型 5/需求日期 daterange）；**默认 0 行空态**（15 表头保留 +「暂无数据」+ 说明、无主按钮、共 0 条/第 1/1 页禁用）+ DEMO 切换 12 条 2 页（10/页）；**15 列全可达**（容器滚动 + sticky 操作列，可分配余量 `numEmphasis` 加粗，3 动作 详情/分配/释放 单行且 1440 全显（释放不被裁切））；**3-Tab 详情 Drawer 950px**（role=tablist/tab/tabpanel，默认基本信息）：基本信息 12 字段 / 需求明细 8 列 / 数量流水 9 列（行 1 含 1 条 DEMO 流水，行 2 显示空态「暂无数据」原文）；分配 → `#pool-alloc-note-modal`、释放 → `#pool-release-note-modal` 只读提示（含规则原文摘录、不执行、不改变数量）；刷新清空筛选/回首页 1/重载本地 DEMO 行 + Toast；无新增/无更多/无编辑/删除；重进恢复 0 行空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：提示条原文、15 列全可达与释放全显、3 Tab 键盘/aria 与流水空态原词、分配/释放不改数量、刷新本地重载、默认空态重进重置 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「需求分配」/副标题/右上「刷新」/`data-perm="prc:req:pool"`/`.page-head`；规则提示条原文一致；4 字段筛选（需求单号/标题/类型 5 项/需求日期 daterange）+ 查询/重置；15 列全部可达（容器滚动 + sticky 操作列、末列 3 动作可见）；行内详情/分配/释放（分配/释放为含规则摘录的只读提示，不执行、不改数量）；详情 950px、3 Tab（基本信息 12 字段/需求明细 8 列/数量流水 9 列，Tab 键盘 ←→/Home/End，空态「暂无数据」）；默认 0 行空态（15 表头保留、无主按钮），DEMO 切换 12 条 10/页 2 页；刷新清筛选/回第 1 页/本地重载 + Toast；无新增/编辑/删除/更多 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 筛选、列、枚举、规则提示与 §9.1–§9.5 一致；`data-perm` 仅元数据、不隐藏入口（D-14）；仅使用已观察状态词「未分配/未定标」；示例行数量关系为 `已分配 0 / 已定标 0 / 可分配余量 = 需求数量`；分配、释放、刷新均明确为 DEMO/UNVERIFIED 占位，不冒充后端幂等或真实回退 |
| 交互与可访问性 | `PASS` | D-01 查询/重置、日期范围、分页、No-result；3 Tab `role=tablist/tab/tabpanel`、`aria-selected/controls/labelledby` 与键盘切换；Drawer/提示 Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；`#r5a-confirm-modal` 与消息页 `#confirm-modal` 隔离；focus-visible、计数 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；15 列仅容器滚动、操作列 sticky 且 1440 下释放不被裁切；950px Drawer 在桌面按设定宽度、390 全宽，Tab 与内容不溢出；Logo 170×24；本地 97 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5A；规则提示条、Tag、数值加粗与对齐符合设计；本页 6 张 `r5-batch5/procurement-pool-*.png` 均存在且为 DEMO，26 张批次截图完整；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实需求单号/物料/供应商/人员/数量；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；刷新仅本地重载、分配/释放不写数量 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 93/93 通过（主套件 81 + 专项补充 12，三视口）；Batch 5A 五页独立验收 724/724 通过（浏览器 718 项：1440×1000 240、1024×900 239、390×844 239；静态审计 6/6），0 失败；同轮回归 135/135、确认模态隔离 15/15 通过（含 Batch 4B/4A/3/2A/2B/2.1、消息、design-demo 与剩余真实占位）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 未发现功能、安全、可访问性或响应式缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/3 Tab 详情结构/提示条；分配/释放/刷新交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/procurement-pool.js` + `prototype/data/r5-batch5/procurement-pool-demo.js` + 共享 `r5-list-engine.js`（Batch 5A E1–E14 扩展）/ `r5-batch5.css`；自测 357/357 PASS（见 §9.7）；独立 QA 724/724 通过（本页 93/93），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（交互 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；分配/释放真实弹窗与结果、客户端令牌幂等、真实刷新/查询/分页/权限、数量回退规则与详情数据完整性等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
