# 页面级交付记录 · `sourcing-task-todo`（战略寻源 / 寻源审批待办）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5B（战略寻源第二批 · R5 最后一批设计）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `sourcing-task-todo` / 寻源审批待办 |
| 所属模块 / 原菜单 | 战略寻源 / 战略寻源 > 寻源审批待办（MENU_TREE 排序 4） |
| 原路由 / 组件 / 权限标识 | `/sourcing/task/todo` · `sourcing/task/todo/index` · `src:project:query`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「战略寻源 > 寻源审批待办」→ `data-view="sourcing-task-todo"` / `#view-sourcing-task-todo` / `data-page-key="sourcing-task-todo"`；导航 leaf id `sourcing-task-todo` 的 `data-view-target` 由 `real-placeholder` 映射为 `sourcing-task-todo`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **无筛选表单**的任务列表页（页头 H1 + 副标题 + 右上「刷新」；10 列工作台式任务表；默认 0 行空态原文「当前没有分配给我或可认领的审批任务」+ 主操作「刷新」；分页 共 0 条/10条/页/1/前往页）；数据态行内动作未采集 → 操作列 `—` 占位；**无新增/无认领/无审批/无详情/无更多** |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24，未提交）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统无筛选表单、10 列、按钮 刷新（唯一）、空态原文、分页 共 0 条 `VERIFIED`；**数据态行与行内动作 0 行（§7 明示 0 数据页数据态不可见）→ 动作/标签 `UNVERIFIED`**；刷新行为、查询（无筛选）/分页交互、其他角色权限、认领/审批流程 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 战略寻源表·寻源审批待办行；`raw/pages/sourcing-todo-ex.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/sourcing-todo.png`（列表：**0 行空态**；1440 下可见 项目编号/项目名称/寻源方式/负责人/项目状态/审批节点 + 固定操作列）；截图无数据行，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「寻源审批待办」+ 副标题「分配给我或我可认领的寻源项目审批任务；认领后办理通过 / 驳回」+ 右上「刷新」按钮（带刷新图标）；面包屑「战略寻源>寻源审批待办」；**无筛选表单/无筛选卡/无搜索重置按钮**；**无新增按钮**；表格 **10 列**：项目编号、项目名称、寻源方式、负责人、项目状态、审批节点、办理人、提交时间、任务到达、操作；**1440 截图仅见 项目编号/项目名称/寻源方式/负责人/项目状态/审批节点 + 固定操作列，办理人/提交时间/任务到达 3 列不可见**；首屏 **0 行**；空态：文档图标 + 原文「当前没有分配给我或可认领的审批任务」（居中）；分页「共 0 条 10条/页 1 前往 1 页」（含每页条数下拉与前往页）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 数据态/行内动作 | 0 行，无数据态截图；§7 明示 0 数据页数据态不可见 → **数据行样式、标签配色、操作列按钮（认领/审批/通过/驳回等）均未采集（`UNVERIFIED`），不编造；不添加认领/审批写入入口**；页头副标题虽提及「认领后办理通过 / 驳回」，但对应按钮/弹窗/字段/流程均无证据 |
| 证据差异与限制 | 清单 `btns`/`allbtns` 仅 `["刷新"]`（唯一按钮），无筛选/无新增/无更多；空态原文较长（按原文全文保留，不改写）；分页有前往页（与 `sourcing-execution` 无前往页不同）；空态文案为独立长文本（非「暂无数据」）；刷新行为未采集（新 UI 本地重载 DEMO 占位）；Loading/No-result/Error 未采集；其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 战略寻源 > 寻源审批待办；`/sourcing/task/todo`；`src:project:query` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/副标题/面包屑 | H1「寻源审批待办」+ 副标题「分配给我或我可认领的寻源项目审批任务；认领后办理通过 / 驳回」+ 右上「刷新」；面包屑「战略寻源>寻源审批待办」 | 页面加载 | `sourcing-todo.png` | `VERIFIED` |
| `F-03` | 刷新按钮 | 页头右上「刷新」（唯一按钮；行为未采集） | 页头 | 截图；`sourcing-todo-ex.txt` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-04` | 无筛选表单 | 页面无筛选字段、无搜索/重置按钮、无筛选卡 | — | `sourcing-todo-ex.txt`（filters:[]）；截图 | `VERIFIED`（无筛选；保持不硬加） |
| `F-05` | 表格列 | 10 列：项目编号、项目名称、寻源方式、负责人、项目状态、审批节点、办理人、提交时间、任务到达、操作 | 主内容区 | `sourcing-todo-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-06` | 寻源方式 / 项目状态 | 寻源方式（6 类）、项目状态（9 态）列；数据态标签配色未采集 | 表格列 | 清单；§3c 词表 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-07` | 审批节点 / 办理人 / 提交时间 / 任务到达 | 审批任务字段 4 列（1440 截图仅见 审批节点，其余 3 列不可见） | 表格列 | 清单；截图 | 列 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-08` | 空态原文 | 0 行时表体居中：图标 + 原文「当前没有分配给我或可认领的审批任务」 | 表格区域 | 截图；`sourcing-todo-ex.txt` | `VERIFIED`（文案/位置） |
| `F-09` | 数据态 + 行内操作 | 数据行样式与操作列动作（认领/审批/通过/驳回等）均未采集 | 表格区/操作列 | §7；清单 cols | `UNVERIFIED`（不编造） |
| `F-10` | 分页 | 共 0 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | 截图；`sourcing-todo-ex.txt` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-11` | 权限/可见性 | `src:project:query`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-12` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-13` | 全局 Shell | 顶部多页签「寻源审批待办」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 空态引导 | 空态仅有图标 + 长文本「当前没有分配给我或可认领的审批任务」，无说明/行动引导（「刷新」在页头右上，空态内无入口）；用户不知是否自动刷新或如何获取新任务 | 中 | `sourcing-todo.png` | 结构化空态：图标 + **原文全文**「当前没有分配给我或可认领的审批任务」+ 说明「新任务到达后可刷新查看（DEMO 演示）」+ 主操作「刷新」（与页头刷新同一动作：本地 DEMO 重载 + Toast）；保留原文不改写 |
| `UX-02` | 表格宽表 | 10 列表格在 1440 下仅见 6 列 + 固定操作列，**办理人/提交时间/任务到达 3 列不可见**且无可见横向滚动提示；任务到达时间与办理人是待办任务核心信息却默认不可见 | 高 | 截图（可见列 vs DOM 10 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 10 列全部可达，390 下仅容器滚动 |
| `UX-03` | 数据态/审批动作（证据缺口） | 页头副标题明示「认领后办理通过 / 驳回」，但 0 行 → 操作列按钮（认领/通过/驳回）、审批弹窗、意见输入均未采集 | —（证据缺口） | 截图；§7 | 不编造认领/审批/通过/驳回按钮；操作列示例行仅 `—` 占位（`title` 未采集说明）；待 owner 确认是否后续补充（本轮仅记录 `UNVERIFIED`） |
| `UX-04` | 寻源方式展示 | 同 `sourcing-execution`/`sourcing-project`，寻源方式列真实数据存在 Tag 与纯代码混排；数据态配色未采集 | 低 | 同模块截图；§3c | 统一按 6 项选项文本渲染为分类 Tag（公开询价 info / 定向询价 info / 竞争性谈判 warning / 竞价采购 warning / 招标采购 info / 单一来源 neutral，候选） |
| `UX-05` | 状态覆盖/刷新 | 未观察 Loading/No-result/Error；刷新按钮无说明（是否重新拉取/保留筛选未知） | 低 | §7；截图 | 复用 `.skeleton-table`/`.no-result`/`.state-error`；刷新 → 本地 DEMO 重载（回第 1 页、恢复默认空态/清 DEMO 切换状态）+ Toast「示例反馈：已重新载入本地 DEMO 任务（不请求真实接口）」 |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–5A 已规划的 headerActions/空态切换/空操作占位/无筛选页等扩展），所需最小扩展见 §9.4.4。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="sourcing-task-todo" id="view-sourcing-task-todo" data-page-key="sourcing-task-todo" data-demo-view="true" hidden>`；面包屑「战略寻源 / 寻源审批待办」；`data-perm="src:project:query"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `SOURCING · APPROVAL TODO`、H1「寻源审批待办」、说明「分配给我或我可认领的寻源项目审批任务；认领后办理通过 / 驳回（本地静态原型，全部为 DEMO 演示数据；审批动作未采集，不提供认领/通过/驳回按钮）」、`DEMO 演示数据` 徽标；右侧**唯一动作「刷新」**（`data-r5a-action="refresh-todo"`，刷新图标 `aria-hidden` + 文案，`.btn-secondary`）。
- 顺序：**无筛选卡**（证据）→ 表格卡（工具行：计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮「查看示例行（DEMO）」/「返回空态（DEMO）」）→ 分页（`10条/页` 下拉 + 前往页，**含前往页**按截图）。无新增、无详情、无更多、无认领/审批按钮。
### 9.4.2 表格（10 列）与空态
- 10 列全保留、顺序不变：项目编号（等宽 mono 主文本，如 `DEMO_SP_0001`）、项目名称（弹性截断 + `title`）、寻源方式（分类 Tag，统一 6 项选项文本）、负责人（文本）、项目状态（Tag 9 态，D-10 配色候选）、审批节点（文本，如「示例审批节点 A」）、办理人（文本，空 `-`）、提交时间（等宽 `YYYY-MM-DD HH:mm:ss`，空 `-`）、任务到达（等宽，空 `-`）、操作（`.is-actions` 右对齐，sticky right 候选；**数据态动作未采集 → 示例行渲染 `—`** + `title="数据态操作未采集（UNVERIFIED）"`，不添加认领/通过/驳回按钮）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 10 列保留可见；表体区结构化空态：图标 + `H3` 原文「当前没有分配给我或可认领的审批任务」+ 说明「新任务到达后可刷新查看（DEMO 演示）」+ 主按钮「刷新」（`[data-r5a-action="refresh-todo"]`，与页头刷新同一动作）；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ `10条/页` + 页码 1（禁用）+ 前往页（输入 1 有效，DEMO 约定只接受 1）+ 上/下页禁用。
- **DEMO 切换（候选，待 owner 确认）**：`[data-r5a-action="toggle-demo-rows"]` 在空态与 12 条中性示例行间切换（`DEMO_SP_0001…12`、`示例寻源项目 01…12`、寻源方式覆盖 6 项、`示例负责人 A/B`、项目状态 审批中/评审中/已发布、审批节点 `示例审批节点 A/B`、办理人 `示例办理人 01` 或 `-`、提交时间/任务到达示例；10 条/页 → 2 页），仅本地状态、不写入；默认始终为空态、每次进入重置；示例行操作列仅 `—`。
- 状态：Loading 骨架 / Empty（定制原文）/ No-result（无筛选表单，不产生；仅 DEMO 切换状态）/ Error+重试示例。
### 9.4.3 刷新（安全占位）与数据 Schema
- **刷新**：`[data-r5a-action="refresh-todo"]`（页头与空态主按钮同动作）→ 仅本地 DEMO 重载：回到第 1 页、清除 DEMO 示例行切换状态（恢复默认 0 行空态）、重新渲染 + Toast「示例反馈：已重新载入本地 DEMO 任务（不请求真实接口）」；**不发起请求、不改真实数据**（真实刷新行为 `UNVERIFIED`）。
```js
// prototype/data/r5-batch5b/sourcing-task-todo-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5B_DEMO['sourcing-task-todo']）
window.SRM_R5_BATCH5B_DEMO = window.SRM_R5_BATCH5B_DEMO || {};
window.SRM_R5_BATCH5B_DEMO['sourcing-task-todo'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: null, // 无筛选表单（证据）
  emptyText: '当前没有分配给我或可认领的审批任务',
  rows: [ { id: 1, projectNo: 'DEMO_SP_0001', projectName: '示例寻源项目 01', sourcingMode: 'open', sourcingModeLabel: '公开询价', owner: '示例负责人 A', projectStatus: 'pending', projectStatusLabel: '审批中', approvalNode: '示例审批节点 A', handler: '示例办理人 01', submitTime: '2026-12-20 10:00:00（示例）', taskArriveTime: '2026-12-20 10:05:00（示例）', demo: true } /* …12 条；默认不显示，仅 DEMO 切换时展示 */ ],
  form: {}, detail: null, moreMenu: null
});
```
### 9.4.4 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey：`sourcing-execution`、`sourcing-task-todo`、`sourcing-task-done`、`sourcing-rule`、`sourcing-method`）；每页 worker 只写 `prototype/pages/sourcing-task-todo.js` 与 `prototype/data/r5-batch5b/sourcing-task-todo-demo.js`。**不修改已提交记录/代码、Batch 4B/5A 记录或任何 prototype 文件。**
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch5b'`（优先 `window.SRM_R5_BATCH5B_DEMO`，回退 5A/4B/4A/2B/2A）。`E2`（P0）**无筛选页 + 页头动作** `filter:null`（不渲染筛选卡）+ `headerActions:[{key:'refresh-todo', label:'刷新', icon:'i-refresh', action:'demo-reload'}]`（复用 5A `pool`/`sourcing-project` 的 headerActions；`demo-reload` 重置到默认空态 + Toast）。`E3`（P0）**自定义空态原文 + 主操作 + DEMO 切换**：`startEmpty:true` + `emptyState:{inTable:true, icon:'i-file', title:'当前没有分配给我或可认领的审批任务', titleIsExact:true, desc:'新任务到达后可刷新查看（DEMO 演示）', actionLabel:'刷新', action:'refresh-todo'}` + `demoRowsToggle:true`（`[data-r5a-action="toggle-demo-rows"]`；空态时计数「共 0 条」、分页 共 0 条 + 10条/页 + 页码 1 禁用 + 前往页）。`E4`（P0）**空操作占位** `emptyActionText:'—'`（`rowActions:[]`）。`E5`（P1）`tagMaps`（`modeMap`、`statusMap`）；10 列 + `tableMinWidth` ~1200 + sticky 操作列。`E6`（P2）`pagination:{pageSize:10, pageSizes:[10]}`（保留前往页，默认 jump）。
- **本页 hooks**：根 `[data-r5a-page="sourcing-task-todo"]`；**无** `form[data-r5a-filter]` 节点；刷新 `[data-r5a-action="refresh-todo"]`（页头 + 空态各一处）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="sourcing-task-todo"]`/`[data-r5a-tbody="sourcing-task-todo"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（原文标题 + `[data-r5a-action="refresh-todo"]`）；分页 `nav[data-r5a-pagination="sourcing-task-todo"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|error"]`（无 no-result 场景）；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；**无 create/detail/more/row-action 节点**。配置：`pageKey:'sourcing-task-todo', prefix:'todo', storeKey:'r5-batch5b', breadcrumb:['战略寻源','寻源审批待办'], perm:'src:project:query', filter:null, columns[10], tagMaps:{modeMap, statusMap}, pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{inTable:true, title:'当前没有分配给我或可认领的审批任务', titleIsExact:true, desc:'新任务到达后可刷新查看（DEMO 演示）', actionLabel:'刷新', action:'refresh-todo'}, demoRowsToggle:true, rowActions:[], emptyActionText:'—', moreMenu:null, create:null, detail:null, headerActions:[{key:'refresh-todo', label:'刷新', icon:'i-refresh'}], demoDataKey:'sourcing-task-todo'`。
### 9.4.5 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 10 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选）；1024×900 容器横向滚动；390×844 表格仅 `.table-scroll` 容器横向滚动、空态块自适应（原文长标题换行）、分页换行、无页面级横向溢出。无障碍：表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+圆点+颜色、刷新按钮带图标+文案可聚焦、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`（无 Modal/Drawer 打开）。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 页脚注说明「数据态与行内动作为 0 行未采集（UNVERIFIED）；示例行操作列仅 `—` 占位，不提供认领/通过/驳回按钮」；项目编号/名称/办理人全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.6 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式与操作列动作（认领/通过/驳回/审批等全部未采集，DEMO 仅 `—` 占位）；刷新行为；寻源方式/项目状态 Tag 配色；分页交互；Loading/No-result/Error 旧表现；「可认领」任务的来源与分配规则；其他角色权限；真实数据值。待 owner 确认（不阻塞）：默认 0 行空态（原文全文）+ 主操作「刷新」+ DEMO 示例行切换（12 条）；操作列 `—` 占位（无认领/审批按钮）；刷新为本地 DEMO 重载（回默认空态）；10 列 sticky 操作列 + 容器滚动；分页保留前往页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 战略寻源 > 寻源审批待办；`/sourcing/task/todo`；`src:project:query` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-sourcing-task-todo`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「寻源审批待办」+ 副标题 + 右上「刷新」；面包屑 | 页头/标题 | `.page-head` H1 + 说明 + `headerActions`「刷新」+ DEMO 徽标；面包屑「战略寻源 / 寻源审批待办」 | 视图切换同步 | 保留原页头结构 + DEMO 标注 | 覆盖 | `VERIFIED` |
| `F-03` | 「刷新」按钮（唯一按钮） | 刷新任务列表（未采集） | `[data-r5a-action="refresh-todo"]` → 本地重载（回默认空态/第 1 页 + Toast） | 不请求、不改真实数据 | 保留入口 + 安全占位（UX-05） | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-04` | 无筛选表单 | 无筛选 | 不渲染筛选卡（`filter:null`） | 无查询/重置控件 | 保留「无筛选」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-05` | 表格 10 列 | 列表展示 | `.data-table[data-r5a-table="sourcing-task-todo"]` 10 列 + 容器滚动 + 操作列 sticky | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序；修复 3 列不可见（UX-02） | 覆盖 10/10 | `VERIFIED` 列清单 |
| `F-06` | 寻源方式（6 类）/ 项目状态（9 态） | 类型/状态展示 | 分类 Tag 6 类（统一选项文本）+ 项目状态 D-10 Tag 9 态 | 按 DEMO 渲染；文字+圆点+颜色 | 保留词表；统一 Tag（UX-04）；配色候选 | 覆盖 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-07` | 审批节点/办理人/提交时间/任务到达 列 | 审批任务展示 | 4 列：节点文本、办理人、提交时间/任务到达 等宽（空 `-`） | 按 DEMO 渲染 | 保留 4 列 | 覆盖 | 列 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-08` | 空态原文「当前没有分配给我或可认领的审批任务」 | 空态引导 | `emptyState`：图标 + 原文全文 + 说明 + 主按钮「刷新」 | 点击刷新本地重载 | **保留原文全文** + 结构化空态（UX-01） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-09` | 数据态 + 行内操作（未采集） | 数据行/行操作 | 示例行 + 操作列 `—` 占位（含 title 说明） | 不添加认领/通过/驳回/详情/更多 | 不编造未采集动作（UX-03） | 覆盖（占位） | `UNVERIFIED` |
| `F-10` | 分页（共 0 条/10条/页/1/前往页） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用 + 前往页；示例行 12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页 | 保留结构（含前往页） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-11` | 权限 `src:project:query`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-12` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-13` | 顶部多页签「寻源审批待办」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 2026-12-24）

> 全部为本地静态原型（`file://`）截图，数据为中性 DEMO；受控路径 `design/pages/screenshots/r5-batch5b/`。

| 截图项 | 视口/状态 | 本地文件路径 | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认 0 行空态（原文标题 + 说明 +「刷新」主按钮；分页含前往页） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-task-todo-1440x1000.png` | `#view-sourcing-task-todo` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认 0 行空态（移动端；空态长标题换行） | 390×844 | `design/pages/screenshots/r5-batch5b/sourcing-task-todo-390x844.png` | `#view-sourcing-task-todo` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条 2 页，操作列 `—`） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-task-todo-sample-rows-1440x1000.png` | `#view-sourcing-task-todo` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5B 五页验收 **761/761 PASS**（1440×1000：253 项；1024×900：254 项；390×844：254 项；含每视口无 console error/warning/pageerror 与无外部请求断言）；同轮回归 **415/415 PASS**（46 个真实页面 × 1440/390 通用冒烟 + 5A/4B/4A/3/2A/2B 定向交互 + system-user + 消息 `#confirm-modal` 隔离 + foundation/design-demo）。三视口无页面级横向溢出、Logo 170×24、无 localStorage/sessionStorage/Cookie 写入。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/行操作/空态与 DEMO 切换/弹窗或 Drawer/校验/刷新/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | **无筛选表单**（DOM 无 `form[data-r5a-filter]`、无筛选卡）；页头唯一「刷新」（图标 `aria-hidden`）+ 空态主按钮「刷新」；**默认 0 行空态原文「当前没有分配给我或可认领的审批任务」逐字一致** + 说明「新任务到达后可刷新查看（DEMO 演示）」；计数「共 0 条（DEMO）」、页 meta「共 0 条（DEMO）」、10 条/页、页码 1 `aria-current`、上下页禁用、前往页输入 max=1；**10 列**表头保留；DEMO 切换 12 条 2 页（寻源方式 6 项、项目状态 审批中/评审中/已发布、操作列仅 `—` + title「数据态操作未采集（UNVERIFIED）」、无按钮）；前往页跳转；刷新（页头/空态）→ 回默认空态（第 1 页、示例行开关复位）+ Toast「示例反馈：已重新载入本地 DEMO 任务（不请求真实接口）」；离开重进恢复空态；无新增/认领/通过/驳回/详情/更多。三视口无页面级溢出、1024/390 表格仅容器滚动 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：无 filter form、空态原文逐字一致、刷新回默认空态+Toast、DEMO 12 条 10 列、操作列仅 —、含前往页 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「寻源审批待办」/右上唯一「刷新」/`data-perm="src:project:query"`；无 `form[data-r5a-filter]`；10 列全保留（办理人/提交时间/任务到达列不缺失）；默认 0 行空态标题「当前没有分配给我或可认领的审批任务」、说明、主操作「刷新」、共 0 条与含前往页分页；DEMO 切换 12 条 10 条/页 2 页，操作列仅 `—`、无任何按钮；刷新回空态/第 1 页 + 本地重载 Toast；离开重进恢复空态 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 无筛选、无新增/认领/审批/详情/更多与证据一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；页头刷新与空态刷新为同一动作；分页保留前往页；DEMO 示例行明确为候选数据；刷新为本地占位，真实刷新、分配规则与权限保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 默认空态↔示例行、分页/`aria-current`/前往页、页头与空态刷新；无认领/通过/驳回、无详情/更多；独立确认弹窗与消息页互不污染；键盘 focus-visible、计数 `aria-live`、表格 `caption`、空态 `role=status`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；10 列仅容器滚动、操作列 sticky 可达；长空态标题与分页自适应换行；Logo 170×24；本地 108 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5B；页头、空态、表格、分页样式一致；本页 3 张 `r5-batch5b/sourcing-task-todo-*.png` 存在且为 DEMO；18 张批次截图完整，无新增/覆盖；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实项目/负责人/办理人/审批意见；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；刷新不请求、不执行认领/审批/写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页 36/36（三视口各 12）；Batch 5B 五页独立验收 461/461（浏览器 453：1440×1000 153、1024×900 150、390×844 150；静态审计 8/8），0 失败；**46 个真实导航页三视口冒烟 138/138，逐页可打开、无 `real-placeholder` 命中、无缺页**；同轮回归 24/24（消息确认隔离、system-file「打开」、base-price 重进空态、5A/4A/4B 关键抽屉、design-demo/foundation）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 未发现功能、安全、可访问性或响应式缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/按钮/分页结构）；数据态 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/sourcing-task-todo.js` + `prototype/data/r5-batch5b/sourcing-task-todo-demo.js` + 共享 `r5-list-engine.js`（Batch 5B E1–E10 扩展）/ `r5-batch5b.css`；自测 761/761 PASS（见 §9.7）；独立 QA 461/461 通过（本页 36/36），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实刷新、任务分配/认领/审批规则、分页交互、旧 Loading/No-result/Error、其他角色权限与真实数据保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
