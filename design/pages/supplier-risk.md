# 页面级交付记录 · `supplier-risk`（供应商管理 / 风险管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4B（供应商管理第二批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-risk` / 风险管理 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 风险管理（MENU_TREE 排序 8） |
| 原路由 / 组件 / 权限标识 | `/supplier/risk` · `supplier/risk/index` · `sup:risk:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 风险管理」→ `data-view="supplier-risk"` / `#view-supplier-risk` / `data-page-key="supplier-risk"`；导航 leaf id `supplier-risk` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-risk`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 只读列表页（4 字段筛选 + **8 列** + `10条/页` 分页；默认 0 行空态「暂无数据」）+ B4「登记风险」弹窗（宽 Modal 720px，D-16 6 字段中等表单）；无详情/无更多/数据态行内动作未采集 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 4 字段筛选（风险类型 5/风险等级 3/处理状态 3 已采集）、8 列、按钮 搜索/重置/登记风险、空态「暂无数据」、分页 共 0 条、登记风险弹窗 6 字段 `VERIFIED`（仅打开/取消）；**数据态表格行与行内动作为 0 行（§7 明示不可见）；登记提交、处理动作、查询/分页交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·风险管理行、§3 登记风险、§3c 风险类型/风险等级/处理状态选项；`raw/pages/supplier-risk-ex.txt`、`raw/v2/add-supplier-risk.txt`、`raw/v2/opts-supplier-risk.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-risk.png`（列表：0 行空态「暂无数据」；1440 下筛选两行 + 「登记风险」按钮条 + 表格可见 供应商/风险类型/风险等级/风险描述 + 固定操作列）、`add-supplier-risk.png`（登记风险弹窗）；截图含真实供应商选项，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「风险管理」；面包屑「供应商管理>风险管理」；**列表无 H1 页头**；筛选两行：供应商[select ph=全部供应商；91 项真实供应商名，不抄录]、风险类型[select ph=全部；选项 质量风险/交付风险/财务风险/合规风险/其他风险]、风险等级[select ph=全部；选项 高风险/中风险/低风险]；第二行 处理状态[select ph=全部；选项 待处理/处理中/已关闭] + 「搜索」「重置」；「+ 登记风险」独立按钮条；表格 **8 列（无 ID）**：供应商、风险类型、风险等级、风险描述、发现时间、处理措施、处理状态、操作；**1440 截图仅见 供应商/风险类型/风险等级/风险描述 + 固定操作列，发现时间/处理措施/处理状态 3 列不可见**；首屏 **0 行**；表体居中空态「暂无数据」；分页「共 0 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 登记风险弹窗（仅打开后取消） | 标题「登记风险」；6 字段：`*供应商`[select ph=选择供应商]、`*风险类型`[select ph=选择类型；5 项]、`*风险等级`[select ph=选择等级；3 项]、发现时间[date]、风险描述[textarea 0/1000]、备注[textarea 0/500]；底部「取消」「确定」；2 列布局（`VERIFIED` 字段/必填/控件/计数/按钮；提交 `UNVERIFIED`） |
| 证据差异与限制 | 数据态不可见：`raw/pages/supplier-risk-ex.txt` 与截图均 0 行「暂无数据」，§7 明示 0 数据页数据态不可见 → **数据行样式与行内操作（操作列按钮/详情/编辑/处理/删除）`UNVERIFIED`，不编造**；风险等级/处理状态 Tag 配色未观察（按 D-10 候选）；风险描述/处理措施长度与截断未采集；发现时间 date 默认值未采集；供应商 91 项真实名不抄录；筛选主按钮「搜索」→ 按 D-01 统一「查询」；`raw` filters 末项 `"[]"` 为残留（按 4 个有效筛选）；查询/分页/提交结果、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 风险管理；`/supplier/risk`；`sup:risk:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「风险管理」；面包屑「供应商管理>风险管理」；列表无 H1 页头 | 页面加载 | `supplier-risk.png` | `VERIFIED` |
| `F-03` | 筛选：供应商 | 下拉 ph=全部供应商（91 项真实供应商名，不抄录） | 筛选卡 | `opts-supplier-risk.txt` | `VERIFIED` 形态 / 选项不抄录 |
| `F-04` | 筛选：风险类型 | 下拉 ph=全部；选项 质量风险/交付风险/财务风险/合规风险/其他风险 | 筛选卡 | `opts-supplier-risk.txt` | `VERIFIED` 选项 |
| `F-05` | 筛选：风险等级 | 下拉 ph=全部；选项 高风险/中风险/低风险 | 筛选卡 | `opts-supplier-risk.txt` | `VERIFIED` 选项 |
| `F-06` | 筛选：处理状态 | 下拉 ph=全部；选项 待处理/处理中/已关闭 | 筛选卡 | `opts-supplier-risk.txt` | `VERIFIED` 选项 |
| `F-07` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-08` | 登记风险入口 + 弹窗 | 「+ 登记风险」按钮条；弹窗 6 字段（3 必填；风险类型/风险等级 select；发现时间 date；风险描述 0/1000、备注 0/500）+ 取消/确定；仅打开/取消 | 按钮条 | `add-supplier-risk.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格列 | 8 列（无 ID）：供应商、风险类型、风险等级、风险描述、发现时间、处理措施、处理状态、操作 | 主内容区 | `supplier-risk-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-10` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」，分页 共 0 条 | 表格区域 | 截图；`supplier-risk-ex.txt` | `VERIFIED`（文案/位置） |
| `F-11` | 数据态表格行 | 数据行渲染（风险等级/处理状态 Tag、长文本等） | 表格区域 | §7（0 数据页仅空态） | `UNVERIFIED` |
| `F-12` | 行内操作 | 操作列存在；数据态行内动作（详情/编辑/处理/删除等）均未采集 | 操作列 | §7；清单 cols | 列 `VERIFIED` / 动作 `UNVERIFIED`（不编造） |
| `F-13` | 分页 | 共 0 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限/可见性 | `sup:risk:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-16` | 全局 Shell | 顶部多页签「风险管理」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 8 列表格在 1440 下仅见前 4 列 + 固定操作列，**发现时间/处理措施/处理状态 3 列不可见**且无可见横向滚动提示；处理状态与发现时间属核心风险信息却默认不可见 | 高 | 截图（可见列 vs DOM 8 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 8 列全部可达，390 下仅容器滚动 |
| `UX-02` | 风险等级/处理状态层级 | 风险等级（高/中/低）与处理状态（待处理/处理中/已关闭）为关键分级，但截图 0 行无视觉证据、列表可见处均为纯文本，缺分级视觉层级与语义色 | 中 | 截图；`opts-supplier-risk.txt` | 风险等级 Tag：高风险 `.tag-danger` / 中风险 `.tag-warning` / 低风险 `.tag-success`；处理状态 Tag：待处理 `.tag-warning` / 处理中 `.tag-info` / 已关闭 `.tag-neutral`；**文字 + 圆点 + 颜色（不单靠颜色）**；不新增证据外状态词（候选配色，原数据态未观察） |
| `UX-03` | 长文本列 | 风险描述为长文本列、处理措施为说明类文本，在窄列中易挤压/截断；空态不可见处理方式 | 中 | 列清单；§7 | 风险描述：2 行截断（`.r5a-clamp-2`）+ `title` 全文；处理措施：单行截断 + `title`；空值统一 `-`；不新增详情页（无证据） |
| `UX-04` | 登记风险弹窗 | 6 字段 2 列无分组：3 个必填 select 与 date/2 个 textarea 混排；风险描述「0/1000」提示隐含上限但无说明；无错误摘要证据；发现时间 date 无默认值说明 | 低 | `add-supplier-risk.png` | 宽 Modal 720px + 3 分组（归属与分级 / 描述 / 备注）+ label 在上 + 计数右下；发现时间可选（未采集默认值，不预填）；错误摘要 + 首错聚焦 |
| `UX-05` | 页面分区/筛选 | 无 H1 页头；4 个筛选字段分两行（第二行仅处理状态 + 搜索/重置）；「+ 登记风险」独立按钮条分离；主按钮「搜索」与 D-01 不一致 | 低 | 截图 | `.page-head` H1「风险管理」+ 说明 + DEMO 徽标 + 主操作「登记风险」；响应式筛选网格（1440 单行 4 字段 + 查询/重置）；统一「查询」 |
| `UX-06` | 空态/状态覆盖 | 空态为表体纯文字「暂无数据」，无说明/行动引导；未观察 Loading/No-result/Error | 低 | 截图；§7 | 结构化空态（图标 +「暂无数据」说明 + 主按钮「登记风险」）；复用 `.skeleton-table`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3/4A 空态切换/只读提示/确认等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-risk" id="view-supplier-risk" data-page-key="supplier-risk" data-demo-view="true" hidden>`；面包屑「供应商管理 / 风险管理」；`data-perm="sup:risk:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SUPPLIER · RISKS`、H1「风险管理」、说明「供应商风险登记、分级与处理状态跟踪（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；右侧主操作「登记风险」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（4 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）。无详情、无更多。
### 9.4.2 筛选、8 列表格与空态
- 筛选 4 字段（顺序对齐截图）：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="riskType"]` select（全部 + 5 项原样：质量风险/交付风险/财务风险/合规风险/其他风险）、`[name="riskLevel"]` select（全部 + 3 项原样：高风险/中风险/低风险）、`[name="handleStatus"]` select（全部 + 3 项原样：待处理/处理中/已关闭）；查询/重置回第 1 页；Enter 提交。
- 8 列全保留、顺序不变（无 ID）：供应商（主文本弹性截断 + `title`）、风险类型（分类 Tag：质量风险 `.tag-info` / 交付风险 `.tag-info` / 财务风险 `.tag-neutral` / 合规风险 `.tag-neutral` / 其他风险 `.tag-neutral`；候选配色）、风险等级（Tag：高风险 `.tag-danger` / 中风险 `.tag-warning` / 低风险 `.tag-success`，文字+圆点+颜色）、风险描述（2 行截断 + `title` 全文，空 `-`）、发现时间（等宽，空 `-`）、处理措施（单行截断 + `title`，空 `-`）、处理状态（Tag：待处理 `.tag-warning` / 处理中 `.tag-info` / 已关闭 `.tag-neutral`）、操作（`.is-actions` 右对齐，sticky right 候选；**数据态行内动作未采集 → 示例行渲染 `—`** + `title="数据态操作未采集（UNVERIFIED）"`，不添加按钮）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 8 列保留可见，表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无风险记录，可点击下方按钮登记风险（DEMO 演示）」+ 主按钮「登记风险」（`[data-r5a-action="open-create"]`）；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ `10条/页` + 页码 1（上/下页禁用）+ 前往页。
- **DEMO 切换（候选，待 owner 确认）**：在空态与 12 条中性示例行间切换（`示例供应商 01–04`；风险类型覆盖 5 类；风险等级 高风险×3/中风险×4/低风险×5；风险描述 `示例风险描述 01…12（DEMO，用于演示长文本截断）`；发现时间 `2026-12-18` 等；处理措施 `示例处理措施 01…` 或 `-`（待处理行）；处理状态 待处理×4/处理中×3/已关闭×5；2 页），仅本地状态、不写入；示例行操作列仅 `—` 占位。
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 登记风险弹窗（宽 Modal 720px，D-16 6 字段）
- `#risk-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="risk-modal-title"][hidden]`，宽 `min(720px,100%)`，2 列（窄屏 1 列），body 内滚动；表单 `#risk-form[data-r5a-form="supplier-risk"]`，3 组：**归属与分级**：`*供应商`（select，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）、`*风险类型`（select，ph=选择类型；5 项原样）、`*风险等级`（select，ph=选择等级；3 项原样）、发现时间（type=date；不预填，默认值未采集）；**描述**：风险描述（textarea 整行，rows=3，maxlength=1000，`0 / 1000` 计数）；**备注**：备注（textarea 整行，rows=2，maxlength=500，`0 / 500` 计数）。
- 校验与提交：3 项必填（供应商/风险类型/风险等级）；风险描述长度上限 1000、备注 500 来自界面计数（`VERIFIED` 文本）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch4b/supplier-risk-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4B_DEMO['supplier-risk']）
window.SRM_R5_BATCH4B_DEMO = window.SRM_R5_BATCH4B_DEMO || {};
window.SRM_R5_BATCH4B_DEMO['supplier-risk'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { riskTypes: [ /* 5 项原样：质量风险/交付风险/财务风险/合规风险/其他风险 */ ], riskLevels: [ /* 3 项原样：高风险/中风险/低风险 */ ], handleStatus: [ /* 3 项原样：待处理/处理中/已关闭 */ ], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, supplierLabel: '示例供应商 01', riskType: 'quality', riskTypeLabel: '质量风险', riskLevel: 'high', riskLevelLabel: '高风险', riskDesc: '示例风险描述 01（DEMO，用于演示长文本截断与换行处理）', foundAt: '2026-12-18（示例）', measure: '示例处理措施 01（DEMO）', handleStatus: 'pending', handleStatusLabel: '待处理', demo: true } /* …12 条；待处理×4/处理中×3/已关闭×5；默认不显示 */ ],
  form: { riskTypeOptions: [ /* 5 项 */ ], riskLevelOptions: [ /* 3 项 */ ] },
  detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/supplier-risk.js` 与 `prototype/data/r5-batch4b/supplier-risk-demo.js`。**不修改 Batch 4A 记录/代码或任何 prototype 文件。**
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4b'`（优先 `window.SRM_R5_BATCH4B_DEMO`，回退 4A/2B/2A）。`E2`（P0）**默认空态 + 定制空态 + DEMO 示例行切换**（与 Batch 3/4A/4B 其它页合并实现）：`startEmpty:true` + `emptyState:{inTable:true, icon, title:'暂无数据', desc, actionLabel:'登记风险', action:'open-create'}` + `demoRowsToggle:true`。`E3`（P0）**`columns` 空操作占位** `emptyActionText:'—'`：`rowActions:[]` 时操作列渲染 `—` + `title`（`evaluation/risk/exit/portalChange` 共用）。`E4`（P1）**列类型 `clamp2`**（2 行截断 + `title`；风险描述列）。`E5`（P1）`tagMaps` 多组（`riskTypeMap`、`riskLevelMap`、`handleStatusMap`）；`create.groups` 3 组 6 字段（Modal 720）。其余沿用：4 字段筛选、8 列、`pagination:{pageSize:10, pageSizes:[10]}`、`moreMenu:null`、`detail:null`、`#r5a-confirm-modal`。
- **本页 hooks**：根 `[data-r5a-page="supplier-risk"]`；筛选 `form[data-r5a-filter="supplier-risk"]`（`name="supplierId"|"riskType"|"riskLevel"|"handleStatus"`）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-risk"]`/`[data-r5a-tbody="supplier-risk"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]`）；分页 `nav[data-r5a-pagination="supplier-risk"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；新增 `[data-r5a-action="open-create"]` → `#risk-modal`/`#risk-form`（字段 `#risk-f-supplierId|riskType|riskLevel|foundAt|riskDesc|remark`）；**无 row-action 节点/无详情/无更多**。配置：`pageKey:'supplier-risk', prefix:'risk', storeKey:'r5-batch4b', breadcrumb:['供应商管理','风险管理'], perm:'sup:risk:list', filter, columns[8], tagMaps:{riskTypeMap, riskLevelMap, handleStatusMap}, pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'登记风险', action:'open-create'}, demoRowsToggle:true, rowActions:[], emptyActionText:'—', moreMenu:null, create:{modalId:'risk-modal', width:720, fields[6]}, detail:null, demoDataKey:'supplier-risk'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 8 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1180）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、风险描述 2 行截断生效、空态块自适应、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+圆点+颜色、风险描述 `title` 提供全文、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」+ 页脚注说明风险等级/处理状态配色与长文本处理为 DEMO 展示候选；供应商/风险描述/处理措施全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式与行内操作（DEMO 仅 `—` 占位）；风险等级/风险类型/处理状态 Tag 配色；风险描述/处理措施长度与截断；发现时间默认值；供应商 91 项真实选项（不抄录）；查询/分页/提交结果；Loading/No-result/Error 旧表现；是否提供处理动作/编辑入口（无证据不添加）；其他角色权限；真实数据值。待 owner 确认（不阻塞）：默认 0 行空态 + DEMO 示例行切换（12 条）；风险描述 2 行截断 + `title`；三组 Tag 候选配色；宽 Modal 720px 与 3 分组；8 列 sticky 操作列 + 容器滚动。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 风险管理；`/supplier/risk`；`sup:risk:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-risk`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「风险管理」；面包屑「供应商管理>风险管理」；无 H1 | 标题/面包屑 | `.page-head` H1「风险管理」+ 说明 + DEMO 徽标；面包屑「供应商管理 / 风险管理」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-05） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：供应商下拉（全部供应商；91 项真实） | 枚举筛选 | `select[name="supplierId"]`（全部供应商 + 示例供应商 01–03） | 查询联动；重置回「全部供应商」 | 保留形态；真实选项不抄录、DEMO 占位 | 覆盖 | `VERIFIED` 形态 / 选项 `UNVERIFIED` |
| `F-04` | 筛选：风险类型下拉（5 项） | 枚举筛选 | `select[name="riskType"]`（全部 + 5 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 筛选：风险等级下拉（3 项） | 枚举筛选 | `select[name="riskLevel"]`（全部 + 3 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-06` | 筛选：处理状态下拉（3 项） | 枚举筛选 | `select[name="handleStatus"]`（全部 + 3 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-07` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-08` | 「+ 登记风险」→ 6 字段弹窗（风险描述 0/1000、备注 0/500） | 登记风险 | `#risk-modal`（720px，2 列 3 分组）；6 字段一一对应 | 3 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/必填/控件/计数；宽 Modal + 分组（UX-04） | 覆盖 6/6 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格 8 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-risk"]` 8 列 + 容器滚动 + 操作列 sticky | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序；修复 3 列不可见（UX-01） | 覆盖 8/8 | `VERIFIED` 列清单 |
| `F-10` | 空态「暂无数据」 | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「登记风险」） | 点击主按钮打开 `#risk-modal` | 保留原文案 + 结构化空态（UX-06） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-11` | 数据态表格行（风险等级/处理状态 Tag、长文本） | 数据行展示 | 示例行：类型 Tag + 风险等级 Tag + 2 行截断风险描述 + 处理措施截断 + 处理状态 Tag | 仅 DEMO 切换展示 | 不编造数据态；中性示例行演示（标 DEMO） | 覆盖（DEMO 示例） | `UNVERIFIED`（原页数据态未采集） |
| `F-12` | 行内操作（数据态未采集） | 行操作 | 操作列渲染 `—` 占位（`title` 未采集说明） | 不添加详情/编辑/处理/删除按钮 | 保留操作列；不编造未采集动作 | 覆盖（占位） | 列 `VERIFIED` / 动作 `UNVERIFIED` |
| `F-13` | 分页（共 0 条/10条/页/1 页/前往） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用；示例行 12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；切换/筛选回页 1 | 保留结构（含 0 条分页与条数下拉） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限 `sup:risk:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-16` | 顶部多页签「风险管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-risk-1440x1000.png` | `#view-supplier-risk` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch4b/supplier-risk-390x844.png` | `#view-supplier-risk` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条 2 页） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-risk-sample-rows-1440x1000.png` | `#view-supplier-risk` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 登记风险 Modal（6 字段 / 720px） | 1440×1000 | `design/pages/screenshots/r5-batch4b/supplier-risk-register-1440x1000.png` | `#view-supplier-risk` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4B 五页验收 **324/324 PASS**（每视口 108 项：1440×1000 / 1024×900 / 390×844；其中 supplier-classify 21、supplier-evaluation 33、supplier-risk 18、supplier-exit 19、supplier-portal-change 17）；同轮回归 **180/180 PASS**（每视口 60 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + Batch 3 7 页（含 system-file「打开」标签、base-price 空态重进重置）+ Batch 4A 5 页（含 7-Tab 详情、联系人/资质空态切换与重进重置）+ 剩余真实占位（procurement-req））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/空态/DEMO 切换/弹窗或抽屉交互/校验/重进空态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO；三视口无溢出 | 4 字段筛选（供应商 / 风险类型 5 / 风险等级 3 / 处理状态 3 原样）；8 列全可达（容器滚动 + sticky 操作列），风险描述与处理措施 2 行截断（`r5a-clamp-2` + title）、操作列仅 `—` 占位（无按钮）；**默认 0 行空态**（8 表头 +「暂无数据」+「登记风险」+ 共 0 条 + 1/1 禁用）；DEMO 切换 12 条 2 页：风险等级 Tag 高 danger/中 warning/低 success、处理状态 Tag 待处理 warning/处理中 info/已关闭 neutral（文字+圆点+颜色），待处理行处理措施 `-`；登记风险 Modal 720px 3 组 6 字段 3 必填（供应商/风险类型/风险等级，发现时间 date 不预填，描述 0/1000、备注 0/500 计数）；空提交报 3 项并聚焦、有效提交仅关闭 + Toast；筛选 quality/high/pending → 3/3/4 条；离开重进恢复空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：操作列仅 —、风险描述/处理措施 2 行截断 + title、三组 Tag 候选配色、8 列全可达、登记 3 必填、重进空态 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「风险管理」/`data-perm="sup:risk:list"`/`.page-head`；4 字段筛选（供应商 全部+3 示例、风险类型 全部+5 项原样、风险等级 全部+3、处理状态 全部+3）+ 查询/重置/Enter/No-result＋重置；8 列（无 ID）全部可达（容器滚动 + sticky 操作列），操作列仅 `—` + `title="数据态操作未采集（UNVERIFIED）"`、无按钮；风险描述/处理措施 2 行截断（`r5a-clamp-2` + `title`、`-webkit-line-clamp:2`），待处理行处理措施 `-`；默认 0 行空态（8 表头 +「暂无数据」+「登记风险」+ 共 0 条 + 第 1/1 页禁用）；DEMO 切换 12 条 2 页；风险等级 Tag：高风险 danger / 中风险 warning / 低风险 success；处理状态 Tag：待处理 warning / 处理中 info / 已关闭 neutral（文字+圆点+颜色）；风险类型 Tag 覆盖 5 类；筛选 供应商 s1=3、质量风险=3、高风险=3、待处理=4、组合无结果与重置；登记风险 720px 宽 Modal 3 分组 6 字段 3 必填（供应商/风险类型/风险等级；发现时间 date 不预填；风险描述 0/1000、备注 0/500），空提交错误摘要/`aria-invalid`/首错聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常；页头与空态主操作打开同一 `#risk-modal`；离开重进恢复 0 行空态 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；操作列仅 `—` 不编造处理/编辑/删除入口；风险等级/处理状态仅证据内词表；写入类仅 Toast 或本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/`aria-current`；空态↔示例行切换；Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；风险描述/处理措施完整文本由 `title` 提供；独立 `#r5a-confirm-modal` 与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色（Tag 文本 + 圆点）、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；8 列宽表仅在容器内滚动、操作列 sticky；720px Modal 在桌面按设定宽度、在 390 为 366px 居中且无溢出；Logo 170×24；本地 86 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4B 设计；本页 §9.6 引用的 4 张 `r5-batch4b/supplier-risk-*.png` 全部存在且为 DEMO 数据；22 张 r5-batch4b 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/风险描述/处理措施/处理人；全部为示例供应商、示例风险描述/处理措施等中性 DEMO；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3/4A 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 84/84 通过（主套件 81 + 专项补充 3，三视口）；Batch 4B 五页独立验收合计 643/643 通过（1440×1000 215、1024×900 214、390×844 214），0 失败；同轮回归 129/129 通过（Batch 4A 5 页、Batch 3 7 页、Batch 2A 8 页、Batch 2B 8 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/筛选/登记弹窗结构）；数据态 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-risk.js` + `prototype/data/r5-batch4b/supplier-risk-demo.js` + 共享 `r5-list-engine.js`（Batch 4B E1–E9 扩展）/ `r5-batch4b.css`；自测 324/324 PASS（见 §9.7）；独立 QA 643/643 通过（本页 84/84），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；数据态表格行样式与行内操作（DEMO 仅 `—`）、风险等级/类型/处理状态 Tag 配色、风险描述/处理措施长度与截断、发现时间默认值、供应商 91 项真实选项、查询/分页/提交结果、是否提供处理/编辑入口、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
