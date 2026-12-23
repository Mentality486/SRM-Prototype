# 页面级交付记录 · `sourcing-org`（战略寻源 / 采购组织）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5A（采购需求 + 战略寻源第一批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `sourcing-org` / 采购组织 |
| 所属模块 / 原菜单 | 战略寻源 / 战略寻源 > 采购组织（MENU_TREE 排序 2） |
| 原路由 / 组件 / 权限标识 | `/sourcing/org` · `sourcing/org/index` · `src:org:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「战略寻源 > 采购组织」→ `data-view="sourcing-org"` / `#view-sourcing-org` / `data-page-key="sourcing-org"`；导航 leaf id `sourcing-org` 的 `data-view-target` 由 `real-placeholder` 映射为 `sourcing-org`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 只读列表页（**无 H1 页头**观察；3 字段筛选 + **7 列** + `10条/页` 分页；默认 0 行空态「暂无数据」）+ B4「新增采购组织」弹窗（短 Modal 520px，D-16 5 字段：2 必填）；**无详情/无更多/数据态行内动作未采集（操作列 `—` 占位）** |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统 3 字段筛选（状态 2 项已采集）、7 列、按钮 搜索/重置/新增采购组织、空态「暂无数据」、分页 共 0 条 + 10条/页、新增采购组织弹窗 5 字段/默认值 `VERIFIED`（仅打开/取消）；**数据态与行内动作 0 行（§7 明示不可见）；截图见旧系统顶部红色错误提示「服务器内部错误」（采集时服务端异常）；新增提交、查询/分页交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 战略寻源表·采购组织行、§3 新增采购组织、§3c 状态选项；`raw/pages/sourcing-org-ex.txt`、`raw/v2/add-sourcing-org.txt`、`raw/v2/opts-sourcing-org.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/sourcing-org.png`（列表：0 行空态「暂无数据」；**页面顶部出现红色错误提示 toast「服务器内部错误」**——采集时出现服务端错误）；`screenshots/add-sourcing-org.png`（新增采购组织弹窗）；截图无数据行，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「采购组织」；面包屑「战略寻源>采购组织」；**列表无 H1 页头**；筛选单行：组织编码[input ph=组织编码]、组织名称[input ph=组织名称]、状态[select ph=全部；选项 启用/停用] + 「搜索」「重置」；「+ 新增采购组织」独立按钮条；表格 **7 列**：组织编码、组织名称、状态、审批人数、排序、备注、操作（1440 下 7 列全部可见，无列裁切）；首屏 **0 行**；表体居中空态「暂无数据」；分页「共 0 条 ‹ 1 › 10条/页」（含每页条数下拉，截图中**未见「前往」页输入**）；**页面顶部出现红色 toast「服务器内部错误」**（采集时服务端异常，页面仍显示空态）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增采购组织弹窗（仅打开后取消） | 标题「新增采购组织」，约 560px 单列：组织编码[input ph=留空自动生成]、`*组织名称`[input ph=组织名称]、`*显示顺序`[number 步进器，截图默认 1]、状态[radio 启用(默认)/停用]、备注[textarea]；底部「取消」「确定」（`VERIFIED` 5 字段/2 必填/控件/默认值/按钮；提交 `UNVERIFIED`） |
| 证据差异与限制 | 数据态不可见（0 行，§7 列 0 数据页）：数据行样式与行内操作（操作列按钮/详情/编辑/删除等）均 `UNVERIFIED`，不编造；旧页面截图顶部有「服务器内部错误」toast（服务端异常），与新 UI 错误态设计相关；分页截图为「共 0 条 ‹ 1 › 10条/页」，未见前往页输入（是否隐藏/省略未采集 → 统一化候选待确认）；审批人数列取值/来源未采集；`raw` filters 末项 `"[]"` 为残留（按 3 个有效筛选）；筛选主按钮「搜索」→ 按 D-01 统一「查询」；查询/分页/提交结果、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 战略寻源 > 采购组织；`/sourcing/org`；`src:org:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「采购组织」；面包屑「战略寻源>采购组织」；列表无 H1 页头 | 页面加载 | `sourcing-org.png` | `VERIFIED` |
| `F-03` | 筛选：组织编码 | 文本输入，ph=组织编码 | 筛选卡 | `sourcing-org-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：组织名称 | 文本输入，ph=组织名称 | 筛选卡 | `sourcing-org-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态 | 下拉 ph=全部；选项 启用/停用 | 筛选卡 | `opts-sourcing-org.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增采购组织入口 + 弹窗 | 「+ 新增采购组织」按钮条；弹窗 5 字段（2 必填：组织名称/显示顺序；组织编码 ph=留空自动生成；显示顺序 number 默认 1；状态 radio 启用/停用；备注 textarea）+ 取消/确定；仅打开/取消 | 按钮条 | `add-sourcing-org.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 7 列：组织编码、组织名称、状态、审批人数、排序、备注、操作（1440 全显） | 主内容区 | `sourcing-org-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-09` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」 | 表格区域 | 截图；`sourcing-org-ex.txt` | `VERIFIED`（文案/位置） |
| `F-10` | 数据态 + 行内操作 | 操作列存在；数据态行样式、状态下拉 Tag、审批人数/排序展示与行内动作均未采集 | 表格区/操作列 | §7；清单 cols | `UNVERIFIED`（不编造） |
| `F-11` | 分页 | 共 0 条、页码 1、`10条/页`（下拉）；截图中未见前往页输入 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 旧系统错误提示 | 截图中页面顶部红色错误 toast「服务器内部错误」（采集时服务端异常）；无持久错误区块/重试入口观察 | 页面顶部 | 截图 | 观察 `VERIFIED` / 触发条件 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `src:org:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 已观察空态与旧错误 toast；未观察 Loading/No-result/结构化 Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「采购组织」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 错误提示 | 页面顶部出现红色 toast「服务器内部错误」，但下方表格仍显示「暂无数据」与「共 0 条」——**错误态与空态未区分**，用户易误判为"没有组织"而非请求失败；错误 toast 短暂、无重试入口、无持久上下文 | 高 | `sourcing-org.png`（顶部红色 toast「服务器内部错误」+ 空态「暂无数据」） | 新 UI 明确区分 Error 态：`.state-error.notice-danger[role="alert"]` 区块（含失败说明「加载失败（示例），当前为本地静态演示，无真实请求」+ 重试按钮 `[data-r5a-action="demo-retry"]`），Error 时**不显示空态「暂无数据」与 共 0 条**；空态仅在成功无数据时显示（与 2A/2B 引擎状态语义一致） |
| `UX-02` | 无页头/筛选/空态 | 无 H1 页头，面包屑下直接筛选卡；「+ 新增采购组织」独立按钮条分离；空态为表体纯文字「暂无数据」无说明与行动引导；主按钮「搜索」与 D-01 不一致 | 低 | 截图 | `.page-head` H1「采购组织」+ 说明 + DEMO 徽标 + 主操作「新增采购组织」（设计补充）；结构化空态（图标 +「暂无数据」原文 + 说明 + 主按钮「新增采购组织」）；统一「查询」「重置」 |
| `UX-03` | 分页差异 | 截图中分页为「共 0 条 ‹ 1 › 10条/页」，未见「前往」页输入（同模块其他页有 前往页）；0 条时页码/翻页按钮状态未清晰弱化 | 低 | 截图 | 默认按截图渲染「共 0 条 ‹ 1 › 10条/页」（0 条时上/下页禁用、页码 1 禁用样式）；是否补「前往页」列为统一化候选待 owner 确认；DEMO 示例行开启时 12 条→2 页（10条/页） |
| `UX-04` | 新增弹窗 | 5 字段单列、标签右对齐；显示顺序为步进器默认 1 无说明；无错误摘要证据；状态 radio 默认启用 | 低 | `add-sourcing-org.png` | 按 D-16 短表单用 Modal 520px 单列 + 2 分组（基本信息 / 状态与备注）+ label 在上；显示顺序帮助「数值越小越靠前（DEMO 约定）」；错误摘要 + 首错聚焦 |
| `UX-05` | 数据态缺失（证据限制） | 0 行数据态不可见：状态列 Tag 配色（启用/停用）、审批人数与排序列展示格式、行内操作均未观察 | —（证据缺口） | §7 | 默认保持 0 行空态（对齐证据）；提供 DEMO-ONLY 示例行切换展示 7 列（状态 Tag：启用 `.tag-success` / 停用 `.tag-neutral`；审批人数/排序数字对齐）；示例行操作列仅 `—` 占位（`title` 未采集说明），不添加详情/编辑/删除/更多 |
| `UX-06` | 加载/状态覆盖 | 未观察 Loading/No-result（错误仅见 toast） | 低 | 截图；§7 | 复用 `.skeleton-table`/`.no-result`/`.state-error` + 重试示例 |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–4B 空态切换/空操作占位等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="sourcing-org" id="view-sourcing-org" data-page-key="sourcing-org" data-demo-view="true" hidden>`；面包屑「战略寻源 / 采购组织」；`data-perm="src:org:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SOURCING · ORGANIZATIONS`、H1「采购组织」、说明「采购组织档案与启停状态（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；右侧主操作「新增采购组织」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项；默认渲染「共 0 条 ‹ 1 › 10条/页」，无前往页按截图；示例行开启时为 12 条→2 页 + 前往页候选）。无详情、无更多。
### 9.4.2 筛选、7 列表格与空态
- 筛选：`[name="orgCode"]` input（label「组织编码」，ph=组织编码）、`[name="orgName"]` input（label「组织名称」，ph=组织名称）、`[name="status"]` select（全部 + 2 项原样：启用/停用）；查询/重置回第 1 页；Enter 提交。
- 7 列全保留、顺序不变：组织编码（等宽 mono 主文本，如 `DEMO_ORG_01`）、组织名称（主文本弹性截断 + `title`）、状态（Tag：启用 `.tag-success` / 停用 `.tag-neutral`；文字+圆点+颜色）、审批人数（数字居中/右对齐，DEMO 1–4）、排序（数字居中/右对齐，DEMO 1–12）、备注（弹性截断 + `title`，空 `-`）、操作（`.is-actions` 右对齐；**数据态行内动作未采集 → 示例行渲染 `—`** + `title="数据态操作未采集（UNVERIFIED）"`，不添加按钮）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 7 列保留可见，表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无采购组织，可点击下方按钮新增采购组织（DEMO 演示）」+ 主按钮「新增采购组织」（`[data-r5a-action="open-create"]`）；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ 页码 1（禁用）+ `10条/页`（无前往页，按截图；统一化候选待确认）。
- **DEMO 切换（候选，待 owner 确认）**：在空态与 12 条中性示例行间切换（`DEMO_ORG_01…12`、`示例采购组织 01…12`、状态 启用×10/停用×2、审批人数 1–4、排序 1–12、备注「示例备注（DEMO）」；10 条/页 → 2 页），仅本地状态、不写入；示例行操作列仅 `—` 占位。
- 状态（与旧系统错误/空态混淆问题对齐，UX-01）：Loading 骨架（不显示空态/共 0 条）/ Empty（仅成功无数据时「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error（`.state-error` 区块 + 重试按钮；**Error 态不叠加空态「暂无数据」**；重试仅切回本地 DEMO 列表/示例，不请求）。
### 9.4.3 新增采购组织弹窗（短 Modal 520px，D-16 5 字段）
- `#org-modal.modal[role="dialog"][aria-modal="true"][aria-labelledby="org-modal-title"][hidden]`，宽 `min(520px,100%)` 单列，body 内滚动；表单 `#org-form[data-r5a-form="sourcing-org"]`，2 组：**基本信息**：组织编码（input，ph=留空自动生成；帮助「留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。」）、`*组织名称`（input，ph=组织名称）、`*显示顺序`（number，min=0，step=1，默认 1；帮助「数值越小越靠前（DEMO 约定）。」）；**状态与备注**：状态 radio（启用[默认]/停用）、备注（textarea，rows=2；无计数证据，不加计数）。
- 校验与提交：2 项必填（组织名称/显示顺序）；编码自动生成/唯一性、名称唯一性未采集（`UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch5/sourcing-org-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5_DEMO['sourcing-org']）
window.SRM_R5_BATCH5_DEMO = window.SRM_R5_BATCH5_DEMO || {};
window.SRM_R5_BATCH5_DEMO['sourcing-org'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { status: [{ value: '', label: '全部' }, { value: '1', label: '启用' }, { value: '0', label: '停用' }] },
  rows: [ { id: 1, orgCode: 'DEMO_ORG_01', orgName: '示例采购组织 01', status: '1', statusLabel: '启用', approverCount: 2, sort: 1, remark: '示例备注（DEMO）', demo: true } /* …12 条；启用×10/停用×2；默认不显示 */ ],
  form: { statusOptions: [{ value: '1', label: '启用' }, { value: '0', label: '停用' }] },
  detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey：`procurement-req`、`procurement-pool`、`procurement-po`、`sourcing-project`、`sourcing-org`）；每页 worker 只写 `prototype/pages/sourcing-org.js` 与 `prototype/data/r5-batch5/sourcing-org-demo.js`。**不修改已提交记录/代码或任何 prototype 文件。**
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch5'`（优先 `window.SRM_R5_BATCH5_DEMO`，回退 4B/4A/2B/2A）。`E2`（P0）**默认空态 + 定制空态 + DEMO 示例行切换**（与 5A 其它页合并）：`startEmpty:true` + `emptyState:{inTable:true, icon, title:'暂无数据', desc, actionLabel:'新增采购组织', action:'open-create'}` + `demoRowsToggle:true`。`E3`（P0）**空操作占位** `emptyActionText:'—'`（`rowActions:[]`）。`E4`（P0）**错误/空态互斥**（强化现有引擎状态语义）：`state.mode='error'` 时隐藏 Empty 块 + 计数显示「加载失败（示例）」+ 分页元信息不显示「共 0 条」；Error 块含重试 `[data-r5a-action="demo-retry"]`（仅本地恢复，不请求）。`E5`（P1）**分页无前往页变体** `pagination:{pageSize:10, pageSizes:[10], hideJump:true}`（按截图仅 共 N 条 + 页码 + 10条/页；示例行 12 条→2 页；是否补前往页待确认）。`E6`（P2）`tagMaps`（`statusMap` 启用/停用）；`create.groups` 2 组 5 字段（Modal 520）。
- **本页 hooks**：根 `[data-r5a-page="sourcing-org"]`；筛选 `form[data-r5a-filter="sourcing-org"]`（`name="orgCode"|"orgName"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="sourcing-org"]`/`[data-r5a-tbody="sourcing-org"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]`）；分页 `nav[data-r5a-pagination="sourcing-org"]`（`[data-r5a-page]`、`[data-r5a-page-size]` 仅 10 选项；无 jump 节点按 `hideJump:true`）；状态 `[data-r5a-state="loading|empty|no-result|error"]`（Error 含 `[data-r5a-action="demo-retry"]`）；新增 `[data-r5a-action="open-create"]` → `#org-modal`/`#org-form`（字段 `#org-f-orgCode|orgName|sort|status|remark`）；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；**无 row-action 节点/无详情/无更多**。配置：`pageKey:'sourcing-org', prefix:'org', storeKey:'r5-batch5', breadcrumb:['战略寻源','采购组织'], perm:'src:org:list', filter, columns[7], tagMaps:{statusMap}, pagination:{pageSize:10, pageSizes:[10], hideJump:true}, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'新增采购组织', action:'open-create'}, demoRowsToggle:true, rowActions:[], emptyActionText:'—', moreMenu:null, create:{modalId:'org-modal', width:520, fields[5]}, detail:null, demoDataKey:'sourcing-org'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 7 列全显（与截图一致）；1024×900 列宽收紧 + 容器横向滚动兜底；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、空态块自适应、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Error 区块 `role="alert"` + 重试按钮可聚焦、Tag 文字+圆点+颜色、radio 使用 `fieldset`/`legend`、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」+ 页脚注说明「错误态与空态互斥（修复旧系统 toast 与『暂无数据』并存）」；组织编码/名称全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式与行内操作（DEMO 仅 `—` 占位）；审批人数取值/来源；状态 Tag 配色（启用/停用）；分页是否隐藏前往页；旧系统「服务器内部错误」的触发条件与是否有重试入口；编码自动生成/唯一性、名称唯一性；查询/分页/提交结果；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：默认 0 行空态 + DEMO 示例行切换（12 条）；操作列 `—` 占位（无详情/编辑/删除/更多）；短 Modal 520px 与 2 分组；分页默认不渲染前往页（按截图）或统一补前往页；Error 态用 `.state-error` + 重试且不叠加「暂无数据」。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 战略寻源 > 采购组织；`/sourcing/org`；`src:org:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-sourcing-org`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「采购组织」；面包屑「战略寻源>采购组织」；无 H1 | 标题/面包屑 | `.page-head` H1「采购组织」+ 说明 + DEMO 徽标；面包屑「战略寻源 / 采购组织」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-02） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：组织编码 input（ph=组织编码） | 关键字筛选 | `input[name="orgCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：组织名称 input（ph=组织名称） | 关键字筛选 | `input[name="orgName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态下拉（启用/停用） | 枚举筛选 | `select[name="status"]`（全部 + 2 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 「+ 新增采购组织」→ 5 字段弹窗 | 新增采购组织 | `#org-modal`（520px 单列 2 分组）；5 字段一一对应 | 2 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/必填/控件/默认；短 Modal + 分组（UX-04） | 覆盖 5/5 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 7 列（1440 全显） | 列表展示 | `.data-table[data-r5a-table="sourcing-org"]` 7 列 + 容器滚动兜底 | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序 | 覆盖 7/7 | `VERIFIED` 列清单 |
| `F-09` | 空态「暂无数据」 | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「新增采购组织」） | 点击主按钮打开 `#org-modal` | 保留原文案 + 结构化空态（UX-02） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-10` | 数据态 + 操作列（未采集） | 数据行/行操作 | 示例行（状态 Tag + 审批人数/排序数值）+ 操作列 `—` 占位 | 不添加详情/编辑/删除/更多 | 不编造未采集动作（UX-05） | 覆盖（占位） | `UNVERIFIED` |
| `F-11` | 分页（共 0 条 ‹ 1 › 10条/页；无前往页） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用 + `10条/页`；示例行 12 条→2 页；`hideJump:true`） | 本地分页；筛选回页 1 | 保留结构；前往页缺失按证据（统一化候选，UX-03） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 旧系统顶部错误 toast「服务器内部错误」+ 空态并存 | 错误提示 | `.state-error` 区块 + 重试按钮；**Error 态不显示「暂无数据」/共 0 条** | 仅本地示例状态切换，不请求 | 修复错误态与空态混淆（UX-01） | 覆盖 | 观察 `VERIFIED` / 触发 `UNVERIFIED` |
| `F-13` | 权限 `src:org:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 已观察空态与错误 toast；未观察 Loading/No-result | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 观察 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-15` | 顶部多页签「采购组织」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-org-1440x1000.png` | `#view-sourcing-org` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch5/sourcing-org-390x844.png` | `#view-sourcing-org` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · Error 态（隐藏空态/共 0 条 + demo-retry） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-org-error-1440x1000.png` | `#view-sourcing-org` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条 2 页，无前往页） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-org-sample-rows-1440x1000.png` | `#view-sourcing-org` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增采购组织 Modal（520px，5 字段） | 1440×1000 | `design/pages/screenshots/r5-batch5/sourcing-org-add-modal-1440x1000.png` | `#view-sourcing-org` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5A 五页验收 **357/357 PASS**（每视口 119 项：1440×1000 / 1024×900 / 390×844；其中 procurement-req 31、procurement-pool 22、procurement-po 23、sourcing-project 22、sourcing-org 21）；同轮回归 **210/210 PASS**（每视口 70 项：Batch 4B 5 页 + Batch 4A 5 页 + Batch 3 7 页 + Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + 剩余真实占位（sourcing-method））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选（含日期范围/禁用项）/列可达/行操作/明细子表/详情或 Tab/校验/确认/刷新/错误态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 3 字段筛选（组织编码/组织名称/状态 启用·停用 原样）；**7 列全部可见**；**默认 0 行空态**（7 表头保留 +「暂无数据」+ 说明 +「新增采购组织」CTA，共 0 条、计数/分页「‹1›」`10 条/页`、**无前往页 `hideJump:true`**）；DEMO 切换 12 条 2 页（启用×10/停用×2，审批人数/排序数值，操作列仅 `—` 占位）；**Error/Empty 互斥**：工具栏「错误态示例」→ `.state-error` 显示（role=alert），空态「暂无数据」与表格隐藏、计数/页 meta 显示「加载失败（示例）」不再显示共 0 条，「重试示例」为 `[data-r5a-action="demo-retry"]` 本地恢复（不请求）；**新增采购组织 Modal 520px** 5 字段 2 组 2 必填（组织编码留空自动生成帮助、*组织名称、*显示顺序 number 默认 1、状态 radio 启用/停用 default 启用、备注）；空提交报 orgName（排序默认满足）、清空排序报 sort，有效提交仅关闭 + Toast；状态 启用/停用筛选 10/2 条；离开重进恢复空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：无前往页 hideJump、Error 态隐藏空态/共 0 条且 demo-retry 本地恢复、7 列全显、操作列 —、新增 5 字段 2 必填、重进空态 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「采购组织」/「新增采购组织」/`data-perm="src:org:list"`/`.page-head`；3 字段筛选（组织编码/名称/状态 全部·启用·停用）+ 查询/重置；7 列全显；默认 0 行空态（表头保留 +「暂无数据」+ 主按钮 + 共 0 条 + 第 1/1 页·10 条/页，无前往页）；DEMO 切换 12 条（启用 10/停用 2）10/页 2 页，操作列仅 `—`；Error 态显示 `.state-error`/重试并与空态、表格、共 0 条互斥；新增 520px Modal 5 字段（组织名称/显示顺序必填、编码留空自动生成 placeholder、显示顺序默认 1、状态 radio 启用/停用、备注 0/500）；空提交错误摘要/首错聚焦、合法提交仅 Toast 不写列表 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列、筛选、分页、空态与 §9.1–§9.5 一致；`data-perm` 仅元数据、不隐藏入口（D-14）；操作列不编造未采集动作；状态仅启用/停用原样；默认始终空态、离开重进恢复；编码自动生成/唯一性、Error 重试恢复均明确为 DEMO 占位并标 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | D-01 查询/重置、Enter/No-result；分页/页码/`aria-current`、无前往页；空态↔DEMO 12 行、重进恢复；Error `role=alert` + 本地重试；Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；必填校验、错误摘要、首错聚焦；确认类与消息/用户页隔离；focus-visible、计数 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；筛选与 7 列表格自适应，表格仅容器滚动；520px Modal 在桌面按设定宽度、390 为 366px；Logo 170×24；本地 97 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5A；页头、空态、Error 态与短 Modal 样式一致；本页 5 张 `r5-batch5/sourcing-org-*.png` 均存在且为 DEMO，26 张批次截图完整；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实组织/审批人数/人员数据；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；重试/切换/提交均不真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 90/90 通过（主套件 78 + 专项补充 12，三视口）；Batch 5A 五页独立验收 724/724 通过（浏览器 718 项：1440×1000 240、1024×900 239、390×844 239；静态审计 6/6），0 失败；同轮回归 135/135、确认模态隔离 15/15 通过（含 Batch 4B/4A/3/2A/2B/2.1、消息、design-demo 与剩余真实占位）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 非阻断文档偏差：§9.0 页面模式保留“无 H1 页头”旧观察，§9.4.1 与实现为 `.page-head` H1「采购组织」；不影响功能与设计验收，建议后续统一措辞 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/筛选/分页/新增弹窗结构；旧截图错误 toast 观察）；数据态 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/sourcing-org.js` + `prototype/data/r5-batch5/sourcing-org-demo.js` + 共享 `r5-list-engine.js`（Batch 5A E1–E14 扩展）/ `r5-batch5.css`；自测 357/357 PASS（见 §9.7）；独立 QA 724/724 通过（本页 90/90），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；编码自动生成/唯一性、名称唯一性、审批人数来源、真实查询/分页/提交、旧 Loading/No-result/Error 与权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
