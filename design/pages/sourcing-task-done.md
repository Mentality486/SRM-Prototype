# 页面级交付记录 · `sourcing-task-done`（战略寻源 / 寻源审批已办）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5B（战略寻源第二批 · R5 最后一批设计）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `sourcing-task-done` / 寻源审批已办 |
| 所属模块 / 原菜单 | 战略寻源 / 战略寻源 > 寻源审批已办（MENU_TREE 排序 5） |
| 原路由 / 组件 / 权限标识 | `/sourcing/task/done` · `sourcing/task/done/index` · `src:project:query`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「战略寻源 > 寻源审批已办」→ `data-view="sourcing-task-done"` / `#view-sourcing-task-done` / `data-page-key="sourcing-task-done"`；导航 leaf id `sourcing-task-done` 的 `data-view-target` 由 `real-placeholder` 映射为 `sourcing-task-done`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **无筛选表单**的任务列表页（页头 H1 + 副标题 + 右上「刷新」；10 列；首屏 6 条、`10条/页` 分页含前往页；行内「详情」→ **审批任务详情 Drawer**（10 字段 + 审批历史只读表 5 列 + 空态原文 + 底部说明原文）；操作列另有绿色「已办结」文本（疑为状态展示，非按钮）；**无新增/无审批/无认领/无编辑/无更多**） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24，未提交）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统无筛选表单、10 列、按钮 刷新、行内 详情、首屏 6 条/共 6 条、详情 Drawer 10 字段 + 审批历史只读表 5 列 + 空态原文 + 底部说明原文、操作列 详情 + 已办结 文本 `VERIFIED`；**截图数据行多列为空白/`-`（项目编号/名称空、寻源方式/负责人/项目状态 `-`）；空态原文（raw）「当前没有我已办理的审批任务」**；刷新行为、查询（无筛选）/分页交互、审批写入（无入口证据）、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 战略寻源表·寻源审批已办行、§2 详情「审批任务详情（drawer）」；`raw/pages/sourcing-done-ex.txt`、`raw/v2/detail-sourcing-done.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/sourcing-done.png`（列表，6 行；1440 下可见 项目编号/项目名称/寻源方式/负责人/项目状态/审批节点 + 固定操作列）、`screenshots/detail-sourcing-done.png`（审批任务详情 Drawer，约 560px，含审批历史只读表与底部说明）；截图含真实项目编号/办理人（原截图为账号），本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「寻源审批已办」+ 副标题「我已办理完成的寻源项目审批任务（含通过与驳回）」+ 右上「刷新」按钮（带刷新图标）；面包屑「战略寻源>寻源审批已办」；**无筛选表单/无筛选卡/无搜索重置按钮**；**无新增按钮**；表格 **10 列**：项目编号、项目名称、寻源方式、负责人、项目状态、审批节点、办理人、提交时间、任务到达、操作；**1440 截图仅见前 6 列 + 固定操作列，办理人/提交时间/任务到达 3 列不可见**；首屏 **6 行**（共 6 条 1 页）；**截图中 6 行的 项目编号/项目名称/负责人 列为空白，寻源方式/项目状态 显示 `-`，审批节点 显示「项目负责人…」截断**；操作列：**「详情」（蓝）+「已办结」（绿色文本）**；分页「共 6 条 10条/页 1 前往 1 页」（含每页条数下拉与前往页）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「审批任务详情」 | 右侧抽屉（约 560px），标题「审批任务详情」+ 关闭 X，**无底部按钮**；2 列键值 10 字段：项目编号、项目名称、寻源方式、项目状态、项目负责人、提交时间、审批节点、办理人、任务到达、办结时间；**「审批历史（只读）」区块为只读表格**（非时间线），列 5 个：节点、办理人、动作、意见、时间（560px 抽屉内仅见前 4 列，**时间列被右缘裁切**）；空态原文「暂无审批历史（未提交审批或流程尚未产生记录）」（居中两行）；抽屉底部（分隔线下方）说明原文「审批详情仅展示审批上下文；报价、附件及完整项目资料不在本页展示。」（`detail-sourcing-done.txt`；`VERIFIED` 结构/字段/列/原文） |
| 证据差异与限制 | `raw/pages/sourcing-done-ex.txt` 为加载中 0 行快照（`empty` 文案「当前没有我已办理的审批任务」），与清单（首屏 6 条/共 6 条）及截图（6 行）不一致，以清单/截图为准；**空态原文（「当前没有我已办理的审批任务」）来自 raw 空态字段**，保留用于 Empty 态；截图 6 行多列空白（项目编号/名称空白、寻源方式/负责人/项目状态 `-`）→ 数据展示缺失，新 UI DEMO 提供完整中性值，不抄真实；操作列「已办结」绿色文本是否为按钮未采集（按状态文本处理，不添加审批动作）；**无审批/认领/通过/驳回按钮证据（不添加）**；刷新行为未采集；查询/分页交互、Loading/No-result/Error、其他角色权限未采集；不抄录真实值（含原截图账号） |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 战略寻源 > 寻源审批已办；`/sourcing/task/done`；`src:project:query` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/副标题/面包屑 | H1「寻源审批已办」+ 副标题「我已办理完成的寻源项目审批任务（含通过与驳回）」+ 右上「刷新」；面包屑「战略寻源>寻源审批已办」 | 页面加载 | `sourcing-done.png` | `VERIFIED` |
| `F-03` | 刷新按钮 | 页头右上「刷新」（唯一按钮；行为未采集） | 页头 | 截图 | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-04` | 无筛选表单 | 页面无筛选字段、无搜索/重置按钮、无筛选卡 | — | `sourcing-done-ex.txt`（filters:[]）；截图 | `VERIFIED`（无筛选；保持不硬加） |
| `F-05` | 表格列 | 10 列：项目编号、项目名称、寻源方式、负责人、项目状态、审批节点、办理人、提交时间、任务到达、操作 | 主内容区 | `sourcing-done-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-06` | 任务上下文列 | 项目编号/项目名称/寻源方式/负责人/项目状态/审批节点（截图多列空白或 `-`，审批节点截断） | 表格列 | 截图 | 列 `VERIFIED` / 数据展示缺失（观察） |
| `F-07` | 任务时间/办理人列 | 办理人、提交时间、任务到达（1440 不可见；清单标签示例「已认领（原截图账号）」为真实账号，不抄录） | 表格列 | 清单；截图 | 列 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-08` | 行内详情 + 操作列文本 | 操作列「详情」（蓝）与「已办结」（绿色文本）；「已办结」行为未采集 | 操作列 | 截图；`FUNCTION_INVENTORY.md`（行内：详情） | 详情入口 `VERIFIED` / 已办结语义 `UNVERIFIED` |
| `F-09` | 详情 Drawer | 行内「详情」→ Drawer「审批任务详情」：10 字段 + 审批历史（只读）表 5 列 + 空态原文 + 底部说明原文；无按钮 | 操作列 | `detail-sourcing-done.png`；§2 | `VERIFIED` 结构 |
| `F-10` | 空态原文（raw） | 0 行时文案「当前没有我已办理的审批任务」 | 表格区域 | `sourcing-done-ex.txt`（empty） | `VERIFIED`（文案，raw 口径） |
| `F-11` | 分页 | 共 6 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 权限/可见性 | `src:project:query`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-13` | 状态/空态/错误 | 已观察数据态 6 行与空态文案（raw）；未观察 Loading/No-result/Error | — | 截图；§7 | 观察 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-14` | 全局 Shell | 顶部多页签「寻源审批已办」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 10 列表格在 1440 下仅见前 6 列 + 固定操作列，**办理人/提交时间/任务到达 3 列不可见**且无可见横向滚动提示；办理人与任务到达时间是已办任务核心信息却默认不可见 | 高 | 截图（可见列 vs DOM 10 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 10 列全部可达，390 下仅容器滚动 |
| `UX-02` | 数据行上下文缺失 | 截图 6 行中 **项目编号/项目名称/负责人 列空白，寻源方式/项目状态 显示 `-`**，审批节点被截断（「项目负责人…」）——已办任务缺少项目上下文，难以识别/追溯 | 高 | `sourcing-done.png`（6 行数据态） | 新 UI 保留 10 列；DEMO 提供完整中性值（项目编号/名称/寻源方式/负责人/项目状态/审批节点/办理人/提交时间/任务到达/办结时间）；空值统一 `-` 并 `title` 展示完整；审批节点列截断 + `title` |
| `UX-03` | 详情 Drawer 内审批历史表 | 560px Drawer 内「审批历史（只读）」5 列表仅见前 4 列，**时间列被右缘裁切**且无清晰滚动提示；空态长文本居中两行可读性一般 | 中 | `detail-sourcing-done.png` | 保留只读表格（非时间线，按证据）5 列：节点/办理人/动作/意见/时间；表格在 Drawer 内 `.table-scroll` 横向滚动（tabindex=0 + 阴影提示）保证「时间」列可达；空态原文保留；底部说明原文保留 |
| `UX-04` | 操作列语义 | 操作列「详情」（蓝）与「已办结」（绿色文本）并排，「已办结」是状态还是按钮不明；无审批/撤回等动作证据 | 低 | 截图；`FUNCTION_INVENTORY.md` | `详情` 保留链接按钮；`已办结` 作为**只读状态文本**（绿色/次要文字，非按钮、不可聚焦）；不添加审批/认领/撤回按钮（无证据） |
| `UX-05` | 空态/状态覆盖 | 空态（raw）「当前没有我已办理的审批任务」；刷新在页头右上；未观察 Loading/No-result/Error | 低 | `sourcing-done-ex.txt`；§7 | Empty 态使用原文 + 主操作「刷新」；刷新本地 DEMO 重载；复用 `.skeleton-table`/`.state-error` |
| `UX-06` | 寻源方式展示 | 同模块寻源方式数据存在 Tag 与纯代码混排 | 低 | 同模块截图；§3c | 统一按 6 项选项文本渲染为分类 Tag（配色候选） |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–5A 已规划的 blocks/只读提示/空态/无筛选页等扩展），所需最小扩展见 §9.4.4。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="sourcing-task-done" id="view-sourcing-task-done" data-page-key="sourcing-task-done" data-demo-view="true" hidden>`；面包屑「战略寻源 / 寻源审批已办」；`data-perm="src:project:query"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `SOURCING · APPROVAL DONE`、H1「寻源审批已办」、说明「我已办理完成的寻源项目审批任务（含通过与驳回）（本地静态原型，全部为 DEMO 演示数据；审批详情仅只读）」、`DEMO 演示数据` 徽标；右侧**唯一动作「刷新」**（`data-r5a-action="refresh-done"`，刷新图标 `aria-hidden` + 文案，`.btn-secondary`）。
- 顺序：**无筛选卡**（证据）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉 + 前往页，**含前往页**按截图）；行内「详情」→ 详情 Drawer。无新增、无审批、无认领、无编辑、无更多。
### 9.4.2 表格（10 列，默认展示 DEMO 6 行）
- 10 列全保留、顺序不变：项目编号（等宽 mono 主文本，如 `DEMO_SP_0001`）、项目名称（弹性截断 + `title`）、寻源方式（分类 Tag，统一选项文本）、负责人（文本）、项目状态（Tag 9 态，D-10 配色候选）、审批节点（截断 + `title`，如「示例审批节点 A」）、办理人（文本，如 示例办理人 01）、提交时间（等宽 `YYYY-MM-DD HH:mm:ss`）、任务到达（等宽）、操作（`.is-actions` 右对齐，sticky right 候选：`详情` `.link-btn` + **`已办结` 只读状态文本**（`.r5a-actions-note`，绿色候选，非按钮、不可聚焦，`aria-label="已办结"` 由文本本身承载）；不添加其他按钮）。
- **数据态为首屏默认**（对齐清单 6 行/截图 6 行）：DEMO 6 条中性记录（`DEMO_SP_0001…06`、`示例寻源项目 01…06`、寻源方式覆盖 6 项、`示例负责人 A/B`、项目状态 评审中/已定标、审批节点 `示例审批节点 A/B`（如「示例审批节点 A」）、办理人 `示例办理人 01`、提交时间示例、任务到达示例、办结时间示例；行 1–3 的审批历史含 2–3 条只读记录，行 4–6 审批历史为空以演示空态原文）；10 条/页 → 1 页（共 6 条（DEMO））；分页「共 6 条（DEMO）」+ `10条/页` + 页码 1 + 前往页（1 页时上/下页禁用）。
- **Empty 态**（备用，如 DEMO 更新后无数据）：图标 + 原文「当前没有我已办理的审批任务」+ 说明「已完成办理的审批任务会显示在这里（DEMO 演示）」+ 主按钮「刷新」。
- 状态：Loading 骨架 / Empty（定制原文）/ Error+重试示例（无筛选表单 → 无 No-result 场景）。
### 9.4.3 审批任务详情 Drawer（只读，约 560px）与参考 Schema
- `#sourcing-done-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="sourcing-done-drawer-title"][hidden]`，右侧滑出，宽 `min(560px,100vw)`（窄屏全宽），body 内滚动；触发 `[data-r5a-row-action="detail"]`；标题「审批任务详情」+ 关闭 X；**仅 X + Esc/遮罩关闭，无底部按钮/无审批控件**。
- **区块 1 · 字段（10 项，2 列，顺序对齐 §2）**：项目编号（等宽）、项目名称、寻源方式（Tag）、项目状态（Tag）、项目负责人、提交时间（等宽）、审批节点、办理人、任务到达（等宽）、办结时间（等宽）；空值 `-`。
- **区块 2 · 审批历史（只读）**：`h3`「审批历史（只读）」+ 只读表格 5 列：节点、办理人、动作、意见、时间（等宽）；**表格在 Drawer 内 `.table-scroll` 横向滚动**（tabindex=0 + 阴影提示，保证「时间」列可达；意见列弹性截断 + `title`）；无历史行时居中显示原文「暂无审批历史（未提交审批或流程尚未产生记录）」（对 DEMO 行 4–6 演示）；**不使用时间线形态**（按证据为只读表格）。
- **区块 3 · 底部说明**：`.notice.notice-info` 原文「审批详情仅展示审批上下文；报价、附件及完整项目资料不在本页展示。」（置底部，`role="note"`）。
```js
// prototype/data/r5-batch5b/sourcing-task-done-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5B_DEMO['sourcing-task-done']）
window.SRM_R5_BATCH5B_DEMO = window.SRM_R5_BATCH5B_DEMO || {};
window.SRM_R5_BATCH5B_DEMO['sourcing-task-done'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: null, // 无筛选表单（证据）
  emptyText: '当前没有我已办理的审批任务',
  rows: [ { id: 1, projectNo: 'DEMO_SP_0001', projectName: '示例寻源项目 01', sourcingMode: 'open', sourcingModeLabel: '公开询价', owner: '示例负责人 A', projectStatus: 'review', projectStatusLabel: '评审中', approvalNode: '示例审批节点 A', handler: '示例办理人 01', submitTime: '2026-12-20 10:00:00（示例）', taskArriveTime: '2026-12-20 10:05:00（示例）', doneTime: '2026-12-20 10:30:00（示例）', doneLabel: '已办结', approvalHistory: [ { node: '示例审批节点 A', handler: '示例办理人 01', action: '通过', opinion: '示例审批意见（DEMO）', time: '2026-12-20 10:30:00（示例）' } ], demo: true } /* …6 条；行 4–6 approvalHistory 为空 */ ],
  form: {}, moreMenu: null
});
```
### 9.4.4 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/sourcing-task-done.js` 与 `prototype/data/r5-batch5b/sourcing-task-done-demo.js`。**不修改已提交记录/代码、Batch 4B/5A 记录或任何 prototype 文件。**
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch5b'`（优先 `window.SRM_R5_BATCH5B_DEMO`，回退 5A/4B/4A/2B/2A）。`E2`（P0）**无筛选页 + 页头动作**（`filter:null` + `headerActions:[{key:'refresh-done', label:'刷新', icon:'i-refresh', action:'demo-reload'}]`，与 todo/execution 合并实现；`demo-reload` 重置到初始 DEMO 6 行 + 第 1 页 + Toast）。`E3`（P0）**详情 blocks：fields + 只读 table + 底部 notice**（复用 4A/5A `detail.blocks`：`fields` 10 项 → `table` 5 列（`rowsKey:'approvalHistory'`、`emptyText:'暂无审批历史（未提交审批或流程尚未产生记录）'`、`innerScroll:true`）→ `notice` 原文置底；`detail.width:560`）。`E4`（P0）**操作列只读尾随文本** `actionsNote:{field:'doneLabel', cls:'r5a-actions-note--success'}` → 在 actions 列渲染 `[data-r5a-actions-note]` 只读文本（非按钮、不可聚焦；`rowActions:['detail']` 仅 详情 为按钮）。（与 5A `emptyActionText` 互补。）`E5`（P1）`tagMaps`（`modeMap`、`statusMap`）；10 列 + `tableMinWidth` ~1200 + sticky 操作列。`E6`（P2）`pagination:{pageSize:10, pageSizes:[10]}`（保留前往页）。
- **本页 hooks**：根 `[data-r5a-page="sourcing-task-done"]`；**无** `form[data-r5a-filter]` 节点；刷新 `[data-r5a-action="refresh-done"]`；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="sourcing-task-done"]`/`[data-r5a-tbody="sourcing-task-done"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="sourcing-task-done"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|error"]`；行操作 `[data-r5a-row-action="detail"][data-row-id]`、只读文本 `[data-r5a-actions-note]`；详情 `#sourcing-done-drawer[data-r5a-drawer="sourcing-task-done"]`（块 `[data-r5a-detail-block="fields|table|notice"]`）；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；**无 create/more/row-action 其他节点**。配置：`pageKey:'sourcing-task-done', prefix:'sourcingdone', storeKey:'r5-batch5b', breadcrumb:['战略寻源','寻源审批已办'], perm:'src:project:query', filter:null, columns[10], tagMaps:{modeMap, statusMap}, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail'], actionsNote:{field:'doneLabel', tone:'success'}, moreMenu:null, create:null, headerActions:[{key:'refresh-done', label:'刷新', icon:'i-refresh'}], detail:{drawerId:'sourcing-done-drawer', width:560, blocks:[{kind:'fields', fields[10]}, {kind:'table', title:'审批历史（只读）', columns:5, rowsKey:'approvalHistory', emptyText:'暂无审批历史（未提交审批或流程尚未产生记录）', innerScroll:true}, {kind:'notice', text:'审批详情仅展示审批上下文；报价、附件及完整项目资料不在本页展示。', position:'bottom'}]}, demoDataKey:'sourcing-task-done'`。
### 9.4.5 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 10 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选）；1024×900 容器横向滚动；390×844 表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽（审批历史表容器滚动）、分页换行、无页面级横向溢出。无障碍：表格 `caption`+region+`tabindex="0"`、Tag 文字+圆点+颜色、`已办结` 为只读文本（非按钮，不进入 tab 顺序）、Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、审批历史只读表 `table` 语义 + caption、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 6 条（DEMO）」+ Drawer 脚注「结构/字段/审批历史列已采集（VERIFIED）；数据值与交互未验证（UNVERIFIED）」+ 页脚注说明「列表数据态截图多列空白/`-` 为旧数据问题，DEMO 使用完整中性值」；项目编号/名称/负责人/办理人（含原截图 原截图账号不抄录）全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.6 未验证 / 待确认（本页）
- `UNVERIFIED`：「已办结」文本是否为按钮/可点击；刷新行为；审批历史表「动作」词表（DEMO 用 通过/驳回，按副标题「含通过与驳回」）；寻源方式/项目状态 Tag 配色；审批节点真实命名；提交时间/任务到达/办结时间格式；截图多列空白的原因；查询（无筛选）/分页交互；Loading/No-result/Error 旧表现；审批写入（无入口证据不添加）；其他角色权限；真实数据值。待 owner 确认（不阻塞）：默认展示 DEMO 6 行（对齐清单/截图）；操作列 = 详情按钮 + 只读「已办结」文本；详情 Drawer 560px + 审批历史只读表 5 列（容器滚动）+ 空态/说明原文；刷新本地重载；10 列 sticky 操作列 + 容器滚动；分页保留前往页；无认领/审批按钮。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 战略寻源 > 寻源审批已办；`/sourcing/task/done`；`src:project:query` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-sourcing-task-done`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「寻源审批已办」+ 副标题 + 右上「刷新」；面包屑 | 页头/标题 | `.page-head` H1 + 说明 + `headerActions`「刷新」+ DEMO 徽标；面包屑「战略寻源 / 寻源审批已办」 | 视图切换同步 | 保留原页头结构 + DEMO 标注 | 覆盖 | `VERIFIED` |
| `F-03` | 「刷新」按钮 | 刷新列表（未采集） | `[data-r5a-action="refresh-done"]` → 本地重载（回第 1 页/初始 6 行 + Toast） | 不请求、不改真实数据 | 保留入口 + 安全占位（UX-05） | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-04` | 无筛选表单 | 无筛选 | 不渲染筛选卡（`filter:null`） | 无查询/重置控件 | 保留「无筛选」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-05` | 表格 10 列 | 列表展示 | `.data-table[data-r5a-table="sourcing-task-done"]` 10 列 + 容器滚动 + 操作列 sticky | 6 条 DEMO 渲染；10 列可达 | 保留列/顺序；修复 3 列不可见（UX-01） | 覆盖 10/10 | `VERIFIED` 列清单 |
| `F-06` | 项目编号/名称/寻源方式/负责人/项目状态/审批节点 | 任务上下文展示 | 6 列（编号 mono、名称截断、寻源方式 Tag、负责人、项目状态 Tag、审批节点截断 + `title`） | 按 DEMO 渲染（完整中性值） | 保留列；修复截图多列空白问题（UX-02） | 覆盖 | 列 `VERIFIED` / 数据展示缺失（观察） |
| `F-07` | 办理人/提交时间/任务到达（列表）/办结时间（详情） | 任务时间与办理人 | 办理人、提交时间、任务到达 等宽列（空 `-`）；详情含办结时间 | 按 DEMO 渲染 | 保留列/字段 | 覆盖 | 列 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-08` | 行内「详情」+ 操作列「已办结」文本 | 详情入口/办结状态 | `[data-r5a-row-action="detail"]`「详情」+ 只读文本 `[data-r5a-actions-note]`「已办结」 | 详情打开 Drawer；已办结为只读状态文本（非按钮） | 保留两者；语义区分（UX-04） | 覆盖 | 详情入口 `VERIFIED` / 已办结语义 `UNVERIFIED` |
| `F-09` | 行内「详情」→ 审批任务详情 Drawer（10 字段 + 审批历史只读表 5 列 + 空态/底部说明原文） | 只读详情 | `#sourcing-done-drawer`（560px，blocks：fields 10 + table 5 列 + notice 底部原文，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭返回焦点；审批历史空态原文；表容器滚动 | 保留 10 字段/只读表格 5 列/原文；保证时间列可达（UX-03） | 覆盖 10 字段 + 5 列 | `VERIFIED` 结构 |
| `F-10` | 空态原文（raw）「当前没有我已办理的审批任务」 | 空态引导 | Empty 态：图标 + 原文 + 说明 + 主按钮「刷新」 | 无数据时显示 | 保留原文（raw 口径） | 覆盖（备用） | `VERIFIED`（文案） |
| `F-11` | 分页（共 6 条/10条/页/1 页/前往） | 分页 | `nav[data-r5a-pagination]`（6 条→1 页；`10条/页` 下拉仅 10 项；含前往页） | 本地分页 | 保留结构（含前往页） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 权限 `src:project:query`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-13` | 已观察数据态/空态文案；未观察 Loading/No-result/Error | 状态 | 定制 Empty + `.skeleton-table`/`.state-error` | 只替换数据区 | 保留 + 设计补充 | 覆盖 | 观察 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-14` | 顶部多页签「寻源审批已办」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 2026-12-24）

> 全部为本地静态原型（`file://`）截图，数据为中性 DEMO；受控路径 `design/pages/screenshots/r5-batch5b/`。

| 截图项 | 视口/状态 | 本地文件路径 | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认 6 条 DEMO（10 列；操作列「详情」+ 只读「已办结」） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-task-done-1440x1000.png` | `#view-sourcing-task-done、#sourcing-done-drawer` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认 6 条 DEMO（移动端；表格仅容器滚动） | 390×844 | `design/pages/screenshots/r5-batch5b/sourcing-task-done-390x844.png` | `#view-sourcing-task-done、#sourcing-done-drawer` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 审批任务详情 Drawer（10 字段 + 审批历史只读表 3 条 + 底部说明） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-task-done-detail-1440x1000.png` | `#view-sourcing-task-done、#sourcing-done-drawer` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 详情 Drawer 空审批历史（行 4 空态原文） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-task-done-detail-empty-history-1440x1000.png` | `#view-sourcing-task-done、#sourcing-done-drawer` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5B 五页验收 **761/761 PASS**（1440×1000：253 项；1024×900：254 项；390×844：254 项；含每视口无 console error/warning/pageerror 与无外部请求断言）；同轮回归 **415/415 PASS**（46 个真实页面 × 1440/390 通用冒烟 + 5A/4B/4A/3/2A/2B 定向交互 + system-user + 消息 `#confirm-modal` 隔离 + foundation/design-demo）。三视口无页面级横向溢出、Logo 170×24、无 localStorage/sessionStorage/Cookie 写入。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/行操作/空态与 DEMO 切换/弹窗或 Drawer/校验/刷新/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | **无筛选表单**；页头唯一「刷新」；默认 6 条 DEMO（10 列、`共 6 条（DEMO）`、1 页、前往页 max=1、上下页禁用）；操作列 = `详情` 链接 + `[data-r5a-actions-note]` 只读「已办结」（SPAN、非按钮、不可聚焦、`.r5a-actions-note--success`），每行仅 1 个按钮；详情 Drawer `#sourcing-done-drawer` 宽 `min(560px, 100vw)`：10 字段（项目编号/项目名称/寻源方式/项目状态/项目负责人/提交时间/审批节点/办理人/任务到达/办结时间）+ 审批历史只读表 5 列（节点/办理人/动作/意见/时间；行 1 3 条、行 2 含驳回 2 条；行 4–6 空态原文「暂无审批历史（未提交审批或流程尚未产生记录）」）+ 底部说明原文「审批详情仅展示审批上下文；报价、附件及完整项目资料不在本页展示。」+ Drawer 脚注「结构/字段/审批历史列已采集（VERIFIED）；数据值与交互未验证（UNVERIFIED）」；无审批/认领按钮；Drawer 内表格容器横向滚动可达「时间」列（`tabindex="0"`、scrollWidth>clientWidth）；X/Esc 关闭并焦点返回触发按钮；刷新本地重载 6 行/第 1 页 + Toast；备用空态「当前没有我已办理的审批任务」存在隐藏；无新增/编辑/更多/审批/认领。三视口无页面级溢出、1024/390 表格仅容器滚动 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：无 filter form、已办结只读 SPAN 非按钮、Drawer 10 字段 + 审批历史 5 列表格（时间列容器滚动可达）+ 空态/底部说明原文、无审批按钮 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「寻源审批已办」/唯一「刷新」/`data-perm="src:project:query"`；无筛选表单；10 列全保留，默认 6 条/1 页、10 条/页与前往页；行内仅详情按钮 +「已办结」只读 `SPAN[data-r5a-actions-note]`（非按钮、`tabIndex=-1`）；详情 560px Drawer 10 字段 + 审批历史只读 5 列表格（节点/办理人/动作/意见/时间，容器横向滚动可达）+ 底部说明原文；行 4–6 空历史显示「暂无审批历史（未提交审批或流程尚未产生记录）」；刷新仅本地重载 6 行 + Toast |
| 操作语义/权限/状态/流程一致性 | `PASS` | 无筛选、无新增/审批/认领/编辑/更多与证据一致；`data-perm` 仅元数据、不隐藏入口（D-14）；「已办结」仅只读文本而非可点击动作；详情为只读，空历史以只读空态替代数据表；真实刷新、审批写入、权限与历史规则保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 行内详情 → 只读 Drawer（焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁）；10 字段顺序、历史表 5 列与滚动、空态与底部说明原文完整；无 input/textarea/select、无底部按钮；无审批/认领入口；focus-visible、计数 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；10 列仅容器滚动、操作列 sticky；560px Drawer 在桌面按设定宽度、390 全宽，历史表容器滚动不撑破页面；Logo 170×24；本地 108 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5B；页头、表格、只读状态文本、Drawer 与只读历史表样式一致；本页 4 张 `r5-batch5b/sourcing-task-done-*.png` 存在且为 DEMO；18 张批次截图完整，无新增/覆盖；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实项目/负责人/办理人/审批意见/原截图账号；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；刷新不请求、不执行审批/认领/写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页 42/42（三视口各 14）；Batch 5B 五页独立验收 461/461（浏览器 453：1440×1000 153、1024×900 150、390×844 150；静态审计 8/8），0 失败；**46 个真实导航页三视口冒烟 138/138，逐页可打开、无 `real-placeholder` 命中、无缺页**；同轮回归 24/24（消息确认隔离、system-file「打开」、base-price 重进空态、5A/4A/4B 关键抽屉、design-demo/foundation）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 未发现功能、安全、可访问性或响应式缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情结构/审批历史只读表/原文；数据行多列空白为观察） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/sourcing-task-done.js` + `prototype/data/r5-batch5b/sourcing-task-done-demo.js` + 共享 `r5-list-engine.js`（Batch 5B E1–E10 扩展）/ `r5-batch5b.css`；自测 761/761 PASS（见 §9.7）；独立 QA 461/461 通过（本页 42/42），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态展示与交互 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实刷新、审批历史来源/动作词表、是否为可点击状态、真实权限与数据、旧 Loading/No-result/Error 保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
