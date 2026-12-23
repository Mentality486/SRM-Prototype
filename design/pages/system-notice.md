# 页面级交付记录 · `system-notice`（系统管理 / 通知公告）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2A（标准列表/配置页批量设计）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-notice` / 通知公告 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 通知公告 |
| 原路由 / 组件 / 权限标识 | `/system/notice` · `system/notice/index` · `system:notice:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 通知公告」→ `data-view="system-notice"` / `#view-system-notice` / `data-page-key="system-notice"`；导航项 `data-view-target` 由 `real-placeholder` 映射为 `system-notice`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（筛选 + 表格 + 分页）+ B4 新增表单（短 Modal 520px，D-16 4 字段短表单，公告内容为大文本域）；无详情/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统列表 6 列、2 个筛选（公告类型选项 通知/公告）、类型/状态标签、行操作、新增弹窗 4 字段与选项 `VERIFIED`；公告标题链接点击行为、列表「正常」与表单「发布/关闭」映射、查询/编辑/删除/提交结果 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·通知公告行、§3 新增公告、§3c 公告类型选项；`raw/pages/system-notice-ex.txt`、`raw/v2/add-system-notice.txt`、`raw/v2/opts-system-notice.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-notice.png`（列表，2 行）、`screenshots/add-system-notice.png`（新增弹窗）；截图含真实公告标题/时间，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 标题「通知公告」；面包屑「系统管理>通知公告」；筛选：公告标题[input ph=标题]、公告类型[select ph=请选择；选项 通知/公告]；按钮「搜索」「重置」；「+ 新增公告」独立按钮条；表格 6 列：ID、公告标题、类型、状态、发布时间、操作；首屏 2 行；类型列 Tag「通知」（蓝描边）「公告」（橙描边）；状态列 Tag「正常」（绿描边）；发布时间格式 `YYYY-MM-DD HH:mm:ss`；公告标题为蓝色链接样式（点击行为未采集）；行内「编辑」（蓝）「删除」（红）；分页「共 2 条 1 前往 页」（**无每页条数选择**）；顶部多页签「通知公告」+ 手风琴侧栏（`VERIFIED` 结构） |
| 新增公告弹窗（仅打开后取消） | 标题「新增公告」；4 字段：`*公告标题`[input]、`*公告类型`[radio 通知(默认)/公告]、状态[radio 发布(默认)/关闭]、公告内容[textarea，截图约 360px 高的大文本域]；底部「取消」「确定」；单列、标签右对齐，弹窗较宽（截图约 720px）（`VERIFIED` 字段/必填/控件/选项/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | 列表状态 Tag 观察为「正常」，而新增弹窗状态选项为「发布/关闭」（`VERIFIED`），二者映射关系未采集（`UNVERIFIED`）；公告标题蓝色链接点击后行为未采集；raw filters 末项 `"[]"` 为残留；编辑表单、删除确认/结果、查询/分页/提交结果、Loading/Empty/Error 未采集（`UNVERIFIED`）；不抄录真实标题/内容/时间；无详情/更多证据（不添加） |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 通知公告；`/system/notice`；`system:notice:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「通知公告」；面包屑「系统管理>通知公告」 | 页面加载 | `system-notice.png` | `VERIFIED` |
| `F-03` | 筛选：公告标题 | 文本输入，ph=标题 | 筛选卡 | `system-notice-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：公告类型 | 下拉 ph=请选择；选项 通知/公告 | 筛选卡 | `opts-system-notice.txt`；`system-notice.png` | `VERIFIED` 选项 / 触发 `UNVERIFIED` |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 新增入口 | 「+ 新增公告」独立按钮条 | 表格上方 | `system-notice.png` | `VERIFIED` |
| `F-07` | 新增公告弹窗 | 4 字段（2 必填；公告类型 radio 通知/公告；状态 radio 发布/关闭；公告内容大 textarea）+ 取消/确定；仅打开/取消 | 「新增公告」 | `add-system-notice.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 6 列：ID、公告标题、类型、状态、发布时间、操作 | 主内容区 | `system-notice-ex.txt` | `VERIFIED` |
| `F-09` | 类型标签 | 类型列 Tag：通知（蓝）、公告（橙） | 类型列 | `system-notice.png` | `VERIFIED`（已观察） |
| `F-10` | 状态标签 | 状态列 Tag「正常」（绿） | 状态列 | `system-notice.png` | `VERIFIED`（已观察） |
| `F-11` | 公告标题链接样式 | 公告标题为蓝色链接样式；点击行为未采集 | 公告标题列 | `system-notice.png` | 样式 `VERIFIED` / 点击 `UNVERIFIED` |
| `F-12` | 行内操作 | 编辑、删除（均未点击） | 操作列 | `FUNCTION_INVENTORY.md`；`system-notice.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 分页 | 共 2 条、1 页、上一页/下一页、前往页；无每页条数选择 | 表格底部 | `system-notice.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限/可见性 | `system:notice:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-16` | 全局 Shell | 顶部多页签「通知公告」；手风琴侧栏 | 全局框架 | `system-notice.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 页面分区 | 筛选卡、「+ 新增公告」独立按钮条、表格卡三段分离；无页面标题区 | 中 | `system-notice.png` | `.page-head`（H1+说明+DEMO 徽标+主操作「新增公告」）；筛选与表格同列节奏，去掉独立按钮条 |
| `UX-02` | 筛选按钮/下拉 | 主按钮「搜索」与其他页「查询」不一致；公告类型 placeholder「请选择」无「全部」语义 | 中 | `system-notice.png` | 依 D-01 统一「查询」「重置」；公告类型显式含「全部」 |
| `UX-03` | 标签语义 | 类型标签（通知蓝/公告橙）与状态标签（正常绿）同在行内，颜色语义接近状态语义但实际是内容分类；公告标题链接与行操作链接同色，交互语义混杂 | 中 | `system-notice.png` | 类型用「分类标签」（通知 `.tag-info` / 公告 `.tag-warning`，带 `aria-label="类型"`），状态用 `.tag-success/.tag-neutral`；标题保留链接样式但点击仅只读提示（不编造详情/预览） |
| `UX-04` | 状态词不一致 | 列表状态显示「正常」，新增弹窗状态选项为「发布/关闭」；两者映射未采集，用户难以对应 | 中 | `system-notice.png`；`add-system-notice.png` | 保留两套已采集词；DEMO 列表用「正常」+「关闭（DEMO 占位，映射 UNVERIFIED）」，页面脚注说明；不臆造真实映射 |
| `UX-05` | 新增公告弹窗 | 大文本域（约 360px 高）置于约 720px 宽单列表单，无分组/字数提示证据；标签右对齐 | 低 | `add-system-notice.png` | 按 D-16 短 Modal 520px、label 在上、公告内容整行 `min-height:180px`（宽度收窄为设计差异，待 owner 确认）；必填校验 + 错误摘要 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）

> 全部数据为 DEMO；无 API/localStorage/真实写入；共享列表页引擎与页面模块契约见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-notice" id="view-system-notice" data-page-key="system-notice" data-demo-view="true" hidden>`；面包屑「系统管理 / 通知公告」；`data-perm="system:notice:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · NOTICES`、H1「通知公告」、说明「通知与公告的发布/关闭配置（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增公告」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（公告标题/公告类型 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（固定 10 条/页，**无每页条数下拉**）。无详情抽屉、无更多菜单。

### 9.4.2 筛选与表格
- 筛选：`[name="title"]` input（label「公告标题」，ph=标题）、`[name="noticeType"]` select（全部/通知/公告，选项原样 §3c）；查询/重置回第 1 页；Enter 提交。
- 6 列全保留、顺序不变：ID（muted 等宽）、公告标题（主文本，链接样式按钮 `[data-r5a-row-action="noticeTitle"]`，点击仅 `#notice-title-note-modal` 只读提示「公告详情/预览（未采集）」，不跳转）、类型（分类标签：通知 `.tag-info` / 公告 `.tag-warning`）、状态（`.tag-success 正常` / `.tag-neutral 关闭`，关闭为 DEMO 占位）、发布时间（等宽，`YYYY-MM-DD HH:mm:ss（示例）`）、操作（`.is-actions` 右对齐）。
- 行操作：`编辑`（`.link-btn`）、`删除`（`.link-btn--danger`）；无详情/更多。
- DEMO：12 条中性记录（`示例公告标题 01…12`、类型 通知×7/公告×5、状态 正常×9/关闭×3、发布时间示例日期、内容「示例公告内容（DEMO 演示数据）」）；列表仅观察到状态「正常」，`关闭` 为 DEMO 占位（表单选项已采集，映射 `UNVERIFIED`）；10 条/页 → 2 页；分页「共 N 条（DEMO）」+ 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。

### 9.4.3 新增公告弹窗（短 Modal 520px，D-16）
- `#notice-modal.modal[role="dialog"][aria-modal="true"][aria-labelledby="notice-modal-title"][hidden]`，宽 `min(520px,100%)`，body 内滚动（原弹窗约 720px；收窄至 520px 以符合 D-16 短表单规则，公告内容整行 `min-height:180px`，为设计差异待 owner 确认）；触发 `data-r5a-action="open-create"`。
- 表单 `#notice-form[data-r5a-form="system-notice"]`，单列：`*公告标题`（input）、`*公告类型`（radio 通知[默认]/公告，§3 原样）、状态（radio 发布[默认]/关闭，§3 原样）、公告内容（textarea 整行，`min-height:180px`）；label 在上。
- 校验与提交：2 项必填（公告标题/公告类型）；公告标题长度/公告内容字数规则未采集（`UNVERIFIED`），仅必填 + 通用长度上限示例；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；底部取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。

### 9.4.4 编辑 / 删除（安全占位）
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#notice-note-modal` 只读提示「编辑公告（未采集）」，按钮「知道了」，焦点返回触发按钮；不复用新增弹窗冒充编辑。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除公告（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；取消/Esc/遮罩不改数据。

### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2a/system-notice-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2A_DEMO['system-notice']）
window.SRM_R5_BATCH2A_DEMO = window.SRM_R5_BATCH2A_DEMO || {};
window.SRM_R5_BATCH2A_DEMO['system-notice'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { noticeType: [{ value: '', label: '全部' }, { value: 'notice', label: '通知' }, { value: 'announcement', label: '公告' }] },
  rows: [ { id: 1, title: '示例公告标题 01', type: 'notice', typeLabel: '通知', status: 'published', statusLabel: '正常', publishTime: '2026-12-20 09:00:00（示例）', content: '示例公告内容（DEMO）', demo: true } /* …02–12 */ ],
  form: { typeOptions: [{ value: 'notice', label: '通知' }, { value: 'announcement', label: '公告' }], statusOptions: [{ value: 'published', label: '发布' }, { value: 'closed', label: '关闭' }] },
  detail: null, moreMenu: null
});
```

### 9.4.6 共享引擎与页面模块契约
- **分工（并行无冲突）**：（采用独立 `r5a` 命名空间，避免与 Batch 1 全局 `[data-r5-*]` 选择器及 system-user 的 `data-r5-user-*` 冲突）Prototyper lead 维护 `prototype/pages/r5-list-engine.js`（`window.SRM_R5ListEngine.register(config)/has/mount`，生成 DOM + 事件委托 + 筛选/分页/状态/表单校验/确认）、`prototype/styles/r5-batch2a.css`、`prototype/index.html`（8 个空视图容器 + 脚本标签）与 `prototype/app.js`（8 个 pageKey 导航目标映射 + 通用路由分支；现有 `system-user` 逻辑不动）。每页 worker 只写自己的 `prototype/pages/system-notice.js` 与 `prototype/data/r5-batch2a/system-notice-demo.js`。
- **本页契约**：根 `[data-r5a-page="system-notice"]`；筛选 `form[data-r5a-filter="system-notice"]`（`name="title"|"noticeType"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="system-notice"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-notice"]`/`[data-r5a-tbody="system-notice"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="system-notice"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`，无 page-size）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="noticeTitle"|"edit"|"delete"][data-row-id]`；新增 `[data-r5a-action="open-create"]` → `#notice-modal`/`#notice-form`（字段 `#notice-f-title|noticeType|status|content`）；提示 `#notice-note-modal`、`#notice-title-note-modal`；确认 `#r5a-confirm-modal`（引擎自有，关闭复位）；无 drawer/more。配置：`pageKey, prefix:'notice', breadcrumb:['系统管理','通知公告'], perm:'system:notice:list', filter, columns[6], typeTagMap:{notice:'info', announcement:'warning'}, statusMap:{published:'success', closed:'neutral'}, pagination:{pageSize:10, pageSizes:null}, rowActions:['noticeTitle','edit','delete'], moreMenu:null, create:{modalId:'notice-modal', width:520, fields[4]}, detail:null, noteDialogs:['noticeTitle','edit'], demoDataKey:'system-notice'`。

### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 6 列全显；1024×900 标题截断 + 发布时间不换行；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、弹窗全宽（公告内容文本域自适应）、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、类型/状态 Tag 文字+颜色（不单靠颜色）、radio 使用 `fieldset`/`legend`、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」+ 列表状态映射说明（正常/关闭 DEMO 占位）；不出现真实公告标题/内容/时间。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。

### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：公告标题链接真实去向；列表状态「正常」与表单状态「发布/关闭」映射；查询/分页/重置结果；编辑表单与回填；删除确认/结果；新增提交校验/成功失败反馈；公告标题/内容长度规则；其他角色权限；真实数据值。待 owner 确认（不阻塞）：新增弹窗宽度 520px 是否接受（原约 720px）；公告标题链接安全占位方式；12 条 DEMO 与「关闭」占位状态。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 通知公告；`/system/notice`；`system:notice:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-notice`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「通知公告」；面包屑「系统管理>通知公告」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化（UX-01） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：公告标题 input（ph=标题） | 关键字筛选 | `input[name="title"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：公告类型下拉（通知/公告） | 枚举筛选 | `select[name="noticeType"]`（全部/通知/公告） | 查询联动；重置回「全部」 | 保留选项 + 显式「全部」（D-01/D-17） | 覆盖 | `VERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 「+ 新增公告」独立按钮条 | 打开新增弹窗 | 页头 `.btn-primary`「新增公告」 | 打开 `#notice-modal` | 优化：入口并入页头 | 覆盖 | `VERIFIED` |
| `F-07` | 新增公告弹窗 4 字段（类型/状态 radio、大 textarea）/取消/确定 | 创建公告 | `#notice-modal`（520px 单列）；4 字段与选项一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/选项语义；短 Modal（UX-05/待确认） | 覆盖 4/4 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 6 列 | 列表展示 | `.data-table[data-r5a-table="system-notice"]` 6 列 | 12 条 DEMO 渲染 | 保留列/顺序 | 覆盖 6/6 | `VERIFIED` |
| `F-09` | 类型 Tag 通知（蓝）/公告（橙） | 类型展示 | `.tag-info 通知` / `.tag-warning 公告`（分类标签） | 按 DEMO 渲染 | 保留 + 分类/状态视觉区分（UX-03） | 覆盖 | `VERIFIED` |
| `F-10` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 关闭` | 按 DEMO 渲染 | 保留；「关闭」为 DEMO 占位（映射 UNVERIFIED，UX-04） | 覆盖 | `VERIFIED`（已观察「正常」） |
| `F-11` | 公告标题蓝色链接样式（点击未采集） | 未知入口/展示 | 链接样式按钮 `[data-r5a-row-action="noticeTitle"]` | 点击仅只读提示「未采集」，不跳转/不写 | 保留视觉入口 + 安全占位（UX-03） | 覆盖（安全占位） | 样式 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-12` | 行内 编辑/删除 | 行操作（写入类） | `.link-btn` 编辑；`.link-btn--danger` 删除 | 编辑→只读提示 Modal；删除→确认 Modal + 本地 DEMO 移除；不真实写入 | 保留动作 + 确认/说明 | 覆盖 2/2 | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 分页（共 2 条/1 页/无条数选择/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；无每页条数下拉） | 本地分页；筛选回页 1 | 保留结构（含无条数选择） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限 `system:notice:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-16` | 顶部多页签「通知公告」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-notice-1440x1000.png` | `#view-system-notice` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2a/system-notice-390x844.png` | `#view-system-notice` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-notice-tags-1440x1000.png` | `#view-system-notice` 弹窗/抽屉/菜单 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2A 八页验收 **885/885 PASS**（每视口 295 项；1440×1000 / 1024×900 / 390×844 全通过；含 QA 修复后新增的必填行为断言）；同轮 Batch 1 回归 **195/195 PASS**、Batch 2.1 用户管理回归 **163/163 PASS**。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗/校验/焦点/行操作/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 6 列；公告标题+公告类型（全部/通知/公告）筛选；类型 Tag（通知 info/公告 warning）与状态 Tag（正常 success/关闭 neutral DEMO）区分；标题链接只读「公告详情/预览（未采集）」提示；520px 新增 4 字段含大文本域（min-height 180px）；编辑只读提示/删除独立确认本地移除；无条数下拉。；必填 2 项（公告标题/公告类型）均带 `.required-mark`，公告类型 radio 组 `aria-required=true` 且清空选择后阻断提交并聚焦首个 radio；三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：类型/状态双 Tag、标题链接占位、180px 大文本域、无条数下拉 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:notice:list"`；6 列；筛选公告标题/公告类型（全部/通知/公告）；类型 Tag（通知 info/公告 warning）与状态 Tag（正常 success/关闭 neutral）区分；公告标题链接只读提示不跳转；12 条分页与证据一致；520px 新增 4 字段（公告类型 radio 必填已修复/状态 radio、大 textarea）；无每页条数下拉；编辑/删除安全占位；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；三视口实测行操作 Modal 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 32 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2A 设计；本页 §9.6 截图全部存在且为 DEMO 数据；25 张 r5-batch2a 截图均为 DEMO（重拍的 role 权限树弹窗已显示 `*`）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/人员/电话/信用代码/账号等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 147/147 通过（三视口）；首轮独立 QA 1203 项：1188 通过、3 页必填缺陷（15 失败）；修复后独立复核 1242/1242 通过（本页 147 + 公共/隔离 63）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 已修复并复验通过` | 本页缺陷：`noticeType` 公告类型 radio 缺 `required:true`；已补 required/aria-required 与 legend 必填标记；清空阻断并聚焦首个 radio、重选可提交；三视口 147/147 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/system-notice.js` + `prototype/data/r5-batch2a/system-notice-demo.js` + 共享 `r5-list-engine.js` / `r5-batch2a.css`；自测 885/885 PASS（见 §9.7）；独立 QA 首轮 1203 项（1188 通过/3 页必填缺陷）→ 修复后独立复核 1242/1242 通过（本页 147/147），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
