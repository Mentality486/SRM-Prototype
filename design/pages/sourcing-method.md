# 页面级交付记录 · `sourcing-method`（战略寻源 / 寻源方式配置）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5B（战略寻源第二批 · R5 最后一批设计）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `sourcing-method` / 寻源方式配置 |
| 所属模块 / 原菜单 | 战略寻源 / 战略寻源 > 寻源方式配置（MENU_TREE 排序 7） |
| 原路由 / 组件 / 权限标识 | `/sourcing/method` · `sourcing/method/index` · `src:method:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「战略寻源 > 寻源方式配置」→ `data-view="sourcing-method"` / `#view-sourcing-method` / `data-page-key="sourcing-method"`；导航 leaf id `sourcing-method` 的 `data-view-target` 由 `real-placeholder` 映射为 `sourcing-method`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **扁平超宽配置列表**（无卡片包裹、无 H1 页头、**无分页器**；2 字段筛选 + 扁平按钮「查询/重置」+ 规则提示条 + **16 列超宽表**；6 行数据态；行内 编辑/停用(启用)；**无新增/无详情/无更多**） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24，未提交）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统 2 字段筛选（状态 2 项已采集）、提示条原文、16 列列清单、6 行数据态（截图）、行内 编辑/停用、按钮 查询/重置（无新增）、无分页器 `VERIFIED`；**编辑/停用真实行为、列值含义（布尔/数值配置规则）、查询交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 战略寻源表·寻源方式配置行、§3c 状态选项；`raw/pages/sourcing-method-ex.txt`、`raw/v2/opts-sourcing-method.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/sourcing-method.png`（列表：**扁平布局**——无 H1/无白卡/无分页器；筛选条 + 规则提示条 + 16 列表格平铺；6 行；1440 下可见 方式编码/方式名称/需邀请/最少供应商/最大轮次/部分报价/项目审批/技术评审/商务评审 + 固定操作列）；截图含真实方式编码（真实方式编码，不抄录）与配置数值，本记录与原型不抄录编码（`VERIFIED` 观察） |
| 列表页观察 | 标题「寻源方式配置」；面包屑「战略寻源>寻源方式配置」；**列表无 H1 页头、无卡片容器**；筛选单行：方式编码[input ph=如 TENDER]、状态[select ph=全部；选项 启用/停用] + 「查询」「重置」按钮（同一行右侧，扁平）；**规则提示条**（信息图标）：「方式配置为新建项目的快照来源：修改后仅对之后创建的项目生效，已建项目的规则快照与密封标记不会被刷新。」；表格 **16 列**：方式编码、方式名称、需邀请、最少供应商、最大轮次、部分报价、项目审批、技术评审、商务评审、定标审批、强制邀请、默认盲评、默认密封、排序、状态、操作；**1440 截图可见前 9 列 + 固定操作列，定标审批/强制邀请/默认盲评/默认密封/排序/状态 6 列不可见**；6 行；方式名称覆盖 6 种寻源方式（公开询价/定向询价/竞争性谈判/竞价采购/招标采购/单一来源）；布尔列以纯文本 `是`/`否` 展示；数值列（最少供应商/最大轮次）为数字；操作列「编辑」（蓝）「停用」（橙）两动作单行；**无「新增」按钮**；**无分页器**（`pager:""`）；无「更多」菜单；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 证据差异与限制 | 数据态 6 行可见（截图）但真实编码/配置值不抄录（DEMO 用 `DEMO_METHOD_01…06` 中性编码 + 已采集选项文本作名称）；**列表无 H1/无卡片/无分页器**（保留扁平 + 最小页头设计补充）；**无新增按钮证据 → 不添加**（寻源方式为固定 6 种枚举）；编辑/停用真实行为、弹窗/字段（编辑表单未打开）、停用确认/结果未采集（`UNVERIFIED`）；列值业务含义/约束（如 需邀请 与 强制邀请 关系、最少供应商/最大轮次 取值范围、审批列布尔语义、排序规则）未采集 → 不做规则推断；状态列在 1440 不可见，启用/停用配色未观察（按 D-10 候选）；`raw` filters 末项 `"[]"` 为残留（按 2 个有效筛选）；查询/分页（无分页）交互、Loading/Empty/Error、其他角色权限未采集；不抄录真实编码与配置值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 战略寻源 > 寻源方式配置；`/sourcing/method`；`src:method:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「寻源方式配置」；面包屑「战略寻源>寻源方式配置」；列表无 H1 页头 | 页面加载 | 截图 | `VERIFIED` |
| `F-03` | 筛选：方式编码 | 文本输入，ph=如 TENDER | 筛选条 | `sourcing-method-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：状态 | 下拉 ph=全部；选项 启用/停用 | 筛选条 | `opts-sourcing-method.txt` | `VERIFIED` 选项 |
| `F-05` | 查询/重置 | 「查询」「重置」按钮（筛选条内扁平） | 筛选条 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 规则提示条 | 提示原文「方式配置为新建项目的快照来源：修改后仅对之后创建的项目生效，已建项目的规则快照与密封标记不会被刷新。」 | 筛选条下方 | 截图 | `VERIFIED`（文案） |
| `F-07` | 表格列 | 16 列：方式编码、方式名称、需邀请、最少供应商、最大轮次、部分报价、项目审批、技术评审、商务评审、定标审批、强制邀请、默认盲评、默认密封、排序、状态、操作 | 主内容区 | `sourcing-method-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-08` | 布尔配置列 | 需邀请、部分报价、项目审批、技术评审、商务评审、定标审批、强制邀请、默认盲评、默认密封 共 9 列，取值为纯文本 `是`/`否` | 表格列 | 截图 | `VERIFIED`（已观察形态） |
| `F-09` | 数值配置列 | 最少供应商、最大轮次 为数字；排序 列为数字（1440 不可见） | 表格列 | 截图；清单 | 列 `VERIFIED` / 数据态部分观察 |
| `F-10` | 状态列 | 状态（启用/停用，Tag；1440 不可见；标签示例 启用） | 状态列 | 清单；`opts-sourcing-method.txt` | 词表 `VERIFIED` / 配色 `UNVERIFIED` |
| `F-11` | 行内编辑 | 行内「编辑」（蓝；未点击；编辑表单/回填未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-12` | 行内停用 | 行内「停用」（橙；未点击；停用行是否显示「启用」未观察；确认/结果未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-13` | 无新增/无详情/无更多 | 无「新增」按钮（清单 btns 仅 查询/重置 + 行内 编辑/停用）；无详情入口；无「更多」菜单 | — | `sourcing-method-ex.txt`；截图 | `VERIFIED`（不添加） |
| `F-14` | 无分页器 | 截图与提取均无分页器/共 N 条/每页条数/前往页（6 行单页展示） | — | 截图；`sourcing-method-ex.txt`（pager:""） | `VERIFIED`（无分页；保持不硬加） |
| `F-15` | 权限/可见性 | `src:method:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 已观察 6 行数据态；未观察 Loading/Empty/No-result/Error | — | 截图；§7 | 数据态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「寻源方式配置」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格超宽表 | 16 列表格在 1440 下仅见前 9 列 + 固定操作列，**定标审批/强制邀请/默认盲评/默认密封/排序/状态 6 列不可见**且无可见横向滚动提示；定标审批/强制邀请/默认盲评/默认密封/状态 等关键开关配置默认不可见 | 高 | 截图（可见列 vs DOM 16 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 16 列全部可达，390 下仅容器滚动 |
| `UX-02` | 布尔列噪声 | 9 个配置列全部以纯文本 `是`/`否` 展示（同色同字号），在超宽表中形成重复文字噪声，难以快速扫描差异；数值列与文本列同左对齐 | 中 | 截图（可 见列 需邀请/部分报价/项目审批/技术评审/商务评审 均为 是/否） | **候选优化**：布尔列用紧凑只读徽标（`是` `.tag-info` / `否` `.tag-neutral`，文字+圆点+颜色，不新增状态词），或保留纯文本 + 弱化「否」；数值列（最少供应商/最大轮次/排序）等宽右对齐；原为纯文本，视觉变化待 owner 确认 |
| `UX-03` | 扁平布局/提示条 | 本页无 H1 页头、无卡片容器、无分页器；筛选条与表格直接铺在页面背景；**快照规则提示条**信息重要（修改只影响之后创建的项目）但为浅色小字，易被忽略 | 中 | 截图 | 保留扁平布局（无卡片/无分页） + 最小 `.page-head`（H1「寻源方式配置」+ 说明 + DEMO 徽标，无页头主按钮）；**保留提示条原文**为 `.notice.notice-info[role="note"]`（置筛选条与表格之间，不可关闭） |
| `UX-04` | 操作列 | 「编辑」（蓝）「停用」（橙）两动作并排；停用为状态动作但无确认证据；停用行是否显示「启用」未观察；无新增按钮 | 中 | 截图；§7 | 保留 编辑/停用(启用) 两动作与顺序；`编辑` → 只读提示；`停用/启用` 按行状态正常渲染（D-18 语义：启用行「停用」/停用行「启用」）+ 二次确认 + 仅本地 DEMO 状态切换；**不添加新增/详情/更多** |
| `UX-05` | 状态覆盖/无空态证据 | 已观察 6 行数据态；未观察 Loading/Empty/No-result/Error | 低 | 截图；§7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error`；Empty 文案「暂无数据」 |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–5A 已规划的扁平布局/提示条/内联 toggleStatus/空操作占位等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="sourcing-method" id="view-sourcing-method" data-page-key="sourcing-method" data-demo-view="true" hidden>`；面包屑「战略寻源 / 寻源方式配置」；`data-perm="src:method:list"` 只作元数据（D-14）。
- **最小 `.page-head`**（原列表无 H1，为设计补充）：Eyebrow `SOURCING · METHODS`、H1「寻源方式配置」、说明「寻源方式规则与密封/评审开关配置（本地静态原型，全部为 DEMO 演示数据；快照规则见页面提示条）」、`DEMO 演示数据` 徽标；**无页头主按钮**（无新增按钮证据）。
- **扁平布局（保留原页独特形态）**：`layout:'flat'`——`filter` 不含卡片包裹，与扁平按钮组「查询」「重置」同一行；其下 **规则提示条**（原文，不可关闭）；其下全宽表格（无卡片包裹，`.table-scroll` 容器滚动）；**无分页器**（6 行单页）；无新增/详情/更多。
### 9.4.2 筛选、提示条与 16 列表格
- 筛选 2 字段（顺序对齐截图）：`[name="methodCode"]` input（label「方式编码」，ph=如 TENDER —— 保留原 placeholder 示例文本）、`[name="status"]` select（全部 + 2 项原样：启用/停用）；扁平按钮 `[data-r5a-action="query"]`「查询」+ `[data-r5a-action="reset"]`「重置」；查询/重置本地过滤；Enter 提交。
- **规则提示条**（`pageNotice`）：`.notice.notice-info[role="note"]` 原文「方式配置为新建项目的快照来源：修改后仅对之后创建的项目生效，已建项目的规则快照与密封标记不会被刷新。」（置筛选条下方、表格上方，不可关闭）。
- 16 列全保留、顺序不变：方式编码（等宽 mono 主文本，如 `DEMO_METHOD_01`）、方式名称（主文本，如 公开询价）、需邀请（布尔徽标）、最少供应商（数字右对齐）、最大轮次（数字右对齐）、部分报价（布尔）、项目审批（布尔）、技术评审（布尔）、商务评审（布尔）、定标审批（布尔）、强制邀请（布尔）、默认盲评（布尔）、默认密封（布尔）、排序（数字右对齐）、状态（Tag：启用 `.tag-success` / 停用 `.tag-neutral`；文字+圆点+颜色）、操作（`.is-actions` 右对齐，sticky right 候选：`编辑` `.link-btn` / `停用`（启用行）或 `启用`（停用行）`.link-btn--warning`，单行）。
- **布尔列展示（候选，待 owner 确认）**：`boolTag` 紧凑只读徽标——`是` `.tag-info` / `否` `.tag-neutral`（文字+颜色，不用图标单独表意）；数值列等宽右对齐；原页为纯文本 `是`/`否`，视觉调整记录于 §9.3 UX-02。
- 行操作：`编辑`（`[data-r5a-row-action="edit"]` → `#method-note-modal` 只读提示「编辑寻源方式（未采集）」，按钮「知道了」，焦点返回；不复用其他弹窗冒充编辑）；`停用/启用`（`[data-r5a-row-action="toggleStatus"]` 内联：启用行「停用」/停用行「启用」→ `#r5a-confirm-modal` alertdialog，默认焦点「取消」，标题「停用寻源方式（演示）」/「启用寻源方式（演示）」，描述含「真实启停规则与结果未采集（UNVERIFIED）；确认后仅更新本地 DEMO 状态」→ 确认后本地 DEMO 切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」）。
- DEMO：6 条中性记录（对应 6 种寻源方式，名称取已采集选项文本，编码用中性）：
  - `DEMO_METHOD_01` 公开询价：需邀请 否、最少供应商 0、最大轮次 2、部分报价 是、项目审批 是、技术评审 否、商务评审 是、定标审批 是、强制邀请 否、默认盲评 否、默认密封 否、排序 1、状态 启用；
  - `DEMO_METHOD_02` 定向询价：需邀请 是、最少供应商 3、最大轮次 3、部分报价 是、项目审批 是、技术评审 否、商务评审 是、定标审批 是、强制邀请 是、默认盲评 否、默认密封 否、排序 2、状态 启用；
  - `DEMO_METHOD_03` 竞争性谈判：需邀请 是、最少供应商 2、最大轮次 5、部分报价 是、项目审批 是、技术评审 是、商务评审 是、定标审批 是、强制邀请 否、默认盲评 否、默认密封 否、排序 3、状态 启用；
  - `DEMO_METHOD_04` 竞价采购：需邀请 是、最少供应商 3、最大轮次 10、部分报价 是、项目审批 是、技术评审 否、商务评审 否、定标审批 否、强制邀请 是、默认盲评 否、默认密封 否、排序 4、状态 启用；
  - `DEMO_METHOD_05` 招标采购：需邀请 是、最少供应商 3、最大轮次 1、部分报价 是、项目审批 是、技术评审 是、商务评审 是、定标审批 是、强制邀请 是、默认盲评 是、默认密封 是、排序 5、状态 启用；
  - `DEMO_METHOD_06` 单一来源：需邀请 是、最少供应商 1、最大轮次 1、部分报价 是、项目审批 是、技术评审 否、商务评审 否、定标审批 否、强制邀请 否、默认盲评 否、默认密封 否、排序 6、状态 停用。
  （上述布尔/数值为 DEMO 中性演示值，不代表真实配置；原截图真实编码/配置值不抄录。）
- 状态：Loading 骨架 / Empty（「暂无数据」，备用）/ No-result（含重置）/ Error+重试示例。
### 9.4.3 数据 Schema 与共享引擎扩展（供 Prototyper）
```js
// prototype/data/r5-batch5b/sourcing-method-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5B_DEMO['sourcing-method']）
window.SRM_R5_BATCH5B_DEMO = window.SRM_R5_BATCH5B_DEMO || {};
window.SRM_R5_BATCH5B_DEMO['sourcing-method'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { status: [{ value: '', label: '全部' }, { value: '1', label: '启用' }, { value: '0', label: '停用' }] },
  notice: '方式配置为新建项目的快照来源：修改后仅对之后创建的项目生效，已建项目的规则快照与密封标记不会被刷新。',
  rows: [ { id: 1, methodCode: 'DEMO_METHOD_01', methodName: '公开询价', needInvite: false, minSuppliers: 0, maxRounds: 2, allowPartialQuote: true, needProjectApproval: true, techReview: false, businessReview: true, needAwardApproval: true, forceInvite: false, defaultBlind: false, defaultSealed: false, sort: 1, status: '1', statusLabel: '启用', demo: true } /* …6 条 */ ],
  form: {}, detail: null, moreMenu: null
});
```
- **最小引擎扩展**（P0→P2；与 Batch 4B/5A 合并）：`E1` `getData` 支持 `storeKey:'r5-batch5b'`（优先 `window.SRM_R5_BATCH5B_DEMO`）。`E2`（P0）**扁平布局 `layout:'flat'` 扩展**：`filter.buttons:['query','reset']`（与筛选字段同行扁平，无新增）；`pageNotice` 不可关闭（置筛选条与表格间）；`pagination:null`；无页头主按钮。`E3`（P0）**布尔列类型 `boolTag`**：`columns:[{key:'needInvite', type:'boolTag'}, …]` → `true` 渲染 `.tag.tag-info「是」` / `false` 渲染 `.tag.tag-neutral「否」`（只读、文字+颜色；`title` 可选；待确认候选，可用配置 `boolStyle:'text'` 回退纯文本）。`E4`（P0）**内联 toggleStatus**（2B 已支持 `rowActions` 对象 `{key:'toggleStatus', inline:true, tone:'warning'}`）：启用行显示「停用」、停用行显示「启用」；确认 + 仅本地 DEMO 状态切换（D-18 语义）。`E5`（P1）`notes.edit` 只读提示（通用 `openNote`）。`E6`（P1）`statusMap:{'1':{label:'启用',cls:'tag-success'},'0':{label:'停用',cls:'tag-neutral'}}`；16 列 `tableMinWidth` ~1750 + sticky 操作列。其余沿用：2 字段筛选、无 create/detail/more。
- **本页 hooks**：根 `[data-r5a-page="sourcing-method"]`；筛选 `form[data-r5a-filter="sourcing-method"]`（`name="methodCode"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count]`；提示条 `[data-r5a-page-notice]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="sourcing-method"]`/`[data-r5a-tbody="sourcing-method"]`/`tr[data-row-id]`；**无 `[data-r5a-pagination]` 节点**；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="edit"|"toggleStatus"][data-row-id]`；提示 `#method-note-modal`；确认 `#r5a-confirm-modal`（引擎自有，关闭复位）；**无 create/detail/more**。配置：`pageKey:'sourcing-method', prefix:'method', storeKey:'r5-batch5b', layout:'flat', breadcrumb:['战略寻源','寻源方式配置'], perm:'src:method:list', filter:{fields[2], buttons:['query','reset']}, pageNotice:'…', columns[16], statusMap:{'1':…,'0':…}, pagination:null, rowActions:['edit',{key:'toggleStatus', inline:true, tone:'warning'}], moreMenu:null, create:null, detail:null, noteDialogs:['edit'], demoDataKey:'sourcing-method'`。
### 9.4.4 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 16 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1750）；1024×900 筛选条换行 + 容器横向滚动；390×844 筛选条单列（输入 + 下拉 + 按钮组换行）、提示条换行、表格仅 `.table-scroll` 容器横向滚动、无分页器、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、布尔徽标/状态 Tag 文字+颜色、提示条 `role="note"`、编辑/停用按钮可聚焦且文字明确、确认弹窗 `role="alertdialog"` + 默认焦点取消、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 6 条（DEMO）」+ 提示条保留原文 + 页脚注说明「布尔徽标为候选展示优化（原为纯文本 是/否）；配置值为 DEMO 中性演示，不代表真实规则；编辑/停用未验证（UNVERIFIED）」；方式编码全为 `DEMO_METHOD_xx`（不抄真实编码）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.5 未验证 / 待确认（本页）
- `UNVERIFIED`：编辑表单/回填与编辑行为；停用/启用确认、规则与结果；各配置列业务含义与约束（需邀请 vs 强制邀请、最少供应商/最大轮次范围、各审批/评审/密封开关语义、排序规则）；列值真实数据；状态 Tag 配色；查询交互；Loading/Empty/No-result/Error 旧表现；其他角色权限；真实方式编码/配置值。待 owner 确认（不阻塞）：保留扁平布局 + 最小页头 + 无分页器 + 无新增/详情/更多；**布尔列改紧凑徽标（是/否 Tag）**（可用配置回退纯文本）；`停用/启用` 按行状态渲染（D-18 语义）+ 确认 + 仅本地 DEMO 状态；16 列 sticky 操作列 + 容器滚动；DEMO 6 行配置值。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 战略寻源 > 寻源方式配置；`/sourcing/method`；`src:method:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-sourcing-method`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「寻源方式配置」；面包屑「战略寻源>寻源方式配置」；无 H1 | 标题/面包屑 | `.page-head`（最小）H1「寻源方式配置」+ 说明 + DEMO 徽标；面包屑「战略寻源 / 寻源方式配置」 | 视图切换同步 | 保留标题/面包屑 + 最小页头（设计补充，UX-03） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：方式编码 input（ph=如 TENDER） | 关键字筛选 | `input[name="methodCode"]`（保留 ph=如 TENDER） | 查询本地过滤 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：状态下拉（启用/停用） | 枚举筛选 | `select[name="status"]`（全部 + 2 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 「查询」「重置」 | 查询/重置 | 扁平筛选条内 `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 保留（原页本就「查询」） | 覆盖 | `VERIFIED` |
| `F-06` | 规则提示条（快照来源/仅对新项目生效） | 规则说明 | `pageNotice`（`.notice.notice-info[role="note"]` 原文，不可关闭） | 静态展示 | 保留原文（UX-03） | 覆盖 | `VERIFIED` 文案 |
| `F-07` | 表格 16 列 | 列表展示 | `.data-table[data-r5a-table="sourcing-method"]` 16 列 + 容器滚动 + 操作列 sticky | 6 条 DEMO 渲染；16 列可达 | 保留列/顺序；修复 6 列不可见（UX-01） | 覆盖 16/16 | `VERIFIED` 列清单 |
| `F-08` | 9 个布尔配置列（纯文本 是/否） | 配置展示 | `boolTag` 只读徽标：是 `.tag-info` / 否 `.tag-neutral`（候选；可回退纯文本） | 按 DEMO 渲染；文字+颜色 | 保留列/值语义；紧凑徽标降低噪声（UX-02） | 覆盖 9/9 | 列/形态 `VERIFIED` / 徽标候选 |
| `F-09` | 最少供应商 / 最大轮次 / 排序列 | 数值配置展示 | 数字列等宽右对齐 | 按 DEMO 渲染 | 保留列；右对齐 | 覆盖 3/3 | 列 `VERIFIED` / 排序列数据态 `UNVERIFIED` |
| `F-10` | 状态列（启用/停用） | 状态展示 | Tag：启用 `.tag-success` / 停用 `.tag-neutral` | 按 DEMO 渲染 | 保留词表；D-10 配色（原列不可见） | 覆盖 | 词表 `VERIFIED` / 配色 `UNVERIFIED` |
| `F-11` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#method-note-modal` 只读提示 | 仅提示未采集，不写入 | 保留入口 + 安全占位（UX-04） | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-12` | 行内「停用」（橙色） | 状态动作（未采集） | 内联 `toggleStatus`：启用行「停用」/停用行「启用」→ `#r5a-confirm-modal` + 本地 DEMO 状态切换 | 确认后仅本地 DEMO 状态变化 + Toast | 保留动作；按行状态渲染（D-18 语义）+ 确认（UX-04） | 覆盖 | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-13` | 无新增/无详情/无更多 | — | 不渲染新增/详情/更多 | — | 保留原样，不添加未采集入口 | 覆盖（无遗漏） | `VERIFIED` |
| `F-14` | 无分页器 | — | 不渲染分页器（`pagination:null`） | 6 行单页展示 | 保留「无分页」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-15` | 权限 `src:method:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 已观察数据态；未观察 Loading/Empty/No-result/Error | 状态 | `.skeleton-table`/`.empty-state`（「暂无数据」）/`.no-result`/`.state-error` | 只替换数据区 | 保留数据态 + 设计补充 | 覆盖 | 数据态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-17` | 顶部多页签「寻源方式配置」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 2026-12-24）

> 全部为本地静态原型（`file://`）截图，数据为中性 DEMO；受控路径 `design/pages/screenshots/r5-batch5b/`。

| 截图项 | 视口/状态 | 本地文件路径 | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认 6 条 DEMO（扁平布局 + 规则提示条 + 16 列容器滚动） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-method-1440x1000.png` | `#view-sourcing-method` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认 6 条 DEMO（移动端；筛选单列、提示条换行、表格容器滚动） | 390×844 | `design/pages/screenshots/r5-batch5b/sourcing-method-390x844.png` | `#view-sourcing-method` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 停用确认弹窗（alertdialog，默认焦点「取消」） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-method-disable-confirm-1440x1000.png` | `#view-sourcing-method` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 16 列滚动至末尾（定标审批/强制邀请/默认盲评/默认密封/排序/状态/操作可达） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-method-wide-scroll-1440x1000.png` | `#view-sourcing-method` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5B 五页验收 **761/761 PASS**（1440×1000：253 项；1024×900：254 项；390×844：254 项；含每视口无 console error/warning/pageerror 与无外部请求断言）；同轮回归 **415/415 PASS**（46 个真实页面 × 1440/390 通用冒烟 + 5A/4B/4A/3/2A/2B 定向交互 + system-user + 消息 `#confirm-modal` 隔离 + foundation/design-demo）。三视口无页面级横向溢出、Logo 170×24、无 localStorage/sessionStorage/Cookie 写入。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/行操作/空态与 DEMO 切换/弹窗或 Drawer/校验/刷新/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 扁平布局（无卡片头、最小页头、无页头主按钮、**无 pagination 节点**）；2 字段筛选（方式编码 ph=如 TENDER 保留、状态 全部·启用·停用）+ 查询/重置（1440 同行右侧扁平、1024 换行、390 单列）；规则提示条原文（`role="note"`、位于筛选下/表格上、不可关闭）；**16 列全保留**，`tableMinWidth:1750`，1440 容器滚动可达末 6 列（定标审批/强制邀请/默认盲评/默认密封/排序/状态）与 sticky 操作列；6 条 DEMO 行（公开询价…单一来源；9 个布尔列紧凑 Tag 是 `tag-info`/否 `tag-neutral`、数值列右对齐、状态 Tag 启用×5/停用×1）；操作列 编辑（蓝）+ 停用/启用（橙 `.link-btn--warn`，按行状态 D-18）；编辑 → `#method-note-modal` 只读提示（「知道了」，焦点返回）；停用/启用 → `#r5a-confirm-modal` alertdialog 标题「停用寻源方式（演示）」/「启用寻源方式（演示）」+ 描述含「真实启停规则与结果未采集（UNVERIFIED）；确认后仅更新本地 DEMO 状态」+ 默认焦点「取消」，取消不改状态，确认后仅本地切换状态（Tag/动作反转/计数不变）+ Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」；筛选 停用→1、启用→5、methodCode→1、重置→6、No-result 清空恢复；无新增/详情/更多。三视口无页面级溢出、无 console error/warning/pageerror | `PASS` | Playwright + Edge / 2026-12-24 | 重点：16 列可达（含末 6 列与操作列）、提示条原文在筛选与表格间、布尔徽标、编辑只读提示、停用/启用确认默认焦点取消 + 仅本地状态 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/最小 `.page-head` H1「寻源方式配置」/`data-perm="src:method:list"`；扁平无卡片、无分页器；2 字段筛选（方式编码 ph=如 TENDER/状态启用停用）+ 查询/重置；规则提示条原文、`role=note` 且位于表格上方；16 列仅容器滚动、操作列 sticky；6 条中性 `DEMO_METHOD_01…06`；9 个布尔列均为 是/否 只读 Tag、数值右对齐、状态启用/停用；行内编辑只读提示，停用/启用按行状态渲染并确认，仅本地 DEMO 切换 + Toast；无新增/详情/更多 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列、筛选、提示条、布尔徽标与 §9.1–§9.5 一致；`data-perm` 仅元数据、不隐藏入口（D-14）；启用行显示「停用」、停用行显示「启用」符合 D-18，无模板泄漏；编辑、停用/启用确认与真实规则保持 `UNVERIFIED`，确认仅改本地 DEMO |
| 交互与可访问性 | `PASS` | D-01 查询/重置、No-result 与重置恢复；编辑提示 Modal 焦点与 Esc/焦点返回；停用/启用共用 `#r5a-confirm-modal`（alertdialog、默认焦点取消、关闭复位）；确认类与消息页 `#confirm-modal` 互不污染；focus-visible、计数 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；16 列仅容器滚动、操作列 sticky；筛选、提示条与按钮组自适应换行；提示/确认 Modal 不溢出；Logo 170×24；本地 108 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5B 扁平配置页设计；提示条、布尔徽标、数值右对齐与操作语义色一致；本页 4 张 `r5-batch5b/sourcing-method-*.png` 存在且为 DEMO；18 张批次截图完整，无新增/覆盖；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实方式编码/配置值/人员；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；编辑/启停均不真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页 57/57（三视口各 19）；Batch 5B 五页独立验收 461/461（浏览器 453：1440×1000 153、1024×900 150、390×844 150；静态审计 8/8），0 失败；**46 个真实导航页三视口冒烟 138/138，逐页可打开、无 `real-placeholder` 命中、无缺页**；同轮回归 24/24（消息确认隔离、system-file「打开」、base-price 重进空态、5A/4A/4B 关键抽屉、design-demo/foundation）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 非阻断文档偏差：§9.0 页面模式保留“无 H1 页头”旧观察，§9.4.1 与实现为最小 `.page-head` H1「寻源方式配置」；不影响扁平布局、无分页器与功能验收，建议后续统一措辞 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/16 列/筛选/提示条/6 行数据态观察；编辑/停用交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/sourcing-method.js` + `prototype/data/r5-batch5b/sourcing-method-demo.js` + 共享 `r5-list-engine.js`（Batch 5B E1–E10 扩展）/ `r5-batch5b.css`；自测 761/761 PASS（见 §9.7）；独立 QA 461/461 通过（本页 57/57），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（交互 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；编辑表单/回填、真实启停规则与结果、配置列业务约束、查询/权限、旧 Loading/No-result/Error 与真实配置值保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
