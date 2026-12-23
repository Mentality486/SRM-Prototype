# 页面级交付记录 · `system-dict`（系统管理 / 字典管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2A（标准列表/配置页批量设计）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-dict` / 字典管理 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 字典管理 |
| 原路由 / 组件 / 权限标识 | `/system/dict` · `system/dict/index` · `system:dict:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 字典管理」→ `data-view="system-dict"` / `#view-system-dict` / `data-page-key="system-dict"`；导航项 `data-view-target` 由 `real-placeholder` 映射为 `system-dict`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（筛选 + 表格 + 分页）+ B4 新增表单（短 Modal 520px，D-16 3 字段短表单）；无状态列、无详情/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统列表结构、2 个文本筛选、5 列、行操作、新增弹窗字段/必填/控件 `VERIFIED`；字典类型蓝色链接点击行为、查询/编辑/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·字典管理行、§3 新增字典；`raw/pages/system-dict-ex.txt`、`raw/v2/add-system-dict.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-dict.png`（列表，10 行）、`screenshots/add-system-dict.png`（新增弹窗）；截图含真实字典名称/字典类型/备注，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 标题「字典管理」；面包屑「系统管理>字典管理」；筛选：字典名称[input ph=字典名称]、字典类型[input ph=字典类型]（均为文本输入）；按钮「搜索」「重置」；「+ 新增字典」位于筛选卡下方独立按钮条；表格 5 列：ID、字典名称、字典类型、备注、操作；首屏 10 行；**无状态列/无状态标签**；字典类型单元格为蓝色链接样式（如 `sys_...` 形态，点击行为未采集）；行内「编辑」（蓝）「删除」（红）；分页「共 61 条 1 2 3 4 5 6 7 前往 页」（**无每页条数选择**）；顶部多页签「字典管理」+ 手风琴侧栏（`VERIFIED` 结构） |
| 新增字典弹窗（仅打开后取消） | 标题「新增字典」；3 字段：`*字典名称`[input]、`*字典类型`[input ph=如 sys_normal_disable]、备注[textarea]；底部「取消」「确定」；窄单列、标签右对齐（`VERIFIED` 字段/必填/控件/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | `raw` filters 末项 `"[]"` 为提取残留，按 2 个有效筛选处理；字典类型「蓝色链接」仅截图可见（无独立操作采集），点击后行为/是否进入字典数据页 `UNVERIFIED`；编辑表单、删除确认/结果、查询结果、分页交互、Loading/Empty/Error 未采集（`UNVERIFIED`）；不抄录真实字典名称/类型/备注；无详情/更多证据（不添加） |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 字典管理；`/system/dict`；`system:dict:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「字典管理」；面包屑「系统管理>字典管理」 | 页面加载 | `system-dict.png` | `VERIFIED` |
| `F-03` | 筛选：字典名称 | 文本输入，ph=字典名称 | 筛选卡 | `system-dict-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：字典类型 | 文本输入，ph=字典类型 | 筛选卡 | `system-dict-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 新增入口 | 「+ 新增字典」独立按钮条 | 表格上方 | `system-dict.png` | `VERIFIED` |
| `F-07` | 新增字典弹窗 | 3 字段（2 必填）+ 取消/确定；仅打开/取消 | 「新增字典」 | `add-system-dict.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 5 列：ID、字典名称、字典类型、备注、操作 | 主内容区 | `system-dict-ex.txt` | `VERIFIED` |
| `F-09` | 字典类型链接样式 | 字典类型单元格为蓝色链接样式；点击行为未采集 | 字典类型列 | `system-dict.png` | 样式 `VERIFIED`（截图）/ 点击 `UNVERIFIED` |
| `F-10` | 行内操作 | 编辑、删除（均未点击） | 操作列 | `FUNCTION_INVENTORY.md`；`system-dict.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-11` | 分页 | 共 61 条、7 页、上一页/下一页、前往页；无每页条数选择 | 表格底部 | `system-dict.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 权限/可见性 | `system:dict:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-13` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-14` | 全局 Shell | 顶部多页签「字典管理」；手风琴侧栏 | 全局框架 | `system-dict.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 页面分区 | 筛选卡、「+ 新增字典」独立按钮条、表格卡三段分离；无页面标题区，面包屑下直接是筛选卡 | 中 | `system-dict.png` | `.page-head`（H1+说明+DEMO 徽标+主操作「新增字典」）；筛选与表格同列卡片节奏，去掉独立按钮条 |
| `UX-02` | 筛选按钮 | 主按钮文案「搜索」，与其他页「查询」不一致 | 中 | `system-dict.png` | 依 D-01 统一「查询」「重置」 |
| `UX-03` | 字典类型链接 | 字典类型呈蓝色链接样式但无图标/提示，真实去向未采集；与行操作链接视觉接近易被误读为同一动作 | 中 | `system-dict.png` | 保留链接视觉为可聚焦等宽链接样式按钮；点击仅弹「字典类型/字典数据（未采集）」只读提示（不编造页面/不真实跳转） |
| `UX-04` | 新增弹窗 | 3 字段窄单列、标签右对齐，无分组与错误摘要证据；字典类型 placeholder 为 `sys_` 前缀示例但无格式/唯一性提示证据 | 低 | `add-system-dict.png` | 短 Modal 520px、label 在上、必填校验 + 错误摘要；格式/唯一性规则标 `UNVERIFIED`，不臆造 |
| `UX-05` | 行内操作 | 编辑（蓝）/删除（红）纯文本链接无分隔/图标，破坏性操作权重与普通操作接近 | 低 | `system-dict.png` | 保留动作与文案；删除 danger 语义 + 二次确认；文字+颜色双通道 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）

> 全部数据为 DEMO；无 API/localStorage/真实写入；共享列表页引擎与页面模块契约见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-dict" id="view-system-dict" data-page-key="system-dict" data-demo-view="true" hidden>`；面包屑「系统管理 / 字典管理」；`data-perm="system:dict:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · DICTIONARIES`、H1「字典管理」、说明「数据字典名称与字典类型维护（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增字典」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（字典名称/字典类型 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`，无重复新增按钮）→ 分页（固定 10 条/页，**无每页条数下拉**）。无状态列、无详情抽屉、无更多菜单（证据无）。

### 9.4.2 筛选与表格
- 筛选：`[name="dictName"]` input（label「字典名称」，ph=字典名称）、`[name="dictType"]` input（label「字典类型」，ph=字典类型）；均为文本包含匹配（大小写不敏感为 DEMO 约定）；查询/重置回第 1 页；Enter 提交。
- 5 列全保留、顺序不变：ID（muted 等宽）、字典名称（主文本）、字典类型（等宽 `code-link` 链接样式按钮，`[data-r5a-row-action="dictType"]`，点击仅打开只读提示 `#dict-type-note-modal`：「字典类型/字典数据（未采集）」，说明真实点击行为未采集，不跳转）、备注（弹性截断 + `title`）、操作（`.is-actions` 右对齐）；**无状态列**；行操作 `编辑`（`.link-btn`）、`删除`（`.link-btn--danger`）。
- DEMO：12 条中性记录（`示例字典 01…12`、`demo_dict_type_01…12`、备注「示例备注（DEMO）」/空）；10 条/页 → 2 页（原页 61 条 7 页，DEMO 12 条仅用于演示分页）；分页「共 N 条（DEMO）」+ 上一页/下一页/页码/前往页（`aria-current="page"`），筛选变化回第 1 页。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例；只替换数据区。

### 9.4.3 新增字典弹窗（短 Modal 520px，D-16）
- `#dict-modal.modal[role="dialog"][aria-modal="true"][aria-labelledby="dict-modal-title"][hidden]`，宽 `min(520px,100%)`，body 内滚动；触发 `data-r5a-action="open-create"`。
- 表单 `#dict-form[data-r5a-form="system-dict"]`，单列：`*字典名称`（input）、`*字典类型`（input，ph=如 sys_normal_disable）、备注（textarea）；字段与顺序一一对应 §3 证据，label 在上。
- 校验与提交：2 项必填；字典类型格式/唯一性规则未采集（`UNVERIFIED`），仅必填 + 通用长度上限示例；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；底部取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。

### 9.4.4 编辑 / 删除（安全占位）
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#dict-note-modal` 只读提示「编辑字典（未采集）」，按钮「知道了」，焦点返回触发按钮；不复用新增弹窗冒充编辑。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除字典（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；取消/Esc/遮罩不改数据。

### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2a/system-dict-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2A_DEMO['system-dict']）
window.SRM_R5_BATCH2A_DEMO = window.SRM_R5_BATCH2A_DEMO || {};
window.SRM_R5_BATCH2A_DEMO['system-dict'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: null, // 两个文本筛选写死在列配置；无下拉选项
  rows: [ { id: 1, dictName: '示例字典 01', dictType: 'demo_dict_type_01', remark: '示例备注（DEMO）', demo: true } /* …02–12 */ ],
  form: {}, // 3 字段无额外选项
  detail: null, moreMenu: null
});
```

### 9.4.6 共享引擎与页面模块契约
- **分工（并行无冲突）**：（采用独立 `r5a` 命名空间，避免与 Batch 1 全局 `[data-r5-*]` 选择器及 system-user 的 `data-r5-user-*` 冲突）Prototyper lead 维护 `prototype/pages/r5-list-engine.js`（`window.SRM_R5ListEngine.register(config)/has/mount`，生成 DOM + 事件委托 + 筛选/分页/状态/表单校验/确认/抽屉/更多菜单）、`prototype/styles/r5-batch2a.css`、`prototype/index.html`（8 个空视图容器 + 脚本标签）与 `prototype/app.js`（8 个 pageKey 导航目标映射 + 通用路由分支；现有 `system-user` 逻辑不动）。每页 worker 只写自己的 `prototype/pages/system-dict.js` 与 `prototype/data/r5-batch2a/system-dict-demo.js`。
- **本页契约**：根 `[data-r5a-page="system-dict"]`；筛选 `form[data-r5a-filter="system-dict"]`（`name="dictName"|"dictType"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="system-dict"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-dict"]`/`[data-r5a-tbody="system-dict"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="system-dict"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`，无 page-size）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="dictType"|"edit"|"delete"][data-row-id]`；新增 `[data-r5a-action="open-create"]` → `#dict-modal`/`#dict-form`（字段 `#dict-f-dictName|dictType|remark`）；提示 `#dict-note-modal`、`#dict-type-note-modal`；确认 `#r5a-confirm-modal`（引擎自有，不复用消息页 `#confirm-modal`，关闭复位）；无 drawer/more。配置：`pageKey, prefix:'dict', breadcrumb:['系统管理','字典管理'], perm:'system:dict:list', filter, columns[5], pagination:{pageSize:10, pageSizes:null}, rowActions:['dictType','edit','delete'], moreMenu:null, create:{modalId:'dict-modal', width:520, fields[3]}, detail:null, noteDialogs:['dictType','edit'], demoDataKey:'system-dict'`。

### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 5 列全显；1024×900 列宽收紧、字典类型/备注截断；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、字典类型链接按钮可键盘聚焦（`:focus-visible`）、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」；字典类型全部以 `demo_` 前缀中性值呈现，不出现真实字典类型/名称。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。

### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：字典类型蓝色链接真实去向/行为；查询/分页/重置结果；编辑表单与回填；删除确认/结果；新增提交校验/成功失败反馈；字典类型格式/唯一性规则；其他角色权限；真实数据值。待 owner 确认（不阻塞）：字典类型链接的安全占位方式（只读提示 vs 纯文本）；短 Modal 520px 与 12 条 DEMO 分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 字典管理；`/system/dict`；`system:dict:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-dict`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「字典管理」；面包屑「系统管理>字典管理」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化（UX-01） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：字典名称 input（ph=字典名称） | 关键字筛选 | `input[name="dictName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：字典类型 input（ph=字典类型） | 关键字筛选 | `input[name="dictType"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 「+ 新增字典」独立按钮条 | 打开新增弹窗 | 页头 `.btn-primary`「新增字典」 | 打开 `#dict-modal` | 优化：入口并入页头（UX-01） | 覆盖 | `VERIFIED` |
| `F-07` | 新增字典弹窗 3 字段/取消/确定 | 创建字典 | `#dict-modal`（520px 单列）；3 字段一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段语义；短 Modal（D-16） | 覆盖 3/3 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 5 列 | 列表展示 | `.data-table[data-r5a-table="system-dict"]` 5 列 | 12 条 DEMO 渲染 | 保留列/顺序；无状态列 | 覆盖 5/5 | `VERIFIED` |
| `F-09` | 字典类型蓝色链接样式（点击未采集） | 未知入口/展示 | 等宽链接样式按钮 `[data-r5a-row-action="dictType"]` | 点击仅只读提示「未采集」，不跳转/不写 | 保留视觉入口 + 安全占位（UX-03） | 覆盖（安全占位） | 样式 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-10` | 行内 编辑/删除 | 行操作（写入类） | `.link-btn` 编辑；`.link-btn--danger` 删除 | 编辑→只读提示 Modal；删除→确认 Modal + 本地 DEMO 移除；不真实写入 | 保留动作 + 确认/说明（UX-05） | 覆盖 2/2 | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-11` | 分页（共 61 条/7 页/无条数选择/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；无每页条数下拉） | 本地分页；筛选回页 1 | 保留结构（含无条数选择） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 权限 `system:dict:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-13` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-14` | 顶部多页签「字典管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-dict-1440x1000.png` | `#view-system-dict` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2a/system-dict-390x844.png` | `#view-system-dict` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-dict-type-note-1440x1000.png` | `#view-system-dict` 弹窗/抽屉/菜单 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2A 八页验收 **885/885 PASS**（每视口 295 项；1440×1000 / 1024×900 / 390×844 全通过；含 QA 修复后新增的必填行为断言）；同轮 Batch 1 回归 **195/195 PASS**、Batch 2.1 用户管理回归 **163/163 PASS**。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗/校验/焦点/行操作/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 5 列（无状态列/Tag）；字典名称+字典类型文本筛选；字典类型等宽链接按钮点击仅打开「字典类型/字典数据（未采集）」只读提示，不跳转；520px 新增 3 字段；编辑只读提示/删除独立确认本地移除；三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：5 列无状态列、等宽字典类型链接安全占位、无条数下拉 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:dict:list"`；5 列无状态列/Tag；筛选字典名称/字典类型；字典类型等宽链接按钮点击仅只读提示 Modal、不跳转；12 条 DEMO/2 页；520px 新增 3 字段；编辑只读提示、删除确认仅本地 DEMO 安全占位；无详情/无更多；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；三视口实测行操作 Modal 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 32 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2A 设计；本页 §9.6 截图全部存在且为 DEMO 数据；25 张 r5-batch2a 截图均为 DEMO（重拍的 role 权限树弹窗已显示 `*`）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/人员/电话/信用代码/账号等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 138/138 通过（三视口）；首轮独立 QA 1203 项：1188 通过、3 页必填缺陷（15 失败）；修复后独立复核 1242/1242 通过（本页 138 + 公共/隔离 63）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎必填/radio 校验改动后本页回归 138/138 通过；独立 `#r5a-confirm-modal` 与消息页/用户页互不串文案/动作；三视口通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/system-dict.js` + `prototype/data/r5-batch2a/system-dict-demo.js` + 共享 `r5-list-engine.js` / `r5-batch2a.css`；自测 885/885 PASS（见 §9.7）；独立 QA 首轮 1203 项（1188 通过/3 页必填缺陷）→ 修复后独立复核 1242/1242 通过（本页 138/138），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
