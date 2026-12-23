# 页面级交付记录 · `system-config`（系统管理 / 参数设置）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2A（标准列表/配置页批量设计）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-config` / 参数设置 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 参数设置 |
| 原路由 / 组件 / 权限标识 | `/system/config` · `system/config/index` · `system:config:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 参数设置」→ `data-view="system-config"` / `#view-system-config` / `data-page-key="system-config"`；导航项 `data-view-target` 由 `real-placeholder` 映射为 `system-config`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（筛选 + 表格 + 分页）+ B4 新增表单（短 Modal 520px，D-16 4 字段短表单）+ 只读「参数值」dialog（短 Modal ~480px，仅纯值文本）；无抽屉/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统列表 7 列、2 个文本筛选、系统内置标签、查看/编辑/删除、只读「参数值」dialog、新增弹窗 4 字段 `VERIFIED`；查看/编辑/删除结果、新增提交、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·参数设置行、§2 只读详情「参数值」、§3 新增参数；`raw/pages/system-config-ex.txt`、`raw/v2/detail-system-config.txt`、`raw/v2/add-system-config.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-config.png`（列表截图采集于加载中：表头淡显、旋转图标与「暂无数据」叠加、分页「共 0 条」）、`screenshots/detail-system-config.png`（参数值 dialog，背后可见 6 行列表）、`screenshots/add-system-config.png`（新增弹窗）；含真实参数名称/键名/键值（其中含初始口令类明文值），本记录与原型一律不抄录（`VERIFIED`） |
| 列表页观察 | 标题「参数设置」；面包屑「系统管理>参数设置」；筛选：参数名称[input ph=参数名称]、参数键名[input ph=参数键名]；按钮「搜索」「重置」；「+ 新增参数」独立按钮条；表格 7 列：ID、参数名称、参数键名、参数键值、系统内置、备注、操作；首屏 6 行（`FUNCTION_INVENTORY.md` 最终读取；加载中截图显示 0 条）；系统内置列 Tag「否」（灰色描边）；行内「查看」（蓝）「编辑」（蓝）「删除」（红）；分页「共 6 条 1 前往 页」（**无每页条数选择**）；顶部多页签「参数设置」+ 手风琴侧栏（`VERIFIED` 结构） |
| 只读「参数值」dialog | 由行内「查看」打开：标题「参数值」，正文仅显示该行参数键值纯文本（无标签、无编辑控件、无底部按钮，仅右上角关闭 X）；`raw/v2/detail-system-config.txt` 证实 body 仅一段值文本（`VERIFIED` 结构；不抄录值） |
| 新增参数弹窗（仅打开后取消） | 标题「新增参数」；4 字段：`*参数名称`[input]、`*参数键名`[input ph=如 srm.index.noticeCount]、`*参数键值`[input]、备注[textarea]；底部「取消」「确定」；窄单列、标签右对齐（`VERIFIED` 字段/必填/控件/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | `raw/pages/system-config-ex.txt` 记录为 rows=0/「暂无数据」/「共 0 条」，对应截图采集时刻仍在加载；`FUNCTION_INVENTORY.md` 最终记录 6 行/「共 6 条」/标签「否」，本记录以最终记录为准并保留加载态观察；raw filters 末项 `"[]"` 为残留；编辑表单、删除确认/结果、查看/查询/分页交互、提交结果、其他角色权限未采集（`UNVERIFIED`）；参数键值可能包含任意值（截图中含敏感样式明文），一律不抄录 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 参数设置；`/system/config`；`system:config:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「参数设置」；面包屑「系统管理>参数设置」 | 页面加载 | `system-config.png` | `VERIFIED` |
| `F-03` | 筛选：参数名称 | 文本输入，ph=参数名称 | 筛选卡 | `system-config-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：参数键名 | 文本输入，ph=参数键名 | 筛选卡 | `system-config-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 新增入口 | 「+ 新增参数」独立按钮条 | 表格上方 | `system-config.png` | `VERIFIED` |
| `F-07` | 新增参数弹窗 | 4 字段（3 必填）+ 取消/确定；仅打开/取消 | 「新增参数」 | `add-system-config.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 7 列：ID、参数名称、参数键名、参数键值、系统内置、备注、操作 | 主内容区 | `system-config-ex.txt`；`detail-system-config.png` | `VERIFIED` |
| `F-09` | 系统内置标签 | 系统内置列 Tag「否」（已观察；是/否映射 D-10 neutral） | 系统内置列 | `detail-system-config.png`；`FUNCTION_INVENTORY.md` | `VERIFIED`（已观察「否」） |
| `F-10` | 行内操作 | 查看、编辑、删除（查看打开参数值 dialog；编辑/删除未点击） | 操作列 | `FUNCTION_INVENTORY.md`；`detail-system-config.png` | `VERIFIED` 按钮 / 编辑删除流程 `UNVERIFIED` |
| `F-11` | 只读「参数值」dialog | 标题「参数值」，正文仅参数键值纯文本，无编辑控件，仅关闭 X | 「查看」 | `detail-system-config.png`；§2 | `VERIFIED` 结构 |
| `F-12` | 分页 | 共 6 条、1 页、上一页/下一页、前往页；无每页条数选择 | 表格底部 | `FUNCTION_INVENTORY.md`；`detail-system-config.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `system:config:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 加载/空态/错误 | 截图仅见加载态（旋转图标 +「暂无数据」叠加 + 共 0 条）；Empty/No-result/Error 未观察 | — | `system-config.png`；§7 | 加载态 `VERIFIED`（观察）/ 其余 `UNVERIFIED` |
| `F-15` | 全局 Shell | 顶部多页签「参数设置」；手风琴侧栏 | 全局框架 | `system-config.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 加载/空态 | 加载中截图显示旋转图标与「暂无数据」叠加在表头上、分页仍显示「共 0 条」，Loading 与 Empty 语义混淆 | 中 | `system-config.png`（rows=0/暂无数据/共 0 条） | 新 UI 加载态用 `.skeleton-table` 仅替换数据区，加载期间不显示「暂无数据/共 0 条」；Empty 仅在加载完成后无数据时出现 |
| `UX-02` | 页面分区 | 筛选卡、「+ 新增参数」独立按钮条、表格卡三段分离；无页面标题区 | 中 | `detail-system-config.png` | `.page-head`（H1+说明+DEMO 徽标+主操作「新增参数」）；筛选与表格同列节奏，去掉独立按钮条 |
| `UX-03` | 筛选/操作文案 | 主按钮「搜索」与其他页「查询」不一致；操作列三链接颜色区分弱（查看/编辑同为蓝、删除红） | 中 | `system-config.png`；`detail-system-config.png` | 依 D-01 统一「查询」；查看用 info/次级语义（可带眼睛图标候选）、编辑普通 link、删除 danger；文字+颜色双通道 |
| `UX-04` | 只读参数值 dialog | 弹窗仅显示裸值文本，无参数名称/键名上下文、无复制按钮，除 X 外无关闭按钮；弹窗尺寸小 | 中 | `detail-system-config.png`；§2 | 保留「仅显示参数键值、无编辑控件」语义；固定宽 ~480px、等宽可换行文本、X `aria-label="关闭"` + Esc/遮罩关闭；参数名作为弱化副标题为候选（待 owner 确认） |
| `UX-05` | 表格长文本/敏感值 | 参数名称/备注列出现换行与截断（如备注被省略，未见图标提示）；参数键值在列表明文展示且可能含敏感值 | 中 | `detail-system-config.png` | 参数键名/键值等宽、单行截断 + `title`；查看 dialog 全文换行展示；DEMO 仅用中性值（true/false/数值/示例文本），不含任何真实键值或敏感值；真实脱敏规则 `UNVERIFIED` |
| `UX-06` | 状态覆盖 | 未观察 Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）

> 全部数据为 DEMO；无 API/localStorage/真实写入；共享列表页引擎与页面模块契约见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-config" id="view-system-config" data-page-key="system-config" data-demo-view="true" hidden>`；面包屑「系统管理 / 参数设置」；`data-perm="system:config:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · PARAMETERS`、H1「参数设置」、说明「系统运行参数与键值配置（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增参数」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（参数名称/参数键名 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（固定 10 条/页，**无每页条数下拉**）。无详情抽屉、无更多菜单。

### 9.4.2 筛选与表格
- 筛选：`[name="paramName"]` input（label「参数名称」，ph=参数名称）、`[name="paramKey"]` input（label「参数键名」，ph=参数键名）；文本包含匹配；查询/重置回第 1 页；Enter 提交。
- 7 列全保留、顺序不变：ID（muted 等宽）、参数名称、参数键名（等宽 mono 截断 + `title`）、参数键值（等宽 mono，单行截断 + `title`）、系统内置（`.tag-neutral` 是/否，文字+颜色；D-10 neutral 含「是/否」）、备注（截断 + `title`）、操作（`.is-actions` 右对齐）。
- 行操作：`查看`（`.link-btn`，`[data-r5a-row-action="view"]`）、`编辑`（`.link-btn`，`edit`）、`删除`（`.link-btn--danger`，`delete`）；查看/编辑通过图标或文案区分（文字必选）。
- DEMO：12 条中性记录（`示例参数 01…12`、`demo.param.key01…12`、键值取 `true`/`false`/`30`/`4`/`示例值` 等短中性值、系统内置 否×9/是×3、备注「示例备注（DEMO）」）；10 条/页 → 2 页（原页 6 条 1 页，DEMO 扩充仅用于演示分页与查看）；分页「共 N 条（DEMO）」+ 页码/前往页（`aria-current="page"`）。
- 状态：Loading `.skeleton-table`（不同时显示 Empty/共 0 条，修复 UX-01）/ Empty / No-result（含重置）/ Error+重试示例。

### 9.4.3 只读「参数值」dialog（查看）
- `#config-value-dialog.modal[role="dialog"][aria-modal="true"][aria-labelledby="config-value-title"][hidden]`，宽 `min(480px,100%)`；标题「参数值」；正文仅该行 `paramValue` 纯文本（等宽 `--font-numeric`、`white-space: pre-wrap`、`word-break: break-all`），**无输入框/无编辑控件/无表单**；底部无按钮，仅右上角关闭 X（`aria-label="关闭"`）+ Esc + 遮罩关闭，焦点返回「查看」按钮（对齐 §2 证据；是否追加参数名弱化副标题/复制按钮为候选，待 owner 确认）。
- 仅读取当前行 DEMO 值，不请求、不修改；`aria-describedby` 指向值容器。

### 9.4.4 新增参数弹窗（短 Modal 520px，D-16）与编辑 / 删除（安全占位）
- `#config-modal.modal`（520px，单列，body 内滚动）；表单 `#config-form[data-r5a-form="system-config"]`：`*参数名称`（input）、`*参数键名`（input，ph=如 srm.index.noticeCount）、`*参数键值`（input）、备注（textarea）；label 在上；3 项必填，格式/唯一性规则 `UNVERIFIED`；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#config-note-modal` 只读提示「编辑参数（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除参数（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；取消/Esc/遮罩不改数据。

### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2a/system-config-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2A_DEMO['system-config']）
window.SRM_R5_BATCH2A_DEMO = window.SRM_R5_BATCH2A_DEMO || {};
window.SRM_R5_BATCH2A_DEMO['system-config'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: null, // 两个文本筛选；无下拉选项
  rows: [ { id: 1, paramName: '示例参数 01', paramKey: 'demo.param.key01', paramValue: 'true', builtIn: '0', builtInLabel: '否', remark: '示例备注（DEMO）', demo: true } /* …02–12；builtIn 否×9/是×3 */ ],
  form: {}, detail: { kind: 'dialog', dialogId: 'config-value-dialog', title: '参数值', field: 'paramValue' }, moreMenu: null
});
```

### 9.4.6 共享引擎与页面模块契约
- **分工（并行无冲突）**：（采用独立 `r5a` 命名空间，避免与 Batch 1 全局 `[data-r5-*]` 选择器及 system-user 的 `data-r5-user-*` 冲突）Prototyper lead 维护 `prototype/pages/r5-list-engine.js`（`window.SRM_R5ListEngine.register(config)/has/mount`，生成 DOM + 事件委托 + 筛选/分页/状态/表单校验/只读 dialog/确认）、`prototype/styles/r5-batch2a.css`、`prototype/index.html`（8 个空视图容器 + 脚本标签）与 `prototype/app.js`（8 个 pageKey 导航目标映射 + 通用路由分支；现有 `system-user` 逻辑不动）。每页 worker 只写自己的 `prototype/pages/system-config.js` 与 `prototype/data/r5-batch2a/system-config-demo.js`。
- **本页契约**：根 `[data-r5a-page="system-config"]`；筛选 `form[data-r5a-filter="system-config"]`（`name="paramName"|"paramKey"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="system-config"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-config"]`/`[data-r5a-tbody="system-config"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="system-config"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`，无 page-size）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="view"|"edit"|"delete"][data-row-id]`；只读 `#config-value-dialog[data-r5a-dialog="system-config"]`（值容器 `[data-r5a-value]`）；新增 `[data-r5a-action="open-create"]` → `#config-modal`/`#config-form`（字段 `#config-f-paramName|paramKey|paramValue|remark`）；提示 `#config-note-modal`；确认 `#r5a-confirm-modal`（引擎自有，关闭复位）；无 drawer/more。配置：`pageKey, prefix:'config', breadcrumb:['系统管理','参数设置'], perm:'system:config:list', filter, columns[7], statusMap:{builtIn}, pagination:{pageSize:10, pageSizes:null}, rowActions:['view','edit','delete'], moreMenu:null, create:{modalId:'config-modal', width:520, fields[4]}, detail:{dialogId:'config-value-dialog', field:'paramValue'}, noteDialogs:['edit'], demoDataKey:'system-config'`。

### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 7 列全显；1024×900 参数键值/备注截断；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、弹窗全宽、参数值文本换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、系统内置 Tag 文字+颜色、参数值 dialog 焦点陷阱/Esc/遮罩/焦点返回、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」；参数键名/键值全为中性 DEMO 值，不含真实配置或敏感值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。

### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：查看/查询/分页/重置结果；编辑表单与回填；删除确认/结果；新增提交校验/成功失败反馈；参数键名格式/唯一性、系统内置参数是否禁止删除/编辑；参数值敏感信息脱敏规则；Empty/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：参数值 dialog 是否加参数名副标题/复制按钮；短 Modal 520px 与 12 条 DEMO 分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 参数设置；`/system/config`；`system:config:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-config`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「参数设置」；面包屑「系统管理>参数设置」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化（UX-02） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：参数名称 input（ph=参数名称） | 关键字筛选 | `input[name="paramName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：参数键名 input（ph=参数键名） | 关键字筛选 | `input[name="paramKey"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 「+ 新增参数」独立按钮条 | 打开新增弹窗 | 页头 `.btn-primary`「新增参数」 | 打开 `#config-modal` | 优化：入口并入页头 | 覆盖 | `VERIFIED` |
| `F-07` | 新增参数弹窗 4 字段/取消/确定 | 创建参数 | `#config-modal`（520px 单列）；4 字段一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段语义；短 Modal（D-16） | 覆盖 4/4 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 7 列 | 列表展示 | `.data-table[data-r5a-table="system-config"]` 7 列 | 12 条 DEMO 渲染 | 保留列/顺序；键名/键值等宽截断 | 覆盖 7/7 | `VERIFIED` |
| `F-09` | 系统内置 Tag「否」 | 标记展示 | `.tag-neutral` 是/否（文字+颜色） | 按 DEMO 渲染 | 保留 + D-10 neutral | 覆盖 | `VERIFIED`（已观察「否」） |
| `F-10` | 行内 查看/编辑/删除 | 查看（只读）/写入类 | `.link-btn` 查看、`.link-btn` 编辑、`.link-btn--danger` 删除 | 查看→只读参数值 dialog；编辑→只读提示 Modal；删除→确认 Modal + 本地 DEMO 移除；不真实写入 | 保留全部动作 + 视觉区分（UX-03） | 覆盖 3/3 | `VERIFIED` 按钮 / 编辑删除流程 `UNVERIFIED` |
| `F-11` | 只读「参数值」dialog（仅值文本、无编辑控件） | 查看参数值 | `#config-value-dialog`（~480px，标题「参数值」，纯值等宽可换行，无表单无底部按钮） | 点击「查看」读取当前行 DEMO 值；X/Esc/遮罩关闭并返回焦点 | 保留「只读纯值」语义；补齐关闭可达性（UX-04） | 覆盖 | `VERIFIED` |
| `F-12` | 分页（共 6 条/1 页/无条数选择/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；无每页条数下拉） | 本地分页；筛选回页 1 | 保留结构（含无条数选择） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限 `system:config:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 加载态（旋转图标+暂无数据+共 0 条） | 加载/空态/错误 | `.skeleton-table`（加载中不显示 Empty/0 条）→ Empty/No-result/`.state-error` | 只替换数据区 | 修复 Loading/Empty 混淆（UX-01）+ 设计补充 | 覆盖 | 加载 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-15` | 顶部多页签「参数设置」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-config-1440x1000.png` | `#view-system-config` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2a/system-config-390x844.png` | `#view-system-config` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-config-value-dialog-1440x1000.png` | `#view-system-config` 弹窗/抽屉/菜单 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2A 八页验收 **885/885 PASS**（每视口 295 项；1440×1000 / 1024×900 / 390×844 全通过；含 QA 修复后新增的必填行为断言）；同轮 Batch 1 回归 **195/195 PASS**、Batch 2.1 用户管理回归 **163/163 PASS**。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗/校验/焦点/行操作/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 7 列含系统内置「是/否」neutral Tag；参数名称+参数键名筛选；查看 → 480px 只读「参数值」dialog（纯文本、无输入/无表单/无底部按钮，X/Esc/遮罩关闭并返回焦点）；加载态不显示「暂无数据/共 0 条」；520px 新增 4 字段；编辑只读提示/删除独立确认本地移除；三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：只读参数值 dialog、加载态不与空态混淆、系统内置 Tag |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:config:list"`；7 列含系统内置 Tag 否/是；筛选参数名称/参数键名；查看→只读「参数值」dialog ~480px（纯文本、无输入/编辑控件/底部按钮、X/Esc/遮罩关闭、焦点返回）；loading 时表格隐藏且不同时出现「暂无数据/共 0 条」；520px 新增 4 字段；编辑/删除安全占位；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；三视口实测行操作 Modal 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 32 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2A 设计；本页 §9.6 截图全部存在且为 DEMO 数据；25 张 r5-batch2a 截图均为 DEMO（重拍的 role 权限树弹窗已显示 `*`）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/人员/电话/信用代码/账号等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 141/141 通过（三视口）；首轮独立 QA 1203 项：1188 通过、3 页必填缺陷（15 失败）；修复后独立复核 1242/1242 通过（本页 141 + 公共/隔离 63）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎必填/radio 校验改动后本页回归 141/141 通过；只读 dialog 与共享确认 Modal 焦点/关闭路径无回退；三视口通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/只读参数值 dialog/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/system-config.js` + `prototype/data/r5-batch2a/system-config-demo.js` + 共享 `r5-list-engine.js` / `r5-batch2a.css`；自测 885/885 PASS（见 §9.7）；独立 QA 首轮 1203 项（1188 通过/3 页必填缺陷）→ 修复后独立复核 1242/1242 通过（本页 141/141），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
