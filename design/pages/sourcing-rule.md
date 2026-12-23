# 页面级交付记录 · `sourcing-rule`（战略寻源 / 评审规则配置）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5B（战略寻源第二批 · R5 最后一批设计）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `sourcing-rule` / 评审规则配置 |
| 所属模块 / 原菜单 | 战略寻源 / 战略寻源 > 评审规则配置（MENU_TREE 排序 6） |
| 原路由 / 组件 / 权限标识 | `/sourcing/rule` · `sourcing/rule/index` · `src:rule:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「战略寻源 > 评审规则配置」→ `data-view="sourcing-rule"` / `#view-sourcing-rule` / `data-page-key="sourcing-rule"`；导航 leaf id `sourcing-rule` 的 `data-view-target` 由 `real-placeholder` 映射为 `sourcing-rule`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **扁平只读列表 + 新增规则**（无卡片包裹、无 H1 页头、**无分页器**；4 字段筛选 + 扁平按钮组「查询/重置/新增规则」+ **9 列**；默认 0 行空态「暂无数据」+ 主操作「新增规则」）+ 新增评审规则（宽 Modal 880px，D-16 含 1 内嵌表：8 字段 + **维度子表 6 列** + 权重合计 + 增加维度/移除 + 取消/保存）；操作列 `—`（数据态行内动作未采集） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24，未提交）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统 4 字段筛选（评审类型 2/状态 2 已采集）、按钮 查询/重置/新增规则、9 列、**首屏 0 行**、空态「暂无数据」、无分页器、新增评审规则弹窗 8 字段 + 维度子表 6 列 + 权重合计 `100 / 100` + 增加维度/移除/取消/保存 `VERIFIED`（仅打开/取消）；**数据态与行内动作 0 行（§7 明示 0 数据页数据态不可见）；适用方式选项、权重合计校验规则、总分/合格分关系、保存结果、查询交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 战略寻源表·评审规则配置行、§3 新增评审规则、§3c 评审类型/状态选项；`raw/pages/sourcing-rule-ex.txt`、`raw/v2/add-sourcing-rule.txt`、`raw/v2/opts-sourcing-rule.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/sourcing-rule.png`（列表：**扁平布局**——无 H1/无白卡/无分页器；筛选条 + 表格平铺；0 行空态「暂无数据」；9 列全显）、`screenshots/add-sourcing-rule.png`（新增评审规则弹窗，约 880px：8 字段 + 评审维度头部「权重合计: 100 / 100」+ 维度子表 6 列）；截图无数据行，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「评审规则配置」；面包屑「战略寻源>评审规则配置」；**列表无 H1 页头、无卡片容器**；筛选两行：规则编码[input]、规则名称[input]、评审类型[select ph=全部；选项 技术评审/商务评审]、状态[select ph=全部；选项 启用/停用]；第二行扁平按钮「查询」（蓝主按钮）「重置」「新增规则」（蓝主按钮）位于筛选条内；表格 **9 列**：规则编码、规则名称、评审类型、适用方式、总分、合格分、状态、更新时间、操作（1440 全显）；首屏 **0 行**；表体居中空态「暂无数据」；**无分页器**（`pager:""`）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增评审规则弹窗（仅打开/取消） | 标题「新增评审规则」，约 880px：8 字段：`*规则编码`[input]、`*规则名称`[input]、`*评审类型`[select，默认 技术评审；2 项]、适用方式[select ph=请选择；选项未采集]、总分[number 步进器，默认 100.00]、合格分[number 步进器，默认空]、状态[select，默认 启用；2 项]、备注[input 单行]；**评审维度**区：区头「评审维度」+ 绿色「权重合计: 100 / 100」+ 右侧「增加维度」按钮；**维度子表 6 列**：维度编码[input]、维度名称[input]、权重(%)[number 步进器，默认 100.0]、满分[number 步进器，默认 100.0]、评分说明[input]、操作[移除（红）]；截图 1 个默认空行；底部「取消」「保存」（`add-sourcing-rule.txt`；`VERIFIED` 结构/必填/控件/默认值/按钮；保存与权重校验 `UNVERIFIED`） |
| 证据差异与限制 | 数据态不可见（0 行，§7 列 0 数据页）：数据行样式与行内操作（操作列按钮/详情/编辑/删除等）`UNVERIFIED`，**不编造**；无分页器（按证据不添加）；列表无 H1 → 沿用扁平布局 + 最小页头；适用方式 select 选项未采集（DEMO 占位，标 `UNVERIFIED`）；「权重合计: 100 / 100」为界面提示（`VERIFIED` 文本），**不等于 100 时的提示/是否阻止保存未采集**（DEMO 候选校验，标 UNVERIFIED）；总分/合格分默认值与范围关系未采集（总分默认 100.00 观察）；`raw` filters 末项 `"[]"` 为残留（按 4 个有效筛选）；查询/保存交互、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 战略寻源 > 评审规则配置；`/sourcing/rule`；`src:rule:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「评审规则配置」；面包屑「战略寻源>评审规则配置」；列表无 H1 页头 | 页面加载 | 截图 | `VERIFIED` |
| `F-03` | 筛选：规则编码 / 规则名称 | 两个文本输入 | 筛选条 | `sourcing-rule-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：评审类型 / 状态 | 评审类型[select 全部 + 技术评审/商务评审]；状态[select 全部 + 启用/停用] | 筛选条 | `opts-sourcing-rule.txt` | `VERIFIED` 选项 |
| `F-05` | 扁平按钮组 | 「查询」「重置」「新增规则」三按钮位于筛选条第二行（查询与新增规则为蓝色主按钮） | 筛选条 | 截图；`sourcing-rule-ex.txt` | `VERIFIED`（按钮/位置）/ 结果 `UNVERIFIED` |
| `F-06` | 表格列 | 9 列：规则编码、规则名称、评审类型、适用方式、总分、合格分、状态、更新时间、操作（1440 全显） | 主内容区 | `sourcing-rule-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-07` | 评审类型 / 状态列 | 评审类型（技术评审/商务评审）、状态（启用/停用）；数据态 Tag 配色未采集 | 表格列 | 清单；§3c 词表 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-08` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」 | 表格区域 | 截图；`sourcing-rule-ex.txt` | `VERIFIED`（文案/位置） |
| `F-09` | 无分页器 | 截图与提取均无分页器/共 N 条/每页条数/前往页 | — | 截图；`sourcing-rule-ex.txt`（pager:""） | `VERIFIED`（无分页；保持不硬加） |
| `F-10` | 数据态 + 行内操作 | 操作列存在；数据态行样式与行内动作（详情/编辑/删除等）均未采集 | 操作列/表格区 | §7；清单 cols | `UNVERIFIED`（不编造） |
| `F-11` | 新增评审规则入口 + 弹窗 | 「新增规则」→ 弹窗标题「新增评审规则」：8 字段（3 必填：规则编码/规则名称/评审类型；适用方式 select；总分 number 默认 100.00；合格分 number；状态 select 默认 启用；备注 input）+ 取消/保存；仅打开/取消 | 筛选条按钮 | `add-sourcing-rule.png`；§3 | `VERIFIED` 结构 / 保存 `UNVERIFIED` |
| `F-12` | 评审维度子表 | 头部「评审维度」+「权重合计: 100 / 100」+「增加维度」；表 6 列：维度编码/维度名称/权重(%)/满分/评分说明/操作；默认 1 空行（权重 100.0、满分 100.0）；行内「移除」；仅打开/取消 | 弹窗内 | `add-sourcing-rule.png`；`add-sourcing-rule.txt` | 结构/默认值 `VERIFIED` / 交互与校验 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `src:rule:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「评审规则配置」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 扁平布局/双主按钮 | 本页无 H1 页头、无卡片容器、无分页器；筛选条第二行「查询」与「新增规则」同为蓝色主按钮，主次并列；空态时表体内无引导 | 中 | 截图（对比同模块 `sourcing-project.png`） | **保留扁平布局**（无卡片包裹、全宽筛选条与表格、无分页器）+ 最小 `.page-head`（H1「评审规则配置」+ 说明 + DEMO 徽标，无页头主按钮）；筛选条按钮组保留「查询」「重置」「新增规则」三按钮：新增规则置末、带 `+` 图标并以间距与查询分隔（两按钮均保留蓝色主色按原样；如需降为次级待 owner 确认） |
| `UX-02` | 空态 | 空态仅为表体纯文字「暂无数据」，无说明与行动引导（新增规则在筛选条内） | 低 | 截图 | 结构化空态：图标 +「暂无数据」原文 + 说明「暂无评审规则，可点击下方按钮新增规则（DEMO 演示）」+ 主按钮「新增规则」（与筛选条按钮打开同一弹窗） |
| `UX-03` | 新增弹窗/权重合计 | 8 字段 + 维度表（6 列）同置约 880px 弹窗；「权重合计: 100 / 100」为绿色小字提示，**不等于 100 时是否提示/阻止保存未采集**；总分默认 100.00、合格分默认空且关系未采集；适用方式选项未采集 | 中 | `add-sourcing-rule.png`；`add-sourcing-rule.txt` | 宽 Modal 880px + 2 组（规则信息 / 评审维度）+ 维度子表容器滚动；「权重合计：N / 100」`aria-live` 实时汇总（=100 绿色 / ≠100 警告色 + 帮助说明）；DEMO 候选校验「权重合计应为 100」（标 UNVERIFIED，不宣称真实规则）；适用方式 DEMO 占位（6 寻源方式文本，标 UNVERIFIED）；错误摘要 + 首错聚焦 |
| `UX-04` | 维度行默认值/操作 | 默认行 权重(%) 100.0、满分 100.0 无说明；「移除」为红色文本；新增行默认值/最小行数规则未采集 | 低 | `add-sourcing-rule.png` | 保留列/默认值；列头 `title` 说明（权重合计需 100 为 DEMO 提示）；新增行默认 权重 0.0/满分 100.0（候选）；移除行允许至 0 行（是否至少 1 行为真实规则 `UNVERIFIED`，不强制）；移除按钮 `aria-label="移除第 N 行"` |
| `UX-05` | 状态覆盖 | 未观察 Loading/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–5A 已规划的扁平布局/空态/可编辑子表/空操作占位等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="sourcing-rule" id="view-sourcing-rule" data-page-key="sourcing-rule" data-demo-view="true" hidden>`；面包屑「战略寻源 / 评审规则配置」；`data-perm="src:rule:list"` 只作元数据（D-14）。
- **最小 `.page-head`**（原列表无 H1，为设计补充）：Eyebrow `SOURCING · REVIEW RULES`、H1「评审规则配置」、说明「评审规则与评审维度配置（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；**无页头主按钮**（新增规则在扁平筛选条内 + 空态主操作）。
- **扁平布局（保留原页独特形态）**：`layout:'flat'`——筛选条不包白卡、全宽直铺（行 1 四字段；行 2 按钮组「查询」「重置」「新增规则」）；其下全宽表格（无卡片包裹）；**无分页器**。
### 9.4.2 筛选、9 列表格与空态
- 筛选 4 字段（顺序对齐截图）：`[name="ruleCode"]` input（规则编码）、`[name="ruleName"]` input（规则名称）、`[name="reviewType"]` select（全部 + 2 项原样：技术评审/商务评审）、`[name="status"]` select（全部 + 2 项原样：启用/停用）；扁平按钮组：`[data-r5a-action="query"]`「查询」（主）、`[data-r5a-action="reset"]`「重置」（次）、`[data-r5a-action="open-create"]`「新增规则」（`.btn-primary` 带 `+` 图标，置末与查询间距分隔）；查询/重置本地过滤回第 1 页；Enter 提交。
- 9 列全保留、顺序不变：规则编码（等宽 mono 主文本，如 `DEMO_RULE_01`）、规则名称（主文本截断 + `title`）、评审类型（Tag：技术评审 `.tag-info` / 商务评审 `.tag-info`；候选配色）、适用方式（文本，如 公开询价）、总分（等宽右对齐，如 `100.00`）、合格分（等宽右对齐，如 `60.00` 或 `-`）、状态（Tag：启用 `.tag-success` / 停用 `.tag-neutral`）、更新时间（等宽 `YYYY-MM-DD HH:mm:ss`）、操作（`.is-actions` 右对齐；**数据态行内动作未采集 → 示例行渲染 `—`** + `title="数据态操作未采集（UNVERIFIED）"`，不添加详情/编辑/删除）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 9 列保留可见；表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无评审规则，可点击下方按钮新增规则（DEMO 演示）」+ 主按钮「新增规则」（`[data-r5a-action="open-create"]`）；**无分页器/无计数页脚**（示例行开启时在轻量工具行显示「共 12 条（DEMO）」`aria-live`）。
- **DEMO 切换（候选，待 owner 确认）**：轻量工具行 `[data-r5a-action="toggle-demo-rows"]` 在空态与 12 条中性示例行间切换（`DEMO_RULE_01…12`、`示例评审规则 01…12`、评审类型 技术评审×7/商务评审×5、适用方式 公开询价/招标采购 等、总分 `100.00`、合格分 `60.00`/`70.00`、状态 启用×10/停用×2、更新时间示例；无分页器单页展示）；仅本地状态、不写入；默认始终为空态；示例行操作列仅 `—`。
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 新增评审规则弹窗（宽 Modal 880px，8 字段 + 6 列维度子表）
- `#rule-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="rule-modal-title"][hidden]`，宽 `min(880px,100%)`，2 列（窄屏 1 列），body 内滚动；表单 `#rule-form[data-r5a-form="sourcing-rule"]`，2 组：**规则信息**：`*规则编码`（input）、`*规则名称`（input）、`*评审类型`（select，默认 技术评审；2 项原样）、适用方式（select，ph=请选择；DEMO 占位：公开询价/定向询价/竞争性谈判/竞价采购/招标采购/单一来源，真实选项未采集 `UNVERIFIED`）、总分（number，min=0，step=0.01，默认 `100.00`）、合格分（number，min=0，step=0.01，默认空）、状态（select，默认 启用；2 项原样）、备注（input 单行）；**评审维度**（整行）：区头 `h4`「评审维度」+ 实时「权重合计：N / 100」`[data-r5a-line-total]` `aria-live`（=100 绿色 / ≠100 警告色；原文样式 `权重合计: 100 / 100`）+ 右侧「增加维度」按钮（`data-r5a-action="add-dimension"`）；可编辑子表 `field.type:'lineItems'` **6 列**：维度编码（input）、维度名称（input）、权重(%)（number，min=0，max=100，step=0.1，默认 `100.0`）、满分（number，min=0，step=0.1，默认 `100.0`）、评分说明（input）、操作（行内「移除」`.link-btn--danger`，`aria-label="移除第 N 行"`）；外层 `.table-scroll` 容器滚动（6 列全可达）；底部「取消」（`data-action="close-modal"`）+「保存」（`.btn-primary`）。
- 子表交互：默认 1 空行（权重 100.0、满分 100.0，与截图一致）；「增加维度」新增一行（权重默认 0.0、满分 100.0，DEMO 上限 10 行提示）；「移除」删除行并重排（允许至 0 行；是否至少 1 行 `UNVERIFIED`，不强制）；权重数值变化即时汇总「权重合计：N / 100」（DEMO 求和规则；真实公式 `UNVERIFIED`）。
- 校验与提交：3 项必填（规则编码/规则名称/评审类型）；**DEMO 候选校验**：权重合计必须等于 100（≠100 → 汇总处警告 + 保存时错误「权重合计应为 100（DEMO 候选校验，UNVERIFIED）」）；总分/合格分为不小于 0 的数字（通用示例；二者大小关系未采集，不校验）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；有效提交仅关闭 + Toast「示例反馈：静态演示，不保存评审规则」。
### 9.4.4 数据 Schema 与共享引擎扩展（供 Prototyper）
```js
// prototype/data/r5-batch5b/sourcing-rule-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5B_DEMO['sourcing-rule']）
window.SRM_R5_BATCH5B_DEMO = window.SRM_R5_BATCH5B_DEMO || {};
window.SRM_R5_BATCH5B_DEMO['sourcing-rule'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { reviewTypes: [{ value: '', label: '全部' }, { value: 'tech', label: '技术评审' }, { value: 'business', label: '商务评审' }], status: [{ value: '', label: '全部' }, { value: '1', label: '启用' }, { value: '0', label: '停用' }] },
  rows: [ { id: 1, ruleCode: 'DEMO_RULE_01', ruleName: '示例评审规则 01', reviewType: 'tech', reviewTypeLabel: '技术评审', applyModeLabel: '公开询价', totalScore: '100.00', passScore: '60.00', status: '1', statusLabel: '启用', updatedAt: '2026-12-20 09:00:00（示例）', demo: true } /* …12 条；默认不显示，仅 DEMO 切换时展示 */ ],
  form: { reviewTypeOptions: [{ value: 'tech', label: '技术评审' }, { value: 'business', label: '商务评审' }], statusOptions: [{ value: '1', label: '启用' }, { value: '0', label: '停用' }], applyModeOptions: [ /* DEMO 占位 6 寻源方式文本（真实选项未采集） */ ], dimensionDefaults: { weight: '100.0', fullScore: '100.0' } },
  detail: null, moreMenu: null
});
```
- **最小引擎扩展**（P0→P2；与 Batch 4B/5A 合并实现）：`E1` `getData` 支持 `storeKey:'r5-batch5b'`（优先 `window.SRM_R5_BATCH5B_DEMO`）。`E2`（P0）**扁平布局 `layout:'flat'` + 筛选条按钮组**（复用 5A `procurement-po`）：`filter.buttons:['query','reset','create']`（查询 primary、重置 secondary、新增规则 primary 带 `+` 图标置末）；`pagination:null`；`emptyState:{inTable:true, title:'暂无数据', actionLabel:'新增规则', action:'open-create'}`；`demoRowsToggle:true`。`E3`（P0）**可编辑子表 `field.type:'lineItems'`（维度版）**：6 列（input/input/number 100.0/input 评分说明 的映射：维度编码 input、维度名称 input、权重 number、满分 number、评分说明 input、操作 remove）；`addLabel:'增加维度'`、`addAction:'add-dimension'`、**`totalMode:'sum'`**（对 `weight` 列求和）、`totalLabel:'权重合计'`、`totalTemplate:'权重合计：{total} / 100'`、`totalTarget:100`（=100 绿色 / ≠100 警告色）、`newRowDefaults:{weight:'0.0', fullScore:'100.0'}`。`E4`（P0）**空操作占位** `emptyActionText:'—'`。`E5`（P0）**`create.customValidate`**：权重合计=100（DEMO 候选）；数字 ≥0 通用校验；`create.groups`（Modal 880，8 字段 2 组 + 维度整行）；`submitLabel:'保存'`。`E6`（P1）`tagMaps`（`reviewTypeMap`、`statusMap`）。
- **本页 hooks**：根 `[data-r5a-page="sourcing-rule"]`；筛选 `form[data-r5a-filter="sourcing-rule"]`（`name="ruleCode"|"ruleName"|"reviewType"|"status"`；按钮 `[data-r5a-action="query"|"reset"|"open-create"]`）；计数 `[data-r5a-count]`（仅示例行开启时有值）；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="sourcing-rule"]`/`[data-r5a-tbody="sourcing-rule"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]`）；**无 `[data-r5a-pagination]` 节点**；状态 `[data-r5a-state="loading|empty|no-result|error"]`；新增 `[data-r5a-action="open-create"]` → `#rule-modal`/`#rule-form`（字段 `#rule-f-ruleCode|ruleName|reviewType|applyMode|totalScore|passScore|status|remark`；维度 `[data-r5a-line-items="dimensions"]`、行 `[data-r5a-line-row]`、`[data-r5a-line-add="add-dimension"]`、`[data-r5a-line-remove]`、`[data-r5a-line-total]`）；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；**无 row-action 节点/无详情/无更多**。配置：`pageKey:'sourcing-rule', prefix:'rule', storeKey:'r5-batch5b', layout:'flat', breadcrumb:['战略寻源','评审规则配置'], perm:'src:rule:list', filter:{fields[4], buttons:['query','reset','create']}, columns[9], tagMaps:{reviewTypeMap, statusMap}, pagination:null, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'新增规则', action:'open-create'}, demoRowsToggle:true, rowActions:[], emptyActionText:'—', moreMenu:null, create:{modalId:'rule-modal', width:880, fields[8], lineItems:true, submitLabel:'保存'}, detail:null, demoDataKey:'sourcing-rule'`。
### 9.4.5 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全显（与截图一致）；1024×900 筛选条换行 + 9 列容器横向滚动兜底（`tableMinWidth` ~1120）；390×844 筛选条单列、按钮组换行、表格仅 `.table-scroll` 容器横向滚动、空态自适应、新增弹窗全宽（维度 6 列容器横向滚动）、无分页器、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+圆点+颜色、扁平筛选条 `role="search"`、可编辑维度表 `table` 语义 + 行输入 `aria-label`（如「第 N 行 权重」）+ 权重合计 `aria-live` + 移除 `aria-label`、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 「默认 0 行空态（对齐原页）」+ 切换按钮标「DEMO」+ 示例行开启时计数「共 12 条（DEMO）」+ 弹窗脚注「字段/维度列/默认值已采集（VERIFIED）；适用方式选项、权重校验与保存行为未验证（UNVERIFIED）」；规则编码/名称/维度全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.6 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行样式与操作列按钮（DEMO 仅 `—` 占位）；评审类型/状态 Tag 配色；适用方式 select 真实选项；权重合计 ≠100 时的真实提示/校验/是否阻止保存；总分与合格分取值范围/大小关系；维度至少 1 行/权重上限；增加维度/移除/保存的真实行为与结果；查询交互；无分页器是否为定稿；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：保留扁平布局 + 最小页头 + 无分页器；默认 0 行空态 + DEMO 示例行切换（12 条）；操作列 `—` 占位（无详情/编辑/删除）；新增评审规则 Modal 880px + 6 列维度子表（容器滚动）+ 权重合计候选校验（=100）；新增行默认权重 0.0；查询/新增规则双主按钮保留。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 战略寻源 > 评审规则配置；`/sourcing/rule`；`src:rule:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-sourcing-rule`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「评审规则配置」；面包屑「战略寻源>评审规则配置」；无 H1 | 标题/面包屑 | `.page-head`（最小）H1「评审规则配置」+ 说明 + DEMO 徽标；面包屑「战略寻源 / 评审规则配置」 | 视图切换同步 | 保留标题/面包屑 + 最小页头（设计补充，UX-01） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：规则编码 / 规则名称 input | 文本筛选 | `input[name="ruleCode"]`、`input[name="ruleName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：评审类型(2)/状态(2) | 枚举筛选 | `select[name="reviewType"]`（全部 + 2 项原样）、`select[name="status"]`（全部 + 2 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 扁平按钮组 查询/重置/新增规则 | 查询/重置/新增 | 扁平筛选条内 `[data-r5a-action="query" / "reset" / "open-create"]` | 查询/重置本地；新增规则打开 `#rule-modal` | 保留三按钮与位置；新增规则置末带 +（UX-01） | 覆盖 3/3 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 表格 9 列（1440 全显） | 列表展示 | `.data-table[data-r5a-table="sourcing-rule"]` 9 列（全宽，无卡片包裹） | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序与全显 | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-07` | 评审类型 / 状态列 | 类型/状态展示 | 评审类型 Tag（技术评审/商务评审）；状态 Tag（启用/停用） | 按 DEMO 渲染；文字+颜色 | 保留词表；配色候选 | 覆盖 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-08` | 空态「暂无数据」 | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「新增规则」） | 点击主按钮打开 `#rule-modal` | 保留原文案 + 结构化空态（UX-02） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-09` | 无分页器 | — | **不渲染分页器**（`pagination:null`）；示例行计数在轻量工具行 | 空态与示例行均无分页 | 保留「无分页」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-10` | 数据态 + 操作列（未采集） | 数据行/行操作 | 示例行 + 操作列 `—` 占位 | 不添加详情/编辑/删除/更多 | 不编造未采集动作（UX-05） | 覆盖（占位） | `UNVERIFIED` |
| `F-11` | 「新增规则」→ 新增评审规则弹窗 8 字段 | 新增评审规则 | `#rule-modal`（880px，2 组 8 字段）；字段/必填/控件/默认/选项对应 | 3 必填 + 候选校验 + 错误摘要；保存仅示例 Toast | 保留字段/控件/默认；宽 Modal + 分组（UX-03） | 覆盖 8/8 字段 | `VERIFIED` 结构 / 保存 `UNVERIFIED` |
| `F-12` | 评审维度子表 6 列 + 权重合计 + 增加维度/移除 | 评审维度配置 | `type:'lineItems'` 6 列（维度编码/维度名称/权重(%)/满分/评分说明/移除）+ 增加维度 + 权重合计 N / 100 | 增删行；权重实时合计（DEMO）；≠100 候选校验；移除/增加仅本地演示 | 保留 6 列/默认值/按钮/合计；补齐合计与校验候选（UX-03/UX-04） | 覆盖 6/6 列 | 结构/默认值 `VERIFIED` / 交互与校验 `UNVERIFIED` |
| `F-13` | 权限 `src:rule:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-15` | 顶部多页签「评审规则配置」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 2026-12-24）

> 全部为本地静态原型（`file://`）截图，数据为中性 DEMO；受控路径 `design/pages/screenshots/r5-batch5b/`。

| 截图项 | 视口/状态 | 本地文件路径 | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认 0 行空态「暂无数据」+「新增规则」（扁平布局、无分页器） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-rule-1440x1000.png` | `#view-sourcing-rule、#rule-modal` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认 0 行空态（移动端；筛选单列、维度/表格容器滚动） | 390×844 | `design/pages/screenshots/r5-batch5b/sourcing-rule-390x844.png` | `#view-sourcing-rule、#rule-modal` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条，操作列 `—`，无分页器） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-rule-sample-rows-1440x1000.png` | `#view-sourcing-rule、#rule-modal` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增评审规则 Modal（880px，8 字段 + 6 列维度子表，权重合计 100 / 100） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-rule-add-modal-1440x1000.png` | `#view-sourcing-rule、#rule-modal` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5B 五页验收 **761/761 PASS**（1440×1000：253 项；1024×900：254 项；390×844：254 项；含每视口无 console error/warning/pageerror 与无外部请求断言）；同轮回归 **415/415 PASS**（46 个真实页面 × 1440/390 通用冒烟 + 5A/4B/4A/3/2A/2B 定向交互 + system-user + 消息 `#confirm-modal` 隔离 + foundation/design-demo）。三视口无页面级横向溢出、Logo 170×24、无 localStorage/sessionStorage/Cookie 写入。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/行操作/空态与 DEMO 切换/弹窗或 Drawer/校验/刷新/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 扁平布局（无卡片头、最小页头、无页头主按钮、**无 pagination 节点**）；4 字段筛选（规则编码/规则名称/评审类型 全部·技术评审·商务评审/状态 全部·启用·停用）+ 查询/重置/新增规则（`.btn-primary` + `i-plus` 置末）；默认 0 行空态「暂无数据」+ 说明 + CTA「新增规则」+ 9 表头保留（1440 9 列全显）；DEMO 切换 12 条（技术评审×7/商务评审×5、启用×10/停用×2、总分 100.00、合格分 60.00/70.00、操作列 `—` 无按钮）；筛选 business→5、business+停用→2、tech+停用→No-result（清空本地条件恢复 12）、启用→10、重置→12；新增 Modal `#rule-modal` 宽 `min(880px, 100%)`、2 组「规则信息/评审维度」、8 字段（3 必填；评审类型默认技术评审、状态默认启用、总分 100.00、合格分空、适用方式 ph=请选择、备注单行 input）+ **6 列维度子表**（初始 1 行 权重 100.0/满分 100.0；增加维度新行 0.0/100.0 且 `aria-label="第 2 行 维度编码"`；移除重排；1440 六列全部可见，390 容器滚动）；实时「权重合计：N / 100」（=100 绿色 `--ok` / ≠100 警告 `--warn`；50+50→100）；空提交仅报规则编码/规则名称并聚焦 `rule-f-ruleCode`；权重 50+0 报「权重合计应为 100（DEMO 候选校验，UNVERIFIED）」并聚焦维度区；移除全部行显示空态且合计 0 警告；补齐 + 50+50 提交 → 关闭 + Toast「示例反馈：静态演示，不保存评审规则」且不改列表；Esc 关闭；空态 CTA 可打开弹窗。三视口无页面级溢出、无 console error/warning/pageerror | `PASS` | Playwright + Edge / 2026-12-24 | 重点：无 pagination 节点、空态「暂无数据」+ CTA、9 列、Modal 8 字段 3 必填 + 6 列维度子表、权重合计实时/校验、保存仅 Toast |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/最小 `.page-head` H1「评审规则配置」/`data-perm="src:rule:list"`；扁平无卡片、无分页器；4 字段筛选（评审类型 2 项/状态 2 项原样）+ 查询/重置/新增规则置末；9 列仅容器滚动；默认 0 行空态「暂无数据」+「新增规则」；DEMO 切换 12 条单页、操作列 `—`；新增 880px Modal 8 字段 + 6 列维度子表（默认权重 100.0/满分 100.0）、权重合计 `100 / 100` 绿色、增加维度默认 0.0/100.0、移除重排、警告色、必填/权重校验、错误摘要、首错聚焦；合法保存仅关闭 + Toast，不写入 12 行示例 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列、筛选项、枚举、扁平布局与 §9.1–§9.5 一致；`data-perm` 仅元数据、不隐藏入口（D-14）；无分页器、无详情/编辑/删除；操作列只读 `—`；适用方式、权重合计校验与保存结果明确标 DEMO/`UNVERIFIED`，未冒充真实规则落库 |
| 交互与可访问性 | `PASS` | D-01 查询/重置、空态↔示例行；新增 Modal 焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁；维度表行输入 `aria-label`、权重合计 `aria-live`、移除按钮可聚焦；必填与权重校验、错误摘要、首错聚焦；独立 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染；focus-visible、计数 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；9 列与 Modal 内 6 列子表均仅容器滚动；880px Modal 在桌面按设定宽度、390 不溢出且表单单列；Logo 170×24；本地 108 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5B 扁平布局设计；筛选/工具行、空态、9 列表与宽 Modal 样式一致；本页 4 张 `r5-batch5b/sourcing-rule-*.png` 存在且为 DEMO；18 张批次截图完整，无新增/覆盖；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实规则编码/名称/评分维度；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；保存不真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页 72/72（三视口各 24）；Batch 5B 五页独立验收 461/461（浏览器 453：1440×1000 153、1024×900 150、390×844 150；静态审计 8/8），0 失败；**46 个真实导航页三视口冒烟 138/138，逐页可打开、无 `real-placeholder` 命中、无缺页**；同轮回归 24/24（消息确认隔离、system-file「打开」、base-price 重进空态、5A/4A/4B 关键抽屉、design-demo/foundation）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 非阻断文档偏差：§9.0 页面模式沿用“无 H1 页头”旧观察，§9.4.1 与实现为最小 `.page-head` H1「评审规则配置」；§9.4.2 约定示例行开启时显示计数，但默认空态工具行同时显示「共 0 条（DEMO）」。两者不影响空态、无分页器、筛选或安全边界，建议后续统一措辞 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/筛选/按钮/新增弹窗结构）；数据态与保存交互 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/sourcing-rule.js` + `prototype/data/r5-batch5b/sourcing-rule-demo.js` + 共享 `r5-list-engine.js`（Batch 5B E1–E10 扩展）/ `r5-batch5b.css`；自测 761/761 PASS（见 §9.7）；独立 QA 461/461 通过（本页 72/72），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；适用方式真实选项、权重校验/维度下限/上限、总分与合格分规则、真实保存/查询/权限、旧 Loading/No-result/Error 与真实数据保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
