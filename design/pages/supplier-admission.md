# 页面级交付记录 · `supplier-admission`（供应商管理 / 准入申请）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4A（供应商管理第一批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-admission` / 准入申请 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 准入申请（MENU_TREE 排序 4） |
| 原路由 / 组件 / 权限标识 | `/supplier/admission` · `supplier/admission/index` · `sup:admission:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 准入申请」→ `data-view="supplier-admission"` / `#view-supplier-admission` / `data-page-key="supplier-admission"`；导航 leaf id `supplier-admission` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-admission`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（**无 H1 页头**观察；3 字段筛选 + **8 列** + `10条/页` 分页）+ 行内「详情」→ 只读详情 Drawer（13 字段 + **审批历史时间线**）；行内仅「详情」（无编辑/删除/审批动作证据）；B4 新增准入申请表单（短 Modal 520px，D-16 5 字段；3 必填） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 3 字段筛选（审批状态 5 项已采集）、8 列、10 行、分页 共 26 条、行内 详情、新增弹窗 5 字段、详情 Drawer 13 字段 + 审批历史时间线 `VERIFIED`；**行内 审批/通过/驳回等写入动作无证据（不添加）**；查询/分页/详情滚动/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·准入申请行、§2 详情「准入申请详情」、§3 新增准入申请、§3c 审批状态选项；`raw/pages/supplier-admission-ex.txt`、`raw/det-supplier-admission.txt`、`raw/v2/add-supplier-admission.txt`、`raw/v2/opts-supplier-admission.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-admission.png`（列表，10 行；1440 下仅见 申请单号/供应商/申请原因/申请人 + 固定操作列）、`screenshots/detail-supplier-admission.png`（详情 Drawer：13 字段 + 审批历史时间线）、`screenshots/add-supplier-admission.png`（新增弹窗）；截图含真实供应商/单号/原因/审批数据，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「准入申请」；面包屑「供应商管理>准入申请」；**列表无 H1 页头**；筛选两行：供应商[select ph=全部供应商；91 项真实供应商名，不抄录]、申请单号[input ph=申请单号]、审批状态[select ph=全部；选项 草稿/审批中/已通过/已驳回/已撤回]；第二行「搜索」「重置」；「+ 新增准入申请」独立按钮条；表格 **8 列（无 ID）**：申请单号、供应商、申请原因、申请人、申请时间、审批状态、当前节点、操作；**1440 截图仅见前 4 列 + 固定操作列，申请时间/审批状态/当前节点 3 列不可见**；首屏 10 行；操作列仅「详情」（蓝）——**无编辑/删除/更多/审批按钮**；分页「共 26 条 10条/页 1 2 3 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「准入申请详情」 | 右侧抽屉（约 480px），标题「准入申请详情」+ 关闭 X，**无底部按钮**；只读键值表 13 项：申请单号、供应商、申请原因、申请人、申请时间、审批状态（Tag，已通过为绿）、当前节点、审批意见、审批人、审批时间、申请品类（Tag，如 原材料 蓝）、合作工厂（Tag，如 工厂名 灰）、备注；下方「审批历史」时间线：节点条目含 时间（如 `YYYY-MM-DD HH:mm:ss`）、节点标题（如「采购负责人审批」）、处理人：- / 动作：-、意见：文本（`raw/det-supplier-admission.txt` 证实 13 字段 + 历史节点结构）（`VERIFIED` 字段/结构；行标注 PARTIAL） |
| 新增准入申请弹窗（仅打开后取消） | 标题「新增准入申请」；5 字段：`*供应商`[select ph=选择供应商]、`*申请准入品类`[select ph=选择采购品类；采购品类 8 项]、`*申请合作工厂`[select ph=选择工厂；2 项真实工厂名，不抄录]、申请原因[textarea 0 / 1000]、备注[textarea 0 / 500]；底部「取消」「确定」（`VERIFIED` 字段/必填/控件/计数/按钮；提交 `UNVERIFIED`） |
| 证据差异与限制 | 清单 allbtns「新增准入申请, 详情」中「详情」为行内操作（列表无页头详情按钮）；**无行内审批/通过/驳回/编辑/删除证据 → 不添加**；供应商 91 项/工厂 2 项真实名称不抄录 → DEMO 中性选项；审批状态 Tag 在列表中因列不可见未观察配色（详情见 已通过 绿 → 按 D-10 候选）；`raw` filters 末项 `"[]"` 为残留（按 3 个有效筛选）；审批历史空态文案未采集（DEMO 行只对草稿行留空并标 `UNVERIFIED`）；查询/分页交互、详情长文本滚动、提交校验/结果、其他角色权限未采集；不抄录真实申请单号/供应商/原因/意见 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 准入申请；`/supplier/admission`；`sup:admission:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「准入申请」；面包屑「供应商管理>准入申请」；列表无 H1 页头 | 页面加载 | `supplier-admission.png` | `VERIFIED` |
| `F-03` | 筛选：供应商 | 下拉 ph=全部供应商（91 项真实供应商名，不抄录） | 筛选卡 | `opts-supplier-admission.txt` | `VERIFIED` 形态 / 选项不抄录 |
| `F-04` | 筛选：申请单号 | 文本输入，ph=申请单号 | 筛选卡 | `supplier-admission-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：审批状态 | 下拉 ph=全部；选项 草稿/审批中/已通过/已驳回/已撤回 | 筛选卡 | `opts-supplier-admission.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `supplier-admission.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增准入申请入口 + 弹窗 | 「+ 新增准入申请」按钮条；弹窗 5 字段（3 必填；申请原因 0/1000、备注 0/500）+ 取消/确定；仅打开/取消 | 按钮条 | `add-supplier-admission.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 8 列（无 ID）：申请单号、供应商、申请原因、申请人、申请时间、审批状态、当前节点、操作 | 主内容区 | `supplier-admission-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-09` | 审批状态标签 | 审批状态 Tag（5 态：草稿/审批中/已通过/已驳回/已撤回；详情「已通过」绿） | 审批状态列/详情 | 详情截图；§3c 选项 | 词表 `VERIFIED` / 列表配色 `UNVERIFIED` |
| `F-10` | 当前节点 | 当前节点列（列表 1440 不可见；详情见「审批通过」） | 当前节点列/详情 | 清单；详情截图 | `VERIFIED` 列/字段 |
| `F-11` | 详情入口 + Drawer（13 字段 + 审批历史） | 行内「详情」→ Drawer「准入申请详情」13 字段 + 审批历史时间线（时间/节点/处理人/动作/意见），无按钮 | 操作列 | `detail-supplier-admission.png`；§2 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-12` | 分页 | 共 26 条、10条/页（下拉）、3 页、上一页/下一页、前往页 | 表格底部 | `supplier-admission.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `sup:admission:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「准入申请」；手风琴侧栏 | 全局框架 | `supplier-admission.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 8 列表格在 1440 下仅见前 4 列 + 固定操作列，**申请时间/审批状态/当前节点 3 列不可见**且无可见横向滚动提示；审批状态与当前节点是准入流程核心信息却默认不可见 | 高 | `supplier-admission.png`（可见列 vs DOM 8 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 8 列全部可达，390 下仅容器滚动 |
| `UX-02` | 审批历史时间线 | 审批历史位于抽屉底部，节点信息（时间/节点/处理人/动作/意见）以紧凑行展示，处理人为 `-` 时语义弱；长意见换行/多条历史滚动未采集 | 中 | `detail-supplier-admission.png`；`det-supplier-admission.txt` | 保留时间线结构与全部信息：节点标题突出 + 元信息行（时间 · 处理人 · 动作）+ 意见块（换行可读）；空态文案标 UNVERIFIED；多条历史自然纵向延展、Drawer body 滚动 |
| `UX-03` | 列表主次层级 | 申请单号/供应商/申请原因/申请人均为普通文本，申请单号未强化；「当前节点」与「审批状态」语义相近易混；状态色在列表不可见 | 中 | `supplier-admission.png` | 申请单号用等宽主文本（`.cell-primary` mono）；审批状态用 D-10 五态 Tag（文字+颜色）；当前节点为普通文本 + `title`；列头清晰区分「审批状态 / 当前节点」 |
| `UX-04` | 新增弹窗 | 5 字段含 2 个 textarea（0/1000、0/500），无分组；无错误摘要证据；3 个必填仅红星 | 低 | `add-supplier-admission.png` | 按 D-16 短表单用 Modal 520px 单列 + 2 分组（申请对象/说明）+ label 在上 + 计数右下；错误摘要 + 首错聚焦 |
| `UX-05` | 无页头/筛选布局 | 列表无 H1 页头；筛选 3 字段两行且按钮落第二行；「+ 新增准入申请」独立按钮条分离；主按钮「搜索」与 D-01 不一致 | 低 | `supplier-admission.png` | `.page-head` H1「准入申请」+ 说明 + DEMO 徽标 + 主操作「新增准入申请」（设计补充）；筛选单行（1440）+ 查询/重置；统一「查询」 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（若 Batch 3 E1–E9 已落地则并复用），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-admission" id="view-supplier-admission" data-page-key="supplier-admission" data-demo-view="true" hidden>`；面包屑「供应商管理 / 准入申请」；`data-perm="sup:admission:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SUPPLIER · ADMISSIONS`、H1「准入申请」、说明「供应商准入申请与审批轨迹查询（本地静态原型，全部为 DEMO 演示数据；审批写入动作未采集，不提供审批按钮）」、`DEMO 演示数据` 徽标；右侧主操作「新增准入申请」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内仅「详情」→ 详情 Drawer。无编辑/删除/更多/审批按钮。
### 9.4.2 筛选、8 列表格
- 筛选：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="applyNo"]` input（ph=申请单号）、`[name="approvalStatus"]` select（全部 + 5 项原样：草稿/审批中/已通过/已驳回/已撤回）；查询/重置回第 1 页；Enter 提交。
- 8 列全保留、顺序不变（无 ID）：申请单号（等宽 mono 主文本，如 `DEMO_SA_0001`）、供应商（弹性截断 + `title`）、申请原因（弹性截断 + `title`）、申请人、申请时间（等宽 `YYYY-MM-DD HH:mm:ss`）、审批状态（Tag：草稿 `.tag-neutral` / 审批中 `.tag-info` / 已通过 `.tag-success` / 已驳回 `.tag-danger` / 已撤回 `.tag-neutral`）、当前节点（文本，如「采购负责人审批」「审批通过」，空 `-`）、操作（`.is-actions` 右对齐，sticky right 候选，`详情` `.link-btn`）。
- 行操作：仅 `详情`（`detail`）；不添加编辑/删除/审批/更多（无证据）。
- DEMO：12 条中性记录（`DEMO_SA_0001…12`、`示例供应商 01–05`、`示例申请原因 01…12`、`示例申请人 01…`、申请时间示例、审批状态 已通过×4/审批中×3/草稿×2/已驳回×2/已撤回×1、当前节点 审批通过/采购负责人审批/`-`/已驳回/已撤回、审批意见/审批人/审批时间示例或 `-`、申请品类取 8 项中若干、合作工厂 `示例工厂 A/B`、备注「示例备注（DEMO）」、审批历史 0–3 节点）；10 条/页 → 2 页（原 26 条 3 页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，13 字段 + 审批历史时间线）
- `#admission-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="admission-drawer-title"][hidden]`，右侧滑出，宽 `min(560px,100vw)`（窄屏全宽），body 内滚动；触发 `[data-r5a-row-action="detail"]`；标题「准入申请详情」+ 关闭 X；**无底部按钮、无编辑控件、无审批按钮**（审批写入未采集）；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
- **字段区（13 项，顺序对齐 §2）**：申请单号（等宽 mono）、供应商、申请原因、申请人、申请时间（等宽）、审批状态（五态 Tag）、当前节点、审批意见、审批人、审批时间、申请品类（分类 Tag：原材料 `.tag-info` 等按品类，如截图原材料蓝）、合作工厂（分类 Tag `.tag-neutral`，如截图工厂灰）、备注；长文本（申请原因/审批意见）整行可换行；空值 `-`。
- **审批历史时间线**（`h3`「审批历史」+ `ol[role="list"][data-r5a-timeline="approvalHistory"]`）：每条 `li[data-r5a-timeline-item]`：左侧圆点 + 竖线（时间线装饰 `aria-hidden`）；内容：时间（等宽 muted）、节点标题（如「采购负责人审批」「审批通过」，主文本）、元信息行「处理人：X · 动作：Y」（空值 `-`）、意见块「意见：Z」（文本换行；空 `-`）；时间线按时间正序纵向排列；空历史（如草稿行）显示「暂无审批历史」（空态文案未采集，标 `UNVERIFIED`）。
- 不提供向下游页面跳转/审批操作；「来源」等无证据字段不添加。
### 9.4.4 新增准入申请弹窗（短 Modal 520px，D-16 5 字段）与数据 Schema
- `#admission-modal.modal[role="dialog"][aria-modal="true"][aria-labelledby="admission-modal-title"][hidden]`，宽 `min(520px,100%)` 单列，body 内滚动；表单 `#admission-form[data-r5a-form="supplier-admission"]`，2 组：**申请对象**：`*供应商`（select，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）、`*申请准入品类`（select，ph=选择采购品类；8 项原样：原材料/电子元器件/生产设备/设备资产/五金结构件/服务/包装材料/工程）、`*申请合作工厂`（select，ph=选择工厂；DEMO 示例工厂 A/B；真实 2 项未采集 `UNVERIFIED`）；**说明**：申请原因（textarea，rows=3，maxlength=1000，`0 / 1000` 计数）、备注（textarea，rows=3，maxlength=500，`0 / 500` 计数）。
- 校验与提交：3 项必填（供应商/申请准入品类/申请合作工厂）；申请原因长度上限 1000 来自计数器（`VERIFIED` 文本）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
```js
// prototype/data/r5-batch4/supplier-admission-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4_DEMO['supplier-admission']）
window.SRM_R5_BATCH4_DEMO = window.SRM_R5_BATCH4_DEMO || {};
window.SRM_R5_BATCH4_DEMO['supplier-admission'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { approvalStatus: [{ value: '', label: '全部' }, { value: 'draft', label: '草稿' }, { value: 'pending', label: '审批中' }, { value: 'approved', label: '已通过' }, { value: 'rejected', label: '已驳回' }, { value: 'withdrawn', label: '已撤回' }], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, applyNo: 'DEMO_SA_0001', supplierLabel: '示例供应商 01', applyReason: '示例申请原因 01（DEMO）', applicant: '示例申请人 01', applyTime: '2026-12-17 11:52:14（示例）', approvalStatus: 'approved', approvalStatusLabel: '已通过', currentNode: '审批通过', approvalOpinion: '示例审批意见（DEMO）', approver: '示例审批人', approveTime: '2026-12-17 11:52:25（示例）', categoryLabel: '原材料', factoryLabel: '示例工厂 A', remark: '示例备注（DEMO）', approvalHistory: [ { time: '2026-12-17 11:52:15（示例）', node: '采购负责人审批', handler: '示例审批人', action: '通过', opinion: '示例审批意见（DEMO）' }, { time: '2026-12-17 11:52:25（示例）', node: '审批通过', handler: '示例审批人', action: '通过', opinion: '完成准入（DEMO）' } ], demo: true } /* …02–12（覆盖 5 种审批状态；草稿行 approvalHistory 为空） */ ],
  form: { categoryOptions: [ /* 8 项原样 */ ], factoryOptions: [{ value: 'f1', label: '示例工厂 A' }, { value: 'f2', label: '示例工厂 B' }] },
  detail: { kind: 'drawer', drawerId: 'admission-drawer', title: '准入申请详情', width: 560, fields: [ /* 13 项 */ ], timeline: { key: 'approvalHistory', title: '审批历史', emptyText: '暂无审批历史' } },
  moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/supplier-admission.js` 与 `prototype/data/r5-batch4/supplier-admission-demo.js`。**不修改 Batch 3 文件/代码**。
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4'`（优先 `window.SRM_R5_BATCH4_DEMO`）。`E2`（P0）**详情 Drawer 时间线块**：扩展 `detail` 支持 `fields` 之后追加 `timeline:{key, title, emptyText, items:[{time,node,handler,action,opinion}]}`（或统一 `blocks:[{kind:'fields'}, {kind:'timeline'}]`，与 `supplier-profile` Tab7 共用同一 `timeline` 渲染器）；渲染 `ol[role="list"]`/`li[data-r5a-timeline-item]`，时间/节点/处理人/动作/意见四段；空态 `emptyText`。`E3`（P1）`detail.width`（560px）与详情字段 `type:'tagMap'`（申请品类/合作工厂/审批状态 Tag）。`E4`（P1）`tagMaps`（approvalMap 五态）+ `statusMap` 均复用现有。其余沿用：3 字段筛选、8 列、`pagination:{pageSize:10, pageSizes:[10]}`、`rowActions:['detail']`、`create.groups` 2 组 5 字段（Modal 520，textarea + counter）、`#r5a-confirm-modal`（无删除动作，不触发）。
- **本页 hooks**：根 `[data-r5a-page="supplier-admission"]`；筛选 `form[data-r5a-filter="supplier-admission"]`（`name="supplierId"|"applyNo"|"approvalStatus"`）；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-admission"]`/`[data-r5a-tbody="supplier-admission"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="supplier-admission"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"][data-row-id]`；详情 `#admission-drawer[data-r5a-drawer="supplier-admission"]`（字段 `[data-r5a-detail-fields]`、时间线 `[data-r5a-timeline="approvalHistory"]`）；新增 `[data-r5a-action="open-create"]` → `#admission-modal`/`#admission-form`（字段 `#admission-f-supplierId|categoryId|factoryId|applyReason|remark`）；无 note/create 以外的弹窗、无 more。配置：`pageKey:'supplier-admission', prefix:'admission', storeKey:'r5-batch4', breadcrumb:['供应商管理','准入申请'], perm:'sup:admission:list', filter, columns[8], tagMaps:{approvalMap, categoryMap, factoryMap}, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail'], moreMenu:null, create:{modalId:'admission-modal', width:520, fields[5]}, detail:{drawerId:'admission-drawer', width:560, fields[13], timeline:{key:'approvalHistory', title:'审批历史', emptyText:'暂无审批历史'}}, demoDataKey:'supplier-admission'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 8 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1120）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽（字段单列、时间线纵向）、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、审批状态/申请品类/合作工厂 Tag 文字+颜色、时间线 `ol/li` 列表语义（装饰线 `aria-hidden`）、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ Drawer 脚注「字段/时间线结构已采集（VERIFIED 文本）；交互/提交/审批未验证（UNVERIFIED）」；申请单号/供应商/原因/申请人/审批意见全为中性 DEMO（如 `DEMO_SA_0001`、`示例审批人`、`示例申请原因 01`）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：审批写入动作（通过/驳回/提交/撤回）无证据（不添加）；审批状态列表 Tag 配色（仅详情见 已通过 绿）；审批历史空态文案；多条历史滚动/长意见换行；供应商 91 项/工厂 2 项真实选项（不抄录）；查询/分页/详情/提交结果；申请原因 1000 字/备注 500 字校验；其他角色权限；真实数据值。待 owner 确认（不阻塞）：新增 Modal 520px 单列（D-16 短表单）；详情 Drawer 560px + 时间线在字段区下方；审批状态五态配色；DEMO 12 条（5 种状态、草稿行空历史）；无页头时为设计补充页头。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 准入申请；`/supplier/admission`；`sup:admission:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-admission`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「准入申请」；面包屑「供应商管理>准入申请」；无 H1 | 标题/面包屑 | `.page-head` H1「准入申请」+ 说明 + DEMO 徽标；面包屑「供应商管理 / 准入申请」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-05） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：供应商下拉（全部供应商；91 项真实） | 枚举筛选 | `select[name="supplierId"]`（全部供应商 + 示例供应商 01–03） | 查询联动；重置回「全部供应商」 | 保留形态；真实选项不抄录、DEMO 占位 | 覆盖 | `VERIFIED` 形态 / 选项 `UNVERIFIED` |
| `F-04` | 筛选：申请单号 input（ph=申请单号） | 关键字筛选 | `input[name="applyNo"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：审批状态下拉（草稿/审批中/已通过/已驳回/已撤回） | 枚举筛选 | `select[name="approvalStatus"]`（全部 + 5 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 「+ 新增准入申请」→ 5 字段弹窗 | 创建准入申请 | `#admission-modal`（520px 单列 2 分组）；5 字段一一对应 | 3 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/必填/控件/计数；短 Modal（UX-04） | 覆盖 5/5 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 8 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-admission"]` 8 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；8 列可达 | 保留列/顺序；修复 3 列不可见（UX-01） | 覆盖 8/8 | `VERIFIED` 列清单 |
| `F-09` | 审批状态 Tag（5 态） | 状态展示 | Tag：草稿 neutral / 审批中 info / 已通过 success / 已驳回 danger / 已撤回 neutral | 按 DEMO 渲染 | 仅用证据内 5 状态词；D-10 配色（列表配色未观察） | 覆盖 | 词表 `VERIFIED` / 配色 `UNVERIFIED` |
| `F-10` | 当前节点列 | 流程节点展示 | 文本列（空 `-`）+ `title` | 按 DEMO 渲染 | 保留列/字段 | 覆盖 | `VERIFIED` |
| `F-11` | 行内「详情」→ Drawer 13 字段 + 审批历史时间线 | 只读详情 | `#admission-drawer`（560px，13 字段 + 时间线，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留 13 字段/时间线结构与文案；强化时间线层级与长文本可读（UX-02） | 覆盖 13/13 + 时间线 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-12` | 分页（共 26 条/10条/页/3 页/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉与前往页 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限 `sup:admission:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-15` | 顶部多页签「准入申请」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-admission-1440x1000.png` | `#view-supplier-admission` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch4/supplier-admission-390x844.png` | `#view-supplier-admission` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 详情 Drawer（13 字段 + 审批历史时间线） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-admission-detail-1440x1000.png` | `#view-supplier-admission` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增准入申请 Modal（5 字段 / 520px） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-admission-add-1440x1000.png` | `#view-supplier-admission` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4A 五页验收 **408/408 PASS**（每视口 136 项：1440×1000 / 1024×900 / 390×844；其中 supplier-profile 41、supplier-contact 21、supplier-qualification 25、supplier-admission 19、supplier-cooperation 30）；同轮回归 **336/336 PASS**（每视口 112 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认（含 `#confirm-modal` 隔离）+ Batch 1 首页/消息 + foundation/design-demo + 剩余真实占位（supplier-classify）+ Batch 3 7 页（含 base-price 空态重进重置、system-file「打开」标签））；Batch 3 原 556 项套件重跑 **556/556 PASS**（184/186/186）。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/状态 Tag/行操作/详情 Drawer 或 Tab/弹窗或 Drawer 校验/确认/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅本地 DEMO 或只读安全占位；三视口无溢出 | 3 字段筛选（供应商 / 申请单号 / 审批状态 5 项原样：草稿/审批中/已通过/已驳回/已撤回）；8 列全部可达（申请单号 mono / 供应商 / 申请原因 / 申请人 / 申请时间 / 审批状态 Tag / 当前节点 / 操作）；行内**仅「详情」**，无审批/编辑/删除/更多；审批状态 5 态 Tag；12 条 DEMO 2 页（草稿 2 条等）；筛选 草稿→2、单号 DEMO_SA_0012→1、供应商 s2→3；详情 Drawer 560px 13 字段（申请单号 mono、审批状态/申请品类/合作工厂 Tag 等）+ 审批历史时间线（ol role=list、li[data-r5a-timeline-item]、标记 aria-hidden，2 节点：采购负责人审批/审批通过；草稿行显示「暂无审批历史」）；无输入控件、无底部按钮；新增准入申请 Modal 520px 单列 5 字段 2 组 3 必填（供应商/申请品类 8 项/合作工厂），申请原因 0/1000、备注 0/500 计数。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：8 列全可达、行内仅详情、5 态 Tag、Drawer 560 + 13 字段 + 时间线/空历史、Modal 520 5 字段 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="sup:admission:list"`/`.page-head`（原无 H1，设计补齐）；3 字段筛选（供应商 全部+3 示例、申请单号、审批状态 全部+5 项原样）+ 查询/重置/Enter/No-result＋重置；8 列（无 ID）全部可达（容器滚动 + 操作列 sticky），申请单号等宽 `r5a-mono`；12 条 DEMO、10 条/页 2 页、仅 10 条/页下拉；行内仅「详情」（无审批/编辑/删除/更多）；审批状态 Tag 仅证据内 5 态（草稿/审批中/已通过/已驳回/已撤回）；详情 Drawer 560px（标题「准入申请详情」）13 字段严格按序 + 审批历史时间线（`ol[role=list]`、2 个 `li[data-r5a-timeline-item]`、`aria-hidden` 装饰标记、时间/节点/处理人·动作/意见块；草稿行时间线 0 节点 + 原文「暂无审批历史」）；Drawer 无 input/textarea/select、无 body 按钮、无底部按钮/说明，仅 X+Esc/遮罩；新增准入申请 520px 短 Modal 5 字段 2 分组 3 必填（供应商/申请准入品类 8 项原样/申请合作工厂 示例 A/B；申请原因 0/1000、备注 0/500），空提交错误摘要/3 项 `aria-invalid`/首错聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；审批写入/通过/驳回无证据故不提供入口；写入类仅只读提示/确认/本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/`aria-current`；Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；时间线列表语义 `ol[role=list]`/`li`、装饰标记 `aria-hidden`；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；8 列宽表仅在容器内滚动、操作列 sticky；560px 详情 Drawer 与 520px Modal 在桌面按设定宽度、在 390 全宽/366px 居中且无溢出；Logo 170×24；本地 75 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4A 设计；本页 §9.6 引用的 4 张 `r5-batch4/supplier-admission-*.png` 全部存在且为 DEMO 数据；24 张 r5-batch4 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/申请单号/申请人/审批人/审批意见；全部为 `DEMO_SA_000x`、示例申请人/审批人、示例原因/意见等中性值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入/审批 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 93/93 通过（主套件 84 + 专项补充 9，三视口）；Batch 4A 五页独立验收合计 768/768 通过（1440×1000 257、1024×900 256、390×844 255），0 失败；同轮回归 105/105 通过（Batch 2A 8 页、Batch 2B 8 页、Batch 3 7 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/时间线/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1；详情行标注 PARTIAL |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-admission.js` + `prototype/data/r5-batch4/supplier-admission-demo.js` + 共享 `r5-list-engine.js`（Batch 4A E1–E9 扩展）/ `r5-batch4.css`；自测 408/408 PASS（见 §9.7）；独立 QA 768/768 通过（本页 93/93），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；审批写入动作（无证据，不添加）、审批状态列表配色、审批历史空态文案、多条历史滚动/长意见换行、供应商 91/工厂 2 真实选项、查询/分页/详情/提交结果、申请原因 1000/备注 500 真实校验、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
