# 页面级交付记录 · `supplier-classify`（供应商管理 / 分类分级）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4B（供应商管理第二批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-classify` / 分类分级 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 分类分级（MENU_TREE 排序 6） |
| 原路由 / 组件 / 权限标识 | `/supplier/classify` · `supplier/classify/index` · `sup:classify:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 分类分级」→ `data-view="supplier-classify"` / `#view-supplier-classify` / `data-page-key="supplier-classify"`；导航 leaf id `supplier-classify` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-classify`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 只读流水列表页（2 字段筛选 + **7 列** + `10条/页` 分页；**无操作列/无行内动作**）+ B4「分类分级调整」弹窗（宽 Modal 800px，D-16 10 字段中等表单：`3 组「当前 X」只读对照 + radio + 原因`） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 2 字段筛选（调整类型 5 项已采集）、7 列（无操作列）、按钮 搜索/重置/分类分级调整、空态「暂无数据」、分页 共 0 条、分类分级调整弹窗 10 字段/只读对照/radio/placeholder `VERIFIED`（仅打开/取消）；**数据态与行内动作无证据（0 行）；当前 X 联动、提交/拒绝、筛选/分页交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·分类分级行、§3 分类分级调整、§3c 调整类型选项；`raw/pages/supplier-classify-ex.txt`、`raw/v2/add-supplier-classify.txt`、`raw/v2/opts-supplier-classify.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-classify.png`（列表：0 行空态「暂无数据」；1440 下单行筛选卡 + 「分类分级调整」按钮条 + 表格，最后一列「调整时间」在右边缘被裁切仅见「调」）、`add-supplier-classify.png`（分类分级调整弹窗）；截图含真实供应商选项，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「分类分级」；面包屑「供应商管理>分类分级」；**列表无 H1 页头**；筛选单行：供应商[select ph=全部供应商；91 项真实供应商名，不抄录]、调整类型[select ph=全部；选项 分类/等级/风险等级/重点标识/战略标识] + 「搜索」「重置」；「分类分级调整」蓝色主按钮（带编辑图标）位于筛选卡下方独立按钮条；表格 **7 列**：供应商、调整类型、调整前、调整后、调整原因、调整人、调整时间（**无 ID 列、无「操作」列/无行内动作**）；**1440 下最后一列「调整时间」被右边缘裁切**（仅见「调」字），无可见横向滚动提示；首屏 **0 行**；表体居中空态「暂无数据」；分页「共 0 条 10条/页 1 前往 页」（含每页条数下拉）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 分类分级调整弹窗（仅打开后取消） | 标题「分类分级调整」，约 680px 2 列：`*供应商`[select 整行，ph=选择供应商]；对照行：供应商分类[select ph=选择分类] + **当前分类[other，只读显示 `-`]**；供应商等级[select ph=选择等级] + **当前等级[other，只读 `-`]**；风险等级[select ph=选择风险等级] + **当前风险等级[other，只读 `-`]**；重点供应商[radio 是/否，默认 否] + 战略供应商[radio 是/否，默认 否]；调整原因[textarea 整行，ph=「说明本次调整依据（仅变化的项会写入调整流水）」，0 / 500]；底部「取消」「确定」（`VERIFIED` 10 字段/1 必填/控件/默认值/placeholder/按钮；提交 `UNVERIFIED`） |
| 证据差异与限制 | 分类分级/等级/风险等级 三个 select 的候选选项未采集（DEMO 占位标 `UNVERIFIED`）；「当前分类/当前等级/当前风险等级」为 `[other]` 只读字段，截图中均为 `-`，**与供应商选择的联动行为未采集（`UNVERIFIED`）**；placeholder「仅变化的项会写入调整流水」为界面规则文案（`VERIFIED` 文本），真实写入规则/流水字段未采集；列表 0 行 → 数据态与行内动作（清单列无操作列，无详情/编辑/删除证据）`UNVERIFIED`；筛选主按钮「搜索」→ 按 D-01 统一「查询」；`raw` filters 末项 `"[]"` 为残留（按 2 个有效筛选）；查询/分页/提交结果、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 分类分级；`/supplier/classify`；`sup:classify:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「分类分级」；面包屑「供应商管理>分类分级」；列表无 H1 页头 | 页面加载 | `supplier-classify.png` | `VERIFIED` |
| `F-03` | 筛选：供应商 | 下拉 ph=全部供应商（91 项真实供应商名，不抄录） | 筛选卡 | `opts-supplier-classify.txt`；截图 | `VERIFIED` 形态 / 选项不抄录 |
| `F-04` | 筛选：调整类型 | 下拉 ph=全部；选项 分类/等级/风险等级/重点标识/战略标识 | 筛选卡 | `opts-supplier-classify.txt` | `VERIFIED` 选项 |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 分类分级调整入口 | 「分类分级调整」按钮（独立按钮条，带编辑图标） | 按钮条 | 截图 | `VERIFIED` |
| `F-07` | 分类分级调整弹窗 | 10 字段：*供应商、供应商分类、当前分类[只读]、供应商等级、当前等级[只读]、风险等级、当前风险等级[只读]、重点供应商 radio、战略供应商 radio、调整原因 textarea 0/500（ph=「说明本次调整依据（仅变化的项会写入调整流水）」）+ 取消/确定；仅打开/取消 | 「分类分级调整」 | `add-supplier-classify.png`；§3 | `VERIFIED` 结构 / 提交与联动 `UNVERIFIED` |
| `F-08` | 表格列 | 7 列（无 ID）：供应商、调整类型、调整前、调整后、调整原因、调整人、调整时间（无操作列） | 主内容区 | `supplier-classify-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-09` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」，分页 共 0 条 | 表格区域 | 截图；`supplier-classify-ex.txt` | `VERIFIED`（文案/位置） |
| `F-10` | 数据态表格行 | 数据行渲染（调整前/调整后差异、调整类型 Tag 等） | 表格区域 | §7（0 数据页仅空态） | `UNVERIFIED` |
| `F-11` | 行内操作/详情 | 无操作列、无详情入口证据（清单 cols 7 列不含操作） | — | `supplier-classify-ex.txt` | 无证据（不添加） |
| `F-12` | 分页 | 共 0 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `sup:classify:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「分类分级」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 7 列表格在 1440 下最后一列「调整时间」被右边缘裁切（仅见「调」字），无可见横向滚动提示；调整时间默认不可读全 | 高 | 截图（可见列 vs DOM 7 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；7 列保留、保证全部可达，390 下仅容器滚动（无操作列，无需 sticky 操作列） |
| `UX-02` | 入口与页面层级 | 无 H1 页头/说明，面包屑下直接筛选卡；「分类分级调整」入口仅在独立按钮条（空态时表格内无引导） | 中 | 截图 | `.page-head` H1「分类分级」+ 说明 + DEMO 徽标 + 主操作「分类分级调整」（设计补充）；空态主操作亦为「分类分级调整」（打开同一 Dialog）；去掉独立按钮条 |
| `UX-03` | 调整前/调整后对照 | 列表「调整前」「调整后」为两列并列纯文本，无前后差异视觉强调；数据态不可见 | 中 | 列清单；§7 | 保留两列：调整前 muted 文本 → 调整后强调（success/加粗）；加箭头 `→` 装饰（`aria-hidden`），列头清晰；`title` 展示完整值 |
| `UX-04` | 调整弹窗 | 10 字段 2 列；「当前分类/当前等级/当前风险等级」只读单位置与左侧 select 成对，但截图中均为 `-`，与供应商的选择联动关系未采集；重点/战略 radio 默认否；调整原因仅 placeholder 承载「仅变化的项会写入调整流水」规则 | 低 | `add-supplier-classify.png` | 宽 Modal 800px + 3 分组：调整对象（*供应商）→ 分级调整（三组「选择 + 当前对照」成对，只读样式 `.is-readonly`，随供应商选择 DEMO 联动回填当前值，标 UNVERIFIED）→ 标识与原因（radio + textarea + 保留原 placeholder 作为帮助文本）；错误摘要 + 首错聚焦 |
| `UX-05` | 筛选/文案 | 主按钮「搜索」与 D-01「查询」不一致；无页头 | 低 | 截图 | 统一「查询」「重置」；补页头 |
| `UX-06` | 空态/状态覆盖 | 空态为表体纯文字「暂无数据」，无说明/行动引导；未观察 Loading/No-result/Error | 低 | 截图；§7 | 结构化空态（图标 +「暂无数据」原文 + 说明 + 主按钮「分类分级调整」）；复用 `.skeleton-table`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3/4A 已规划或落地的空态切换/只读提示/确认等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-classify" id="view-supplier-classify" data-page-key="supplier-classify" data-demo-view="true" hidden>`；面包屑「供应商管理 / 分类分级」；`data-perm="sup:classify:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SUPPLIER · CLASSIFICATION`、H1「分类分级」、说明「供应商分类/等级/风险等级/标识调整流水查询（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；右侧主操作「分类分级调整」（`data-r5a-action="open-create"`，带编辑图标）。
- 顺序：筛选卡（2 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮「查看示例行（DEMO）」/「返回空态（DEMO）」`[data-r5a-action="toggle-demo-rows"]`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）。**无操作列、无行内动作、无详情、无更多。**
### 9.4.2 筛选、7 列流水表格与空态
- 筛选：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="adjustType"]` select（全部 + 5 项原样：分类/等级/风险等级/重点标识/战略标识）；查询/重置回第 1 页；Enter 提交。
- 7 列全保留、顺序不变（无 ID、无操作列）：供应商（主文本弹性截断 + `title`）、调整类型（Tag 5 类：分类 `.tag-info` / 等级 `.tag-info` / 风险等级 `.tag-warning` / 重点标识 `.tag-neutral` / 战略标识 `.tag-neutral`；配色为候选，原数据态未观察）、调整前（muted 文本，空 `-`）、调整后（强调文本 success/加粗，空 `-`；「调整前」与「调整后」两列以 `→` 关系呈现，列内文本截断 + `title`）、调整原因（弹性截断 + `title`，空 `-`）、调整人、调整时间（等宽 `YYYY-MM-DD HH:mm:ss`）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 7 列保留可见，表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无分类分级调整流水，可点击下方按钮进行调整（DEMO 演示）」+ 主按钮「分类分级调整」（`[data-r5a-action="open-create"]`）；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ `10条/页` + 页码 1（上/下页禁用）+ 前往页。
- **DEMO 切换（候选，待 owner 确认）**：`[data-r5a-action="toggle-demo-rows"]` 在空态与 12 条中性示例行间切换（`示例供应商 01–04`；调整类型覆盖 5 类；调整前/调整后示例：`示例分类 A → 示例分类 B`、`B 级 → A 级`、`中风险 → 低风险`、`否 → 是`；调整原因 `示例调整原因 01…12`；调整人 `示例调整人`；调整时间示例；2 页），仅本地状态、不写入；默认始终为空态；示例行无行内动作（操作列不存在）。
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 分类分级调整弹窗（宽 Modal 800px，D-16 10 字段）
- `#classify-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="classify-modal-title"][hidden]`，宽 `min(800px,100%)`，2 列（窄屏 1 列），body 内滚动；表单 `#classify-form[data-r5a-form="supplier-classify"]`，3 组：**调整对象**：`*供应商`（select 整行，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）；**分级调整**（三组「选择 + 当前对照」成对）：供应商分类（select，ph=选择分类；DEMO 选项 `示例分类 A/B/C`，真实选项未采集 `UNVERIFIED`）+ 当前分类（只读 `type:'readonly'`，显示 `-` 或所选供应商当前值）；供应商等级（select，ph=选择等级；DEMO `A 级/B 级/C 级`）+ 当前等级（只读）；风险等级（select，ph=选择风险等级；DEMO `高风险/中风险/低风险`）+ 当前风险等级（只读）；**标识与原因**：重点供应商（radio 是/否，默认 否）、战略供应商（radio 是/否，默认 否）、调整原因（textarea 整行，maxlength=500，`0 / 500` 计数，ph=「说明本次调整依据（仅变化的项会写入调整流水）」，保留原 placeholder 作为帮助文本）。
- 「当前 X」只读对照联动：**DEMO 候选**——选择供应商后，将 DEMO 数据中该供应商的当前分类/等级/风险等级回填到三个只读字段（未选择时 `-`）；真实联动与取值来源未采集（`UNVERIFIED`）；只读字段不可编辑、无 tab 焦点（`aria-readonly` 文本非输入控件）。
- 校验与提交：1 项必填（供应商）；至少一项实际变化才写入调整流水为 placeholder 所述的界面规则（`VERIFIED` 文本），真实规则未采集 → DEMO 提示但不强制校验（标 UNVERIFIED）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实调整」。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch4b/supplier-classify-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4B_DEMO['supplier-classify']）
window.SRM_R5_BATCH4B_DEMO = window.SRM_R5_BATCH4B_DEMO || {};
window.SRM_R5_BATCH4B_DEMO['supplier-classify'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { adjustTypes: [{ value: '', label: '全部' }, { value: 'category', label: '分类' }, { value: 'grade', label: '等级' }, { value: 'risk', label: '风险等级' }, { value: 'key', label: '重点标识' }, { value: 'strategic', label: '战略标识' }], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, supplierLabel: '示例供应商 01', adjustType: 'category', adjustTypeLabel: '分类', beforeLabel: '示例分类 A', afterLabel: '示例分类 B', reason: '示例调整原因 01（DEMO）', adjuster: '示例调整人', adjustTime: '2026-12-20 09:00:00（示例）', demo: true } /* …12 条；类型覆盖 5 类；默认不显示，仅 DEMO 切换时展示 */ ],
  form: { currentBySupplier: { s1: { category: '示例分类 A', grade: 'B 级', risk: '中风险' } /* …s2–s3 */ }, categoryOptions: [ /* 示例分类 A/B/C */ ], gradeOptions: [ /* A 级/B 级/C 级 */ ], riskOptions: [ /* 高风险/中风险/低风险 */ ] },
  detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey：`supplier-classify`、`supplier-evaluation`、`supplier-risk`、`supplier-exit`、`supplier-portal-change`）；每页 worker 只写 `prototype/pages/supplier-classify.js` 与 `prototype/data/r5-batch4b/supplier-classify-demo.js`。**不修改 Batch 4A 记录/代码或任何 prototype 文件。**
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4b'`（优先 `window.SRM_R5_BATCH4B_DEMO`，回退 4A/2B/2A）。`E2`（P0）**默认空态 + 定制空态 + DEMO 示例行切换**（与 Batch 3/4A 空态扩展合并一次实现）：`startEmpty:true` + `emptyState:{inTable:true, icon, title:'暂无数据', desc, actionLabel:'分类分级调整', action:'open-create'}` + `demoRowsToggle:true`。`E3`（P0）**表单字段 `type:'readonly'`**：只读对照文本（非 input、无 tab 焦点，`aria-readonly` 语义由 label 关联说明），支持 `value` 静态与页面纯函数 `create.sync(values, form)` 实时更新（本页：供应商选择 → 回填 当前分类/当前等级/当前风险等级，DEMO 候选）。`E4`（P1）**差异列类型** `columns:[{key:'beforeLabel', type:'before'}, {key:'afterLabel', type:'after'}]`（`before` muted、`after` 强调 success/加粗；可选 `→` 装饰）。`E5`（P1）`tagMaps.adjustTypeMap`（5 类）+ `create.groups` 3 组 10 字段（Modal 800）。其余沿用：2 字段筛选、7 列、`pagination:{pageSize:10, pageSizes:[10]}`、**无 `actions` 列即无操作列**（`rowActions:[]`、`moreMenu:null`、`detail:null`）。
- **本页 hooks**：根 `[data-r5a-page="supplier-classify"]`；筛选 `form[data-r5a-filter="supplier-classify"]`（`name="supplierId"|"adjustType"`）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-classify"]`/`[data-r5a-tbody="supplier-classify"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]`）；分页 `nav[data-r5a-pagination="supplier-classify"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；新增 `[data-r5a-action="open-create"]` → `#classify-modal`/`#classify-form`（字段 `#classify-f-supplierId|category|currentCategory|grade|currentGrade|risk|currentRisk|keySupplier|strategicSupplier|reason`）；确认 `#r5a-confirm-modal`（本页无删除动作）；**无 row-action 节点/无详情/无更多**。配置：`pageKey:'supplier-classify', prefix:'classify', storeKey:'r5-batch4b', breadcrumb:['供应商管理','分类分级'], perm:'sup:classify:list', filter, columns[7], tagMaps:{adjustTypeMap}, pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'分类分级调整', action:'open-create'}, demoRowsToggle:true, rowActions:[], moreMenu:null, create:{modalId:'classify-modal', width:800, fields[10], sync:'classify'}, detail:null, demoDataKey:'supplier-classify'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 7 列全部可达（容器滚动 + 阴影提示，`tableMinWidth` ~1120）；1024×900 筛选单行 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、空态块自适应、弹窗全宽（「选择 + 当前对照」纵向堆叠）、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+颜色、radio 使用 `fieldset`/`legend`、只读对照字段用 label + 文本（不做假 input）、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 弹窗脚注「字段结构已采集（VERIFIED）；当前值联动与提交行为未验证（UNVERIFIED）」+ 页脚注说明调整前/后与当前对照为 DEMO 占位。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式与行内动作（0 行，无操作列）；调整类型 Tag 配色；当前分类/等级/风险等级与供应商的联动及取值来源；分类/等级/风险等级 select 真实选项；「仅变化的项会写入调整流水」真实规则；调整人/调整时间取值；查询/分页/提交结果；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：默认 0 行空态 + DEMO 示例行切换（12 条）；调整前/调整后差异样式与 `→` 装饰；当前对照字段 DEMO 联动；宽 Modal 800px 与 3 分组；7 列容器滚动（无操作列）。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 分类分级；`/supplier/classify`；`sup:classify:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-classify`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「分类分级」；面包屑「供应商管理>分类分级」；无 H1 | 标题/面包屑 | `.page-head` H1「分类分级」+ 说明 + DEMO 徽标；面包屑「供应商管理 / 分类分级」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-02） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：供应商下拉（全部供应商；91 项真实） | 枚举筛选 | `select[name="supplierId"]`（全部供应商 + 示例供应商 01–03） | 查询联动；重置回「全部供应商」 | 保留形态；真实选项不抄录、DEMO 占位 | 覆盖 | `VERIFIED` 形态 / 选项 `UNVERIFIED` |
| `F-04` | 筛选：调整类型下拉（分类/等级/风险等级/重点标识/战略标识） | 枚举筛选 | `select[name="adjustType"]`（全部 + 5 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01，UX-05） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 「分类分级调整」按钮条 | 打开调整弹窗 | 页头 `.btn-primary`「分类分级调整」+ 空态主操作 | 打开 `#classify-modal`（同一 Dialog） | 优化：入口并入页头 + 空态主操作（UX-02） | 覆盖 | `VERIFIED` |
| `F-07` | 分类分级调整弹窗 10 字段（三组当前对照 + radio + 原因） | 调整供应商分类分级 | `#classify-modal`（800px，3 分组 10 字段；当前 X 为只读对照；placeholder 保留） | 1 必填 + 错误摘要；当前 X 随供应商 DEMO 联动；确定仅示例 Toast | 保留字段/控件/默认/placeholder；宽 Modal + 分组 + 只读对照（UX-04） | 覆盖 10/10 字段 | `VERIFIED` 结构 / 提交与联动 `UNVERIFIED` |
| `F-08` | 表格 7 列（无 ID、无操作列） | 流水列表展示 | `.data-table[data-r5a-table="supplier-classify"]` 7 列 + 容器滚动 | 空态保留表头；示例行 12 条可切换 | 保留列/顺序；修复调整时间裁切（UX-01）；不添加操作列 | 覆盖 7/7 | `VERIFIED` 列清单 |
| `F-09` | 空态「暂无数据」 | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「分类分级调整」） | 点击主按钮打开 `#classify-modal` | 保留原文案 + 结构化空态（UX-06） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-10` | 数据态表格行 | 数据行展示 | 示例行：供应商/类型 Tag/调整前→调整后/原因/调整人/时间 | 仅 DEMO 切换展示 | 不编造数据态；中性示例行演示（标 DEMO） | 覆盖（DEMO 示例） | `UNVERIFIED`（原页数据态未采集） |
| `F-11` | 无行内动作/无详情 | — | 不渲染操作列/行操作/详情/更多 | — | 保留「无操作列」原样，不添加未采集入口 | 覆盖（无遗漏） | `VERIFIED`（无操作列） |
| `F-12` | 分页（共 0 条/10条/页/1 页/前往） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用；示例行 12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；切换/筛选回页 1 | 保留结构（含 0 条分页与条数下拉） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限 `sup:classify:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-15` | 顶部多页签「分类分级」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-classify-1440x1000.png` | `#view-supplier-classify` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch4b/supplier-classify-390x844.png` | `#view-supplier-classify` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条 2 页） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-classify-sample-rows-1440x1000.png` | `#view-supplier-classify` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 调整前/调整后差异列 | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-classify-diff-1440x1000.png` | `#view-supplier-classify` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 分类分级调整 Modal（选中供应商后的只读当前值） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-classify-adjust-dialog-1440x1000.png` | `#view-supplier-classify` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4B 五页验收 **324/324 PASS**（每视口 108 项：1440×1000 / 1024×900 / 390×844；其中 supplier-classify 21、supplier-evaluation 33、supplier-risk 18、supplier-exit 19、supplier-portal-change 17）；同轮回归 **180/180 PASS**（每视口 60 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + Batch 3 7 页（含 system-file「打开」标签、base-price 空态重进重置）+ Batch 4A 5 页（含 7-Tab 详情、联系人/资质空态切换与重进重置）+ 剩余真实占位（procurement-req））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/空态/DEMO 切换/弹窗或抽屉交互/校验/重进空态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO；三视口无溢出 | 2 字段筛选（供应商 / 调整类型 5 项原样）；7 列（无 ID、无操作列）全可达（容器滚动，调整前 muted / 调整后 success + aria-hidden `→` 装饰）；**默认 0 行空态**（7 表头保留 +「暂无数据」+ 说明 +「分类分级调整」主按钮 + 共 0 条 + 第 1/1 页·10 条/页 禁用）；DEMO 切换 12 条 2 页（第 1 页 10 行），行内无任何按钮/无详情/无更多；分类分级调整 Modal 800px 3 组 10 字段 1 必填（*供应商）：当前分类/当前等级/当前风险等级为只读文本（`[data-r5a-readonly]` SPAN、aria-readonly、非 input、无 tab 焦点），初始 `-`，选择供应商 s1/s2 DEMO 回填当前值（清空恢复 `-`，真实联动 UNVERIFIED）；重点/战略 radio 默认 否；调整原因 0/500 且 placeholder 保留「说明本次调整依据（仅变化的项会写入调整流水）」；空提交报 supplierId 并聚焦、有效提交仅关闭 + Toast；页头主按钮与空态主按钮打开同一 Dialog；筛选 s1/category→3 条；离开重进恢复空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：无操作列/无行内动作、7 列全可达（调整时间不裁切）、只读对照非 input、当前值 DEMO 联动、12 条 2 页、重进空态 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「分类分级」/`data-perm="sup:classify:list"`/`.page-head`；2 字段筛选（供应商 全部+3 示例、调整类型 全部+5 项原样）+ 查询/重置/Enter/No-result＋重置；7 列（无 ID、无操作列）全部可达（容器滚动，调整时间滚动到末尾不裁切），无行内按钮/详情/更多；默认 0 行空态（7 表头保留 + 图标 +「暂无数据」+ 说明 +「分类分级调整」+ 共 0 条 + 第 1/1 页·10 条/页禁用）；DEMO 切换 12 条示例行（2 页），调整类型 Tag 覆盖 5 类，调整前 muted / 调整后强调 + `aria-hidden` 的 `→` 差异视觉；筛选 供应商 s1=3、类型 分类=3、组合无结果与重置；页头主操作与空态主操作打开同一 `#classify-modal`；800px 宽 Modal 3 分组 10 字段 1 必填（`*供应商`；供应商分类/等级/风险等级 select + 三组「当前 X」只读 `SPAN[data-r5a-readonly][aria-readonly]`、非 input、无 tab 焦点、默认 `-`、选 s1 回填「示例分类 A / B 级 / 中风险」、清空恢复 `-`；重点/战略 radio 默认否；调整原因 0/500 且保留 placeholder「说明本次调整依据（仅变化的项会写入调整流水）」）；空提交错误摘要/`aria-invalid`/首错聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常；离开重进恢复 0 行空态 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；无操作列/无行内动作与证据一致；当前对照联动与提交均为 DEMO 安全占位并显式标 `UNVERIFIED`；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/`aria-current`；空态↔示例行切换；Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；只读对照为文本非假 input、radio 使用 fieldset/legend；独立 `#r5a-confirm-modal` 与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；7 列宽表仅在容器内滚动、调整时间可达不裁切；800px Modal 在桌面按设定宽度、在 390 为 366px 居中且无溢出；Logo 170×24；本地 86 个 `file://` 资源（Batch 4B 新增 11：`r5-batch4b.css` + 5 data + 5 page），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4B 设计；本页 §9.6 引用的 5 张 `r5-batch4b/supplier-classify-*.png` 全部存在且为 DEMO 数据；22 张 r5-batch4b 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/调整原因/调整人；全部为示例供应商、示例类型、示例原因等中性 DEMO；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3/4A 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 90/90 通过（主套件 87 + 专项补充 3，三视口）；Batch 4B 五页独立验收合计 643/643 通过（1440×1000 215、1024×900 214、390×844 214），0 失败；同轮回归 129/129 通过（Batch 4A 5 页含 7-Tab Drawer、Batch 3 7 页含 system-file「打开」与 base-price 重进空态、Batch 2A 8 页、Batch 2B 8 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/7 列/筛选/调整弹窗结构）；数据态 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-classify.js` + `prototype/data/r5-batch4b/supplier-classify-demo.js` + 共享 `r5-list-engine.js`（Batch 4B E1–E9 扩展）/ `r5-batch4b.css`；自测 324/324 PASS（见 §9.7）；独立 QA 643/643 通过（本页 90/90），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；数据态表格行样式与行内动作（0 行/无操作列）、调整类型 Tag 配色、当前值与供应商联动及取值来源、分类/等级/风险真实选项、「仅变化的项写入调整流水」规则、调整人/时间取值、查询/分页/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
