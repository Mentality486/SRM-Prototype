# 页面级交付记录 · `supplier-contact`（供应商管理 / 供应商联系人）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4A（供应商管理第一批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-contact` / 供应商联系人 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 供应商联系人（MENU_TREE 排序 2） |
| 原路由 / 组件 / 权限标识 | `/supplier/contact` · `supplier/contact/index` · `sup:contact:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 供应商联系人」→ `data-view="supplier-contact"` / `#view-supplier-contact` / `data-page-key="supplier-contact"`；导航 leaf id `supplier-contact` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-contact`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（3 字段筛选 + **9 列** + `10条/页` 分页；**默认 0 行空态「暂无数据」+ 主操作「新增联系人」**）+ B4 新增联系人表单（宽 Modal 800px，D-16 10 字段中等表单）；数据态行内操作未采集（DEMO 行仅安全占位） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 3 字段筛选（联系人类型 5 项已采集）、按钮 搜索/重置/新增联系人、**9 列**、空态「暂无数据」、分页 共 0 条 `VERIFIED`；新增联系人弹窗 10 字段 `VERIFIED`（仅打开/取消）；**数据态行（表格行渲染）与行内操作为截图 0 行 + §7 明示未验证（`UNVERIFIED`）**；查询/分页/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·供应商联系人行、§3 新增联系人、§3c 联系人类型选项；`raw/pages/supplier-contact-ex.txt`、`raw/v2/add-supplier-contact.txt`、`raw/v2/opts-supplier-contact.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-contact.png`（列表：0 行空态「暂无数据」；1440 下表格可见列为 供应商/联系人姓名/联系电话/邮箱/所属部门 + 固定操作列）、`add-supplier-contact.png`（新增联系人弹窗）；截图含筛选项但无数据行，本记录不抄录真实供应商选项（`VERIFIED` 观察） |
| 列表页观察 | 标题「供应商联系人」；面包屑「供应商管理>供应商联系人」；筛选两行：供应商[select ph=全部供应商]、联系人姓名[input ph=联系人姓名]、联系人类型[select ph=全部；选项 商务/技术/财务/质量/其他]；第二行「搜索」「重置」；「+ 新增联系人」独立按钮条；表格 **9 列**：供应商、联系人姓名、联系电话、邮箱、所属部门、职务、联系人类型、主要联系人、操作（**无 ID 列**；任务文本「列 8」与证据不符，按清单 cols 共 9 项保留 9 列）；**1440 截图仅见前 5 列 + 固定操作列，职务/联系人类型/主要联系人 3 列不可见**；首屏 **0 行**；表体居中空态「暂无数据」；分页「共 0 条 10条/页 1 前往 页」（含每页条数下拉）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增联系人弹窗（仅打开后取消） | 标题「新增联系人」；10 字段：`*供应商`[select ph=选择供应商]、`*联系人姓名`[input ph=请输入姓名]、联系电话[input ph=请输入联系电话]、邮箱[input ph=请输入邮箱]、所属部门[input ph=请输入所属部门]、职务[input ph=请输入职务]、联系人类型[select ph=选择类型；选项 商务/技术/财务/质量/其他]、排序[number 步进器]、主要联系人[radio 是/否]、备注[textarea 0/500]；底部「取消」「确定」；2 列布局（`VERIFIED` 字段/必填/控件/选项/按钮；提交 `UNVERIFIED`） |
| 证据差异与限制 | **数据态不可见**：`raw/pages/supplier-contact-ex.txt` 与截图均为 0 行「暂无数据」，§7 明示「0 数据页面的空态样式已记录，但数据态样式不可见（供应商联系人…）」→ 表格数据行样式、行内操作（编辑/删除等）均 `UNVERIFIED`，不编造真实行内按钮；供应商下拉 91 项真实名称不抄录 → DEMO 中性选项；筛选主按钮「搜索」→ 按 D-01 统一「查询」；无状态列/无状态 Tag（证据）；`raw` filters 末项 `"[]"` 为残留（按 3 个有效筛选）；查询/分页/点击「新增联系人」提交结果、Loading/No-result/Error、其他角色权限未采集（`UNVERIFIED`）；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 供应商联系人；`/supplier/contact`；`sup:contact:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「供应商联系人」；面包屑「供应商管理>供应商联系人」 | 页面加载 | `supplier-contact.png` | `VERIFIED` |
| `F-03` | 筛选：供应商 | 下拉 ph=全部供应商（91 项真实供应商名，不抄录） | 筛选卡 | `opts-supplier-contact.txt`；`supplier-contact.png` | `VERIFIED` 形态 / 选项不抄录 |
| `F-04` | 筛选：联系人姓名 | 文本输入，ph=联系人姓名 | 筛选卡 | `supplier-contact-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：联系人类型 | 下拉 ph=全部；选项 商务/技术/财务/质量/其他 | 筛选卡 | `opts-supplier-contact.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `supplier-contact.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增联系人入口 + 弹窗 | 「+ 新增联系人」按钮条；弹窗 10 字段（2 必填；联系人类型 select；排序 number；主要联系人 radio 是/否；备注 0/500）+ 取消/确定；仅打开/取消 | 按钮条 | `add-supplier-contact.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 9 列（无 ID）：供应商、联系人姓名、联系电话、邮箱、所属部门、职务、联系人类型、主要联系人、操作 | 主内容区 | `supplier-contact-ex.txt`；`supplier-contact.png`（可见 5 列 + 操作） | `VERIFIED` 列清单 |
| `F-09` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」，分页 共 0 条 | 表格区域 | `supplier-contact.png`；`supplier-contact-ex.txt` | `VERIFIED`（文案/位置） |
| `F-10` | 数据态表格行 | 数据行渲染样式（Tag/主要联系人标记等） | 表格区域 | §7（明示不可见） | `UNVERIFIED` |
| `F-11` | 行内操作 | 数据态行内操作按钮/详情/编辑/删除均未采集（0 行） | 操作列 | `supplier-contact-ex.txt`；§7 | `UNVERIFIED`（不编造） |
| `F-12` | 分页 | 共 0 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `supplier-contact.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `sup:contact:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | `supplier-contact.png`；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「供应商联系人」；手风琴侧栏 | 全局框架 | `supplier-contact.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 9 列表格在 1440 下仅见前 5 列 + 固定操作列，**职务/联系人类型/主要联系人 3 列不可见**且无可见横向滚动提示（0 行时不可感知，数据出现后问题暴露） | 高 | `supplier-contact.png`（可见列 vs DOM 9 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 9 列全部可达，390 下仅容器滚动 |
| `UX-02` | 空态 | 空态仅为表体行内居中纯文字「暂无数据」：无图标/说明/行动引导，「新增联系人」按钮在表格外独立按钮条 | 中 | `supplier-contact.png` | 结构化空态：表头下方保留（或表体区）图标 +「暂无数据」原文 + 说明「暂无联系人记录，可点击下方按钮新增联系人（DEMO 演示）」+ 主按钮「新增联系人」；保留原文案「暂无数据」 |
| `UX-03` | 页面分区/筛选布局 | 无页面标题区，面包屑下直接筛选卡；筛选 3 字段占两行（搜索/重置落第二行左侧），「+ 新增联系人」独立按钮条分离 | 中 | `supplier-contact.png` | `.page-head` H1+说明+DEMO 徽标+主操作「新增联系人」；筛选单行（1440）/两列（1024）/单列（390）+ 按钮右对齐；去掉独立按钮条 |
| `UX-04` | 新增弹窗 | 10 字段 2 列无分组；主要联系人 radio 是/否 与 排序 number 并列缺少说明；无错误摘要证据 | 低 | `add-supplier-contact.png` | 宽 Modal 800px + 3 分组 + label 在上；排序/主要联系人加简短帮助文案（DEMO 示例）；错误摘要 + 首错聚焦 |
| `UX-05` | 数据态缺失（证据限制） | 0 行数据态不可见：行内操作、主要联系人标记、联系人类型 Tag 均无观察 | —（证据缺口） | §7 | 默认保持 0 行空态（对齐证据）；提供 DEMO-ONLY 示例行切换以展示表格样式；DEMO 行内操作仅 编辑/删除 安全占位并显式标 `UNVERIFIED`，不冒充真实功能 |
| `UX-06` | 状态覆盖 | 未观察 Loading/No-result/Error（空态已观察） | 低 | §7 | 复用 `.skeleton-table`/`.no-result`/`.state-error`；空态按证据定制 |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（若 Batch 3 E1–E9 已落地则并复用），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-contact" id="view-supplier-contact" data-page-key="supplier-contact" data-demo-view="true" hidden>`；面包屑「供应商管理 / 供应商联系人」；`data-perm="sup:contact:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SUPPLIER · CONTACTS`、H1「供应商联系人」、说明「供应商联系人及联系方式维护（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；右侧主操作「新增联系人」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮「查看示例行（DEMO）」/「返回空态（DEMO）」`[data-r5a-action="toggle-demo-rows"]`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）。无详情、无更多。
### 9.4.2 筛选、9 列表格与默认空态
- 筛选：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="contactName"]` input（ph=联系人姓名）、`[name="contactType"]` select（全部 + 5 项原样：商务/技术/财务/质量/其他）；查询/重置回第 1 页；Enter 提交。
- 9 列全保留、顺序不变（无 ID）：供应商（主文本弹性截断 + `title`）、联系人姓名（主文本）、联系电话（等宽，DEMO `138****0001…`）、邮箱（等宽截断，DEMO `demo@example.invalid`）、所属部门（截断）、职务（截断）、联系人类型（分类 Tag：商务 `.tag-info` / 技术 `.tag-info` / 财务 `.tag-neutral` / 质量 `.tag-neutral` / 其他 `.tag-neutral`；配色为候选，原页数据态未观察）、主要联系人（`是` `.tag-info` / `否` `.tag-neutral`，文字+颜色；列头 aria 语义）、操作（`.is-actions` 右对齐，sticky right 候选）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 9 列保留可见，表体区渲染结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无联系人记录，可点击下方按钮新增联系人（DEMO 演示）。」+ 主按钮「新增联系人」（`[data-r5a-action="open-create"]`）；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ `10条/页` + 页码 1（上/下页禁用）+ 前往页。
- **DEMO 切换（候选，待 owner 确认）**：`[data-r5a-action="toggle-demo-rows"]` 在 0 行空态与 12 条中性示例行（`示例供应商 01–03`、`示例联系人 01…12`、`138****0001…`、`demo@example.invalid`、`示例部门 01…`、`示例职务 01…`、类型覆盖 5 项、主要联系人 是×3/否×9；2 页）间切换，仅本地状态、不写入；用于展示 9 列与主要联系人/类型 Tag；默认始终为空态。
- 行内（仅 DEMO 示例行显示；真实行内操作未采集 `UNVERIFIED`）：`编辑`（`.link-btn` → `#contact-note-modal` 只读提示「编辑联系人（未采集）」）与 `删除`（`.link-btn--danger` → `#r5a-confirm-modal` + 本地 DEMO 移除）；**不添加详情/更多/停用等未采集入口**；DEMO 区域/脚注显式标注「行内操作为 DEMO 安全占位（原页数据态未采集 UNVERIFIED）」。
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 新增联系人弹窗（宽 Modal 800px，D-16 10 字段）
- `#contact-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="contact-modal-title"][hidden]`，宽 `min(800px,100%)`，2 列（窄屏 1 列），body 内滚动；表单 `#contact-form[data-r5a-form="supplier-contact"]`，3 组：**归属与身份**：`*供应商`（select，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）、`*联系人姓名`（input，ph=请输入姓名）、联系人类型（select，ph=选择类型；5 项原样）、排序（number，min=0，step=1；帮助「数值越小越靠前（DEMO 约定）」。）；**联系信息**：联系电话（input，ph=请输入联系电话）、邮箱（input，ph=请输入邮箱）、所属部门（input，ph=请输入所属部门）、职务（input，ph=请输入职务）；**主要标识与备注**：主要联系人（radio 是/否，默认 否（候选）；帮助「用于标记该供应商的主要联系人（DEMO 展示）」。）、备注（textarea，maxlength=500，`0 / 500` 计数）。
- 校验与提交：2 项必填（供应商/联系人姓名）；邮箱/电话格式为通用示例规则（真实业务规则 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch4/supplier-contact-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4_DEMO['supplier-contact']）
window.SRM_R5_BATCH4_DEMO = window.SRM_R5_BATCH4_DEMO || {};
window.SRM_R5_BATCH4_DEMO['supplier-contact'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { contactTypes: [{ value: '', label: '全部' }, { value: 'business', label: '商务' }, { value: 'tech', label: '技术' }, { value: 'finance', label: '财务' }, { value: 'quality', label: '质量' }, { value: 'other', label: '其他' }], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, supplierId: 's1', supplierLabel: '示例供应商 01', contactName: '示例联系人 01', phone: '138****0001', email: 'demo@example.invalid', department: '示例部门 01', position: '示例职务 01', contactType: 'business', contactTypeLabel: '商务', primary: '1', primaryLabel: '是', sort: 1, remark: '示例备注（DEMO）', demo: true } /* …12 条；默认不显示，仅 DEMO 切换时展示 */ ],
  form: { contactTypeOptions: [{ value: 'business', label: '商务' }, { value: 'tech', label: '技术' }, { value: 'finance', label: '财务' }, { value: 'quality', label: '质量' }, { value: 'other', label: '其他' }], primaryOptions: [{ value: '1', label: '是' }, { value: '0', label: '否' }] },
  detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/supplier-contact.js` 与 `prototype/data/r5-batch4/supplier-contact-demo.js`。**不修改 Batch 3 文件/代码**。
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4'`（优先 `window.SRM_R5_BATCH4_DEMO`；若 Batch 3 E1 未落地则统一实现 2B/3/4 多 store 回退）。`E2`（P0）**默认空态 + 定制空态 + DEMO 示例行切换**：`startEmpty:true` + `emptyState:{inTable:true, icon, title:'暂无数据', desc, actionLabel:'新增联系人', action:'open-create'}` + `demoRowsToggle:true`（`[data-r5a-action="toggle-demo-rows"]`；0 行时计数/分页显示 共 0 条，表头 9 列保留）——与 Batch 3 规划的 `base-price` E7 合并实现一次（若 Batch 3 已落地直接复用）。`E3`（P1）`config.notes[action]` 通用只读提示（Batch 3 E2 合并；用于 `edit`）。`E4`（P2）`tagMaps` 扩展为多组（本页 `contactTypeMap`/`primaryMap`）。其余沿用：3 字段筛选、9 列、`pagination:{pageSize:10, pageSizes:[10]}`、`rowActions:['edit','delete']`（仅 DEMO 行展示）、`create.groups` 10 字段、`#r5a-confirm-modal`。
- **本页 hooks**：根 `[data-r5a-page="supplier-contact"]`；筛选 `form[data-r5a-filter="supplier-contact"]`（`name="supplierId"|"contactName"|"contactType"`）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-contact"]`/`[data-r5a-tbody="supplier-contact"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（含「暂无数据」+ `[data-r5a-action="open-create"]`）；分页 `nav[data-r5a-pagination="supplier-contact"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="edit"|"delete"][data-row-id]`（仅示例行）；新增 `[data-r5a-action="open-create"]` → `#contact-modal`/`#contact-form`（字段 `#contact-f-supplierId|contactName|contactType|sort|phone|email|department|position|primary|remark`）；提示 `#contact-note-modal`；确认 `#r5a-confirm-modal`；无 detail/more。配置：`pageKey:'supplier-contact', prefix:'contact', storeKey:'r5-batch4', breadcrumb:['供应商管理','供应商联系人'], perm:'sup:contact:list', filter, columns[9], tagMaps:{contactTypeMap, primaryMap}, pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'新增联系人', action:'open-create'}, demoRowsToggle:true, rowActions:['edit','delete'], moreMenu:null, create:{modalId:'contact-modal', width:800, fields[10]}, detail:null, noteDialogs:['edit'], demoDataKey:'supplier-contact'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1120）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、空态块自适应、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+颜色、radio 使用 `fieldset`/`legend`、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 示例行区域注明「行内操作仅 DEMO 安全占位（原页数据态未采集 UNVERIFIED）」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」；供应商/联系人/电话/邮箱全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式、行内操作按钮（全部未采集，DEMO 仅 编辑/删除 占位）；供应商 91 项真实选项（不抄录）；联系人类型/主要联系人 Tag 颜色；联系人姓名/邮箱/电话/排序校验规则；查询/分页/提交结果；Loading/No-result/Error 旧表现；其他角色权限；真实联系人数据。待 owner 确认（不阻塞）：默认 0 行空态 + DEMO 示例行切换（12 条）；空态结构化含「新增联系人」主按钮；宽 Modal 800px 与 3 分组；DEMO 行内仅 编辑/删除 占位；9 列 sticky 操作列 + 容器滚动。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 供应商联系人；`/supplier/contact`；`sup:contact:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-contact`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「供应商联系人」；面包屑「供应商管理>供应商联系人」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 补页头（UX-03） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：供应商下拉（全部供应商；91 项真实名称） | 枚举筛选 | `select[name="supplierId"]`（全部供应商 + 示例供应商 01–03） | 查询联动；重置回「全部供应商」 | 保留形态；真实选项不抄录、DEMO 占位 | 覆盖 | `VERIFIED` 形态 / 选项文本 `UNVERIFIED` |
| `F-04` | 筛选：联系人姓名 input（ph=联系人姓名） | 关键字筛选 | `input[name="contactName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：联系人类型下拉（商务/技术/财务/质量/其他） | 枚举筛选 | `select[name="contactType"]`（全部 + 5 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 「+ 新增联系人」→ 10 字段弹窗 | 创建联系人 | `#contact-modal`（800px，2 列 3 分组）；10 字段一一对应 | 2 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/必填/控件/选项；宽 Modal + 分组（UX-04） | 覆盖 10/10 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 9 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-contact"]` 9 列 + 容器滚动 + 操作列 sticky | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序（9 列）；修复 3 列不可见（UX-01） | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-09` | 空态「暂无数据」 | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「新增联系人」） | 点击按钮打开 `#contact-modal`；文案保留原文 | 保留原文案 + 结构化空态（UX-02） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-10` | 数据态表格行 | 数据行展示 | 示例行：9 列（类型/主要联系人 Tag） | 仅 DEMO 切换展示 | 不编造数据态；以中性示例行演示（标 DEMO） | 覆盖（DEMO 示例） | `UNVERIFIED`（原页数据态未采集） |
| `F-11` | 行内操作（未采集） | — | DEMO 示例行仅 `编辑`（只读提示）/`删除`（确认 + 本地 DEMO 移除） | 安全占位并显式标 UNVERIFIED | 保留 操作 列；不添加未采集的详情/更多 | 覆盖（安全占位） | `UNVERIFIED` |
| `F-12` | 分页（共 0 条/10条/页/1 页/前往） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用；示例行 12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；切换/筛选回页 1 | 保留结构（含 0 条分页与条数下拉） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限 `sup:contact:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-15` | 顶部多页签「供应商联系人」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-contact-1440x1000.png` | `#view-supplier-contact` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch4/supplier-contact-390x844.png` | `#view-supplier-contact` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行切换（12 条 2 页） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-contact-demo-rows-1440x1000.png` | `#view-supplier-contact` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增联系人 Modal（10 字段 / 800px） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-contact-add-1440x1000.png` | `#view-supplier-contact` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4A 五页验收 **408/408 PASS**（每视口 136 项：1440×1000 / 1024×900 / 390×844；其中 supplier-profile 41、supplier-contact 21、supplier-qualification 25、supplier-admission 19、supplier-cooperation 30）；同轮回归 **336/336 PASS**（每视口 112 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认（含 `#confirm-modal` 隔离）+ Batch 1 首页/消息 + foundation/design-demo + 剩余真实占位（supplier-classify）+ Batch 3 7 页（含 base-price 空态重进重置、system-file「打开」标签））；Batch 3 原 556 项套件重跑 **556/556 PASS**（184/186/186）。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/状态 Tag/行操作/详情 Drawer 或 Tab/弹窗或 Drawer 校验/确认/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅本地 DEMO 或只读安全占位；三视口无溢出 | 3 字段筛选（供应商 全部供应商 + 3 示例、联系人姓名、联系人类型 5 项原样）；**默认 0 行空态**：9 列表头保留 + 表内结构化空态（图标 +「暂无数据」原文 + 说明 +「新增联系人」主按钮）+ 计数「共 0 条（DEMO）」+ 分页「第 1/1 页 · 10 条/页（DEMO）」上下页禁用 + 按钮「查看示例行（DEMO）」；工具栏切换 12 条 DEMO 示例行（2 页，第 1 页 10 行），行内仅 编辑（`#contact-note-modal` 只读提示）/删除（确认 + 本地移除 12→11），无详情/更多/停用；类型 Tag 5 项与主要联系人 是/否 Tag；筛选 s1→4 条、商务→3 条；新增联系人 Modal 800px 10 字段 3 组 2 必填（supplierId/contactName）、单选是/否；离开并重新进入恢复 0 行空态（`demoRowsToggle` mount 重置），再次切换示例行正常。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：默认空态与证据一致、9 列全部可达、示例行仅 编辑/删除 占位、10 字段 Modal 800、重进恢复空态 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="sup:contact:list"`/`.page-head`；3 字段筛选（供应商 全部+3 示例、联系人姓名、联系人类型 全部+5 项原样）+ 查询/重置/Enter/No-result＋重置；9 列（无 ID）全部可达（容器滚动 + 操作列 sticky）；**默认 0 行空态**：9 列表头保留 + 表内结构化空态（图标 +「暂无数据」+ 说明 + 主按钮「新增联系人」）+ 计数「共 0 条（DEMO）」+ 第 1/1 页禁用 + 10 条/页；工具栏「查看示例行（DEMO）/返回空态（DEMO）」本地切换 12 条示例行（2 页、类型 Tag、主要联系人 是/否 Tag），离开重进恢复 0 行空态、重进后再切换正常；示例行仅 编辑（只读提示）/删除（确认 + 本地移除 12→11），无详情/更多/停用；新增联系人 800px 宽 Modal 10 字段 3 分组 2 必填（供应商/联系人姓名；主要联系人 radio 默认否；排序 number；0/500 计数），空提交错误摘要/`aria-invalid`/首错聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常；空态「新增联系人」打开同一 Modal |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；供应商与行内操作为 DEMO 占位并显式标 `DEMO`/`UNVERIFIED`；写入类仅只读提示/确认/本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/`aria-current`；空态↔示例行切换；Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；主要联系人 radio 与字段 label 关联；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；9 列宽表仅在容器内滚动、操作列 sticky；800px Modal 在桌面按设定宽度、在 390 为 366px 居中（12px 外边距）且无溢出；Logo 170×24；本地 75 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4A 设计；本页 §9.6 引用的 4 张 `r5-batch4/supplier-contact-*.png` 全部存在且为 DEMO 数据；24 张 r5-batch4 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/联系人/电话/邮箱；电话/邮箱为掩码或 `example.invalid` 中性占位；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 96/96 通过（主套件 90 + 专项补充 6，三视口）；Batch 4A 五页独立验收合计 768/768 通过（1440×1000 257、1024×900 256、390×844 255），0 失败；同轮回归 105/105 通过（Batch 2A 8 页、Batch 2B 8 页、Batch 3 7 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/筛选/新增弹窗结构）；**数据态与行内操作 `UNVERIFIED`** | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-contact.js` + `prototype/data/r5-batch4/supplier-contact-demo.js` + 共享 `r5-list-engine.js`（Batch 4A E1–E9 扩展）/ `r5-batch4.css`；自测 408/408 PASS（见 §9.7）；独立 QA 768/768 通过（本页 96/96），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；数据态行样式、行内操作真实行为（DEMO 仅编辑/删除占位）、供应商 91 项真实选项、联系人类型/主要联系人 Tag 颜色、姓名/邮箱/电话/排序真实校验、查询/分页/提交结果、Loading/No-result/Error 旧表现、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
