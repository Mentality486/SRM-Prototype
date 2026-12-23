# 页面级交付记录 · `supplier-exit`（供应商管理 / 退出管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4B（供应商管理第二批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-exit` / 退出管理 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 退出管理（MENU_TREE 排序 9） |
| 原路由 / 组件 / 权限标识 | `/supplier/exit` · `supplier/exit/index` · `sup:exit:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 退出管理」→ `data-view="supplier-exit"` / `#view-supplier-exit` / `data-page-key="supplier-exit"`；导航 leaf id `supplier-exit` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-exit`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 只读列表页（3 字段筛选 + **9 列** + `10条/页` 分页；默认 0 行空态「暂无数据」）+ B4「退出申请」弹窗（短 Modal 520px，D-16 4 字段）；**仅「退出申请」入口，无审批/编辑/删除等行内动作证据（不添加）** |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 3 字段筛选（审批状态 5 项已采集）、9 列、按钮 搜索/重置/退出申请、空态「暂无数据」、分页 共 0 条、退出申请弹窗 4 字段（退出类型默认「主动退出」）`VERIFIED`（仅打开/取消）；**数据态表格行与行内动作为 0 行（§7 明示不可见）；审批写入动作无证据（不添加）；查询/分页/提交结果、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·退出管理行、§3 退出申请、§3c 审批状态选项；`raw/pages/supplier-exit-ex.txt`、`raw/v2/add-supplier-exit.txt`、`raw/v2/opts-supplier-exit.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-exit.png`（列表：0 行空态「暂无数据」；1440 下筛选两行 + 「退出申请」按钮条 + 表格可见 申请单号/供应商/退出类型/退出原因 + 固定操作列）、`add-supplier-exit.png`（退出申请弹窗）；截图含真实供应商选项，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「退出管理」；面包屑「供应商管理>退出管理」；**列表无 H1 页头**；筛选两行：供应商[select ph=全部供应商；91 项真实供应商名，不抄录]、申请单号[input ph=申请单号]、审批状态[select ph=全部；选项 草稿/审批中/已通过/已驳回/已撤回]；第二行「搜索」「重置」；「+ 退出申请」独立按钮条；表格 **9 列（无 ID）**：申请单号、供应商、退出类型、退出原因、申请人、申请时间、审批状态、退出时间、操作；**1440 截图仅见前 4 列 + 固定操作列，申请人/申请时间/审批状态/退出时间 4 列不可见**；首屏 **0 行**；表体居中空态「暂无数据」；分页「共 0 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 退出申请弹窗（仅打开后取消） | 标题「退出申请」；4 字段：`*供应商`[select ph=选择供应商]、`*退出类型`[select，截图默认「主动退出」]、退出原因[textarea 0/1000]、备注[textarea 0/500]；底部「取消」「确定」（`VERIFIED` 字段/必填/控件/默认值/计数/按钮；提交 `UNVERIFIED`） |
| 证据差异与限制 | 数据态不可见：`raw/pages/supplier-exit-ex.txt` 与截图均 0 行「暂无数据」，§7 明示 0 数据页数据态不可见 → **数据行样式与行内操作（操作列按钮/详情/审批/编辑/删除）`UNVERIFIED`，不编造；无审批写入证据 → 不添加通过/驳回等按钮**；退出类型仅见「主动退出」默认值，其余选项未采集（`UNVERIFIED`）；审批状态 Tag 配色未观察（按 D-10 候选）；退出时间取值/格式未采集（DEMO 示例日期/`-`）；供应商 91 项真实名不抄录；筛选主按钮「搜索」→ 按 D-01 统一「查询」；`raw` filters 末项 `"[]"` 为残留（按 3 个有效筛选）；查询/分页/提交结果、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 退出管理；`/supplier/exit`；`sup:exit:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「退出管理」；面包屑「供应商管理>退出管理」；列表无 H1 页头 | 页面加载 | `supplier-exit.png` | `VERIFIED` |
| `F-03` | 筛选：供应商 | 下拉 ph=全部供应商（91 项真实供应商名，不抄录） | 筛选卡 | `opts-supplier-exit.txt` | `VERIFIED` 形态 / 选项不抄录 |
| `F-04` | 筛选：申请单号 | 文本输入，ph=申请单号 | 筛选卡 | `supplier-exit-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：审批状态 | 下拉 ph=全部；选项 草稿/审批中/已通过/已驳回/已撤回 | 筛选卡 | `opts-supplier-exit.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 退出申请入口 + 弹窗 | 「+ 退出申请」按钮条；弹窗 4 字段（2 必填；退出类型 select 默认 主动退出；退出原因 0/1000、备注 0/500）+ 取消/确定；仅打开/取消 | 按钮条 | `add-supplier-exit.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 9 列（无 ID）：申请单号、供应商、退出类型、退出原因、申请人、申请时间、审批状态、退出时间、操作 | 主内容区 | `supplier-exit-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-09` | 审批状态列 | 审批状态（5 态：草稿/审批中/已通过/已驳回/已撤回）；列表 1440 不可见 | 审批状态列 | 清单；`opts-supplier-exit.txt` | 词表 `VERIFIED` / 配色 `UNVERIFIED` |
| `F-10` | 退出类型列 | 退出类型列（弹窗默认 主动退出；其他类型未采集） | 退出类型列 | 清单；`add-supplier-exit.png` | 列 `VERIFIED` / 选项文本 `UNVERIFIED` |
| `F-11` | 退出时间列 | 退出时间列（1440 不可见；取值/与审批状态关系未采集） | 退出时间列 | 清单 | 列 `VERIFIED` / 取值 `UNVERIFIED` |
| `F-12` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」，分页 共 0 条 | 表格区域 | 截图；`supplier-exit-ex.txt` | `VERIFIED`（文案/位置） |
| `F-13` | 数据态 + 行内操作 | 数据行样式与操作列按钮（详情/审批/编辑/删除等）均未采集 | 表格区域/操作列 | §7；清单 cols | `UNVERIFIED`（不编造） |
| `F-14` | 分页 | 共 0 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限/可见性 | `sup:exit:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「退出管理」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 9 列表格在 1440 下仅见前 4 列 + 固定操作列，**申请人/申请时间/审批状态/退出时间 4 列不可见**且无可见横向滚动提示；审批状态（流程核心）与退出时间默认不可见 | 高 | 截图（可见列 vs DOM 9 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 9 列全部可达，390 下仅容器滚动 |
| `UX-02` | 审批状态 5 态 | 审批状态 5 态（草稿/审批中/已通过/已驳回/已撤回）在数据态配色无证据，列表可见处无状态 Tag；与准入申请 5 态词表相同但本页未观察 Tag | 中 | 清单；`opts-supplier-exit.txt`；§7 | Tag 五态（D-10 候选）：草稿 `.tag-neutral` / 审批中 `.tag-info` / 已通过 `.tag-success` / 已驳回 `.tag-danger` / 已撤回 `.tag-neutral`；文字+圆点+颜色；不新增证据外状态词 |
| `UX-03` | 无审批动作（证据缺口） | 页面名为「退出管理」但截图无审批按钮，清单 allbtns 仅 搜索/重置/退出申请；审批写入动作无证据 | —（证据缺口） | 清单；截图；§7 | 严格按证据**不添加**审批/通过/驳回/编辑/删除按钮；本页定位为申请列表 + 退出申请入口；审批能力若在其他位置未采集，记录 `UNVERIFIED` 交 owner 确认 |
| `UX-04` | 退出申请弹窗 | 4 字段 2 个 textarea（0/1000、0/500）无分组；退出类型默认「主动退出」但无其他选项可见说明；无错误摘要证据 | 低 | `add-supplier-exit.png` | 短 Modal 520px 单列 + 2 分组（申请对象 / 说明）+ label 在上 + 计数右下；错误摘要 + 首错聚焦；退出类型仅展示已采集「主动退出」并注明其余选项未采集 |
| `UX-05` | 页面分区/筛选 | 无 H1 页头；3 个筛选字段分两行（搜索/重置落第二行）；「+ 退出申请」独立按钮条分离；主按钮「搜索」与 D-01 不一致 | 低 | 截图 | `.page-head` H1「退出管理」+ 说明 + DEMO 徽标 + 主操作「退出申请」；响应式筛选网格（1440 单行 3 字段 + 查询/重置）；统一「查询」 |
| `UX-06` | 空态/状态覆盖 | 空态为表体纯文字「暂无数据」，无说明/行动引导；未观察 Loading/No-result/Error | 低 | 截图；§7 | 结构化空态（图标 +「暂无数据」说明 + 主按钮「退出申请」）；复用 `.skeleton-table`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3/4A 空态切换/只读提示/确认等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-exit" id="view-supplier-exit" data-page-key="supplier-exit" data-demo-view="true" hidden>`；面包屑「供应商管理 / 退出管理」；`data-perm="sup:exit:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SUPPLIER · EXITS`、H1「退出管理」、说明「供应商退出申请与审批状态查询（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换；审批写入动作未采集，不提供审批按钮）」、`DEMO 演示数据` 徽标；右侧主操作「退出申请」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）。无详情、无更多、无审批/编辑/删除。
### 9.4.2 筛选、9 列表格与空态
- 筛选：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="applyNo"]` input（ph=申请单号）、`[name="approvalStatus"]` select（全部 + 5 项原样：草稿/审批中/已通过/已驳回/已撤回）；查询/重置回第 1 页；Enter 提交。
- 9 列全保留、顺序不变（无 ID）：申请单号（等宽 mono 主文本，如 `DEMO_EX_0001`）、供应商（弹性截断 + `title`）、退出类型（文本，如 主动退出；Tag 候选 `.tag-neutral` 或纯文本）、退出原因（弹性截断 + `title`）、申请人、申请时间（等宽 `YYYY-MM-DD HH:mm:ss`）、审批状态（Tag：草稿 `.tag-neutral` / 审批中 `.tag-info` / 已通过 `.tag-success` / 已驳回 `.tag-danger` / 已撤回 `.tag-neutral`）、退出时间（等宽，未退出行 `-`）、操作（`.is-actions` 右对齐，sticky right 候选；**数据态行内动作未采集 → 示例行渲染 `—`** + `title="数据态操作未采集（UNVERIFIED）"`，不添加审批/编辑/删除按钮）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 9 列保留可见，表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无退出申请记录，可点击下方按钮发起退出申请（DEMO 演示）」+ 主按钮「退出申请」（`[data-r5a-action="open-create"]`）；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ `10条/页` + 页码 1（上/下页禁用）+ 前往页。
- **DEMO 切换（候选，待 owner 确认）**：在空态与 12 条中性示例行间切换（`DEMO_EX_0001…12`、`示例供应商 01–05`、退出类型 主动退出、退出原因 `示例退出原因 01…12`、申请人 `示例申请人 01`、申请时间示例、审批状态 已通过×4/审批中×3/草稿×2/已驳回×2/已撤回×1、退出时间 已通过行 `2026-12-20（示例）` 其余 `-`；2 页），仅本地状态、不写入；示例行操作列仅 `—` 占位。
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 退出申请弹窗（短 Modal 520px，D-16 4 字段）
- `#exit-modal.modal[role="dialog"][aria-modal="true"][aria-labelledby="exit-modal-title"][hidden]`，宽 `min(520px,100%)` 单列，body 内滚动；表单 `#exit-form[data-r5a-form="supplier-exit"]`，2 组：**申请对象**：`*供应商`（select，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）、`*退出类型`（select，默认 主动退出；仅展示已采集的「主动退出」，其余类型未采集 `UNVERIFIED`）；**说明**：退出原因（textarea，rows=3，maxlength=1000，`0 / 1000` 计数）、备注（textarea，rows=2，maxlength=500，`0 / 500` 计数）。
- 校验与提交：2 项必填（供应商/退出类型）；退出原因长度上限 1000、备注 500 来自界面计数（`VERIFIED` 文本）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch4b/supplier-exit-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4B_DEMO['supplier-exit']）
window.SRM_R5_BATCH4B_DEMO = window.SRM_R5_BATCH4B_DEMO || {};
window.SRM_R5_BATCH4B_DEMO['supplier-exit'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { approvalStatus: [{ value: '', label: '全部' }, { value: 'draft', label: '草稿' }, { value: 'pending', label: '审批中' }, { value: 'approved', label: '已通过' }, { value: 'rejected', label: '已驳回' }, { value: 'withdrawn', label: '已撤回' }], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, applyNo: 'DEMO_EX_0001', supplierLabel: '示例供应商 01', exitType: 'active', exitTypeLabel: '主动退出', exitReason: '示例退出原因 01（DEMO）', applicant: '示例申请人 01', applyTime: '2026-12-17 11:52:14（示例）', approvalStatus: 'approved', approvalStatusLabel: '已通过', exitTime: '2026-12-20 10:00:00（示例）', remark: '示例备注（DEMO）', demo: true } /* …12 条；草稿×2/审批中×3/已通过×4/已驳回×2/已撤回×1；默认不显示 */ ],
  form: { exitTypes: [{ value: 'active', label: '主动退出' }] },
  detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/supplier-exit.js` 与 `prototype/data/r5-batch4b/supplier-exit-demo.js`。**不修改 Batch 4A 记录/代码或任何 prototype 文件。**
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4b'`（优先 `window.SRM_R5_BATCH4B_DEMO`，回退 4A/2B/2A）。`E2`（P0）**默认空态 + 定制空态 + DEMO 示例行切换**（共用一次实现）：`startEmpty:true` + `emptyState:{inTable:true, icon, title:'暂无数据', desc, actionLabel:'退出申请', action:'open-create'}` + `demoRowsToggle:true`。`E3`（P0）**`columns` 空操作占位** `emptyActionText:'—'`（`rowActions:[]` 时渲染 `—` + `title`；与 `evaluation/risk/portalChange` 共用）。`E4`（P1）`tagMaps`（`approvalMap` 五态复用准入申请同一映射、`exitTypeMap`）；`create.groups` 2 组 4 字段（Modal 520）。其余沿用：3 字段筛选、9 列、`pagination:{pageSize:10, pageSizes:[10]}`、`moreMenu:null`、`detail:null`、`#r5a-confirm-modal`。
- **本页 hooks**：根 `[data-r5a-page="supplier-exit"]`；筛选 `form[data-r5a-filter="supplier-exit"]`（`name="supplierId"|"applyNo"|"approvalStatus"`）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-exit"]`/`[data-r5a-tbody="supplier-exit"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]`）；分页 `nav[data-r5a-pagination="supplier-exit"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；新增 `[data-r5a-action="open-create"]` → `#exit-modal`/`#exit-form`（字段 `#exit-f-supplierId|exitType|exitReason|remark`）；**无 row-action 节点/无详情/无更多/无审批按钮**。配置：`pageKey:'supplier-exit', prefix:'exit', storeKey:'r5-batch4b', breadcrumb:['供应商管理','退出管理'], perm:'sup:exit:list', filter, columns[9], tagMaps:{approvalMap, exitTypeMap}, pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'退出申请', action:'open-create'}, demoRowsToggle:true, rowActions:[], emptyActionText:'—', moreMenu:null, create:{modalId:'exit-modal', width:520, fields[4]}, detail:null, demoDataKey:'supplier-exit'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1200）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、空态块自适应、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+圆点+颜色、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」+ 页脚注说明审批动作未采集、不提供审批按钮；供应商/单号/原因/申请人全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式与行内操作（DEMO 仅 `—` 占位）；审批写入动作（通过/驳回/提交/撤回）无证据（不添加）；退出类型其余选项；审批状态 Tag 配色；退出时间取值/格式与审批状态关系；供应商 91 项真实选项（不抄录）；查询/分页/提交结果；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：默认 0 行空态 + DEMO 示例行切换（12 条）；操作列 `—` 占位且无审批/编辑/删除按钮；宽 Modal 520px 与 2 分组；退出类型仅「主动退出」；9 列 sticky 操作列 + 容器滚动。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 退出管理；`/supplier/exit`；`sup:exit:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-exit`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「退出管理」；面包屑「供应商管理>退出管理」；无 H1 | 标题/面包屑 | `.page-head` H1「退出管理」+ 说明 + DEMO 徽标；面包屑「供应商管理 / 退出管理」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-05） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：供应商下拉（全部供应商；91 项真实） | 枚举筛选 | `select[name="supplierId"]`（全部供应商 + 示例供应商 01–03） | 查询联动；重置回「全部供应商」 | 保留形态；真实选项不抄录、DEMO 占位 | 覆盖 | `VERIFIED` 形态 / 选项 `UNVERIFIED` |
| `F-04` | 筛选：申请单号 input（ph=申请单号） | 关键字筛选 | `input[name="applyNo"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：审批状态下拉（5 项） | 枚举筛选 | `select[name="approvalStatus"]`（全部 + 5 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 「+ 退出申请」→ 4 字段弹窗（退出原因 0/1000、备注 0/500） | 发起退出申请 | `#exit-modal`（520px 单列 2 分组）；4 字段一一对应 | 2 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/必填/控件/默认/计数；短 Modal（UX-04） | 覆盖 4/4 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 9 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-exit"]` 9 列 + 容器滚动 + 操作列 sticky | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序；修复 4 列不可见（UX-01） | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-09` | 审批状态（5 态） | 状态展示 | Tag：草稿 neutral / 审批中 info / 已通过 success / 已驳回 danger / 已撤回 neutral | 按 DEMO 渲染 | 仅用证据内 5 状态词；D-10 配色（原配色未观察，UX-02） | 覆盖 | 词表 `VERIFIED` / 配色 `UNVERIFIED` |
| `F-10` | 退出类型列 | 退出类型展示 | 文本（如 主动退出）；Tag 候选 | 按 DEMO 渲染 | 保留列；仅已采集「主动退出」并注明其他类型未采集 | 覆盖 | 列 `VERIFIED` / 选项 `UNVERIFIED` |
| `F-11` | 退出时间列 | 退出时间展示 | 等宽日期时间列（未退出 `-`） | 按 DEMO 渲染 | 保留列；取值规则 `UNVERIFIED` | 覆盖 | 列 `VERIFIED` / 取值 `UNVERIFIED` |
| `F-12` | 空态「暂无数据」 | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「退出申请」） | 点击主按钮打开 `#exit-modal` | 保留原文案 + 结构化空态（UX-06） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-13` | 数据态 + 行内操作（未采集） | 数据行/行操作 | 示例行 + 操作列 `—` 占位（`title` 未采集说明） | 不添加审批/编辑/删除/详情/更多 | 不编造未采集动作（UX-03） | 覆盖（占位） | `UNVERIFIED` |
| `F-14` | 分页（共 0 条/10条/页/1 页/前往） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用；示例行 12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；切换/筛选回页 1 | 保留结构（含 0 条分页与条数下拉） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `sup:exit:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-17` | 顶部多页签「退出管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-exit-1440x1000.png` | `#view-supplier-exit` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch4b/supplier-exit-390x844.png` | `#view-supplier-exit` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条 2 页） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-exit-sample-rows-1440x1000.png` | `#view-supplier-exit` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 退出申请 Modal（4 字段 / 520px） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-exit-application-1440x1000.png` | `#view-supplier-exit` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4B 五页验收 **324/324 PASS**（每视口 108 项：1440×1000 / 1024×900 / 390×844；其中 supplier-classify 21、supplier-evaluation 33、supplier-risk 18、supplier-exit 19、supplier-portal-change 17）；同轮回归 **180/180 PASS**（每视口 60 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + Batch 3 7 页（含 system-file「打开」标签、base-price 空态重进重置）+ Batch 4A 5 页（含 7-Tab 详情、联系人/资质空态切换与重进重置）+ 剩余真实占位（procurement-req））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/空态/DEMO 切换/弹窗或抽屉交互/校验/重进空态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO；三视口无溢出 | 3 字段筛选（供应商 / 申请单号 / 审批状态 5 项原样）；9 列全可达（容器滚动 + sticky 操作列），申请单号 mono、审批状态 5 态 Tag（草稿 neutral/审批中 info/已通过 success/已驳回 danger/已撤回 neutral）、退出时间未退出 `-`，操作列仅 `—` 占位，**无审批/通过/驳回/编辑/删除/详情/更多按钮**；**默认 0 行空态**（9 表头 +「暂无数据」+「退出申请」+ 共 0 条 + 1/1 禁用）；DEMO 切换 12 条 2 页（已通过×4/审批中×3/草稿×2/已驳回×2/已撤回×1；已通过含退出时间，其余 `-`）；退出申请 Modal 520px 2 组 4 字段 2 必填（供应商/退出类型默认「主动退出」仅 1 选项，退出原因 0/1000、备注 0/500 计数）；空提交报 supplierId（退出类型默认满足）并聚焦、有效提交仅关闭 + Toast；筛选 approved→4、draft→2、单号 DEMO_EX_0012→1、供应商 s2→3；离开重进恢复空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：无审批/编辑/删除按钮、操作列仅 —、9 列全可达、审批状态 5 态 Tag、退出申请 4 字段 520、重进空态 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「退出管理」/`data-perm="sup:exit:list"`/`.page-head`；3 字段筛选（供应商 全部+3 示例、申请单号 ph=申请单号、审批状态 全部+5 项原样）+ 查询/重置/Enter/No-result＋重置；9 列（无 ID）全部可达（容器滚动 + sticky 操作列），申请单号等宽 `r5a-mono`，申请人/申请时间/审批状态/退出时间不丢失；操作列仅 `—` + `title="数据态操作未采集（UNVERIFIED）"`、无审批/通过/驳回/编辑/删除/详情/更多按钮；默认 0 行空态（9 表头 +「暂无数据」+ 说明 +「退出申请」+ 共 0 条 + 第 1/1 页禁用）；DEMO 切换 12 条 2 页（已通过×4/审批中×3/草稿×2/已驳回×2/已撤回×1）；退出类型 Tag「主动退出」，审批状态 5 态 Tag（草稿 neutral / 审批中 info / 已通过 success / 已驳回 danger / 已撤回 neutral），已通过行不含 `-` 退出时间、待处理行退出时间 `-`；筛选 已通过=4、草稿=2、单号 DEMO_EX_0012=1、供应商 s2=3、无结果与重置；退出申请 520px 宽 Modal 2 分组 4 字段 2 必填（供应商/退出类型默认「主动退出」仅 1 选项；退出原因 0/1000、备注 0/500），空提交阻断 supplierId（退出类型默认满足）并聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常；页头与空态主操作打开同一 `#exit-modal`；离开重进恢复 0 行空态 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；无审批/编辑/删除/详情/更多入口与证据一致（操作列仅 `—`）；审批状态仅证据内 5 词；写入类仅 Toast 或本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/`aria-current`；空态↔示例行切换；Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；独立 `#r5a-confirm-modal` 与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；9 列宽表仅在容器内滚动、操作列 sticky；520px Modal 在桌面按设定宽度、在 390 为 366px 居中且无溢出；Logo 170×24；本地 86 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4B 设计；本页 §9.6 引用的 4 张 `r5-batch4b/supplier-exit-*.png` 全部存在且为 DEMO 数据；22 张 r5-batch4b 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/退出原因/申请人/单号；`DEMO_EX_000x`、示例供应商/申请人/原因等中性 DEMO；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3/4A 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入/审批 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 81/81 通过（主套件 78 + 专项补充 3，三视口）；Batch 4B 五页独立验收合计 643/643 通过（1440×1000 215、1024×900 214、390×844 214），0 失败；同轮回归 129/129 通过（Batch 4A 5 页、Batch 3 7 页、Batch 2A 8 页、Batch 2B 8 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/筛选/退出申请弹窗结构）；数据态 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-exit.js` + `prototype/data/r5-batch4b/supplier-exit-demo.js` + 共享 `r5-list-engine.js`（Batch 4B E1–E9 扩展）/ `r5-batch4b.css`；自测 324/324 PASS（见 §9.7）；独立 QA 643/643 通过（本页 81/81），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；数据态表格行样式与行内操作（DEMO 仅 `—`）、审批写入动作（无证据不添加）、退出类型其余选项、审批状态 Tag 配色、退出时间取值/格式与状态关系、供应商 91 项真实选项、查询/分页/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
