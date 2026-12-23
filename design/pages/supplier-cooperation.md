# 页面级交付记录 · `supplier-cooperation`（供应商管理 / 合作关系）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4A（供应商管理第一批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-cooperation` / 合作关系 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 合作关系（MENU_TREE 排序 5） |
| 原路由 / 组件 / 权限标识 | `/supplier/cooperation` · `supplier/cooperation/index` · `sup:cooperation:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 合作关系」→ `data-view="supplier-cooperation"` / `#view-supplier-cooperation` / `data-page-key="supplier-cooperation"`；导航 leaf id `supplier-cooperation` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-cooperation`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（4 字段筛选 + **9 列** + `10条/页` 分页）+ 行内 **5 动作**（详情/编辑/暂停/终止/删除，单行并排，无「更多」）+ 只读详情 Drawer（10 字段）+ B4 新增合作关系表单（宽 Modal 720px，D-16 7 字段中等表单） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 4 字段筛选（采购品类 8/工厂 2/合作状态 3 已采集）、9 列、10 行、分页 共 25 条、行内 5 动作（详情/编辑/暂停/终止/删除）、详情 Drawer 10 字段、新增弹窗 7 字段 `VERIFIED`（详情行标注 PARTIAL）；暂停/终止/删除/编辑/查询/分页/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·合作关系行、§2 详情「合作关系详情」、§3 新增合作关系、§3c 采购品类/工厂/合作状态选项；`raw/pages/supplier-cooperation-ex.txt`、`raw/det-supplier-cooperation.txt`、`raw/v2/add-supplier-cooperation.txt`、`raw/v2/opts-supplier-cooperation.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-cooperation.png`（列表，10 行；1440 下仅见 供应商/采购品类/合作工厂/合作状态/生效日期 + 固定操作列）、`screenshots/detail-supplier-cooperation.png`（详情 Drawer，10 字段）、`screenshots/add-supplier-cooperation.png`（新增弹窗）；截图含真实供应商/单号数据，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「合作关系」；面包屑「供应商管理>合作关系」；**列表无 H1 页头**；筛选两行：供应商[select ph=全部供应商；91 项真实供应商名，不抄录]、采购品类[select ph=全部品类；8 项：原材料/电子元器件/生产设备/设备资产/五金结构件/服务/包装材料/工程]、工厂[select ph=全部工厂；2 项真实工厂名，不抄录]；第二行 合作状态[select ph=全部；选项 有效/暂停/终止] + 「搜索」「重置」；「+ 新增合作关系」独立按钮条；表格 **9 列（无 ID）**：供应商、采购品类、合作工厂、合作状态、生效日期、失效日期、来源准入单、创建时间、操作；**1440 截图仅见前 5 列 + 固定操作列，失效日期/来源准入单/创建时间 3 列未显示**；首屏 10 行；合作状态 Tag「有效」（绿描边）；操作列 **5 动作单行并排**：详情（蓝）、编辑（蓝）、暂停（橙）、终止（红）、删除（红）——**无「更多」**；分页「共 25 条 10条/页 1 2 3 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构；标签观察：有效） |
| 详情 Drawer「合作关系详情」 | 右侧抽屉（约 480px），标题「合作关系详情」+ 关闭 X，**无底部说明、无底部按钮**；只读键值表 10 项：供应商、采购品类、合作工厂、合作状态（**Tag「正常合作」**，与列表 Tag「有效」文案不同）、生效日期、失效日期（空显示 `-`）、来源准入单（显示单号/ID，如数字形态）、备注、创建者、创建时间（`raw/det-supplier-cooperation.txt` 证实；`VERIFIED` 字段/结构；行标注 PARTIAL） |
| 新增合作关系弹窗（仅打开后取消） | 标题「新增合作关系」；7 字段：`*供应商`[select ph=选择供应商]、`*采购品类`[select ph=选择品类；8 项]、`*合作工厂`[select ph=选择工厂；2 项真实工厂名，不抄录]、合作状态[select，默认「有效」；选项 有效/暂停/终止]、生效日期[date]、失效日期[date]、备注[textarea 0/500]；底部「取消」「确定」；2 列布局（`VERIFIED` 字段/必填/控件/默认值/选项/按钮；提交 `UNVERIFIED`） |
| 证据差异与限制 | 合作状态文案：筛选选项与列表 Tag 为「有效」，详情 Tag 为「正常合作」（同一状态两套文案，映射 `UNVERIFIED`）；来源准入单在详情仅显示单号/ID，是否可跳转未采集（新 UI 仅只读链接样式、不跳转）；暂停/终止/删除真实确认方式、规则与结果未采集（行标注 PARTIAL）；供应商 91 项/工厂 2 项真实名称不抄录 → DEMO 中性选项；失效日期与生效日期先后规则未采集（不编造）；`raw` filters 末项 `"[]"` 为残留（按 4 个有效筛选）；查询/分页/编辑表单与回填/提交结果、Loading/Empty/Error、其他角色权限未采集；不抄录真实数据 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 合作关系；`/supplier/cooperation`；`sup:cooperation:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「合作关系」；面包屑「供应商管理>合作关系」；列表无 H1 页头 | 页面加载 | `supplier-cooperation.png` | `VERIFIED` |
| `F-03` | 筛选 4 字段 | 供应商[select 全部供应商]、采购品类[select 全部品类；8 项]、工厂[select 全部工厂；2 项]、合作状态[select 全部；有效/暂停/终止] | 筛选卡 | `opts-supplier-cooperation.txt`；截图 | `VERIFIED` 字段/选项 / 结果 `UNVERIFIED` |
| `F-04` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-05` | 新增合作关系入口 + 弹窗 | 「+ 新增合作关系」按钮条；弹窗 7 字段（3 必填；合作状态 select 默认 有效；生效/失效日期 date；备注 0/500）+ 取消/确定；仅打开/取消 | 按钮条 | `add-supplier-cooperation.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格列 | 9 列（无 ID）：供应商、采购品类、合作工厂、合作状态、生效日期、失效日期、来源准入单、创建时间、操作 | 主内容区 | `supplier-cooperation-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-07` | 合作状态标签 | 列表 Tag：有效（绿，已观察）；暂停/终止配色未观察；筛选选项 有效/暂停/终止 | 合作状态列 | 截图；`opts-supplier-cooperation.txt` | 有效 `VERIFIED` / 其余配色 `UNVERIFIED` |
| `F-08` | 来源准入单引用 | 列表「来源准入单」列（1440 不可见）；详情显示单号；是否可点击跳转未采集 | 表格/详情 | 清单列；`det-supplier-cooperation.txt` | 字段 `VERIFIED` / 交互 `UNVERIFIED` |
| `F-09` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「合作关系详情」10 字段（合作状态 Tag「正常合作」），无说明/无按钮 | 操作列 | `detail-supplier-cooperation.png`；§2 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-10` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-11` | 行内暂停 | 行内「暂停」（橙；未点击；确认/结果/对下游影响未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-12` | 行内终止 | 行内「终止」（红；未点击；确认/结果/对下游影响未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-13` | 行内删除 | 行内「删除」（红；未点击；确认/结果未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 分页 | 共 25 条、10条/页（下拉）、3 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限/可见性 | `sup:cooperation:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「合作关系」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 9 列表格在 1440 下仅见前 5 列 + 固定操作列，**失效日期/来源准入单/创建时间 3 列不可见**且无可见横向滚动提示；失效日期（合作有效期）默认不可见 | 高 | `supplier-cooperation.png`（可见列 vs DOM 9 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 9 列全部可达，390 下仅容器滚动 |
| `UX-02` | 行内 5 动作 | 「详情/编辑/暂停/终止/删除」5 个彩色文本链接单行并排（蓝/蓝/橙/红/红），暂停/终止/删除三个状态/破坏动作紧邻，仅靠颜色区分；终止与删除语义易混 | 高 | 截图 | 保留 5 动作与顺序（无「更多」）：详情/编辑 link 蓝、暂停 warning 橙、终止 danger、删除 danger；三类写入动作均有二次确认且文案区分（暂停=状态改暂停；终止=状态改终止并说明记录保留；删除=移除记录）；窄屏可换行；文字+颜色双通道 |
| `UX-03` | 合作状态文案不一致 | 筛选选项与列表 Tag 用「有效」，详情 Tag 用「正常合作」；暂停/终止的详情标签未采集 | 中 | 截图；`det-supplier-cooperation.txt`；`opts-supplier-cooperation.txt` | 保留两套已采集文案：列表/筛选/表单 有效/暂停/终止；详情 Tag 正常合作（已观察）/暂停合作/终止合作（后两者为候选 `UNVERIFIED`）；DEMO 数据存 code + 双 label 并在页脚注说明映射 `UNVERIFIED` |
| `UX-04` | 无页头/筛选布局 | 列表无 H1 页头；4 个筛选字段分两行（第二行仅合作状态 + 搜索/重置）；「+ 新增合作关系」独立按钮条分离；主按钮「搜索」与 D-01 不一致 | 中 | 截图 | `.page-head` H1「合作关系」+ 说明 + DEMO 徽标 + 主操作「新增合作关系」（设计补充）；响应式筛选网格（1440 单行 4 字段 + 查询/重置）；统一「查询」「重置」 |
| `UX-05` | 新增弹窗 | 7 字段 2 列无分组；合作状态 select 默认「有效」；日期无先后提示；无错误摘要证据 | 低 | `add-supplier-cooperation.png` | 宽 Modal 720px + 3 分组 + label 在上；错误摘要 + 首错聚焦；日期先后规则未采集不擅自校验（标 UNVERIFIED） |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（若 Batch 3 E1–E9 已落地则并复用），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-cooperation" id="view-supplier-cooperation" data-page-key="supplier-cooperation" data-demo-view="true" hidden>`；面包屑「供应商管理 / 合作关系」；`data-perm="sup:cooperation:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SUPPLIER · COOPERATIONS`、H1「合作关系」、说明「供应商与采购品类/工厂的合作关系、合作状态与有效期（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增合作关系」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（4 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内 详情/编辑/暂停/终止/删除；「详情」→ 只读 Drawer。无「更多」。
### 9.4.2 筛选与表格（9 列 + 5 行内动作）
- 筛选 4 字段（顺序对齐截图）：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="categoryId"]` select（全部品类 + 8 项原样：原材料/电子元器件/生产设备/设备资产/五金结构件/服务/包装材料/工程）、`[name="factoryId"]` select（全部工厂 + DEMO `示例工厂 A/B`，真实 2 项未采集 `UNVERIFIED`）、`[name="coopStatus"]` select（全部 + 3 项原样：有效/暂停/终止）；查询/重置回第 1 页；Enter 提交。
- 9 列全保留、顺序不变（无 ID）：供应商（主文本弹性截断 + `title`）、采购品类（截断）、合作工厂（截断）、合作状态（Tag：有效 `.tag-success` / 暂停 `.tag-warning` / 终止 `.tag-danger`）、生效日期（等宽，空 `-`）、失效日期（等宽，空 `-`）、来源准入单（等宽只读链接样式按钮 `[data-r5a-row-action="sourceAdmission"][data-row-id]`，点击 → `#source-admission-note-modal` 只读提示「来源准入单（未采集）」，**不跳转**）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，5 动作单行紧凑）。
- 行操作（顺序对齐截图）：`详情`（`detail`）、`编辑`（`edit` → `#cooperation-note-modal` 只读提示）、`暂停`（`pause`，warning 橙 → 确认 Modal + 本地 DEMO 状态 有效→暂停）、`终止`（`terminate`，danger → 确认 Modal + 本地 DEMO 状态 有效/暂停→终止）、`删除`（`delete`，danger → 确认 Modal + 本地 DEMO 移除）。三类确认共用 `#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）：暂停/终止确认描述含「真实暂停/终止规则及对下游影响未采集（UNVERIFIED）；确认后仅更新本地 DEMO 合作状态，不执行真实操作」；已是暂停/终止状态的行点击「暂停/终止」→ 仅 Toast「示例反馈：当前已是该状态（DEMO，不执行真实操作）」不变更；删除描述含「真实删除规则/权限未采集（UNVERIFIED）」。
- 来源准入单：列表与详情均为只读链接样式（`noteLink`），不跳转准入申请页面；详情字段 `title` 显示完整单号。
- DEMO：12 条中性记录（`示例供应商 01–04`、采购品类取 8 项中若干、`示例工厂 A/B`、合作状态 有效×8/暂停×2/终止×2、生效日期 `2026-01-01`/`2026-03-01`、失效日期 `-`/`2026-12-31`、来源准入单 `DEMO_SA_0001…12`、创建时间示例、备注「示例备注（DEMO）」、创建者「示例创建者」）；10 条/页 → 2 页（原 25 条 3 页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）；筛选变化回第 1 页。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，10 字段）
- `#cooperation-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="cooperation-drawer-title"][hidden]`，右侧滑出，宽 `min(520px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`；标题「合作关系详情」+ 关闭 X；**无底部说明（证据无，不虚构）、无底部按钮、无编辑控件**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
- 10 字段（顺序对齐 §2）：供应商、采购品类、合作工厂、合作状态（详情 Tag：正常合作 `.tag-success`（已观察）/ 暂停合作 `.tag-warning`（候选）/ 终止合作 `.tag-danger`（候选））、生效日期、失效日期（空 `-`）、来源准入单（只读链接样式按钮 → `#source-admission-note-modal`，不跳转）、备注、创建者、创建时间；空值 `-`。
### 9.4.4 新增合作关系弹窗（宽 Modal 720px，D-16 7 字段）与数据 Schema / 引擎扩展
- `#cooperation-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="cooperation-modal-title"][hidden]`，宽 `min(720px,100%)`，2 列（窄屏 1 列），body 内滚动；表单 `#cooperation-form[data-r5a-form="supplier-cooperation"]`，3 组：**合作范围**：`*供应商`（select，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）、`*采购品类`（select，ph=选择品类；8 项原样）、`*合作工厂`（select，ph=选择工厂；DEMO 示例工厂 A/B；帮助「真实工厂 2 项未采集（UNVERIFIED）。」）；**状态与有效期**：合作状态（select，3 项原样，默认 有效）、生效日期（type=date）、失效日期（type=date；帮助「可空表示长期有效（DEMO 示例）；与生效日期先后规则未采集（UNVERIFIED）。」）；**备注**：备注（textarea 整行，maxlength=500，`0 / 500` 计数）。
- 校验与提交：3 项必填（供应商/采购品类/合作工厂）；日期先后规则未采集（不擅自校验）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
```js
// prototype/data/r5-batch4/supplier-cooperation-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4_DEMO['supplier-cooperation']）
window.SRM_R5_BATCH4_DEMO = window.SRM_R5_BATCH4_DEMO || {};
window.SRM_R5_BATCH4_DEMO['supplier-cooperation'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { categories: [ /* 8 项原样 */ ], factories: [{ value: '', label: '全部工厂' }, { value: 'f1', label: '示例工厂 A' }, { value: 'f2', label: '示例工厂 B' }], coopStatus: [{ value: '', label: '全部' }, { value: 'active', label: '有效' }, { value: 'paused', label: '暂停' }, { value: 'terminated', label: '终止' }], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, supplierLabel: '示例供应商 01', categoryLabel: '原材料', factoryLabel: '示例工厂 A', coopStatus: 'active', coopStatusLabel: '有效', coopDetailLabel: '正常合作', effectiveDate: '2026-01-01', expireDate: '-', sourceApplyNo: 'DEMO_SA_0001', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', demo: true } /* …12 条；有效×8/暂停×2/终止×2 */ ],
  form: { coopStatusOptions: [{ value: 'active', label: '有效' }, { value: 'paused', label: '暂停' }, { value: 'terminated', label: '终止' }] },
  detail: { kind: 'drawer', drawerId: 'cooperation-drawer', title: '合作关系详情', width: 520, fields: [ /* 10 项；合作状态用 detailTagMap */ ] },
  moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/supplier-cooperation.js` 与 `prototype/data/r5-batch4/supplier-cooperation-demo.js`。**不修改 Batch 3 文件/代码**。
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4'`（优先 `window.SRM_R5_BATCH4_DEMO`）。`E2`（P0）**列/详情字段 `noteLink`**：列表列 `type:'noteLink'` 渲染只读链接样式按钮 `[data-r5a-row-action="<action>"][data-row-id]`，详情字段 `type:'noteLink'` 渲染同样按钮；点击 `openNote(config.notes[action])`（不跳转/不请求）。`E3`（P0）**状态写入类确认动作**：`rowActions` 对象扩展 `{key:'pause', label:'暂停', tone:'warning', confirm:{title:'暂停合作（演示）', desc, okLabel:'确认暂停（演示）'}, statusOp:{field:'coopStatus', labelField:'coopStatusLabel', to:'paused', label:'暂停'}}` 与 `{key:'terminate', label:'终止', tone:'danger', ..., statusOp:{to:'terminated', label:'终止'}}`；`#r5a-confirm-modal` 确认后仅本地 DEMO 改状态 + Toast，已是目标状态则仅 Toast 不变更；与 `toggleStatus` 分开以免误用「正常/停用」标签。`E4`（P1）`detailTagMaps`（`coopDetailMap`：正常合作/暂停合作/终止合作）与列表 `tagMaps.coopMap`（有效/暂停/终止）分离。`E5`（P2）`tagMaps` 多组。其余沿用：4 字段筛选、9 列、`pagination:{pageSize:10, pageSizes:[10]}`、`rowActions:['detail','edit',{pause},{terminate},'delete']`、`create.groups` 3 组 7 字段、`notes.edit`、`notes.sourceAdmission`、`#r5a-confirm-modal`。
- **本页 hooks**：根 `[data-r5a-page="supplier-cooperation"]`；筛选 `form[data-r5a-filter="supplier-cooperation"]`（`name="supplierId"|"categoryId"|"factoryId"|"coopStatus"`）；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-cooperation"]`/`[data-r5a-tbody="supplier-cooperation"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="supplier-cooperation"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"pause"|"terminate"|"delete"|"sourceAdmission"][data-row-id]`；详情 `#cooperation-drawer[data-r5a-drawer="supplier-cooperation"]`（来源准入单 `[data-r5a-note-link="sourceAdmission"]`）；新增 `[data-r5a-action="open-create"]` → `#cooperation-modal`/`#cooperation-form`（字段 `#cooperation-f-supplierId|categoryId|factoryId|coopStatus|effectiveDate|expireDate|remark`）；提示 `#cooperation-note-modal`、`#source-admission-note-modal`；确认 `#r5a-confirm-modal`；无 more。配置：`pageKey:'supplier-cooperation', prefix:'cooperation', storeKey:'r5-batch4', breadcrumb:['供应商管理','合作关系'], perm:'sup:cooperation:list', filter, columns[9], tagMaps:{coopMap}, detailTagMaps:{coopDetailMap}, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit',{key:'pause',label:'暂停',tone:'warning',...},{key:'terminate',label:'终止',tone:'danger',...},'delete'], moreMenu:null, create:{modalId:'cooperation-modal', width:720, fields[7]}, detail:{drawerId:'cooperation-drawer', width:520, fields[10]}, noteDialogs:['edit','sourceAdmission'], demoDataKey:'supplier-cooperation'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1200）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、5 动作用于窄屏可换行、Drawer/弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、只读链接样式按钮可键盘聚焦（`:focus-visible`）、5 动作按钮有明确文字、确认弹窗 `role="alertdialog"` + 默认焦点取消、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ Drawer/弹窗脚注「字段结构已采集（VERIFIED）；暂停/终止/删除/提交与交互未验证（UNVERIFIED）」+ 页脚注说明「列表 Tag 有效/暂停/终止；详情 Tag 正常合作（已观察）/暂停合作/终止合作（候选，映射 UNVERIFIED）」；供应商/准入单号/日期全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：暂停/终止确认与结果及对下游影响、删除确认与结果；编辑表单/回填；查询/分页/提交结果；来源准入单真实跳转行为（新 UI 不跳转）；失效日期与生效日期先后规则；供应商 91 项/工厂 2 项真实选项（不抄录）；暂停/终止 Tag 颜色与详情暂停/终止文案；其他角色权限；真实数据值。待 owner 确认（不阻塞）：5 行动作保留 + 暂定 warning/终止与删除 danger 语义；暂停/终止仅本地 DEMO 状态变化；列表/详情合作状态双文案；宽 Modal 720px 与 3 分组；DEMO 12 条分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 合作关系；`/supplier/cooperation`；`sup:cooperation:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-cooperation`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「合作关系」；面包屑「供应商管理>合作关系」；无 H1 | 标题/面包屑 | `.page-head` H1「合作关系」+ 说明 + DEMO 徽标；面包屑「供应商管理 / 合作关系」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-04） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选 4 字段（供应商/采购品类/工厂/合作状态） | 多条件筛选 | 4 个 select（全部 + 原样选项；供应商/工厂为中性 DEMO 选项） | 查询本地过滤；重置回「全部」 | 保留字段/已采集选项；真实长列表不抄录 | 覆盖 4/4 | `VERIFIED` 字段/选项 |
| `F-04` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-05` | 「+ 新增合作关系」→ 7 字段弹窗 | 创建合作关系 | `#cooperation-modal`（720px，2 列 3 分组）；7 字段一一对应 | 3 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/必填/控件/默认；宽 Modal + 分组（UX-05） | 覆盖 7/7 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格 9 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-cooperation"]` 9 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；9 列可达 | 保留列/顺序；修复 3 列不可见（UX-01） | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-07` | 合作状态 Tag（有效/暂停/终止） | 状态展示 | 列表 Tag：有效 success / 暂停 warning / 终止 danger；详情 Tag：正常合作/暂停合作/终止合作 | 按 DEMO 渲染 | 保留已观察「有效」「正常合作」；D-10 配色；双文案注明（UX-03） | 覆盖 | 有效/正常合作 `VERIFIED` / 其余候选 |
| `F-08` | 来源准入单引用 | 来源单号展示 | 列表 `noteLink` + 详情 `noteLink` → `#source-admission-note-modal` 只读提示 | 点击仅只读提示，不跳转/不请求 | 保留只读链接样式入口 + 安全占位 | 覆盖 | 字段 `VERIFIED` / 交互 `UNVERIFIED` |
| `F-09` | 行内「详情」→ Drawer「合作关系详情」10 字段 | 只读详情 | `#cooperation-drawer`（520px，只读 10 项，无说明/无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段；不虚构说明；移动端全宽 | 覆盖 10/10 项 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-10` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#cooperation-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-11` | 行内「暂停」 | 状态动作（未采集） | `pause`（warning）→ `#r5a-confirm-modal` → 本地 DEMO 有效→暂停 | 确认后仅本地 DEMO 状态变化 + Toast；非有效状态仅提示 | 保留入口 + 确认 + 安全状态变化（UX-02） | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-12` | 行内「终止」 | 状态动作（未采集） | `terminate`（danger）→ `#r5a-confirm-modal` → 本地 DEMO 有效/暂停→终止 | 确认后仅本地 DEMO 状态变化 + Toast；已终止仅提示 | 保留入口 + 确认 + 与删除语义区分（UX-02） | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-13` | 行内「删除」 | 行删除（未采集） | `delete`（danger）→ `#r5a-confirm-modal` → 本地 DEMO 移除 | 确认后仅本地 DEMO 移除 + Toast | 保留动作 + danger/确认 | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 分页（共 25 条/10条/页/3 页/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉与前往页 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `sup:cooperation:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-17` | 顶部多页签「合作关系」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-cooperation-1440x1000.png` | `#view-supplier-cooperation` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch4/supplier-cooperation-390x844.png` | `#view-supplier-cooperation` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 详情 Drawer（10 字段 / 正常合作 Tag） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-cooperation-detail-1440x1000.png` | `#view-supplier-cooperation` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 暂停合作确认（默认焦点取消） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-cooperation-pause-confirm-1440x1000.png` | `#view-supplier-cooperation` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增合作关系 Modal（7 字段 / 720px） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-cooperation-add-1440x1000.png` | `#view-supplier-cooperation` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4A 五页验收 **408/408 PASS**（每视口 136 项：1440×1000 / 1024×900 / 390×844；其中 supplier-profile 41、supplier-contact 21、supplier-qualification 25、supplier-admission 19、supplier-cooperation 30）；同轮回归 **336/336 PASS**（每视口 112 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认（含 `#confirm-modal` 隔离）+ Batch 1 首页/消息 + foundation/design-demo + 剩余真实占位（supplier-classify）+ Batch 3 7 页（含 base-price 空态重进重置、system-file「打开」标签））；Batch 3 原 556 项套件重跑 **556/556 PASS**（184/186/186）。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/状态 Tag/行操作/详情 Drawer 或 Tab/弹窗或 Drawer 校验/确认/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅本地 DEMO 或只读安全占位；三视口无溢出 | 4 字段筛选（供应商 / 采购品类 8 项原样 / 工厂 / 合作状态 有效·暂停·终止）；9 列全部可达（含 失效日期/来源准入单/创建时间）；12 条 DEMO 2 页；行内 5 动作单行：详情/编辑/暂停(warning)/终止(danger)/删除(danger)，无「更多」；来源准入单列表列为只读链接样式按钮 `[data-r5a-row-action="sourceAdmission"]`（mono）→ `#source-admission-note-modal`「来源准入单（未采集）」，不跳转；详情 Drawer 520px 10 字段，合作状态为详情 Tag「正常合作」（detailTagMaps，列表仍 有效/暂停/终止），无底部说明/按钮；暂停确认（标题「暂停合作（演示）」、默认焦点取消、UNVERIFIED 描述）→ 本地 DEMO 有效→暂停，记录保留；终止确认（danger、含记录保留说明）→ 有效/暂停→终止；已是目标状态再点「暂停/终止」仅 Toast 不变更；删除确认 + 本地移除（12→11）；详情来源准入单同样为只读 noteLink；新增 Modal 720px 7 字段 3 组 3 必填（供应商/采购品类/合作工厂），合作状态默认 有效，备注 0/500。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：5 动作顺序与措辞区分、暂停/终止/删除三确认、详情 Tag 正常合作、来源准入单不跳转、9 列全可达 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="sup:cooperation:list"`/`.page-head`（原无 H1，设计补齐）；4 字段筛选（供应商 全部+3 示例、采购品类 8 项原样、工厂 全部+示例 A/B、合作状态 有效/暂停/终止）+ 查询/重置/Enter/No-result＋重置；9 列（无 ID）全部可达（容器滚动 + 操作列 sticky），失效日期/来源准入单/创建时间不丢失；12 条 DEMO、10 条/页 2 页、仅 10 条/页下拉；行内 5 动作 详情/编辑/暂停(warning)/终止(danger)/删除(danger) 桌面单行并排（无更多）；列表 Tag 有效/暂停/终止；来源准入单列表与详情均为只读 noteLink →「来源准入单（未采集）」只读提示，不跳转/不请求；详情 Drawer 520px 10 字段按序、合作状态详情 Tag「正常合作」、无底部说明/按钮、无输入控件，仅 X+Esc/遮罩；编辑只读提示；暂停确认（alertdialog、默认焦点「取消」、UNVERIFIED 描述）→ 本地 DEMO 有效→暂停；已暂停再点仅 Toast；终止确认（danger、记录保留说明）→ 暂停→终止、记录保留（12 条不删除）；已终止再点仅 Toast；删除确认（默认焦点「取消」）→ 本地移除 12→11；新增合作关系 720px 宽 Modal 7 字段 3 分组 3 必填（供应商/采购品类/合作工厂；合作状态默认 有效；生效日期/失效日期 date；备注 0/500），空提交错误摘要/3 项 `aria-invalid`/首错聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；列表 Tag 与详情 Tag 两套文案按设计分离；暂停/终止/删除均为确认 + 本地 DEMO，且终止保留记录与删除区分；写入类仅只读提示/确认/本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/`aria-current`；Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；详情内来源准入单提示关闭后父 Drawer 保持、焦点回 noteLink，再关闭 Drawer 焦点回详情按钮；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色（Tag 文本）、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；9 列宽表仅在容器内滚动、操作列 sticky；520px 详情 Drawer 与 720px Modal 在桌面按设定宽度、在 390 全宽/366px 居中且无溢出；Logo 170×24；本地 75 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4A 设计；本页 §9.6 引用的 5 张 `r5-batch4/supplier-cooperation-*.png` 全部存在且为 DEMO 数据；24 张 r5-batch4 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/采购品类/工厂/准入单号/人员/电话/邮箱；示例供应商、示例工厂 A/B、`DEMO_SA_000x` 均为中性 DEMO；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 128/128 通过（主套件 119 + 专项补充 9，三视口）；Batch 4A 五页独立验收合计 768/768 通过（1440×1000 257、1024×900 256、390×844 255），0 失败；同轮回归 105/105 通过（Batch 2A 8 页、Batch 2B 8 页、Batch 3 7 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/新增弹窗结构；暂停/终止/删除/提交交互 `UNVERIFIED`） | 见 §9.1；详情行标注 PARTIAL |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-cooperation.js` + `prototype/data/r5-batch4/supplier-cooperation-demo.js` + 共享 `r5-list-engine.js`（Batch 4A E1–E9 扩展）/ `r5-batch4.css`；自测 408/408 PASS（见 §9.7）；独立 QA 768/768 通过（本页 128/128），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；暂停/终止确认与结果及对下游影响、删除结果、编辑表单/回填、查询/分页/提交结果、来源准入单真实跳转、日期先后规则、供应商 91/工厂 2 真实选项、暂停/终止 Tag 配色与详情文案、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
