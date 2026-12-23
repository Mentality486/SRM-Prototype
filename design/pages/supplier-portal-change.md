# 页面级交付记录 · `supplier-portal-change`（供应商管理 / 门户变更审核）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4B（供应商管理第二批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-portal-change` / 门户变更审核 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 门户变更审核（MENU_TREE 排序 10） |
| 原路由 / 组件 / 权限标识 | `/supplier/portalChange` · `supplier/portalChange/index` · `sup:portal-change:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 门户变更审核」→ `data-view="supplier-portal-change"` / `#view-supplier-portal-change` / `data-page-key="supplier-portal-change"`；导航 leaf id `supplier-portal-change` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-portal-change`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **扁平只读审核列表页**（无卡片包裹、无 H1 页头、无分页器；3 字段筛选 + **仅「查询」按钮（无重置、无新增）** + **9 列**）；默认 0 行空态「暂无数据」；无新增/编辑/审批动作证据（行内操作列 `—` 占位） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 3 字段筛选（变更类型 4/状态 4 已采集）、**仅 1 个「查询」按钮**、9 列、无分页器、空态「暂无数据」`VERIFIED`；**数据态表格行与行内操作（操作列）为 0 行 + §7 明示未验证；查询交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·门户变更审核行、§3c 变更类型/状态选项、§3 补充「供应商门户变更审核页仅有「查询」无新增入口」；`raw/pages/supplier-portalChange-ex.txt`、`raw/v2/opts-supplier-portalChange.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-portalChange.png`（列表：**整页扁平原型**——无白卡卡片、无页头 H1；筛选条直接铺在页面背景上；其下直接为全宽表格；0 行空态「暂无数据」；**无分页器**）；截图无数据行，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「门户变更审核」；面包屑「供应商管理>门户变更审核」；**列表无 H1 页头**；**无卡片容器**（筛选条与表格直接位于页面背景，宽度占满内容区）；筛选单行：变更类型[select ph=全部；选项 企业资料/联系人/银行账户/开票信息]、状态[select ph=全部；选项 待审核/已通过/已驳回/已撤回]、供应商ID[input ph=精确匹配] + **仅一个「查询」主按钮**（`btns:["查询"]`、`allbtns:["查询"]`——**无「重置」、无「新增」/无任何 create 按钮**）；表格 **9 列（无 ID）**：申请单号、供应商ID、变更类型、动作、业务ID、原因、状态、提交时间、操作；**1440 截图 9 列全部可见**（无列裁切）；首屏 **0 行**；表体居中空态「暂无数据」；**无分页器**（`pager:""`，无 共 N 条/每页条数/前往页）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 数据态/行内操作 | 0 行，无数据态截图；§7 明示 0 数据页数据态不可见 → 数据行样式、操作列按钮（审核/详情/通过/驳回等）均 `UNVERIFIED`，**不编造**；无新增入口（§3 补充明确） |
| 证据差异与限制 | 本页与同模块其他页面布局不同：无卡片容器/无 H1 页头/无分页器/无「重置」/无「新增」；「动作」列词表（如新增/修改/删除等）未采集；供应商ID 为精确匹配输入（无下拉，用户需输入准确 ID）；「业务ID」含义/来源未采集；原因列长度/截断未采集；`raw` filters 末项 `"[]"` 为残留（按 3 个有效筛选）；查询交互、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 门户变更审核；`/supplier/portalChange`；`sup:portal-change:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「门户变更审核」；面包屑「供应商管理>门户变更审核」；列表无 H1 页头 | 页面加载 | 截图 | `VERIFIED` |
| `F-03` | 筛选：变更类型 | 下拉 ph=全部；选项 企业资料/联系人/银行账户/开票信息 | 筛选条 | `opts-supplier-portalChange.txt` | `VERIFIED` 选项 |
| `F-04` | 筛选：状态 | 下拉 ph=全部；选项 待审核/已通过/已驳回/已撤回 | 筛选条 | `opts-supplier-portalChange.txt` | `VERIFIED` 选项 |
| `F-05` | 筛选：供应商ID | 文本输入，ph=精确匹配 | 筛选条 | `supplier-portalChange-ex.txt`；截图 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 查询按钮 | **仅「查询」主按钮**；无「重置」按钮、无「新增」/create 入口 | 筛选条 | `supplier-portalChange-ex.txt`（btns:["查询"]）；截图；§3 补充 | `VERIFIED`（按钮存在/无其他按钮）/ 结果 `UNVERIFIED` |
| `F-07` | 表格列 | 9 列（无 ID）：申请单号、供应商ID、变更类型、动作、业务ID、原因、状态、提交时间、操作 | 主内容区 | `supplier-portalChange-ex.txt`；截图（9 列全显） | `VERIFIED` 列清单 |
| `F-08` | 变更类型列 | 变更类型（企业资料/联系人/银行账户/开票信息）；数据态展示未采集 | 变更类型列 | 清单；选项文本 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-09` | 状态列 | 状态（待审核/已通过/已驳回/已撤回）；数据态展示/Tag 配色未采集 | 状态列 | 清单；选项文本 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-10` | 动作 / 业务ID 列 | 「动作」列（词表未采集）、「业务ID」列（取值/来源未采集） | 表格列 | 清单 | 列 `VERIFIED` / 语义 `UNVERIFIED` |
| `F-11` | 无分页器 | 截图与提取均无分页器/每页条数/共 N 条/前往页 | — | 截图；`supplier-portalChange-ex.txt`（pager:""） | `VERIFIED`（无分页；保持不硬加） |
| `F-12` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」 | 表格区域 | 截图；`supplier-portalChange-ex.txt` | `VERIFIED`（文案/位置） |
| `F-13` | 数据态 + 行内操作 | 操作列存在；数据态行内动作（审核/详情等）均未采集 | 操作列 | §7；清单 cols | 列 `VERIFIED` / 动作 `UNVERIFIED`（不编造） |
| `F-14` | 权限/可见性 | `sup:portal-change:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-16` | 全局 Shell | 顶部多页签「门户变更审核」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 扁平布局/页面层级 | 本页无卡片容器、无 H1 页头、无分页器：筛选条与全宽表格直接铺在页面背景上，与同模块其他页（白卡 + 页头 + 分页）视觉不一致，跨页切换时上下文/层级弱 | 中 | 截图（与 `supplier-admission.png` 等对比） | **保留扁平审核布局**（无白卡包裹、全宽筛选条与表格、无分页器）；仅补最小 `.page-head`（H1「门户变更审核」+ 说明 + DEMO 徽标；无主操作按钮），不引入卡片/分页，保持只读审核气质 |
| `UX-02` | 仅「查询」无「重置」 | 筛选条只有「查询」按钮，无「重置」；清空 3 个条件需手动逐项删除，与 D-01「查询/重置」统一规范及同模块其他页不一致 | 中 | 截图；`supplier-portalChange-ex.txt` | **严格按证据仅渲染「查询」按钮**（不添加重置/不清空）；在筛选条注明「仅查询（原页无重置）」；是否补「重置」列入待 owner 确认；Enter 提交查询 |
| `UX-03` | 供应商ID 精确匹配 | 供应商筛选为「供应商ID」文本输入（精确匹配），与同模块其他页「供应商」下拉不一致，用户需记忆/复制准确 ID；无提示说明区分大小写/空格 | 中 | 截图；`supplier-portalChange-ex.txt` | 保留 供应商ID input（等宽 mono，ph=精确匹配）+ 帮助文本「按供应商ID精确匹配（DEMO 示例：DEMO_SUP_01）」；不改为下拉；查询做精确匹配（区分大小写为 DEMO 约定，真实规则 `UNVERIFIED`） |
| `UX-04` | 列宽/操作列 | 「原因」列占用较宽（长文本可能挤压/截断未采集）；「状态」「提交时间」靠右；「操作」列存在但数据态行为未采集；「动作」「业务ID」含义对审核人员不直观 | 低 | 截图；清单列 | 9 列全保留；原因列弹性截断 + `title`；`动作`/`业务ID` 列头加 `title` 说明（DEMO 占位）；操作列示例行仅 `—` 占位；无分页器按证据不添加 |
| `UX-05` | 空态 | 空态为表体居中纯文字「暂无数据」，无说明/引导；本页无新增入口，空态不应强行给出 create 按钮 | 低 | 截图 | 结构化空态：图标 +「暂无数据」原文 + 说明「当前筛选条件下暂无门户变更申请（DEMO 演示）」+ **无主操作按钮**（保留「仅查询」），可附 DEMO-ONLY 示例行切换（标注） |
| `UX-06` | 状态覆盖 | 未观察 Loading/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.no-result`/`.state-error`（No-result 含「重置筛选」仅清空本地条件，不改「无重置按钮」的筛选条结构；或 No-result 提示「清空条件请手动」——见 §9.4.2） |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（或独立页面模块），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-portal-change" id="view-supplier-portal-change" data-page-key="supplier-portal-change" data-demo-view="true" hidden>`；面包屑「供应商管理 / 门户变更审核」；`data-perm="sup:portal-change:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充的最小页头）：Eyebrow `SUPPLIER · PORTAL CHANGES`、H1「门户变更审核」、说明「供应商门户资料变更申请的只读审核列表（本地静态原型，全部为 DEMO 演示数据；仅查询，无新增/重置）」、`DEMO 演示数据` 徽标；**无主操作按钮**（本页无新增入口）。
- **扁平布局（保留原页独特形态）**：筛选条（`.r5a-flat-filter`，直接位于页面背景、全宽、无白卡包裹）：变更类型 / 状态 / 供应商ID + 仅「查询」按钮；表格区（全宽 `table`，无卡片包裹，`.table-scroll` 容器负责横向滚动）；**无分页器**。空态「暂无数据」位于表体；DEMO-ONLY 切换按钮置于表格上方轻量工具行（右对齐，仅示例数据演示用，标「DEMO」）。
### 9.4.2 筛选、9 列表格与空态
- 筛选 3 字段（顺序对齐截图）：`[name="changeType"]` select（全部 + 4 项原样：企业资料/联系人/银行账户/开票信息）、`[name="status"]` select（全部 + 4 项原样：待审核/已通过/已驳回/已撤回）、`[name="supplierId"]` input（ph=精确匹配，等宽 mono；帮助文本「按供应商ID精确匹配（DEMO 示例：DEMO_SUP_01）」）；**仅 `[data-r5a-action="query"]`「查询」主按钮**（无重置按钮；Enter 提交）；查询按本地 DEMO 精确匹配（供应商ID 区分大小写为 DEMO 约定；真实规则 `UNVERIFIED`）。
- 9 列全保留、顺序不变（无 ID）：申请单号（等宽 mono 主文本，如 `DEMO_PC_0001`）、供应商ID（等宽 mono，如 `DEMO_SUP_01`）、变更类型（分类 Tag：企业资料 `.tag-info` / 联系人 `.tag-info` / 银行账户 `.tag-warning` / 开票信息 `.tag-neutral`；候选配色，原数据态未观察）、动作（文本，DEMO 示例 `新增`/`修改`/`删除`，词表未采集 `UNVERIFIED`）、业务ID（等宽 mono，如 `DEMO_BIZ_001`）、原因（弹性截断 + `title`）、状态（Tag：待审核 `.tag-warning` / 已通过 `.tag-success` / 已驳回 `.tag-danger` / 已撤回 `.tag-neutral`；文字+圆点+颜色）、提交时间（等宽 `YYYY-MM-DD HH:mm:ss`）、操作（示例行渲染 `—` + `title="数据态操作未采集（UNVERIFIED）"`，不添加审核/详情按钮）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 9 列保留可见；表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「当前筛选条件下暂无门户变更申请（DEMO 演示）」；**无主操作按钮（本页无新增）**；无分页器/无计数页脚（按证据不添加分页；示例行开启时在轻量工具行显示「共 12 条（DEMO）」`aria-live`）。
- **DEMO 切换（候选，待 owner 确认）**：表格上方轻量工具行 `[data-r5a-action="toggle-demo-rows"]`「查看示例行（DEMO）」/「返回空态（DEMO）」在空态与 12 条中性示例行间切换（`DEMO_PC_0001…12`、`DEMO_SUP_01–05`、变更类型 4 类、动作 新增/修改/删除（DEMO 占位）、`DEMO_BIZ_001…`、原因 `示例变更原因 01…12`、状态 待审核×3/已通过×4/已驳回×3/已撤回×2、提交时间示例），仅本地状态、不写入；默认始终为空态；示例行操作列仅 `—` 占位。
- 状态：Loading 骨架（行内骨架）/ Empty（定制「暂无数据」）/ No-result（查询无匹配：表体显示「未找到匹配的变更申请（DEMO）」，并提示「请调整条件后重新查询」——**不提供「重置」按钮**，保持仅查询结构；可提供纯文本链接「清空本地条件（DEMO）」作为辅助，标 DEMO 候选）/ Error+重试示例。
### 9.4.3 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch4b/supplier-portal-change-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4B_DEMO['supplier-portal-change']）
window.SRM_R5_BATCH4B_DEMO = window.SRM_R5_BATCH4B_DEMO || {};
window.SRM_R5_BATCH4B_DEMO['supplier-portal-change'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { changeTypes: [{ value: '', label: '全部' }, { value: 'profile', label: '企业资料' }, { value: 'contact', label: '联系人' }, { value: 'bank', label: '银行账户' }, { value: 'invoice', label: '开票信息' }], status: [{ value: '', label: '全部' }, { value: 'pending', label: '待审核' }, { value: 'approved', label: '已通过' }, { value: 'rejected', label: '已驳回' }, { value: 'withdrawn', label: '已撤回' }] },
  rows: [ { id: 1, applyNo: 'DEMO_PC_0001', supplierId: 'DEMO_SUP_01', changeType: 'profile', changeTypeLabel: '企业资料', actionLabel: '修改', bizId: 'DEMO_BIZ_001', reason: '示例变更原因 01（DEMO）', status: 'pending', statusLabel: '待审核', submittedAt: '2026-12-20 09:00:00（示例）', demo: true } /* …12 条；待审核×3/已通过×4/已驳回×3/已撤回×2；默认不显示 */ ],
  form: {}, detail: null, moreMenu: null
});
```
### 9.4.4 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/supplier-portal-change.js` 与 `prototype/data/r5-batch4b/supplier-portal-change-demo.js`。**不修改 Batch 4A 记录/代码或任何 prototype 文件。**
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4b'`（优先 `window.SRM_R5_BATCH4B_DEMO`，回退 4A/2B/2A）。`E2`（P1）**扁平布局模式 `layout:'flat'`**：筛选条与表格不包 `.card`（直接位于视图背景、全宽）；**不渲染 `.page-head` 主操作**（`primaryAction:null`）；`filter.onlyQuery:true` → 仅渲染「查询」按钮（**不渲染 `[data-r5a-action="reset"]`**；Enter 提交）；`pagination:null` → 不渲染分页器；`emptyState:{inTable:true, icon, title:'暂无数据', desc, actionLabel:null}`（**无主操作按钮**）；`demoRowsToggle:true` → 在表格上方轻量工具行渲染 `[data-r5a-action="toggle-demo-rows"]` 与计数「共 N 条（DEMO）」；`noResult:{tip:'请调整条件后重新查询（不提供重置）', allowLocalClearLink:true}`。若 lead 评估 `layout:'flat'` 影响面过大，可把本页实现为独立页面模块（`prototype/pages/supplier-portal-change.js` 直接用 `SRM_R5UI` 基础组件），但须保持下列 hooks 与仅查询/无分页/无新增约束。`E3`（P0）**`columns` 空操作占位** `emptyActionText:'—'`（`rowActions:[]`）。`E4`（P2）`tagMaps`（`changeTypeMap`、`changeStatusMap`）。本页无 create/detail/notes/确认弹窗需求。
- **本页 hooks**：根 `[data-r5a-page="supplier-portal-change"]`；筛选 `form[data-r5a-filter="supplier-portal-change"]`（`name="changeType"|"status"|"supplierId"`；**仅 `[data-r5a-action="query"]`，无 `[data-r5a-action="reset"]`**）；计数 `[data-r5a-count]`（仅示例行开启时有值）；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-portal-change"]`/`[data-r5a-tbody="supplier-portal-change"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」；**无 open-create 按钮**）；**无 `[data-r5a-pagination]` 节点**；状态 `[data-r5a-state="loading|empty|no-result|error"]`；**无 create/详情/更多/row-action**。配置：`pageKey:'supplier-portal-change', prefix:'portalchange', storeKey:'r5-batch4b', layout:'flat', breadcrumb:['供应商管理','门户变更审核'], perm:'sup:portal-change:list', filter:{fields[3], onlyQuery:true}, columns[9], tagMaps:{changeTypeMap, changeStatusMap}, pagination:null, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', desc, actionLabel:null}, demoRowsToggle:true, rowActions:[], emptyActionText:'—', moreMenu:null, create:null, detail:null, demoDataKey:'supplier-portal-change'`。
### 9.4.5 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全显（与截图一致；窄屏时 `.table-scroll` 容器横向滚动）；1024×900 筛选条换行 + 容器横向滚动；390×844 筛选条单列堆叠（3 字段 + 查询）、表格仅 `.table-scroll` 容器横向滚动、空态自适应、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+圆点+颜色、筛选条 `role="search"` + 查询按钮 `type="submit"`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`；无 Modal/Drawer。
- DEMO 标注：徽标 + 「仅查询（原页无重置）」标注 + 切换按钮标「DEMO」+ 示例行开启时计数「共 12 条（DEMO）」；供应商ID/申请单号/业务ID/原因全为中性 DEMO（`DEMO_SUP_01`、`DEMO_PC_0001`、`DEMO_BIZ_001`）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.6 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式与操作列按钮（审核/详情/通过/驳回等，DEMO 仅 `—` 占位）；「动作」列词表；「业务ID」含义/来源；变更类型/状态 Tag 配色；原因列长度/截断；供应商ID 精确匹配规则（大小写/空格）；查询交互结果；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：是否补「重置」按钮（默认严格按证据仅「查询」）；扁平布局保留 + 最小页头；是否提供 No-result 的「清空本地条件（DEMO）」辅助链接；默认 0 行空态 + DEMO 示例行切换（12 条）；操作列 `—` 占位。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 门户变更审核；`/supplier/portalChange`；`sup:portal-change:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-portal-change`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「门户变更审核」；面包屑「供应商管理>门户变更审核」；无 H1 | 标题/面包屑 | `.page-head`（最小）H1「门户变更审核」+ 说明 + DEMO 徽标；面包屑「供应商管理 / 门户变更审核」 | 视图切换同步 | 保留标题/面包屑 + 最小页头（设计补充，UX-01） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：变更类型下拉（企业资料/联系人/银行账户/开票信息） | 枚举筛选 | `select[name="changeType"]`（全部 + 4 项原样） | 查询本地精确匹配 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-04` | 筛选：状态下拉（待审核/已通过/已驳回/已撤回） | 枚举筛选 | `select[name="status"]`（全部 + 4 项原样） | 查询本地精确匹配 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 筛选：供应商ID input（ph=精确匹配） | 精确匹配筛选 | `input[name="supplierId"]`（等宽 mono；帮助「按供应商ID精确匹配」） | 查询按 ID 精确匹配（DEMO 约定）；Enter 提交 | 保留输入形态与「精确匹配」语义；不改下拉（UX-03） | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 仅「查询」按钮（无重置/无新增） | 查询 | `.btn-primary`「查询」唯一按钮 `[data-r5a-action="query"]` | 提交本地筛选；**不渲染重置按钮、不渲染新增** | 严格按证据保留「仅查询」（UX-02；是否补重置待确认） | 覆盖（无遗漏） | `VERIFIED` |
| `F-07` | 表格 9 列（无 ID，9 列全显） | 列表展示 | `.data-table[data-r5a-table="supplier-portal-change"]` 9 列（全宽，无卡片包裹） | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序与全显；窄屏容器滚动 | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-08` | 变更类型列 | 类型展示 | 分类 Tag：企业资料 info / 联系人 info / 银行账户 warning / 开票信息 neutral | 按 DEMO 渲染 | 保留词表；配色为候选 | 覆盖 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-09` | 状态列（4 态） | 状态展示 | Tag：待审核 warning / 已通过 success / 已驳回 danger / 已撤回 neutral | 按 DEMO 渲染 | 仅用证据内 4 状态词；D-10 配色 | 覆盖 | 词表 `VERIFIED` / 配色 `UNVERIFIED` |
| `F-10` | 动作 / 业务ID 列 | 变更动作与业务对象标识展示 | 动作文本（DEMO 占位 新增/修改/删除）；业务ID 等宽 mono | 按 DEMO 渲染；列头 `title` 说明未采集 | 保留列；语义标 UNVERIFIED | 覆盖 | 列 `VERIFIED` / 语义 `UNVERIFIED` |
| `F-11` | 无分页器 | — | **不渲染分页器**（`pagination:null`） | 空态与示例行均无分页；示例行计数置于轻量工具行 | 保留「无分页」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-12` | 空态「暂无数据」 | 空态 | `emptyState`（图标 +「暂无数据」+ 说明；**无主操作按钮**） | 无新增入口；可切换示例行演示 | 保留原文案 + 结构化空态（UX-05） | 覆盖 | `VERIFIED` 文案 |
| `F-13` | 操作列（数据态动作未采集） | 行操作 | 示例行渲染 `—` 占位（`title` 未采集说明） | 不添加审核/详情/通过/驳回按钮 | 保留操作列；不编造未采集动作 | 覆盖（占位） | 列 `VERIFIED` / 动作 `UNVERIFIED` |
| `F-14` | 权限 `sup:portal-change:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区；No-result 不提供重置按钮 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-16` | 顶部多页签「门户变更审核」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-portal-change-1440x1000.png` | `#view-supplier-portal-change` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch4b/supplier-portal-change-390x844.png` | `#view-supplier-portal-change` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条全显，无分页器） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-portal-change-sample-rows-1440x1000.png` | `#view-supplier-portal-change` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 查询无匹配（无重置，仅本地清空链接） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-portal-change-no-result-1440x1000.png` | `#view-supplier-portal-change` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4B 五页验收 **324/324 PASS**（每视口 108 项：1440×1000 / 1024×900 / 390×844；其中 supplier-classify 21、supplier-evaluation 33、supplier-risk 18、supplier-exit 19、supplier-portal-change 17）；同轮回归 **180/180 PASS**（每视口 60 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + Batch 3 7 页（含 system-file「打开」标签、base-price 空态重进重置）+ Batch 4A 5 页（含 7-Tab 详情、联系人/资质空态切换与重进重置）+ 剩余真实占位（procurement-req））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/空态/DEMO 切换/弹窗或抽屉交互/校验/重进空态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO；三视口无溢出 | 扁平只读审核布局：`layout:'flat'` 无 `.card` 包裹（筛选条/表格直接位于页面背景、全宽），仅「查询」按钮（`[data-r5a-action="query"]`；DOM 无 reset、无 create/无页头主操作），**无 `[data-r5a-pagination]` 节点、无 page-meta 页脚**，最小页头为设计补充；3 字段筛选（变更类型 4 项原样 / 状态 4 项原样 / 供应商ID input 精确匹配 mono，区分大小写）；9 列全显/全可达（默认示例全宽）；**默认 0 行空态**：9 表头保留 +「暂无数据」+ 说明，**无主操作按钮**，计数共 0 条；轻量工具行 DEMO 切换 12 条示例行（无分页，一次显示 12 行，操作列仅 `—` 占位）；查询：changeType=bank→3 行、status=pending→3 行、供应商ID 精确 DEMO_SUP_01→3 行、部分 `DEMO_SUP_0`→No-result「未找到匹配的变更申请（DEMO）」+「请调整条件后重新查询（不提供重置）」且无重置按钮、仅提供 DEMO 链接「清空本地条件（DEMO）」恢复 12 行；关掉示例行/离开重进均恢复 0 行空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：DOM 无 reset 按钮、无 pagination 节点、无 create/详情/更多、9 列全显、扁平无 card、空态无主按钮、供应商ID 精确匹配、操作列仅 — |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「门户变更审核」/`data-perm="sup:portal-change:list"`；扁平布局：`.page-head.r5a-page-head--minimal` 仅有 H1/说明/徽标、无主操作按钮，无 `.card` 包裹（筛选条 `.r5a-flat-filter`、列表 `.r5a-flat-list` 直接位于背景）；筛选 form `role=search`，3 字段（变更类型 全部+4 项原样、状态 全部+4 项原样、供应商ID input ph=精确匹配/等宽），**仅「查询」按钮**（DOM 无 `[data-r5a-action="reset"]`、无 create/新增入口，Enter 提交）；9 列全显（申请单号/供应商ID/变更类型/动作/业务ID/原因/状态/提交时间/操作，无 ID），无 `[data-r5a-pagination]` 节点、无页脚 meta；默认 0 行空态（9 表头 +「暂无数据」+ 说明，无主操作按钮，计数共 0 条）；DEMO 切换 12 条示例行一次全显（无分页，操作列仅 `—` + `title`、无审核/详情按钮，变更类型 Tag 4 类 + 状态 Tag 4 态，单号/供应商ID/业务ID 等宽 mono）；1440 下 9 列全部在容器内可见，1024/390 容器横向滚动且末列可达；查询 变更类型=银行账户→3、状态=待审核→3、供应商ID 精确 `DEMO_SUP_01`→3；`demo_sup_01`（小写）与 `DEMO_SUP_0`（部分）→ No-result「未找到匹配的变更申请（DEMO）/请调整条件后重新查询（不提供重置）」，无重置按钮、仅 DEMO 链接「清空本地条件（DEMO）」可恢复 12 行并清空条件；关闭示例行/离开重进均恢复 0 行空态 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；严格保留仅查询结构（无 reset/create）与无分页；操作列仅 `—` 不编造审核/详情入口；动作列/业务ID 语义标 `UNVERIFIED`；写入类无真实操作；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 查询/Enter/No-result/清空本地条件；扁平列表无分页；空态↔示例行切换；独立 `#r5a-confirm-modal` 与消息页 `#confirm-modal`、用户页互不串文案/动作（本页自身无 Modal/Drawer）；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色（Tag 文本 + 圆点）、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；9 列在 1440 全显，1024/390 仅 `.table-scroll` 容器横向滚动、末列可达；无 Modal/Drawer；Logo 170×24；本地 86 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4B 设计；本页 §9.6 引用的 4 张 `r5-batch4b/supplier-portal-change-*.png` 全部存在且为 DEMO 数据；22 张 r5-batch4b 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商ID/单号/业务ID/原因；`DEMO_SUP_0x`、`DEMO_PC_000x`、`DEMO_BIZ_00x`、示例变更原因等中性 DEMO；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3/4A 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 54/54 通过（主套件 48 + 专项补充 6，三视口）；Batch 4B 五页独立验收合计 643/643 通过（1440×1000 215、1024×900 214、390×844 214），0 失败；同轮回归 129/129 通过（Batch 4A 5 页、Batch 3 7 页、Batch 2A 8 页、Batch 2B 8 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/9 列/筛选/仅查询/无分页）；数据态 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-portal-change.js` + `prototype/data/r5-batch4b/supplier-portal-change-demo.js` + 共享 `r5-list-engine.js`（Batch 4B E1–E9 扩展）/ `r5-batch4b.css`；自测 324/324 PASS（见 §9.7）；独立 QA 643/643 通过（本页 54/54），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；数据态表格行样式与操作列按钮（DEMO 仅 `—`）、动作列词表、业务ID 含义/来源、变更类型/状态 Tag 配色、原因长度/截断、供应商ID 精确匹配大小写/空格规则、查询交互结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
