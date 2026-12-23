# 页面级交付记录 · `system-coderule`（系统管理 / 编码规则）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2A（标准列表/配置页批量设计）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-coderule` / 编码规则 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 编码规则 |
| 原路由 / 组件 / 权限标识 | `/system/coderule` · `system/coderule/index` · `system:coderule:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 编码规则」→ `data-view="system-coderule"` / `#view-system-coderule` / `data-page-key="system-coderule"`；导航项 `data-view-target` 由 `real-placeholder` 映射为 `system-coderule`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（筛选 + 9 列表格 + 分页，宽表容器滚动）+ B4 新增表单（宽 Modal 800px，D-16 8 字段中等表单）+ 试取号只读提示 dialog；无详情抽屉/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统列表 9 列、2 个文本筛选、行操作（含试取号入口）、新增弹窗 8 字段与选项 `VERIFIED`；试取号行为/结果、查询/编辑/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·编码规则行、§3 新增编码规则；`raw/pages/system-coderule-ex.txt`、`raw/v2/add-system-coderule.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-coderule.png`（列表，10 行；**1440 宽度下操作列右侧被截断**，仅见「编辑」与部分「试取号」，「删除」不可见且无可见横向滚动提示）、`screenshots/add-system-coderule.png`（新增弹窗，2 列）；截图含真实规则编码/名称/单号样式/当前序号/备注，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 标题「编码规则」；面包屑「系统管理>编码规则」；筛选：规则名称[input ph=规则名称]、规则编码[input ph=规则编码]；按钮「搜索」「重置」；「+ 新增规则」独立按钮条；表格 9 列：ID、规则编码、规则名称、单号样式、重置策略、当前序号、状态、备注、操作；首屏 10 行；单号样式为等宽蓝色样式串（如 `XXyyyyMMdd9999` 形态，非独立入口证据）；重置策略显示「按日重置/按月重置/按年重置/永不重置」；当前序号为数字；状态 Tag「正常」（绿色描边）；行内「编辑」（蓝）「试取号」（蓝）「删除」（红，截图被截断）；分页「共 33 条 1 2 3 4 前往 页」（**无每页条数选择**）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增编码规则弹窗（仅打开后取消） | 标题「新增编码规则」；8 字段：`*规则编码`[input ph=如 PR]、`*规则名称`[input ph=如 采购申请]、单号前缀[input ph=如 PR-]、日期格式[select，截图仅见选项 yyyyMMdd]、`*序号位数`[number 步进器，截图默认 4]、重置策略[radio 永不/按年/按月/按日，截图默认 按日]、状态[radio 正常(默认)/停用]、备注[textarea]；底部「取消」「确定」；2 列布局（约 640px 宽），标签右对齐（`VERIFIED` 字段/必填/控件/选项/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | `raw/pages/system-coderule-ex.txt` 记录 rows=0，与 `FUNCTION_INVENTORY.md` 最终记录（首屏 10 行/共 33 条/4 页/标签 正常）不一致，以最终记录为准（raw 为加载时刻快照）；raw filters 末项 `"[]"` 为残留；日期格式仅采集到 `yyyyMMdd`（其他选项 `UNVERIFIED`，不臆造）；试取号点击行为/结果未采集（`UNVERIFIED`）；编辑/删除/查询/分页/提交结果、Loading/Empty/Error 未采集（`UNVERIFIED`）；不抄录真实规则数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 编码规则；`/system/coderule`；`system:coderule:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「编码规则」；面包屑「系统管理>编码规则」 | 页面加载 | `system-coderule.png` | `VERIFIED` |
| `F-03` | 筛选：规则名称 | 文本输入，ph=规则名称 | 筛选卡 | `system-coderule-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：规则编码 | 文本输入，ph=规则编码 | 筛选卡 | `system-coderule-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 新增入口 | 「+ 新增规则」独立按钮条 | 表格上方 | `system-coderule.png` | `VERIFIED` |
| `F-07` | 新增规则弹窗 | 8 字段（3 项必填：规则编码/规则名称/序号位数；日期格式 select；重置策略/状态 radio；序号位数 number）+ 取消/确定；仅打开/取消 | 「新增规则」 | `add-system-coderule.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 9 列：ID、规则编码、规则名称、单号样式、重置策略、当前序号、状态、备注、操作 | 主内容区 | `system-coderule-ex.txt` | `VERIFIED` |
| `F-09` | 状态标签 | 状态列 Tag「正常」 | 状态列 | `system-coderule.png` | `VERIFIED`（已观察） |
| `F-10` | 行内操作 | 编辑、试取号、删除（均未点击；截图 1440 下删除被截断） | 操作列 | `FUNCTION_INVENTORY.md`；`system-coderule.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-11` | 试取号 | 行内「试取号」入口；用途推测为预览/生成下一个单号，但真实行为与结果未采集 | 操作列 | `FUNCTION_INVENTORY.md`；`system-coderule.png` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-12` | 分页 | 共 33 条、4 页、上一页/下一页、前往页；无每页条数选择 | 表格底部 | `system-coderule.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `system:coderule:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「编码规则」；手风琴侧栏 | 全局框架 | `system-coderule.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表/操作列 | 1440 宽度下 9 列表格右侧被截断：操作列仅见「编辑」与被截断的「试取号」，「删除」完全不可见，且无可见横向滚动提示 | 高 | `system-coderule.png` | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；短列定宽、长列弹性截断；操作列紧凑不换行（可 sticky right，候选）；保证 3 个动作在 1440 全显、390 容器滚动可达 |
| `UX-02` | 重置策略文案 | 列表显示「按日重置/按月重置/按年重置/永不重置」，新增弹窗选项为「永不/按年/按月/按日」，同一概念两套文案，检索/理解易混淆 | 中 | `system-coderule.png`；`add-system-coderule.png` | 保留两套已采集文案：数据层存 `resetPolicy` 代码 + `resetPolicyLabel` 列表展示；映射表写入 DEMO，不修改原始选项文本；表单选项原样 |
| `UX-03` | 页面分区 | 筛选卡、「+ 新增规则」独立按钮条、表格卡三段分离；无页面标题区 | 中 | `system-coderule.png` | `.page-head`（H1+说明+DEMO 徽标+主操作「新增规则」）；筛选与表格同列节奏，去掉独立按钮条 |
| `UX-04` | 筛选按钮 | 主按钮文案「搜索」与其他页「查询」不一致 | 低 | `system-coderule.png` | 依 D-01 统一「查询」「重置」 |
| `UX-05` | 单号样式/密度/行操作 | 单号样式为蓝色等宽样式（易被误认为链接）；9 列信息密度高、备注列宽被压缩；编辑/试取号/删除三动作紧密并排，语义主要靠颜色 | 中 | `system-coderule.png` | 单号样式用非交互等宽代码样式（`.code-text`，不标链接）；备注截断 + `title`；试取号用 info/次级语义、删除 danger、编辑普通 link，文字+颜色双通道 |
| `UX-06` | 新增弹窗 | 8 字段 2 列单区排列无分组；日期格式仅见 `yyyyMMdd` 一个选项，重置策略/序号位数无说明；标签右对齐 | 低 | `add-system-coderule.png` | 宽 Modal 800px + 3 组（规则标识 / 生成格式 / 重置与状态）+ label 在上；日期格式仅呈现已采集 `yyyyMMdd`（其他选项 `UNVERIFIED`，不臆造）；错误摘要 |
| `UX-07` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）

> 全部数据为 DEMO；无 API/localStorage/真实写入；共享列表页引擎与页面模块契约见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-coderule" id="view-system-coderule" data-page-key="system-coderule" data-demo-view="true" hidden>`；面包屑「系统管理 / 编码规则」；`data-perm="system:coderule:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · CODE RULES`、H1「编码规则」、说明「业务单号编码规则、重置策略与当前序号配置（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增规则」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（规则名称/规则编码 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（固定 10 条/页，**无每页条数下拉**）。无详情抽屉、无更多菜单。

### 9.4.2 筛选与表格（9 列宽表）
- 筛选：`[name="ruleName"]` input（label「规则名称」，ph=规则名称）、`[name="ruleCode"]` input（label「规则编码」，ph=规则编码）；文本包含匹配；查询/重置回第 1 页；Enter 提交。
- 9 列全保留、顺序不变：ID（muted 等宽，定宽）、规则编码（等宽 mono，定宽不换行）、规则名称（弹性）、单号样式（等宽 `.code-text`，不标链接、不换行、可截断 + `title`）、重置策略（文本：`按日重置/按月重置/按年重置/永不重置`，定宽不换行）、当前序号（数字等宽，右对齐，定宽）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、备注（弹性截断 + `title`）、操作（`.is-actions` 右对齐，3 个紧凑 `.link-btn` 不换行）。
- 行操作：`编辑`（`.link-btn`，`[data-r5a-row-action="edit"]`）、`试取号`（`.link-btn`，info 语义候选，`testNumber`）、`删除`（`.link-btn--danger`，`delete`）；1440 宽度下 9 列 + 操作列应完整可见或仅容器内滚动，**操作列不得被页面右边缘裁切**（修复 UX-01；`.table-scroll` 可聚焦 + 边缘阴影 + sticky 操作列候选）。
- DEMO：12 条中性记录（规则编码 `DEMO_RULE_01…12`、名称 `示例规则 01…12`、单号样式 `DEMOyyyyMMdd9999`/`DEMOyyyyMM999`/`DEMOyyyy9999`/`DEMO9999`、重置策略 按日重置×5/按月重置×3/按年重置×2/永不重置×2、当前序号 0–25 的中性数字、状态 正常×10/停用×2、备注「示例备注（DEMO）」）；10 条/页 → 2 页（原页 33 条 4 页，DEMO 扩充仅用于演示分页）；分页「共 N 条（DEMO）」+ 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。

### 9.4.3 新增规则弹窗（宽 Modal 800px，D-16 8 字段）
- `#coderule-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="coderule-modal-title"][hidden]`，宽 `min(800px,100%)`，body 内滚动；触发 `data-r5a-action="open-create"`。
- 表单 `#coderule-form[data-r5a-form="system-coderule"]`，2 列网格（窄屏 1 列）+ 3 组：**规则标识**：`*规则编码`（input，ph=如 PR）、`*规则名称`（input，ph=如 采购申请）；**生成格式**：单号前缀（input，ph=如 PR-）、日期格式（select，仅已采集选项 `yyyyMMdd`（默认），其他选项 `UNVERIFIED` 不臆造）、`*序号位数`（number，min=1，step=1，DEMO 默认 4）；**重置与状态**：重置策略（radio 永不/按年/按月/按日，默认 按日）、状态（radio 正常[默认]/停用）；**备注**（textarea 整行）。
- 校验与提交：3 项必填（规则编码/规则名称/序号位数）；规则编码格式/唯一性、序号位数范围上限未采集（`UNVERIFIED`），仅必填 + 通用长度/最小值示例；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；底部取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。

### 9.4.4 试取号 / 编辑 / 删除（安全占位）
- **试取号**：入口保留（证据存在，行为/结果 `UNVERIFIED`）→ `#coderule-test-modal` 只读提示 dialog：标题「试取号（未采集）」，说明「旧系统试取号的实际规则与返回结果未采集（UNVERIFIED）；本原型仅保留入口演示，不生成示例单号、不写入序号。」按钮「知道了」，焦点返回触发按钮。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#coderule-note-modal` 只读提示「编辑编码规则（未采集）」，按钮「知道了」；不复用新增弹窗冒充编辑。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除编码规则（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；取消/Esc/遮罩不改数据。

### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2a/system-coderule-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2A_DEMO['system-coderule']）
window.SRM_R5_BATCH2A_DEMO = window.SRM_R5_BATCH2A_DEMO || {};
window.SRM_R5_BATCH2A_DEMO['system-coderule'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: null, // 两个文本筛选；无下拉选项
  rows: [ { id: 1, ruleCode: 'DEMO_RULE_01', ruleName: '示例规则 01', serialStyle: 'DEMOyyyyMMdd9999', resetPolicy: 'day', resetPolicyLabel: '按日重置', currentSeq: 2, status: '0', remark: '示例备注（DEMO）', demo: true } /* …02–12 */ ],
  form: { dateFormats: [{ value: 'yyyyMMdd', label: 'yyyyMMdd' }], resetPolicies: [{ value: 'never', label: '永不' }, { value: 'year', label: '按年' }, { value: 'month', label: '按月' }, { value: 'day', label: '按日' }], statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: null, moreMenu: null
});
```

### 9.4.6 共享引擎与页面模块契约
- **分工（并行无冲突）**：（采用独立 `r5a` 命名空间，避免与 Batch 1 全局 `[data-r5-*]` 选择器及 system-user 的 `data-r5-user-*` 冲突）Prototyper lead 维护 `prototype/pages/r5-list-engine.js`（`window.SRM_R5ListEngine.register(config)/has/mount`，生成 DOM + 事件委托 + 筛选/分页/状态/表单校验/只读提示/确认）、`prototype/styles/r5-batch2a.css`、`prototype/index.html`（8 个空视图容器 + 脚本标签）与 `prototype/app.js`（8 个 pageKey 导航目标映射 + 通用路由分支；现有 `system-user` 逻辑不动）。每页 worker 只写自己的 `prototype/pages/system-coderule.js` 与 `prototype/data/r5-batch2a/system-coderule-demo.js`。
- **本页契约**：根 `[data-r5a-page="system-coderule"]`；筛选 `form[data-r5a-filter="system-coderule"]`（`name="ruleName"|"ruleCode"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="system-coderule"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-coderule"]`/`[data-r5a-tbody="system-coderule"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="system-coderule"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`，无 page-size）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="edit"|"testNumber"|"delete"][data-row-id]`；新增 `[data-r5a-action="open-create"]` → `#coderule-modal`/`#coderule-form`（字段 `#coderule-f-ruleCode|ruleName|prefix|dateFormat|serialLength|resetPolicy|status|remark`）；提示 `#coderule-note-modal`（编辑）、`#coderule-test-modal`（试取号）；确认 `#r5a-confirm-modal`（引擎自有，关闭复位）；无 drawer/more。配置：`pageKey, prefix:'coderule', breadcrumb:['系统管理','编码规则'], perm:'system:coderule:list', filter, columns[9], statusMap, pagination:{pageSize:10, pageSizes:null}, rowActions:['edit','testNumber','delete'], moreMenu:null, create:{modalId:'coderule-modal', width:800, fields[8]}, detail:null, noteDialogs:['testNumber','edit'], demoDataKey:'system-coderule'`。

### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列 + 操作列完整可达（不裁切，必要时容器滚动 + 阴影）；1024×900 容器横向滚动、操作列 sticky 候选；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动（可聚焦）、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+圆点、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」；单号样式/规则编码全为 `DEMO` 中性串，不出现真实规则数据。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。

### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：试取号行为/返回结果/是否写入序号；日期格式其他选项；查询/分页/重置结果；编辑表单与回填；删除确认/结果；新增提交校验/成功失败反馈；规则编码格式/唯一性、序号位数上限；其他角色权限；真实数据值。待 owner 确认（不阻塞）：1440 下操作列采用「列宽压缩全显」还是「sticky 操作列 + 容器滚动」；试取号只读提示方式；宽 Modal 800px 与 3 分组；12 条 DEMO 分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 编码规则；`/system/coderule`；`system:coderule:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-coderule`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「编码规则」；面包屑「系统管理>编码规则」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化（UX-03） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：规则名称 input（ph=规则名称） | 关键字筛选 | `input[name="ruleName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：规则编码 input（ph=规则编码） | 关键字筛选 | `input[name="ruleCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 「+ 新增规则」独立按钮条 | 打开新增弹窗 | 页头 `.btn-primary`「新增规则」 | 打开 `#coderule-modal` | 优化：入口并入页头 | 覆盖 | `VERIFIED` |
| `F-07` | 新增规则弹窗 8 字段/日期格式 select/重置策略与状态 radio/取消/确定 | 创建规则 | `#coderule-modal`（800px，2 列 3 分组）；8 字段与选项一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/选项语义；宽 Modal + 分组（UX-06） | 覆盖 8/8 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 9 列 | 列表展示 | `.data-table[data-r5a-table="system-coderule"]` 9 列 + 容器滚动 | 12 条 DEMO 渲染；操作列不裁切 | 保留列/顺序；修复宽表裁切（UX-01） | 覆盖 9/9 | `VERIFIED` |
| `F-09` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 状态渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-10` | 行内 编辑/试取号/删除 | 行操作 | `.link-btn` 编辑、`.link-btn` 试取号、`.link-btn--danger` 删除 | 编辑→只读提示 Modal；试取号→只读提示 dialog；删除→确认 Modal + 本地 DEMO 移除；不真实写入 | 保留全部动作 + 视觉区分（UX-05） | 覆盖 3/3 | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-11` | 行内「试取号」 | 未知读取/生成动作（未采集） | `[data-r5a-row-action="testNumber"]` → `#coderule-test-modal` | 仅只读说明「未采集」，不生成单号/不改序号 | 保留入口 + 安全占位，不编造结果 | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-12` | 分页（共 33 条/4 页/无条数选择/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；无每页条数下拉） | 本地分页；筛选回页 1 | 保留结构（含无条数选择） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限 `system:coderule:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-15` | 顶部多页签「编码规则」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-coderule-1440x1000.png` | `#view-system-coderule` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2a/system-coderule-390x844.png` | `#view-system-coderule` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-coderule-test-number-1440x1000.png` | `#view-system-coderule` 弹窗/抽屉/菜单 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2A 八页验收 **885/885 PASS**（每视口 295 项；1440×1000 / 1024×900 / 390×844 全通过；含 QA 修复后新增的必填行为断言）；同轮 Batch 1 回归 **195/195 PASS**、Batch 2.1 用户管理回归 **163/163 PASS**。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗/校验/焦点/行操作/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 9 列宽表；规则名称+规则编码筛选；操作列 3 动作（编辑/试取号/删除）sticky 可达不裁切；试取号 → `#coderule-test-modal` 只读「试取号（未采集）」提示，不生成单号/不改序号；800px 新增规则 8 字段/3 分组（日期格式仅 `yyyyMMdd`，重置策略 永不/按年/按月/按日）；编辑只读提示/删除独立确认本地移除；无条数下拉。；三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：9 列 3 动作可达、试取号只读提示、日期格式仅 yyyyMMdd、无条数下拉 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:coderule:list"`；9 列宽表；操作列 编辑/试取号/删除 3 动作在 1440 可达不裁切（sticky + 容器滚动）；试取号只读 Modal `#coderule-test-modal` 不生成单号/不改序号；800px 新增规则 8 字段/3 分组（*规则编码/*规则名称/单号前缀/日期格式 select 仅 yyyyMMdd/序号位数* number/重置策略 radio 永不/按年/按月/按日/状态 radio/备注）；重置策略列表与表单映射；编辑/删除安全占位；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；三视口实测行操作 Modal 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 32 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2A 设计；本页 §9.6 截图全部存在且为 DEMO 数据；25 张 r5-batch2a 截图均为 DEMO（重拍的 role 权限树弹窗已显示 `*`）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/人员/电话/信用代码/账号等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 147/147 通过（三视口）；首轮独立 QA 1203 项：1188 通过、3 页必填缺陷（15 失败）；修复后独立复核 1242/1242 通过（本页 147 + 公共/隔离 63）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎必填/radio 校验改动后本页回归 147/147 通过；文档“4 项必填”笔误已更正为 3 项；三视口通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/system-coderule.js` + `prototype/data/r5-batch2a/system-coderule-demo.js` + 共享 `r5-list-engine.js` / `r5-batch2a.css`；自测 885/885 PASS（见 §9.7）；独立 QA 首轮 1203 项（1188 通过/3 页必填缺陷）→ 修复后独立复核 1242/1242 通过（本页 147/147），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
